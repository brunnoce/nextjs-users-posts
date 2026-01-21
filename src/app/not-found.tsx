import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold text-red-600">
        404
      </h1>

      <p className="text-gray-600">
        Esta página no existe
      </p>

      <Link
        href="/"
        className="px-4 py-2 border rounded hover:bg-gray-100"
      >
        Volver al inicio
      </Link>
    </div>
  )
}
