export default async function apiex() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();

  return (
    <main>
      <h1>Users</h1>

      {users.map((user: any) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </main>
  );
}
//const response = await fetch(url);
//const users = await response.json(); manually parse the json