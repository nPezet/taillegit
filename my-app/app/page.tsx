"use client"

import { useState } from "react"
import RepoCard from "@/components/RepoCard"

export default function Home() {

  const [path,setPath] = useState("")
  const [repos,setRepos] = useState<any[]>([])
  const [loading,setLoading] = useState(false)

  async function scan() {
    setLoading(true)

    const res = await fetch("/api/scan",{
      method:"POST",
      body:JSON.stringify({path})
    })

    const data = await res.json()
    setRepos(data)

    setLoading(false)
  }

  return (
    <main className="p-10 bg-slate-900 min-h-screen text-white">

      <h1 className="text-3xl font-bold mb-6">
        🧪 Git Repo Audit
      </h1>

      <div className="flex gap-3 mb-8">

        <input
          className="bg-slate-800 p-3 rounded w-[400px]"
          placeholder="/home/user/projects"
          value={path}
          onChange={e=>setPath(e.target.value)}
        />

        <button
          onClick={scan}
          className="bg-blue-500 px-6 rounded"
        >
          {loading ? "Scanning..." : "Scan"}
        </button>

      </div>

      {repos.map(repo => (
        <RepoCard key={repo.repo} {...repo} />
      ))}

    </main>
  )
}