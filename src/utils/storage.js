/**
 * Downloads current application configuration as a JSON file.
 * @param {Object} data - { items, theme, settings, history }
 */
export function exportConfigJSON(data) {
  const payload = {
    app: 'SpinWheelApp',
    version: 1,
    exportedAt: new Date().toISOString(),
    ...data,
  };

  const jsonString = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = `spinwheel-config-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Validates and reads imported JSON configuration file.
 * @param {File} file 
 * @returns {Promise<Object>}
 */
export function importConfigJSON(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file provided'));
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed.items || !Array.isArray(parsed.items)) {
          throw new Error('Invalid JSON format: missing items array.');
        }
        resolve(parsed);
      } catch (err) {
        reject(new Error('Invalid configuration JSON file: ' + err.message));
      }
    };

    reader.onerror = () => reject(new Error('Failed to read JSON file'));
    reader.readAsText(file);
  });
}
