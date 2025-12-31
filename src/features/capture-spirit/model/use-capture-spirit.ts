'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { spiritApi } from '@/entities/spirit';
import type { Spirit } from '@/entities/spirit';

export function useCaptureSpirit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => spiritApi.capture(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['spirits'] });

      const previousSpirits = queryClient.getQueryData<Spirit[]>(['spirits']);

      queryClient.setQueryData<Spirit[]>(['spirits'], (old) => {
        if (!old) return old;
        return old.map((spirit) =>
          spirit.id === id ? { ...spirit, status: 'Captured' as const } : spirit
        );
      });

      return { previousSpirits };
    },
    onError: (err, id, context) => {
      if (context?.previousSpirits) {
        queryClient.setQueryData(['spirits'], context.previousSpirits);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['spirits'] });
    },
  });
}
