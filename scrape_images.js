const fs = require('fs');
const path = require('path');
const https = require('https');

const baseUrl = 'https://www.32lives.in';
const publicDir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${res.statusCode})`));
        return;
      }
      const fileStream = fs.createWriteStream(filename);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function scrape() {
  const urlsToScrape = ['https://www.32lives.in/', 'https://www.32lives.in/about.php', 'https://www.32lives.in/gallery.php'];
  const allImageUrls = new Set();
  
  for (const pageUrl of urlsToScrape) {
    console.log(`Fetching ${pageUrl}`);
    try {
      const res = await fetch(pageUrl);
      const html = await res.text();
      const regex = /<img[^>]+src="([^">]+)"/gi;
      let match;
      while ((match = regex.exec(html)) !== null) {
        let imgSrc = match[1];
        if (!imgSrc.startsWith('http')) {
          imgSrc = imgSrc.startsWith('/') ? `${baseUrl}${imgSrc}` : `${baseUrl}/${imgSrc}`;
        }
        allImageUrls.add(imgSrc);
      }
    } catch (e) {
      console.error(`Error fetching ${pageUrl}`, e);
    }
  }

  console.log(`Found ${allImageUrls.size} unique images.`);
  
  for (const url of allImageUrls) {
    try {
      const parsedUrl = new URL(url);
      const filename = path.basename(parsedUrl.pathname).replace(/%20/g, '_');
      if(filename && (filename.toLowerCase().endsWith('.jpg') || filename.toLowerCase().endsWith('.png') || filename.toLowerCase().endsWith('.jpeg') || filename.toLowerCase().endsWith('.webp'))) {
        console.log(`Downloading ${filename}`);
        await downloadImage(url, path.join(publicDir, filename));
      }
    } catch (e) {
      console.log(`Failed to process ${url}`);
    }
  }
}

scrape();
