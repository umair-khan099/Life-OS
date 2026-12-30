import { api } from './api';

export const workspaceService = {
  async toggleSample(enable) {
    const { data } = await api.post('/workspace/sample', { enable });
    return data;
  },
  async exportBackup() {
    const { data } = await api.get('/workspace/backup');
    return data.backup;
  },
  async quickSetup(payload) {
    const { data } = await api.post('/workspace/quick-setup', payload);
    return data;
  },
};
