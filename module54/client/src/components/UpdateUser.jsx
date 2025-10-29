import React from "react";
import { useLoaderData } from "react-router";

const UpdateUser = () => {
  const user = useLoaderData();
  console.log(user);

  const handleUpdate = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const updateUser = { name, email };

    fetch(`http://localhost:3000/users/${user._id}`, {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updateUser),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          alert("user updated");
        }
      });
  };
  return (
    <div>
      <h3>update User</h3>
      <form onSubmit={handleUpdate}>
        <label>Name</label>
        <input type="text" name="name" defaultValue={user.name} />
        <br />
        <label>Email</label>
        <input type="email" name="email" defaultValue={user.email} />
        <br />
        <button type="submit">add</button>
      </form>
    </div>
  );
};

export default UpdateUser;
