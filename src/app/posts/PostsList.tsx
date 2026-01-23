"use client"

import { useState } from "react"
import type { Post } from "@/types/post"

type Props = {
  posts: Post[]
  usersMap: Map<number, string>
}

const POSTS_PER_PAGE = 5

export default function PostsList({ posts, usersMap }: Props) {
  const [visibleCount, setVisibleCount] = useState(POSTS_PER_PAGE)

  const visiblePosts = posts.slice(0, visibleCount)

  return (
    <div className="space-y-4">
      <ul className="space-y-4">
        {visiblePosts.map(post => (
          <li key={post.id} className="bg-white p-4 rounded shadow">
            <p className="font-semibold">{post.title}</p>
            <p className="text-sm mb-2">{post.body}</p>
            <p className="text-sm text-gray-500">
              Autor: {usersMap.get(post.userId)}
            </p>
          </li>
        ))}
      </ul>

      {visibleCount < posts.length && (
        <button
          onClick={() => setVisibleCount(v => v + POSTS_PER_PAGE)}
          className="px-4 py-2 border rounded"
        >
          Mostrar más
        </button>
      )}
    </div>
  )
}
