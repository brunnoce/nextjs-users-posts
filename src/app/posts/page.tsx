import { fetchPosts } from "@/services/post.service"
import { fetchUsers } from "@/services/user.service"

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

      <ul className="space-y-4">
        {postsRes.data.map(post => (
          <li key={post.id} className="bg-white p-4 rounded shadow">
            <p className="font-semibold">{post.title}</p>
            <p className="text-sm mb-2">{post.body}</p>
            <p className="text-sm text-gray-500">
              Autor: {usersMap.get(post.userId)}
            </p>
          </li>
        ))}
      </ul>
    </main>
  )
}
