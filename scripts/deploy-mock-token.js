const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("🪙 Desplegando MockERC20 para pruebas...");
  
  const [deployer] = await hre.ethers.getSigners();
  console.log("📤 Desplegando con la cuenta:", deployer.address);
  
  const MockERC20 = await hre.ethers.getContractFactory("MockERC20");
  const token = await MockERC20.deploy(
    "Test Token",
    "TEST",
    hre.ethers.parseEther("1000000") // 1 millón de tokens
  );
  
  await token.waitForDeployment();
  const address = await token.getAddress();
  
  console.log("✅ MockERC20 desplegado en:", address);
  console.log("💰 Supply inicial: 1,000,000 TEST");
  console.log("👤 Owner:", deployer.address);
  
  // Guardar dirección en archivo JSON
  const deployedAddressesPath = path.join(__dirname, "..", "deployed-addresses.json");
  let deployedAddresses = {};
  
  if (fs.existsSync(deployedAddressesPath)) {
    deployedAddresses = JSON.parse(fs.readFileSync(deployedAddressesPath, "utf8"));
  }
  
  const network = hre.network.name;
  
  if (!deployedAddresses[network]) {
    deployedAddresses[network] = {};
  }
  
  if (!deployedAddresses[network].MockTokens) {
    deployedAddresses[network].MockTokens = [];
  }
  
  deployedAddresses[network].MockTokens.push({
    address: address,
    name: "Test Token",
    symbol: "TEST",
    decimals: 18,
    totalSupply: "1000000",
    deployedAt: new Date().toISOString()
  });
  
  fs.writeFileSync(
    deployedAddressesPath,
    JSON.stringify(deployedAddresses, null, 2)
  );
  
  console.log("\n📝 Dirección guardada en deployed-addresses.json");
  console.log("\n📋 Próximos pasos:");
  console.log("1. Agrega este token en la DApp:", address);
  console.log("2. Aprueba el contrato Escrow para usar tus tokens:");
  console.log(`   await token.approve("${deployedAddresses[network].TokenEscrow}", ethers.parseEther("1000"))`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
