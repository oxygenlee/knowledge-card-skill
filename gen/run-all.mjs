// 批量运行 gen/ 下的全部生成脚本，输出到 examples/。
// 用法：在仓库根运行 node gen/run-all.mjs，或 npm run build:examples
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const files = fs.readdirSync(HERE).filter(f => f.endsWith('.mjs') && f !== 'run-all.mjs').sort();
let failed = 0;
for (const f of files) {
  process.stdout.write('[' + String(files.indexOf(f) + 1).padStart(2, '0') + '/' + files.length + '] ' + f + ' ... ');
  try {
    execFileSync(process.execPath, [path.join(HERE, f)], { cwd: ROOT, stdio: 'inherit' });
    console.log('ok');
  } catch {
    failed++;
    console.log('FAIL');
  }
}
console.log('\n' + (files.length - failed) + '/' + files.length + ' 个生成脚本成功');
process.exit(failed ? 1 : 0);
