// 搬运 Boost 参赛帖：把 POSTS.json 原封不动交到输出目录，
// 让 make.fun 拿着这份清单去 X 上逐条核对。
// 进：MAKEFUN_BOT_DIR 里的 POSTS.json（缺省 /bot）
// 出：MAKEFUN_OUTPUT_DIR 里的 POSTS.json（缺省 /output）

import { cpSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const srcFile = resolve(botDir, "POSTS.json");

const fail = (msg: string): never => {
  console.error(msg);
  process.exit(1);
};

if (!existsSync(srcFile)) {
  fail(`在 ${botDir} 下面没找到 POSTS.json，请先把参赛帖链接放进去。`);
}

let text: string;
try {
  text = readFileSync(srcFile, "utf-8");
} catch (err) {
  fail(`POSTS.json 打不开：${(err as Error).message}`);
}

let parsedData: unknown;
try {
  parsedData = JSON.parse(text);
} catch (err) {
  fail(`POSTS.json 不是合法 JSON：${(err as Error).message}`);
}

if (typeof parsedData !== "object" || parsedData === null || Array.isArray(parsedData)) {
  fail("POSTS.json 顶层得是个对象，里面装着 posts 列表。");
}

const linkList = (parsedData as { posts?: unknown }).posts;

if (!Array.isArray(linkList)) {
  fail("POSTS.json 里面没有 posts 这个列表。");
}

if (linkList.length === 0) {
  fail("posts 列表是空的，至少得有一条参赛帖链接。");
}

const badIndex = linkList.findIndex(
  (item) => typeof item !== "string" || item.trim() === "",
);
if (badIndex >= 0) {
  fail(`posts 列表里第 ${badIndex + 1} 条不是有效的链接。`);
}

const wrongPrefix = linkList.findIndex(
  (item) => typeof item === "string" && !item.startsWith("https://x.com/"),
);
if (wrongPrefix >= 0) {
  fail(`posts 列表里第 ${wrongPrefix + 1} 条不是 X 帖子链接。`);
}

console.log(`POSTS.json 里一共 ${linkList.length} 条参赛帖链接。`);

mkdirSync(outDir, { recursive: true });

try {
  cpSync(srcFile, resolve(outDir, "POSTS.json"));
  console.log(`POSTS.json 已经交到 ${outDir} 了。`);
} catch (err) {
  fail(`往 ${outDir} 复制 POSTS.json 时出错：${(err as Error).message}`);
}
