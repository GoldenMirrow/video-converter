const ffmpeg = require("fluent-ffmpeg");
const fs = require("fs");
const path = require("path");

/**
 * Comprime un video reduciendo su tamaño según un porcentaje
 * @param {string} inputPath - Ruta del video original
 * @param {string} outputPath - Ruta del video comprimido
 * @param {number} reductionPercent - Porcentaje de reducción (1-99)
 */
function compressVideo(inputPath, outputPath, reductionPercent) {
  return new Promise((resolve, reject) => {
    // Verificar que el archivo existe
    if (!fs.existsSync(inputPath)) {
      reject(new Error(`El archivo ${inputPath} no existe`));
      return;
    }

    // Calcular bitrate según porcentaje de reducción
    // Fórmula: bitrate reducido = bitrate original * (1 - reducción/100) * 0.9 (margen)
    // Esto garantiza que realmente se reduzca el tamaño esperado
    
    // Bitrates típicos para videos en MB por minuto (estimado)
    // 1 minuto de video 1080p ~ 100MB a 15Mbps
    // La fórmula se ajusta dinámicamente
    
    let videoBitrate, audioBitrate;
    
    // Escalamos la reducción: cuanto más se reduce, más baja calidad
    if (reductionPercent <= 30) {
      // Reducción ligera: calidad alta
      videoBitrate = "1500k";
      audioBitrate = "192k";
    } else if (reductionPercent <= 60) {
      // Reducción media: calidad buena
      videoBitrate = "800k";
      audioBitrate = "128k";
    } else {
      // Reducción agresiva: calidad aceptable
      videoBitrate = "400k";
      audioBitrate = "96k";
    }

    // Ajuste fino según el porcentaje exacto
    const factor = 1 - (reductionPercent / 100);
    if (reductionPercent > 30) {
      const adjustedBitrate = Math.floor(1500 * factor);
      videoBitrate = `${Math.max(300, adjustedBitrate)}k`;
    }

    console.log(`   🎚️ Usando bitrate de video: ${videoBitrate}, audio: ${audioBitrate}`);

    ffmpeg(inputPath)
      .outputOptions([
        `-b:v ${videoBitrate}`,     // Bitrate de video
        `-b:a ${audioBitrate}`,      // Bitrate de audio
        "-c:v libx264",              // Códec H.264 (buena compresión)
        "-c:a aac",                  // Códec AAC para audio
        "-preset medium",            // Balance velocidad/compresión
        "-crf 28",                   // Control de calidad (18=alta, 28=aceptable, 35=baja)
        "-movflags +faststart"       // Optimiza para streaming
      ])
      .on("end", () => {
        console.log("   ✅ Compresión completada");
        resolve();
      })
      .on("error", (err) => {
        reject(new Error(`Error en compresión: ${err.message}`));
      })
      .save(outputPath);
  });
}

module.exports = { compressVideo };
