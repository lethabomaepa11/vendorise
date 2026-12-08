"use client"
import {  Divider, Tabs, TabsList, TabsPanel, TabsTab } from '@mantine/core'
import {  ChevronRightOutlined, PersonOutlineOutlined, ProductionQuantityLimitsOutlined, ShoppingCartCheckoutOutlined, WalletSharp } from '@mui/icons-material'
import Link from 'next/link'
import React, { useContext, useSyncExternalStore } from 'react'
import { AuthContext } from '../hooks/AuthContext'
import { useRouter } from 'next/navigation'

const validTabs = new Set(["account", "wallet", "orders", "products"]);
function subscribeToTab(onChange) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
function currentTab() {
  const hash = window.location.hash.slice(1);
  if (validTabs.has(hash)) return hash;
  try {
    const saved = localStorage.getItem("prfl_tab");
    if (validTabs.has(saved)) return saved;
  } catch {}
  return "account";
}
function setTab(tab) {
  try { localStorage.setItem("prfl_tab", tab); } catch {}
}
const Profile = () => {
  const array = [];
  for(let x = 0; x < 20;x++){
    array.push(x);
  }
  const hash = useSyncExternalStore(subscribeToTab, currentTab, () => "account");
  const {setIsLoggedIn} = useContext(AuthContext);
  const router = useRouter();
  const handleLogout = () => {
    setIsLoggedIn(false);
    router.replace("/login");
  }
  return (
    <div className='flex flex-col lg:justify-around lg:items-center -mt-[70px]'>
      <p className='hidden'>
        Show my past orders
        Track my current orders
        Show my products
        Show my wallet
        Have notifications for when my order status changes
        Have notifications to show when my product is requested

      </p>
      <h1 className='text-xl font-semibold'>Demo buyer</h1>
      <p className='text-sm text-gray-500'>buyer@example.invalid</p>
      <div className='flex flex-col lg:justify-around lg:flex-row  gap-2 items-start'>
        <Tabs variant="default" defaultValue={hash} value={hash}>
          <TabsList>
            <TabsTab component="a" href="#account" onClick={() => setTab("account")} value='account' leftSection={<PersonOutlineOutlined/>}>My Account</TabsTab>
            <TabsTab component="a" href="#wallet" onClick={() => setTab("wallet")} value='wallet' leftSection={<WalletSharp/>}>My Wallet</TabsTab>
            <TabsTab component="a" href="#orders" onClick={() => setTab("orders")} value='orders' leftSection={<ShoppingCartCheckoutOutlined/>}>My Orders</TabsTab>
            <TabsTab component="a" href="#products" onClick={() => setTab("products")} value='products' leftSection={<ProductionQuantityLimitsOutlined/>}>My Products</TabsTab>
          </TabsList>
          <TabsPanel value='account'>
            <div className='flex flex-col w-full  p-3  border rounded-lg lg:max-h-screen'>
              <Link href="#" className='flex justify-between p-3'><p>Personal details</p><ChevronRightOutlined/></Link>
              <Divider/>
              <Link href="#" className='flex justify-between p-3'><p>Update Password</p><ChevronRightOutlined/></Link>
              <Divider/>
              <button type="button" onClick={handleLogout} className="flex w-full justify-between p-3"><span>Logout</span><ChevronRightOutlined/></button>
              <Divider/>
            </div>
          </TabsPanel>
          <TabsPanel value='wallet'>
            <div className='flex flex-col gap-1 p-2 lg:max-h-screen overflow-auto'>
              <p className='text-sm'>Balance</p>
              <h2 className='text-xl font-bold'>R 0.0</h2>
              <div className='border p-2 rounded-lg text-center hover:bg-gray-50 active:scale-95 cursor-pointer'>Withdraw</div>
              <p className='font-semibold'>History</p>
              <Divider/>
              {array.map(item => {return <div key={item} className='flex cursor-default justify-between hover:bg-gray-100 p-2 rounded-lg transition-all'>
                <div className='flex flex-col'>
                  <p>Withdraw</p>
                  <p className='text-sm text-gray-400'>04 November 2024</p>
                </div>
                <p className='font-bold'>R 299,99</p>
              </div>})}
            </div>
            
          </TabsPanel>
          <TabsPanel value='orders'>
            <div className='flex flex-col gap-1 p-2 lg:max-h-screen overflow-auto'>
              {array.map(item => {return <div key={item} className='flex cursor-default justify-between hover:bg-gray-100 p-2 rounded-lg transition-all'>
                  <div className='flex flex-col'>
                    <p>{item % 2 ? "Delivered":"Accepted"}</p>
                    <p className='text-sm text-gray-400'>04 November 2024</p>
                  </div>
                  <p className='font-bold'>R 299,99</p>
                </div>})}
            </div>
          </TabsPanel>
          <TabsPanel value='products'>
            Products that are sold and currently placed for sale will be displayed here
          </TabsPanel>

        </Tabs>
      </div>
    </div>
  )
}

export default Profile
