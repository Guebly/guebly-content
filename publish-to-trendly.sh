#!/bin/bash
# Publica vídeos Guebly no Trendly após conectar contas sociais
# Pré-requisito: fazer login em trendly.guebly.com.br → Contas Sociais → Instagram/TikTok
# Depois deste script rodar, posts aparecem no calendário do Trendly

KEY=$(python3 -c "import json; print(json.load(open('/opt/trendly/engine/settings.json')).get('worker_secret_key',''))")
API="http://localhost:7788"
CONTENT_DIR="/opt/guebly-content/out"

declare -A CAPTIONS
CAPTIONS[sign]="Assine contratos pelo celular. Certificado ICP-Brasil nativo. Sem reconhecimento de firma, sem impressora.

✅ 5 documentos/mês grátis
🔗 sign.guebly.com.br

#assinaturadigital #icpbrasil #advocacia #contratos"

CAPTIONS[converteza]="Seu time fecha mais com menos esforço. CRM de vendas sem treinamento — cadastra em 10 min.

📊 Follow-up automático
🔗 converteza.guebly.com.br

#crm #vendas #gestaocomercial #startup"

CAPTIONS[passolab]="Gestão de clínica ABA direto no celular. Protocolos ABLLS-R e VB-MAPP integrados.

📋 Teste grátis
🔗 app.passolab.guebly.com.br/registro

#aba #tea #clinicaaba #terapeuta"

CAPTIONS[karda]="Cardápio digital em 5 minutos. Receba pedidos sem pagar comissão de iFood.

🍽️ Sem mensalidade de marketplace
🔗 karda.guebly.com.br

#cardapioonline #restaurante #delivery #empreendedorismo"

for PRODUCT in sign converteza passolab karda; do
  VIDEO="$CONTENT_DIR/${PRODUCT}.mp4"
  if [ ! -f "$VIDEO" ]; then
    echo "[SKIP] $VIDEO não encontrado"
    continue
  fi

  # 1. Criar projeto
  PID=$(curl -s -X POST "$API/projects" -H "X-Worker-Key: $KEY" -H "Content-Type: application/json" -d "{\"title\":\"Guebly ${PRODUCT^} — $(date +%Y-%m-%d)\",\"brand_id\":\"trendly_holding\"}" | python3 -c "import json,sys; print(json.load(sys.stdin).get('id',''))" 2>/dev/null)

  if [ -z "$PID" ]; then
    echo "[ERR] Falha ao criar projeto para $PRODUCT"
    continue
  fi

  # 2. Upload do vídeo
  curl -s -X POST "$API/projects/$PID/upload" -H "X-Worker-Key: $KEY" -F "file=@$VIDEO" > /dev/null

  # 3. Agendar publicação (instagram)
  INSTAGRAM_ACCOUNT=$(curl -s -H "X-Worker-Key: $KEY" "$API/instagram/accounts" | python3 -c "import json,sys; accs=json.load(sys.stdin).get('accounts',[]); print(accs[0]['id'] if accs else '')" 2>/dev/null)

  if [ -z "$INSTAGRAM_ACCOUNT" ]; then
    echo "[WARN] Nenhuma conta Instagram conectada. Conecte em trendly.guebly.com.br"
    continue
  fi

  CAPTION="${CAPTIONS[$PRODUCT]}"
  curl -s -X POST "$API/projects/$PID/publish/instagram" -H "X-Worker-Key: $KEY" -H "Content-Type: application/json" -d "{\"account_id\":\"$INSTAGRAM_ACCOUNT\",\"caption\":\"$CAPTION\",\"post_type\":\"reel\"}"

  echo "[OK] $PRODUCT agendado — projeto $PID"
done
