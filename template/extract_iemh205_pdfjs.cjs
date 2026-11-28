const fs = require('fs');
const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');

async function extractPerPage() {
  const filePath = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 09\\Ganita manjaro part 2\\iemh2dd\\iemh205.pdf';
  const data = new Uint8Array(fs.readFileSync(filePath));
  
  const loadingTask = pdfjsLib.getDocument({ data });
  const pdfDoc = await loadingTask.promise;
  const numPages = pdfDoc.numPages;
  console.log(`Document loaded successfully. Total Pages: ${numPages}`);

  const pageSummaries = [];

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    const page = await pdfDoc.getPage(pageNum);
    const textContent = await page.getTextContent();
    const strings = textContent.items.map(item => item.str);
    const fullText = strings.join(' ').replace(/\s+/g, ' ').trim();
    
    // Extract first 150 characters and last 100 characters to identify headings, page numbers, and examples
    pageSummaries.push({
      page: pageNum,
      snippet: fullText.substring(0, 300),
      textLength: fullText.length,
      fullText: fullText
    });
  }

  fs.writeFileSync('C:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\template\\iemh205_page_by_page.json', JSON.stringify(pageSummaries, null, 2), 'utf8');
  console.log('Saved page_by_page data. Showing first 3 pages:');
  for (let i = 0; i < Math.min(3, pageSummaries.length); i++) {
    console.log(`--- PAGE ${pageSummaries[i].page} ---`);
    console.log(pageSummaries[i].snippet);
  }
}

extractPerPage().catch(console.error);
