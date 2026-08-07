import React, { useState } from 'react';
import { useWheel } from '../../contexts/WheelContext';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../UI/Button';
import './Controller.css';

export default function BulkInput() {
  const { setItems } = useWheel();
  const { t } = useLanguage();
  const [text, setText] = useState('');

  const handleApplyBulk = () => {
    if (!text.trim()) return;

    // Split by newlines, commas, or semicolons
    const entries = text
      .split(/[\r\n,;]+/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const newItems = entries.map((label) => ({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
      label: label,
      color: null,
    }));

    setItems(newItems);
    setText('');
  };

  return (
    <div className="controller-bulk-input">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={t('bulkPlaceholder')}
        rows={8}
        className="bulk-textarea"
      />
      <Button variant="primary" size="md" onClick={handleApplyBulk} disabled={!text.trim()}>
        {t('applyBulk')}
      </Button>
    </div>
  );
}
