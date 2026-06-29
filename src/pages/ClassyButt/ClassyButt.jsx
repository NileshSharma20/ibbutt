import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './Make.css'
import "./ClassyButt.css"
import Utilities from './Utilities';
import Banner from './Banner';
import { museumFacts } from '../../data/museumTiers';

function ClassyButt() {
  const posterRef = useRef(null);
  const navigate = useNavigate();
  const classButtSrc = "/images/classy-character.png"

  const handleScroll =()=>{
    window.scrollTo({top:posterRef.current.offsetTop, behavior:"smooth"})
  }

  return (
    <>
    <div
      className='make-container museum-hero'
      style={{"--make-background": 'url("/images/butt-group.jpg")'}}
    >
      <div className="museum-hero-overlay"></div>

      <button
        type="button"
        className="museum-back-btn"
        onClick={() => navigate(-1)}
        aria-label="Go back"
      >
        <span aria-hidden="true">←</span>
        <span className="museum-back-btn-label">Back</span>
      </button>

      <div className="museum-hero-copy">
        <div className="museum-hero-textblock">
          <span className="museum-kicker">THE INTERNET'S LEAST NECESSARY ARCHIVE</span>
          <h1>The NFT Project<br/>That Got Too High</h1>
          <p className="museum-hero-lede">
            Congratulations. You picked the butt, passed the only meaningful test in Web3,
            and discovered a preserved monument to unreasonable confidence.
          </p>
        </div>

        <div className="museum-facts">
          {museumFacts.map(([value, label]) => (
            <div className="museum-fact" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="museum-hero-actions">
          <button type="button" className="museum-primary-btn" onClick={handleScroll}>
            Tour the wreckage
          </button>
          <button type="button" className="museum-secondary-btn" onClick={() => navigate('/mint')}>
            Mint a bad decision
          </button>
        </div>
      </div>

      <img className="museum-hero-butt" src={classButtSrc} alt="The museum curator" />
    </div>
    
    <div ref={posterRef}>
      <Banner />
    </div>

    <Utilities />

    </>
  )
}

export default ClassyButt
