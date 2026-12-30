import { api } from './api';

export const todayService = {
  async getDashboard(date) {
    const { data } = await api.get(`/today/${date}`);
    return data.data;
  },
  async updateLog(date, payload) {
    const { data } = await api.put(`/today/${date}/log`, payload);
    return data.data;
  },
  async createHabit(payload) {
    const { data } = await api.post('/habits', payload);
    return data.data;
  },
  async updateHabit(id, payload) {
    const { data } = await api.patch(`/habits/${id}`, payload);
    return data.data;
  },
  async toggleHabit(id, date) {
    const { data } = await api.post(`/habits/${id}/toggle`, { date });
    return data.data;
  },
  async deleteHabit(id) {
    await api.delete(`/habits/${id}`);
  },
  async createTask(payload) {
    const { data } = await api.post('/tasks', payload);
    return data.data;
  },
  async updateTask(id, payload) {
    const { data } = await api.patch(`/tasks/${id}`, payload);
    return data.data;
  },
  async deleteTask(id) {
    await api.delete(`/tasks/${id}`);
  },
  async pullFromGoals(date) {
    const { data } = await api.post('/tasks/pull-from-goals', { date });
    return data;
  },
};
