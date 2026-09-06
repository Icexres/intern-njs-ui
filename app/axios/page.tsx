import axios from "axios";
export default async function Home() {
  const response = await axios.get( "https://jsonplaceholder.typicode.com/users");
  const users = response.data;

  return (
    <main>
      <h1>Users through AXIOS</h1>

      {users.map((user: any) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </main>
  );
}
// json is auto parsed by axios, no need to manually parse it