import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { repairsService, CreateRepairRequestData } from '../services/repairs.service';

export function useMyRepairRequests() {
  return useQuery({
    queryKey: ['repair-requests', 'my'],
    queryFn: repairsService.getMy,
  });
}

export function useRepairRequest(id: string) {
  return useQuery({
    queryKey: ['repair-requests', id],
    queryFn: () => repairsService.getById(id),
    enabled: !!id,
  });
}

export function useCreateRepairRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateRepairRequestData) => repairsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['repair-requests'] });
    },
  });
}

export function useCancelRepairRequest() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: repairsService.cancel,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['repair-requests'] });
    },
  });
}
