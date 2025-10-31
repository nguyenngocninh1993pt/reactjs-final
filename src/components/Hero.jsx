import React from 'react'

export default function Hero(){
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="banner">
          {/* Nếu dùng ảnh local: đổi src thành '/src/assets/banner.jpg' */}
          <img src="https://i.imgur.com/0KXK5wD.png" alt="banner" />
        </div>
      </div>
    </section>
  )
}
