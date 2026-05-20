import fs from 'fs';

// BEGIN
export default function print(filePath) {
  fs.readFile(filePath, 'utf-8', (err, data) => {
    if (err) {
      return;
    }
    console.log(data);
  });
}
// END
