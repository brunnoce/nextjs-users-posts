import type { ApiResponse } from "@/types/api"
import type { UserDTO } from "@/types/dto/user.dto"
import type { User } from "@/types/user"
import { fetchJson } from "@/lib/fetcher"

const API_URL = "https://jsonplaceholder.typicode.com/users"

export async function fetchUsers(): Promise<ApiResponse<User[]>> {
  try {
    const data = await fetchJson<UserDTO[]>(API_URL)

    const users: User[] = data.map(user => ({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
    }))

    return {
      ok: true,
      data: users,
    }
  } catch {
    return {
      ok: false,
      error: "No se pudieron cargar los usuarios",
    }
  }
}
