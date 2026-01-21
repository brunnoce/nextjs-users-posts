import { fetchUsers } from "@/services/user.service"

export default async function UsersPage() {
  const result = await fetchUsers()

  if (!result.ok) {
    throw new Error(result.error)
  }

  const users = result.data

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Usuarios
      </h1>

      <ul className="space-y-2">
        {users.map(user => (
          <li
            key={user.id}
            className="bg-white p-4 rounded shadow"
          >
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-600">@{user.username}</p>
            <p className="text-sm">{user.email}</p>
            <p className="text-sm">{user.phone}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
