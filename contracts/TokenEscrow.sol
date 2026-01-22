// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract TokenEscrow is ReentrancyGuard {
    enum OperationStatus { Active, Completed, Cancelled }
    
    struct Operation {
        address seller;
        address buyer;
        address tokenAddress;
        uint256 amount;
        OperationStatus status;
        uint256 createdAt;
    }
    
    mapping(uint256 => Operation) public operations;
    mapping(address => bool) public supportedTokens;
    uint256 public operationCounter;
    
    event TokenAdded(address indexed tokenAddress);
    event OperationCreated(uint256 indexed operationId, address indexed seller, address indexed buyer, uint256 amount);
    event OperationCompleted(uint256 indexed operationId);
    event OperationCancelled(uint256 indexed operationId);
    
    function addToken(address _tokenAddress) external {
        require(_tokenAddress != address(0), "Invalid token address");
        supportedTokens[_tokenAddress] = true;
        emit TokenAdded(_tokenAddress);
    }
    
    function createOperation(
        address _buyer,
        address _tokenAddress,
        uint256 _amount
    ) external nonReentrant returns (uint256) {
        require(supportedTokens[_tokenAddress], "Token not supported");
        require(_buyer != address(0), "Invalid buyer address");
        require(_amount > 0, "Amount must be greater than 0");
        
        IERC20 token = IERC20(_tokenAddress);
        require(token.transferFrom(msg.sender, address(this), _amount), "Transfer failed");
        
        uint256 operationId = operationCounter++;
        operations[operationId] = Operation({
            seller: msg.sender,
            buyer: _buyer,
            tokenAddress: _tokenAddress,
            amount: _amount,
            status: OperationStatus.Active,
            createdAt: block.timestamp
        });
        
        emit OperationCreated(operationId, msg.sender, _buyer, _amount);
        return operationId;
    }
    
    function completeOperation(uint256 _operationId) external nonReentrant {
        Operation storage operation = operations[_operationId];
        require(operation.status == OperationStatus.Active, "Operation not active");
        require(msg.sender == operation.buyer, "Only buyer can complete");
        
        operation.status = OperationStatus.Completed;
        IERC20 token = IERC20(operation.tokenAddress);
        require(token.transfer(operation.buyer, operation.amount), "Transfer failed");
        
        emit OperationCompleted(_operationId);
    }
    
    function cancelOperation(uint256 _operationId) external nonReentrant {
        Operation storage operation = operations[_operationId];
        require(operation.status == OperationStatus.Active, "Operation not active");
        require(msg.sender == operation.seller, "Only seller can cancel");
        
        operation.status = OperationStatus.Cancelled;
        IERC20 token = IERC20(operation.tokenAddress);
        require(token.transfer(operation.seller, operation.amount), "Transfer failed");
        
        emit OperationCancelled(_operationId);
    }
    
    function getOperation(uint256 _operationId) external view returns (Operation memory) {
        return operations[_operationId];
    }
}
