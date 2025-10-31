import React from 'react'

export default function Header(){
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="logo">
          <img src="https://i.imgur.com/7q4bXxT.png" alt="logo" style={{height:30}}/>
        </div>
        <nav className="nav">
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#booking">Booking</a>
          <a href="#loc">Locations</a>
        </nav>
        <div className="auth">
          <button className="btn-outline">Sign In</button>
          <button className="btn-primary">Sign Up</button>
        </div>
      </div>
    </header>
  )
}
