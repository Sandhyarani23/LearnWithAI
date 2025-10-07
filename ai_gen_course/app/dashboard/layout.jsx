import React from 'react'

function Dashboardlayout({children}) {
  return (
    <div> 
        <div className=''>
        <SideBar/>
        </div>
        <div>
            {children}
        </div>
    </div>
  )
}

export default  Dashboardlayout