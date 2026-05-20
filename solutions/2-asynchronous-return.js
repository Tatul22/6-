import fs from 'fs';

// BEGIN
export default function write(filePath, data, callback) {
  fs.writeFile(filePath, data, 'utf-8', (err) => {
    if (err) {
      return;
    }
    callback();
  });
}
// END