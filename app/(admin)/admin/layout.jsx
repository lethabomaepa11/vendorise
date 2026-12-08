import BackButton from "@/app/components/BackButton"
import React from 'react'

const layout = ({children}) => {
  return (
    <div className='-mt-[70px]'>
      <BackButton/><p role="note" className="p-3 text-sm text-gray-600">Sample warehouse dashboard. Orders and status changes here are demonstrations only.</p>
      {children}
    </div>
  )
}

export default layout
