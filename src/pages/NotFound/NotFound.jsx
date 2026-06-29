import React from 'react'

function NotFound() {
    const bgImg = "/images/not-found-background.jpg"
  return (
    <div className='nsfw-container'>
        <img src={bgImg} alt="" className="container-bg-img" />
        <h1>404</h1>
        <h2>Even our roadmap had more substance than this page.</h2>
    </div>
  )
}

export default NotFound
