import { useState, useEffect } from 'react'
import { FaPlay, FaPause } from 'react-icons/fa'


const useAudio = ({url,playFlag}) => {
    const [audio] = useState(() => new Audio(url))
    const [playing, setPlaying] = useState(false)

    const toggle = ()=> {
        setPlaying(currentlyPlaying => !currentlyPlaying)
    }

    useEffect(()=>{
        if(playFlag){
            setPlaying(true)
        }
    },[playFlag])

    useEffect(()=>{
        playing? audio.play() : audio.pause();
    },[audio, playing])

    useEffect(()=>{
        audio.loop = true

        return ()=>{
            audio.pause()
        }
    },[audio])

    return [playing, toggle]
}

const Player=({url, playFlag})=> {
    const [playing, toggle] = useAudio({url,playFlag})

  return (
    <div>
        <div className="btn"
            onClick={toggle}>
                {playing? <FaPause />:<FaPlay />}
        </div>
    </div>
  )
}

export default Player
