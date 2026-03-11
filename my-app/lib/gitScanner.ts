import fs from "fs"
import path from "path"
import { exec } from "child_process"
import util from "util"

const execAsync = util.promisify(exec)

export async function scanRepos(basePath: string) {
  const repos: any[] = []

  function findRepos(dir: string) {
    const files = fs.readdirSync(dir)

    if (files.includes(".git")) {
      repos.push(dir)
      return
    }

    for (const file of files) {
      const full = path.join(dir, file)
      if (fs.statSync(full).isDirectory()) {
        try {
          findRepos(full)
        } catch {}
      }
    }
  }

  findRepos(basePath)

  const results = []

  for (const repo of repos) {
    const { stdout: status } = await execAsync("git status --porcelain", { cwd: repo })

    const { stdout: branches } = await execAsync(
      `git for-each-ref --format="%(refname:short)|%(committerdate:unix)|%(committerdate:short)" refs/heads`,
      { cwd: repo }
    )

    const parsedBranches = branches
      .split("\n")
      .filter(Boolean)
      .map(line => {
        const [name, ts, date] = line.split("|")
        const ageDays = Math.floor((Date.now()/1000 - Number(ts)) / 86400)

        return {
          name,
          lastCommit: date,
          ageDays
        }
      })
      .sort((a,b)=>b.ageDays-a.ageDays)

    results.push({
      repo,
      changes: status.trim(),
      branches: parsedBranches
    })
  }

  return results
}