import fsp from 'fs/promises';

// BEGIN
export function getTypes(paths) {
  const promises = paths.map((path) => {
    return fs.stat(path)
      .then((stat) => {
        if (stat.isDirectory()) {
          return 'directory';
        }
        if (stat.isFile()) {
          return 'file';
        }
        return null;
      })
      .catch(() => null);
  });

  return Promise.all(promises);
}
// END