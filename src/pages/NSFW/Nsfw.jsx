import { useNavigate } from 'react-router-dom'
import './Nsfw.css'
import { useState } from 'react';

function Nsfw({passMusicFlag}) {
    const navigate = useNavigate();

    const bgImg = "/images/nsfw-background.jpg"
    const jointImg = "/images/nsfw-joint.png"
    const lighter = "/images/nsfw-lighter.png"
    const smokeImg= "/images/smoke.png"
    const [lighterVisible, setLighterVisible] = useState(false)
    const [cursorPosition, setCursorPosition] = useState({ x: -200, y: -200 })

    const handleClick = ()=>{
        passMusicFlag(true)
        setLighterVisible(true)

        setTimeout(()=>{
            navigate('/choice')
        },2800)
    }

  return (
    <>
    <div
        className='nsfw-container custom-lighter-cursor'
        onPointerMove={({ clientX, clientY }) => {
            setCursorPosition({ x: clientX, y: clientY })
        }}
    >
        <img src={bgImg} alt="" className="nsfw-bg-img" />
        <h1>420Butts</h1>

        <div className="nsfw-img-box">

            <img 
                className='jointImg'
                style={lighterVisible?{transform:"scale(1.1) rotate(-5deg)"}:{}} 
                src={jointImg} alt="Joint"
                onClick={()=>handleClick()} 
            />

            {lighterVisible && <img className='smoke-nsfw' src={smokeImg} alt="smoke" />}
        </div>

        <h2 style={lighterVisible ? {animation:'disappear-text 2s ease-in-out forwards'}:{}} >
            NSFW: Enter at your own risk!
        </h2>

        <img
            className={`lighter-cursor ${lighterVisible ? 'lighter-cursor-burning' : ''}`}
            src={lighter}
            alt=""
            aria-hidden="true"
            style={{
                left: cursorPosition.x,
                top: cursorPosition.y
            }}
        />

    </div>
     
    </>
  )
}

export default Nsfw
