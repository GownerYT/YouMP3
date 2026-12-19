import chalk from "chalk";
import figlet from "figlet";
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const log = console.log;

async function main(){
    const title = await figlet.text("YouMP3");
    const rl = readline.createInterface({ input, output });
    
    log(chalk.red(title));

    log(chalk.red("YouTube to MP3 converter"));

    const userName = await rl.question("¿Cuál es tu nombre?\n");

    log(`¡Hola, ${userName}!`);

    rl.close();
}

main();