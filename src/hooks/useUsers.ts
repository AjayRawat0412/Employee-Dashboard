import { useQuery } from '@tanstack/react-query';
import type { User } from '../types/user';
import { userApi } from '../api/userApi';

interface PaginatedResponse {
  data: User[];
  total: number;
  currentPage: number;
  totalPages: number;
}

export interface UseUsersOptions {
  search?: string;
  department?: string;
  title?: string;
  page?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  enabled?: boolean;
}

export function useUsers(options: UseUsersOptions = {}) {
  return useQuery<PaginatedResponse, Error>({
    queryKey: ['users', options],
    queryFn: () =>
      userApi.getUsers({
        search: options.search,
        department: options.department,
        title: options.title,
        page: options.page,
        pageSize: options.pageSize,
        sortBy: options.sortBy,
        sortOrder: options.sortOrder,
      }),
    enabled: options.enabled !== false,
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
  });
}

export function useDepartments() {
  return useQuery<string[], Error>({
    queryKey: ['departments'],
    queryFn: () => userApi.getDepartments(),
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}

export function useTitles() {
  return useQuery<string[], Error>({
    queryKey: ['titles'],
    queryFn: () => userApi.getTitles(),
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 24, // 24 hours
  });
}
