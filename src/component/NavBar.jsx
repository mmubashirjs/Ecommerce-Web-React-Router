import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='bg-gray-900 text-white flex justify-center gap-10 py-5 text-xl font-semibold shadow-lg'>

  <Link
    to='/'
    className='hover:text-yellow-400 transition duration-300'
  >
    Home
  </Link>

  <Link
    to='/about'
    className='hover:text-yellow-400 transition duration-300'
  >
    About
  </Link>

  <Link
    to='/app'
    className='hover:text-yellow-400 transition duration-300'
  >
    App
  </Link>

  <Link
    to='/product'
    className='hover:text-yellow-400 transition duration-300'
  >
    Product
  </Link>

</div>
  )
}

export default NavBar
