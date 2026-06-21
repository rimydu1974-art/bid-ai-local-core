import * as fs from 'fs';
import * as path from 'path';
import { ParsedDocument, TableData, DocumentMetadata } from './types';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdfParseLib = require('pdf-parse');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const mammoth = require('mammoth');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const XLSX = require('xlsx');

const pdfParse = pdfParseLib.default || pdfParseLib;

/**
 * 解析本地文件
 */
export async function parseLocalFile(filePath: string): Promise<ParsedDocument> {
  const buffer = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  
  let content = '';
  let tables: TableData[] = [];

  switch (ext) {
    case '.pdf':
      const pdfResult = await parsePDF(buffer);
      content = pdfResult.content;
      tables = pdfResult.tables;
      break;

    case '.doc':
    case '.docx':
      const docResult = await parseWord(buffer);
      content = docResult.content;
      tables = docResult.tables;
      break;

    case '.xls':
    case '.xlsx':
      const excelResult = await parseExcel(buffer);
      content = excelResult.content;
      tables = excelResult.tables;
      break;

    default:
      throw new Error(`不支持的文件格式: ${ext}`);
  }

  const metadata: DocumentMetadata = {
    fileName: path.basename(filePath),
    fileSize: buffer.length,
    fileType: ext,
  };

  return { content, tables, metadata };
}

/**
 * 解析Buffer数据
 */
export async function parseBuffer(
  buffer: Buffer,
  fileName: string
): Promise<ParsedDocument> {
  const ext = path.extname(fileName).toLowerCase();
  
  let content = '';
  let tables: TableData[] = [];

  switch (ext) {
    case '.pdf':
      const pdfResult = await parsePDF(buffer);
      content = pdfResult.content;
      tables = pdfResult.tables;
      break;

    case '.doc':
    case '.docx':
      const docResult = await parseWord(buffer);
      content = docResult.content;
      tables = docResult.tables;
      break;

    case '.xls':
    case '.xlsx':
      const excelResult = await parseExcel(buffer);
      content = excelResult.content;
      tables = excelResult.tables;
      break;

    default:
      throw new Error(`不支持的文件格式: ${ext}`);
  }

  const metadata: DocumentMetadata = {
    fileName,
    fileSize: buffer.length,
    fileType: ext,
  };

  return { content, tables, metadata };
}

async function parsePDF(buffer: Buffer): Promise<{ content: string; tables: TableData[] }> {
  const data = await pdfParse(buffer);
  return {
    content: data.text,
    tables: [], // PDF表格提取需要更复杂的处理
  };
}

async function parseWord(buffer: Buffer): Promise<{ content: string; tables: TableData[] }> {
  const result = await mammoth.extractRawText({ buffer });
  return {
    content: result.value,
    tables: [], // Word表格提取需要额外处理
  };
}

async function parseExcel(buffer: Buffer): Promise<{ content: string; tables: TableData[] }> {
  const workbook = XLSX.read(buffer, { type: 'buffer' });
  const tables: TableData[] = [];
  let allContent = '';

  for (const sheetName of workbook.SheetNames) {
    const sheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });
    
    if (data.length > 0) {
      const headers = (data[0] as string[]).map(String);
      const rows = data.slice(1).map((row: unknown[]) => 
        row.map(cell => String(cell || ''))
      );

      tables.push({
        name: sheetName,
        headers,
        rows,
      });

      allContent += `[${sheetName}]\n`;
      allContent += headers.join(' | ') + '\n';
      rows.forEach(row => {
        allContent += row.join(' | ') + '\n';
      });
      allContent += '\n';
    }
  }

  return { content: allContent, tables };
}
