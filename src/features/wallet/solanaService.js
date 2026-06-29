import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js';

class SolanaService {
  constructor() {
    this.connection = null;
    this.wallet = null;
    this.network = 'devnet'; // Change to 'mainnet-beta' for production
  }

  // Initialize connection to Solana network
  async initializeConnection() {
    try {
      this.connection = new Connection(
        this.network === 'devnet' 
          ? 'https://api.devnet.solana.com' 
          : 'https://api.mainnet-beta.solana.com',
        'confirmed'
      );
      return true;
    } catch (error) {
      console.error('Failed to initialize Solana connection:', error);
      return false;
    }
  }

  // Connect to Solana wallet (Phantom, Solflare, etc.)
  async connectWallet() {
    try {
      if (!this.connection) {
        await this.initializeConnection();
      }

      if (!('solana' in window)) {
        throw new Error('Solana wallet not found. Please install Phantom or another Solana wallet.');
      }

      if (!window.solana.isConnected) {
        const response = await window.solana.connect();
        this.wallet = response;
        
        // Store wallet info in localStorage
        localStorage.setItem('solanaWallet', JSON.stringify({
          publicKey: this.wallet.publicKey.toString(),
          connected: true
        }));
        
        return {
          publicKey: this.wallet.publicKey.toString(),
          connected: true
        };
      } else {
        this.wallet = window.solana;
        return {
          publicKey: this.wallet.publicKey.toString(),
          connected: true
        };
      }
    } catch (error) {
      console.error('Failed to connect Solana wallet:', error);
      throw error;
    }
  }

  // Disconnect wallet
  async disconnectWallet() {
    try {
      if (this.wallet && this.wallet.disconnect) {
        await this.wallet.disconnect();
      }
      this.wallet = null;
      localStorage.removeItem('solanaWallet');
      return true;
    } catch (error) {
      console.error('Failed to disconnect wallet:', error);
      return false;
    }
  }

  // Get wallet balance
  async getBalance(publicKey) {
    try {
      if (!this.connection) {
        await this.initializeConnection();
      }
      
      const pubKey = new PublicKey(publicKey);
      const balance = await this.connection.getBalance(pubKey);
      return balance / LAMPORTS_PER_SOL; // Convert lamports to SOL
    } catch (error) {
      console.error('Failed to get balance:', error);
      throw error;
    }
  }

  // Send SOL transaction
  async sendTransaction(toPublicKey, amount) {
    try {
      if (!this.wallet || !this.connection) {
        throw new Error('Wallet not connected');
      }

      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: this.wallet.publicKey,
          toPubkey: new PublicKey(toPublicKey),
          lamports: amount * LAMPORTS_PER_SOL
        })
      );

      const signature = await this.wallet.signAndSendTransaction(transaction);
      await this.connection.confirmTransaction(signature.signature);
      
      return signature.signature;
    } catch (error) {
      console.error('Failed to send transaction:', error);
      throw error;
    }
  }

  // Sign a transaction prepared by the museum mint service. Pricing, metadata,
  // collection verification, and the recipient must be enforced by that service.
  async signAndSendSerializedTransaction(serializedTransaction) {
    try {
      if (!this.wallet || !this.connection) {
        throw new Error('Wallet not connected');
      }

      const transactionBytes = Uint8Array.from(
        atob(serializedTransaction),
        character => character.charCodeAt(0)
      );
      const transaction = Transaction.from(transactionBytes);
      const response = await this.wallet.signAndSendTransaction(transaction);
      const signature = response.signature || response;

      await this.connection.confirmTransaction(signature, 'confirmed');
      return signature;
    } catch (error) {
      console.error('Failed to complete museum mint:', error);
      throw error;
    }
  }

  // Check if wallet is connected
  isWalletConnected() {
    return this.wallet && this.wallet.isConnected;
  }

  // Get current wallet public key
  getCurrentWallet() {
    return this.wallet ? this.wallet.publicKey.toString() : null;
  }

  // Get network info
  getNetwork() {
    return this.network;
  }

  // Change network
  async changeNetwork(network) {
    this.network = network;
    await this.initializeConnection();
  }
}

const solanaService = new SolanaService();
export default solanaService;
