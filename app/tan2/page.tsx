"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { userService, User } from "@/services/userService";
import { useUsers } from "@/hooks/useUsers";

export default function Tan2() {
  const queryClient = useQueryClient();

  const {
    data: users,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useUsers(1);

  const deleteMutation = useMutation({
    mutationFn: userService.deleteUser,

    onMutate: async (userId) => {
      await queryClient.cancelQueries({
        queryKey: ["users"],
      });

      const previousUsers =
        queryClient.getQueryData<User[]>(["users"]);

      queryClient.setQueryData<User[]>(
        ["users"],
        (oldUsers) => {
          if (!oldUsers) {
            return [];
          }

          return oldUsers.filter(
            (user) => user.id !== userId
          );
        }
      );

      return {
        previousUsers,
      };
    },

    onError: (_error, _userId, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(
          ["users"],
          context.previousUsers
        );
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });

  if (isLoading) {
    return (
      <main>
        <h1>Users</h1>
        <p>Loading users...</p>
      </main>
    );
  }

  if (isError) {
    return (
      <main>
        <h1>Users</h1>
        <p>Error: {error.message}</p>
      </main>
    );
  }

  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1>Users</h1>

      <button
        onClick={() => refetch()}
        disabled={isFetching}
      >
        {isFetching ? "Refreshing..." : "Refresh Users"}
      </button>

      {isFetching && (
        <p>Fetching latest users...</p>
      )}

      <ul>
        {users?.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong>
            <br />
            <span>{user.email}</span>
            <br />

            <button
              onClick={() =>
                deleteMutation.mutate(user.id)
              }
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending
                ? "Deleting..."
                : "Delete"}
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
