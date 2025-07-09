import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import app from '../firebase/firebase.config';
import { GoogleAuthProvider } from 'firebase/auth/web-extension';
import { AuthContext } from './AuthContext';


  const auth = getAuth(app)
const provider = new GoogleAuthProvider();



const AuthProvider = ({ children }) => {
    
    const [user, setUser] = useState({})
    console.log(user.
displayName,user.email)
    const [loading, setLoading] = useState(false)

     const createUser =(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password)
    }
     const logIn =(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
     }
     const logOut = ()=>{
        setLoading(true)
    return signOut(auth)
}

     useEffect(()=> {
        const unsubscribe= onAuthStateChanged(auth,(currentUser)=>
            {
            setUser(currentUser)
            setLoading(false)
        } )
    return ()=> {
        unsubscribe()} },[])
          const authData={
        user,
        setUser,
        loading,setLoading,
        createUser,
        
        logIn,
        logOut
        
    }
    return <AuthContext  value={authData}>{children}</AuthContext>
  
   
};

export default AuthProvider;