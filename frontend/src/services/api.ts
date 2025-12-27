import { Student, CreateStudentDTO, UpdateStudentDTO } from '../types';

const API_BASE_URL = '/api';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new ApiError(response.status, error.error || `HTTP ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const api = {
  students: {
    getAll: (): Promise<Student[]> => {
      return fetchApi<Student[]>('/students');
    },

    getById: (id: number): Promise<Student> => {
      return fetchApi<Student>(`/students/${id}`);
    },

    create: (data: CreateStudentDTO): Promise<Student> => {
      return fetchApi<Student>('/students', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },

    update: (id: number, data: UpdateStudentDTO): Promise<Student> => {
      return fetchApi<Student>(`/students/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    },

    delete: (id: number): Promise<void> => {
      return fetchApi<void>(`/students/${id}`, {
        method: 'DELETE',
      });
    },

    assignSeat: (id: number, row: number, col: number): Promise<Student> => {
      return fetchApi<Student>(`/students/${id}/seat`, {
        method: 'PUT',
        body: JSON.stringify({ row, col }),
      });
    },

    removeSeat: (id: number): Promise<Student> => {
      return fetchApi<Student>(`/students/${id}/seat`, {
        method: 'DELETE',
      });
    },
  },
};
