import sharp from 'sharp';

const source = 'src/assets/brand/inocuar-master.png';
await sharp(source)
  .flatten({ background: '#0d0d0d' })
  .png()
  .toFile('public/images/inocuar-logo-master.png');
await sharp('public/images/inocuar-favicon-color.png')
  .resize(180, 180)
  .png()
  .toFile('public/images/inocuar-apple-touch-icon.png');
const logo = await sharp(source).resize({ width: 780, height: 430, fit: 'inside' }).toBuffer();
await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 3,
    background: '#0d0d0d',
  },
})
  .composite([{ input: logo, gravity: 'center' }])
  .jpeg({ quality: 90 })
  .toFile('public/images/inocuar-social.jpg');
console.log('Logo público y tarjeta social 1200 × 630 preparados.');
