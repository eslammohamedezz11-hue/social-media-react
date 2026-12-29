import React, { useContext, useState } from 'react'
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext';

export default function GustProtectedRoute({children}:{children:React.ReactElement}) {

let {isLoggedin} = useContext(AuthContext);
  console.log(isLoggedin);
    
  return isLoggedin?children:<Navigate to ={'/login'}/>
}
