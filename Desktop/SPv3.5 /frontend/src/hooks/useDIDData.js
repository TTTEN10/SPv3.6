import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';

/**
 * Custom hook for managing DID data and API interactions
 */
export const useDIDData = (userAddress, authToken, apiEndpoint = 'http://localhost:3001') => {
  const [didData, setDidData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDIDData = useCallback(async () => {
    if (!userAddress) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${apiEndpoint}/api/did/owner/${userAddress}`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch DID data: ${response.statusText}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setDidData(result.data);
      } else {
        throw new Error(result.message || 'Failed to fetch DID data');
      }
    } catch (err) {
      console.error('Error fetching DID data:', err);
      setError(err.message);
      toast.error('Failed to load DID profile');
    } finally {
      setLoading(false);
    }
  }, [userAddress, authToken, apiEndpoint]);

  const resolveDID = useCallback(async (didHash) => {
    try {
      const response = await fetch(`${apiEndpoint}/api/did/resolve/${didHash}`, {
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to resolve DID: ${response.statusText}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        return result.data;
      } else {
        throw new Error(result.message || 'Failed to resolve DID');
      }
    } catch (err) {
      console.error('Error resolving DID:', err);
      toast.error('Failed to resolve DID');
      throw err;
    }
  }, [authToken, apiEndpoint]);

  const updateDID = useCallback(async (didHash, document) => {
    try {
      const response = await fetch(`${apiEndpoint}/api/did/update/${didHash}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ document })
      });
      
      if (!response.ok) {
        throw new Error(`Failed to update DID: ${response.statusText}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        toast.success('DID updated successfully');
        // Refresh the data
        await fetchDIDData();
        return result.data;
      } else {
        throw new Error(result.message || 'Failed to update DID');
      }
    } catch (err) {
      console.error('Error updating DID:', err);
      toast.error('Failed to update DID');
      throw err;
    }
  }, [authToken, apiEndpoint, fetchDIDData]);

  const revokeDID = useCallback(async (didHash) => {
    try {
      const response = await fetch(`${apiEndpoint}/api/did/revoke/${didHash}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to revoke DID: ${response.statusText}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        toast.success('DID revoked successfully');
        // Refresh the data
        await fetchDIDData();
        return result.data;
      } else {
        throw new Error(result.message || 'Failed to revoke DID');
      }
    } catch (err) {
      console.error('Error revoking DID:', err);
      toast.error('Failed to revoke DID');
      throw err;
    }
  }, [authToken, apiEndpoint, fetchDIDData]);

  const mintDID = useCallback(async (did, document) => {
    try {
      const response = await fetch(`${apiEndpoint}/api/did/mint`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ did, document })
      });
      
      if (!response.ok) {
        throw new Error(`Failed to mint DID: ${response.statusText}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        toast.success('DID minted successfully');
        // Refresh the data
        await fetchDIDData();
        return result.data;
      } else {
        throw new Error(result.message || 'Failed to mint DID');
      }
    } catch (err) {
      console.error('Error minting DID:', err);
      toast.error('Failed to mint DID');
      throw err;
    }
  }, [authToken, apiEndpoint, fetchDIDData]);

  useEffect(() => {
    fetchDIDData();
  }, [fetchDIDData]);

  return {
    didData,
    loading,
    error,
    fetchDIDData,
    resolveDID,
    updateDID,
    revokeDID,
    mintDID
  };
};

/**
 * Utility functions for DID operations
 */
export const DIDUtils = {
  /**
   * Format timestamp for display
   */
  formatTimestamp: (timestamp) => {
    return new Date(parseInt(timestamp) * 1000).toLocaleString();
  },

  /**
   * Format address for display
   */
  formatAddress: (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  },

  /**
   * Parse DID document safely
   */
  parseDIDDocument: (documentString) => {
    try {
      return JSON.parse(documentString);
    } catch {
      return { error: 'Invalid JSON document' };
    }
  },

  /**
   * Copy text to clipboard
   */
  copyToClipboard: async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${type} copied to clipboard`);
      return true;
    } catch (err) {
      toast.error('Failed to copy to clipboard');
      return false;
    }
  },

  /**
   * Extract linked pointers from DID document
   */
  extractLinkedPointers: (document) => {
    const pointers = {
      services: [],
      verificationMethods: [],
      authentication: [],
      assertionMethod: [],
      keyAgreement: [],
      capabilityInvocation: [],
      capabilityDelegation: []
    };

    if (document.service) {
      pointers.services = document.service;
    }

    if (document.verificationMethod) {
      pointers.verificationMethods = document.verificationMethod;
    }

    if (document.authentication) {
      pointers.authentication = document.authentication;
    }

    if (document.assertionMethod) {
      pointers.assertionMethod = document.assertionMethod;
    }

    if (document.keyAgreement) {
      pointers.keyAgreement = document.keyAgreement;
    }

    if (document.capabilityInvocation) {
      pointers.capabilityInvocation = document.capabilityInvocation;
    }

    if (document.capabilityDelegation) {
      pointers.capabilityDelegation = document.capabilityDelegation;
    }

    return pointers;
  },

  /**
   * Validate DID format
   */
  validateDIDFormat: (did) => {
    return did.startsWith('did:safepsy:');
  },

  /**
   * Generate a new DID string
   */
  generateDID: (identifier) => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 8);
    return `did:safepsy:${identifier || 'user'}-${timestamp}-${random}`;
  }
};
