import { useQuery } from "@tanstack/react-query";
import { userService } from "@/services/userService";

export function useUsers(page: number) {
  return useQuery({
    queryKey: ["users", page],
    queryFn: () => userService.getUsers(page),
    staleTime: 1000 * 60,
  });
}
