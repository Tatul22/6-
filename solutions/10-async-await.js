import fsp from 'fs/promises';

// BEGIN
export async function exchange(path1, path2) {
  const [content1, content2] = await Promise.all([
    fs.readFile(path1, 'utf-8'),
    fs.readFile(path2, 'utf-8'),
  ]);

  await Promise.all([
    fs.writeFile(path1, content2, 'utf-8'),
    fs.writeFile(path2, content1, 'utf-8'),
  ]);
}
// END