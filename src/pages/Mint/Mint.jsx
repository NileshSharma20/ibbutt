import React, { useState, useEffect } from 'react'
import { motion } from "framer-motion"
import { BrowserView, MobileView } from 'react-device-detect'
import solanaService from '../../features/wallet/solanaService'
import './Mint.css'

function Mint() {
  const [solanaWallet, setSolanaWallet] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const [mintStatus, setMintStatus] = useState('')

  // Check for existing wallet connections on page load
  useEffect(() => {
    const checkExistingWallets = () => {
      // Check for existing Solana wallet
      const storedSolanaWallet = localStorage.getItem('solanaWallet')
      if (storedSolanaWallet) {
        try {
          const walletData = JSON.parse(storedSolanaWallet)
          if (walletData.connected && walletData.publicKey) {
            setSolanaWallet(walletData.publicKey)
            setIsConnected(true)
          }
        } catch (error) {
          console.error('Error parsing stored Solana wallet:', error)
        }
      }
    }

    checkExistingWallets()
  }, [])

  // Update isConnected state when wallets change
  useEffect(() => {
    setIsConnected(!!solanaWallet)
  }, [solanaWallet])



  // Solana wallet connection
  const connectSolanaWallet = async () => {
    try {
      setMintStatus('Connecting to Solana wallet...')
      const response = await solanaService.connectWallet()
      setSolanaWallet(response.publicKey)
      setMintStatus('Solana wallet connected!')
    } catch (error) {
      console.error('Error connecting to Solana wallet:', error)
      setMintStatus(error.message || 'Failed to connect Solana wallet')
    }
  }

  // Disconnect Solana wallet
  const disconnectSolanaWallet = async () => {
    try {
      await solanaService.disconnectWallet()
      setSolanaWallet(null)
      setMintStatus('Solana wallet disconnected')
    } catch (error) {
      console.error('Error disconnecting Solana wallet:', error)
      setMintStatus('Failed to disconnect wallet')
    }
  }

  // Mint function
  const handleMint = async () => {
    if (!solanaWallet) {
      setMintStatus('Please connect a Solana wallet first')
      return
    }
    
    try {
      setMintStatus('Minting in progress...')
      // Add your minting logic here
      // This is where you would call your smart contract
      setMintStatus('Solana minting in progress...')
      
      setTimeout(() => {
        setMintStatus('Mint successful!')
      }, 2000)
    } catch (error) {
      console.error('Minting error:', error)
      setMintStatus('Mint failed. Please try again.')
    }
  }

  return (
    <>
      <BrowserView>
        <div
          className='mint-container'
          style={{"--mint-background": 'url("/images/mint-background.jpg")'}}
        >
          <div className='mint-text-box'>
            <h1>Mint Your NFT</h1>
            <p>Connect your wallet and mint your unique piece</p>
          </div>

          <div className="mint-content">
            <div className="wallet-info">
              <h3>Wallet Status</h3>
              <div className="wallet-address">
                {solanaWallet ? `Solana: ${solanaWallet.slice(0, 6)}...${solanaWallet.slice(-4)}` : 'No Solana wallet connected'}
              </div>
            </div>

            <div className="mint-actions">
              {!solanaWallet ? (
                <motion.button 
                  className="mint-btn solana-btn"
                  onClick={connectSolanaWallet}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Connect Solana
                </motion.button>
              ) : (
                <motion.button 
                  className="mint-btn disconnect-btn"
                  onClick={disconnectSolanaWallet}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Disconnect Solana
                </motion.button>
              )}
              
              <motion.button 
                className="mint-btn mint-action-btn"
                onClick={handleMint}
                disabled={!isConnected}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Mint NFT
              </motion.button>
            </div>

            {mintStatus && (
              <div className="mint-status">
                <p>{mintStatus}</p>
              </div>
            )}
          </div>
        </div>
      </BrowserView>

      <MobileView>
        <div
          className='mint-container mint-mobile'
          style={{"--mint-background": 'url("/images/mint-background.jpg")'}}
        >
          <div className='mint-text-box text-mobile'>
            <h1>Mint Your NFT</h1>
            <p>Connect your wallet and mint your unique piece</p>
          </div>

          <div className="mint-content">
            <div className="wallet-info">
              <h3>Wallet Status</h3>
              <div className="wallet-address">
                {solanaWallet ? `SOL: ${solanaWallet.slice(0, 6)}...${solanaWallet.slice(-4)}` : 'No SOL wallet'}
              </div>
            </div>

            <div className="mint-actions mobile-actions">
              {!solanaWallet ? (
                <motion.button 
                  className="mint-btn solana-btn"
                  onClick={connectSolanaWallet}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Connect SOL
                </motion.button>
              ) : (
                <motion.button 
                  className="mint-btn disconnect-btn"
                  onClick={disconnectSolanaWallet}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Disconnect SOL
                </motion.button>
              )}
              
              <motion.button 
                className="mint-btn mint-action-btn"
                onClick={handleMint}
                disabled={!isConnected}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Mint NFT
              </motion.button>
            </div>

            {mintStatus && (
              <div className="mint-status">
                <p>{mintStatus}</p>
              </div>
            )}
          </div>
        </div>
      </MobileView>
    </>
  )
}

export default Mint
