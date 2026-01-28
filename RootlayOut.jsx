import React from 'react'
import { Outlet } from "react-router";
import Navbar from './src/Components/Navbar';

const RootlayOut = () => {
  return (
    <div>
      <Navbar/>
      <Outlet />
    </div>
  )
}

export default RootlayOut
