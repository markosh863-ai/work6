import React from 'react'
import './header.css'

function Header() {
  return (
    <div className='header'>
        <div className='logo'> IT <span> SCHOOL </span> </div>
        <div>
            <a href=""> Home </a>
            <a href=""> About </a>
            <a href=""> Contact </a>
        </div>
        
    </div>
  )
}

export default Header