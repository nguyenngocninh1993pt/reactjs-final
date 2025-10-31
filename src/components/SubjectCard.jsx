import React from 'react'

export default function SubjectCard({item}){
  return (
    <div className="subject-item">
      <img src={item.image} alt={item.subject} />
      <div className="subject-name">{item.subject}</div>
    </div>
  )
}
