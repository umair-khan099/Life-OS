import { api } from './api';

export const visionService = {
  async getOverview() {
    const { data } = await api.get('/vision');
    return data.data;
  },
  async createGoal(payload) {
    const { data } = await api.post('/goals', payload);
    return data.data;
  },
  async updateGoal(id, payload) {
    const { data } = await api.patch(`/goals/${id}`, payload);
    return data.data;
  },
  async toggleMilestone(goalId, milestoneId) {
    const { data } = await api.post(`/goals/${goalId}/milestones/${milestoneId}/toggle`);
    return data.data;
  },
  async deleteGoal(id) {
    await api.delete(`/goals/${id}`);
  },
  async updateWords(payload) {
    const { data } = await api.put('/vision/words', payload);
    return data.data;
  },
  async updateLetter(payload) {
    const { data } = await api.put('/vision/letter', payload);
    return data.data;
  },
  async createJar(payload) {
    const { data } = await api.post('/vision/jars', payload);
    return data.data;
  },
  async updateJar(id, payload) {
    const { data } = await api.patch(`/vision/jars/${id}`, payload);
    return data.data;
  },
  async deleteJar(id) {
    await api.delete(`/vision/jars/${id}`);
  },
  async createPlace(payload) {
    const { data } = await api.post('/vision/places', payload);
    return data.data;
  },
  async updatePlace(id, payload) {
    const { data } = await api.patch(`/vision/places/${id}`, payload);
    return data.data;
  },
  async deletePlace(id) {
    await api.delete(`/vision/places/${id}`);
  },
  async createBoardItem(payload) {
    const { data } = await api.post('/vision/board', payload);
    return data.data;
  },
  async deleteBoardItem(id) {
    await api.delete(`/vision/board/${id}`);
  },
};
