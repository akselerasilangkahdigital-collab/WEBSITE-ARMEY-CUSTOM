const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const fs = require('fs');
const path = require('path');

const text = 'Halo! Kenalin, aku Mey asisten admin 24 jam di Armey Custom Bandung. Mau bikin kemeja PDH, kaos, jaket, atau cek pesanan SPK? Yuk ngobrol bareng Mey ya!';

async function renderVariant(name, voice, rate, pitch) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
  const tmpDir = path.resolve('test_tmp_' + name);
  if (!fs.existsSync(tmpDir)) fs.mkdirSync(tmpDir, { recursive: true });

  await tts.toFile(tmpDir, text, { rate, pitch });
  const src = path.join(tmpDir, 'audio.mp3');
  const dest = path.resolve('audio', name + '.mp3');
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    fs.unlinkSync(src);
    fs.rmdirSync(tmpDir);
    console.log(`Rendered ${name}.mp3 (${fs.statSync(dest).size} bytes)`);
  }
}

async function run() {
  await renderVariant('var-gadis-light', 'id-ID-GadisNeural', '+12%', '+14%');
  await renderVariant('var-gadis-cheerful', 'id-ID-GadisNeural', '+15%', '+18%');
  await renderVariant('var-ava', 'en-US-AvaMultilingualNeural', '+4%', '+0%');
  await renderVariant('var-emma', 'en-US-EmmaMultilingualNeural', '+4%', '+0%');
}

run().catch(console.error);
