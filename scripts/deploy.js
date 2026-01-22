const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("Desplegando TokenEscrow...");
  
  const TokenEscrow = await hre.ethers.getContractFactory("TokenEscrow");
  const escrow = await TokenEscrow.deploy();
  await escrow.waitForDeployment();
  
  const address = await escrow.getAddress();
  const network = hre.network.name;
  
  console.log("✅ TokenEscrow desplegado en:", address);
  console.log("📡 Red:", network);
  
  // Guardar dirección en archivo JSON
  const deployedAddressesPath = path.join(__dirname, "..", "deployed-addresses.json");
  let deployedAddresses = {};
  
  if (fs.existsSync(deployedAddressesPath)) {
    deployedAddresses = JSON.parse(fs.readFileSync(deployedAddressesPath, "utf8"));
  }
  
  deployedAddresses[network] = {
    TokenEscrow: address,
    network: network,
    chainId: hre.network.config.chainId,
    deployedAt: new Date().toISOString(),
    deployer: (await hre.ethers.getSigners())[0].address
  };
  
  fs.writeFileSync(
    deployedAddressesPath,
    JSON.stringify(deployedAddresses, null, 2)
  );
  
  console.log("\n📝 Dirección guardada en deployed-addresses.json");
  console.log("\n¡Importante! Actualiza la dirección en pages/index.js:");
  console.log(`const ESCROW_ADDRESS = "${address}";`);
  
  // Actualizar automáticamente el frontend si estamos en localhost
  if (network === "localhost" || network === "hardhat") {
    const indexPath = path.join(__dirname, "..", "pages", "index.js");
    if (fs.existsSync(indexPath)) {
      let indexContent = fs.readFileSync(indexPath, "utf8");
      const oldAddressRegex = /const ESCROW_ADDRESS = ["']0x[a-fA-F0-9]{40}["']/;
      const newAddress = `const ESCROW_ADDRESS = "${address}"`;
      
      if (oldAddressRegex.test(indexContent)) {
        indexContent = indexContent.replace(oldAddressRegex, newAddress);
        fs.writeFileSync(indexPath, indexContent);
        console.log("✅ Frontend actualizado automáticamente!");
      }
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
