import { forwardRef, useEffect, useImperativeHandle, useState } from 'react'
import { FaPlay, FaPause } from 'react-icons/fa'


const useAudio = ({url}) => {
    const [audio] = useState(() => new Audio(url))
    const [playing, setPlaying] = useState(false)

    const play = () => {
        audio.play()
            .then(() => setPlaying(true))
            .catch(() => setPlaying(false))
    }

    const toggle = ()=> {
        if (playing) {
            audio.pause()
            setPlaying(false)
        } else {
            play()
        }
    }

    useEffect(()=>{
        audio.loop = true

        return ()=>{
            audio.pause()
        }
    },[audio])

    return {playing, toggle, play}
}

const Player=forwardRef(({url}, ref)=> {
    const {playing, toggle, play} = useAudio({url})

    useImperativeHandle(ref, () => ({ play }), [play])

  return (
    <div>
        <button
            className={`btn ${playing ? 'is-playing' : ''}`}
            type="button"
            aria-label={playing ? 'Pause soundtrack' : 'Play soundtrack'}
            title={playing ? 'Pause the museum soundtrack' : 'Play the museum soundtrack'}
            onClick={toggle}>
                {playing? <FaPause />:<FaPlay />}
        </button>
    </div>
  )
})

export default Player
