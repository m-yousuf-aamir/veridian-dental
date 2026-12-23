const fs = require("fs");

if (process.platform === "win32") {
  const origReadlink = fs.readlink;
  fs.readlink = function patchedReadlink(path, options, callback) {
    if (typeof options === "function") {
      callback = options;
      options = undefined;
    }
    const wrapped = (err, linkString) => {
      if (err && err.code === "EISDIR") {
        err.code = "EINVAL";
      }
      callback(err, linkString);
    };
    return options !== undefined
      ? origReadlink.call(fs, path, options, wrapped)
      : origReadlink.call(fs, path, wrapped);
  };

  const origReadlinkSync = fs.readlinkSync;
  fs.readlinkSync = function patchedReadlinkSync(path, options) {
    try {
      return options !== undefined
        ? origReadlinkSync.call(fs, path, options)
        : origReadlinkSync.call(fs, path);
    } catch (err) {
      if (err && err.code === "EISDIR") {
        err.code = "EINVAL";
      }
      throw err;
    }
  };

  const origPromisesReadlink = fs.promises.readlink;
  fs.promises.readlink = async function patchedPromisesReadlink(path, options) {
    try {
      return options !== undefined
        ? await origPromisesReadlink.call(fs.promises, path, options)
        : await origPromisesReadlink.call(fs.promises, path);
    } catch (err) {
      if (err && err.code === "EISDIR") {
        err.code = "EINVAL";
      }
      throw err;
    }
  };
}
