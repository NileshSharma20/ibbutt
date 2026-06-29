import { useNavigate } from 'react-router-dom'
import "./Choice.css"

function Choice() {
  const navigate = useNavigate();

  return (
    <div className='choice-container'>
      <img src="/images/landing-background.jpg" alt="" className="choice-bg-img" />
      <img src="/images/trippy-atmosphere.png" alt="" className="choice-trippy" aria-hidden="true" />

      <div className="choice-text">
        <span>THE CURATOR'S VIBE CHECK</span>
        <strong>Choose wisely.</strong>
        <small>One path leads to culture. The other leads to a roadmap.</small>
      </div>

      <div className="choice-box">
        <button className="choice-option" type="button" onClick={() => navigate('/failed')}>
          <span className="choice-option-number">EXHIBIT A</span>
          <span className="choice-art-frame">
            <img
              className='choice-img boobs'
              src="/images/choice-boobs.png"
              alt="A suspiciously off-topic pair of boobs"
            />
          </span>
          <span className="choice-option-caption">Tempting distraction</span>
        </button>

        <span className="choice-or">OR</span>

        <button className="choice-option" type="button" onClick={() => navigate('/welcome')}>
          <span className="choice-option-number">EXHIBIT B</span>
          <span className="choice-art-frame">
            <img
              className='choice-img butt'
              src="/images/choice-butt.png"
              alt="The culturally correct butt"
            />
          </span>
          <span className="choice-option-caption">Historically significant cheeks</span>
        </button>
      </div>
    </div>
  )
}

export default Choice
