const fs = process.getBuiltinModule('node:fs');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const text = "Sorry I missed the meeting — I'm trying to cut back.";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, text, 'utf8');
