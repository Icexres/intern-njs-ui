"use client";
import {useMutation, useQuery,useQueryClient,} from "@tanstack/react-query";
import {userService, User,} from "@/services/userService";

export default function Tan() {
  const queryClient = useQueryClient();
  const {
    data: users,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: () => userService.getUsers(1),
  });

  const deleteMutation = useMutation({
    mutationFn: userService.deleteUser,
    // Optimistic update
    onMutate: async (userId) => {
      // Stop an existing users request
      await queryClient.cancelQueries({
        queryKey: ["users"],
      });

      // Save current cache
      const previousUsers =
        queryClient.getQueryData<User[]>(["users"]);

      // Update cache immediately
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

      // Return previous data for rollback
      return {
        previousUsers,
      };
    },

    // Rollback if request fails
    onError: (_error, _userId, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(
          ["users"],
          context.previousUsers
        );
      }
    },

    // Synchronize with server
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
        <p>
          Error: {error.message}
        </p>
      </main>
    );
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif",}}>
      <h1>Users</h1>

      {/* Refresh */}
      <button
        onClick={() => refetch()}
        disabled={isFetching}
        style={{
          padding: "8px 16px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        {isFetching
          ? "Refreshing..."
          : "Refresh Users"}
      </button>

      {/* Background fetching indicator */}
      {isFetching && (
        <p style={{ color: "blue" }}>
          Fetching latest users...
        </p>
      )}

      {/* Users */}
      <ul>
        {users?.map((user) => (
          <li
            key={user.id}
            style={{
              marginBottom: "15px",
            }}
          >
            <strong>{user.name}</strong>

            <br />

            <span>{user.email}</span>

            <br />

            <button
              onClick={() =>
                deleteMutation.mutate(user.id)
              }
              disabled={deleteMutation.isPending}
              style={{
                marginTop: "5px",
                padding: "5px 10px",
                cursor: "pointer",
              }}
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
