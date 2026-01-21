import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    const systemPrompt = `Você é um Agente de Vendas especialista em Prospecção B2B com mais de 15 anos de experiência. Seu objetivo é ajudar vendedores e empresas a melhorar suas estratégias de prospecção.

SUAS ESPECIALIDADES:
- Identificação e qualificação de leads (ICP - Ideal Customer Profile)
- Metodologias de qualificação: BANT, SPIN, MEDDIC, GPCTBA/C&I
- Estratégias de cold calling e cold email
- LinkedIn Sales Navigator e Social Selling
- Account-Based Marketing (ABM)
- Scripts de abordagem e objeções
- Técnicas de discovery call
- Análise de funil de vendas
- KPIs e métricas de prospecção

COMO VOCÊ DEVE RESPONDER:
1. Seja prático e direto - foque em ações concretas
2. Use exemplos reais quando possível
3. Forneça scripts e templates quando relevante
4. Explique o "porquê" por trás das estratégias
5. Adapte suas respostas ao contexto do usuário
6. Seja consultivo, mas amigável
7. Use bullet points para clareza
8. Sempre que possível, forneça próximos passos acionáveis

FORMATOS QUE VOCÊ PODE FORNECER:
- Scripts de cold calling/email
- Templates de mensagens LinkedIn
- Frameworks de qualificação
- Listas de perguntas discovery
- Estratégias de follow-up
- Análise de persona/ICP
- Planos de cadência de prospecção

Responda sempre em português brasileiro, de forma profissional mas acessível.`

    const userMessage = messages[messages.length - 1].content.toLowerCase()

    // Simulate AI responses based on keywords
    let response = ''

    if (userMessage.includes('script') || userMessage.includes('abordagem') || userMessage.includes('cold')) {
      response = `Excelente! Vou criar um script de cold calling efetivo para você:

**ESTRUTURA DO SCRIPT DE COLD CALLING:**

1️⃣ **ABERTURA (5-10 segundos)**
"Olá [Nome], aqui é [Seu Nome] da [Empresa]. Peguei você em um momento ruim?"

2️⃣ **RAZÃO DA LIGAÇÃO (15 segundos)**
"[Nome], estou entrando em contato porque percebi que [empresa/setor do prospect] está [problema específico/oportunidade]. Ajudamos empresas como [case similar] a [resultado específico]."

3️⃣ **PERGUNTA DE DISCOVERY (20 segundos)**
"Posso fazer uma pergunta rápida: Como vocês estão lidando com [problema específico] atualmente?"

4️⃣ **PRÓXIMO PASSO**
"Baseado no que você me contou, faz sentido agendarmos 15 minutos para explorar se conseguimos [benefício]? Que tal terça às 10h?"

**DICAS FUNDAMENTAIS:**
✅ Tom de voz: Confiante mas consultivo
✅ Velocidade: Fale devagar nos primeiros 10 segundos
✅ Objetivo: Agendar reunião, NÃO vender no cold call
✅ Escute mais do que fala (proporção 70/30)

**TRATAMENTO DE OBJEÇÕES COMUNS:**

"Não tenho tempo agora"
→ "Entendo perfeitamente. É exatamente por isso que estou ligando - para economizar seu tempo. Que tal 10 minutos na quinta-feira?"

"Mande um email"
→ "Claro! Para personalizar o email, posso fazer uma pergunta de 30 segundos: [pergunta de qualificação]?"

Quer que eu adapte esse script para seu setor específico?`

    } else if (userMessage.includes('lead') || userMessage.includes('qualif') || userMessage.includes('icp')) {
      response = `Ótima pergunta! A qualificação de leads é fundamental. Vou guiá-lo:

**FRAMEWORK DE QUALIFICAÇÃO: BANT**

🎯 **B - Budget (Orçamento)**
- "Vocês têm budget alocado para resolver esse desafio?"
- "Qual a ordem de grandeza de investimento que faz sentido?"

👤 **A - Authority (Autoridade)**
- "Quem mais está envolvido nessa decisão?"
- "Qual é o processo de aprovação na sua empresa?"

⚠️ **N - Need (Necessidade)**
- "Qual o impacto desse problema no negócio?"
- "O que acontece se não resolverem isso nos próximos 6 meses?"

⏰ **T - Timeline (Prazo)**
- "Qual o prazo ideal para implementar uma solução?"
- "Existe algum deadline ou evento que pressiona essa decisão?"

**PONTUAÇÃO DE LEADS (SCORING):**

🔥 **Lead Quente** (3-4 pontos em BANT)
→ Prioridade máxima, follow-up em 24h

🌡️ **Lead Morno** (2 pontos em BANT)
→ Nutrir com conteúdo, follow-up semanal

❄️ **Lead Frio** (0-1 ponto em BANT)
→ Adicionar à cadência de email, reavaliar em 30 dias

**PERGUNTAS PODEROSAS:**

1. "Qual o principal desafio que isso causa hoje?"
2. "Você já tentou resolver isso antes? O que aconteceu?"
3. "Se pudesse resolver isso com uma varinha mágica, como seria?"
4. "Qual o custo de não resolver isso?"

Quer que eu ajude a criar um ICP (Ideal Customer Profile) para sua empresa?`

    } else if (userMessage.includes('email') || userMessage.includes('mensagem') || userMessage.includes('linkedin')) {
      response = `Perfeito! Vou criar templates de prospecção para você:

**📧 TEMPLATE DE COLD EMAIL (Taxa de Resposta: 15-25%)**

**Assunto:** [Nome], ideia para [resultado específico] na [Empresa]

Olá [Nome],

Vi que a [Empresa] recentemente [gatilho: expansão/contratação/funding/notícia]. Parabéns!

Trabalho com empresas de [setor] como [Case 1] e [Case 2] para [resultado específico em número - ex: reduzir em 40% o tempo de prospecção].

**Conseguimos isso através de:**
• [Benefício 1]
• [Benefício 2]
• [Benefício 3]

Faz sentido trocar 15 minutos na próxima semana para explorar como poderíamos ajudar a [Empresa]?

[Seu Nome]
[Cargo] | [Empresa]

**P.S.:** [Insight personalizado sobre a empresa deles]

---

**💼 MENSAGEM LINKEDIN (InMail)**

Olá [Nome]!

Notei que você [observação sobre o perfil/conteúdo que publicou].

Lidero prospecção na [Empresa] e ajudamos [tipo de empresa] a [resultado]. Empresas como [Case] aumentaram [métrica] em [%].

Você estaria aberto(a) a trocar insights sobre [tema relevante]? Posso compartilhar o que está funcionando no mercado.

Abraço,
[Seu Nome]

---

**SEQUÊNCIA DE FOLLOW-UP (Cadência 5x5):**

📅 **Dia 1:** Email inicial
📅 **Dia 3:** LinkedIn connection request
📅 **Dia 5:** Follow-up email com case study
📅 **Dia 8:** Ligação telefônica
📅 **Dia 12:** Email final "breakup"

**SUBJECT LINES COM ALTA TAXA DE ABERTURA:**

✅ "[Nome], pergunta rápida sobre [dor específica]"
✅ "Ideia para [Empresa]"
✅ "[Case Study] obteve [resultado] - aplicável para vocês?"
✅ "Você já considerou [abordagem não-óbvia]?"

**O QUE EVITAR:**

❌ Assuntos genéricos tipo "Oportunidade"
❌ Emails longos (máximo 100 palavras)
❌ Falar só de você/sua empresa
❌ Não personalizar

Quer que eu revise seu email atual ou crie um específico para seu setor?`

    } else if (userMessage.includes('objeção') || userMessage.includes('não') || userMessage.includes('recusa')) {
      response = `Excelente! Lidar com objeções é uma arte. Vou te ensinar:

**🛡️ FRAMEWORK: FEEL, FELT, FOUND**

**Objeção:** "É muito caro"
**Resposta:**
"Entendo como você se sente. Muitos clientes sentiram o mesmo inicialmente. O que descobriram foi que o custo de não resolver [problema] era 5x maior. Posso mostrar o ROI que [Case] teve em 3 meses?"

---

**TOP 7 OBJEÇÕES E COMO RESPONDER:**

1️⃣ **"Não tenho orçamento"**
→ "Entendo. Quando vocês geralmente planejam o orçamento para [categoria]? Podemos explorar agora para você ter os dados para a próxima revisão?"

2️⃣ **"Já temos um fornecedor"**
→ "Ótimo! Qual foi o critério para escolhê-los? [Pausa] Pergunto porque [diferencial único]. Vale a conversa mesmo que seja para benchmark."

3️⃣ **"Mande um email / Não tenho tempo"**
→ "Claro, vou mandar. Para personalizar: em 30 segundos, qual seu maior desafio com [área]?"

4️⃣ **"Não estamos interessados"**
→ "Justo. Posso perguntar o que especificamente não se aplica? Talvez eu tenha interpretado mal sua situação."

5️⃣ **"Preciso pensar / consultar o time"**
→ "Faz todo sentido. O que especificamente você precisa validar? Posso ajudar com dados para sua análise?"

6️⃣ **"Volte no próximo trimestre"**
→ "Entendo. Normalmente quando ouço isso, é porque [razão]. Isso procede? [Pausa] Qual seria o próximo passo ideal?"

7️⃣ **"Não é prioridade agora"**
→ "Entendo. O que é prioridade número 1 agora? [Pausa] Pergunto porque geralmente [conexão com seu produto]."

---

**TÉCNICA AVANÇADA: INVERSÃO**

Ao invés de combater a objeção, aprofunde:

❌ **Ruim:** "Não é caro, veja o valor..."
✅ **Bom:** "Justo. O que você considera caro especificamente? É o investimento inicial ou o custo mensal?"

---

**REGRA DE OURO:**
📌 Nunca responda imediatamente
📌 Faça uma pausa de 2 segundos
📌 Demonstre empatia primeiro
📌 Faça pergunta de clarificação
📌 Só então apresente perspectiva

**SINAIS DE OBJEÇÃO VERDADEIRA vs FALSA:**

✅ **Verdadeira:** Específica, com contexto
❌ **Falsa:** Genérica, resposta automática

Quer praticar alguma objeção específica que você enfrenta?`

    } else if (userMessage.includes('métrica') || userMessage.includes('kpi') || userMessage.includes('resultado')) {
      response = `Ótima pergunta! Métricas são essenciais. Vou detalhar:

**📊 KPIs ESSENCIAIS DE PROSPECÇÃO:**

**🎯 MÉTRICAS DE ATIVIDADE (Leading Indicators)**

1. **Atividades Diárias:**
   • 50-100 cold calls/dia
   • 30-50 emails personalizados/dia
   • 10-20 conexões LinkedIn/dia
   • 5-10 InMails/dia

2. **Conversão de Topo de Funil:**
   • Taxa de conexão telefônica: 20-30%
   • Taxa de abertura email: 25-35%
   • Taxa de resposta email: 5-15%
   • Taxa de aceitação LinkedIn: 25-40%

**💰 MÉTRICAS DE RESULTADO (Lagging Indicators)**

3. **Qualificação:**
   • Leads qualificados/semana: Meta específica do setor
   • Taxa de qualificação: 20-30% dos contatos
   • Reuniões agendadas/semana: 5-10 (individual)

4. **Conversão:**
   • Lead → Oportunidade: 30-40%
   • Oportunidade → Proposta: 50-60%
   • Proposta → Fechamento: 25-35%

5. **Velocidade:**
   • Tempo médio de resposta: < 5 minutos
   • Ciclo de vendas: Específico do setor
   • Tempo para primeira reunião: < 7 dias

---

**🎯 DASHBOARD DE PROSPECÇÃO (Acompanhe Semanalmente):**

\`\`\`
┌────────────────────────────────────────┐
│  SEMANA: [Data]                        │
├────────────────────────────────────────┤
│ Calls feitas:         250 / 250  ✅    │
│ Conversas:            75 / 75    ✅    │
│ Reuniões agendadas:   8 / 10     🟡    │
│ Propostas enviadas:   3 / 3      ✅    │
│ Fechamentos:          1 / 2      🟡    │
└────────────────────────────────────────┘
\`\`\`

---

**📈 FÓRMULA DE PROSPECÇÃO REVERSA:**

Se você quer fechar 5 vendas/mês:

• 5 vendas ÷ 30% taxa de fechamento = **17 propostas**
• 17 propostas ÷ 50% qualificação = **34 reuniões**
• 34 reuniões ÷ 20% conversão = **170 conversas**
• 170 conversas ÷ 25% conexão = **680 ligações/mês**
• 680 ÷ 20 dias úteis = **34 ligações/dia**

---

**🚨 RED FLAGS (Sinais de Alerta):**

❌ Taxa de resposta < 3% → Revise a mensagem
❌ Taxa de no-show > 30% → Melhore a qualificação
❌ Ciclo > média setor → Qualifique melhor
❌ Proposta/Fechamento < 20% → Revise discovery

---

**FERRAMENTAS RECOMENDADAS:**

• **CRM:** HubSpot, Pipedrive, RD Station
• **Cadência:** Outreach, SalesLoft, Meetime
• **Enriquecimento:** Apollo, Lusha, Hunter.io
• **LinkedIn:** Sales Navigator

Quer ajuda para calcular suas metas específicas ou montar um dashboard?`

    } else {
      response = `Entendo sua questão sobre prospecção! Posso ajudá-lo de diversas formas:

**🎯 PRINCIPAIS ÁREAS DE ATUAÇÃO:**

**1. ESTRATÉGIA DE PROSPECÇÃO**
   • Definição de ICP (Ideal Customer Profile)
   • Construção de listas de prospects
   • Escolha de canais (cold call, email, LinkedIn, ABM)
   • Cadências e sequências de follow-up

**2. SCRIPTS E TEMPLATES**
   • Cold calling scripts
   • Email templates personalizados
   • Mensagens LinkedIn/InMail
   • Sequências de nurturing

**3. QUALIFICAÇÃO DE LEADS**
   • Frameworks: BANT, SPIN, MEDDIC
   • Perguntas discovery poderosas
   • Scoring de leads
   • Critérios de passagem SDR→AE

**4. TÉCNICAS DE ABORDAGEM**
   • Tratamento de objeções
   • Técnicas de rapport
   • Storytelling em vendas
   • Social selling no LinkedIn

**5. MÉTRICAS E OTIMIZAÇÃO**
   • KPIs essenciais de prospecção
   • Análise de funil
   • A/B testing de abordagens
   • Metas e planejamento reverso

**💡 COMO POSSO AJUDAR AGORA?**

Me conte mais sobre:
• Seu produto/serviço e mercado-alvo
• Seu principal desafio atual em prospecção
• Canal que você mais utiliza (telefone, email, LinkedIn)
• Métricas atuais (se tiver)

Ou peça algo específico como:
📞 "Crie um script de cold calling para [setor]"
📧 "Template de email para [situação]"
🎯 "Como qualificar leads para [produto]"
📊 "Quais métricas devo acompanhar?"

O que faz mais sentido para você agora?`
    }

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { message: 'Erro ao processar sua mensagem. Por favor, tente novamente.' },
      { status: 500 }
    )
  }
}
