const fs = require('fs');
const { PDFDocument } = require('pdf-lib');
const pdfParse = require('pdf-parse');

async function extractPages() {
  const filePath = 'C:\\Users\\Manoj\\nextsemorg\\ncert.nextsem.online\\public\\pdf\\Class 09\\Ganita manjaro part 2\\iemh2dd\\iemh205.pdf';
  const dataBuffer = fs.readFileSync(filePath);
  
  const doc = await PDFDocument.load(dataBuffer);
  const totalPages = doc.getPageCount();
  console.log(`TOTAL PAGES in iemh205.pdf: ${totalPages}`);

  const pageTexts = [];

  // Parse page by page using pdf-parse render pager
  function render_page(pageData) {
    let render_options = {
      normalizeWhitespace: false,
      disableCombineTextItems: false
    }
    return pageData.getTextContent(render_options)
      .then(function(textContent) {
        let lastY, text = '';
        for (let item of textContent.items) {
          if (lastY == item.transform[5] || !lastY){
            text += item.str;
          } else {
            text += '\n' + item.str;
          }
          lastY = item.transform[5];
        }
        return text;
      });
  }

  const options = {
    pagerender: render_page
  };

  const data = await pdfParse(dataBuffer, options);
  fs.writeFileSync('C:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\template\\iemh205_raw_text.txt', data.text, 'utf8');
  console.log('Saved raw text to iemh205_raw_text.txt');
  console.log('Sample text (first 500 chars):\n', data.text.substring(0, 500));
}

extractPages().catch(console.error);
