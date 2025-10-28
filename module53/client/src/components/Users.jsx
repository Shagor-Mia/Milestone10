import React, { use, useState } from "react";

const Users = ({ users }) => {
  const initialUsers = use(users);
  const [newUsers, setNewUsers] = useState(initialUsers);
  console.log(initialUsers);

  const handlePost = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const newUser = { name, email };

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(newUser),
    })
      .then((result) => result.json())
      .then((data) => {
        console.log("data after loading", data);
        setNewUsers([...newUsers, data]);
      })
      .catch((err) => console.log(err));
  };

  return (
    <div>
      <h1>Users</h1>
      {/* add user */}
      <div>
        <h1>add user</h1>
        <form onSubmit={handlePost}>
          <label>Name</label>
          <input type="text" name="name" />
          <br />
          <label>Email</label>
          <input type="email" name="email" />
          <br />
          <button type="submit">add</button>
        </form>
      </div>
      {/* get user */}
      <div>
        <h1>get user</h1>
        {newUsers.map((user) => (
          <div key={user.id}>
            <h2>
              {user.name} email: {user.email}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
