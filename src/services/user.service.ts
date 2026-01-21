import type { ApiResponse } from "@/types/api"
import type { UserDTO } from "@/types/dto/user.dto"
import type { User } from "@/types/user"

const API_URL = "https://jsonplaceholder.typicode.com/users"

export async function fetchUsers(): Promise<ApiResponse<User[]>> {
  try { 
    const res = await fetch(API_URL)

    if (!res.ok) {
      return {
        ok: false,
        error: "Error al obtener usuarios",
      }
    }

    const data: UserDTO[] = await res.json()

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
      error: "Error de red",
    }
  }
}
