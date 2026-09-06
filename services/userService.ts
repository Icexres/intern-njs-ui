import { api } from "@/lib/api";

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}

export const userService = {
  getUsers: async (page:number): Promise<User[]> => {
    const response = await api.get<User[]>(`/users?_page=${page}&_limit=3`);
    return response.data;
  },

  deleteUser: async (userId: number) => {
    const response = await api.delete(`/users/${userId}`);

    return response.data;
  },
};
