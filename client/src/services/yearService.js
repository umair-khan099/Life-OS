import { api } from './api';

export const yearService = {
  async getOverview(year = 2027) {
    const { data } = await api.get('/year', { params: { year } });
    return data.data;
  },
  async createMonthPlan(payload) {
    const { data } = await api.post('/year/months/plans', payload);
    return data.data;
  },
  async updateMonthPlan(id, payload) {
    const { data } = await api.patch(`/year/months/plans/${id}`, payload);
    return data.data;
  },
  async deleteMonthPlan(id) {
    await api.delete(`/year/months/plans/${id}`);
  },
  async createDate(payload) {
    const { data } = await api.post('/year/dates', payload);
    return data.data;
  },
  async updateDate(id, payload) {
    const { data } = await api.patch(`/year/dates/${id}`, payload);
    return data.data;
  },
  async deleteDate(id) {
    await api.delete(`/year/dates/${id}`);
  },
  async loadHolidayPreset() {
    const { data } = await api.post('/year/dates/preset-holidays');
    return data;
  },
  async saveReview(month, payload) {
    const { data } = await api.put(`/year/reviews/${month}`, payload);
    return data.data;
  },
  async createJoy(title) {
    const { data } = await api.post('/year/joys', { title });
    return data.data;
  },
  async toggleJoy(id) {
    const { data } = await api.post(`/year/joys/${id}/toggle`);
    return data.data;
  },
  async deleteJoy(id) {
    await api.delete(`/year/joys/${id}`);
  },
  async saveLifeCheck(payload) {
    const { data } = await api.put('/year/life-check', payload);
    return data.data;
  },
};
