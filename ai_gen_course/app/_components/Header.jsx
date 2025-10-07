import React from 'react'
import Image from 'next/image'

function Header() {
  return (
    <div className='mt-0'>
        <Image src={'/logo.png'} width={250} height={100} alt='AI Course Generator'/>
    </div>
  )
}

export default Header