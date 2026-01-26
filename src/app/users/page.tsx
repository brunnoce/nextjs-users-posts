import { fetchUsers } from "@/services/user.service"
import UsersFilters from "./UserFilters"

export default async function UsersPage() {
  const users = await fetchUsers()

  if (!users.ok) {
    throw new Error(users.error)
  }

// { RESPUESTA DE LA API
//  ok: boolean
//  data?: User[]
//  error?: string
// }

  return (
    <main className="min-h-screen flex justify-center px-6 py-10">
      <div className="w-full max-w-xl">
        <h1 className="text-2xl font-bold mb-4">Usuarios</h1>
        <UsersFilters users={users.data} />
      </div>
    </main>
  )
}
