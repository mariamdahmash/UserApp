import React from "react";
import style from "./User.module.css"
const User = () => {
  return (
    <div className={`${style.userTable}`}>
        <button type="button" class="btn btn-primary">Add Users</button>
      <table className={`${style.tablee} table`}>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Address</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1</th>
            <td>John</td>
            <td>john@gmail.com</td>
            <td>Canada</td>
            <td className="d-flex gap-2 justify-content-center">
              <button type="button" class="btn btn-info"><i class="fa-solid fa-pen-to-square"></i> </button>
              
            <button type="button" class="btn btn-danger"><i class="fa-solid fa-trash"></i></button>
             </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default User;
