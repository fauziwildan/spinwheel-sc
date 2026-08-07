import React, { useRef, useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import { useWheel } from '../../contexts/WheelContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { parseImportFile } from '../../utils/fileParser';
import Button from '../UI/Button';
import './Controller.css';

export default function FileImport() {
  const { setItems } = useWheel();
  const { t } = useLanguage();
  const fileRef = useRef(null);
  const [fileName, setFileName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setErrorMsg('');

    try {
      const parsedItems = await parseImportFile(file);
      if (parsedItems.length === 0) {
        setErrorMsg('File contains no valid text lines.');
        return;
      }
      setItems(parsedItems);
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="controller-file-import">
      <input
        type="file"
        ref={fileRef}
        onChange={handleFileSelect}
        accept=".csv,.txt"
        style={{ display: 'none' }}
      />
      <div className="file-drop-area" onClick={() => fileRef.current?.click()}>
        <Upload size={32} className="upload-icon" />
        <p className="file-drop-title">{t('chooseFile')}</p>
        <p className="file-drop-hint">Supports .CSV and .TXT files</p>
        {fileName && (
          <div className="selected-file-badge">
            <FileText size={14} /> {fileName}
          </div>
        )}
      </div>

      {errorMsg && <p className="file-error-msg">{errorMsg}</p>}

      <Button
        variant="outline"
        size="md"
        onClick={() => fileRef.current?.click()}
        icon={Upload}
        className="w-full"
      >
        {t('importFile')}
      </Button>
    </div>
  );
}
