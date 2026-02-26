import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
} from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import auth from "../firebase/firebase.config";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();
const googleprovider = new GoogleAuthProvider();
const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const registerUserwithEmailPass = (email, pass) => {
    return createUserWithEmailAndPassword(auth, email, pass);
  };
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
      setUser(currentuser);
      setLoading(false);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  const handlegoogleSignin = () => {
    return signInWithPopup(auth, googleprovider);
  };

  const authData = {
    registerUserwithEmailPass,
    user,
    setUser,
    handlegoogleSignin,
    loading,
  };
  return <AuthContext value={authData}>{children}</AuthContext>;
};
export default AuthProvider;
