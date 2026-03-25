import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addProduct } from '../api/api'

type Post = {
  id: number
  title: string
  body: string
}

const AddPost = () => {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (!title.trim() || !body.trim()) {
      setError('Title and body are required')
      return
    }

    const localPost: Post = {
      id: Date.now(),
      title: title.trim(),
      body: body.trim(),
    }

    try {
      setLoading(true)
      await addProduct({ title: localPost.title, body: localPost.body })

      const existingPosts = JSON.parse(localStorage.getItem('localPosts') || '[]') as Post[]
      localStorage.setItem('localPosts', JSON.stringify([localPost, ...existingPosts]))

      setTitle('')
      setBody('')
      navigate('/posts')
    } catch (err) {
      console.error(err)
      setError('Failed to add post. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Add Post</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type='text'
            placeholder='Title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <textarea
            placeholder='Body'
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </div>
        <button type='submit' disabled={loading}>
          {loading ? 'Adding…' : 'Add Post'}
        </button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )
}

export default AddPost
