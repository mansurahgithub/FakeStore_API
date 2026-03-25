import axios from 'axios'

const API_URL = 'https://jsonplaceholder.typicode.com'

type Post = {
  id?: number
  title: string
  body: string
  userId?: number
}

export const getProducts = async (): Promise<Post[]> => {
  try {
    const response = await axios.get<Post[]>(`${API_URL}/posts`)
    return response.data
  } catch (error) {
    if (error instanceof Error) throw error
    throw new Error('Failed to fetch posts')
  }
}

export const addProduct = async (product: Omit<Post, 'id'>): Promise<Post> => {
  try {
    const response = await axios.post<Post>(`${API_URL}/posts`, product)
    return response.data
  } catch (error) {
    if (error instanceof Error) throw error
    throw new Error('Failed to add post')
  }
}