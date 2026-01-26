"use client"

import { useState } from "react"
import type { Post } from "@/types/post"

type Props = {
  posts: Post[]
  usersMap: Map<number, string>
}

export default function PostsList({ posts, usersMap }: Props) {
  const STEP = 5
  const [visibleCount, setVisibleCount] = useState(STEP)

  const visiblePosts = posts.slice(0, visibleCount)

  return (
    <>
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
        <div className="mt-6 flex justify-center">
          <button
            onClick={() => setVisibleCount(prev => prev + STEP)}
            className="px-4 py-2 border rounded hover:bg-gray-200"
          >
            Mostrar más
          </button>
        </div>
      )}
    </>
  )
}
