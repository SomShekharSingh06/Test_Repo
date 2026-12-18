import * as XSLX from 'xlsx';
import path from 'node:path';

export function readExcel(filePath:string, sheetName:string){
    const fullPath = path.join(__dirname,filePath);

    const workbook = XSLX.readFile(fullPath);
    const sheet = workbook.Sheets[sheetName];

    const data = XSLX.utils.sheet_to_json(sheet);

    return data;
}
