import fsp from 'fs/promises';

// BEGIN
export function touch(filePath) {
  return fs.readFile(filePath)
    .then(() => {})
    .catch((err) => {
      if (err.code === 'ENOENT') {
        return fs.writeFile(filePath, '');
      }
      throw err;
    });
}
// END