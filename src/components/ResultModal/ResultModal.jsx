import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Trash2, Check } from 'lucide-react';
import { useWheel } from '../../contexts/WheelContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Modal from '../UI/Modal';
import Button from '../UI/Button';
import './ResultModal.css';

export default function ResultModal({ isViewOnly: propIsViewOnly }) {
  const { winnerResult, closeWinnerModal, removeItem } = useWheel();
  const { t } = useLanguage();

  const isViewOnly =
    propIsViewOnly !== undefined
      ? propIsViewOnly
      : new URLSearchParams(window.location.search).get('view') === 'true';

  useEffect(() => {
    if (winnerResult) {
      // Single lightweight burst on modal open (0 lag)
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        disableForReducedMotion: true,
      });

      // Small secondary side bursts after 250ms
      const timer = setTimeout(() => {
        confetti({
          particleCount: 25,
          angle: 60,
          spread: 45,
          origin: { x: 0.1, y: 0.65 },
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: 25,
          angle: 120,
          spread: 45,
          origin: { x: 0.9, y: 0.65 },
          disableForReducedMotion: true,
        });
      }, 250);

      return () => clearTimeout(timer);
    }
  }, [winnerResult]);

  if (!winnerResult) return null;

  const handleRemoveWinner = () => {
    if (winnerResult && winnerResult.id) {
      removeItem(winnerResult.id);
    }
    closeWinnerModal();
  };

  const handleContinue = () => {
    closeWinnerModal();
  };

  return (
    <Modal
      isOpen={!!winnerResult}
      onClose={closeWinnerModal}
      hideClose={isViewOnly}
    >
      <div className="winner-modal-content">
        <div className="winner-icon-badge" aria-hidden="true">
          <Trophy size={40} strokeWidth={2} />
        </div>
        <h2 className="winner-title">{t('winnerTitle')}</h2>
        <p className="winner-subtitle">
          {t('winnerSubtitle')}
        </p>
        <div className="winner-name">{winnerResult.label}</div>

        {!isViewOnly ? (
          <div className="winner-actions">
            <Button variant="destructive" size="md" icon={Trash2} onClick={handleRemoveWinner}>
              {t('removeWinner')}
            </Button>
            <Button variant="primary" size="md" icon={Check} onClick={handleContinue}>
              {t('continue')}
            </Button>
          </div>
        ) : null}
      </div>
    </Modal>
  );
}
