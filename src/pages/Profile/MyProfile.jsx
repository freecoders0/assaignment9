import React, { useContext, useState } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import auth from "../../firebase/firebase.config";

const MyProfile = () => {
  const { setUser, user } = useContext(AuthContext);

  const [isOpen, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(!isOpen);
  };
  console.log(user);

  const handleUpdate = (e) => {
    e.preventDefault();
    const updateName = e.target.name.value;
    const updateUrl = e.target.photourl.value;
    updateProfile(auth.currentUser, {
      displayName: updateName,
      photoURL: updateUrl,
    })
      .then(() => {
        // Profile updated!
        // ...
        setUser({ ...user, photoURL: updateUrl, displayName: updateName });
      })
      .catch((error) => {
        console.log(error);
        // An error occurred
        // ...
      });
  };
  return (
    <div className="  flex flex-col justify-center items-center">
      <div className="avatar">
        <div className="w-24 rounded-full">
          <img src={user?.photoURL} />
        </div>
      </div>
      <p className="text-red-500">{user?.displayName} </p>
      <p className="text-blue-600">{user?.email} </p>
      <button className="btn" onClick={handleOpen}>
        Update Profile
      </button>
      {isOpen && (
        <form
          onSubmit={handleUpdate}
          className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
        >
          <legend className="fieldset-legend text-2xl"></legend>

          <label className="label">Name</label>
          <input
            name="name"
            defaultValue={user?.displayName}
            type="text"
            className="input"
            placeholder="name"
          />
          <label className="label">Photo URL</label>
          <input
            name="photourl"
            defaultValue={user?.photoURL}
            type="text"
            className="input"
            placeholder="Photo URL"
          />
          <button className="btn">Update</button>
        </form>
      )}
    </div>
  );
};

export default MyProfile;
