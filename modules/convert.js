const { exec } = require("child_process");

function convertVideo(input, output) {
  return new Promise((resolve, reject) => {
    const cmd = `ffmpeg -i "${input}" -c:v libx264 -preset fast -crf 23 -c:a aac "${output}"`;
    console.log("▶ Ejecutando:", cmd);
    exec(cmd, (err) => {
      if (err) return reject(err);
      console.log("✅ Conversión completa:", output);
      resolve();
    });
  });
}

module.exports = { convertVideo };
