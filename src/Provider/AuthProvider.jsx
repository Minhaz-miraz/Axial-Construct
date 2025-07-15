import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import app from '../firebase/firebase.config';
import { GoogleAuthProvider } from 'firebase/auth/web-extension';
import { AuthContext } from './AuthContext';


  const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider();



const AuthProvider = ({ children }) => {
    
    const [user, setUser] = useState({})
    
    const [loading, setLoading] = useState(false)

     const createUser =(email,password)=>{
        return createUserWithEmailAndPassword(auth,email,password)
    }
     const logIn =(email,password)=>{
        
        return signInWithEmailAndPassword(auth,email,password)
     }

     
     const signInWithGoogle = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
        
    }
    const updateUserProfile = profileInfo => {
        return updateProfile(auth.currentUser, profileInfo);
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
        signInWithGoogle,
        logIn,
        logOut,
        updateUserProfile
        
    }
    return <AuthContext  value={authData}>{children}</AuthContext>
  
   
};

export default AuthProvider;