import React from "react";
import { useState } from "react";
import { use } from "react";
import { Link } from "react-router";

const User = ({ fetchPromise }) => {
  const initialUsers = use(fetchPromise); //get users
  const [users, setUsers] = useState(initialUsers);

  // add user
  const handleUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const addUser = { name, email };
    console.log(addUser);

    // posting data in server
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(addUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(`after saving data`, data);
        if (data.insertedId) {
          addUser._id = data.insertedId;
          const newUsers = [...users, addUser];
          setUsers(newUsers);
          alert("data added successfully!");
          e.target.reset();
        }
      });
  };

  // delete user
  const handleDelete = (id) => {
    fetch(`http://localhost:3000/users/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((data) => {
        console.log(`data after delete`, data);
        if (data.deletedCount) alert("user deleted successfully");
        const remainingUsers = users.filter((user) => user._id !== id);
        setUsers(remainingUsers);
      });
  };
  return (
    <div>
      <h2>Form</h2>
      <h1>add user</h1>
      <form onSubmit={handleUser}>
        <label>Name</label>
        <input type="text" name="name" />
        <br />
        <label>Email</label>
        <input type="email" name="email" />
        <br />
        <button type="submit">add</button>
      </form>
      <hr />
      <h1>data</h1>
      {users.map((user, index) => (
        <div key={index}>
          <Link to={`/update/${user._id}`}>Update </Link>
          <Link to={`/users/${user._id}`}> Details </Link>
          {user.name} : {user.email}
          <button onClick={() => handleDelete(user._id)}>clear</button>
        </div>
      ))}
    </div>
  );
};

export default User;
