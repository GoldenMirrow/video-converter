const { exec } = require("child_process");

function resizeVideo(input, output, width, height) {
  return new Promise((resolve, reject) => {
    const cmd = `ffmpeg -i "${input}" -vf "scale=${width}:${height}" -c:v libx264 -crf 23 -c:a copy "${output}"`;
    console.log("▶ Ejecutando:", cmd);
    exec(cmd, (err) => {
      if (err) return reject(err);
      console.log("✅ Video redimensionado:", output);
      resolve();
    });
  });
}

module.exports = { resizeVideo };
