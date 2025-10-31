import React from 'react'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>Frontend Web Development with React – Practical Paper</p>
        <small>© {new Date().getFullYear()} FPT Aptech - Sample</small>
      </div>
    </footer>
  )
}
