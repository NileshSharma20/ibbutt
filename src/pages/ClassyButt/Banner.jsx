import React from 'react'
import { useMediaQuery } from 'react-responsive'
import "./Utilities.css"

function Banner() {
    const isPortrait = useMediaQuery({ query: '(orientation: portrait)' })

  return (
    <>
    <div className='util-container'>

        {/* <div className="banner-content"> */}

            <div className="poster-container poster-info">
              <img className={`comic-img poster-img ${isPortrait ? "comic-img-portrait":""}`}  
                src="/images/banner.gif" 
                alt="comic"/>
            </div>

            <div className="banner-text">
              <h2>About the Project</h2>
              Creating a unique community within the NFT space, focused on the stoner community. We aim to build the StonerVerse, an ecosystem for individuals with a passion for cannabis culture. This universe will include virtual spaces such as the Strip Club, Nuclear-Proof Bunker, and Toilet, where members can explore and discover new opportunities.
              <br /> Fuck Markets! Smoke some za za!
            </div>

            <div className="banner-text" style={{marginTop:"2rem "}}>
              <h2>About the Art</h2>
              The artwork is straightforward, featuring images of butts smoking joints. This is a dream come true for cannabis enthusiasts. 80 different elements, including the Butt, Roach, Rolling Paper, Ingredients, Smoke, and Background, are featured in the artwork.
            </div>

            <div className="banner-text" style={{marginTop:"2rem "}}>
              <h2>Community Benefits</h2>
              Holders of Booty Puffs NFTs gain exclusive access to our private Discord, special events, merchandise drops, and voting rights for future project decisions. Join the most chill community in Web3!
            </div>

            <div className="banner-text" style={{marginTop:"2rem "}}>
              <h2>Tokenomics</h2>
              Our native token $BUTT will power the entire StonerVerse ecosystem. Earn tokens through community participation, staking your NFTs, and completing stoner challenges. The more you participate, the more you earn!
            </div>

            {/* The first stoner-only community in the NFT space. Building a stonerverse, and an ecosystem for the stoned-minds. The stonerverse will consist of rooms like the toilet where stoners can come and explore the possibilities. Building a dope Lifestyle with our native token $BUTT. */}

        {/* </div> */}
    </div>
        
    <div className='util-container'>
          <div className="util-cover">
              The High Minds behind Booty Puffs 
          </div>

          {/* <div className="poster-container poster-info"> */}
              <img className={`comic-img poster-img ${isPortrait ? "comic-img-portrait":""}`} 
                style={{width:"60vw",transform:"rotate(-2deg)"}} 
                src="/images/banner-photo.png" 
                alt="comic"/>
            {/* </div> */}
        <div className="banner-text">
        Founded by <a href="https://twitter.com/snoopthatshit" target="_blank" rel="noreferrer">
           Snoopthatshit</a>
        </div>

        <div className="banner-text" style={{marginTop:"2rem "}}>
          <h2>Meet the Team</h2>
          Our team consists of passionate cannabis enthusiasts, blockchain developers, and creative artists who share a vision of building the ultimate stoner community in Web3. We're here to make the NFT space more fun and accessible for everyone.
        </div>

        <div className="banner-text" style={{marginTop:"2rem "}}>
          <h2>Our Mission</h2>
          To create a safe, inclusive, and entertaining space for cannabis culture within the blockchain ecosystem. We believe in the power of community and the potential of Web3 to bring people together around shared interests and values.
        </div>
    </div>

    <div className="util-container">
      <div className="util-cover">
        Roadmap
      </div>
      <img className={`comic-img poster-img ${isPortrait ? "comic-img-portrait":""}`} 
                style={{width:"40vw", transform:"rotate(2deg)", border:"3px solid #333"}} 
                src="/images/banner-gemini.jpg" 
                alt="comic"/>
      
      <div className="banner-text" style={{marginTop:"2rem "}}>
        <h2>Phase 1: Launch & Community Building</h2>
        • NFT Collection Launch<br/>
        • Discord Community Setup<br/>
        • Social Media Expansion<br/>
        • Community Events & Giveaways
      </div>

      <div className="banner-text" style={{marginTop:"2rem "}}>
        <h2>Phase 2: StonerVerse Development</h2>
        • Virtual Spaces Launch (Strip Club, Bunker, Toilet)<br/>
        • $BUTT Token Launch<br/>
        • Staking Rewards Program<br/>
        • Merchandise Store
      </div>

      <div className="banner-text" style={{marginTop:"2rem "}}>
        <h2>Phase 3: Ecosystem Expansion</h2>
        • Gaming Integration<br/>
        • Metaverse Partnerships<br/>
        • Real-world Events<br/>
        • Community Governance DAO
      </div>
    </div>
  </>
  )
}

export default Banner
