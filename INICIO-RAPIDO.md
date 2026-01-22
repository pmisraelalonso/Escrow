# Escrow DApp - Guía de Inicio Rápido 🚀

¡Bienvenido! Esta guía te ayudará a iniciar el proyecto en minutos.

## ✅ Estado Actual del Proyecto

**Servicios Activos:**
- ✅ Frontend Next.js: http://localhost:3000
- ✅ Nodo Hardhat: http://127.0.0.1:8545
- ✅ Contrato Desplegado: 0x5FbDB2315678afecb367f032d93F642f64180aa3

## 🎯 Inicio Rápido

### 1. Si TODO está corriendo (como ahora):

Simplemente abre tu navegador en http://localhost:3000 y conecta MetaMask.

### 2. Si necesitas reiniciar el proyecto:

```bash
# Terminal 1: Nodo de Hardhat
npm run node

# Terminal 2: Desplegar contratos
npm run deploy

# Terminal 3: Frontend
npm run dev
```

## 🦊 Configurar MetaMask

### Agregar Red Local:

1. Abre MetaMask
2. Click en el selector de red
3. Click en "Agregar red manualmente"
4. Ingresa los siguientes datos:
   - **Nombre de la red**: Localhost 8545
   - **URL de RPC**: http://127.0.0.1:8545
   - **ID de cadena**: 31337
   - **Símbolo de moneda**: ETH

### Importar Cuenta de Prueba:

1. Click en el icono de cuenta (arriba derecha)
2. "Importar cuenta"
3. Pega esta private key:
   ```
   0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   ```
4. ¡Tendrás 10,000 ETH de prueba! 🎉

## 📝 Cómo Usar la DApp

### Paso 1: Conectar Wallet
- Click en "Conectar Wallet" en la página
- Acepta la conexión en MetaMask

### Paso 2: Crear un Token de Prueba (Opcional)
Si necesitas un token ERC20 para probar, puedes desplegar el MockERC20:

```bash
npx hardhat console --network localhost
```

Luego en la consola:
```javascript
const MockERC20 = await ethers.getContractFactory("MockERC20");
const token = await MockERC20.deploy("TestToken", "TEST", ethers.parseEther("1000000"));
await token.waitForDeployment();
console.log("Token desplegado en:", await token.getAddress());
```

### Paso 3: Agregar Token a la DApp
1. Copia la dirección del token
2. Pégala en "Agregar Token" en la DApp
3. Click en "➕ Agregar Token"

### Paso 4: Aprobar el Token
Antes de crear una operación, necesitas aprobar que el contrato pueda usar tus tokens:

```javascript
// En la consola de Hardhat:
await token.approve(
  "0x5FbDB2315678afecb367f032d93F642f64180aa3", 
  ethers.parseEther("1000")
);
```

O puedes hacerlo directamente desde Etherscan o usando la función approve del token.

### Paso 5: Crear Operación de Escrow
1. Ingresa la dirección del comprador (puede ser otra cuenta de prueba)
2. Ingresa la dirección del token
3. Ingresa la cantidad (por ejemplo: 100)
4. Click en "🚀 Crear Operación"
5. Confirma en MetaMask

### Paso 6: Gestionar la Operación
- **Como Comprador**: Usa el ID de operación para completarla y recibir los tokens
- **Como Vendedor**: Puedes cancelar la operación antes de que se complete

## 🔧 Comandos Útiles

```bash
# Compilar contratos
npm run compile

# Ejecutar tests
npm run test

# Ver logs del nodo
tail -f hardhat-node.log

# Verificar procesos activos
lsof -i :3000  # Frontend
lsof -i :8545  # Hardhat node
```

## 🐛 Solución de Problemas

### El frontend no carga:
```bash
# Verifica que esté corriendo
lsof -i :3000
# Si no, reinicia:
npm run dev
```

### El contrato no responde:
```bash
# Verifica el nodo
lsof -i :8545
# Si no está corriendo:
npm run node
# Luego redespliegue:
npm run deploy
```

### MetaMask muestra error de nonce:
1. Ve a Configuración > Avanzado
2. Click en "Limpiar datos de actividad"

## 📚 Recursos Adicionales

- [Documentación de Hardhat](https://hardhat.org/docs)
- [Documentación de Next.js](https://nextjs.org/docs)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts)
- [MetaMask Docs](https://docs.metamask.io/)

## 🎓 Direcciones de Cuentas de Prueba

Todas tienen 10,000 ETH en la red local:

1. `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
2. `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`
3. `0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC`

(Ver más en la terminal donde corre `npm run node`)

---

¿Necesitas ayuda? Revisa el README.md principal o los comentarios en el código. ¡Feliz desarrollo! 🚀
