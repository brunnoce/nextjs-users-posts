import Link from "next/link"

export default function HomePage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Users & posts
      </h1>
      <Link
        href="/users"
        className="text-red-600 underline"
      >
        Ver usuarios
      </Link> <br />
      <Link
        href="/posts"
        className="text-red-600 underline"
      >
        Ver posts
      </Link>
    </main>
  )
}
