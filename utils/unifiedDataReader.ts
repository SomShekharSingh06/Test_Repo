import path from "path";
import { readCSV } from "./csvreader";
import { readExcel } from "./Excelreader";
import fs from 'fs';

export function readData(filepath: string, sheetName?: string) {
    //Checking for extension of the files
    const ext = path.extname(filepath).toLowerCase();

    switch (ext) {
        case ".csv":
            console.log("Loading the csv file");
            return readCSV(filepath);

        case ".json":
            console.log("Returning data from .json file ");
            const jsonData = fs.readFileSync(filepath, 'utf-8');
            return JSON.parse(jsonData); 

        case ".xlsx":
            console.log("Parsing the .xlsx file to read data ")
            return readExcel(filepath, sheetName || 'Sheet1');

            default:
                throw new Error(`Unsupported file type : ${ext}`);
    }
}