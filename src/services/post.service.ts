// src/services/post.service.ts
import type { ApiResponse } from "@/types/api"
import type { PostDTO } from "@/types/dto/post.dto"
import type { Post } from "@/types/post"

const API_URL = "https://jsonplaceholder.typicode.com/posts"

export async function fetchPosts(): Promise<ApiResponse<Post[]>> {
  try {
    const res = await fetch(API_URL)

    if (!res.ok) {
      return {
        ok: false,
        error: "Error al obtener posts",
      }
    }

    const data: PostDTO[] = await res.json()

    return {
      ok: true,
      data,
    }
  } catch {
    return {
      ok: false,
      error: "Error de red",
    }
  }
}
