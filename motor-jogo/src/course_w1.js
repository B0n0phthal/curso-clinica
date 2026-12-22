const MODS = {};
MODS.w1 = (function(H){
  const { rnd, pick, f, f2, brl, r2, priceParcela } = H;
  /* banco */
/* ---------- orçamentos reais ---------- */
const QUOTES = [
  { id:'eyer2e', nome:'Retinógrafo A, básico (fornecedor A)', av:28000, n:21, p:1600, tot:33600, first:30, int:30, note:'Exemplo fictício: R$ 28.000 à vista ou 21x de R$ 1.600 (R$ 33.600). 1ª parcela em 30 dias.' },
  { id:'eyer2c', nome:'Retinógrafo A, completo (fornecedor A)', av:37000, n:21, p:2080, tot:43680, first:30, int:30, note:'Exemplo fictício: R$ 37.000 à vista ou 21x de R$ 2.080 (R$ 43.680). 1ª parcela em 30 dias.' },
  { id:'eyer1', nome:'Retinógrafo A, seminovo (fornecedor A)', av:25000, n:10, p:2700, tot:27000, first:30, int:30, note:'Exemplo fictício: R$ 25.000 à vista ou 10x de R$ 2.700 (R$ 27.000). 1ª parcela em 30 dias.' },
  { id:'vwcard', nome:'Cadeira + coluna, cartão 5x (fornecedor B)', av:28000, n:5, p:5890, tot:29450, first:30, int:30, note:'Exemplo fictício: PIX R$ 27.500 + frete R$ 500 = R$ 28.000, contra 5x de R$ 5.890 com frete incluso.' },
  { id:'vw2', nome:'Cadeira + coluna, 2 parcelas (fornecedor B)', av:27500, n:2, p:13970, tot:27940, first:0, int:14, note:'Exemplo fictício: PIX R$ 27.500 ou 2 de R$ 13.970 (no pedido e antes do despacho), com cerca de 2 semanas entre as parcelas.' },
  { id:'eyehome', nome:'Lente 20D, cartão 3x (fornecedor C)', av:2300, n:3, p:775, tot:2325, first:30, int:30, note:'Exemplo fictício: PIX R$ 2.300 ou 3x de R$ 775 (R$ 2.325) no cartão, frete incluso.' }
];

/* ---------- banco de perguntas ---------- */
const BANK = [
  // Nível 1
  { id:'t-hoje', level:1, tags:['tempo'], type:'mc', q:'Por que R$ 1.000 hoje valem mais do que R$ 1.000 daqui a um ano?',
    opts:['Porque hoje eles podem render até lá','Porque a nota se desgasta','Porque o imposto diminui com o tempo','Eles valem exatamente o mesmo'],
    why:'Dinheiro disponível hoje pode ser aplicado ou usado para gerar receita. Esperar tem um custo.' },
  { id:'t-oport', level:1, tags:['tempo'], type:'mc', q:'O que é custo de oportunidade?',
    opts:['O que o dinheiro renderia na melhor alternativa','O desconto do fornecedor','O custo do frete','A taxa da maquininha'],
    why:'Usar um dinheiro numa coisa significa abrir mão do que ele faria em outra.' },
  { id:'p-semjuros', level:1, tags:['parcelamento'], type:'mc', q:'O fornecedor dá desconto à vista e oferece parcelado “sem juros”. O parcelado…',
    opts:['Tem juros embutidos: é o desconto que você deixa de ganhar','Não tem custo nenhum','É sempre mais barato','Só tem custo se você atrasar'],
    why:'Se existe um preço menor à vista, a diferença é o preço de pagar depois.' },
  { id:'pb-def', level:1, tags:['payback'], type:'mc', q:'O que é payback?',
    opts:['O tempo para o equipamento se pagar com a margem que gera','O prazo da garantia','O prazo de entrega','O tempo de depreciação'],
    why:'Payback = investimento total ÷ margem mensal que o equipamento traz.' },
  { id:'c-tco', level:1, tags:['custo'], type:'mc', q:'O custo total de um equipamento inclui…',
    opts:['Preço, frete, instalação, manutenção e tempo parado','Só o preço','Só o preço e a garantia','Só o valor da parcela'],
    why:'O preço é só a entrada. Frete, instalação, deslocamento do técnico e manutenção também saem do seu bolso.' },
  { id:'f-price', level:1, tags:['financiamento'], type:'mc', q:'Na Tabela Price, as parcelas são…',
    opts:['Iguais','Decrescentes','Crescentes','Só de juros'],
    why:'Na Price, todas as parcelas têm o mesmo valor. O que muda é a divisão entre juros e amortização dentro de cada uma.' },

  // Nível 2
  { id:'p-curto', level:2, tags:['parcelamento'], type:'mc', q:'Por que um acréscimo pequeno pode ser uma taxa alta?',
    opts:['Porque o prazo é curto: o mesmo valor em menos tempo vira uma taxa maior por mês','Porque o fornecedor errou a conta','Porque o frete entra na taxa','Isso não acontece'],
    why:'No exemplo do fornecedor B, R$ 440 parecem pouco, mas são cobrados para adiar metade do valor por cerca de 2 semanas. Isso dá perto de 7% ao mês.' },
  { id:'pb-uso', level:2, tags:['payback'], type:'mc', q:'Por que o payback depende mais do uso do que do preço?',
    opts:['Porque a margem mensal vem do número de exames','Porque o preço muda todo mês','Porque a garantia depende do uso','O payback não depende do uso'],
    why:'Equipamento parado não gera margem. Com metade dos exames, o payback dobra.' },
  { id:'comp-justa', level:2, tags:['comparacao'], type:'mc', q:'Por que não basta comparar o preço de dois auto refratores?',
    opts:['Marcas e recursos diferem, além de garantia e assistência técnica','Porque preço não importa','Porque eles são sempre iguais','Porque o frete é sempre o mesmo'],
    why:'Comparação justa é entre itens que entregam a mesma coisa, com garantia e assistência equivalentes.' },
  { id:'caixa-avista', level:2, tags:['caixa','parcelamento'], type:'mc', q:'Quando pagar à vista pode sair caro, mesmo com desconto?',
    opts:['Quando deixa a clínica sem capital de giro','Quando o desconto é grande','Nunca','Quando o fornecedor é grande'],
    why:'Se faltar caixa depois, você vai pagar uma taxa ainda maior (antecipação, cheque especial) para cobrir o buraco.' },
  { id:'dre-equip', level:2, tags:['caixa'], type:'mc', q:'Um equipamento pago à vista aparece inteiro como despesa na DRE do mês?',
    opts:['Não: ele entra aos poucos, como depreciação','Sim, inteiro no mês','Só se for parcelado','Só aparece no balanço do fornecedor'],
    why:'O dinheiro sai de uma vez (CapEx), mas o custo vai para a DRE ao longo da vida útil.' },
  { id:'upgrade', level:2, tags:['comparacao','payback'], type:'mc', q:'Entre um modelo simples e um top, o que você analisa?',
    opts:['A diferença de preço contra a diferença de margem que o top gera','O preço inteiro do top','Só a marca','Só a garantia'],
    why:'O modelo simples você compraria de qualquer jeito. A pergunta é se o extra paga o extra.' },
  { id:'price-juros', level:2, tags:['financiamento'], type:'mc', q:'Na Tabela Price, onde fica a maior parte dos juros?',
    opts:['Nas primeiras parcelas','Nas últimas parcelas','Igual em todas','Só na última'],
    why:'Os juros incidem sobre o saldo devedor, que é maior no começo.' },

  // Nível 3: cálculos
  { id:'g-extra', level:3, tags:['parcelamento'], type:'num', gen(){
    const qq = pick(QUOTES), tot = qq.tot, a = tot - qq.av;
    return { q:'Quanto você paga a mais parcelando?', data:[['Orçamento', qq.nome], ['À vista', brl(qq.av)], ['Parcelado', qq.n + 'x de ' + brl(qq.p)]], ans:a, unit:'reais', tol:Math.max(1, a * 0.005),
      g:[{ p:'Total parcelado (o total do orçamento)', a:tot }, { p:'Total − preço à vista', a:a }],
      hint:'Total parcelado (parcelas × valor) − preço à vista.',
      steps:['Total parcelado: ' + qq.n + ' × ' + f2(qq.p) + ' ≈ ' + brl(tot) + (Math.abs(qq.n * qq.p - tot) > 0.005 ? ' (total do orçamento; a diferença é arredondamento)' : ''), 'A mais: ' + f2(tot) + ' − ' + f2(qq.av) + ' = ' + brl(a)],
      why:'Esse é o preço de pagar depois. O próximo passo é ver quanto isso dá por mês.' };
  }},
  { id:'g-extrapct', level:3, tags:['parcelamento'], type:'num', gen(){
    const qq = pick(QUOTES), tot = qq.tot, a = (tot / qq.av - 1) * 100;
    return { q:'Quanto o parcelado custa a mais, em % do preço à vista?', data:[['Orçamento', qq.nome], ['À vista', brl(qq.av)], ['Total parcelado', brl(tot)]], ans:a, unit:'%', tol:0.1,
      g:[{ p:'Total ÷ preço à vista', a:tot / qq.av, u:'', tol:0.0015 }, { p:'Menos 1, vezes 100', a:a, u:'%' }],
      hint:'(Total parcelado ÷ à vista − 1) × 100.',
      steps:[f2(tot) + ' ÷ ' + f2(qq.av) + ' = ' + f(tot / qq.av, 4), '(' + f(tot / qq.av, 4) + ' − 1) × 100 = ' + f(a, 2) + '%'],
      why:'Atenção: esse % é do prazo todo. Para comparar com o rendimento do seu dinheiro, a taxa precisa ser por mês (use o simulador).' };
  }},
  { id:'g-desc', level:3, tags:['comparacao'], type:'num', gen(){
    const d = pick([['Pacote de consultório 3 (fornecedor D)', 200000, 195000], ['Pacote de consultório 2 (fornecedor D)', 75000, 73500], ['Pacote de consultório 1 (fornecedor D)', 58000, 57000]]);
    const a = (1 - d[2] / d[1]) * 100;
    return { q:'De quantos % é o desconto da “condição especial”?', data:[['Pacote', d[0]], ['Total', brl(d[1])], ['Condição especial', brl(d[2])]], ans:a, unit:'%', tol:0.1,
      g:[{ p:'Condição especial ÷ total', a:d[2] / d[1], u:'', tol:0.0015 }, { p:'1 menos isso, vezes 100', a:a, u:'%' }],
      hint:'(1 − condição especial ÷ total) × 100.',
      steps:[f2(d[2]) + ' ÷ ' + f2(d[1]) + ' = ' + f(d[2] / d[1], 4), '(1 − ' + f(d[2] / d[1], 4) + ') × 100 = ' + f(a, 2) + '%'],
      why:'Desconto em % ajuda a comparar propostas de tamanhos diferentes. Vale pedir para ver se ele aumenta no PIX.' };
  }},
  { id:'g-1x', level:3, tags:['parcelamento','tempo'], type:'num', gen(){
    const A = rnd(4, 100) * 500, r = pick([1, 1.5, 2, 3, 4, 5]), B = A * (1 + r / 100);
    return { q:'Qual é a taxa ao mês de pagar depois?', data:[['À vista', brl(A)], ['Pagando em 30 dias (uma vez só)', brl(B)]], ans:r, unit:'% ao mês', tol:0.1,
      g:[{ p:'Valor em 30 dias ÷ à vista', a:B / A, u:'', tol:0.0015 }, { p:'Menos 1, vezes 100', a:r, u:'% ao mês' }],
      hint:'(Valor em 30 dias ÷ à vista − 1) × 100.',
      steps:[f2(B) + ' ÷ ' + f2(A) + ' = ' + f(B / A, 4), '(' + f(B / A, 4) + ' − 1) × 100 = ' + f(r, 2) + '% ao mês'],
      why:'Com uma parcela só, em 30 dias, a taxa mensal é simplesmente quanto ela é maior que o preço à vista.' };
  }},
  { id:'g-payback', level:3, tags:['payback'], type:'num', gen(){
    const M = pick([1500, 2000, 2500, 3000, 4000, 5000]), mo = pick([6, 8, 10, 12, 15, 18, 20, 24]), I = M * mo;
    return { q:'Qual é o payback?', data:[['Investimento total', brl(I)], ['Margem mensal do equipamento', brl(M)]], ans:mo, unit:'meses', tol:0.1,
      g:[{ p:'Investimento ÷ margem mensal', a:mo, u:'meses' }],
      hint:'Investimento ÷ margem mensal.', steps:[f2(I) + ' ÷ ' + f2(M) + ' = ' + mo + ' meses'],
      why:'Depois disso, a margem do equipamento passa a ser ganho.' };
  }},
  { id:'g-margem', level:3, tags:['payback'], type:'num', gen(){
    const N = pick([20, 30, 40, 50, 60, 80]), P = pick([50, 60, 70, 80, 100, 120]), c = pick([0, 5, 10, 15]), F = pick([0, 100, 150, 200, 300]), a = N * (P - c) - F;
    return { q:'Qual é a margem mensal do equipamento?', data:[['Exames por mês', String(N)], ['Recebido por exame', brl(P)], ['Custo variável por exame', brl(c)], ['Manutenção e fixos por mês', brl(F)]], ans:a, unit:'reais', tol:Math.max(1, a * 0.005),
      g:[{ p:'Margem por exame: recebido − variável', a:P - c }, { p:'Vezes os exames do mês', a:N * (P - c) }, { p:'Menos os fixos do mês', a:a }],
      hint:'Exames × (recebido − custo variável) − fixos.',
      steps:['Margem por exame: ' + P + ' − ' + c + ' = ' + (P - c), N + ' × ' + (P - c) + ' = ' + f(N * (P - c)), f(N * (P - c)) + ' − ' + F + ' = ' + brl(a)],
      why:'Valores fictícios. Use os seus no simulador de payback.' };
  }},
  { id:'g-exames', level:3, tags:['payback'], type:'num', gen(){
    const m = pick([40, 50, 60, 75, 80, 100]), T = pick([6, 10, 12, 18, 24]), ans = rnd(2, 16) * 5, I = m * T * ans;
    return { q:'Quantos exames por mês são necessários para pagar o equipamento nesse prazo?', data:[['Investimento total', brl(I)], ['Margem por exame', brl(m)], ['Prazo desejado', T + ' meses']], ans, unit:'exames/mês', tol:0.5,
      g:[{ p:'Margem necessária por mês: investimento ÷ meses', a:I / T, u:'reais' }, { p:'Esse valor ÷ margem por exame', a:ans }],
      hint:'Investimento ÷ (margem por exame × meses).',
      steps:['Margem necessária por mês: ' + f2(I) + ' ÷ ' + T + ' = ' + brl(I / T), brl(I / T) + ' ÷ ' + f2(m) + ' = ' + ans + ' exames por mês'],
      why:'Compare esse número com a sua agenda real. Se não cabe, o prazo é otimista.' };
  }},
  { id:'g-juros', level:3, tags:['financiamento'], type:'num', gen(){
    const V = pick([20, 30, 40, 50, 60, 80, 100]) * 1000, n = pick([12, 24, 36]), i = pick([1.2, 1.5, 1.8, 2]), p = r2(priceParcela(V, i / 100, n)), a = r2(n * p - V);
    return { q:'Quanto você paga de juros no total?', data:[['Valor financiado', brl(V)], ['Parcelas', n + 'x de ' + brl(p)]], ans:a, unit:'reais', tol:Math.max(1, a * 0.005),
      g:[{ p:'Total pago: parcelas × valor', a:n * p }, { p:'Total − valor financiado', a:a }],
      hint:'Parcelas × valor − valor financiado.',
      steps:[n + ' × ' + f2(p) + ' = ' + brl(n * p), f2(n * p) + ' − ' + f2(V) + ' = ' + brl(a)],
      why:'Taxa usada: ' + f(i) + '% ao mês. Prazo longo derruba a parcela, mas aumenta os juros totais.' };
  }},
  { id:'g-dep', level:3, tags:['caixa'], type:'num', gen(){
    const V = pick([24, 36, 48, 60, 90, 120]) * 1000, y = pick([5, 10]), a = V / (y * 12);
    return { q:'Qual é a depreciação mensal (linear)?', data:[['Valor do equipamento', brl(V)], ['Vida útil (ilustrativa)', y + ' anos']], ans:a, unit:'reais/mês', tol:Math.max(1, a * 0.005),
      g:[{ p:'Meses de vida útil: anos × 12', a:y * 12, u:'meses', tol:0 }, { p:'Valor ÷ meses', a:a }],
      hint:'Valor ÷ (anos × 12).', steps:[f2(V) + ' ÷ (' + y + ' × 12) = ' + brl(a) + ' por mês'],
      why:'Isso vai para a DRE todo mês, mesmo sem sair dinheiro. Para a vida útil correta na contabilidade, confirme com o contador.' };
  }},
  { id:'g-upgrade', level:3, tags:['comparacao','payback'], type:'num', gen(){
    const d = pick([['Pacote de consultório 1', 57000, 'Pacote de consultório 2', 73500], ['Pacote de consultório 2', 73500, 'Pacote de consultório 3', 195000], ['Retinógrafo A, básico', 28000, 'Retinógrafo A, completo', 37000], ['Retinógrafo A, seminovo', 25000, 'Retinógrafo A, básico', 28000]]);
    const E = pick([500, 750, 1000, 1500, 2000, 2500]), diff = d[3] - d[1], a = diff / E;
    return { q:'Em quantos meses a diferença se paga?', data:[[d[0], brl(d[1])], [d[2], brl(d[3])], ['Margem extra do mais caro (fictícia)', brl(E) + '/mês']], ans:a, unit:'meses', tol:Math.max(0.1, a * 0.01),
      g:[{ p:'Diferença de preço', a:diff, u:'reais' }, { p:'Diferença ÷ margem extra por mês', a:a }],
      hint:'(Preço do mais caro − preço do mais simples) ÷ margem extra por mês.',
      steps:['Diferença: ' + f2(d[3]) + ' − ' + f2(d[1]) + ' = ' + brl(diff), f2(diff) + ' ÷ ' + f2(E) + ' = ' + f(a, 1) + ' meses'],
      why:'As propostas podem ter itens diferentes. A margem extra é o quanto o mais caro gera a mais por mês: seja realista nela.' };
  }},
  { id:'g-oport', level:3, tags:['tempo'], type:'num', gen(){
    const V = pick([10000, 20000, 25000, 30000, 50000]), r = pick([0.8, 1, 1.2]), n = pick([3, 6, 12]), a = V * r / 100 * n;
    return { q:'Quanto esse dinheiro renderia, aproximadamente?', data:[['Valor', brl(V)], ['Rendimento', f(r) + '% ao mês'], ['Tempo', n + ' meses']], ans:a, unit:'reais', tol:Math.max(1, a * 0.01),
      g:[{ p:'Rendimento de um mês: valor × taxa', a:V * r / 100 }, { p:'Vezes os meses', a:a }],
      hint:'Valor × taxa × meses (aproximação com juros simples).',
      steps:[f2(V) + ' × ' + f(r) + '% = ' + brl(V * r / 100) + ' por mês', brl(V * r / 100) + ' × ' + n + ' = ' + brl(a)],
      why:'Esse é o custo de oportunidade de pagar à vista. Com juros compostos, o valor real fica um pouco maior.' };
  }},

  // Nível 4
  { id:'d-regra1', level:4, tags:['parcelamento','tempo'], type:'mc', q:'O parcelamento custa 1,6% ao mês e seu dinheiro rende 1% ao mês. A clínica tem caixa de sobra. O que faz mais sentido?',
    opts:['Pagar à vista','Parcelar','Tanto faz','Financiar no banco'],
    why:'Parcelar custa mais do que o seu dinheiro rende. Com caixa sobrando, pagar à vista economiza a diferença.' },
  { id:'d-regra2', level:4, tags:['parcelamento','tempo'], type:'mc', q:'O parcelamento custa 0,5% ao mês e seu dinheiro rende 1% ao mês. O que faz mais sentido?',
    opts:['Parcelar e deixar o dinheiro rendendo','Pagar à vista','Tanto faz','Pagar à vista sempre, por princípio'],
    why:'É o caso da lente do fornecedor C: o cartão em 3x custa cerca de 0,5% ao mês. Seu dinheiro rende mais do que isso.' },
  { id:'d-caixa', level:4, tags:['caixa','parcelamento'], type:'mc', q:'O parcelamento custa 1,6% ao mês. Pagar à vista deixaria a clínica sem capital de giro, e você teria que antecipar recebíveis a 2,5% ao mês. O que faz mais sentido?',
    opts:['Parcelar: a alternativa real custa 2,5%','Pagar à vista e antecipar depois','Pagar à vista: 1,6% é caro','Tanto faz'],
    why:'O que você compara é o custo real de cada caminho. Se pagar à vista força uma antecipação, o custo do à vista vira 2,5% ao mês.' },
  { id:'d-vw2', level:4, tags:['parcelamento'], type:'mc', q:'Fornecedor B: em 2 parcelas, você paga R$ 440 a mais para adiar metade do valor por cerca de 2 semanas. Isso é…',
    opts:['Caro: equivale a perto de 7% ao mês','Barato: é menos de 2% do total','Sem custo','Igual ao cartão em 5x'],
    why:'O valor é pequeno, mas o prazo é muito curto. Se tiver o dinheiro, o PIX é bem melhor que as 2 parcelas.' },
  { id:'d-ocioso', level:4, tags:['payback'], type:'mc', q:'Dois equipamentos iguais, com a mesma margem por exame. Um faz 60 exames por mês, o outro 15. O payback do segundo é…',
    opts:['4 vezes maior','Igual','Menor','A metade'],
    why:'60 ÷ 15 = 4. Um quarto da margem mensal significa quatro vezes mais tempo para se pagar.' },
  { id:'d-garantia', level:4, tags:['payback','custo'], type:'mc', q:'O payback estimado é de 30 meses e a garantia é de 12. O que considerar?',
    opts:['O custo de manutenção depois da garantia e o risco de parar','Nada: só o payback importa','Só o preço','Trocar o equipamento no mês 12'],
    why:'Depois da garantia, conserto e deslocamento do técnico são seus. Coloque uma reserva de manutenção no cálculo.' },
  { id:'d-comparar', level:4, tags:['comparacao'], type:'mc', q:'Um auto refrator custa R$ 25.000 e outro, de outra marca, R$ 48.000. Antes de escolher pelo preço, o que conferir?',
    opts:['Recursos, garantia, assistência na região e confiabilidade','Só o prazo de entrega','Só a cor','Nada: o mais barato sempre ganha'],
    why:'Valores ilustrativos de duas marcas. São produtos diferentes: compare o que cada um entrega, não só o preço.' },
  { id:'d-primeiro', level:4, tags:['comparacao','caixa'], type:'mc', q:'Com dinheiro limitado, o que comprar primeiro (Pareto)?',
    opts:['O que é indispensável para atender e gera receita todo dia','O mais caro','O que tem mais desconto','O de marca mais conhecida'],
    why:'Primeiro o que destrava a agenda. O que é raro ou opcional pode esperar ou ser encaminhado.' },

  // Nível 5
  { id:'e-socio', level:5, tags:['parcelamento'], type:'free', q:'Explique para o seu sócio, em 3 frases, por que “parcelado sem juros” pode ter juros.',
    model:'Se o fornecedor dá desconto à vista, o parcelado custa a diferença. Essa diferença, dividida pelo tempo, vira uma taxa por mês. Se essa taxa for maior do que o nosso dinheiro rende, sai mais barato pagar à vista.',
    crit:['Liga o juro ao desconto à vista','Transforma a diferença em taxa por mês','Compara com o rendimento do dinheiro ou com o caixa'] },
  { id:'e-criterio', level:5, tags:['comparacao'], type:'free', q:'Monte 3 critérios para escolher entre dois retinógrafos.',
    model:'1) Custo total e forma de pagamento (taxa implícita, frete, instalação). 2) Payback com o número de exames que a agenda comporta. 3) Qualidade, garantia e assistência técnica na região.',
    crit:['Um critério de custo total ou de pagamento','Um critério de uso ou payback','Um critério de qualidade, garantia ou assistência'] },
  { id:'e-payback', level:5, tags:['payback'], type:'free', q:'Com números reais, escreva a conta do payback de um equipamento que você está cotando.',
    model:'Payback = (preço + frete + instalação) ÷ (exames por mês × (recebido − custo variável) − manutenção mensal).',
    crit:['Usa o investimento total, não só o preço','Usa margem, não faturamento','Usa um volume de exames que cabe na agenda'] },
  { id:'e-decisao', level:5, tags:['parcelamento','caixa'], type:'free', q:'Escolha um orçamento real e decida: à vista ou parcelado? Justifique.',
    model:'Exemplo: retinógrafo A, básico. O parcelado custa cerca de 1,7% ao mês, acima do que o dinheiro rende. Pagaria à vista se isso não comprometer o capital de giro da abertura; se comprometer, parcelaria.',
    crit:['Cita a taxa por mês do parcelamento','Compara com o rendimento do dinheiro','Considera o caixa da clínica'] }
];
BANK.forEach(q => { if (q.type === 'mc') q.a = 0; });


  /* roteiros guiados */
const GUIDE = {
  't-hoje': { ill:'Dinheiro tem preço no tempo', steps:['O que você pode fazer com R$ 1.000 hoje que não pode com R$ 1.000 daqui a um ano?', 'Aplicar e fazer render até lá.'] },
  't-oport': { ill:'Custo de oportunidade', steps:['Usar o dinheiro numa coisa impede de usá-lo em outra.', 'O custo é o que a outra opção renderia.'] },
  'p-semjuros': { ill:'“Sem juros” com desconto à vista tem juros', steps:['Compare os dois preços.', 'A diferença é o preço de pagar depois.'] },
  'pb-def': { ill:'Payback', steps:['Pense no investimento como uma dívida que a margem do equipamento vai pagando.', 'Quantos meses até quitar?'] },
  'c-tco': { ill:'Custo total de posse', steps:['Pense no iceberg: o preço é só a ponta.', 'O que fica embaixo da água?'] },
  'f-price': { ill:'Financiamento (Tabela Price)', steps:['Olhe as barras do desenho: a altura de cada parcela muda?'] },
  'p-curto': { ill:'Prazo curto, taxa alta', steps:['A taxa mensal é o acréscimo espalhado pelo tempo.', 'Mesmo acréscimo em menos tempo: a taxa por mês sobe ou desce?'] },
  'pb-uso': { ill:'Equipamento parado não se paga', steps:['De onde vem a margem do equipamento?', 'Do número de exames. Menos exames, menos margem por mês.'] },
  'comp-justa': { ill:'Comparação justa', steps:['Os dois aparelhos fazem exatamente a mesma coisa?', 'E a garantia e a assistência na região são iguais?'] },
  'caixa-avista': { ill:'Mas cuidado com o caixa', steps:['Depois de pagar à vista, sobra caixa para o giro?', 'Se faltar, quanto custa tapar o buraco?'] },
  'dre-equip': { ill:'Depreciação', steps:['O equipamento dura anos.', 'O custo dele vai para a DRE de uma vez ou aos poucos?'] },
  'upgrade': { ill:'Upgrade: pague pela diferença', steps:['O modelo simples você compraria de qualquer jeito?', 'Então a pergunta é só sobre a diferença.'] },
  'price-juros': { ill:'Financiamento (Tabela Price)', steps:['Os juros incidem sobre o saldo devedor.', 'Quando o saldo é maior: no começo ou no fim?'] },
  'd-regra1': { ill:'A regra de decisão', steps:['Qual é maior: o custo do parcelamento ou o rendimento?', 'Com caixa sobrando, use o dinheiro mais barato.'] },
  'd-regra2': { ill:'A regra de decisão', steps:['Qual é maior: o custo do parcelamento ou o rendimento?', 'Se o fornecedor cobra menos que o seu dinheiro rende, quem deve ficar com o seu dinheiro?'] },
  'd-caixa': { ill:'Mas cuidado com o caixa', steps:['Se pagar à vista, você vai precisar antecipar recebíveis.', 'Compare o parcelamento com a antecipação, não com o rendimento.'] },
  'd-vw2': { ill:'Prazo curto, taxa alta', steps:['R$ 440 para adiar quanto tempo?', 'Cerca de 2 semanas. Transforme em taxa por mês.'] },
  'd-ocioso': { ill:'Equipamento parado não se paga', steps:['60 ÷ 15 = ?', 'Com um quarto da margem por mês, o que acontece com os meses para pagar?'] },
  'd-garantia': { ill:'Custo total de posse', steps:['O que acontece com os consertos depois do mês 12?', 'Eles entram no custo total.'] },
  'd-comparar': { ill:'Comparação justa', steps:['São marcas e modelos diferentes.', 'O que, além do preço, muda o valor do aparelho para você?'] },
  'd-primeiro': { ill:'Payback', steps:['Pareto: o que destrava a agenda todo dia?', 'O que é raro pode esperar ou ser encaminhado.'] },
  'e-socio': { ill:'“Sem juros” com desconto à vista tem juros' }, 'e-criterio': { ill:'Comparação justa' }, 'e-payback': { ill:'Payback' }, 'e-decisao': { ill:'A regra de decisão' },
  'g-extra': { ill:'“Sem juros” com desconto à vista tem juros' }, 'g-extrapct': { ill:'“Sem juros” com desconto à vista tem juros' }, 'g-desc': { ill:'Comparação justa' },
  'g-1x': { ill:'Prazo curto, taxa alta' }, 'g-payback': { ill:'Payback' }, 'g-margem': { ill:'Margem por exame' }, 'g-exames': { ill:'Equipamento parado não se paga' },
  'g-juros': { ill:'Financiamento (Tabela Price)' }, 'g-dep': { ill:'Depreciação' }, 'g-upgrade': { ill:'Upgrade: pague pela diferença' }, 'g-oport': { ill:'Custo de oportunidade' }
};
  /* ilustrações do módulo */
const ILL = {
  'Dinheiro tem preço no tempo': () => IL.stack([{ l:'Hoje', r:'R$ 1.000', segs:[{ v:1000, c:'water', l:'valor de hoje', in:'1.000' }] }, { l:'Em 12 meses, rendendo 1% ao mês', r:'≈ R$ 1.127', segs:[{ v:1000, c:'water', l:'valor de hoje', in:'1.000' }, { v:127, c:'ok', l:'rendimento' }] }], 'Mil reais hoje viram cerca de 1.127 em um ano'),
  'Custo de oportunidade': () => IL.fork({ src:'R$ 28.000|hoje', a:{ l:'Equipamento|à vista' }, b:{ l:'Aplicação|≈ +R$ 280/mês', c:'oksoft' }, mid:'ou' }, 'O mesmo dinheiro pode ir para o equipamento ou para a aplicação'),
  '“Sem juros” com desconto à vista tem juros': () => IL.stack([{ l:'À vista', r:'R$ 28.000', segs:[{ v:28000, c:'water', l:'preço', in:'28.000' }] }, { l:'Em 21x', r:'R$ 33.600', segs:[{ v:28000, c:'water', l:'preço', in:'28.000' }, { v:5600, c:'bad', l:'juros embutidos', in:'+5.600' }] }], 'Exemplo: o parcelado tem 5,6 mil de juros embutidos', { note:'≈ 1,7% ao mês' }),
  'Prazo curto, taxa alta': () => IL.timeline({ max:30, ticks:[0, 14, 30], marks:[{ d:0, l:'1ª parte' }, { d:14, l:'2ª parte' }], spans:[{ a:0, b:14, l:'+R$ 440 em ~14 dias ≈ 7% ao mês', c:'bad', row:0 }, { a:0, b:30, l:'os mesmos R$ 440 em 30 dias ≈ 3,2% ao mês', c:'amber', row:1 }] }, 'O mesmo acréscimo em menos tempo vira uma taxa mensal maior'),
  'A regra de decisão': () => IL.ruler([{ l:'Retinógrafo A, básico', rate:1.7, yld:1, v:'→ pague à vista' }, { l:'Lente 20D (fornecedor C)', rate:0.54, yld:1, v:'→ parcele' }], 'Régua: compare a taxa do parcelamento com o rendimento do seu dinheiro'),
  'Mas cuidado com o caixa': () => IL.bars([{ l:'Caixa|hoje', v:60, c:'water', top:'R$ 60 mil' }, { l:'Depois de|pagar à vista', v:20, c:'bad', top:'R$ 20 mil' }], 'Pagar à vista pode deixar o caixa abaixo do mínimo para o giro', { hline:{ v:35, l:'mínimo para o giro' }, title:'Exemplo ilustrativo' }),
  'Payback': () => IL.lines({ xmax:18, ymax:47000, series:[{ pts:[[0, 30000], [18, 30000]], c:'ink', dash:true, l:'investimento: R$ 30 mil', lpos:'start' }, { pts:[[0, 0], [18, 45000]], c:'water', l:'margem acumulada' }], marks:[{ x:12, y:30000, l:'mês 12: se pagou', a:'start', dx:10, dy:22 }], xl:'meses' }, 'Payback: a margem acumulada cruza o investimento no mês 12'),
  'Margem por exame': () => IL.stack([{ l:'Cada exame: R$ 70', segs:[{ v:5, c:'bad', l:'custo variável: R$ 5' }, { v:65, c:'ok', l:'margem: R$ 65', in:'R$ 65' }] }], 'Cada exame de 70 deixa 65 de margem', { note:'40 exames × R$ 65 − R$ 150 de manutenção|= R$ 2.450 por mês' }),
  'Equipamento parado não se paga': () => IL.bars([{ l:'60 exames|por mês', v:5, c:'ok', top:'5 meses' }, { l:'15 exames|por mês', v:20, c:'bad', top:'20 meses' }], 'Com um quarto do uso, o payback fica quatro vezes maior', { title:'Payback de R$ 18 mil, margem de R$ 60 por exame' }),
  'Custo total de posse': () => IL.iceberg({ top:'preço', below:['frete', 'instalação', 'técnico (viagem)', 'manutenção', 'peças', 'tempo parado'] }, 'Iceberg: o preço é a ponta; frete, instalação, técnico, manutenção, peças e tempo parado ficam abaixo'),
  'Comparação justa': () => IL.bars([{ l:'Fornec. D|frete à parte', v:2000, c:'water', top:'2.000' }, { l:'Fornec. C|PIX c/ frete', v:2300, c:'water', top:'2.300' }, { l:'Fornec. E|outra marca', v:3000, c:'amber', top:'3.000' }], 'Lente 20D em três fornecedores', { title:'Lente 20D: mesma função, condições diferentes' }),
  'Upgrade: pague pela diferença': () => IL.stack([{ l:'Modelo básico', r:'R$ 28.000', segs:[{ v:28000, c:'water', l:'base comum', in:'28.000' }] }, { l:'Modelo completo', r:'R$ 37.000', segs:[{ v:28000, c:'soft-strong', l:'base comum' }, { v:9000, c:'amber', l:'a diferença' }] }], 'Compare só a diferença de 9 mil', { note:'Os extras geram R$ 9.000 de margem?' }),
  'Financiamento (Tabela Price)': () => IL.price(30000, 0.02, 24, 'Tabela Price: parcelas iguais; os juros diminuem e a amortização aumenta'),
  'Depreciação': () => IL.lines({ xmax:10, ymax:66000, series:[{ pts:[[0, 60000], [10, 0]], c:'amber' }], marks:[{ x:5, y:30000, l:'perde R$ 500|por mês', a:'start', dx:10, dy:-4 }], xl:'anos', yl:'valor no balanço: R$ 60 mil → 0' }, 'O valor do equipamento cai em linha reta ao longo de 10 anos')
};

  /* cartões do Aprender */
const LEARN = [
  { tag:'tempo', t:'Dinheiro tem preço no tempo', frase:'R$ 1.000 hoje valem mais do que R$ 1.000 daqui a um ano, porque hoje eles podem render.', ana:'Dinheiro hoje é uma semente. Daqui a um ano, é a semente mais o que ela cresceu.', conta:'Rendendo 1% ao mês, 1.000 hoje viram cerca de 1.127 em 12 meses (juros compostos).' },
  { tag:'tempo', t:'Custo de oportunidade', frase:'O custo de usar um dinheiro é o que ele renderia na melhor alternativa.', ana:'Aceitar um plantão é recusar outro. O custo do plantão escolhido inclui o que você deixou de ganhar no outro.', conta:'Pagar R$ 28.000 à vista, com o dinheiro rendendo 1% ao mês, “custa” cerca de R$ 280 por mês de rendimento perdido.' },
  { tag:'parcelamento', t:'“Sem juros” com desconto à vista tem juros', frase:'Se existe um preço menor à vista, a diferença é o juro de pagar depois.', ana:'É o frete grátis embutido no preço: o custo não sumiu, só mudou de lugar.', conta:'Exemplo: R$ 28.000 à vista ou 21x de R$ 1.600 (R$ 33.600). São R$ 5.600 a mais, cerca de 1,7% ao mês (com a 1ª parcela em 30 dias).' },
  { tag:'parcelamento', t:'Prazo curto, taxa alta', frase:'Um acréscimo pequeno em pouco tempo pode ser uma taxa enorme.', ana:'Pagar R$ 10 para adiar por um dia um boleto de R$ 100 parece pouco, mas é 10% em um dia.', conta:'Exemplo: em 2 parcelas, R$ 440 a mais para adiar metade do valor por cerca de 2 semanas. Isso dá perto de 7% ao mês.' },
  { tag:'parcelamento', t:'A regra de decisão', frase:'Taxa do parcelamento acima do que o seu dinheiro rende: pague à vista. Abaixo: parcele e deixe o dinheiro rendendo.', ana:'É comparar dois empréstimos: o do fornecedor e o do seu próprio dinheiro.', conta:'Exemplo de lente: cartão em 3x custa cerca de 0,5% ao mês. Se o seu dinheiro rende 1% ao mês, parcelar sai mais barato.' },
  { tag:'caixa', t:'Mas cuidado com o caixa', frase:'Pagar à vista só compensa se não deixar a clínica sem capital de giro.', ana:'Não esvazie a banheira para comprar a torneira.', conta:'Se pagar à vista obrigar você a antecipar recebíveis depois, compare o parcelamento com a taxa da antecipação, não com o rendimento.' },
  { tag:'payback', t:'Payback', frase:'Quantos meses o equipamento leva para devolver o que custou.', ana:'É o tempo que uma árvore leva para devolver em frutos o preço da muda.', conta:'Investimento de R$ 30.000 ÷ margem de R$ 2.500 por mês = 12 meses.' },
  { tag:'payback', t:'Margem por exame', frase:'Cada exame devolve o que você recebe menos o custo variável dele. Vezes o volume, vira a margem do mês.', ana:'Uma torneira pingando: o que enche o balde é gota × tempo aberta.', conta:'Exemplo fictício: 40 exames × (70 − 5) = 2.600, menos 150 de manutenção = 2.450 por mês.' },
  { tag:'payback', t:'Equipamento parado não se paga', frase:'O payback depende mais do uso do que do preço.', ana:'Um carro caro parado na garagem custa mais por quilômetro do que um popular rodando.', conta:'Mesmo equipamento e mesma margem por exame: com 15 exames por mês, o payback é 4 vezes maior do que com 60.' },
  { tag:'custo', t:'Custo total de posse', frase:'O preço é só o começo: frete, instalação, deslocamento do técnico, manutenção, peças de desgaste e o tempo parado.', ana:'Impressora barata, cartucho caro.', conta:'Exemplo comum: frete de R$ 500 à parte, e o deslocamento, a hospedagem e a alimentação da equipe de instalação ficam por conta do cliente.' },
  { tag:'comparacao', t:'Comparação justa', frase:'Só compare preço entre itens que fazem a mesma coisa, com garantia e assistência equivalentes.', ana:'Comparar refrator manual com digital pelo preço é comparar bicicleta com moto.', conta:'Exemplo de lente 20D: R$ 2.000 (fornecedor D, frete à parte), R$ 2.300 no PIX (fornecedor C, frete incluso), R$ 3.000 (fornecedor E, outra marca). Confira marca e condições antes.' },
  { tag:'comparacao', t:'Upgrade: pague pela diferença', frase:'Entre um modelo simples e um top, analise só a diferença: quanto custa a mais e quanto gera a mais.', ana:'Trocar a econômica pela executiva: a pergunta é se o extra vale a diferença, não o preço inteiro da passagem.', conta:'Modelo completo − modelo básico = R$ 9.000 à vista. O que o completo faz a mais gera essa margem num prazo razoável?' },
  { tag:'financiamento', t:'Financiamento (Tabela Price)', frase:'Parcelas iguais. No começo, a parcela é quase toda juros; no fim, quase toda o valor emprestado.', ana:'Pagar uma escada rolante que sobe devagar no começo e acelera no fim.', conta:'Juros totais = parcela × número de parcelas − valor financiado.' },
  { tag:'caixa', t:'Depreciação', frase:'Na DRE, o equipamento vira despesa aos poucos, ao longo da vida útil. O dinheiro já saiu de uma vez.', ana:'É dividir o custo de uma viagem pelos dias que você aproveitou.', conta:'Ilustrativo: R$ 60.000 ÷ 10 anos = R$ 500 por mês. A vida útil correta, confirme com o contador.' }
];
  const TAGS = { tempo: 'Valor do dinheiro', parcelamento: 'Parcelamento', payback: 'Payback', custo: 'Custo total', comparacao: 'Comparar opções', financiamento: 'Financiamento', caixa: 'Caixa e DRE' };
  return { BANK, GUIDE, ILL, LEARN, TAGS, QUOTES };
})(H);
