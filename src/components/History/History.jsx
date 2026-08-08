import React from 'react';
import { Trophy, Trash2, FileText, FileSpreadsheet } from 'lucide-react';
import { useWheel } from '../../contexts/WheelContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../UI/Button';
import './History.css';

export default function History() {
  const { history, clearHistory } = useWheel();
  const { t } = useLanguage();

  const downloadFile = (content, filename, mimeType) => {
    const encodedContent = encodeURIComponent(content);
    const dataUri = `data:${mimeType},${encodedContent}`;
    const link = document.createElement('a');
    link.style.position = 'absolute';
    link.style.opacity = '0';
    link.href = dataUri;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToTxt = () => {
    if (history.length === 0) return;
    const lines = history.map((entry, index) => `${index + 1}. ${entry.label} (${entry.timestamp || ''})`);
    const content = `RIWAYAT PEMENANG SC-SPINWHEEL\n=============================\n\n` + lines.join('\n');
    downloadFile(content, `riwayat_pemenang_${Date.now()}.txt`, 'text/plain;charset=utf-8');
  };

  const exportToCsv = () => {
    if (history.length === 0) return;
    const csvRows = ['"No","Nama Pemenang","Waktu"'];
    history.forEach((entry, index) => {
      const escapedLabel = (entry.label || '').replace(/"/g, '""');
      const escapedTime = (entry.timestamp || '').replace(/"/g, '""');
      csvRows.push(`"${index + 1}","${escapedLabel}","${escapedTime}"`);
    });
    downloadFile('\uFEFF' + csvRows.join('\n'), `riwayat_pemenang_${Date.now()}.csv`, 'text/csv;charset=utf-8');
  };

  return (
    <div className="history-panel">
      {/* Header Bar */}
      <div className="history-header-bar">
        <span className="history-title-badge">
          {history.length} {t('history')}
        </span>
        {history.length > 0 && (
          <Button variant="destructive" size="sm" onClick={clearHistory} icon={Trash2}>
            {t('clearHistory')}
          </Button>
        )}
      </div>

      {/* Export Buttons Bar */}
      {history.length > 0 && (
        <div className="history-export-actions">
          <Button variant="outline" size="sm" icon={FileText} onClick={exportToTxt}>
            Export to TXT
          </Button>
          <Button variant="outline" size="sm" icon={FileSpreadsheet} onClick={exportToCsv}>
            Export to CSV
          </Button>
        </div>
      )}

      {/* Winner History List */}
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
