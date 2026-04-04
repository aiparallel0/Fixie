import api from './api';
import { DeviceModel, DeviceType } from '../types';

export const devicesService = {
  async getAll(type?: DeviceType): Promise<DeviceModel[]> {
    const params = type ? { type } : {};
    const { data } = await api.get<{ data: DeviceModel[] }>('/devices', { params });
    return data.data;
  },

  async getById(id: string): Promise<DeviceModel> {
    const { data } = await api.get<{ data: DeviceModel }>(`/devices/${id}`);
    return data.data;
  },

  async search(query: string): Promise<DeviceModel[]> {
    const { data } = await api.get<{ data: DeviceModel[] }>('/devices/search', { params: { q: query } });
    return data.data;
  },
};
