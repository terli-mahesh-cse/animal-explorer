import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';
import { fileURLToPath } from 'url';

// ---------------------------------------------------------
// INSTRUCTIONS:
// 1. Get a free Pexels API key: https://www.pexels.com/api/
// 2. Paste your API key inside the quotes below:
const PEXELS_API_KEY = 'DKygcbaSVjXp2UkOdijeEnUh2u1Y3IGBeq0WBmq4KgPrtHqtHYBL1LO2';
// 3. Run the script: node downloadMedia.js
// ---------------------------------------------------------

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const animalsDataPath = path.join(__dirname, 'src', 'data', 'animals.json');
const imagesDir = path.join(__dirname, 'public', 'assets', 'images');
const videosDir = path.join(__dirname, 'public', 'assets', 'videos');

// Ensure directories exist
if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });
if (!fs.existsSync(videosDir)) fs.mkdirSync(videosDir, { recursive: true });

const animalsData = JSON.parse(fs.readFileSync(animalsDataPath, 'utf-8'));

async function fetchPexels(endpoint, query) {
  const url = `https://api.pexels.com/${endpoint}/search?query=${encodeURIComponent(query)}&per_page=1`;
  const response = await fetch(url, {
    headers: { Authorization: PEXELS_API_KEY }
  });
  if (!response.ok) {
    if (response.status === 429) {
      console.warn('Rate limit exceeded. Waiting 10 seconds...');
      await new Promise(r => setTimeout(r, 10000));
      return fetchPexels(endpoint, query);
    }
    throw new Error(`Pexels API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

async function downloadFile(url, destPath) {
  if (fs.existsSync(destPath)) {
    console.log(`Skipping (already exists): ${path.basename(destPath)}`);
    return;
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch file: ${response.statusText}`);
  const fileStream = fs.createWriteStream(destPath);
  await pipeline(response.body, fileStream);
}

async function processAnimal(animal) {
  console.log(`Processing: ${animal.name}...`);
  try {
    // 1. Fetch & Download Image
    const imageDest = path.join(imagesDir, `${animal.id}.jpg`);
    if (!fs.existsSync(imageDest)) {
      const imgData = await fetchPexels('v1', animal.name + ' animal');
      if (imgData.photos && imgData.photos.length > 0) {
        const imgUrl = imgData.photos[0].src.large2x || imgData.photos[0].src.original;
        await downloadFile(imgUrl, imageDest);
        console.log(`  ✓ Image downloaded: ${animal.id}.jpg`);
      } else {
        console.log(`  ✗ No image found for ${animal.name}`);
      }
    }

    // 2. Fetch & Download Video
    const videoDest = path.join(videosDir, `${animal.id}.mp4`);
    if (!fs.existsSync(videoDest)) {
      const vidData = await fetchPexels('videos', animal.name + ' animal');
      if (vidData.videos && vidData.videos.length > 0) {
        const videoFiles = vidData.videos[0].video_files;
        // Find a suitable quality video (e.g. hd or highest available)
        const bestVideo = videoFiles.find(v => v.quality === 'hd') || videoFiles[0];
        await downloadFile(bestVideo.link, videoDest);
        console.log(`  ✓ Video downloaded: ${animal.id}.mp4`);
      } else {
        console.log(`  ✗ No video found for ${animal.name}`);
      }
    }
  } catch (error) {
    console.error(`  ! Error processing ${animal.name}:`, error.message);
  }

  // Rate limiting courtesy sleep
  await new Promise(r => setTimeout(r, 1000));
}

async function main() {
  if (PEXELS_API_KEY === 'YOUR_API_KEY_HERE') {
    console.error('\n❌ ERROR: Please add your Pexels API key to the top of downloadMedia.js before running!\n');
    process.exit(1);
  }

  console.log(`Starting media download for ${animalsData.length} animals...`);
  for (let i = 0; i < animalsData.length; i++) {
    console.log(`\n[${i + 1}/${animalsData.length}]`);
    await processAnimal(animalsData[i]);
  }
  console.log('\n✅ All downloads finished!');
}

main();
