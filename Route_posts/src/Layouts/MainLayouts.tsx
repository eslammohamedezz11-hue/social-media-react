import { Outlet } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import { Button, Card, Link } from '@heroui/react';

export default function MainLayouts() {
  return (
    <>
    <Navbar/>
  
      <Outlet />
    </>
  );
}