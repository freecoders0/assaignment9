import { getAuth, sendPasswordResetEmail } from "firebase/auth";
import React from "react";
import { useParams } from "react-router";
import auth from "../../firebase/firebase.config";

const ForgetPassword = () => {
  const { email } = useParams();

  const handlesubmit = (e) => {
    e.preventDefault();
    const formEmail = e.target.email.value;
    sendPasswordResetEmail(auth, formEmail)
      .then(() => {
        window.open("https://mail.google.com/mail/u/0/#inbox");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="flex justify-center items-center p-20">
      <form
        onSubmit={handlesubmit}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
      >
        <label className="label">Email</label>
        <input
          name="email"
          type="email"
          defaultValue={email}
          className="input"
          placeholder="Email"
        />
        <button className="btn btn-neutral mt-4">Login</button>
      </form>
    </div>
  );
};

export default ForgetPassword;
