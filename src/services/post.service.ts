import type { ApiResponse } from "@/types/api"
import type { PostDTO } from "@/types/dto/post.dto"
import type { Post } from "@/types/post"
import { fetchJson } from "@/lib/fetcher"

const API_URL = "https://jsonplaceholder.typicode.com/posts"

export async function fetchPosts(): Promise<ApiResponse<Post[]>> {
  try {
    const data = await fetchJson<PostDTO[]>(API_URL)

    const posts: Post[] = data.map(post => ({
      id: post.id,
      userId: post.userId,
      title: post.title,
      body: post.body,
    }))

    return {
      ok: true,
      data: posts,
    }
  } catch {
    return {
      ok: false,
      error: "No se pudieron cargar los posts",
    }
  }
}
