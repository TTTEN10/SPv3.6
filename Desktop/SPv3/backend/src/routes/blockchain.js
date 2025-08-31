const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { 
    getWeb3, 
    getProvider, 
    getSigner, 
    getContract, 
    getEthersContract,
    sendTransaction,
    estimateGas 
} = require('../config/web3');
const { setCache, getCache } = require('../config/redis');

// Middleware to check if Web3 is initialized
const checkWeb3 = (req, res, next) => {
    try {
        const web3 = getWeb3();
        if (!web3) {
            return res.status(503).json({ error: 'Web3 not initialized' });
        }
        next();
    } catch (error) {
        res.status(503).json({ error: 'Web3 service unavailable' });
    }
};

// Get blockchain status
router.get('/status', checkWeb3, async (req, res) => {
    try {
        const web3 = getWeb3();
        const provider = getProvider();
        
        const blockNumber = await web3.eth.getBlockNumber();
        const networkId = await web3.eth.net.getId();
        const gasPrice = await web3.eth.getGasPrice();
        
        res.json({
            status: 'connected',
            blockNumber: blockNumber.toString(),
            networkId,
            gasPrice: web3.utils.fromWei(gasPrice, 'gwei') + ' gwei',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get blockchain status', details: error.message });
    }
});

// Get user's wallet balance
router.get('/balance/:address', checkWeb3, async (req, res) => {
    try {
        const { address } = req.params;
        const web3 = getWeb3();
        
        // Validate address
        if (!web3.utils.isAddress(address)) {
            return res.status(400).json({ error: 'Invalid Ethereum address' });
        }
        
        const balance = await web3.eth.getBalance(address);
        const balanceInEth = web3.utils.fromWei(balance, 'ether');
        
        res.json({
            address,
            balance: balance.toString(),
            balanceInEth: parseFloat(balanceInEth),
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get balance', details: error.message });
    }
});

// Estimate gas for a transaction
router.post('/estimate-gas', checkWeb3, [
    body('to').isEthereumAddress().withMessage('Invalid recipient address'),
    body('value').isNumeric().withMessage('Invalid value'),
    body('data').optional().isString().withMessage('Invalid data')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { to, value, data = '0x' } = req.body;
        const estimatedGas = await estimateGas(to, value, data);
        
        res.json({
            estimatedGas: estimatedGas.toString(),
            estimatedGasHex: '0x' + estimatedGas.toString(16),
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to estimate gas', details: error.message });
    }
});

// Get contract instance
router.post('/contract', checkWeb3, [
    body('address').isEthereumAddress().withMessage('Invalid contract address'),
    body('abi').isArray().withMessage('Invalid ABI')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { address, abi } = req.body;
        const contract = getContract(address, abi);
        
        res.json({
            contractAddress: address,
            methods: Object.keys(contract.methods),
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get contract instance', details: error.message });
    }
});

// Call contract method (read-only)
router.post('/contract/call', checkWeb3, [
    body('address').isEthereumAddress().withMessage('Invalid contract address'),
    body('abi').isArray().withMessage('Invalid ABI'),
    body('method').isString().withMessage('Invalid method name'),
    body('params').optional().isArray().withMessage('Invalid parameters')
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { address, abi, method, params = [] } = req.body;
        const contract = getContract(address, abi);
        
        if (!contract.methods[method]) {
            return res.status(400).json({ error: 'Method not found in contract' });
        }

        const result = await contract.methods[method](...params).call();
        
        res.json({
            contractAddress: address,
            method,
            result,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to call contract method', details: error.message });
    }
});

// Get transaction details
router.get('/transaction/:txHash', checkWeb3, async (req, res) => {
    try {
        const { txHash } = req.params;
        const web3 = getWeb3();
        
        // Check cache first
        const cacheKey = `tx:${txHash}`;
        const cached = await getCache(cacheKey);
        if (cached) {
            return res.json(cached);
        }
        
        const transaction = await web3.eth.getTransaction(txHash);
        const receipt = await web3.eth.getTransactionReceipt(txHash);
        
        const result = {
            hash: txHash,
            transaction,
            receipt,
            timestamp: new Date().toISOString()
        };
        
        // Cache for 5 minutes
        await setCache(cacheKey, result, 300);
        
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get transaction details', details: error.message });
    }
});

// Get recent blocks
router.get('/blocks/recent', checkWeb3, async (req, res) => {
    try {
        const web3 = getWeb3();
        const limit = Math.min(parseInt(req.query.limit) || 10, 20); // Max 20 blocks
        
        const currentBlock = await web3.eth.getBlockNumber();
        const blocks = [];
        
        for (let i = 0; i < limit; i++) {
            const blockNumber = currentBlock - i;
            if (blockNumber >= 0) {
                const block = await web3.eth.getBlock(blockNumber, false); // Don't get full transaction objects
                blocks.push({
                    number: block.number,
                    hash: block.hash,
                    timestamp: new Date(block.timestamp * 1000).toISOString(),
                    transactions: block.transactions.length
                });
            }
        }
        
        res.json({
            blocks,
            total: blocks.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get recent blocks', details: error.message });
    }
});

// Get gas price history (cached)
router.get('/gas-price', checkWeb3, async (req, res) => {
    try {
        const cacheKey = 'gas-price';
        const cached = await getCache(cacheKey);
        
        if (cached) {
            return res.json(cached);
        }
        
        const web3 = getWeb3();
        const gasPrice = await web3.eth.getGasPrice();
        const gasPriceGwei = web3.utils.fromWei(gasPrice, 'gwei');
        
        const result = {
            gasPrice: gasPrice.toString(),
            gasPriceGwei: parseFloat(gasPriceGwei),
            timestamp: new Date().toISOString()
        };
        
        // Cache for 1 minute
        await setCache(cacheKey, result, 60);
        
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: 'Failed to get gas price', details: error.message });
    }
});

module.exports = router;
