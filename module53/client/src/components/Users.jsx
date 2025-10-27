import React, { use } from "react";

const Users = ({ users }) => {
  const Users = use(users);
  console.log(Users);
  return (
    <div>
      <h1>Users</h1>
      {/* add user */}
      <div>
        <h1>add user</h1>
        <form>
          <input type="text" />
          <br />
          <input type="email" />
          <br />
          <button type="submit">add</button>
        </form>
      </div>
      {/* get user */}
      <div>
        <h1>get user</h1>
        {Users.map((user) => (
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
