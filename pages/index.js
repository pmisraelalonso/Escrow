import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

const ESCROW_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const ESCROW_ABI = [
  "function addToken(address _tokenAddress) external",
  "function createOperation(address _buyer, address _tokenAddress, uint256 _amount) external returns (uint256)",
  "function completeOperation(uint256 _operationId) external",
  "function cancelOperation(uint256 _operationId) external",
  "function getOperation(uint256 _operationId) external view returns (tuple(address seller, address buyer, address tokenAddress, uint256 amount, uint8 status, uint256 createdAt))",
  "event OperationCreated(uint256 indexed operationId, address indexed seller, address indexed buyer, uint256 amount)"
];

export default function Home() {
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [tokenAddress, setTokenAddress] = useState('');
  const [buyerAddress, setBuyerAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [operationId, setOperationId] = useState('');
  const [operationDetails, setOperationDetails] = useState(null);

  useEffect(() => {
    connectWallet();
  }, []);

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const escrowContract = new ethers.Contract(ESCROW_ADDRESS, ESCROW_ABI, signer);
        setContract(escrowContract);
      } catch (error) {
        console.error("Error conectando wallet:", error);
      }
    } else {
      alert("Por favor instala MetaMask!");
    }
  };

  const addToken = async () => {
    try {
      const tx = await contract.addToken(tokenAddress);
      await tx.wait();
      alert("Token agregado exitosamente!");
    } catch (error) {
      console.error("Error agregando token:", error);
      alert("Error: " + error.message);
    }
  };

  const createOperation = async () => {
    try {
      const amountInWei = ethers.parseEther(amount);
      const tx = await contract.createOperation(buyerAddress, tokenAddress, amountInWei);
      const receipt = await tx.wait();
      const event = receipt.logs.find(log => {
        try {
          const parsed = contract.interface.parseLog(log);
          return parsed.name === 'OperationCreated';
        } catch {
          return false;
        }
      });
      if (event) {
        const parsed = contract.interface.parseLog(event);
        alert(`Operación creada! ID: ${parsed.args.operationId.toString()}`);
      }
    } catch (error) {
      console.error("Error creando operación:", error);
      alert("Error: " + error.message);
    }
  };

  const completeOperation = async () => {
    try {
      const tx = await contract.completeOperation(operationId);
      await tx.wait();
      alert("Operación completada exitosamente!");
    } catch (error) {
      console.error("Error completando operación:", error);
      alert("Error: " + error.message);
    }
  };

  const cancelOperation = async () => {
    try {
      const tx = await contract.cancelOperation(operationId);
      await tx.wait();
      alert("Operación cancelada exitosamente!");
    } catch (error) {
      console.error("Error cancelando operación:", error);
      alert("Error: " + error.message);
    }
  };

  const viewOperation = async () => {
    try {
      const operation = await contract.getOperation(operationId);
      const statusMap = ['Activa', 'Completada', 'Cancelada'];
      setOperationDetails({
        seller: operation.seller,
        buyer: operation.buyer,
        token: operation.tokenAddress,
        amount: ethers.formatEther(operation.amount),
        status: statusMap[operation.status]
      });
    } catch (error) {
      console.error("Error obteniendo operación:", error);
      alert("Error: " + error.message);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)' }}>
        <h1 style={{ textAlign: 'center', color: '#667eea', marginBottom: '10px' }}>🔐 Escrow DApp</h1>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>Intercambio Seguro de Tokens ERC20</p>
        
        <div style={{ background: '#f0f4ff', padding: '15px', borderRadius: '8px', marginBottom: '30px', textAlign: 'center' }}>
          <strong>Cuenta conectada:</strong> {account ? `${account.slice(0, 6)}...${account.slice(-4)}` : '❌ No conectada'}
          {!account && (
            <button onClick={connectWallet} style={{ marginLeft: '10px', padding: '8px 16px', backgroundColor: '#667eea', color: 'white', border: 'none' }}>
              Conectar Wallet
            </button>
          )}
        </div>
      
      <div style={{ marginTop: '30px', padding: '20px', border: '2px solid #e0e7ff', borderRadius: '12px', background: '#fafbff' }}>
        <h2 style={{ color: '#667eea', marginTop: '0' }}>1️⃣ Agregar Token</h2>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>Primero, agrega la dirección del token ERC20 que deseas usar</p>
        <input 
          placeholder="Dirección del Token ERC20" 
          value={tokenAddress}
          onChange={(e) => setTokenAddress(e.target.value)}
          style={{ width: '100%', padding: '12px', marginBottom: '15px', fontSize: '14px' }}
        />
        <button onClick={addToken} style={{ padding: '12px 24px', cursor: 'pointer', backgroundColor: '#667eea', color: 'white', border: 'none', width: '100%' }}>
          ➕ Agregar Token
        </button>
      </div>

      <div style={{ marginTop: '20px', padding: '20px', border: '2px solid #e0e7ff', borderRadius: '12px', background: '#fafbff' }}>
        <h2 style={{ color: '#667eea', marginTop: '0' }}>2️⃣ Crear Operación de Escrow</h2>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>Como vendedor, deposita tokens que el comprador podrá reclamar</p>
        <input 
          placeholder="Dirección del Comprador" 
          value={buyerAddress}
          onChange={(e) => setBuyerAddress(e.target.value)}
          style={{ width: '100%', padding: '12px', marginBottom: '10px', fontSize: '14px' }}
        />
        <input 
          placeholder="Dirección del Token" 
          value={tokenAddress}
          onChange={(e) => setTokenAddress(e.target.value)}
          style={{ width: '100%', padding: '12px', marginBottom: '10px', fontSize: '14px' }}
        />
        <input 
          placeholder="Cantidad (en tokens)" 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ width: '100%', padding: '12px', marginBottom: '15px', fontSize: '14px' }}
        />
        <button onClick={createOperation} style={{ padding: '12px 24px', cursor: 'pointer', backgroundColor: '#10b981', color: 'white', border: 'none', width: '100%' }}>
          🚀 Crear Operación
        </button>
      </div>

      <div style={{ marginTop: '20px', padding: '20px', border: '2px solid #e0e7ff', borderRadius: '12px', background: '#fafbff' }}>
        <h2 style={{ color: '#667eea', marginTop: '0' }}>3️⃣ Gestionar Operación</h2>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '15px' }}>Ingresa el ID de operación para completar, cancelar o ver su estado</p>
        <input 
          placeholder="ID de Operación" 
          value={operationId}
          onChange={(e) => setOperationId(e.target.value)}
          style={{ width: '100%', padding: '12px', marginBottom: '15px', fontSize: '14px' }}
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
          <button onClick={completeOperation} style={{ padding: '12px 20px', cursor: 'pointer', backgroundColor: '#10b981', color: 'white', border: 'none' }}>
            ✅ Completar
          </button>
          <button onClick={cancelOperation} style={{ padding: '12px 20px', cursor: 'pointer', backgroundColor: '#ef4444', color: 'white', border: 'none' }}>
            ❌ Cancelar
          </button>
          <button onClick={viewOperation} style={{ padding: '12px 20px', cursor: 'pointer', backgroundColor: '#3b82f6', color: 'white', border: 'none' }}>
            👁️ Ver Estado
          </button>
        </div>
      </div>

      {operationDetails && (
        <div style={{ marginTop: '20px', padding: '25px', border: '3px solid #10b981', borderRadius: '12px', background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)' }}>
          <h2 style={{ color: '#059669', marginTop: '0' }}>📊 Detalles de la Operación</h2>
          <div style={{ background: 'white', padding: '15px', borderRadius: '8px', marginTop: '15px' }}>
            <p style={{ margin: '10px 0', fontSize: '14px' }}><strong>🏪 Vendedor:</strong> <code style={{ background: '#f3f4f6', padding: '4px 8px', borderRadius: '4px' }}>{operationDetails.seller}</code></p>
            <p style={{ margin: '10px 0', fontSize: '14px' }}><strong>🛒 Comprador:</strong> <code style={{ background: '#f3f4f6', padding: '4px 8px', borderRadius: '4px' }}>{operationDetails.buyer}</code></p>
            <p style={{ margin: '10px 0', fontSize: '14px' }}><strong>🪙 Token:</strong> <code style={{ background: '#f3f4f6', padding: '4px 8px', borderRadius: '4px' }}>{operationDetails.token}</code></p>
            <p style={{ margin: '10px 0', fontSize: '14px' }}><strong>💰 Cantidad:</strong> <span style={{ color: '#059669', fontWeight: 'bold', fontSize: '16px' }}>{operationDetails.amount} tokens</span></p>
            <p style={{ margin: '10px 0', fontSize: '14px' }}>
              <strong>📌 Estado:</strong> 
              <span style={{ 
                marginLeft: '10px',
                padding: '6px 12px', 
                borderRadius: '6px', 
                fontWeight: 'bold',
                background: operationDetails.status === 'Activa' ? '#fef3c7' : operationDetails.status === 'Completada' ? '#d1fae5' : '#fee2e2',
                color: operationDetails.status === 'Activa' ? '#92400e' : operationDetails.status === 'Completada' ? '#065f46' : '#991b1b'
              }}>
                {operationDetails.status}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
