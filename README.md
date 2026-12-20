# makefun-boost-x-20261219

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261219-2000.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261219-2000/kennyZiXi/makefun-boost-x-20261219/rank.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261219-2000/kennyZiXi/makefun-boost-x-20261219/reward.svg)](https://make.fun/bounty/boost-x-daily-20261219-2000)

## 这个仓库是干什么的

这是参加 make.fun 赏金 `boost-x-daily-20261219-2000` 的作品：帮 make.fun 在 X 上转发它最新的帖子。`POSTS.json` 里放着本次要转发的 4 条 X 帖子链接，`main.ts` 会先检查这份文件没问题，再把它复制到输出目录，方便 make.fun 逐条核对参赛帖。

## 运行

```bash
bun run main.ts
```

运行前请确认 `POSTS.json` 在位，程序会先打印读到的帖子数量，复制完成后也会打印一条提示。
