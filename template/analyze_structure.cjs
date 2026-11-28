const fs = require('fs');

const pages = JSON.parse(fs.readFileSync('C:\\Users\\Manoj\\nextsemorg\\worksheet.nextsem.online\\template\\iemh205_page_by_page.json', 'utf8'));

console.log(`Analyzing ${pages.length} pages:`);

const analysis = pages.map(p => {
  const text = p.fullText;
  
  // Detect section headings
  const sectionMatch = text.match(/13\.\d+(\.\d+)?\s+[A-Za-z\s]+/);
  // Detect examples
  const exampleMatches = text.match(/Example\s+\d+(\.\d+)?/gi) || [];
  // Detect exercise sets
  const exerciseMatches = text.match(/Exercise\s+Set\s+13\.\d+/gi) || text.match(/E\s*x\s*E\s*rcis\s*E\s*s\s*E\s*t\s*13\.\d+/gi) || [];
  // Detect key formulas
  const hasStandardForm = text.includes('ax + by + c = 0');
  const hasSlopeIntercept = text.includes('y = mx + c') || text.includes('y = mx');
  const hasTwoPoints = text.includes('y2 – y1') || text.includes('x2 – x1');

  return {
    pageIndex: p.page,
    textbookPage: p.page + 84, // Starts at 85
    snippet: text.substring(0, 180),
    examples: exampleMatches,
    exercises: exerciseMatches,
    length: text.length
  };
});

analysis.forEach(a => {
  console.log(`P${a.pageIndex} (Book P${a.textbookPage}): len=${a.length} | ex=${a.examples.join(', ')} | exSet=${a.exercises.join(', ')} | ${a.snippet.substring(0, 90)}...`);
});
