import fs from 'fs';

// BEGIN
export function move(sourcePath, destPath, callback) {
  fs.readFile(sourcePath, 'utf-8', (readErr, data) => {
    if (readErr) {
      callback(readErr);
      return;
    }

    fs.writeFile(destPath, data, 'utf-8', (writeErr) => {
      if (writeErr) {
        callback(writeErr);
        return;
      }

      fs.unlink(sourcePath, (unlinkErr) => {
        if (unlinkErr) {
          callback(unlinkErr);
          return;
        }

        callback(null);
      });
    });
  });
}
// END
