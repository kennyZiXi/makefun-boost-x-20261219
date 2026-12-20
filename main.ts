// 本程序是本次 Boost 参赛帖的整理入口：
// POSTS.json 里放着 4 条要转发的 X 帖子链接。
// 程序先把这些链接读出来、确认它们是合法的 JSON 列表，
// 再原样复制到输出目录，供 make.fun 按文件逐条核对参赛帖。
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

let posts: unknown;
try {
  posts = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf-8'));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (!Array.isArray(posts)) {
  console.error('POSTS.json should contain a list of post links.');
  process.exit(1);
}

console.log(`Loaded ${posts.length} post links from POSTS.json.`);

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
  console.log(`Copied POSTS.json to ${OUTPUT_DIR}.`);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
