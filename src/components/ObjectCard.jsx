import React from 'react'

export default function ObjectCard({item}){
  return (
    <div className="card object-card">
      <div className="card-image">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="card-body">
        <h4 className="card-title">{item.title.toUpperCase()}</h4>
        <p className="card-sub">{item.title}</p>
        <p className="card-desc">{item.description}</p>
      </div>
    </div>
  )
}
