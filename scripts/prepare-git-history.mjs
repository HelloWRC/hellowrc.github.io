import { execFileSync } from "node:child_process";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();

// VuePress 用每个文件的首次和最近一次提交计算文章日期和上次编辑时间。
if (git("rev-parse", "--is-shallow-repository") === "true") {
  const head = git("rev-parse", "HEAD");
  // Workers Builds 可能只检出指定提交，没有配置 origin。
  const remote = process.env.WORKERS_CI
    ? "https://github.com/HelloWRC/hellowrc.github.io.git"
    : "origin";

  execFileSync("git", ["fetch", "--unshallow", "--no-tags", remote, head], {
    stdio: "inherit",
  });
}
