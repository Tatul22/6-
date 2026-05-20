import fsp from 'fs/promises';

// BEGIN
export function reverse(filePath) {
  return fs.readFile(filePath, 'utf-8')
    .then((content) => {
      const lines = content.split('\n');
      const reversedContent = lines.reverse().join('\n');
      return fs.writeFile(filePath, reversedContent, 'utf-8');
    });
}
// END