/**
 * Parses uploaded CSV or TXT file into item objects array.
 * @param {File} file 
 * @returns {Promise<Array<{id: string, label: string, color: string|null}>>}
 */
export function parseImportFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file provided'));
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const content = e.target.result || '';
        const lines = content
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter((line) => line.length > 0);

        const items = lines.map((line) => {
          // If line has comma (CSV format: label, color)
          const parts = line.split(',');
          const label = parts[0].replace(/^["']|["']$/g, '').trim();
          const color = parts[1] ? parts[1].replace(/^["']|["']$/g, '').trim() : null;

          return {
            id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
            label: label,
            color: color && (color.startsWith('#') || color.startsWith('hsl') || color.startsWith('rgb')) ? color : null,
          };
        });

        resolve(items);
      } catch (err) {
        reject(new Error('Failed to parse file: ' + err.message));
      }
    };

    reader.onerror = () => {
      reject(new Error('Error reading file'));
    };

    reader.readAsText(file);
  });
}
