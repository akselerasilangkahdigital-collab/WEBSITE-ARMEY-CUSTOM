const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('C:/Users/INTEL INSIDE/.gemini/antigravity/brain/7b735506-14c9-46bb-9c6f-ac6feba1c0fa/.system_generated/logs/transcript_full.jsonl')
});

rl.on('line', (line) => {
  if (line.includes('"step_index":2840')) {
    const obj = JSON.parse(line);
    console.log(obj.content);
    process.exit(0);
  }
});
