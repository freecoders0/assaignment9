import React, { useContext } from "react";
import { Link } from "react-router";

import { AuthContext } from "../../Provider/AuthProvider";
import { updateProfile } from "firebase/auth";
import auth from "../../firebase/firebase.config";
import { FcGoogle } from "react-icons/fc";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const { registerUserwithEmailPass, setUser, user, handlegoogleSignin } =
    useContext(AuthContext);
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const pass = e.target.pass.value;
    const name = e.target.name.value;
    const photourl = e.target.photourl.value;

    const uppercase = /[A-Z]/;
    const lowercase = /[a-z]/;
    if (pass.length < 6) {
      return toast.error("less then 6 character");
    }
    if (!uppercase.test(pass)) {
      return toast.error("need a upppercase");
    }
    if (!lowercase.test(pass)) {
      return toast.error("need a upppercase");
    }

    registerUserwithEmailPass(email, pass)
      .then((userCredential) => {
        updateProfile(auth.currentUser, {
          displayName: name,
          photoURL: photourl,
        })
          .then(() => {
            // Profile updated!
            // ...

            setUser(userCredential.user);
          })
          .catch((error) => {
            console.log(error);
            // An error occurred
            // ...
          });
      })
      .catch((error) => {
        console.log(error);
      });
  };
  console.log(user);
  const googleSignUp = () => {
    handlegoogleSignin()
      .then((res) => {
        const user = res.user;
        setUser(user);
      })
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <div className="flex justify-center items-center py-10">
        <form
          onSubmit={handleSubmit}
          className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
        >
          <legend className="fieldset-legend text-2xl">Sign Up</legend>
          <label className="label">Name</label>
          <input name="name" type="text" className="input" placeholder="Name" />
          <label className="label">Photo URL</label>
          <input
            name="photourl"
            type="text"
            className="input"
            placeholder="Photo URL"
          />
          <label className="label">Email</label>
          <input
            name="email"
            type="email"
            className="input"
            placeholder="Email"
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="pass"
            className="input"
            placeholder="Password"
          />
          <button onClick={googleSignUp} className="btn shadow-2xs">
            <FcGoogle />
          </button>
          <div>
            Allready have a account?{" "}
            <Link to={"/login"} className="font-bold text-l">
              Log In
            </Link>
          </div>

          <button className="btn btn-neutral mt-4">Sign Up</button>
        </form>
      </div>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default Signup;
