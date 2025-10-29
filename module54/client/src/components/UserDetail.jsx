import React from "react";
import { useLoaderData } from "react-router";

const UserDetail = () => {
  const singleUser = useLoaderData();
  return (
    <div>
      <h3>User Details</h3>
      <p>name: {singleUser.name}</p>
      <h3>Email: {singleUser.email}</h3>
    </div>
  );
};

export default UserDetail;
