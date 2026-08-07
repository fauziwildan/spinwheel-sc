import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useBroadcastSync } from '../hooks/useBroadcastSync';
import { STORAGE_KEYS, DEFAULT_ITEMS } from '../utils/constants';

const WheelContext = createContext();

export function WheelProvider({ children }) {
  const [items, setItems] = useLocalStorage(STORAGE_KEYS.ITEMS, DEFAULT_ITEMS);
  const [history, setHistory] = useLocalStorage(STORAGE_KEYS.HISTORY, []);
  const [winnerResult, setWinnerResult] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinEvent, setSpinEvent] = useState(null);

  // Sync handler for Dual Window mode
  const handleBroadcastMessage = useCallback(
    (message) => {
      if (!message || !message.type) return;

      switch (message.type) {
        case 'ITEMS_UPDATE':
          setItems(message.data);
          break;
        case 'WINNER_RESULT':
          setWinnerResult(message.data);
          break;
        case 'WINNER_CLOSE':
          setWinnerResult(null);
          break;
        case 'SPIN_START':
          setIsSpinning(true);
          // Each spinEvent gets a unique id to prevent re-processing
          setSpinEvent({ ...message.data, _id: message.timestamp || Date.now() });
          break;
        case 'SPIN_END':
          setIsSpinning(false);
          break;
        default:
          break;
      }
    },
    [setItems]
  );

  const { broadcastMessage } = useBroadcastSync(handleBroadcastMessage);

  const updateItems = (newItems) => {
    setItems(newItems);
    broadcastMessage('ITEMS_UPDATE', newItems);
  };

  const addItem = (label, color = null) => {
    if (!label || !label.trim()) return;
    const newItem = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
      label: label.trim(),
      color: color,
    };
    const updated = [...items, newItem];
    updateItems(updated);
  };

  const editItem = (id, newLabel, newColor) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, label: newLabel, color: newColor } : item
    );
    updateItems(updated);
  };

  const removeItem = (id) => {
    const updated = items.filter((item) => item.id !== id);
    updateItems(updated);
  };

  const clearAllItems = () => {
    updateItems([]);
  };

  const addWinnerToHistory = (winnerItem) => {
    if (!winnerItem) return;
    const historyEntry = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
      label: winnerItem.label,
      timestamp: new Date().toLocaleTimeString(),
    };
    setHistory((prev) => [historyEntry, ...prev]);
    setWinnerResult(winnerItem);
    broadcastMessage('WINNER_RESULT', winnerItem);
  };

  const closeWinnerModal = () => {
    setWinnerResult(null);
    broadcastMessage('WINNER_CLOSE', null);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const resetItemsDefault = () => {
    updateItems(DEFAULT_ITEMS);
  };

  const toggleCanWin = (id) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, canWin: item.canWin === false ? true : false } : item
    );
    updateItems(updated);
  };

  const setAllCanWin = (canWinState, targetItemIds = null) => {
    const updated = items.map((item) => {
      if (!targetItemIds || targetItemIds.includes(item.id)) {
        return { ...item, canWin: canWinState };
      }
      return item;
    });
    updateItems(updated);
  };

  return (
    <WheelContext.Provider
      value={{
        items,
        setItems: updateItems,
        addItem,
        editItem,
        removeItem,
        clearAllItems,
        toggleCanWin,
        setAllCanWin,
        history,
        addWinnerToHistory,
        clearHistory,
        winnerResult,
        setWinnerResult,
        closeWinnerModal,
        spinEvent,
        isSpinning,
        setIsSpinning,
        resetItemsDefault,
        broadcastMessage,
      }}
    >
      {children}
    </WheelContext.Provider>
  );
}

export function useWheel() {
  const context = useContext(WheelContext);
  if (!context) {
    throw new Error('useWheel must be used within WheelProvider');
  }
  return context;
}
