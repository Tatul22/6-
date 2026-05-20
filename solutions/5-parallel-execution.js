import path from 'path';
import fs from 'fs';
import _ from 'lodash';
import async from 'async';

// BEGIN
export function getDirectorySize(dirPath, callback) {
  fs.readdir(dirPath, (readdirErr, files) => {
    if (readdirErr) {
      callback(readdirErr);
      return;
    }

    const filePaths = files.map((file) => path.join(dirPath, file));

    async.map(filePaths, (filePath, mapCallback) => {
      fs.stat(filePath, (statErr, stats) => {
        if (statErr) {
          mapCallback(statErr);
          return;
        }
        
        if (stats.isFile()) {
          mapCallback(null, stats.size);
        } else {
          mapCallback(null, 0);
        }
      });
    }, (mapErr, sizes) => {
      if (mapErr) {
        callback(mapErr);
        return;
      }

      const totalSize = sizes.reduce((acc, size) => acc + size, 0);
      callback(null, totalSize);
    });
  });
}
// END
