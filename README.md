# Video Toolkit

Herramienta de línea de comandos para procesar videos con FFmpeg. Permite convertir formatos, cambiar resolución, extraer audio y comprimir archivos de video de forma interactiva.

## Características

- Conversión entre formatos: MP4, AVI, MKV, MPG, MOV, WEBM
- Cambio de resolución: 240p, 360p, 480p, 720p, 1080p
- Extracción de audio en MP3 con distintas calidades: alta (320 kbps), media (192 kbps), baja (128 kbps)
- Compresión de video con porcentaje de reducción ajustable (1-99)
- Interfaz interactiva en terminal con selección de archivos y opciones
- Nombres de salida únicos que no sobrescriben archivos existentes

## Requisitos

- Node.js 16 o superior
- FFmpeg instalado y disponible en el PATH del sistema

### Instalación de FFmpeg

En Termux:

```bash
pkg install ffmpeg
```

En Debian/Ubuntu:

```bash
sudo apt install ffmpeg
```

En macOS (Homebrew):

```bash
brew install ffmpeg
```

Instalación

```bash
git clone https://github.com/GoldenMirrow/video-converter.git
cd video-converter
npm install
```

Uso

1. Coloca los videos que quieres procesar dentro de la carpeta videos/ en la raíz del proyecto. Si no existe, se creará automáticamente al ejecutar la herramienta.
2. Ejecuta el programa:

```bash
node index.js
```

3. Selecciona un video de la lista y elige la operación deseada en el menú interactivo.

Estructura del proyecto

```
video-converter/
├── index.js                 # Punto de entrada, menú interactivo
├── modules/
│   ├── convert.js           # Conversión entre formatos
│   ├── resize.js            # Cambio de resolución
│   ├── extractAudio.js      # Extracción de audio
│   ├── compress.js          # Compresión con reducción porcentual
│   └── utils.js             # Utilidades compartidas
├── videos/                  # Carpeta de entrada de videos
├── package.json
├── LICENSE
└── README.md
```

Formatos soportados

Extensiones de entrada aceptadas en la carpeta videos/:

· .mp4
· .mpg
· .avi
· .mkv
· .mov
· .webm
· .flv
· .m4v

Operaciones disponibles

Convertir a otro formato

Regenera el video completo en el formato seleccionado usando el códec H.264 para video y AAC para audio. Los formatos de salida disponibles son MP4, AVI, MKV, MPG, MOV y WEBM.

Cambiar resolución

Redimensiona el video a la resolución seleccionada manteniendo el audio original. Las resoluciones disponibles son:

· 426x240 (240p)
· 640x360 (360p)
· 854x480 (480p)
· 1280x720 (720p)
· 1920x1080 (1080p)

Extraer audio

Genera un archivo MP3 con el audio del video. La calidad se ajusta según el bitrate elegido:

· Alta: 320 kbps
· Media: 192 kbps
· Baja: 128 kbps

Comprimir video

Reduce el tamaño del archivo según el porcentaje indicado por el usuario. El bitrate de video y audio se ajusta dinámicamente según la reducción solicitada:

· Reducción ligera (hasta 30 por ciento): prioriza calidad
· Reducción media (hasta 60 por ciento): balance entre calidad y tamaño
· Reducción agresiva (más de 60 por ciento): prioriza tamaño

Se muestra el tamaño original y el tamaño final del archivo tras la compresión.

Convención de nombres de salida

Los archivos generados se guardan en la misma carpeta que el video original con un sufijo que describe la operación:

· nombre_convertido.mp4
· nombre_redimensionado.mp4
· nombre_audio.mp3
· nombre_comprimido.mp4

Si el archivo de salida ya existe, se agrega un número incremental para evitar sobrescribir: nombre_convertido_1.mp4, nombre_convertido_2.mp4, y así sucesivamente.

Tecnologías utilizadas

· inquirer para los menús interactivos
· chalk para colorear la salida en terminal
· figlet para el banner de bienvenida
· ora para los indicadores de progreso
· fluent-ffmpeg como envoltorio de FFmpeg

Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo LICENSE para más detalles.