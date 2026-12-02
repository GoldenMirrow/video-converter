const fs = require("fs");
const path = require("path");

const VIDEOS_DIR = path.join(__dirname, "..", "videos");

// Extensiones de video soportadas
const SUPPORTED_EXTENSIONS = [".mp4", ".mpg", ".avi", ".mkv", ".mov", ".webm", ".flv", ".m4v"];

function listVideoFiles() {
  if (!fs.existsSync(VIDEOS_DIR)) {
    fs.mkdirSync(VIDEOS_DIR, { recursive: true });
    return [];
  }

  const files = fs.readdirSync(VIDEOS_DIR);
  const videoFiles = files.filter((file) =>
    SUPPORTED_EXTENSIONS.includes(path.extname(file).toLowerCase())
  );

  return videoFiles;
}

function getVideoPath(filename) {
  return path.join(VIDEOS_DIR, filename);
}

function getFileSizeMB(filePath) {
  const stats = fs.statSync(filePath);
  return stats.size / (1024 * 1024);
}

function generateOutputName(inputPath, suffix) {
  const dir = path.dirname(inputPath);
  const ext = path.extname(inputPath);
  const name = path.basename(inputPath, ext);
  
  // Extraer el nombre base sin sufijos anteriores
  const cleanName = name.replace(/_(convertido|redimensionado|audio|comprimido)$/, "");
  
  let outputPath = path.join(dir, `${cleanName}_${suffix}`);
  
  // Si ya existe, agregar número
  let counter = 1;
  while (fs.existsSync(outputPath)) {
    const nameWithoutExt = outputPath.replace(/\.[^/.]+$/, "");
    const extension = path.extname(outputPath);
    outputPath = `${nameWithoutExt}_${counter}${extension}`;
    counter++;
  }
  
  return outputPath;
}

module.exports = {
  listVideoFiles,
  getVideoPath,
  getFileSizeMB,
  generateOutputName,
  VIDEOS_DIR,
};
