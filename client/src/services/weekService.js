import { api } from './api';

export const weekService = {
  async getWeek(start) {
    const { data } = await api.get('/week', { params: { start } });
    return data.data;
  },
  async createBlock(payload) {
    const { data } = await api.post('/week/blocks', payload);
    return data.data;
  },
  async updateBlock(id, payload) {
    const { data } = await api.patch(`/week/blocks/${id}`, payload);
    return data.data;
  },
  async deleteBlock(id) {
    await api.delete(`/week/blocks/${id}`);
  },
  async copyLastWeek(weekStart) {
    const { data } = await api.post('/week/copy-last', { weekStart });
    return data;
  },
};
