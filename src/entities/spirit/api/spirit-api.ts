import { apiClient } from '@/shared/lib/api-client';
import type { Spirit } from '../model';

export const spiritApi = {
  getAll: async (): Promise<Spirit[]> => {
    return apiClient<Spirit[]>('/spirits');
  },

  capture: async (id: string): Promise<Spirit> => {
    return apiClient<Spirit>(`/spirits/${id}/capture`, {
      method: 'POST',
    });
  },
};

