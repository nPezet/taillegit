type Branch = {
  name: string
  lastCommit: string
  ageDays: number
}

export default function RepoCard({ repo, changes, branches }: any) {

  const getColor = (age: number) => {
    if (age > 30) return "text-red-500"
    if (age > 7) return "text-orange-400"
    return "text-yellow-300"
  }

  return (
    <div className="bg-slate-800 p-6 rounded-xl mb-6">
      <h2 className="text-xl font-bold mb-2">📦 {repo}</h2>

      {changes ? (
        <pre className="text-red-400 bg-black p-3 rounded">{changes}</pre>
      ) : (
        <p className="text-green-400">Working tree clean</p>
      )}

      <table className="w-full mt-4">
        <thead>
          <tr className="text-left text-slate-400">
            <th>Branch</th>
            <th>Last commit</th>
            <th>Age (days)</th>
          </tr>
        </thead>

        <tbody>
          {branches.map((b: Branch) => (
            <tr key={b.name} className={getColor(b.ageDays)}>
              <td>{b.name}</td>
              <td>{b.lastCommit}</td>
              <td>{b.ageDays}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}