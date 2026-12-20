import chalk from "chalk";
import figlet from "figlet";
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import os from 'node:os';
import path from 'node:path';
import { access, constants } from 'node:fs/promises';
import youtubeDl from "youtube-dl-exec";
//import ffmpegPath from "ffmpeg-static";

const appDirectory = path.dirname(process.execPath);

const ytDlpPath = path.join(appDirectory, "bin", "yt-dlp.exe");
const ffmpegPath = path.join(appDirectory, "bin", "ffmpeg.exe");

const youtubeDlCustom = youtubeDl.create(ytDlpPath);

const log = console.log;

function isValidYoutubeUrl(urlString) {
    let result;

    try {
        const myURL = new URL(urlString);

        if(
            myURL.protocol === "https:" && (
                myURL.hostname === "youtu.be" || 
                myURL.hostname === "m.youtube.com" ||
                myURL.hostname === "youtube.com" ||
                myURL.hostname === "www.youtube.com"
            )
        ){
            result = true;
        } else {
            result = false;
        }

    } catch (error) {
        result = false;
    }

    return result;
}

async function directoryExists(directory) {
    try {
        await access(directory, constants.R_OK | constants.W_OK);
        return true;
    } catch {
        return false;
    }
}

async function main(){
    const title = await figlet.text("YouMP3");
    const rl = readline.createInterface({ input, output });
    
    mainLoop: while(true) {
        log(chalk.red(title));

        log(chalk.red("YouTube to MP3 converter"));

        let enteredURL;

        while (true) {
            enteredURL = await rl.question("Introduce the YouTube URL:\n");

            const correctURL = isValidYoutubeUrl(enteredURL);

            if(enteredURL.trim() === "exit"){
                rl.close();
                return;
            }

            if(enteredURL.trim() === "clear"){
                console.clear();
                continue mainLoop;
            }

            if(correctURL === true){
                log(chalk.green("Valid URL!"));
                break;
            } else {
                log(chalk.red("Invalid URL. Please try again."));
            }
        }

        const rootDir = os.homedir();
        const folderName = "Downloads";
        const downloadsPath = path.join(rootDir,folderName);
        let outputPath;

        while (true) {
            const inputRoute = await rl.question(`Where do you want to save the MP3?\n${chalk.gray(downloadsPath)}\n`);

            outputPath = inputRoute.trim() === "" ? downloadsPath : inputRoute.trim();

            if(inputRoute.trim() === "exit"){
                rl.close();
                return;
            }

            if(inputRoute.trim() === "clear"){
                console.clear();
                continue mainLoop;
            }
            
            const pathExists = await directoryExists(outputPath);

            if (pathExists === true) {
                log(chalk.green("Output directory validated!"));
                break;
            } else {
                log(chalk.red("Directory does not exist or is not accessible. Please try again."));
            }
            
        }    

        const info = await youtubeDlCustom(enteredURL, {dumpSingleJson: true});

        const outputFile = path.join(outputPath,`${info.title}.mp3`);

        log(chalk.gray("Converting video please wait..."));
        

        try {
            const conversion = await youtubeDlCustom(enteredURL, { 
                extractAudio: true, 
                audioFormat: "mp3", 
                audioQuality: 0, 
                output: outputFile,
                ffmpegLocation: ffmpegPath  
            });
            log(chalk.green("Conversion completed successfully!"));
            rl.close();
            return;
            
        } catch {
            log(chalk.red("Error: Could not convert the video to MP3."));
            
        }
    
        
    }
    
}

if (process.env.NODE_ENV !== "test") {
    main();
}

export {
    isValidYoutubeUrl,
    directoryExists
};