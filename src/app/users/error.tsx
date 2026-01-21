"use client"

import Link from "next/link"

export default function Error({error, reset}: {error: Error, reset: () => void}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-semibold text-red-600">
        Ops, algo salió mal. No se pudieron cargar los usuarios!
      </h2>

      <p className="text-gray-600 text-sm">
        {error.message}
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Reintentar
        </button>

        <Link
          href="/"
          className="px-4 py-2 border rounded"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}
