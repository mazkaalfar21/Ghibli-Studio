import axios from 'axios'

const API_BASE_URL = 'https://ghibliapi.vercel.app'

export const api = {
  getAllFilms: async () => {
    const response = await axios.get(`${API_BASE_URL}/films`)
    return response.data
  },
  getFilmById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/films/${id}`)
    return response.data
  }
}

export default api