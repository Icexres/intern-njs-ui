"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { increment, decrement } from "@/redux/counterSlice";
import { fetchUsers } from "@/redux/usersSlice";

import type { RootState, AppDispatch } from "@/redux/store";

export default function Home() {
  // Counter state
  const count = useSelector(
    (state: RootState) => state.counter.count
  );

  // Users state
  const { users, loading, error } = useSelector(
    (state: RootState) => state.users
  );

  // Typed dispatch
  const dispatch = useDispatch<AppDispatch>();

  // Fetch users when page loads
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>
      {/* Counter */}
      <h1>Redux Counter</h1>

      <h2>{count}</h2>

      <button onClick={() => dispatch(increment())}>
        +
      </button>

      <button onClick={() => dispatch(decrement())}>
        -
      </button>

      {/* Users */}
      <hr />

      <h1>Users</h1>

      {loading && <p>Loading users...</p>}

      {error && <p>{error}</p>}

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}
