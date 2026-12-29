import React, { createContext, useContext, useEffect, useState, type SetStateAction } from 'react'
import type { UserI } from '../types/post';
import { getMyProfile } from '../Services/userServices';
import { AuthContext } from './AuthContext';

type ContextType={
    user:UserI|null,
    setUser:React.Dispatch<SetStateAction<UserI|null>>
}


export const UserContext = createContext<ContextType|null>(null)

export default function UserContextProvider({children}:{children:React.ReactElement}) {
  const {userToken} = useContext(AuthContext)
     const [user, setUser] = useState<UserI|null>(null)
async function getProfile(){
  try {
    const {data} = await getMyProfile()
    console.log(data.data.user);
    setUser(data.data.user)
  } catch (error) {
    console.log(error);
  }
 }

useEffect(()=>{
  if(userToken){
getProfile()}
},[userToken])
  return (
 <UserContext.Provider value={{user,setUser}} >
    {children}
 </UserContext.Provider>
  )
}
