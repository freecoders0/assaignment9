import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useContext, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import auth from "../../firebase/firebase.config";
import { AuthContext } from "../../Provider/AuthProvider";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const { setUser, user, handlegoogleSignin } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState();
  console.log(location);
  const handlelogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const pass = e.target.pass.value;

    console.log(email, pass);
    signInWithEmailAndPassword(auth, email, pass)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;
        setUser(user);
        navigate(location.state);
        // ...
      })
      .catch((error) => {
        console.log(error);
        // ..
      });
  };

  console.log(user);

  const handleForget = () => {
    navigate(`/forget/${email}`);
  };

  const googleSignin = () => {
    handlegoogleSignin()
      .then((res) => {
        const user = res.user;
        setUser(user);
        navigate(location.state);
      })
      .catch((error) => console.log(error));
  };
  return (
    <div className="flex justify-center items-center py-10">
      <form
        onSubmit={handlelogin}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
      >
        <legend className="fieldset-legend text-2xl">Login</legend>

        <label className="label">Email</label>
        <input
          onChange={(e) => setEmail(e.target.value)}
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

        <div>
          {" "}
          <button onClick={handleForget} className="text-red-600">
            Forget Password?
          </button>{" "}
        </div>
        <button onClick={googleSignin} className="btn shadow-2xs">
          <FcGoogle />
        </button>
        <div>
          Don't have a account?{" "}
          <Link to={"/signup"} className="font-bold text-l">
            Register
          </Link>
        </div>

        <button className="btn btn-neutral mt-4">Login</button>
      </form>
    </div>
  );
};

export default Login;
