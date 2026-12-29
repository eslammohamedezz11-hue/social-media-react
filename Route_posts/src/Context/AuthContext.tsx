import React, { createContext, useState, type SetStateAction } from 'react'


type AuthContextType= {
  isLoggedin:boolean,
  setCounter:React.Dispatch<SetStateAction<boolean>>
  userToken:string|null,
    setUserToken:React.Dispatch<SetStateAction<string|null>>

}


export const AuthContext = createContext<AuthContextType|null>(null)

export default function AuthContextProvider({children}:{children:React.ReactElement}) {
        const [isLoggedin, setIsLoggedin] = useState(localStorage.getItem('userToken')!=null)
    const [userToken, setUserToken] = useState(localStorage.getItem('userToken'))

  return <AuthContext.Provider value={{isLoggedin,setIsLoggedin,userToken, setUserToken}} >
    {children}
    </AuthContext.Provider>
}
