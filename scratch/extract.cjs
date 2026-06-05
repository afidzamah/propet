const fs = require('fs');
const path = require('path');

const legacyDir = path.join(__dirname, '..', 'legacy-html');
const outputDir = path.join(__dirname, '..', 'src', 'data');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Function to extract a variable from an HTML/JS file using regex
function extractVariable(filePath, regex) {
  const content = fs.readFileSync(filePath, 'utf8');
  const match = content.match(regex);
  if (!match) {
    console.error(`Could not match regex in ${filePath}`);
    return null;
  }
  // Evaluate the matched JS string to a real JS object
  try {
    // Wrap in an IIFE or evaluate direct assignment
    const evalStr = `(${match[1]})`;
    return eval(evalStr);
  } catch (err) {
    console.error(`Error evaluating variable from ${filePath}:`, err);
    // Fallback: write match to file to debug
    fs.writeFileSync(path.join(__dirname, 'error_eval.txt'), match[1]);
    return null;
  }
}

console.log('Extracting Jilid 1 Stories...');
const jilid1 = extractVariable(
  path.join(legacyDir, 'kisah-para-nabi-final.html'),
  /const\s+B\s*=\s*(\{[\s\S]+?\n\}\s*);?\s*\n\s*\/\/\s*============\s*IDRIS/
);
// The regex above might be too specific, let's make a more general parser
// We'll read the file and search for the script block or B object declaration.
function parseB(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  // Find where const B = starts, and extract up to the end of the script or let's find the closing brace
  // Since we know the structure, let's find "const B = {" and matching brace
  const startIndex = content.indexOf('const B = {');
  if (startIndex === -1) return null;
  
  // Find the next script closing tag or just find where the script block ends.
  // Or we can find matching braces. Let's count braces to find the exact end of const B
  let braceCount = 0;
  let inString = false;
  let quoteChar = '';
  let i = startIndex + 'const B ='.length;
  
  for (; i < content.length; i++) {
    const char = content[i];
    if (char === '"' || char === "'" || char === '`') {
      if (!inString) {
        inString = true;
        quoteChar = char;
      } else if (quoteChar === char && content[i - 1] !== '\\') {
        inString = false;
      }
    }
    if (!inString) {
      if (char === '{') braceCount++;
      if (char === '}') {
        braceCount--;
        if (braceCount === 0) {
          i++; // include the closing brace
          break;
        }
      }
    }
  }
  const bString = content.substring(startIndex + 'const B ='.length, i);
  try {
    return eval(`(${bString})`);
  } catch (err) {
    console.error(`Error parsing B in ${filePath}:`, err);
    return null;
  }
}

// Similarly for BOOKS arrays in sahabat files
function parseBooksArray(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const startIndex = content.indexOf('var BOOKS = [');
  if (startIndex === -1) {
    // try var BOOKS=[
    const s2 = content.indexOf('var BOOKS=[');
    if (s2 === -1) return null;
  }
  const actualStart = content.indexOf('[', startIndex);
  
  let braceCount = 0;
  let inString = false;
  let quoteChar = '';
  let i = actualStart;
  
  for (; i < content.length; i++) {
    const char = content[i];
    if (char === '"' || char === "'" || char === '`') {
      if (!inString) {
        inString = true;
        quoteChar = char;
      } else if (quoteChar === char && content[i - 1] !== '\\') {
        inString = false;
      }
    }
    if (!inString) {
      if (char === '[') braceCount++;
      if (char === ']') {
        braceCount--;
        if (braceCount === 0) {
          i++;
          break;
        }
      }
    }
  }
  const booksString = content.substring(actualStart, i);
  try {
    return eval(`(${booksString})`);
  } catch (err) {
    console.error(`Error parsing BOOKS in ${filePath}:`, err);
    return null;
  }
}

// Similarly for NABI array in perang file
function parseNabiArray(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const startIndex = content.indexOf('var NABI = [');
  if (startIndex === -1) {
    const s2 = content.indexOf('var NABI=[');
    if (s2 === -1) return null;
  }
  const actualStart = content.indexOf('[', startIndex);
  
  let braceCount = 0;
  let inString = false;
  let quoteChar = '';
  let i = actualStart;
  
  for (; i < content.length; i++) {
    const char = content[i];
    if (char === '"' || char === "'" || char === '`') {
      if (!inString) {
        inString = true;
        quoteChar = char;
      } else if (quoteChar === char && content[i - 1] !== '\\') {
        inString = false;
      }
    }
    if (!inString) {
      if (char === '[') braceCount++;
      if (char === ']') {
        braceCount--;
        if (braceCount === 0) {
          i++;
          break;
        }
      }
    }
  }
  const nabiString = content.substring(actualStart, i);
  try {
    return eval(`(${nabiString})`);
  } catch (err) {
    console.error(`Error parsing NABI in ${filePath}:`, err);
    return null;
  }
}

// Prophet key generator helper
function getProphetKey(title) {
  return title
    .replace(/^Nabi\s+/i, '')
    .replace(/\s+as\.?$/i, '')
    .replace(/\s+secara\s+singkat/i, '')
    .replace(/\s+ﷺ$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

function convertBooksArrayToObject(booksArray) {
  if (!booksArray) return null;
  const obj = {};
  booksArray.forEach(book => {
    const key = getProphetKey(book.title);
    if (!book.color) {
      book.color = key;
    }
    obj[key] = book;
  });
  return obj;
}

// Parse all
const bJilid1 = parseB(path.join(legacyDir, 'kisah-para-nabi-final.html'));
const arrJilid2 = parseBooksArray(path.join(legacyDir, 'nabi-jilid-2.html'));
const arrJilid3 = parseBooksArray(path.join(legacyDir, 'nabi-jilid-3.html'));

const bJilid2 = convertBooksArrayToObject(arrJilid2);
const bJilid3 = convertBooksArrayToObject(arrJilid3);

const booksSahabat1 = parseBooksArray(path.join(legacyDir, 'sahabat-nabi-jilid-1.html'));
const booksSahabat2 = parseBooksArray(path.join(legacyDir, 'sahabat-nabi-jilid-2.html'));

const wars = parseNabiArray(path.join(legacyDir, 'kisah-perang-islam.html'));

// Process stories into a unified format
const stories = {
  prophets: {
    jilid1: bJilid1,
    jilid2: bJilid2,
    jilid3: bJilid3
  },
  sahabat: {
    jilid1: booksSahabat1,
    jilid2: booksSahabat2
  },
  wars: wars
};

// Write stories to file
fs.writeFileSync(
  path.join(outputDir, 'stories.js'),
  `export const STORIES = ${JSON.stringify(stories, null, 2)};\n`
);
console.log('Stories data written successfully!');

// Now extract quiz data from premium_features.js
console.log('Extracting Quiz Data...');
const premiumContent = fs.readFileSync(path.join(legacyDir, 'premium_features.js'), 'utf8');

// Find MASTER_QUIZ_DATA
function parseMasterQuiz(content) {
  const startIndex = content.indexOf('const MASTER_QUIZ_DATA = {');
  if (startIndex === -1) return null;
  const actualStart = content.indexOf('{', startIndex);
  
  let braceCount = 0;
  let inString = false;
  let quoteChar = '';
  let i = actualStart;
  
  for (; i < content.length; i++) {
    const char = content[i];
    if (char === '"' || char === "'" || char === '`') {
      if (!inString) {
        inString = true;
        quoteChar = char;
      } else if (quoteChar === char && content[i - 1] !== '\\') {
        inString = false;
      }
    }
    if (!inString) {
      if (char === '{') braceCount++;
      if (char === '}') {
        braceCount--;
        if (braceCount === 0) {
          i++;
          break;
        }
      }
    }
  }
  const quizString = content.substring(actualStart, i);
  try {
    return eval(`(${quizString})`);
  } catch (err) {
    console.error('Error parsing MASTER_QUIZ_DATA:', err);
    return null;
  }
}

const quizzes = parseMasterQuiz(premiumContent);

// Write quizzes to file
fs.writeFileSync(
  path.join(outputDir, 'quizzes.js'),
  `export const QUIZZES = ${JSON.stringify(quizzes, null, 2)};\n`
);
console.log('Quizzes data written successfully!');
