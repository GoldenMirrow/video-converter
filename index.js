const inquirer = require("inquirer");
const chalk = require("chalk");
const figlet = require("figlet");
const ora = require("ora");
const path = require("path");
const fs = require("fs");

// Importar módulos
const { convertVideo } = require("./modules/convert");
const { resizeVideo } = require("./modules/resize");
const { extractAudio } = require("./modules/extractAudio");
const { compressVideo } = require("./modules/compress");

const VIDEOS_DIR = path.join(__dirname, "videos");

// Función para listar videos
function listVideoFiles() {
  if (!fs.existsSync(VIDEOS_DIR)) {
    fs.mkdirSync(VIDEOS_DIR, { recursive: true });
    return [];
  }
  
  const files = fs.readdirSync(VIDEOS_DIR);
  const videoExtensions = [".mp4", ".mpg", ".avi", ".mkv", ".mov", ".webm", ".flv", ".ts"];
  const videoFiles = files.filter(file => 
    videoExtensions.includes(path.extname(file).toLowerCase())
  );
  
  return videoFiles;
}

// Función para generar nombre único
function generateOutputName(inputPath, suffix) {
  const dir = path.dirname(inputPath);
  const ext = path.extname(inputPath);
  const name = path.basename(inputPath, ext);
  const cleanName = name.replace(/_(convertido|redimensionado|audio|comprimido)$/, "");
  return path.join(dir, `${cleanName}_${suffix}`);
}

// Función para obtener tamaño del archivo
function getFileSizeMB(filePath) {
  const stats = fs.statSync(filePath);
  return stats.size / (1024 * 1024);
}

// Menú principal
async function showMenu(inputFile, originalName) {
  console.log(chalk.cyan(`\n📼 Video actual: ${chalk.bold(originalName)}\n`));
  
  const { option } = await inquirer.prompt([
    {
      type: "list",
      name: "option",
      message: chalk.green("🎬 Selecciona una opción:"),
      choices: [
        "1. Convertir a otro formato",
        "2. Cambiar resolución", 
        "3. Extraer audio",
        "4. Comprimir video",
        "5. Seleccionar otro video",
        "6. Salir"
      ],
    },
  ]);

  try {
    if (option === "1. Convertir a otro formato") {
      const { format } = await inquirer.prompt([
        {
          type: "list",
          name: "format",
          message: "🎞️ Elige el formato:",
          choices: ["mp4", "avi", "mkv", "mpg", "mov", "webm"],
        },
      ]);
      const outputFile = generateOutputName(inputFile, `convertido.${format}`);
      const spinner = ora("Convirtiendo video...").start();
      await convertVideo(inputFile, outputFile);
      spinner.succeed(`✅ Conversión completa: ${path.basename(outputFile)}`);
    }
    else if (option === "2. Cambiar resolución") {
      const { resolution } = await inquirer.prompt([
        {
          type: "list",
          name: "resolution",
          message: "📐 Selecciona la resolución:",
          choices: [
            "426x240 (240p)",
            "640x360 (360p)",
            "854x480 (480p)",
            "1280x720 (720p)",
            "1920x1080 (1080p)"
          ],
        },
      ]);
      const [width, height] = resolution.split(" ")[0].split("x").map(Number);
      const outputFile = generateOutputName(inputFile, `redimensionado.mp4`);
      const spinner = ora("Redimensionando video...").start();
      await resizeVideo(inputFile, outputFile, width, height);
      spinner.succeed(`✅ Video redimensionado: ${path.basename(outputFile)}`);
    }
    else if (option === "3. Extraer audio") {
      const { quality } = await inquirer.prompt([
        {
          type: "list",
          name: "quality",
          message: "🎵 Calidad del audio:",
          choices: [
            "Alta (320 kbps)",
            "Media (192 kbps)",
            "Baja (128 kbps)"
          ],
        },
      ]);
      let bitrate = "192k";
      if (quality === "Alta (320 kbps)") bitrate = "320k";
      if (quality === "Baja (128 kbps)") bitrate = "128k";
      
      const outputFile = generateOutputName(inputFile, `audio.mp3`);
      const spinner = ora("Extrayendo audio...").start();
      await extractAudio(inputFile, outputFile, bitrate);
      spinner.succeed(`✅ Audio extraído: ${path.basename(outputFile)}`);
    }
    else if (option === "4. Comprimir video") {
      const currentSize = getFileSizeMB(inputFile);
      console.log(chalk.cyan(`\n Tamaño actual: ${currentSize.toFixed(2)} MB`));
      
      const { percent } = await inquirer.prompt([
        {
          type: "input",
          name: "percent",
          message: " ¿Qué porcentaje quieres reducir? (1-99):",
          validate: (value) => {
            const num = parseInt(value);
            if (isNaN(num) || num < 1 || num > 99) return "Ingresa un número entre 1 y 99";
            return true;
          },
        },
      ]);
      
      const outputFile = generateOutputName(inputFile, `comprimido.mp4`);
      const spinner = ora(`Comprimiendo (${percent}% menos)...`).start();
      await compressVideo(inputFile, outputFile, parseInt(percent));
      
      const newSize = getFileSizeMB(outputFile);
      spinner.succeed(`✅ Compresión completada: ${path.basename(outputFile)}`);
      console.log(chalk.green(`   📦 ${currentSize.toFixed(2)} MB → ${newSize.toFixed(2)} MB`));
    }
    else if (option === "5. Seleccionar otro video") {
      console.log(chalk.yellow("\n Volviendo a la selección...\n"));
      return await main();
    }
    else if (option === "6. Salir") {
      console.log(chalk.red("\n ¡Hasta luego!\n"));
      process.exit(0);
    }
  } catch (error) {
    console.log(chalk.red(`\n❌Error: ${error.message}\n`));
  }

  // Preguntar si quiere seguir
  const { again } = await inquirer.prompt([
    {
      type: "confirm",
      name: "again",
      message: "¿Quieres hacer otra operación con el mismo video?",
      default: true,
    },
  ]);

  if (again) {
    await showMenu(inputFile, originalName);
  } else {
    await main();
  }
}

// Función principal
async function main() {
  console.clear();
  console.log(chalk.cyan(figlet.textSync("Video Toolkit", { horizontalLayout: "full" })));
  console.log(chalk.yellow("\n Herramienta para procesar videos con FFmpeg \n"));
  console.log(chalk.white(" \n Conversión | Redimensión | Extraer audio | Compresión \n"));

  const videos = listVideoFiles();
  
  if (videos.length === 0) {
    console.log(chalk.red(" No se encontraron videos en la carpeta 'videos'"));
    console.log(chalk.yellow(` Crea la carpeta '${VIDEOS_DIR}' y coloca videos allí\n`));
    return;
  }

  console.log(chalk.green(` Se encontraron ${videos.length} video(s):\n`));
  videos.forEach((v, i) => console.log(`   ${i + 1}. ${v}`));
  console.log("");

  const { chosenFile } = await inquirer.prompt([
    {
      type: "list",
      name: "chosenFile",
      message: "🎥 Selecciona un video:",
      choices: videos,
    },
  ]);

  const inputFile = path.join(VIDEOS_DIR, chosenFile);
  console.log(chalk.green(`\n✅ Video seleccionado: ${chalk.bold(chosenFile)}\n`));
  
  await showMenu(inputFile, chosenFile);
}

// Ejecutar
main().catch(console.error);
