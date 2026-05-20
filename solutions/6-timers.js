import fs from 'fs';

// BEGIN
export default function watch(filePath, interval, callback) {
  let lastMtime = null;

  fs.stat(filePath, (err, stats) => {
    if (err) {
      callback(err);
      return;
    }
    lastMtime = stats.mtimeMs;
  });

  const timerId = setInterval(() => {
    fs.stat(filePath, (err, stats) => {
      if (err) {
        clearInterval(timerId);
        callback(err);
        return;
      }

      if (lastMtime !== null && stats.mtimeMs !== lastMtime) {
        lastMtime = stats.mtimeMs;
        callback(null);
      }
    });
  }, interval);

  return timerId;
}
// END
