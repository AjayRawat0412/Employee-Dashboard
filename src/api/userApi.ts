import type { User } from '../types/user';

interface RawUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  gender: string;
  role: string;
  image: string;
  company: {
    department: string;
  };
}

interface ApiResponse {
  users: RawUser[];
  total: number;
  skip: number;
  limit: number;
}

const transformUser = (user: RawUser): User => ({
  id: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  age: user.age,
  gender: user.gender,
  department: user.company.department,
  title: user.role,
  image: user.image,
});

interface PaginatedResponse {
  data: User[];
  total: number;
  currentPage: number;
  totalPages: number;
}

export const userApi = {
  // Fetch users with pagination, sorting, and filtering
  async getUsers(params?: {
    search?: string;
    department?: string;
    title?: string;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }): Promise<PaginatedResponse> {
    try {
      const page = params?.page || 1;
      const pageSize = params?.pageSize || 30;
      const skip = (page - 1) * pageSize;

      const response = await fetch(`https://dummyjson.com/users?limit=${pageSize}&skip=${skip}`);
      const data: ApiResponse = await response.json();

      let filtered = data.users.map(transformUser);

      // Apply search filter
      if (params?.search) {
        const query = params.search.toLowerCase();
        filtered = filtered.filter((user) => {
          const fullName = `${user.firstName} ${user.lastName}`;
          return (
            fullName.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query) ||
            user.department.toLowerCase().includes(query) ||
            user.title.toLowerCase().includes(query)
          );
        });
      }

      // Apply department filter
      if (params?.department && params.department !== 'all') {
        filtered = filtered.filter((user) => user.department === params.department);
      }

      // Apply title filter
      if (params?.title && params.title !== 'all') {
        filtered = filtered.filter((user) => user.title === params.title);
      }

      // Apply sorting
      if (params?.sortBy) {
        filtered.sort((a, b) => {
          if (params.sortBy === 'name') {
            const aName = `${a.firstName} ${a.lastName}`;
            const bName = `${b.firstName} ${b.lastName}`;
            return params.sortOrder === 'desc'
              ? bName.localeCompare(aName)
              : aName.localeCompare(bName);
          }

          const sortKey = params.sortBy as keyof User;
          const aVal = a[sortKey];
          const bVal = b[sortKey];

          if (typeof aVal === 'string') {
            return params.sortOrder === 'desc'
              ? (bVal as string).localeCompare(aVal as string)
              : (aVal as string).localeCompare(bVal as string);
          }

          if (typeof aVal === 'number') {
            return params.sortOrder === 'desc' ? (bVal as number) - (aVal as number) : (aVal as number) - (bVal as number);
          }

          return 0;
        });
      }

      const totalPages = Math.ceil(data.total / pageSize);

      return {
        data: filtered,
        total: data.total,
        currentPage: page,
        totalPages,
      };
    } catch (error) {
      console.error('[v0] Error fetching users:', error);
      return {
        data: [],
        total: 0,
        currentPage: 1,
        totalPages: 0,
      };
    }
  },

  // Get unique departments
  async getDepartments(): Promise<string[]> {
    try {
      const response = await fetch('https://dummyjson.com/users?limit=250');
      const data: ApiResponse = await response.json();
      const departments = [...new Set(data.users.map((u) => u.company.department))];
      return departments.sort();
    } catch (error) {
      console.error('[v0] Error fetching departments:', error);
      return [];
    }
  },

  // Get unique titles
  async getTitles(): Promise<string[]> {
  try {
    const response = await fetch('https://dummyjson.com/users?limit=250');
    const data: ApiResponse = await response.json();

    const titles = [...new Set(data.users.map((u) => u.role))];

    return titles.sort();
  } catch (error) {
    console.error('[v0] Error fetching titles:', error);
    return [];
  }
  },

  // Get user by ID
  async getUserById(id: number): Promise<User | null> {
    try {
      const response = await fetch(`https://dummyjson.com/users/${id}`);
      const user: RawUser = await response.json();
      return transformUser(user);
    } catch (error) {
      console.error('[v0] Error fetching user:', error);
      return null;
    }
  },
};
