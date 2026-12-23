/* =====================================================================
   TEMA — tudo o que muda de um jogo para outro fica neste arquivo
   (nome, mascote, regiões, chefes, falas, lições-resumo e ajustes de texto).
   O motor (game.js, game.css, page.js, sw.js) não precisa ser editado.
   Veja GUIA-NOVO-TEMA.md.
   ===================================================================== */
const TEMA = {
  nome:'Gestor',                 // nome curto do app (ícone e título)
  subtitulo:'a jornada',         // abaixo do nome, no topo
  mascote:'Lino',                // nome do mascote
  app:'jogo-gestor',             // id do app no arquivo de progresso
  ls:'jogo-gestor-v1',           // chave do localStorage (mude em cada jogo novo!)
  semanas:['w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7'],   // módulos de conteúdo (MODS.wN) = regiões r1..r7
  titulo:'Gestor em formação',   // título do herói na aba Herói
  cache:'jogo-gestor-',          // prefixo do cache offline (deve ser igual a PFX em sw.js)
  sobre:'Parte B + lições do projeto paralelo ao curso “Gestão financeira da clínica”. As perguntas vêm das semanas 1 a 7 do curso, com valores fictícios. O progresso do jogo é separado do progresso do curso. Feito com IA e sem revisão de especialista: confirme decisões reais com o seu contador.',
  intro:'Oi! Eu sou o <strong>Lino</strong>, e lince enxerga longe. Vou te ajudar a ver os números da clínica com olhos de lince. Comece pela <strong>Clareira das Ideias</strong>.',  // 1ª fala do mascote (HTML),
  /* ROTEIRO — falas do mascote na tela do mapa (aceitam HTML). As funções recebem textos já formatados. */
  falas:{
    cura:'O chefe venceu desta vez, mas faz parte. Faça o <strong>treino de cura</strong>: refazer os erros é o que deixa você mais forte.',
    meta:dias => 'Meta de hoje cumprida! Sua sequência está em <strong>' + dias + '</strong>. Se quiser, ainda dá para treinar mais.',
    revisoes:n => 'Tem <strong>' + n + '</strong>. Sem treino, o atributo perde força. A Patrulha leva uns 3 minutos.',
    fim:'Você conquistou as 7 regiões! As Terras em névoa chegam nas próximas partes. Até lá, mantenha a Patrulha diária.',
    fimCurto:'Você conquistou as 7 regiões! As Terras em névoa chegam nas próximas partes.',
    chefeAcordou:(regiao, chefe) => 'O chefe de <strong>' + regiao + '</strong> acordou: <strong>' + chefe + '</strong>. Você está pronto. Os corações só contam contra ele.',
    faltam:(resp, dias) => 'Faltam ' + resp + ' para manter a sequência de ' + dias + '.',
    novaRegiao:(regiao, fase) => 'Nova região liberada: <strong>' + regiao + '</strong>. Comece pela fase 1, <strong>' + fase + '</strong>.',
    proxima:regiao => 'A próxima região, ' + regiao + ', foi liberada!',
    acertoCritico:['Crítico!', 'Na mosca!', 'Olho de lince!'],   // títulos de acerto sem dica
    tresEstrelas:'Tudo sem ajuda: olho de lince!',
    padrao:'Cada fase leva uns 3 minutos. Errar nas fases não custa nada: é treino.'
  },
  /* MAPA — regiões futuras mostradas em "névoa" no fim do mapa */
  nevoa:{ titulo:'Terras em névoa', texto:'10 regiões em construção: marketing, sociedade, impostos, convênios, pessoas, processos, estratégia, experiência do paciente, jurídico e negociação.' },
  /* MÉTODO RÁPIDO — título e subtítulo da ficha de bolso (os passos ficam em METHOD) */
  metodo:{ titulo:'Método rápido do gestor', sub:'Ficha de bolso: um passo por região. Cada passo abre quando você vence o chefe dela.' },
  /* TERMOS — vocabulário do mapa (ex.: Região→Capítulo, Fase→Lançamento, Chefe→Auditor) */
  termos:{ regiao:'Região', fase:'Fase', chefe:'Chefe' },
  /* CORES — troque as cores do app (claro e escuro). Chaves: bg, bg-2, surface, surface-2, ink, muted, line,
     water, on-water, water-soft, water-deep (cor principal), amber, amber-soft, gold, gold-deep, ok, bad, boss, boss-soft, link.
     Só as chaves informadas mudam; formato #RRGGBB. Vazio = cores do Gestor. */
  cores:{ claro:{}, escuro:{} },
  /* MAPA — como o mapa é construído.
     layout: 'zigzag' (trilha em S), 'reta' (coluna), 'serpente' (esquerda-direita) ou 'grade' (2 colunas)
     nos: 'circulo', 'quadrado' ou 'folha'; trilha: true liga as fases com uma linha pontilhada
     iconeFase: ícone das fases ainda não feitas (star, eye, funnel, layers, tag, cycle, cal, gauge, map, user…)
     regioes: cor (#RRGGBB) e cenário (nome em cenas) de cada região; sem entrada = região neutra
     cenas: desenhos decorativos do topo de cada região (funções que recebem a cor e devolvem SVG 320×130) */
  mapa:{
    layout:'zigzag', nos:'circulo', trilha:false, iconeFase:'star',
    // cena animada pronta: vale, pantano, torre, mercado, fortaleza, abismo, observatorio (em fx.js). Ex. com cor: r1:{ cor:'#2F6EA5', cena:'ondas' }
    regioes:{ r1:{ cena:'vale' }, r2:{ cena:'pantano' }, r3:{ cena:'torre' }, r4:{ cena:'mercado' }, r5:{ cena:'fortaleza' }, r6:{ cena:'abismo' }, r7:{ cena:'observatorio' } },
    cenas:{
      ondas:c => '<svg viewBox="0 0 320 130" preserveAspectRatio="none"><path d="M0 90 Q40 70 80 90 T160 90 T240 90 T320 90 V130 H0Z" fill="' + c + '"/><path d="M0 70 Q40 50 80 70 T160 70 T240 70 T320 70" fill="none" stroke="' + c + '" stroke-width="4"/></svg>',
      montanhas:c => '<svg viewBox="0 0 320 130" preserveAspectRatio="none"><path d="M0 130 L50 60 L90 100 L150 30 L210 105 L260 55 L320 120 V130Z" fill="' + c + '"/></svg>',
      pontos:c => '<svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice">' + Array.from({ length:40 }, (_, n) => '<circle cx="' + (12 + (n % 10) * 32) + '" cy="' + (18 + Math.floor(n / 10) * 30) + '" r="' + (3 + (n * 7) % 4) + '" fill="' + c + '"/>').join('') + '</svg>',
      grade:c => '<svg viewBox="0 0 320 130" preserveAspectRatio="none">' + Array.from({ length:9 }, (_, n) => '<path d="M' + (n * 40) + ' 0V130" stroke="' + c + '" stroke-width="2"/>').join('') + Array.from({ length:4 }, (_, n) => '<path d="M0 ' + (n * 36) + 'H320" stroke="' + c + '" stroke-width="2"/>').join('') + '</svg>',
      folhas:c => '<svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice">' + Array.from({ length:9 }, (_, n) => '<path d="M' + (20 + n * 36) + ' ' + (110 - (n % 3) * 30) + ' q14 -30 0 -52 q-14 22 0 52z" fill="' + c + '"/>').join('') + '</svg>'
    }
  }
};

/* trocas de texto (valem para perguntas fixas e geradas, em todas as semanas): referências a coisas que o jogador não vê aqui */
const FIXES = [
  [' (use o simulador)', ''],
  [' Use os seus no simulador de payback.', ' No curso, o simulador de payback usa os seus números.'],
  ['É o tema da semana 3.', 'O próximo passo é a margem de cada atendimento.'],
  ['Liga as semanas: a depreciação (semana 1) não sai do bolso', 'Liga duas ideias: a depreciação não sai do bolso']
];

/* ajustes do jogo: textos que no curso dependem de dados ou desenhos que o jogador não vê aqui */
const TXT = {
  'w1:p-curto':{ why:'Por exemplo: R$ 440 a mais para adiar R$ 14.000 (metade de um pedido de R$ 28.000) por cerca de 2 semanas parecem pouco, mas dão perto de 7% ao mês.' },
  'w1:d-vw2':{ q:'Em um pedido de R$ 28.000, você paga R$ 440 a mais para parcelar em 2 vezes: metade (R$ 14.000) fica para daqui a cerca de 2 semanas. Isso é…' },
  'w1:pb-uso':{ q:'Por que o payback depende tanto do uso do equipamento?' },
  'w1:d-regra2':{ why:'Por exemplo: uma lente de R$ 2.300 em 3x de R$ 775 custa cerca de 0,5% ao mês de acréscimo. Seu dinheiro rende mais do que isso.' },
  'w2:r-ncg':{ why:'Do capital de giro: o dinheiro preso na operação, menos o que o fornecedor financia.' },
  'w2:r-payback':{ why:'Do Vale dos Equipamentos: quantos meses o equipamento leva para se pagar.' },
  'w7:t-hora':{ why:'Consulta: 3 por hora × 300 = 900. Exame: 6 por hora × 200 = 1.200. Compare também a margem, não só a receita.' }
};

/* dicas que, no curso, apontam para um desenho que o jogador ainda não viu */
const HINT = {
  'w1:f-price':'Pense num carnê de loja: o valor que chega em cada boleto muda de mês para mês?',
  'w3:alav':'Imagine uma clínica com custo fixo muito alto: o que acontece com o resultado quando a agenda enche? E quando esvazia?',
  'w5:e-ebitda':'Pense na DRE de cima para baixo: o EBITDA é o resultado da operação. O que ainda não foi descontado dele?',
  /* dicas do curso que repetiam trechos da alternativa certa */
  'w5:n-pl':'Imagine vender tudo e quitar as dívidas: de quem é o dinheiro que sobra?',
  'w6:f-cenario':'Compare os três cenários: qual deles testa se o plano sobrevive a um mês ruim?'
};

const PH = (a, b, c, d) => [{ n:1, t:a, s:'lembrar', lv:[1] }, { n:2, t:b, s:'entender', lv:[2] }, { n:3, t:c, s:'calcular', lv:[3] }, { n:4, t:d, s:'decidir', lv:[4] }];
const REGIONS = [
  { id:'r1', art:'o', name:'Vale dos Equipamentos', attr:'Visão de investimento', ic:'eye', boss:'O Parcelamento com Juros Escondidos', ready:true,
    lesson:'“sem juros” com desconto à vista tem juros. Compare sempre a taxa do parcelamento com o que o seu dinheiro rende.',
    phases:PH('Clareira das Ideias', 'Ponte do Entendimento', 'Mina dos Cálculos', 'Encruzilhada das Decisões') },
  { id:'r2', art:'o', name:'Pântano dos Custos', attr:'Controle de custos', ic:'funnel', boss:'O Custo Fantasma', ready:true,
    lesson:'custo fixo existe com a agenda cheia ou vazia: conheça cada linha.',
    phases:PH('Beira do Lodo', 'Passarela dos Degraus', 'Charco das Contas', 'Ilha das Decisões') },
  { id:'r3', art:'a', name:'Torre da Margem', attr:'Margem', ic:'layers', boss:'O Desconto Devorador', ready:true,
    lesson:'desconto sai da margem, não do preço: pequenos descontos exigem muito mais volume.',
    phases:PH('Portão da Torre', 'Escada do Equilíbrio', 'Sala dos Cálculos', 'Mirante das Decisões') },
  { id:'r4', art:'o', name:'Mercado dos Preços', attr:'Preço', ic:'tag', boss:'A Tabela Congelada', ready:true,
    lesson:'imposto e cartão saem do preço: divida por (1 − %), não some.',
    phases:PH('Praça das Etiquetas', 'Banca do Markup', 'Balcão dos Cálculos', 'Leilão das Decisões') },
  { id:'r5', art:'a', name:'Fortaleza do Caixa', attr:'Capital de giro', ic:'cycle', boss:'A Banheira Furada', ready:true,
    lesson:'lucro não é caixa: a NCG prende dinheiro em recebíveis e estoque.',
    phases:PH('Ponte do Fosso', 'Muralha dos Prazos', 'Cofre dos Cálculos', 'Salão das Decisões') },
  { id:'r6', art:'o', name:'Abismo de Dezembro', attr:'Previsão de caixa', ic:'cal', boss:'O Dezembro Sem Fundo', ready:true,
    lesson:'projete 13 semanas: o que decide é o ponto mais baixo do caixa.',
    phases:PH('Beira do Abismo', 'Ponte das Semanas', 'Poço dos Cálculos', 'Farol das Decisões') },
  { id:'r7', art:'o', name:'Observatório', attr:'Leitura de indicadores', ic:'gauge', boss:'O Painel Enganador', ready:true,
    lesson:'indicador sozinho engana: compare com meta, tendência e o motivo.',
    phases:PH('Sala dos Mostradores', 'Lente do Entendimento', 'Mesa dos Cálculos', 'Cúpula das Decisões') }
];

const TAUNT = {
  r1:{
    start:['Sem juros! Só 21 parcelas de amizade… hehe.', 'Pague depois, pague mais. Quer dizer… pague tranquilo!', 'Desconto à vista? Nunca ouvi falar.'],
    hit:['Ai! Você comparou com o preço à vista!', 'Argh! Descobriu a taxa por mês!', 'Nããão! Você olhou o custo total!'],
    attack:['Juros escondidos! −1 coração.', 'Caiu no “sem juros”! −1 coração.', 'Parcela pequena, conta grande! −1 coração.'] },
  r2:{
    start:['Buuu! Sou o custo que ninguém vê.', 'Agenda vazia? Eu continuo aqui, assombrando.', 'Você me esqueceu na lista… hehe.'],
    hit:['Ai! Você me achou na lista de custos!', 'Argh! Pôs meu nome na conta!', 'Nããão! Agora todo mundo me vê!'],
    attack:['Custo escondido! −1 coração.', 'Fixo que ficou de fora! −1 coração.', 'Buuu! Você esqueceu de mim! −1 coração.'] },
  r3:{
    start:['Só 5% de desconto, quem vai reparar? Nham!', 'Desconto sai do preço, né? Hehe… nham.', 'Adoro pequenos descontos. Comem tanto!'],
    hit:['Ai! Você calculou o volume extra!', 'Argh! Olhou a margem, não o preço!', 'Nããão! Meu desconto não cabe na conta!'],
    attack:['Nham! O desconto devorou a margem! −1 coração.', 'Mordida de 20%! −1 coração.', 'Cadê o volume extra? −1 coração.'] },
  r4:{
    start:['Meu preço não muda nunca. Brrr!', 'Imposto? Somo uns pontinhos e pronto. Brrr!', 'Reajuste? Deixei no congelador.'],
    hit:['Ai! Você dividiu por (1 − %)!', 'Argh! Descongelou meu preço!', 'Nããão! Você olhou o custo novo!'],
    attack:['Preço parado! −1 coração.', 'Somou o imposto em vez de dividir! −1 coração.', 'Brrr! Margem congelada! −1 coração.'] },
  r5:{
    start:['Pliiim, plim… você ouve o ralo?', 'Lucro no papel, caixa no ralo. Glub!', 'Receber só daqui a 60 dias? Relaxa… glub.'],
    hit:['Ai! Você tampou o ralo!', 'Argh! Calculou a NCG!', 'Nããão! Olhou o prazo de recebimento!'],
    attack:['Glub! O caixa vazou! −1 coração.', 'Dinheiro preso! −1 coração.', 'Você confundiu lucro com caixa! −1 coração.'] },
  r6:{
    start:['Dezembro chegou e o caixa… cadê?', 'Projetar pra quê? Olhe só o fim do mês!', 'Aluguel e folha na mesma semana. Uhuu!'],
    hit:['Ai! Você achou o ponto mais baixo!', 'Argh! Projetou 13 semanas!', 'Nããão! Você guardou uma reserva!'],
    attack:['Buraco no caixa! −1 coração.', 'Você olhou só o saldo final! −1 coração.', 'Dezembro sem fundo! −1 coração.'] },
  r7:{
    start:['Tudo verde! Confie em mim. Bip!', 'Um número bonito e pronto. Bip bip!', 'Comparar com meta? Tendência? Pra quê?'],
    hit:['Ai! Você comparou com a meta!', 'Argh! Olhou a tendência!', 'Nããão! Procurou o motivo do número!'],
    attack:['Indicador isolado! −1 coração.', 'Número bonito, motivo escondido! −1 coração.', 'Bip! Você confiou no painel! −1 coração.'] }
};

function lino(mood, cls){
  const m = mood || 'happy';
  const mouth = m === 'sad' ? '<path d="M52 92 Q60 86 68 92" fill="none" stroke="#5A3A1E" stroke-width="2.6" stroke-linecap="round"/>'
    : m === 'cheer' ? '<path d="M50 86 Q60 100 70 86 Z" fill="#7A2E3A" stroke="#5A3A1E" stroke-width="2" stroke-linejoin="round"/>'
    : '<path d="M51 87 Q55.5 92 60 87 Q64.5 92 69 87" fill="none" stroke="#5A3A1E" stroke-width="2.6" stroke-linecap="round"/>';
  const brows = m === 'sad' ? '<path d="M34 55 L50 49 M86 55 L70 49" stroke="#5A3A1E" stroke-width="3" stroke-linecap="round"/>' : '<path d="M35 52 L50 50 M85 52 L70 50" stroke="#5A3A1E" stroke-width="3" stroke-linecap="round"/>';
  const eye = (cx) => m === 'cheer'
    ? '<path d="M' + (cx - 9) + ' 66 Q' + cx + ' 56 ' + (cx + 9) + ' 66" fill="none" stroke="#1D2433" stroke-width="3.4" stroke-linecap="round"/>'
    : '<ellipse cx="' + cx + '" cy="65" rx="10" ry="11" fill="#F2C230" stroke="#5A3A1E" stroke-width="1.6"/><ellipse cx="' + cx + '" cy="66" rx="3.6" ry="8" fill="#1D2433"/><circle cx="' + (cx + 3) + '" cy="61" r="2.4" fill="#fff"/>';
  return '<svg class="lino m-' + m + ' ' + (cls || '') + '" viewBox="0 0 120 120" role="img" aria-label="Lino, o lince">' +
    '<g class="ear-l"><path d="M18 52 L30 12 L52 38 Z" fill="#C98A43" stroke="#5A3A1E" stroke-width="2" stroke-linejoin="round"/><path d="M26 45 L31 22 L44 39 Z" fill="#F3D3A6"/><path d="M30 12 L27 1 M30 12 L33 2" stroke="#1D2433" stroke-width="2.6" stroke-linecap="round"/></g>' +
    '<g class="ear-r"><path d="M102 52 L90 12 L68 38 Z" fill="#C98A43" stroke="#5A3A1E" stroke-width="2" stroke-linejoin="round"/><path d="M94 45 L89 22 L76 39 Z" fill="#F3D3A6"/><path d="M90 12 L93 1 M90 12 L87 2" stroke="#1D2433" stroke-width="2.6" stroke-linecap="round"/></g>' +
    '<path d="M24 74 L4 86 L22 88 L8 102 L32 98 L40 104 Z" fill="#F2E2C4" stroke="#5A3A1E" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<path d="M96 74 L116 86 L98 88 L112 102 L88 98 L80 104 Z" fill="#F2E2C4" stroke="#5A3A1E" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<ellipse cx="60" cy="70" rx="40" ry="36" fill="#D9A45B" stroke="#5A3A1E" stroke-width="2"/>' +
    '<circle cx="50" cy="42" r="2" fill="#5A3A1E"/><circle cx="60" cy="39" r="2" fill="#5A3A1E"/><circle cx="70" cy="42" r="2" fill="#5A3A1E"/>' +
    '<ellipse cx="60" cy="86" rx="19" ry="14" fill="#F6EBD6"/>' + brows + '<g class="olhos">' + eye(44) + eye(76) + '</g>' +
    '<path d="M55 78 L65 78 L60 84 Z" fill="#D9667A" stroke="#5A3A1E" stroke-width="1.4" stroke-linejoin="round"/>' + mouth +
    '<path d="M30 102 Q60 116 90 102 L92 112 Q60 124 28 112 Z" fill="#1B7F96" stroke="#13606F" stroke-width="1.6"/>' +
    (m === 'cheer' ? [[8,34],[112,40],[60,6]].map((p, i) => '<path class="brilho" style="animation-delay:' + (i * .3) + 's" d="M' + p[0] + ' ' + (p[1] - 8) + 'l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4z" fill="#E8A317"/>').join('') : '') +
    (m === 'sad' ? '<path class="lagrima" d="M36 76 q5 8 0 11 q-5 -3 0 -11z" fill="#4DB6CC"/>' : '') +
    roupaSvg() + '</svg>';
}

const BOSS_NAME = { r1:'O Parcelamento com Juros Escondidos', r2:'O Custo Fantasma', r3:'O Desconto Devorador', r4:'A Tabela Congelada', r5:'A Banheira Furada', r6:'O Dezembro Sem Fundo', r7:'O Painel Enganador' };
const BOSS_BODY = {
  r1:(an) => '<g transform="rotate(-8 60 60)"><rect x="12" y="26" width="96" height="66" rx="10" fill="#7A3A8C" stroke="#3E1747" stroke-width="3"/>' +
    '<rect x="12" y="36" width="96" height="10" fill="#3E1747"/><rect x="22" y="52" width="18" height="13" rx="3" fill="#E8A317" stroke="#8a5e05" stroke-width="1.5"/>' +
    '<text x="88" y="66" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="15" fill="#fff" text-anchor="middle">21x</text>' +
    '<text x="88" y="78" font-family="Atkinson Hyperlegible,system-ui" font-size="7" fill="#EADCF0" text-anchor="middle">“sem juros”*</text>' +
    (an ? '<path d="M44 56 L56 62 M76 56 L64 62" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' : '<path d="M44 60 L56 58 M76 60 L64 58" stroke="#fff" stroke-width="3" stroke-linecap="round"/>') +
    '<circle cx="51" cy="68" r="5" fill="#fff"/><circle cx="69" cy="68" r="5" fill="#fff"/><circle cx="' + (an ? 52 : 50) + '" cy="69" r="2.4" fill="#B8344F"/><circle cx="' + (an ? 68 : 70) + '" cy="69" r="2.4" fill="#B8344F"/>' +
    '<path d="M42 78 L78 78 L74 86 L46 86 Z" fill="#3E1747"/><path d="M45 78 L49 84 L53 78 L57 84 L61 78 L65 84 L69 78 L73 84 L76 78" fill="#fff"/>' +
    '<text x="60" y="104" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="12" fill="#B8344F" text-anchor="middle">+20%</text></g>',
  /* fantasma translúcido com etiqueta "fixo" */
  r2:(an) => '<path d="M22 100 L22 52 Q22 18 60 18 Q98 18 98 52 L98 100 L85 90 L72 102 L60 90 L48 102 L35 90 Z" fill="#EEE6F8" stroke="#3E1747" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M30 60 Q40 50 50 60" fill="none" stroke="#D3C3E8" stroke-width="3" stroke-linecap="round"/>' + bossEyes(46, 74, 52, an) +
    '<ellipse cx="60" cy="72" rx="' + (an ? 7 : 5) + '" ry="' + (an ? 8 : 5) + '" fill="#3E1747"/>' +
    '<g transform="rotate(10 94 84)"><rect x="76" y="76" width="34" height="16" rx="4" fill="#E8A317" stroke="#8a5e05" stroke-width="1.6"/><text x="93" y="88" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="10" fill="#2B1D00" text-anchor="middle">fixo</text></g>',
  /* boca enorme engolindo uma etiqueta de desconto */
  r3:(an) => '<circle cx="60" cy="62" r="42" fill="#B8344F" stroke="#5A1426" stroke-width="3"/>' + bossEyes(42, 78, 38, an, true) +
    '<path d="M24 62 Q60 ' + (an ? 108 : 98) + ' 96 62 Q60 ' + (an ? 52 : 56) + ' 24 62 Z" fill="#3E1747" stroke="#5A1426" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M32 62 L37 71 L42 63 L48 74 L53 64 M67 64 L72 74 L78 63 L83 71 L88 62" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<g transform="rotate(-14 60 79)"><rect x="38" y="70" width="44" height="18" rx="5" fill="#E8A317" stroke="#8a5e05" stroke-width="1.6"/><text x="60" y="84" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="13" fill="#2B1D00" text-anchor="middle">−10%</text></g>',
  /* tabela de preços congelada, com pingentes de gelo */
  r4:(an) => '<rect x="14" y="20" width="92" height="70" rx="9" fill="#CDE9F2" stroke="#1B6F84" stroke-width="3"/>' +
    '<rect x="14" y="20" width="92" height="14" rx="9" fill="#1B7F96"/><rect x="14" y="28" width="92" height="6" fill="#1B7F96"/>' +
    '<path d="M16 90 L24 108 L32 90 M40 90 L47 104 L54 90 M70 90 L77 106 L84 90 M90 90 L96 102 L104 90" fill="#E4F4FA" stroke="#1B6F84" stroke-width="2" stroke-linejoin="round"/>' +
    '<text x="60" y="31" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="9" fill="#fff" text-anchor="middle">PREÇOS</text>' + bossEyes(44, 76, 49, an) +
    '<path d="M44 66 L76 66 L72 74 L48 74 Z" fill="#1B6F84"/><path d="M47 66 L51 72 L55 66 L59 72 L63 66 L67 72 L71 66" fill="#fff"/>' +
    '<text x="60" y="84" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="10" fill="#B8344F" text-anchor="middle">R$ 80 ❄</text>',
  /* banheira com vazamento: gotas e moedas pelo ralo */
  r5:(an) => '<path d="M12 56 L108 56 L100 86 Q98 94 90 94 L30 94 Q22 94 20 86 Z" fill="#7BC4D6" stroke="#13606F" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="8" y="50" width="104" height="9" rx="4.5" fill="#fff" stroke="#13606F" stroke-width="2.5"/>' +
    '<path d="M30 94 L26 104 M90 94 L94 104" stroke="#13606F" stroke-width="4" stroke-linecap="round"/>' +
    bossEyes(44, 76, 70, an) +
    '<path d="M50 82 Q60 ' + (an ? 76 : 88) + ' 70 82" fill="none" stroke="#13606F" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="60" cy="100" r="4.5" fill="#E8A317" stroke="#8a5e05" stroke-width="1.4"/><circle cx="72" cy="108" r="3.5" fill="#E8A317" stroke="#8a5e05" stroke-width="1.4"/>' +
    '<path d="M50 28 Q50 36 56 36 Q62 36 62 28 Q56 16 50 28 Z" fill="#7BC4D6" stroke="#13606F" stroke-width="2"/>' +
    '<text x="86" y="40" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="12" fill="#B8344F" text-anchor="middle">glub</text>',
  /* página de calendário caindo num buraco sem fundo */
  r6:(an) => '<ellipse cx="60" cy="96" rx="44" ry="14" fill="#1D1030" stroke="#3E1747" stroke-width="3"/><ellipse cx="60" cy="96" rx="28" ry="8" fill="#000"/>' +
    '<g transform="rotate(-6 60 50)"><rect x="20" y="14" width="80" height="68" rx="9" fill="#fff" stroke="#3E1747" stroke-width="3"/>' +
    '<path d="M20 23 Q20 14 29 14 L91 14 Q100 14 100 23 L100 34 L20 34 Z" fill="#B8344F"/><path d="M36 8 L36 20 M84 8 L84 20" stroke="#3E1747" stroke-width="4" stroke-linecap="round"/>' +
    '<text x="60" y="30" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="13" fill="#fff" text-anchor="middle">DEZ</text>' + bossEyes(44, 76, 48, an) +
    '<path d="M44 66 Q60 ' + (an ? 60 : 76) + ' 76 66" fill="none" stroke="#3E1747" stroke-width="3" stroke-linecap="round"/>' +
    '<text x="60" y="80" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="10" fill="#B8344F" text-anchor="middle">−R$ ?</text></g>',
  /* painel de indicadores todo verde, com sorriso suspeito */
  r7:(an) => '<rect x="12" y="22" width="96" height="70" rx="12" fill="#2F3B52" stroke="#161C2B" stroke-width="3"/><rect x="20" y="30" width="80" height="54" rx="7" fill="#1D2433"/>' +
    '<path d="M32 66 A28 28 0 0 1 88 66" fill="none" stroke="#2A8253" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M60 66 L' + (an ? 78 : 74) + ' ' + (an ? 46 : 50) + '" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="66" r="4" fill="#fff"/>' +
    bossEyes(44, 76, 48, an, true) +
    '<path d="M46 74 Q60 ' + (an ? 84 : 78) + ' 74 74" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>' +
    '<circle cx="30" cy="100" r="5" fill="#2A8253"/><circle cx="46" cy="100" r="5" fill="#2A8253"/><circle cx="62" cy="100" r="5" fill="#2A8253"/><circle cx="78" cy="100" r="5" fill="#2A8253"/><circle cx="94" cy="100" r="5" fill="#E8A317"/>' +
    '<text x="60" y="38" font-family="Bricolage Grotesque,system-ui" font-weight="800" font-size="8" fill="#9FE0B6" text-anchor="middle">tudo OK!</text>'
};

function avatar(){
  return '<svg class="avatar" viewBox="0 0 120 120" role="img" aria-label="Seu personagem">' +
    '<circle cx="60" cy="60" r="56" fill="var(--water-soft)"/>' +
    '<path d="M22 116 Q24 82 60 80 Q96 82 98 116 Z" fill="#FFFFFF" stroke="#C9D3DA" stroke-width="2"/>' +
    '<path d="M50 80 L60 100 L70 80" fill="#1B7F96"/><path d="M44 84 Q38 100 46 108" fill="none" stroke="#1D2433" stroke-width="3" stroke-linecap="round"/><circle cx="47" cy="109" r="4" fill="#1D2433"/>' +
    '<ellipse cx="60" cy="54" rx="21" ry="24" fill="#E8B48A"/><path d="M38 50 Q40 26 60 26 Q82 26 82 50 Q76 36 60 38 Q46 38 38 50 Z" fill="#3B2A20"/>' +
    '<circle cx="52" cy="56" r="7" fill="none" stroke="#1D2433" stroke-width="2.4"/><circle cx="68" cy="56" r="7" fill="none" stroke="#1D2433" stroke-width="2.4"/><path d="M59 56 L61 56" stroke="#1D2433" stroke-width="2.4"/>' +
    '<circle cx="52" cy="56" r="2" fill="#1D2433"/><circle cx="68" cy="56" r="2" fill="#1D2433"/><path d="M53 67 Q60 72 67 67" fill="none" stroke="#7A3E2A" stroke-width="2.4" stroke-linecap="round"/>' +
    '</svg>';
}

const METHOD = [
  { t:'Payback e juros escondidos', rule:'Compare a taxa do parcelamento com o que o seu dinheiro rende.', fx:'taxa do mês = valor em 30 dias ÷ à vista − 1' },
  { t:'Custos', rule:'O custo fixo existe com a agenda vazia; conheça o custo de cada procedimento.', fx:'custo por atendimento = fixo ÷ atendimentos + variável' },
  { t:'Margem', rule:'O desconto sai da margem, não do preço: calcule o volume necessário.', fx:'volume para empatar = margem antes ÷ margem depois' },
  { t:'Preço', rule:'Imposto e cartão são fatia do preço: divida, não some.', fx:'preço = custo ÷ (1 − % do preço)' },
  { t:'Capital de giro', rule:'Lucro não é caixa: a NCG prende dinheiro em recebíveis e estoque.', fx:'NCG = a receber + estoque − fornecedores' },
  { t:'Caixa de 13 semanas', rule:'Olhe o ponto mais baixo do caixa, não o saldo final.', fx:'saldo final = saldo inicial + entradas − saídas' },
  { t:'Indicadores', rule:'Indicador sozinho engana: compare com meta, tendência e o motivo.', fx:'receita = atendimentos × ticket médio' }
];
