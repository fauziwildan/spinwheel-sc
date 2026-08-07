import React from 'react';
import { Trophy, Trash2 } from 'lucide-react';
import { useWheel } from '../../contexts/WheelContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../UI/Button';
import './History.css';

export default function History() {
  const { history, clearHistory } = useWheel();
  const { t } = useLanguage();

  return (
    <div className="history-panel">
      <div className="history-header-bar">
        <span style={{ fontSize: '0.8125rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
          {history.length} {t('history')}
        </span>
        {history.length > 0 && (
          <Button variant="destructive" size="sm" onClick={clearHistory} icon={Trash2}>
            {t('clearHistory')}
          </Button>
        )}
      </div>

      <div className="history-list">
        {history.length === 0 ? (
          <p className="no-history-text">{t('noHistory')}</p>
        ) : (
          history.map((entry) => (
            <div key={entry.id} className="history-item-row">
              <div className="history-item-label">
                <Trophy size={16} style={{ color: 'var(--primary)' }} />
                <span>{entry.label}</span>
              </div>
              <span className="history-item-time">{entry.timestamp}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
