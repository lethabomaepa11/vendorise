"use client"
import { Indicator, Modal, TextInput } from '@mantine/core'
import { AddCircleOutline, HomeOutlined, LoginOutlined, PersonOutline, SearchOutlined,  ShoppingCartOutlined } from '@mui/icons-material'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useContext} from 'react'
import { useCart } from '../hooks/CartContext'
import { useDisclosure } from '@mantine/hooks'

import { AuthContext } from '../hooks/AuthContext'
import SortFilter from "./SortFilter"
import Login from '../(auth)/login/page'

const Header = () => {
    const {isLoggedIn} = useContext(AuthContext);
    const pathname = usePathname();
    const [opened,{open,close}] = useDisclosure();
    const authPaths = ["/login","/signup"];
    const {count} = useCart();
    const productPages = ["/","/search"];
    if(!authPaths.includes(pathname))
  return (
<div className='z-50 top-0 fixed bg-white'>
    <div className='flex w-screen shadow h-[80px] items-center px-3 backdrop-blur justify-between'>
      <Link href="/"><Image className='h-[70px] w-[140px]' src="/logo.png" width={1000} height={1000} alt='logo'/></Link>
      {pathname.includes("/admin") && <p className='text-gray-400 font-bold text-sm'>Warehouse staff</p>}
      {!pathname.includes("/admin") && <>
      <div className='flex space-x-5 items-end w-2/3 mr-5'>
        <form className='w-full hidden mr-10 lg:inline'> 
            <TextInput leftSection={<SearchOutlined/>} size='lg' placeholder='Search products, categories or people'/>
        </form>
        <Link href="/" className='flex justify-center items-center flex-col'><HomeOutlined /><p>Home</p></Link>
        <div className='lg:hidden'><SearchOutlined/><p>Search</p></div>
        <div onClick={open}><AddCircleOutline/><p>Sell</p></div>
        <Link href="/cart">
            <Indicator size={20} label={count}>
                <ShoppingCartOutlined/>
            </Indicator><p>Cart</p>
        </Link>
        
        {
            isLoggedIn ? <Link href="/profile" className='flex flex-col justify-center items-center'><PersonOutline/><p>Me</p></Link> 
            : 
            <div onClick={open}><LoginOutlined/><p>Login</p></div>
        }
        
        
        
        
        
      </div>
      
      <Modal opened={opened} onClose={close} title={<p className='text-xl font-bold'>{isLoggedIn ? "Sell Products" : "Login"}</p>}>
        {isLoggedIn ? <p className="p-3">This is a sample catalog. Publishing listings is not available yet.</p> :
        <Login/>
}
      </Modal>
      </>}
    </div>
    {productPages.includes(pathname) && <SortFilter/>}
    
  </div>
  )
}

export default Header
