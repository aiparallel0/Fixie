import api from './api';
import { RepairRequest, DeviceCondition, DeliveryType } from '../types';

export interface CreateRepairRequestData {
  deviceModelId?: string;
  customDeviceName?: string;
  condition: DeviceCondition;
  issueDescription: string;
  photos?: string[];
  deliveryType: DeliveryType;
}

export interface UpdateRepairRequestData {
  status?: string;
  assignedShopId?: string;
  assignedFixerId?: string;
  estimatedCost?: number;
  finalCost?: number;
  scheduledAt?: string;
}

export const repairsService = {
  async getAll(): Promise<RepairRequest[]> {
    const { data } = await api.get<{ data: RepairRequest[] }>('/repair-requests');
    return data.data;
  },

  async getMy(): Promise<RepairRequest[]> {
    const { data } = await api.get<{ data: RepairRequest[] }>('/repair-requests/my');
    return data.data;
  },

  async getById(id: string): Promise<RepairRequest> {
    const { data } = await api.get<{ data: RepairRequest }>(`/repair-requests/${id}`);
    return data.data;
  },

  async create(requestData: CreateRepairRequestData): Promise<RepairRequest> {
    const { data } = await api.post<{ data: RepairRequest }>('/repair-requests', requestData);
    return data.data;
  },

  async update(id: string, updateData: UpdateRepairRequestData): Promise<RepairRequest> {
    const { data } = await api.put<{ data: RepairRequest }>(`/repair-requests/${id}`, updateData);
    return data.data;
  },

  async cancel(id: string): Promise<RepairRequest> {
    const { data } = await api.put<{ data: RepairRequest }>(`/repair-requests/${id}/cancel`);
    return data.data;
  },
};
