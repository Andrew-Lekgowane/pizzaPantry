import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      const message = error.response.data?.error || error.message
      throw new Error(message)
    } else if (error.request) {
      // The request was made but no response was received
      throw new Error('No response from server')
    } else {
      // Something happened in setting up the request that triggered an Error
      throw new Error(error.message)
    }
  }
)

export default axiosInstance
