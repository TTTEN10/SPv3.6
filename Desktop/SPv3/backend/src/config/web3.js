const { Web3 } = require('web3');
const { ethers } = require('ethers');

let web3;
let provider;
let signer;

const initializeWeb3 = async () => {
  try {
    // Initialize Web3 with provider
    const networkUrl = process.env.ETHEREUM_NETWORK_URL || 'http://localhost:8545';
    provider = new ethers.JsonRpcProvider(networkUrl);
    
    // Create Web3 instance
    web3 = new Web3(provider);
    
    // Set up signer for transactions
    const privateKey = process.env.PRIVATE_KEY;
    if (privateKey) {
      signer = new ethers.Wallet(privateKey, provider);
      console.log('Wallet connected:', signer.address);
    }

    // Test connection
    const blockNumber = await web3.eth.getBlockNumber();
    console.log(`Connected to Ethereum network. Current block: ${blockNumber}`);

    return { web3, provider, signer };
  } catch (error) {
    console.error('Failed to initialize Web3:', error);
    throw error;
  }
};

const getWeb3 = () => web3;
const getProvider = () => provider;
const getSigner = () => signer;

// Contract interaction helpers
const getContract = (contractAddress, contractABI) => {
  if (!web3) {
    throw new Error('Web3 not initialized');
  }
  return new web3.eth.Contract(contractABI, contractAddress);
};

const getEthersContract = (contractAddress, contractABI) => {
  if (!provider) {
    throw new Error('Provider not initialized');
  }
  return new ethers.Contract(contractAddress, contractABI, signer || provider);
};

// Transaction helpers
const sendTransaction = async (to, value, data = '0x') => {
  if (!signer) {
    throw new Error('Signer not available');
  }
  
  const tx = {
    to,
    value: ethers.parseEther(value.toString()),
    data
  };
  
  return await signer.sendTransaction(tx);
};

// Gas estimation
const estimateGas = async (to, value, data = '0x') => {
  if (!provider) {
    throw new Error('Provider not initialized');
  }
  
  return await provider.estimateGas({
    to,
    value: ethers.parseEther(value.toString()),
    data
  });
};

module.exports = {
  initializeWeb3,
  getWeb3,
  getProvider,
  getSigner,
  getContract,
  getEthersContract,
  sendTransaction,
  estimateGas
};
