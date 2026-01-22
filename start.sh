#!/bin/bash

# Script para iniciar todo el proyecto Escrow DApp

echo "🚀 Iniciando Escrow DApp..."
echo ""

# Colores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Función para verificar si un puerto está en uso
check_port() {
    lsof -i :$1 > /dev/null 2>&1
    return $?
}

# Verificar si el nodo de Hardhat ya está corriendo
if check_port 8545; then
    echo -e "${YELLOW}⚠️  El nodo de Hardhat ya está corriendo en puerto 8545${NC}"
else
    echo -e "${BLUE}🔵 Iniciando nodo de Hardhat...${NC}"
    nohup npx hardhat node > hardhat-node.log 2>&1 &
    HARDHAT_PID=$!
    echo "   PID: $HARDHAT_PID"
    sleep 5
    
    if check_port 8545; then
        echo -e "${GREEN}✅ Nodo de Hardhat corriendo en http://127.0.0.1:8545${NC}"
    else
        echo -e "${YELLOW}❌ Error al iniciar nodo de Hardhat${NC}"
        exit 1
    fi
fi

echo ""

# Desplegar contratos
echo -e "${BLUE}📦 Desplegando contratos...${NC}"
npx hardhat run scripts/deploy.js --network localhost

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Contratos desplegados exitosamente${NC}"
else
    echo -e "${YELLOW}❌ Error al desplegar contratos${NC}"
    exit 1
fi

echo ""

# Verificar si Next.js ya está corriendo
if check_port 3000; then
    echo -e "${YELLOW}⚠️  Next.js ya está corriendo en puerto 3000${NC}"
else
    echo -e "${BLUE}🌐 Iniciando servidor Next.js...${NC}"
    npm run dev &
    NEXTJS_PID=$!
    echo "   PID: $NEXTJS_PID"
    sleep 3
    
    if check_port 3000; then
        echo -e "${GREEN}✅ Next.js corriendo en http://localhost:3000${NC}"
    else
        echo -e "${YELLOW}❌ Error al iniciar Next.js${NC}"
        exit 1
    fi
fi

echo ""
echo -e "${GREEN}=====================================${NC}"
echo -e "${GREEN}✨ ¡Proyecto Iniciado Exitosamente! ✨${NC}"
echo -e "${GREEN}=====================================${NC}"
echo ""
echo -e "${BLUE}🌐 Frontend:${NC}       http://localhost:3000"
echo -e "${BLUE}⛓️  Blockchain:${NC}     http://127.0.0.1:8545"
echo -e "${BLUE}📄 Logs Hardhat:${NC}   tail -f hardhat-node.log"
echo ""
echo -e "${YELLOW}📝 Configuración MetaMask:${NC}"
echo "   URL RPC: http://127.0.0.1:8545"
echo "   Chain ID: 31337"
echo ""
echo -e "${YELLOW}🔑 Cuenta de Prueba:${NC}"
echo "   Address: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266"
echo "   Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"
echo ""
echo -e "${BLUE}Para detener:${NC} ./stop.sh o Ctrl+C en las terminales activas"
echo ""
