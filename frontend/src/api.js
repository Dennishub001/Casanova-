import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
});

export const getPosts = (params = {}) => api.get('/posts', { params });
export const createPost = (data) => api.post('/posts', data);
export const likePost = (id) => api.post(`/posts/${id}/like`);
export const getComments = (id) => api.get(`/posts/${id}/comments`);
export const addComment = (id, data) => api.post(`/posts/${id}/comments`, data);

export default api;