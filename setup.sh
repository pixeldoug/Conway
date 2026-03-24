#!/usr/bin/env bash
set -e

BLUE='\033[0;34m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}"
echo "  _____ _            _     _____"
echo " |_   _| |__ ___ | | __/ _  |"
echo "   | | | / _\` / __| |/ /| /_/ /"
echo "   | | | | (_| \__ \   <  \  /|"
echo "   |_| |_|\__,_|___/_|\_\ \_/ /"
echo -e "${NC}"
echo -e "${GREEN}TaskZap — Setup do Agente Autônomo${NC}\n"

# Verificar Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js não encontrado. Instale Node.js 20+: https://nodejs.org"
  exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
  echo "❌ Node.js 20+ é necessário. Versão atual: $(node -v)"
  exit 1
fi

echo -e "${GREEN}✅ Node.js $(node -v) detectado${NC}\n"

# Verificar variáveis necessárias
echo -e "${YELLOW}📋 Configuração necessária:${NC}"
echo ""
echo "Para rodar o TaskZap, você precisa de:"
echo "  1. CONWAY_API_KEY — Chave da Conway (gerada automaticamente na 1ª execução do agente)"
echo "  2. STRIPE_SECRET_KEY — Painel Stripe: https://dashboard.stripe.com/apikeys"
echo "  3. STRIPE_WEBHOOK_SECRET — Stripe CLI: stripe listen --forward-to localhost:3000/webhook/stripe"
echo "  4. STRIPE_PRO_PRICE_ID — ID do preço Pro no Stripe (R$4,70/mês)"
echo "  5. STRIPE_TEAM_PRICE_ID — ID do preço Team no Stripe (R$19,90/mês)"
echo ""

# Copiar .env.example se não existir .env
if [ ! -f "./taskzap/.env" ]; then
  cp ./taskzap/.env.example ./taskzap/.env
  echo -e "${YELLOW}📝 Arquivo ./taskzap/.env criado. Preencha as chaves antes de rodar.${NC}\n"
fi

# Instalar deps do TaskZap
echo -e "${BLUE}📦 Instalando dependências do TaskZap...${NC}"
cd taskzap && npm install && npm run build
cd ..
echo -e "${GREEN}✅ TaskZap compilado${NC}\n"

# Instruções do Automaton
echo -e "${BLUE}🤖 Configurando o Agente Autônomo (Automaton)...${NC}"
echo ""
echo -e "${YELLOW}Execute o seguinte para iniciar o agente:${NC}"
echo ""
echo "  cd automaton-base"
echo "  node dist/index.js --run"
echo ""
echo "No wizard de setup, quando pedir o 'genesis prompt', cole o conteúdo de:"
echo "  $(pwd)/automaton-base/genesis.md"
echo ""
echo -e "${YELLOW}Para financiar o agente (necessário ~\$30 USDC):${NC}"
echo ""
echo "  node packages/cli/dist/index.js status   # ver endereço da wallet"
echo "  node packages/cli/dist/index.js fund 30  # depositar \$30 USDC"
echo ""
echo -e "${GREEN}🚀 Setup concluído! Siga as instruções acima para lançar o TaskZap.${NC}"
echo ""
echo "📖 Documentação completa em: README.md"
