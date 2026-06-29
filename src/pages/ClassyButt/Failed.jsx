import { useNavigate } from 'react-router-dom'

function Failed() {
  const navigate = useNavigate();

  return (
    <div className='failed-back'>
      <img src="/images/failed-rays.png" alt="" className="failed-back-bg-img" />
      <img src="/images/trippy-atmosphere.png" alt="" className="failed-trippy" aria-hidden="true" />

      <section className="failed-panel">
        <div className="failed-copy">
          <span className="failed-kicker">CURATORIAL EMERGENCY</span>
          <h1>Wrong anatomy.</h1>
          <p>
            Boobs? In a butt museum? Get the fuck outta here, you uncultured swine.
            Your wallet privileges are under review.
          </p>
          <button className='failed-return-btn' type='button' onClick={() => navigate('/choice')}>
            Appeal the decision
          </button>
        </div>

        <div className="failed-character-stage">
          <span className="failed-verdict">ACCESS DENIED</span>
          <img
            className="failed-character"
            src="/images/classy-character.png"
            alt="The deeply disappointed museum curator"
          />
        </div>
      </section>
    </div>
  )
}

export default Failed
