import React, { useState } from 'react';
import { Button } from './ui/button';
import { 
  User, 
  Shield, 
  Calendar, 
  ExternalLink, 
  Copy, 
  CheckCircle, 
  AlertCircle,
  Key,
  Link as LinkIcon,
  RefreshCw,
  Eye,
  EyeOff,
  Plus,
  Edit,
  Trash2
} from 'lucide-react';
import { useDIDData, DIDUtils } from '../hooks/useDIDData';

const DIDProfile = ({ userAddress, authToken, apiEndpoint = 'http://localhost:3001' }) => {
  const { didData, loading, error, fetchDIDData, revokeDID } = useDIDData(userAddress, authToken, apiEndpoint);
  const [copiedHash, setCopiedHash] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});
  const [showRevokeConfirm, setShowRevokeConfirm] = useState(null);

  // Copy to clipboard with visual feedback
  const copyToClipboard = async (text, type) => {
    const success = await DIDUtils.copyToClipboard(text, type);
    if (success) {
      setCopiedHash(type);
      setTimeout(() => setCopiedHash(null), 2000);
    }
  };

  // Toggle section expansion
  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Handle DID revocation
  const handleRevokeDID = async (didHash) => {
    try {
      await revokeDID(didHash);
      setShowRevokeConfirm(null);
    } catch (err) {
      // Error is handled in the hook
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <RefreshCw className="h-6 w-6 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Loading DID profile...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-8">
        <AlertCircle className="h-6 w-6 text-destructive" />
        <span className="ml-2 text-destructive">{error}</span>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={fetchDIDData}
          className="ml-4"
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Retry
        </Button>
      </div>
    );
  }

  if (!didData || !didData.dids || didData.dids.length === 0) {
    return (
      <div className="text-center p-8">
        <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-muted-foreground mb-2">No DID Found</h3>
        <p className="text-muted-foreground mb-4">
          This address doesn't have any DID tokens yet.
        </p>
        <Button onClick={fetchDIDData} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="bg-card rounded-lg border p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">DID Profile</h1>
              <p className="text-muted-foreground">
                {didData.dids.length} DID{didData.dids.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>
          <Button onClick={fetchDIDData} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <Key className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Owner:</span>
            <span className="text-sm font-mono bg-muted px-2 py-1 rounded">
              {DIDUtils.formatAddress(didData.owner)}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(didData.owner, 'Address')}
            >
              {copiedHash === 'Address' ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* DID Tokens */}
      <div className="space-y-4">
        {didData.dids.map((did, index) => {
          const parsedDocument = DIDUtils.parseDIDDocument(did.document);
          const linkedPointers = DIDUtils.extractLinkedPointers(parsedDocument);
          const isActive = did.isActive;
          
          return (
            <div key={did.didHash} className="bg-card rounded-lg border">
              {/* DID Header */}
              <div className="p-6 border-b">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-green-100' : 'bg-red-100'}`}>
                      {isActive ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">{did.did}</h2>
                      <p className="text-sm text-muted-foreground">
                        Status: {isActive ? 'Active' : 'Inactive'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(did.didHash, `hash-${index}`)}
                    >
                      {copiedHash === `hash-${index}` ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`${apiEndpoint}/api/did/resolve/${did.didHash}`, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Raw
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-muted-foreground">DID Hash:</span>
                    <p className="font-mono text-xs bg-muted p-2 rounded mt-1 break-all">
                      {did.didHash}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Created:</span>
                    <p className="mt-1">{DIDUtils.formatTimestamp(did.createdAt)}</p>
                  </div>
                  <div>
                    <span className="font-medium text-muted-foreground">Updated:</span>
                    <p className="mt-1">{DIDUtils.formatTimestamp(did.updatedAt)}</p>
                  </div>
                </div>
              </div>

              {/* Expandable Sections */}
              <div className="p-6 space-y-4">
                {/* Metadata Section */}
                <div>
                  <Button
                    variant="ghost"
                    onClick={() => toggleSection(`metadata-${index}`)}
                    className="w-full justify-between p-0 h-auto"
                  >
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4" />
                      <span className="font-medium">Metadata & Controllers</span>
                    </div>
                    {expandedSections[`metadata-${index}`] ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                  
                  {expandedSections[`metadata-${index}`] && (
                    <div className="mt-4 space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <span className="text-sm font-medium text-muted-foreground">Owner:</span>
                          <p className="text-sm font-mono bg-muted p-2 rounded mt-1">
                            {did.owner}
                          </p>
                        </div>
                        <div>
                          <span className="text-sm font-medium text-muted-foreground">Controllers:</span>
                          <div className="mt-1 space-y-1">
                            {did.controllers && did.controllers.length > 0 ? (
                              did.controllers.map((controller, cIndex) => (
                                <p key={cIndex} className="text-sm font-mono bg-muted p-2 rounded">
                                  {controller}
                                </p>
                              ))
                            ) : (
                              <p className="text-sm text-muted-foreground italic">No additional controllers</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Document Section */}
                <div>
                  <Button
                    variant="ghost"
                    onClick={() => toggleSection(`document-${index}`)}
                    className="w-full justify-between p-0 h-auto"
                  >
                    <div className="flex items-center space-x-2">
                      <LinkIcon className="h-4 w-4" />
                      <span className="font-medium">DID Document</span>
                    </div>
                    {expandedSections[`document-${index}`] ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                  
                  {expandedSections[`document-${index}`] && (
                    <div className="mt-4">
                      <div className="bg-muted rounded-lg p-4">
                        <pre className="text-sm overflow-x-auto">
                          {parsedDocument.error ? (
                            <span className="text-destructive">{parsedDocument.error}</span>
                          ) : (
                            JSON.stringify(parsedDocument, null, 2)
                          )}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>

                {/* Linked Pointers Section */}
                <div>
                  <Button
                    variant="ghost"
                    onClick={() => toggleSection(`pointers-${index}`)}
                    className="w-full justify-between p-0 h-auto"
                  >
                    <div className="flex items-center space-x-2">
                      <LinkIcon className="h-4 w-4" />
                      <span className="font-medium">Linked Pointers</span>
                      <span className="text-xs bg-muted px-2 py-1 rounded">
                        {Object.values(linkedPointers).flat().length}
                      </span>
                    </div>
                    {expandedSections[`pointers-${index}`] ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                  
                  {expandedSections[`pointers-${index}`] && (
                    <div className="mt-4">
                      {parsedDocument.error ? (
                        <p className="text-sm text-muted-foreground italic">
                          Cannot parse document to extract pointers
                        </p>
                      ) : (
                        <div className="space-y-4">
                          {/* Services */}
                          {linkedPointers.services.length > 0 && (
                            <div>
                              <h4 className="text-sm font-medium mb-2 flex items-center">
                                <LinkIcon className="h-4 w-4 mr-2" />
                                Services ({linkedPointers.services.length})
                              </h4>
                              <div className="space-y-2">
                                {linkedPointers.services.map((service, sIndex) => (
                                  <div key={sIndex} className="bg-muted p-3 rounded border">
                                    <div className="flex items-center justify-between">
                                      <div className="flex-1">
                                        <p className="text-sm font-medium">{service.id}</p>
                                        <p className="text-xs text-muted-foreground">{service.type}</p>
                                        {service.serviceEndpoint && (
                                          <p className="text-xs text-blue-600 mt-1 break-all">
                                            {service.serviceEndpoint}
                                          </p>
                                        )}
                                      </div>
                                      {service.serviceEndpoint && (
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={() => window.open(service.serviceEndpoint, '_blank')}
                                        >
                                          <ExternalLink className="h-3 w-3" />
                                        </Button>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          {/* Verification Methods */}
                          {linkedPointers.verificationMethods.length > 0 && (
                            <div>
                              <h4 className="text-sm font-medium mb-2 flex items-center">
                                <Key className="h-4 w-4 mr-2" />
                                Verification Methods ({linkedPointers.verificationMethods.length})
                              </h4>
                              <div className="space-y-2">
                                {linkedPointers.verificationMethods.map((method, mIndex) => (
                                  <div key={mIndex} className="bg-muted p-3 rounded border">
                                    <p className="text-sm font-medium">{method.id}</p>
                                    <p className="text-xs text-muted-foreground">{method.type}</p>
                                    {method.controller && (
                                      <p className="text-xs text-muted-foreground mt-1">
                                        Controller: {method.controller}
                                      </p>
                                    )}
                                    {method.publicKeyMultibase && (
                                      <p className="text-xs font-mono bg-background p-2 rounded mt-2 break-all">
                                        {method.publicKeyMultibase}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Authentication */}
                          {linkedPointers.authentication.length > 0 && (
                            <div>
                              <h4 className="text-sm font-medium mb-2 flex items-center">
                                <Shield className="h-4 w-4 mr-2" />
                                Authentication ({linkedPointers.authentication.length})
                              </h4>
                              <div className="space-y-2">
                                {linkedPointers.authentication.map((auth, aIndex) => (
                                  <div key={aIndex} className="bg-muted p-3 rounded border">
                                    <p className="text-sm font-medium">{auth}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Other pointer types */}
                          {Object.entries(linkedPointers)
                            .filter(([key, value]) => 
                              !['services', 'verificationMethods', 'authentication'].includes(key) && 
                              value.length > 0
                            )
                            .map(([key, value]) => (
                              <div key={key}>
                                <h4 className="text-sm font-medium mb-2 capitalize">
                                  {key.replace(/([A-Z])/g, ' $1').trim()} ({value.length})
                                </h4>
                                <div className="space-y-2">
                                  {value.map((item, itemIndex) => (
                                    <div key={itemIndex} className="bg-muted p-3 rounded border">
                                      <p className="text-sm font-medium">
                                        {typeof item === 'string' ? item : item.id || JSON.stringify(item)}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          
                          {Object.values(linkedPointers).flat().length === 0 && (
                            <p className="text-sm text-muted-foreground italic">
                              No linked pointers found in this DID document
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(`${apiEndpoint}/api/did/resolve/${did.didHash}`, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Raw
                  </Button>
                  {isActive && (
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setShowRevokeConfirm(did.didHash)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Revoke
                    </Button>
                  )}
                </div>

                {/* Revoke Confirmation Modal */}
                {showRevokeConfirm === did.didHash && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-card rounded-lg border p-6 max-w-md mx-4">
                      <h3 className="text-lg font-semibold mb-2">Revoke DID</h3>
                      <p className="text-muted-foreground mb-4">
                        Are you sure you want to revoke this DID? This action cannot be undone.
                      </p>
                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="outline"
                          onClick={() => setShowRevokeConfirm(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="destructive"
                          onClick={() => handleRevokeDID(did.didHash)}
                        >
                          Revoke DID
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DIDProfile;
