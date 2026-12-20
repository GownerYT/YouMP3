import path from "node:path";
import {
    isValidYoutubeUrl,
    directoryExists
} from "./main.js";

import os from 'node:os';

describe("Main tests", ()=>{
    describe("Valid YouTube URL tests", ()=>{
        test("Entering valid YouTube URL", ()=>{
            expect(isValidYoutubeUrl("https://youtube.com")).toBe(true);
        });

        test("Entering invalid YouTube URL", ()=>{
            expect(isValidYoutubeUrl("https://google.com")).toBe(false);
        });

        test("Not entering a url", ()=>{
            expect(isValidYoutubeUrl("not a valir url")).toBe(false);
        });

    });

    describe("Directory exists tests", ()=>{
        const homePath = os.homedir();
        const downloadsPath = path.join(homePath, "Downloads");

        test("Correct path entered", async ()=>{
            expect(await directoryExists(downloadsPath)).toBe(true);
        });

        test("Wrong path entered", async ()=>{
            expect(await directoryExists("castaña")).toBe(false);
        });
    });


});