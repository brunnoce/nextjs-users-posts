export default function HomePage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">
        Dashboard de ejemplo
      </h1>
      <p className="text-gray-600 mb-6">
        Proyecto demo con Next.js, Server Components y consumo de APIs públicas.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a
          href="/users"
          className="bg-white p-6 rounded shadow hover:shadow-md transition"
        >
          <h2 className="font-semibold mb-1">Usuarios</h2>
          <p className="text-sm text-gray-600">
            Lista de usuarios con filtros en cliente
          </p>
        </a>

        <a
          href="/posts"
          className="bg-white p-6 rounded shadow hover:shadow-md transition"
        >
          <h2 className="font-semibold mb-1">Posts</h2>
          <p className="text-sm text-gray-600">
            Posts con autor y paginación simple
          </p>
        </a>
      </div>
    </main>
  )
}
