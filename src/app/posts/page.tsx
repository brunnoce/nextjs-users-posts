import { fetchPosts } from "@/services/post.service"
import { fetchUsers } from "@/services/user.service"
import PostsList from "./PostsList"

export default async function PostsPage() {
  const [postsRes, usersRes] = await Promise.all([
    fetchPosts(),
    fetchUsers(),
  ])

  if (!postsRes.ok) {
    throw new Error(postsRes.error)
  }

  if (!usersRes.ok) {
    throw new Error(usersRes.error)
  }

  const usersMap = new Map(
    usersRes.data.map(user => [user.id, user.name])
  )

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Posts</h1>

      <PostsList
        posts={postsRes.data}
        usersMap={usersMap}
      />
    </main>
  )
}
