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
  const [editingPostId, setEditingPostId] = useState<number | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editBody, setEditBody] = useState('')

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

  const isLocalPost = (id?: number) => id && id > 1000000000000 // Assuming local IDs are large timestamps

  const startEdit = (post: Post) => {
    if (!isLocalPost(post.id)) {
      alert('Cannot edit API posts.')
      return
    }
    setEditingPostId(post.id!)
    setEditTitle(post.title)
    setEditBody(post.body)
  }

  const saveEdit = () => {
    if (!editingPostId) return

    const updatedPosts = posts.map(post =>
      post.id === editingPostId ? { ...post, title: editTitle, body: editBody } : post
    )
    setPosts(updatedPosts)

    // Update localStorage
    const localPosts = JSON.parse(localStorage.getItem('localPosts') || '[]') as Post[]
    const updatedLocal = localPosts.map(post =>
      post.id === editingPostId ? { ...post, title: editTitle, body: editBody } : post
    )
    localStorage.setItem('localPosts', JSON.stringify(updatedLocal))

    setEditingPostId(null)
    setEditTitle('')
    setEditBody('')
  }

  const cancelEdit = () => {
    setEditingPostId(null)
    setEditTitle('')
    setEditBody('')
  }

  const deletePost = (id?: number) => {
    if (!id) return
    if (!isLocalPost(id)) {
      alert('Cannot delete API posts.')
      return
    }

    const updatedPosts = posts.filter(post => post.id !== id)
    setPosts(updatedPosts)

    // Update localStorage
    const localPosts = JSON.parse(localStorage.getItem('localPosts') || '[]') as Post[]
    const updatedLocal = localPosts.filter(post => post.id !== id)
    localStorage.setItem('localPosts', JSON.stringify(updatedLocal))
  }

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
                {editingPostId === post.id ? (
                  <div>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Title"
                    />
                    <textarea
                      value={editBody}
                      onChange={(e) => setEditBody(e.target.value)}
                      placeholder="Body"
                    />
                    <button onClick={saveEdit}>Save</button>
                    <button onClick={cancelEdit}>Cancel</button>
                  </div>
                ) : (
                  <div>
                    <strong>{post.title}</strong>
                    <p>{post.body}</p>
                    <small>ID: {post.id ?? '(local)'}</small>
                    {isLocalPost(post.id) && (
                      <div style={{ marginTop: '10px' }}>
                        <button onClick={() => startEdit(post)}>Edit</button>
                        <button onClick={() => deletePost(post.id)}>Delete</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default PostList