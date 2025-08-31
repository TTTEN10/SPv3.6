// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

/**
 * @title SafePsyCore
 * @dev Main contract for SafePsy therapy platform
 * Handles user registration, session management, and privacy controls
 */
contract SafePsyCore is ReentrancyGuard, Ownable, Pausable {
    using Counters for Counters.Counter;

    // Structs
    struct User {
        address walletAddress;
        string encryptedProfile;
        bool isTherapist;
        bool isVerified;
        uint256 registrationDate;
        uint256 lastActive;
        bool isActive;
    }

    struct TherapySession {
        uint256 sessionId;
        address patient;
        address therapist;
        uint256 startTime;
        uint256 endTime;
        uint256 duration;
        string sessionHash; // IPFS hash for encrypted session data
        bool isCompleted;
        bool isPaid;
        uint256 cost;
    }

    struct PrivacySettings {
        bool dataSharingEnabled;
        bool analyticsEnabled;
        uint256 dataRetentionPeriod;
        bool anonymousMode;
    }

    // State variables
    Counters.Counter private _sessionIds;
    Counters.Counter private _userId;

    mapping(address => User) public users;
    mapping(uint256 => TherapySession) public sessions;
    mapping(address => PrivacySettings) public privacySettings;
    mapping(address => uint256[]) public userSessions;
    mapping(address => uint256) public userSessionCount;

    // Events
    event UserRegistered(address indexed userAddress, bool isTherapist);
    event SessionCreated(uint256 indexed sessionId, address patient, address therapist);
    event SessionCompleted(uint256 indexed sessionId, uint256 duration);
    event PrivacySettingsUpdated(address indexed user, bool dataSharingEnabled);
    event PaymentProcessed(uint256 indexed sessionId, uint256 amount);

    // Modifiers
    modifier onlyRegisteredUser() {
        require(users[msg.sender].isActive, "User not registered");
        _;
    }

    modifier onlyTherapist() {
        require(users[msg.sender].isTherapist && users[msg.sender].isVerified, "Not a verified therapist");
        _;
    }

    modifier sessionExists(uint256 sessionId) {
        require(sessions[sessionId].sessionId != 0, "Session does not exist");
        _;
    }

    // Constructor
    constructor() {
        _sessionIds.increment(); // Start from 1
    }

    /**
     * @dev Register a new user
     * @param encryptedProfile IPFS hash of encrypted user profile
     * @param isTherapist Whether the user is a therapist
     */
    function registerUser(string memory encryptedProfile, bool isTherapist) 
        external 
        whenNotPaused 
        nonReentrant 
    {
        require(!users[msg.sender].isActive, "User already registered");
        
        users[msg.sender] = User({
            walletAddress: msg.sender,
            encryptedProfile: encryptedProfile,
            isTherapist: isTherapist,
            isVerified: false,
            registrationDate: block.timestamp,
            lastActive: block.timestamp,
            isActive: true
        });

        // Set default privacy settings
        privacySettings[msg.sender] = PrivacySettings({
            dataSharingEnabled: false,
            analyticsEnabled: false,
            dataRetentionPeriod: 365 days,
            anonymousMode: true
        });

        emit UserRegistered(msg.sender, isTherapist);
    }

    /**
     * @dev Create a new therapy session
     * @param therapist Address of the therapist
     * @param duration Expected session duration in seconds
     * @param cost Session cost in wei
     */
    function createSession(address therapist, uint256 duration, uint256 cost) 
        external 
        onlyRegisteredUser 
        whenNotPaused 
        nonReentrant 
    {
        require(users[therapist].isTherapist && users[therapist].isVerified, "Invalid therapist");
        require(therapist != msg.sender, "Cannot create session with yourself");
        require(duration > 0 && duration <= 7200, "Invalid duration"); // Max 2 hours
        require(cost > 0, "Invalid cost");

        uint256 sessionId = _sessionIds.current();
        
        sessions[sessionId] = TherapySession({
            sessionId: sessionId,
            patient: msg.sender,
            therapist: therapist,
            startTime: block.timestamp,
            endTime: 0,
            duration: duration,
            sessionHash: "",
            isCompleted: false,
            isPaid: false,
            cost: cost
        });

        userSessions[msg.sender].push(sessionId);
        userSessions[therapist].push(sessionId);
        userSessionCount[msg.sender]++;
        userSessionCount[therapist]++;

        _sessionIds.increment();

        emit SessionCreated(sessionId, msg.sender, therapist);
    }

    /**
     * @dev Complete a therapy session
     * @param sessionId ID of the session to complete
     * @param sessionHash IPFS hash of encrypted session data
     */
    function completeSession(uint256 sessionId, string memory sessionHash) 
        external 
        onlyTherapist 
        sessionExists(sessionId) 
        whenNotPaused 
        nonReentrant 
    {
        TherapySession storage session = sessions[sessionId];
        require(session.therapist == msg.sender, "Not authorized");
        require(!session.isCompleted, "Session already completed");
        require(session.startTime > 0, "Session not started");

        session.endTime = block.timestamp;
        session.duration = session.endTime - session.startTime;
        session.sessionHash = sessionHash;
        session.isCompleted = true;

        emit SessionCompleted(sessionId, session.duration);
    }

    /**
     * @dev Update user privacy settings
     * @param dataSharingEnabled Whether to enable data sharing
     * @param analyticsEnabled Whether to enable analytics
     * @param dataRetentionPeriod Data retention period in seconds
     * @param anonymousMode Whether to enable anonymous mode
     */
    function updatePrivacySettings(
        bool dataSharingEnabled,
        bool analyticsEnabled,
        uint256 dataRetentionPeriod,
        bool anonymousMode
    ) external onlyRegisteredUser {
        PrivacySettings storage settings = privacySettings[msg.sender];
        
        settings.dataSharingEnabled = dataSharingEnabled;
        settings.analyticsEnabled = analyticsEnabled;
        settings.dataRetentionPeriod = dataRetentionPeriod;
        settings.anonymousMode = anonymousMode;

        emit PrivacySettingsUpdated(msg.sender, dataSharingEnabled);
    }

    /**
     * @dev Get user sessions
     * @param user Address of the user
     * @return Array of session IDs
     */
    function getUserSessions(address user) external view returns (uint256[] memory) {
        return userSessions[user];
    }

    /**
     * @dev Get session details
     * @param sessionId ID of the session
     * @return Session details
     */
    function getSession(uint256 sessionId) external view sessionExists(sessionId) returns (TherapySession memory) {
        return sessions[sessionId];
    }

    /**
     * @dev Get user privacy settings
     * @param user Address of the user
     * @return Privacy settings
     */
    function getUserPrivacySettings(address user) external view returns (PrivacySettings memory) {
        return privacySettings[user];
    }

    /**
     * @dev Verify a therapist (owner only)
     * @param therapist Address of the therapist to verify
     */
    function verifyTherapist(address therapist) external onlyOwner {
        require(users[therapist].isActive, "User not registered");
        require(users[therapist].isTherapist, "User is not a therapist");
        users[therapist].isVerified = true;
    }

    /**
     * @dev Pause the contract (owner only)
     */
    function pause() external onlyOwner {
        _pause();
    }

    /**
     * @dev Unpause the contract (owner only)
     */
    function unpause() external onlyOwner {
        _unpause();
    }

    /**
     * @dev Emergency withdrawal (owner only)
     */
    function emergencyWithdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
}
