import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FaArrowLeft,
  FaCopy,
  FaDownload,
  FaFacebookF,
  FaShoppingCart,
  FaTelegramPlane,
  FaTimes,
  FaTrash,
  FaTwitter,
  FaWallet,
  FaWhatsapp
} from 'react-icons/fa'
import solanaService from '../../features/wallet/solanaService'
import { getMintMessage, museumTiers } from '../../data/museumTiers'
import './Mint.css'

const shorten = (value = '', leading = 6, trailing = 4) => {
  if (!value || value.length <= leading + trailing) return value
  return `${value.slice(0, leading)}…${value.slice(-trailing)}`
}

function Mint() {
  const navigate = useNavigate()
  const [walletAddress, setWalletAddress] = useState('')
  const [cartTierId, setCartTierId] = useState(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [mintStatus, setMintStatus] = useState('')
  const [isMinting, setIsMinting] = useState(false)
  const [mintResult, setMintResult] = useState(null)
  const [copied, setCopied] = useState(false)

  const mintApiUrl = process.env.REACT_APP_MUSEUM_MINT_API
  const selectedTier = useMemo(
    () => museumTiers.find(tier => tier.id === cartTierId) || museumTiers[0],
    [cartTierId]
  )

  useEffect(() => {
    document.body.style.overflow = isCartOpen || isCheckoutOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isCartOpen, isCheckoutOpen])

  const addToCart = (tierId) => {
    setCartTierId(tierId)
    setMintResult(null)
    setMintStatus('')
    setIsCartOpen(true)
  }

  const removeFromCart = () => {
    setCartTierId(null)
    setMintStatus('')
  }

  const openCheckout = () => {
    if (!cartTierId) return
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  const connectWallet = async () => {
    try {
      setMintStatus('Summoning your wallet from the blockchain gift shop…')
      const response = await solanaService.connectWallet()
      setWalletAddress(response.publicKey)
      setMintStatus('Wallet connected. Your accountant has been notified spiritually.')
    } catch (error) {
      setMintStatus(error.message || 'The wallet escaped. Honestly, good instincts.')
    }
  }

  const disconnectWallet = async () => {
    await solanaService.disconnectWallet()
    setWalletAddress('')
    setMintResult(null)
    setMintStatus('Wallet disconnected before it could make another memory.')
  }

  const handleMint = async () => {
    if (!cartTierId) {
      setMintStatus('Add one questionable artifact to your cart first.')
      return
    }

    if (!walletAddress) {
      setMintStatus('Connect a wallet first. History refuses to invoice a ghost.')
      return
    }

    if (!mintApiUrl) {
      setMintStatus(
        'The exhibit is ready, but the mint contract is not connected yet. Unlike our 2021 roadmap, we admit this upfront.'
      )
      return
    }

    setIsMinting(true)
    setMintResult(null)
    setMintStatus('The curators are authenticating your questionable judgment…')

    try {
      const response = await fetch(mintApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          walletAddress,
          tierId: selectedTier.id
        })
      })

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}))
        throw new Error(errorBody.message || 'The mint service rejected the vibes.')
      }

      const mintPayload = await response.json()
      if (!mintPayload.transaction) {
        throw new Error('The mint service forgot the transaction. Very faithful to the original era.')
      }

      if (mintPayload.network) {
        await solanaService.changeNetwork(mintPayload.network)
      }

      const signature = await solanaService.signAndSendSerializedTransaction(
        mintPayload.transaction
      )
      const message = getMintMessage(selectedTier)

      setMintResult({
        tier: selectedTier,
        signature,
        mintAddress: mintPayload.mintAddress || '',
        certificateId: mintPayload.certificateId || `BUTT-${Date.now().toString(36).toUpperCase()}`,
        message
      })
      setMintStatus('Mint confirmed. History has accepted your donation and your dignity.')
      setIsCheckoutOpen(false)
      setIsCartOpen(false)
    } catch (error) {
      setMintStatus(error.message || 'Mint failed. Your finances live to fight another day.')
    } finally {
      setIsMinting(false)
    }
  }

  const shareUrl = typeof window === 'undefined'
    ? ''
    : `${window.location.origin}${window.location.pathname}`

  const shareText = mintResult
    ? `I minted ${mintResult.tier.title} at The NFT Project That Got Too High. ${mintResult.message.bonus} #420Butts #NFTMuseum`
    : ''

  const openShareWindow = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer,width=720,height=620')
  }

  const shareOnTwitter = () => {
    openShareWindow(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
    )
  }

  const shareOnFacebook = () => {
    openShareWindow(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`)
  }

  const shareOnWhatsApp = () => {
    openShareWindow(`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`)
  }

  const shareOnTelegram = () => {
    openShareWindow(
      `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`
    )
  }

  const copyShareText = async () => {
    await navigator.clipboard.writeText(`${shareText} ${shareUrl}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const downloadCertificate = () => {
    if (!mintResult) return

    const canvas = document.createElement('canvas')
    canvas.width = 1200
    canvas.height = 630
    const context = canvas.getContext('2d')
    const gradient = context.createLinearGradient(0, 0, 1200, 630)
    gradient.addColorStop(0, '#141019')
    gradient.addColorStop(0.58, '#31104e')
    gradient.addColorStop(1, mintResult.tier.accent)
    context.fillStyle = gradient
    context.fillRect(0, 0, 1200, 630)

    context.strokeStyle = '#fff8df'
    context.lineWidth = 10
    context.strokeRect(28, 28, 1144, 574)

    context.fillStyle = mintResult.tier.accent
    context.font = 'bold 24px Arial'
    context.fillText('THE NFT PROJECT THAT GOT TOO HIGH', 70, 90)

    context.fillStyle = '#fff8df'
    context.font = 'bold 58px Arial'
    context.fillText('CERTIFICATE OF', 70, 175)
    context.fillText('QUESTIONABLE PATRONAGE', 70, 240)

    context.fillStyle = mintResult.tier.accent
    context.font = 'bold 40px Arial'
    context.fillText(mintResult.tier.title.toUpperCase(), 70, 320)

    context.fillStyle = '#fff8df'
    context.font = '28px Arial'
    context.fillText(`${mintResult.tier.priceLabel} · ${mintResult.tier.badge}`, 70, 365)

    context.font = '24px Arial'
    context.fillText(mintResult.message.bonus, 70, 430)
    context.fillText(`Patron: ${shorten(walletAddress, 10, 8)}`, 70, 500)
    context.fillText(`Certificate: ${mintResult.certificateId}`, 70, 540)

    context.fillStyle = 'rgba(255,255,255,0.13)'
    context.font = 'bold 210px Arial'
    context.fillText('420', 790, 430)

    const downloadLink = document.createElement('a')
    downloadLink.download = `${mintResult.certificateId}-museum-certificate.png`
    downloadLink.href = canvas.toDataURL('image/png')
    downloadLink.click()
  }

  return (
    <main className="museum-mint-page">
      <div className="museum-mint-noise"></div>

      <nav className="museum-shop-bar" aria-label="Gift shop controls">
        <button type="button" className="museum-back-button" onClick={() => navigate('/welcome')}>
          <FaArrowLeft /> <span>Back to museum</span>
        </button>
        <div className="museum-shop-brand">
          <span>THE QUESTIONABLE</span>
          <strong>Gift Shop</strong>
        </div>
        <button type="button" className="museum-cart-button" onClick={() => setIsCartOpen(true)}>
          <FaShoppingCart />
          <span>Cart</span>
          <strong>{cartTierId ? 1 : 0}</strong>
        </button>
      </nav>

      <header className="museum-mint-header">
        <span>THE MUSEUM GIFT SHOP</span>
        <h1>Mint a Piece<br/>of Bad History</h1>
        <p>
          Select how aggressively you would like to support a project that promises
          absolutely nothing except permanent evidence of your excellent taste and alarming judgment.
        </p>
      </header>

      <section className="museum-tier-grid" aria-label="Museum patron tiers">
        {museumTiers.map((tier, index) => {
          const isSelected = cartTierId === tier.id
          return (
            <motion.button
              type="button"
              className={`museum-tier-card ${isSelected ? 'museum-tier-card-selected' : ''}`}
              style={{ '--tier-accent': tier.accent }}
              key={tier.id}
              onClick={() => addToCart(tier.id)}
              whileHover={{ y: -5, rotate: index % 2 === 0 ? -0.5 : 0.5 }}
              whileTap={{ scale: 0.98 }}
              aria-pressed={isSelected}
            >
              <span className="museum-tier-index">{String(index + 1).padStart(2, '0')}</span>
              <strong className="museum-tier-price">{tier.priceLabel}</strong>
              <h2>{tier.title}</h2>
              <span className="museum-tier-badge">{tier.badge}</span>
              <p>{tier.description}</p>
              <blockquote>“{tier.roast}”</blockquote>
              <span className="museum-product-action">
                {isSelected ? '✓ In cart' : 'Add to cart'}
              </span>
            </motion.button>
          )
        })}
      </section>

      {isCartOpen && (
        <div className="museum-commerce-overlay" role="presentation">
          <motion.section
            className="museum-cart-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="museum-cart-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <button
              type="button"
              className="museum-modal-close"
              aria-label="Close cart"
              onClick={() => setIsCartOpen(false)}
            >
              <FaTimes />
            </button>
            <span className="museum-commerce-eyebrow">YOUR CULTURAL BAGGAGE</span>
            <h2 id="museum-cart-title">Cart ({cartTierId ? 1 : 0})</h2>

            {cartTierId ? (
              <>
                <article className="museum-cart-line" style={{ '--tier-accent': selectedTier.accent }}>
                  <span className="museum-cart-art">#{String(museumTiers.findIndex(tier => tier.id === selectedTier.id) + 1).padStart(2, '0')}</span>
                  <div>
                    <small>{selectedTier.badge}</small>
                    <h3>{selectedTier.title}</h3>
                    <p>{selectedTier.description}</p>
                  </div>
                  <strong>{selectedTier.priceLabel}</strong>
                </article>
                <div className="museum-cart-actions">
                  <button type="button" className="museum-remove-cart" onClick={removeFromCart}>
                    <FaTrash /> Remove
                  </button>
                  <button type="button" className="museum-checkout-button" onClick={openCheckout}>
                    Checkout this bad decision
                  </button>
                </div>
              </>
            ) : (
              <div className="museum-empty-cart">
                <FaShoppingCart />
                <p>Your cart is empty. Your financial judgment remains technically intact.</p>
                <button type="button" onClick={() => setIsCartOpen(false)}>Browse artifacts</button>
              </div>
            )}
          </motion.section>
        </div>
      )}

      {isCheckoutOpen && cartTierId && (
        <div className="museum-commerce-overlay" role="presentation">
          <motion.section
            className="museum-checkout-panel museum-checkout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="museum-checkout-title"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <button
              type="button"
              className="museum-modal-close museum-checkout-close"
              aria-label="Close checkout"
              onClick={() => setIsCheckoutOpen(false)}
            >
              <FaTimes />
            </button>
            <div className="museum-selected-tier" style={{ '--tier-accent': selectedTier.accent }}>
              <span>ORDER SUMMARY · ONE PERMANENT DECISION</span>
              <h2 id="museum-checkout-title">{selectedTier.title}</h2>
              <strong>{selectedTier.priceLabel}</strong>
              <p>{selectedTier.praise}</p>
            </div>

            <div className="museum-wallet-panel">
              <div className="museum-wallet-heading">
                <FaWallet />
                <div>
                  <span>MUSEUM PATRON WALLET</span>
                  <strong>{walletAddress ? shorten(walletAddress) : 'Not connected'}</strong>
                </div>
              </div>

              {!walletAddress ? (
                <button type="button" className="museum-connect-button" onClick={connectWallet}>
                  Connect wallet, accept consequences
                </button>
              ) : (
                <button type="button" className="museum-disconnect-button" onClick={disconnectWallet}>
                  Disconnect and reconsider everything
                </button>
              )}

              <button
                type="button"
                className="museum-final-mint-button"
                style={{ '--tier-accent': selectedTier.accent }}
                onClick={handleMint}
                disabled={!walletAddress || isMinting}
              >
                {isMinting ? 'Preserving your mistake…' : `Pay & mint ${selectedTier.priceLabel}`}
              </button>

              {!mintApiUrl && (
                <p className="museum-integration-notice">
                  <strong>CURATOR NOTICE:</strong> The exhibition is complete, but no live mint
                  contract/API is configured. Add <code>REACT_APP_MUSEUM_MINT_API</code> to open
                  the gift shop. We refuse to fake another roadmap milestone.
                </p>
              )}

              {mintStatus && <p className="museum-mint-status" role="status">{mintStatus}</p>}
            </div>
          </motion.section>
        </div>
      )}

      {mintResult && (
        <motion.section
          className="museum-mint-success"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="museum-success-stamp">MINTED. NICE.</span>
          <p className="museum-success-eyebrow">{mintResult.tier.badge}</p>
          <h2>{mintResult.message.headline}</h2>
          <p className="museum-success-roast">{mintResult.message.roast}</p>
          <blockquote>“{mintResult.message.bonus}”</blockquote>

          <div className="museum-receipt">
            <span>Certificate <strong>{mintResult.certificateId}</strong></span>
            <span>Transaction <strong>{shorten(mintResult.signature, 10, 8)}</strong></span>
            {mintResult.mintAddress && (
              <span>Artifact <strong>{shorten(mintResult.mintAddress, 10, 8)}</strong></span>
            )}
          </div>

          <h3>Inform the public before clarity returns</h3>
          <div className="museum-share-grid">
            <button type="button" onClick={shareOnTwitter}><FaTwitter /> X / Twitter</button>
            <button type="button" onClick={shareOnFacebook}><FaFacebookF /> Facebook</button>
            <button type="button" onClick={shareOnWhatsApp}><FaWhatsapp /> WhatsApp</button>
            <button type="button" onClick={shareOnTelegram}><FaTelegramPlane /> Telegram</button>
            <button type="button" onClick={copyShareText}><FaCopy /> {copied ? 'Copied!' : 'Copy confession'}</button>
            <button type="button" onClick={downloadCertificate}><FaDownload /> Certificate</button>
          </div>
        </motion.section>
      )}

      <footer className="museum-mint-footer">
        <p>
          No staking. No passive yield. No metaverse land beside a virtual toilet.
          Just a piece of internet history and a transaction your descendants can question.
        </p>
      </footer>
    </main>
  )
}

export default Mint
