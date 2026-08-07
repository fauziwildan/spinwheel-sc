import { useEffect, useCallback, useRef } from 'react';

const CHANNEL_NAME = 'spinwheel_realtime_channel';

// Unique sender ID per tab — prevents processing our own messages
const SENDER_ID = `tab_${Date.now()}_${Math.random().toString(36).slice(2)}`;

/**
 * Custom hook to synchronize state across multiple tabs or windows in realtime.
 * Uses BroadcastChannel API with localStorage fallback.
 * Singleton channel pattern: one persistent channel per hook instance.
 */
export function useBroadcastSync(onMessageReceived) {
  const callbackRef = useRef(onMessageReceived);

  // Keep callback ref in sync without re-creating the channel
  useEffect(() => {
    callbackRef.current = onMessageReceived;
  }, [onMessageReceived]);

  useEffect(() => {
    let channel = null;

    if ('BroadcastChannel' in window) {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.onmessage = (event) => {
        const payload = event.data;
        // Skip messages from our own tab
        if (payload && payload.senderId === SENDER_ID) return;
        if (callbackRef.current) {
          callbackRef.current(payload);
        }
      };
    }

    // Storage event listener fallback for older browsers
    const handleStorageChange = (e) => {
      if (e.key === 'spinwheel_broadcast_event' && e.newValue) {
        try {
          const payload = JSON.parse(e.newValue);
          // Skip messages from our own tab
          if (payload.senderId === SENDER_ID) return;
          if (callbackRef.current) {
            callbackRef.current(payload);
          }
        } catch (err) {
          // Ignore parse errors
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      if (channel) {
        channel.close();
      }
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []); // Empty deps — channel lives for entire hook lifetime

  const broadcastMessage = useCallback((type, data) => {
    const payload = { type, data, timestamp: Date.now(), senderId: SENDER_ID };

    // Send via BroadcastChannel
    if ('BroadcastChannel' in window) {
      try {
        const channel = new BroadcastChannel(CHANNEL_NAME);
        channel.postMessage(payload);
        channel.close();
      } catch (err) {
        // Fallback to localStorage only
      }
    }

    // Also trigger localStorage sync event for cross-origin fallback
    try {
      localStorage.setItem('spinwheel_broadcast_event', JSON.stringify(payload));
    } catch (e) {
      // Ignore quota errors
    }
  }, []);

  return { broadcastMessage };
}
