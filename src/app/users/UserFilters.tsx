"use client"

import { useState } from "react"
import type { User } from "@/types/user"

type Props = {
  users: User[]
}

export default function UsersFilters({ users }: Props) {
  const [search, setSearch] = useState("")

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.username.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <div className="flex gap-2 mb-4">
        <input 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar usuario..."
          className="border px-3 py-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={() => setSearch("")}
          className="px-3 py-2 border rounded hover:bg-gray-200"
        >
          Limpiar
        </button>
      </div>

      {filteredUsers.length === 0 ? (
        <p className="text-gray-500">No se encontraron usuarios</p>
      ) : (
        <ul className="space-y-2">
          {filteredUsers.map(user => (
            <li key={user.id} className="space-y-1 border p-4 rounded">
              <p className="font-bold ">@{user.username}</p>
              <p className="text-gray-600">{user.name}</p>
              <p className="text-sm">{user.email}</p>
              <p className="text-sm">{user.phone}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
