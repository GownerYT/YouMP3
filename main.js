import chalk from "chalk";
import figlet from "figlet";
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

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

async function main(){
    const title = await figlet.text("YouMP3");
    const rl = readline.createInterface({ input, output });
    
    log(chalk.red(title));

    log(chalk.red("YouTube to MP3 converter"));

    while (true) {
        const enteredURL = await rl.question("Introduce the YouTube URL:\n");

        const correctURL = isValidYoutubeUrl(enteredURL);

        if(correctURL === true){
            log(chalk.green("Valid URL!"));
            break;
        } else {
            log(chalk.red("Invalid URL. Please try again."));
        }
    }

    rl.close();
}

main();