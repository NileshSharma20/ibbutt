import { useNavigate } from 'react-router-dom'
import './Nsfw.css'
import { useState } from 'react';
import { playIgnitionSound } from '../../utils/soundEffects';

function Nsfw({startMusic}) {
    const navigate = useNavigate();

    const heroArt = "/images/renaissance-butt-curator.png"
    const lighter = "/images/nsfw-lighter.png"
    const smokeImg= "/images/smoke.png"
    const [lighterVisible, setLighterVisible] = useState(false)
    const [cursorPosition, setCursorPosition] = useState({ x: -200, y: -200 })

    const handleClick = ()=>{
        if (lighterVisible) return

        playIgnitionSound()
        startMusic()
        setLighterVisible(true)

        setTimeout(()=>{
            navigate('/choice')
        },2800)
    }

  return (
    <>
    <div
        className='nsfw-container custom-lighter-cursor'
        style={{"--nsfw-background": 'url("/images/butt-group.jpg")'}}
        onPointerMove={({ clientX, clientY }) => {
            setCursorPosition({ x: clientX, y: clientY })
        }}
    >
        <div className="nsfw-intro">
            <span>PRIVATE VIEWING · ARCHIVE ENTRY 000</span>
            <h1>420Butts</h1>
            <p>The NFT Project That Got Too High</p>
        </div>

        <div className="nsfw-img-box">
            <div className={`nsfw-art-frame ${lighterVisible ? 'is-burning' : ''}`}>
                <img
                    className='nsfw-luxury-art'
                    src={heroArt}
                    alt="The project's NFT curator posing as an old-master patron with the rolled-money joint"
                />

                <button
                    className="nsfw-joint-hotspot"
                    type="button"
                    onClick={handleClick}
                    aria-label="Light the joint and enter the archive"
                >
                    <span>LIGHT</span>
                </button>

                {lighterVisible && (
                    <img className='smoke-nsfw' src={smokeImg} alt="" aria-hidden="true" />
                )}

                <span className="nsfw-object-label">PORTRAIT OF A QUESTIONABLE PATRON · ACQUISITION 4.20</span>
            </div>
        </div>

        <h2 style={lighterVisible ? {animation:'disappear-text 2s ease-in-out forwards'}:{}} >
            <span>{lighterVisible ? 'EVIDENCE LIT' : 'LIGHT THE EVIDENCE'}</span>
            {lighterVisible ? 'Entering the bad idea…' : 'Move the lighter to the curator’s joint and ignite it.'}
        </h2>

        <div className={`nsfw-burn-meter ${lighterVisible ? 'is-burning' : ''}`} aria-hidden="true">
            <span></span>
        </div>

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
