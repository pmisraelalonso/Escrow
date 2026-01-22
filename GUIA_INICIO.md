# 🚀 Guía de Inicio Rápido - Escrow DApp

## 📦 Instalación Completada ✅

El proyecto ya está configurado con todas las dependencias instaladas y los contratos compilados exitosamente.

## 🧪 Tests Ejecutados ✅

```
✔ 8 tests pasados
✔ Contratos compilados
✔ Todas las funcionalidades verificadas
```

## 🎯 Próximos Pasos para Usar la DApp

### Opción 1: Desarrollo Local (Recomendado para empezar)

#### Terminal 1 - Iniciar Blockchain Local
```bash
npm run node
```
Este comando iniciará un nodo de Hardhat local en `http://127.0.0.1:8545` con 20 cuentas de prueba pre-financiadas.

#### Terminal 2 - Desplegar Contrato
```bash
npm run deploy
```
**IMPORTANTE:** Copia la dirección del contrato que aparece en la consola.

Ejemplo de salida:
```
TokenEscrow desplegado en: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

#### Actualizar la Dirección del Contrato

Abre `pages/index.js` y actualiza la línea 4:
```javascript
const ESCROW_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Tu dirección aquí
```

#### Terminal 3 (o Terminal 2) - Iniciar Frontend
```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

### 📱 Configurar MetaMask

1. Instala MetaMask en tu navegador si no lo tienes
2. Agrega la red local de Hardhat:
   - **Nombre de red:** Hardhat Local
   - **RPC URL:** http://127.0.0.1:8545
   - **Chain ID:** 31337
   - **Símbolo:** ETH

3. Importa una cuenta de prueba (usa una de las private keys que muestra `npm run node`)

### 🎮 Cómo Usar la DApp

#### 1. Preparar un Token de Prueba

Para probar la DApp, puedes desplegar el token de prueba MockERC20:

```bash
npx hardhat console --network localhost
```

Luego en la consola:
```javascript
const MockToken = await ethers.getContractFactory("MockERC20");
const token = await MockToken.deploy("Test Token", "TEST");
await token.waitForDeployment();
console.log("Token desplegado en:", await token.getAddress());

// Mintear tokens a tu cuenta
const [signer] = await ethers.getSigners();
await token.mint(signer.address, ethers.parseEther("1000"));
```

Copia la dirección del token para usarla en la DApp.

#### 2. En la DApp (http://localhost:3000)

**Paso 1: Conectar Wallet**
- Haz clic en "Conectar Wallet" si no se conecta automáticamente

**Paso 2: Agregar Token**
- Pega la dirección del token de prueba
- Haz clic en "Agregar Token"
- Confirma la transacción en MetaMask

**Paso 3: Aprobar el Token (Importante)**
Antes de crear una operación, debes aprobar que el contrato de escrow pueda mover tus tokens. En la consola de Hardhat:

```javascript
const escrowAddress = "TU_DIRECCION_DE_ESCROW_AQUI";
await token.approve(escrowAddress, ethers.parseEther("1000"));
```

**Paso 4: Crear Operación de Escrow**
- Dirección del Comprador: Usa otra de las cuentas de Hardhat
- Dirección del Token: La dirección del token que creaste
- Cantidad: Ejemplo "10" (sin decimales extra)
- Haz clic en "Crear Operación"
- Guarda el ID de operación que aparece en el alert

**Paso 5: Gestionar la Operación**
- Como **comprador** (cambia de cuenta en MetaMask): Haz clic en "Completar" para recibir los tokens
- Como **vendedor**: Haz clic en "Cancelar" para recuperar los tokens
- Cualquiera puede hacer clic en "Ver Estado" para consultar los detalles

### 📊 Scripts Disponibles

```bash
npm run compile      # Compilar contratos
npm run test        # Ejecutar tests
npm run node        # Iniciar nodo local
npm run deploy      # Desplegar en red local
npm run dev         # Iniciar frontend
npm run build       # Construir producción
npm run start       # Iniciar producción
```

### 🌐 Opción 2: Desplegar en Testnet (Sepolia)

1. Crea un archivo `.env` copiando `.env.example`:
```bash
cp .env.example .env
```

2. Edita `.env` y agrega:
   - Tu `SEPOLIA_RPC_URL` (obtén una gratis en [Infura](https://infura.io) o [Alchemy](https://alchemy.com))
   - Tu `PRIVATE_KEY` (exporta desde MetaMask - ⚠️ NUNCA compartas esto)

3. Obtén ETH de prueba en [Sepolia Faucet](https://sepoliafaucet.com/)

4. Descomenta la configuración de Sepolia en `hardhat.config.js`

5. Despliega:
```bash
npm run deploy:sepolia
```

### 🔧 Solución de Problemas

**Error: "Insufficient funds"**
- Asegúrate de que tu cuenta tenga ETH

**Error: "User denied transaction"**
- Confirma la transacción en MetaMask

**Error: "Token not supported"**
- Primero agrega el token usando "Agregar Token"

**Error: "Transfer amount exceeds allowance"**
- Aprueba el token antes de crear la operación (ver Paso 3)

**Error: "Only buyer can complete"**
- Asegúrate de estar conectado con la cuenta del comprador

**Error: "Only seller can cancel"**
- Asegúrate de estar conectado con la cuenta del vendedor

### 📚 Estructura del Proyecto

```
escrow-dapp/
├── contracts/          # Smart contracts
│   ├── TokenEscrow.sol
│   └── MockERC20.sol
├── scripts/           # Scripts de despliegue
│   └── deploy.js
├── test/             # Tests automatizados
│   └── TokenEscrow.test.js
├── pages/            # Frontend Next.js
│   ├── index.js
│   └── _app.js
├── styles/           # Estilos CSS
│   └── globals.css
└── hardhat.config.js # Configuración Hardhat
```

### 🎓 Recursos Adicionales

- [Documentación de Hardhat](https://hardhat.org/docs)
- [Documentación de Ethers.js](https://docs.ethers.org/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [Next.js Documentation](https://nextjs.org/docs)

### 💡 Consejos de Seguridad

1. **NUNCA** compartas tu private key
2. **SIEMPRE** usa cuentas de prueba para desarrollo
3. Audita los contratos antes de usarlos en mainnet
4. Usa un archivo `.env` para datos sensibles (ya está en `.gitignore`)

---

## ✅ Estado del Proyecto

- ✅ Dependencias instaladas
- ✅ Contratos compilados
- ✅ Tests ejecutados (8/8 pasando)
- ✅ Configuración completada
- ✅ Frontend listo
- ✅ Listo para desarrollo

**¡Tu DApp está lista para usar! 🎉**
