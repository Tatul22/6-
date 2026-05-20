import fs from 'fs';

// BEGIN
export function compareFileSizes(file1, file2, callback) {
  fs.stat(file1, (err1, stat1) => {
    if (err1) {
      callback(err1);
      return;
    }
    
    fs.stat(file2, (err2, stat2) => {
      if (err2) {
        callback(err2);
        return;
      }
      
      const result = Math.sign(stat1.size - stat2.size);
      callback(null, result);
    });
  });
}
// END