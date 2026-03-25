import { useEffect, useState } from 'react'
import { getProducts } from '../api/api'

type Post = {
  id?: number
  title: string
  body: string
  userId?: number
}

const PostList = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const apiPosts = await getProducts()
        const localPosts = JSON.parse(localStorage.getItem('localPosts') || '[]') as Post[]

        const combined = [...(localPosts ?? []), ...apiPosts]
        setPosts(combined)
      } catch (err) {
        console.error(err)
        setError('Unable to load posts. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  if (loading) return <div>Loading posts…</div>
  if (error) return <div style={{ color: 'red' }}>{error}</div>

  return (
    <div style={{ padding: '20px' }}>
      <h1>Posts</h1>
      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
          {posts.map((post) => (
            <li key={`${post.id ?? 'local'}-${post.title}`} style={{ marginBottom: '18px' }}>
              <div style={{ border: '1px solid #ccc', padding: '12px', borderRadius: '8px' }}>
                <strong>{post.title}</strong>
                <p>{post.body}</p>
                <small>ID: {post.id ?? '(local)'}</small>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default PostList