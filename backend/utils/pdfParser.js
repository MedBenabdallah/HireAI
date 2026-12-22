import { extractText, getDocumentProxy } from "unpdf";

const MAX_CV_PAGES = 20;

export async function extractTextFromPdf(pdfBuffer) {
  const document = await getDocumentProxy(new Uint8Array(pdfBuffer), {
    isEvalSupported: false,
  });
  try {
    if (document.numPages > MAX_CV_PAGES) {
      throw new Error(`Le PDF dépasse ${MAX_CV_PAGES} pages`);
    }
    const { text } = await extractText(document, { mergePages: true });
    return text.trim();
  } finally {
    await document.loadingTask.destroy();
  }
}
