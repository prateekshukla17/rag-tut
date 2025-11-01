import type { mainInputparams } from './types.js';
import axios from 'axios';
import { PDFDocument } from 'pdf-lib';

async function loadpdfFromUrl(url: string): Promise<Buffer> {
  const response = await axios.get(url, { responseType: 'arraybuffer' });
  return response.data;
}

async function DeletePages(pdf: Buffer, pages: Number[]): Promise<Buffer> {
  const pdfDoc = await PDFDocument.load(pdf);
  let numToOffsetBy = 1;

  for (const pageIndex of pages) {
    pdfDoc.removePage(pageIndex.valueOf() - numToOffsetBy);
    numToOffsetBy++;
  }

  const modifiedPdfBytes = await pdfDoc.save();
  return Buffer.from(modifiedPdfBytes);
}

async function main({ paperUrl, name, pagesToDelete }: mainInputparams) {
  // checking if the url is a pdf or not
  if (!paperUrl.endsWith('.pdf')) {
    throw new Error('Only PDF files are supported');
  }

  const pdfasBuffer = await loadpdfFromUrl(paperUrl);

  if (pagesToDelete && pagesToDelete.length > 0) {
    //Todo : Delete Pages
  }
}
