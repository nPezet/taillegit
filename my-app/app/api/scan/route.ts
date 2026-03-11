import { NextRequest, NextResponse } from "next/server"
import { scanRepos } from "@/lib/gitScanner"

export async function POST(req: NextRequest) {
  const { path } = await req.json()

  try {
    const result = await scanRepos(path)
    return NextResponse.json(result)
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 })
  }
}