import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const inputImagePath = path.join(process.cwd(), 'public', 'images', 'profile.jpg');
const publicDir = path.join(process.cwd(), 'public');
const appDir = path.join(process.cwd(), 'src', 'app');

async function generateFavicons() {
  console.log('Reading metadata for:', inputImagePath);
  const metadata = await sharp(inputImagePath).metadata();
  console.log('Original dimensions:', metadata.width, 'x', metadata.height);

  const width = metadata.width;
  const height = metadata.height;

  // Face crop calculations:
  // For a tight face crop from a headshot photo:
  // The face is typically centered horizontally and in the upper 40-70% vertically.
  // We crop a square focused on the top-center face area.
  const cropSize = Math.floor(Math.min(width, height) * 0.65);
  const left = Math.floor((width - cropSize) / 2);
  // Focus slightly higher up to capture the head/face clearly
  const top = Math.floor((height - cropSize) * 0.15);

  console.log(`Cropping square region: left=${left}, top=${top}, width=${cropSize}, height=${cropSize}`);

  // Base cropped image buffer (PNG)
  const croppedBuffer = await sharp(inputImagePath)
    .extract({ left, top, width: cropSize, height: cropSize })
    .toFormat('png')
    .toBuffer();

  // Generate 512x512 PNG
  const p512 = await sharp(croppedBuffer).resize(512, 512).toBuffer();
  await fs.promises.writeFile(path.join(publicDir, 'android-chrome-512x512.png'), p512);
  await fs.promises.writeFile(path.join(appDir, 'icon.png'), p512);

  // Generate 192x192 PNG
  const p192 = await sharp(croppedBuffer).resize(192, 192).toBuffer();
  await fs.promises.writeFile(path.join(publicDir, 'android-chrome-192x192.png'), p192);

  // Generate 180x180 PNG (Apple Touch Icon)
  const p180 = await sharp(croppedBuffer).resize(180, 180).toBuffer();
  await fs.promises.writeFile(path.join(publicDir, 'apple-touch-icon.png'), p180);
  await fs.promises.writeFile(path.join(appDir, 'apple-icon.png'), p180);

  // Generate 32x32 PNG
  const p32 = await sharp(croppedBuffer).resize(32, 32).toBuffer();
  await fs.promises.writeFile(path.join(publicDir, 'favicon-32x32.png'), p32);

  // Generate 16x16 PNG
  const p16 = await sharp(croppedBuffer).resize(16, 16).toBuffer();
  await fs.promises.writeFile(path.join(publicDir, 'favicon-16x16.png'), p16);

  // Generate .ico file (32x32 PNG container or raw ico)
  // For favicon.ico in Next.js, a 32x32 PNG renamed to favicon.ico or multi-size png buffer works smoothly in modern browsers
  await fs.promises.writeFile(path.join(publicDir, 'favicon.ico'), p32);
  await fs.promises.writeFile(path.join(appDir, 'favicon.ico'), p32);

  console.log('All favicons successfully generated!');
}

generateFavicons().catch(err => {
  console.error('Error generating favicons:', err);
  process.exit(1);
});
