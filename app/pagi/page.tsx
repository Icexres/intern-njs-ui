"use client";

import { useState } from "react";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { userService, User } from "@/services/userService";
import { useUsers } from "@/hooks/useUsers";

export default function Tan2() {
  const [page, setPage] = useState(1);

  const queryClient = useQueryClient();

  const {
    data: users,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useUsers(page);

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: userService.deleteUser,

    // 1. Update UI before API request
    onMutate: async (userId) => {
      // Stop current request
      await queryClient.cancelQueries({
        queryKey: ["users", page],
      });

      // Save old data
      const previousUsers =
        queryClient.getQueryData<User[]>([
          "users",
          page,
        ]);

      // Update cache immediately
      queryClient.setQueryData<User[]>(
        ["users", page],
        (oldUsers) => {
          if (!oldUsers) return [];

          return oldUsers.filter(
            (user) => user.id !== userId
          );
        }
      );

      // Used for rollback
      return { previousUsers };
    },

    // 2. If API fails, restore old data
    onError: (_error, _userId, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(
          ["users", page],
          context.previousUsers
        );
      }
    },

    // 3. Synchronize with server
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["users", page],
      });
    },
  });

  // Initial loading
  if (isLoading) {
    return <p>Loading...</p>;
  }

  // Error
  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold">
        Users
      </h1>

      {/* Current page */}
      <p>Page: {page}</p>

      {/* Refresh */}
      <button
        onClick={() => refetch()}
        disabled={isFetching}
        className="my-4 border px-3 py-1"
      >
        {isFetching ? "Loading..." : "Refresh"}
      </button>

      {/* Users table */}
      <table className="border-collapse border">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Username</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {users?.map((user) => (
            <tr key={user.id}>
              <td className="border p-2">
                {user.id}
              </td>

              <td className="border p-2">
                {user.name}
              </td>

              <td className="border p-2">
                {user.username}
              </td>

              <td className="border p-2">
                {user.email}
              </td>

              <td className="border p-2">
                <button
                  onClick={() =>
                    deleteMutation.mutate(user.id)
                  }
                  disabled={
                    deleteMutation.isPending
                  }
                  className="border px-2 py-1"
                >
                  {deleteMutation.isPending
                    ? "Deleting..."
                    : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="mt-4 flex gap-3">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1 || isFetching}
          className="border px-3 py-1"
        >
          Previous
        </button>

        <span>
          Page {page}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={isFetching}
          className="border px-3 py-1"
        >
          Next
        </button>
      </div>

      {/* Background fetching */}
      {isFetching && (
        <p className="mt-3">
          Fetching page {page}...
        </p>
      )}
    </main>
  );
}
