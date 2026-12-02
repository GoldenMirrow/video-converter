const { exec } = require("child_process");

function extractAudio(input, output, bitrate = "192k") {
  return new Promise((resolve, reject) => {
    const cmd = `ffmpeg -i "${input}" -b:a ${bitrate} "${output}"`;
    exec(cmd, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
}

module.exports = { extractAudio };
