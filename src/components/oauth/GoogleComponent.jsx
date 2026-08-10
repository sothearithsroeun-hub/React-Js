import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { auth } from "../../firebase/config";
import { useUserLoginMutation, useUserRegisterMutation } from "../../services/authApi";

export const GoogleLoginComponent = () => {
  // setup login, popup, logout
  const [error, setError] = useState();
  // pending
  const [pending, setIsPending] = useState(false);
  // data (user credential)
  const [user, setUser] = useState(null);
  // create provider
  const provider = new GoogleAuthProvider();
  provider.addScope("email");
  const navigate = useNavigate();

  const [useOauthRegister,{data:userData}] = useUserRegisterMutation();
  const [useUserOauthLogin,{data}] = useUserLoginMutation();

  // useEffect tracking on user credential
  useEffect(() => {
    const unsubscriber = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        throw new Error("unsubscribe user");
      }
    });
    return () => unsubscriber();
  }, []);

  // setup login with google
  const loginWithGoogle = async () => {
    setIsPending(true);
    try {
      const res = await signInWithPopup(auth, provider);
      if (!res) {
        throw new Error("login unsuccessfully");
      }
      const user = res.user;
      console.log("Google Info: ", user.providerData[0]);
      console.log("email specifically:", user.email);
      console.log("full JSON:", JSON.stringify(user, null, 2));
      
      // logic implement with api
      if (user) {
        console.log(`===> Welcome Here`)
        const result = useOauthRegister({
          userRegisterRequest: {
            username: user.providerData[0].displayName.slice(0,5),
            phoneNumber: user.providerData[0].phoneNumber,
            address: {
              addressLine1: "string",
              addressLine2: "string",
              road: "string",
              linkAddress: "string",
            },
            email: user.providerData[0].email,
            password: `${user.providerData[0].displayName.slice(0,5)}168$$`,
            confirmPassword: `${user.providerData[0].displayName.slice(0,5)}168$$`,
            profile:user.providerData[0].photoURL,
          },
        });
         console.log(`===> UserData: `, result)
         result
         .then((res) =>res.json())
         .then((result)=> {
           useUserOauthLogin({
            userLoginRequest:{
              email: user.providerData[0].email,
              password: `${user.providerData[0].displayName}168$$`
            }
           })
           if(data){
            navigate('/')
           }
         })
       
      }
    } catch (error) {
      setError(error);
      console.log(error.message);
      setIsPending(false);
    }
  };

  //logout features
  const googleLogout = async () => {
    setIsPending(false);
    setError(null);
    try {
      await signOut(auth);
      setIsPending(true);
      console.log("Logout successfully!");
    } catch (error) {
      setError(error);
      console.log(error.message);
      setIsPending(false);
    }
  };

  return (
    <button
      className="w-full mt-4 border border-gray-300 py-2 rounded-lg flex items-center justify-center hover:bg-gray-100 transition"
      onClick={loginWithGoogle}
    >
      <img
        src="https://www.svgrepo.com/show/355037/google.svg"
        alt="Google"
        className="w-5 h-5 mr-2"
      />
      Register with Google
    </button>
  );
};
