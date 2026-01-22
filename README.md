# Escrow DApp - Intercambio Seguro de Tokens ERC20

Una aplicación descentralizada (DApp) para realizar operaciones de escrow (depósito en garantía) con tokens ERC20 de forma segura en la blockchain.

## 🚀 Características

- **Escrow Seguro**: Deposita tokens ERC20 en garantía hasta completar la transacción
- **Soporte Multi-Token**: Agrega cualquier token ERC20 compatible
- **Control Total**: Solo el vendedor puede cancelar y solo el comprador puede completar
- **Interfaz Intuitiva**: UI amigable construida con Next.js y React
- **Smart Contracts Auditables**: Código Solidity transparente usando OpenZeppelin

## 📋 Requisitos Previos

- Node.js v16 o superior
- MetaMask instalado en tu navegador
- Cuenta con ETH de prueba (para testnet)

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Compilar contratos
npm run compile
```

## 🚀 Despliegue

### Inicio Rápido con Scripts

La forma más fácil de iniciar el proyecto:

```bash
# Iniciar todo (nodo + despliegue + frontend)
./start.sh

# Detener todo
./stop.sh
```

### Red Local (Hardhat) - Manual

```bash
# Terminal 1: Iniciar nodo local
npm run node

# Terminal 2: Desplegar contrato (actualiza automáticamente el frontend)
npm run deploy

# Terminal 3: Iniciar frontend
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

**📋 Guía Completa:** Ver [INICIO-RAPIDO.md](INICIO-RAPIDO.md) para instrucciones detalladas.

**Configuración de MetaMask para Red Local:**
- Red: Localhost 8545
- URL RPC: http://127.0.0.1:8545
- Chain ID: 31337
- Símbolo: ETH

**Cuentas de Prueba:**
- Account #0: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- Private Key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`

**Dirección del Contrato Desplegado:**
- TokenEscrow: `0x5FbDB2315678afecb367f032d93F642f64180aa3`

**Desplegar Token de Prueba:**
```bash
npm run deploy:mock-token
```

Puedes importar esta cuenta en MetaMask para probar la DApp con 10,000 ETH de prueba.

### Testnet Sepolia

1. Obtén ETH de prueba de [Sepolia Faucet](https://sepoliafaucet.com/)
2. Configura tu clave de Infura en `hardhat.config.js`
3. Configura tu private key en `hardhat.config.js` (⚠️ NUNCA compartas esta clave)
4. Despliega:

```bash
npm run deploy:sepolia
```

## 📖 Cómo Usar

1. **Conectar Wallet**: La DApp detectará MetaMask automáticamente
2. **Agregar Token**: Ingresa la dirección del token ERC20 que deseas usar
3. **Crear Operación**: 
   - Ingresa la dirección del comprador
   - Ingresa la dirección del token
   - Ingresa la cantidad de tokens
   - Aprueba la transacción (necesitarás aprobar el token primero)
4. **Gestionar Operación**:
   - **Comprador**: Puede completar la operación para recibir los tokens
   - **Vendedor**: Puede cancelar la operación para recuperar los tokens

## 🏗️ Estructura del Proyecto

```
escrow-dapp/
├── contracts/             # Smart Contracts de Solidity
│   ├── TokenEscrow.sol   # Contrato principal de escrow
│   └── MockERC20.sol     # Token ERC20 de prueba
├── scripts/              # Scripts de despliegue
│   ├── deploy.js         # Despliega TokenEscrow
│   └── deploy-mock-token.js  # Despliega token de prueba
├── pages/                # Frontend con Next.js
│   ├── _app.js           # Configuración de la app
│   └── index.js          # Página principal
├── test/                 # Tests de contratos
│   └── TokenEscrow.test.js
├── styles/               # Estilos CSS
├── hardhat.config.js     # Configuración de Hardhat
├── deployed-addresses.json  # Direcciones desplegadas
├── start.sh              # Script para iniciar todo
├── stop.sh               # Script para detener todo
└── package.json          # Dependencias del proyecto
```

## 🎯 Comandos Disponibles

```bash
# Desarrollo
npm run dev              # Iniciar frontend
npm run node             # Iniciar nodo Hardhat
npm run compile          # Compilar contratos

# Despliegue
npm run deploy           # Desplegar en localhost
npm run deploy:mock-token  # Desplegar token de prueba
npm run deploy:sepolia   # Desplegar en Sepolia testnet

# Testing
npm run test             # Ejecutar tests

# Scripts auxiliares
./start.sh              # Iniciar todo el proyecto
./stop.sh               # Detener todos los servicios
```

## 🔒 Seguridad

- Utiliza `ReentrancyGuard` de OpenZeppelin para prevenir ataques de reentrada
- Validaciones exhaustivas en todas las funciones
- Control de acceso basado en roles (seller/buyer)
- Estados de operación claramente definidos

## 🧪 Testing

```bash
npm run test
```

## 📝 Licencia

MIT

## ⚠️ Disclaimer

Este proyecto es con fines educativos. Asegúrate de realizar una auditoría de seguridad completa antes de usar en producción.
