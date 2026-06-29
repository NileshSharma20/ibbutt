import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from "framer-motion"
import './Utilities.css'
import './Make.css'
import UtilCard from '../../components/UtilCard'

function Utilities() {
  const navigate = useNavigate()
  const archivedPromises = [
    {
      title: 'The StonerVerse',
      content: [
        'A virtual haven for 5,420 like-minded people. We had the number before we had the product.',
        'Current location: somewhere beyond the loading screen.'
      ]
    },
    {
      title: 'Lifestyle Empire',
      content: [
        'Apparel, jewelry, global brands—the standard roadmap starter pack.',
        'We planned the lifestyle before confirming anyone wanted the life.'
      ]
    },
    {
      title: 'Retail Revolution',
      content: [
        'Purchases accepted in fiat, crypto, and $BUTT—a token that existed mainly in sentences.',
        'Profits were going to be redistributed shortly after profits were discovered.'
      ]
    },
    {
      title: 'Charity Math',
      content: [
        'Ten percent of mint proceeds would save trees. We generously calculated donations before revenue.',
        'The trees remain cautiously optimistic.'
      ]
    },
    {
      title: 'Web3 Incubator',
      content: [
        'The first interview required candidates to get high, still our most rigorous due-diligence process.',
        'We planned to advise other projects. The confidence was the product.'
      ]
    },
    {
      title: 'The $BUTT Economy',
      content: [
        'Stake it. Smoke it. Spend it. First, minor detail, invent it.',
        'The token never launched, making it our best-performing financial product.'
      ]
    }
  ]
  
  return (
    <div className='util-container museum-utilities'>
      <div className="museum-section-heading">
        <span>EXHIBIT 404: UTILITY NOT FOUND</span>
        <h2>Things We Were Absolutely Going to Build</h2>
        <p>Every card below was once written with a completely straight face.</p>
      </div>

      <div className="util-grid museum-utility-grid">
        {archivedPromises.map(({ title, content }) => (
          <UtilCard key={title} title={title} content={content} />
        ))}
      </div>

      <div className="museum-gift-shop">
        <span>THE GIFT SHOP</span>
        <h2>Mint a Piece of History.<br/>Regret Is Included.</h2>
        <p>
          Eight patron tiers. Zero fake utility. Every mint preserves a digital artifact
          and confirms that your sense of humor remains more powerful than your risk management.
        </p>
        <motion.button
          className='museum-primary-btn'
          onClick={() => navigate('/mint')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Enter the questionable gift shop
        </motion.button>
      </div>
    </div>
  )
}

export default Utilities
