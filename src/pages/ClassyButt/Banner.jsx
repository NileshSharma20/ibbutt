import React from 'react'
import { useMediaQuery } from 'react-responsive'
import "./Utilities.css"

function Banner() {
    const isPortrait = useMediaQuery({ query: '(orientation: portrait)' })

    const plaqueCopy = (
      <>
        <p>
          Hand-drawn butts. Psychedelic smoke. One hundred fifty-plus traits. One roadmap
          written with the sober restraint of a man holding a flamethrower in a fireworks shop.
        </p>
        <p>
          The collection survived. The market sobered up. The roadmap did not.
        </p>
      </>
    )

  return (
    <>
    <div className='util-container museum-paper-section'>
      <div className="museum-section-heading">
        <span>EXHIBIT 001</span>
        <h2>A Brief History of Terrible Confidence</h2>
        <p>
          In the early 2020s, sensible adults looked at 10,000 illustrations of butts
          smoking joints and asked the only question that mattered: “Does this need governance?”
        </p>
      </div>

      <div className="museum-origin-grid">
        <div className="poster-container poster-info museum-poster">
          <img
            className={`comic-img poster-img ${isPortrait ? "comic-img-portrait":""}`}
            src="/images/banner.gif"
            alt="Booty Puffs project archive"
            loading="lazy"
          />
        </div>

        <div className="museum-plaque">
          <span className="museum-plaque-number">ACCESSION NO. 420-BUTT</span>
          <h3>Untitled Study in Web3 Delusion</h3>
          {plaqueCopy}
        </div>
      </div>

      <div className="museum-timeline">
        <article>
          <strong>2021</strong>
          <h3>We drew the butts.</h3>
          <p>This was the good decision. Things escalated immediately afterward.</p>
        </article>
        <article>
          <strong>2022</strong>
          <h3>We invented the StonerVerse.</h3>
          <p>Because a website was apparently not enough infrastructure.</p>
        </article>
        <article>
          <strong>2023</strong>
          <h3>The market found sobriety.</h3>
          <p>Our tokenomics remained spiritually committed to the bit.</p>
        </article>
        <article>
          <strong>NOW</strong>
          <h3>Welcome to the museum.</h3>
          <p>No promises. No staking. Just historically significant cheeks.</p>
        </article>
      </div>

      <div className="museum-pencil-divider" aria-hidden="true">
        <span>next exhibit: the high minds</span>
      </div>
    </div>

    <div className='util-container museum-team-section'>
      <div className="museum-section-heading museum-section-heading-light">
        <span>THE HIGH MINDS</span>
        <h2>Qualified Enough to Build It.<br/>Not Qualified Enough to Stop.</h2>
      </div>

      <img
        className={`comic-img poster-img museum-team-photo ${isPortrait ? "comic-img-portrait":""}`}
        src="/images/banner-photo.png"
        alt="The High Minds behind the project"
        loading="lazy"
      />

      <div className="museum-team-caption">
        <p>
          Founded by <a href="https://twitter.com/snoopthatshit" target="_blank" rel="noreferrer">Snoopthatshit</a>
          {' '}and powered by the dangerous belief that every joke needed a smart contract.
        </p>
        <small>No founders were doxxed by competence during the making of this exhibit.</small>
      </div>

      <div className="museum-pencil-divider museum-pencil-divider-dark" aria-hidden="true">
        <span>keep walking: promises ahead</span>
      </div>
    </div>

    <div className="util-container museum-roadmap-section">
      <div className="museum-section-heading">
        <span>ORIGINAL ROADMAP — RESTORED WITHOUT DIGNITY</span>
        <h2>The Promises Wing</h2>
        <p>Please keep your hands, wallets, and expectations behind the velvet rope.</p>
      </div>

      <div className="museum-roadmap-grid">
        <article>
          <span>PHASE 1</span>
          <h3>Launch & Community</h3>
          <p><del>Build Discord. Expand socials. Give things away.</del></p>
          <strong>STATUS: We made a website and felt unstoppable.</strong>
        </article>
        <article>
          <span>PHASE 2</span>
          <h3>The StonerVerse</h3>
          <p><del>Strip Club. Nuclear bunker. Toilet. Native token.</del></p>
          <strong>STATUS: Lost somewhere between the metaverse and the bathroom.</strong>
        </article>
        <article>
          <span>PHASE 3</span>
          <h3>Ecosystem Expansion</h3>
          <p><del>Games. Partnerships. Events. DAO governance.</del></p>
          <strong>STATUS: The ecosystem expanded into a museum gift shop.</strong>
        </article>
      </div>

      <div className="museum-curator-note">
        <strong>CURATOR'S NOTE</strong>
        <p>
          The roadmap is displayed for educational purposes. Prolonged exposure may cause
          secondhand tokenomics, involuntary Discord moderation, or the urge to say “WAGMI.”
        </p>
      </div>

      <div className="museum-pencil-divider" aria-hidden="true">
        <span>next exhibit: utility not found</span>
      </div>
    </div>
  </>
  )
}

export default Banner
