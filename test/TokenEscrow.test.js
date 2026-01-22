const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("TokenEscrow", function () {
  let tokenEscrow;
  let mockToken;
  let owner;
  let seller;
  let buyer;

  beforeEach(async function () {
    [owner, seller, buyer] = await ethers.getSigners();

    // Deploy mock ERC20 token
    const MockToken = await ethers.getContractFactory("MockERC20");
    mockToken = await MockToken.deploy("Mock Token", "MTK");
    await mockToken.waitForDeployment();

    // Deploy TokenEscrow
    const TokenEscrow = await ethers.getContractFactory("TokenEscrow");
    tokenEscrow = await TokenEscrow.deploy();
    await tokenEscrow.waitForDeployment();

    // Mint tokens to seller
    await mockToken.mint(seller.address, ethers.parseEther("1000"));
  });

  describe("Token Management", function () {
    it("Should add a supported token", async function () {
      const tokenAddress = await mockToken.getAddress();
      await tokenEscrow.addToken(tokenAddress);
      expect(await tokenEscrow.supportedTokens(tokenAddress)).to.be.true;
    });

    it("Should reject zero address", async function () {
      await expect(
        tokenEscrow.addToken(ethers.ZeroAddress)
      ).to.be.revertedWith("Invalid token address");
    });
  });

  describe("Operation Creation", function () {
    beforeEach(async function () {
      await tokenEscrow.addToken(await mockToken.getAddress());
      await mockToken.connect(seller).approve(await tokenEscrow.getAddress(), ethers.parseEther("100"));
    });

    it("Should create an operation", async function () {
      const amount = ethers.parseEther("10");
      await expect(
        tokenEscrow.connect(seller).createOperation(buyer.address, await mockToken.getAddress(), amount)
      ).to.emit(tokenEscrow, "OperationCreated");
    });

    it("Should reject unsupported token", async function () {
      const fakeToken = ethers.Wallet.createRandom().address;
      await expect(
        tokenEscrow.connect(seller).createOperation(buyer.address, fakeToken, 100)
      ).to.be.revertedWith("Token not supported");
    });
  });

  describe("Operation Completion", function () {
    let operationId;

    beforeEach(async function () {
      await tokenEscrow.addToken(await mockToken.getAddress());
      const amount = ethers.parseEther("10");
      await mockToken.connect(seller).approve(await tokenEscrow.getAddress(), amount);
      const tx = await tokenEscrow.connect(seller).createOperation(buyer.address, await mockToken.getAddress(), amount);
      const receipt = await tx.wait();
      
      // Buscar el evento OperationCreated en los logs
      const escrowAddress = await tokenEscrow.getAddress();
      const eventLog = receipt.logs.find(log => log.address === escrowAddress);
      const parsedLog = tokenEscrow.interface.parseLog(eventLog);
      operationId = parsedLog.args.operationId;
    });

    it("Should allow buyer to complete operation", async function () {
      await expect(
        tokenEscrow.connect(buyer).completeOperation(operationId)
      ).to.emit(tokenEscrow, "OperationCompleted");

      const operation = await tokenEscrow.getOperation(operationId);
      expect(operation.status).to.equal(1); // Completed
    });

    it("Should reject non-buyer completion", async function () {
      await expect(
        tokenEscrow.connect(seller).completeOperation(operationId)
      ).to.be.revertedWith("Only buyer can complete");
    });
  });

  describe("Operation Cancellation", function () {
    let operationId;

    beforeEach(async function () {
      await tokenEscrow.addToken(await mockToken.getAddress());
      const amount = ethers.parseEther("10");
      await mockToken.connect(seller).approve(await tokenEscrow.getAddress(), amount);
      const tx = await tokenEscrow.connect(seller).createOperation(buyer.address, await mockToken.getAddress(), amount);
      const receipt = await tx.wait();
      
      // Buscar el evento OperationCreated en los logs
      const escrowAddress = await tokenEscrow.getAddress();
      const eventLog = receipt.logs.find(log => log.address === escrowAddress);
      const parsedLog = tokenEscrow.interface.parseLog(eventLog);
      operationId = parsedLog.args.operationId;
    });

    it("Should allow seller to cancel operation", async function () {
      await expect(
        tokenEscrow.connect(seller).cancelOperation(operationId)
      ).to.emit(tokenEscrow, "OperationCancelled");

      const operation = await tokenEscrow.getOperation(operationId);
      expect(operation.status).to.equal(2); // Cancelled
    });

    it("Should reject non-seller cancellation", async function () {
      await expect(
        tokenEscrow.connect(buyer).cancelOperation(operationId)
      ).to.be.revertedWith("Only seller can cancel");
    });
  });
});
