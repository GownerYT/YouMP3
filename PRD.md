# YouMP3

La idea es crear una aplicación de consola en un solo .exe en javascript que permita pegar el link de un video de YouTube y te lo convierta en un archivo mp3 en la ruta especificada.

## Librerias

El proyecto usará principalmente:

- Node.js
- JavaScript
- figlet
- chalk
- @yao-pkg/pkg
- ffmpeg
- youtube-dl-exec

## Funcionamiento

Al abrir la app que será un solo archivo .exe se ejecuta la terminal con un texto de título rojo usando figlet en grande que ponga "YouMP3" con un subtitulo en rojo sin figlet que ponga "YouTube to MP3 converter".

Luego habrá un mensaje que pida el link del video de YouTube al usuario validando que el link sea valido mediante el chequeo de que contenga "youtube.com" u otras variaciones.

Una vez se haya introducido un link válido entonces se pedirá al usuario la ruta donde se guardará el video que por defecto aparecerá introducida la ruta de la carpeta de descargas del usuario para que pueda darle enter y que lo guarde en dicha ruta.

Una vez especificada la ruta se ejecutará la conversión y se guardará el archivo mp3 del video en la ruta especificada limpiando la consola y volviendo al principio.

En cualquier momento el usuario puede escribir `exit` para salir de la aplicación o `clear` para volver al principio del programa.

## Punto de Partida

Partimos de un archivo `package.json`:

```Bash
{
  "name": "YouMP3",
  "version": "1.0.0",
  "description": "A js youtube to mp3 converter in a single .exe.",
  "main": "main.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "node main.js"
  },
  "author": "Gabriel Sánchez",
  "license": "ISC",
  "type": "module"
}

```

Y de un archivo `main.js`:

```Bash
function main(){
    console.log("Hello world");
}

main();
```

## Distribución

La dist será un solo archivo .exe ejecutable.

## Opcional

Es posible que se implemente un icono customizado para el archivo .exe aunque aún no es seguro por lo que por ahora se ignora esta feature.
