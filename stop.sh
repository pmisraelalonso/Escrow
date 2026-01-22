#!/bin/bash

# Script para detener todos los servicios de Escrow DApp

echo "🛑 Deteniendo Escrow DApp..."
echo ""

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'

# Detener proceso en puerto 3000 (Next.js)
PORT_3000=$(lsof -ti :3000)
if [ ! -z "$PORT_3000" ]; then
    echo -e "${RED}🔴 Deteniendo Next.js (puerto 3000)...${NC}"
    kill -9 $PORT_3000
    echo -e "${GREEN}✅ Next.js detenido${NC}"
else
    echo "   Next.js no está corriendo"
fi

# Detener proceso en puerto 8545 (Hardhat)
PORT_8545=$(lsof -ti :8545)
if [ ! -z "$PORT_8545" ]; then
    echo -e "${RED}🔴 Deteniendo Hardhat node (puerto 8545)...${NC}"
    kill -9 $PORT_8545
    echo -e "${GREEN}✅ Hardhat node detenido${NC}"
else
    echo "   Hardhat node no está corriendo"
fi

echo ""
echo -e "${GREEN}✅ Todos los servicios detenidos${NC}"
