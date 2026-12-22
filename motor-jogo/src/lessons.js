/* =====================================================================
   Lições — instrução programada (um conceito por quadro, lacunas cobertas).
   28 fases x 3 quadros. Valores dos exemplos são fictícios.
   ===================================================================== */
const LESSONS = (function(){
  /* ---- pequenos helpers de desenho (viewBox 0 0 320 150; classes do curso: il-*, f-*, st-*) ---- */
  const t = (x, y, s, c, a) => '<text x="' + x + '" y="' + y + '" class="' + (c || 'il-t') + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>';
  const R = (x, y, w, h, c, rx) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 6 : rx) + '" class="' + c + '"/>';
  const C = (x, y, r, c) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="' + c + '"/>';
  const E = (x, y, rx, ry, c) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" class="' + c + '"/>';
  const L = (x1, y1, x2, y2, c) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="' + c + '"/>';
  const P = (d, c) => '<path d="' + d + '" class="' + c + '"/>';
  const G = (tr, inner) => '<g transform="' + tr + '">' + inner + '</g>';
  const FILL = { 'st-ink':'f-ink', 'st-bad':'f-bad', 'st-ok':'f-ok', 'st-water':'f-water', 'st-amber':'f-amber', 'st-muted':'f-muted' };
  const AR = (x1, y1, x2, y2, c) => {
    c = c || 'st-ink'; const a = Math.atan2(y2 - y1, x2 - x1), f = (k) => Math.round(k * 10) / 10;
    const bx = x2 - 5 * Math.cos(a), by = y2 - 5 * Math.sin(a);
    const ax = x2 - 8 * Math.cos(a - 0.45), ay = y2 - 8 * Math.sin(a - 0.45), cx = x2 - 8 * Math.cos(a + 0.45), cy = y2 - 8 * Math.sin(a + 0.45);
    return L(x1, y1, f(bx), f(by), c) + P('M' + x2 + ' ' + y2 + 'L' + f(ax) + ' ' + f(ay) + 'L' + f(cx) + ' ' + f(cy) + 'Z', FILL[c] || 'f-ink');
  };
  const chk = (x, y) => R(x, y, 22, 22, 'f-surface il-box', 5) + P('M' + (x + 4) + ' ' + (y + 12) + 'L' + (x + 9) + ' ' + (y + 17) + 'L' + (x + 18) + ' ' + (y + 6), 'st-ok');
  const Q = (title, fig, label, cap, gaps, note) => ({ t:title, fig:F(fig, label), cap, gaps:gaps.map(g => ({ a:g[0], w:g[1] })), note:note || '' });
  const F = (inner, label) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 150" role="img" aria-label="' + label + '">' + inner + '</svg>';
  /* moeda (pilha de moedas) */
  const coins = (x, y, n, hl) => { let s = ''; for (let i = 0; i < n; i++) s += R(x, y - (i + 1) * 8, 34, 8, (hl && i >= n - hl) ? 'f-water il-box' : 'f-amber il-box', 4); return s; };
  /* paciente simples */
  const pers = (x, y, c) => C(x, y - 15, 5, c || 'f-ink') + P('M' + (x - 8) + ' ' + (y + 4) + ' Q' + x + ' ' + (y - 14) + ' ' + (x + 8) + ' ' + (y + 4) + 'Z', c || 'f-ink');
  /* quadro de contas: linhas [rótulo, valor]; última linha destacada */
  const board = (rows, y0, x0, x1) => {
    x0 = x0 == null ? 24 : x0; x1 = x1 == null ? 296 : x1; let s = '', y = y0 == null ? 34 : y0;
    rows.forEach((r, i) => {
      const last = i === rows.length - 1;
      if (last) s += R(x0 - 8, y - 17, x1 - x0 + 16, 28, 'f-ambersoft il-box', 8);
      s += t(x0, y, r[0], last ? 'il-b' : 'il-t') + t(x1, y, r[1], last ? 'il-b' : 'il-t', 'end');
      if (!last) s += L(x0, y + 8, x1, y + 8, 'il-axis');
      y += last ? 0 : 32;
    });
    return s;
  };
  /* gráfico de linhas simples: pontos [[x,y],...] */
  const poly = (pts, c) => P('M' + pts.map(p => p[0] + ' ' + p[1]).join('L'), c);
  const D = {};   // resultado: 'r1:p1' -> [quadros]
  /* ===== Região 1 · Vale dos Equipamentos ===== */
  D['r1:p1'] = [
    Q('Dinheiro tem data',
      coins(40, 104, 3) + t(57, 124, 'hoje', 'il-b', 'middle') + t(57, 140, 'R$ 1.000', 'il-s', 'middle') +
      AR(112, 74, 200, 74, 'st-water') + t(156, 62, 'aplicado', 'il-s', 'middle') +
      coins(229, 104, 4, 1) + t(246, 124, 'em 1 ano', 'il-b', 'middle') + t(246, 140, 'R$ 1.000 + juros', 'il-s', 'middle'),
      'Duas pilhas de moedas: hoje, R$ 1.000; em um ano, R$ 1.000 mais o rendimento',
      'Dinheiro na mão hoje pode crescer; o que só chega depois, não.',
      [['Dinheiro disponível hoje pode ser ___ e render.', 'aplicado'], ['O que ele renderia em outro uso é o custo de ___.', 'oportunidade']]),
    Q('Sem juros tem preço',
      t(20, 26, 'À vista', 'il-b') + R(20, 32, 200, 22, 'f-oksoft il-box', 6) + t(232, 49, 'R$ 1.000', 'il-t') +
      t(20, 82, 'Parcelado em 10x', 'il-b') + R(20, 88, 200, 22, 'f-ambersoft il-box', 6) + R(220, 88, 20, 22, 'il-hatch', 3) + t(248, 105, 'R$ 1.100', 'il-t') +
      t(20, 138, 'A parte hachurada: R$ 100 a mais', 'il-s'),
      'Duas barras: à vista R$ 1.000 e parcelado R$ 1.100, com a diferença hachurada',
      'Se existe preço menor à vista, a diferença é o que você paga para pagar depois.',
      [['Parcelar custa a diferença para o preço à ___.', 'vista'], ['Esse extra é um juro ___, mesmo sem a palavra.', 'escondido']],
      'Sem preço menor à vista, parcelar sem juros é mesmo sem juros.'),
    Q('Payback e custo total',
      t(160, 22, 'Investimento: R$ 30.000', 'il-b', 'middle') + L(26, 30, 294, 30, 'il-line') +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => R(26 + i * 27, 40, 25, 40, i < 6 ? 'f-water' : 'f-soft il-box', 4)).join('') +
      t(38, 98, '1', 'il-s', 'middle') + t(281, 98, '10', 'il-s', 'middle') +
      t(160, 118, 'Cada bloco: R$ 3.000 de margem no mês', 'il-t', 'middle') + t(160, 138, '10 blocos = 10 meses de payback', 'il-b', 'middle'),
      'Dez blocos mensais de R$ 3.000 quitando um investimento de R$ 30.000',
      'Payback: cada mês, a margem do equipamento quita um pedaço do investimento.',
      [['Payback = investimento total ÷ margem ___.', 'mensal'], ['O investimento total inclui preço, frete e ___.', 'instalação']])
  ];
  D['r1:p2'] = [
    Q('Prazo curto, taxa alta',
      t(10, 36, '+R$ 100', 'il-b') + R(80, 24, 30, 18, 'f-water', 4) + t(118, 38, '2 semanas', 'il-s') + R(222, 22, 88, 24, 'f-badsoft il-box', 8) + t(266, 39, 'taxa alta', 'il-b', 'middle') +
      t(10, 92, '+R$ 100', 'il-b') + R(80, 80, 150, 18, 'f-water', 4) + t(155, 94, '6 meses', 'il-w', 'middle') + R(238, 78, 72, 24, 'f-oksoft il-box', 8) + t(274, 95, 'taxa baixa', 'il-b', 'middle') +
      t(160, 134, 'Mesmo valor extra, prazos diferentes', 'il-s', 'middle'),
      'Duas barras de prazo: acréscimo de R$ 100 em 2 semanas dá taxa alta; em 6 meses, taxa baixa',
      'O mesmo acréscimo, cobrado em menos tempo, vira uma taxa mensal maior.',
      [['Acréscimo igual em menos tempo dá taxa ___ ao mês.', 'maior'], ['A taxa é o acréscimo espalhado pelo ___.', 'tempo']],
      'Um valor pequeno em reais pode esconder uma taxa grande.'),
    Q('Equipamento parado',
      L(30, 118, 290, 118, 'il-axis') + R(50, 38, 80, 80, 'f-water', 6) + R(190, 98, 80, 20, 'f-water', 6) +
      t(90, 30, '60 exames', 'il-b', 'middle') + t(230, 90, '15 exames', 'il-b', 'middle') +
      t(90, 138, 'A: margem alta', 'il-t', 'middle') + t(230, 138, 'B: margem baixa', 'il-t', 'middle'),
      'Dois aparelhos iguais: o que faz 60 exames tem barra de margem quatro vezes maior que o de 15 exames',
      'A margem do equipamento vem dos exames feitos: aparelho parado não se paga.',
      [['Menos exames por mês, ___ margem por mês.', 'menos'], ['Com margem mensal menor, o payback fica ___.', 'maior']]),
    Q('Cuidado com o caixa',
      R(40, 30, 70, 80, 'il-tank', 8) + R(43, 48, 64, 59, 'f-soft-strong', 5) +
      R(190, 30, 70, 80, 'il-tank', 8) + R(193, 94, 64, 13, 'f-soft-strong', 5) +
      L(30, 78, 290, 78, 'il-dash-amber') + t(150, 72, 'giro mínimo', 'il-s', 'middle') +
      t(75, 130, 'antes', 'il-b', 'middle') + t(225, 130, 'depois de pagar', 'il-b', 'middle') + t(225, 146, 'à vista', 'il-b', 'middle'),
      'Dois tanques de caixa: antes de pagar à vista, acima do mínimo do giro; depois, abaixo dele',
      'Desconto à vista não vale se o caixa ficar abaixo do giro.',
      [['Pagar à vista pode deixar a clínica sem capital de ___.', 'giro'], ['Para tapar o buraco, recorre-se a crédito ___.', 'caro']],
      'Desconto só vale se o caixa aguenta.')
  ];
  D['r1:p3'] = [
    Q('Quanto custa esperar',
      board([['10 parcelas × R$ 2.200', 'R$ 22.000'], ['− preço à vista', 'R$ 20.000'], ['= a mais para esperar', 'R$ 2.000']], 34),
      'Conta em três linhas: 10 parcelas de R$ 2.200 somam R$ 22.000; menos R$ 20.000 à vista, sobram R$ 2.000',
      'Total parcelado menos preço à vista dá o extra que você paga para esperar.',
      [['Total parcelado = parcelas × valor da ___.', 'parcela'], ['Extra = total parcelado − preço à ___.', 'vista']]),
    Q('Taxa de um mês',
      L(40, 80, 280, 80, 'il-line') + C(40, 80, 8, 'f-ok') + C(280, 80, 8, 'f-bad') +
      t(40, 62, 'R$ 1.000', 'il-b', 'middle') + t(280, 62, 'R$ 1.030', 'il-b', 'middle') +
      t(40, 108, 'hoje', 'il-s', 'middle') + t(280, 108, '30 dias', 'il-s', 'middle') +
      AR(80, 38, 240, 38, 'st-amber') + t(160, 28, '+3% em um mês', 'il-b', 'middle') + t(160, 138, '1.030 ÷ 1.000 = 1,03', 'il-t', 'middle'),
      'Linha do tempo: R$ 1.000 hoje contra R$ 1.030 em 30 dias, uma alta de 3%',
      'Pagando tudo em 30 dias, a taxa ao mês é quanto o valor futuro passa do à vista.',
      [['Taxa ao mês = valor em 30 dias ÷ à vista − ___.', '1'], ['R$ 1.030 contra R$ 1.000 dá ___% ao mês.', '3']]),
    Q('Do exame ao payback',
      R(20, 10, 280, 58, 'f-surface il-box', 10) + t(30, 30, '1  Margem mensal', 'il-b') + t(30, 56, '50 exames × (100 − 20) − 400 = 3.600', 'il-t') +
      AR(160, 70, 160, 90, 'st-ink') +
      R(20, 94, 280, 50, 'f-ambersoft il-box', 10) + t(30, 114, '2  Payback', 'il-b') + t(30, 136, '36.000 ÷ 3.600 = 10 meses', 'il-t'),
      'Dois passos: margem mensal de R$ 3.600 e, dela, payback de 10 meses para R$ 36.000',
      'Primeiro a margem do mês; só depois dividimos o investimento por ela.',
      [['Margem por exame = recebido − custo ___.', 'variável'], ['Com R$ 36.000 e margem de R$ 3.600, são ___ meses.', '10']])
  ];
  D['r1:p4'] = [
    Q('O lado mais pesado',
      t(160, 18, 'O lado mais pesado decide', 'il-s', 'middle') +
      P('M160 62 L142 128 L178 128Z', 'f-line il-box') + G('rotate(8 160 60)', L(50, 60, 270, 60, 'st-ink')) +
      L(51, 45, 51, 58, 'il-line') + R(6, 58, 90, 44, 'f-ambersoft il-box', 8) + t(51, 76, 'parcelar custa', 'il-s', 'middle') + t(51, 94, '1% ao mês', 'il-b', 'middle') +
      L(269, 75, 269, 88, 'il-line') + R(224, 88, 90, 44, 'f-oksoft il-box', 8) + t(269, 106, 'dinheiro rende', 'il-s', 'middle') + t(269, 124, '1,5% ao mês', 'il-b', 'middle'),
      'Balança: de um lado o custo do parcelamento, de 1% ao mês; do outro o rendimento do dinheiro, de 1,5% ao mês',
      'Compare dois números: o que o parcelamento custa e o que o seu dinheiro rende.',
      [['Se parcelar custa menos do que o dinheiro rende, vale ___.', 'parcelar'], ['Se custa mais e sobra caixa, vale pagar à ___.', 'vista']]),
    Q('A alternativa real',
      R(100, 6, 120, 28, 'f-surface il-box', 8) + t(160, 25, 'Pagar à vista?', 'il-b', 'middle') +
      L(160, 34, 160, 46, 'il-line') + L(70, 46, 250, 46, 'il-line') + L(70, 46, 70, 58, 'il-line') + L(250, 46, 250, 58, 'il-line') +
      R(10, 58, 120, 50, 'f-oksoft il-box', 8) + t(70, 78, 'parcelar', 'il-b', 'middle') + t(70, 98, '1,2% ao mês', 'il-t', 'middle') +
      R(190, 58, 120, 50, 'f-badsoft il-box', 8) + t(250, 78, 'antecipar depois', 'il-b', 'middle') + t(250, 98, '2% ao mês', 'il-t', 'middle') +
      P('M28 128 L36 136 L52 118', 'st-ok') + t(62, 134, 'menor custo real', 'il-b'),
      'Dois caminhos: parcelar a 1,2% ao mês ou pagar à vista e antecipar recebíveis depois a 2% ao mês',
      'Compare com o caminho que você realmente seguiria, não com o ideal.',
      [['Pagar à vista pode obrigar a antecipar ___.', 'recebíveis'], ['Escolha o caminho de menor custo ___.', 'real']]),
    Q('Três conferências',
      chk(16, 14) + t(48, 24, 'Uso', 'il-b') + t(48, 40, 'quantos exames por mês?', 'il-s') +
      chk(16, 58) + t(48, 68, 'Garantia', 'il-b') + t(48, 84, 'depois dela, o conserto é seu', 'il-s') +
      chk(16, 102) + t(48, 112, 'Comparação', 'il-b') + t(48, 128, 'mesma função e assistência perto', 'il-s'),
      'Lista de três conferências antes de comprar: uso, garantia e comparação',
      'Antes de comprar, confira três coisas além do preço.',
      [['Veja quantos exames por mês o aparelho vai ___.', 'fazer'], ['Depois da garantia, o conserto é ___.', 'seu'], ['Compare aparelhos que entregam a mesma ___.', 'coisa']])
  ];
  /* ===== Região 2 · Pântano dos Custos ===== */
  D['r2:p1'] = [
    Q('O fixo não pergunta',
      t(85, 22, 'poucos pacientes', 'il-b', 'middle') + t(235, 22, 'muitos pacientes', 'il-b', 'middle') +
      pers(60, 56, 'f-water') + pers(110, 56, 'f-water') +
      [0, 1, 2, 3, 4, 5].map(i => pers(188 + i * 20, 56, 'f-water')).join('') +
      R(20, 78, 130, 30, 'f-ambersoft il-box', 8) + t(85, 98, 'fixo R$ 9.000', 'il-b', 'middle') +
      R(170, 78, 130, 30, 'f-ambersoft il-box', 8) + t(235, 98, 'fixo R$ 9.000', 'il-b', 'middle') +
      t(160, 96, '=', 'il-b', 'middle') + t(160, 138, 'Mesmo valor, com agenda vazia ou cheia', 'il-s', 'middle'),
      'Dois meses: com poucos pacientes e com muitos, o custo fixo é o mesmo, R$ 9.000',
      'O custo fixo chega todo mês, com poucos pacientes ou com muitos.',
      [['Aluguel, equipe e sistema são custos ___.', 'fixos'], ['Com a agenda vazia ou cheia, o fixo é ___.', 'igual']]),
    Q('O variável acompanha',
      L(30, 112, 290, 112, 'il-axis') + L(40, 111, 90, 111, 'st-water') + R(130, 82, 50, 30, 'f-water', 4) + R(230, 52, 50, 60, 'f-water', 4) +
      t(65, 100, 'R$ 0', 'il-b', 'middle') + t(155, 74, 'R$ 150', 'il-b', 'middle') + t(255, 44, 'R$ 300', 'il-b', 'middle') +
      t(65, 132, 'zero exames', 'il-s', 'middle') + t(155, 132, '25 exames', 'il-s', 'middle') + t(255, 132, '50 exames', 'il-s', 'middle') +
      t(160, 18, 'custo variável dos descartáveis', 'il-s', 'middle'),
      'Três colunas: sem exames o custo variável é zero; com 25 exames, R$ 150; com 50, R$ 300',
      'O custo variável cresce com os atendimentos; sem exame, ele some.',
      [['Zero exames, custo variável ___.', 'zero'], ['A taxa da maquininha cresce com o ___.', 'faturamento']]),
    Q('Metade fixo, metade variável',
      L(20, 120, 300, 120, 'il-axis') +
      R(30, 80, 110, 40, 'f-ambersoft il-box', 4) + t(85, 105, 'parte fixa', 'il-t', 'middle') +
      R(170, 80, 110, 40, 'f-ambersoft il-box', 4) + t(225, 105, 'parte fixa', 'il-t', 'middle') +
      R(170, 40, 110, 40, 'f-water', 4) + t(225, 65, 'cresce com o uso', 'il-w', 'middle') +
      t(85, 140, 'mês fraco', 'il-b', 'middle') + t(225, 140, 'mês cheio', 'il-b', 'middle') + t(30, 28, 'como um plano de celular', 'il-s'),
      'Duas barras: mês fraco só com a parte fixa; mês cheio com a parte fixa mais uma parte que cresce com o uso',
      'Custo semivariável: uma base que sempre vem, mais um pedaço que acompanha o uso.',
      [['O custo semivariável tem parte fixa e parte que cresce com o ___.', 'uso'], ['A conta de energia costuma ser ___.', 'semivariável']])
  ];
  D['r2:p2'] = [
    Q('O bolo do fixo',
      R(20, 20, 240, 26, 'f-ambersoft il-box', 4) + [1, 2, 3, 4, 5].map(i => L(20 + i * 40, 20, 20 + i * 40, 46, 'il-box')).join('') +
      t(160, 66, 'R$ 6.000 ÷ 60 pacientes = R$ 100 cada', 'il-t', 'middle') +
      R(20, 84, 240, 26, 'f-ambersoft il-box', 4) + [1, 2].map(i => L(20 + i * 80, 84, 20 + i * 80, 110, 'il-box')).join('') +
      t(160, 130, 'R$ 6.000 ÷ 30 pacientes = R$ 200 cada', 'il-t', 'middle') + t(290, 38, '60', 'il-b', 'middle') + t(290, 102, '30', 'il-b', 'middle'),
      'Duas barras de R$ 6.000 divididas: entre 60 pacientes, R$ 100 cada; entre 30, R$ 200 cada',
      'O custo fixo é um bolo: com menos pacientes, cada fatia fica maior.',
      [['Custo fixo por atendimento = fixo ÷ ___.', 'atendimentos'], ['Com metade dos pacientes, cada um carrega o ___.', 'dobro']]),
    Q('Mensalize o anual',
      L(20, 62, 300, 62, 'il-axis') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => R(22 + i * 23, i === 3 ? 22 : 60, 18, i === 3 ? 40 : 2, i === 3 ? 'f-bad' : 'f-muted', 2)).join('') +
      t(122, 38, 'R$ 2.400 de uma vez', 'il-b') +
      L(20, 124, 300, 124, 'il-axis') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => R(22 + i * 23, 114, 18, 10, 'f-water', 2)).join('') +
      t(160, 106, 'R$ 200 por mês, todo mês', 'il-b', 'middle') + t(160, 144, 'J F M A M J J A S O N D', 'il-s', 'middle'),
      'Dois gráficos de 12 meses: R$ 2.400 em um mês só contra R$ 200 em cada mês',
      'Custo anual dividido por 12 vira uma parcela mensal invisível.',
      [['Licença de R$ 2.400 por ano pesa R$ 200 por ___.', 'mês'], ['Sem mensalizar, um mês parece barato e o outro dá ___.', 'susto']]),
    Q('Custo em degraus',
      L(20, 130, 300, 130, 'il-axis') + R(30, 90, 120, 40, 'f-ambersoft il-box', 4) + R(150, 50, 120, 80, 'f-ambersoft il-box', 4) +
      t(90, 115, 'R$ 3.500', 'il-b', 'middle') + t(210, 95, 'R$ 7.000', 'il-b', 'middle') +
      t(90, 82, 'até 300 atend.', 'il-s', 'middle') + t(210, 42, 'de 301 a 600', 'il-s', 'middle') +
      AR(150, 70, 150, 92, 'st-bad') + t(160, 20, 'a segunda secretária', 'il-s', 'middle'),
      'Escada de custos: uma secretária custa R$ 3.500 até 300 atendimentos; a partir daí são duas, R$ 7.000',
      'O custo fixo sobe em degraus: passou do limite, ele salta de uma vez.',
      [['Uma secretária atende até 300; no 301º contrata-se a ___.', 'segunda'], ['Entre um degrau e outro, o custo fica ___.', 'estável']],
      'O trabalho de quem atende (pró-labore) também é custo: sem ele o lucro parece maior.')
  ];
  D['r2:p3'] = [
    Q('O fixo do mês',
      board([['Mensais: 3.000 + 4.000 + 500', 'R$ 7.500'], ['Anual: seguro de 1.200 ÷ 12', 'R$ 100'], ['= fixo do mês', 'R$ 7.600']], 34),
      'Soma dos custos mensais, R$ 7.500, mais o seguro anual dividido por 12, R$ 100, dá R$ 7.600',
      'Some os custos mensais e some a parcela mensal dos anuais.',
      [['Seguro anual de R$ 1.200 entra com R$ ___ por mês.', '100'], ['Fixo do mês = mensais + anuais ÷ ___.', '12']]),
    Q('Quanto custa cada atendimento',
      t(160, 22, 'R$ 20.000 ÷ 400 atendimentos = R$ 50', 'il-t', 'middle') +
      R(30, 40, 200, 30, 'f-ambersoft il-box', 4) + R(230, 40, 40, 30, 'f-water', 4) +
      t(130, 60, 'fixo: R$ 50', 'il-b', 'middle') + t(250, 90, 'variável', 'il-s', 'middle') + t(250, 106, 'R$ 10', 'il-b', 'middle') +
      L(30, 78, 270, 78, 'il-line') + t(150, 128, '= R$ 60 por atendimento', 'il-b', 'middle'),
      'Barra com R$ 50 de custo fixo e R$ 10 de custo variável, somando R$ 60 por atendimento',
      'Divida o fixo pelos atendimentos e some o variável de cada um.',
      [['R$ 20.000 ÷ 400 atendimentos = R$ ___ de fixo cada.', '50'], ['Custo total = fixo por atendimento + custo ___.', 'variável']]),
    Q('O taxímetro parado',
      C(70, 70, 36, 'f-surface il-ring') + L(70, 70, 70, 46, 'st-ink') + L(70, 70, 88, 78, 'st-ink') + C(70, 70, 3, 'f-ink') +
      t(70, 124, '1 hora', 'il-b', 'middle') +
      t(130, 44, 'R$ 40.000 de fixo', 'il-t') + t(130, 66, '÷ 160 horas de agenda', 'il-t') + L(130, 76, 300, 76, 'il-line') +
      R(128, 84, 172, 30, 'f-ambersoft il-box', 8) + t(214, 104, 'R$ 250 por hora', 'il-b', 'middle'),
      'Relógio de uma hora ao lado da conta: R$ 40.000 de custo fixo divididos por 160 horas dão R$ 250 por hora',
      'Cada hora aberta custa o mesmo, com paciente ou sem.',
      [['R$ 40.000 ÷ 160 horas = R$ ___ por hora.', '250'], ['Hora vazia ___ o mesmo que hora cheia.', 'custa']],
      'Rateio: divida pelo critério combinado, como 70% de R$ 2.000 = R$ 1.400.')
  ];
  D['r2:p4'] = [
    Q('Negocie onde pesa',
      R(40, 40, 120, 28, 'f-water', 3) + R(160, 40, 72, 28, 'f-amber', 3) + R(232, 40, 48, 28, 'f-line il-box', 3) +
      t(100, 32, 'aluguel 50%', 'il-b', 'middle') + t(196, 32, 'equipe 30%', 'il-b', 'middle') + t(256, 88, 'outros 20%', 'il-s', 'middle') +
      t(160, 118, 'Duas linhas pesam 80% do fixo', 'il-b', 'middle') + t(160, 138, 'comece por elas', 'il-s', 'middle'),
      'Barra de custos fixos: aluguel 50%, equipe 30% e outros itens 20%',
      'Poucas linhas concentram a maior parte do custo: negocie primeiro as maiores.',
      [['Cortar 10% do maior custo vale mais que zerar vários ___.', 'pequenos'], ['Ordene os custos do maior para o ___.', 'menor']]),
    Q('Encher a agenda',
      L(30, 118, 290, 118, 'il-axis') + R(60, 38, 70, 80, 'f-ambersoft il-box', 4) + R(190, 78, 70, 40, 'f-ambersoft il-box', 4) +
      t(95, 30, 'R$ 133', 'il-b', 'middle') + t(225, 70, 'R$ 67', 'il-b', 'middle') +
      t(95, 136, '150 atendimentos', 'il-s', 'middle') + t(225, 136, '300 atendimentos', 'il-s', 'middle') + t(160, 14, 'fixo de R$ 20.000 por mês', 'il-s', 'middle'),
      'Duas barras: com 150 atendimentos o custo fixo por atendimento é R$ 133; com 300, R$ 67',
      'Com o mesmo fixo, mais atendimentos baixam o custo de cada um.',
      [['Mais volume dilui o fixo: o custo por atendimento fica ___.', 'menor'], ['Antes de contratar a segunda secretária, veja se a receita extra paga o ___.', 'degrau']]),
    Q('Fixo, variável ou dividido',
      R(10, 18, 140, 96, 'f-surface il-box', 10) + t(80, 40, 'Repasse de 50%', 'il-b', 'middle') + t(80, 62, 'por consulta', 'il-t', 'middle') + t(80, 90, 'sem consulta,', 'il-s', 'middle') + t(80, 106, 'sem repasse', 'il-s', 'middle') +
      t(240, 34, 'Recepção dividida', 'il-b', 'middle') + R(170, 46, 98, 30, 'f-water', 4) + R(268, 46, 42, 30, 'f-ambersoft il-box', 4) +
      t(219, 66, '70%', 'il-w', 'middle') + t(289, 66, '30%', 'il-b', 'middle') + t(240, 98, 'pelas horas de uso', 'il-s', 'middle') + t(240, 114, 'combinado por escrito', 'il-s', 'middle'),
      'Dois exemplos: repasse de 50% por consulta, que só existe quando atende; e recepção dividida 70% e 30% pelas horas de uso',
      'O que só existe quando alguém atende é variável; o que se divide precisa de regra.',
      [['Repasse por consulta é variável: sem consulta, sem ___.', 'repasse'], ['Para dividir um custo entre sócios, combine o critério por ___.', 'escrito']])
  ];
  /* ===== Região 3 · Torre da Margem ===== */
  D['r3:p1'] = [
    Q('O que sobra do preço',
      t(160, 22, 'Preço do atendimento: R$ 150', 'il-b', 'middle') +
      R(40, 36, 48, 34, 'f-badsoft il-box', 4) + R(88, 36, 192, 34, 'f-oksoft il-box', 4) +
      t(64, 58, '30', 'il-b', 'middle') + t(184, 58, '120', 'il-b', 'middle') +
      t(64, 92, 'variável', 'il-s', 'middle') + t(184, 92, 'margem de contribuição', 'il-s', 'middle') +
      AR(184, 100, 184, 122, 'st-ok') + t(184, 140, 'vai pagar o custo fixo', 'il-b', 'middle'),
      'Preço de R$ 150 dividido em R$ 30 de custo variável e R$ 120 de margem, que paga o fixo',
      'Do preço sai o custo variável; o que sobra ajuda a pagar o fixo.',
      [['Margem = preço − custo ___.', 'variável'], ['Cada atendimento deixa a margem para pagar o ___.', 'fixo']]),
    Q('Baldes na caixa d’água',
      R(200, 26, 90, 90, 'il-tank', 8) + R(203, 29, 84, 84, 'f-soft-strong', 5) + L(196, 26, 294, 26, 'il-dash-amber') +
      P('M40 62 L74 62 L68 88 L46 88Z', 'f-oksoft il-box') + P('M104 62 L138 62 L132 88 L110 88Z', 'f-oksoft il-box') +
      t(57, 108, 'margem', 'il-s', 'middle') + t(121, 108, 'margem', 'il-s', 'middle') + AR(145, 75, 192, 75, 'st-water') +
      t(245, 18, 'cheia = equilíbrio', 'il-b', 'middle') + t(245, 136, 'custo fixo do mês', 'il-s', 'middle'),
      'Baldes de margem enchendo a caixa d’água do custo fixo; quando ela enche, chegamos ao equilíbrio',
      'Cada atendimento joga um balde de margem na caixa d’água do custo fixo.',
      [['No ponto de equilíbrio, a caixa d’água está ___.', 'cheia'], ['Equilíbrio = custo fixo ÷ margem por ___.', 'atendimento']]),
    Q('A folga da agenda',
      R(30, 30, 240, 26, 'f-oksoft il-box', 4) + R(222, 30, 48, 26, 'il-hatch', 4) + L(222, 22, 222, 64, 'il-dash-ink-b') +
      t(222, 16, 'equilíbrio: 120', 'il-b', 'middle') + t(270, 80, 'previsto: 150', 'il-b', 'end') + t(246, 108, 'folga = 30', 'il-b', 'middle') +
      t(30, 108, 'abaixo da linha: prejuízo', 'il-s') + t(30, 134, 'quanto a agenda pode cair?', 'il-s'),
      'Agenda de 150 atendimentos prevista, equilíbrio em 120 e uma folga de 30 atendimentos',
      'A folga entre a agenda prevista e o equilíbrio é a margem de segurança.',
      [['Previsto 150, equilíbrio 120: a folga é de ___ atendimentos.', '30'], ['Folga pequena: um mês fraco já dá ___.', 'prejuízo']],
      'Índice de margem = margem ÷ preço: quantos centavos de cada real pagam o fixo.')
  ];
  D['r3:p2'] = [
    Q('Atendimento não se divide',
      L(30, 80, 290, 80, 'il-line') + [[40, '119'], [120, '120'], [200, '121'], [280, '122']].map(k => L(k[0], 72, k[0], 88, 'il-line') + t(k[0], 108, k[1], 'il-t', 'middle')).join('') +
      C(144, 80, 6, 'f-bad') + t(144, 60, '120,3', 'il-b', 'middle') + AR(150, 80, 194, 80, 'st-amber') + t(236, 56, 'sobe para 121', 'il-b', 'middle') + t(160, 136, 'em 120 ainda falta um pedaço do fixo', 'il-s', 'middle'),
      'Reta numérica: o equilíbrio de 120,3 atendimentos sobe para 121',
      'Atendimento não se divide: se o equilíbrio dá 120,3, é preciso fazer 121.',
      [['Equilíbrio de 120,3 atendimentos pede ___.', '121'], ['Arredonde sempre para ___.', 'cima']]),
    Q('Depois do equilíbrio',
      L(30, 90, 295, 90, 'il-axis') + L(30, 20, 30, 130, 'il-axis') + R(30, 90, 94, 32, 'f-badsoft', 0) + R(124, 58, 171, 32, 'f-oksoft', 0) +
      L(40, 122, 290, 30, 'st-ink') + C(124, 90, 5, 'f-ink') + t(124, 140, 'equilíbrio', 'il-b', 'middle') +
      t(36, 100, 'prejuízo', 'il-s') + t(238, 78, 'lucro', 'il-b', 'middle') + t(40, 30, 'resultado', 'il-s'),
      'Gráfico de resultado: abaixo do equilíbrio há prejuízo; acima dele, cada atendimento adiciona lucro',
      'Passou do equilíbrio, cada atendimento a mais vira lucro igual à sua margem.',
      [['Depois do equilíbrio, o fixo já está ___.', 'pago'], ['Cada novo atendimento soma sua ___ ao lucro.', 'margem']],
      'Fixo alto amplia o lucro acima do equilíbrio e o prejuízo abaixo.'),
    Q('Mix muda a média',
      L(30, 118, 290, 118, 'il-axis') + R(60, 93, 70, 25, 'f-ambersoft il-box', 4) + R(190, 28, 70, 90, 'f-water', 4) +
      L(30, 60, 290, 60, 'il-dash-ink') + t(95, 86, 'R$ 70', 'il-b', 'middle') + t(225, 22, 'R$ 250', 'il-b', 'middle') +
      t(95, 136, 'convênio', 'il-s', 'middle') + t(225, 136, 'particular', 'il-s', 'middle') + t(130, 54, 'média 50/50: R$ 160', 'il-s', 'middle'),
      'Duas barras de margem, convênio R$ 70 e particular R$ 250, com a média de R$ 160 numa mistura meio a meio',
      'Serviços de margem maior puxam a média para cima e o equilíbrio para baixo.',
      [['Mais atendimentos de margem ___ reduzem o equilíbrio.', 'alta'], ['O equilíbrio usa a margem ___ da mistura.', 'média']])
  ];
  D['r3:p3'] = [
    Q('Margem e índice',
      board([['Preço', 'R$ 200'], ['− variável (20) e cartão (20)', 'R$ 40'], ['= margem', 'R$ 160']], 34) + t(160, 140, 'índice: 160 ÷ 200 = 80%', 'il-b', 'middle'),
      'Preço de R$ 200 menos R$ 40 de variável e cartão dá margem de R$ 160, índice de 80%',
      'Preço menos variável e cartão dá a margem; margem ÷ preço dá o índice.',
      [['R$ 200 − 20 − 20 = R$ ___ de margem.', '160'], ['Índice = 160 ÷ 200 = ___%.', '80']]),
    Q('Quantos atendimentos',
      board([['Custo fixo do mês', 'R$ 28.000'], ['÷ margem por atendimento', 'R$ 160'], ['= atendimentos no equilíbrio', '175']], 34) + t(160, 140, '175 ÷ 22 dias ≈ 8 por dia', 'il-b', 'middle'),
      'R$ 28.000 de custo fixo divididos pela margem de R$ 160 dão 175 atendimentos; em 22 dias, cerca de 8 por dia',
      'Divida o fixo pela margem; depois divida pelos dias de agenda.',
      [['R$ 28.000 ÷ R$ 160 = ___ atendimentos.', '175'], ['Divida pelos dias úteis para achar o equilíbrio por ___.', 'dia']]),
    Q('Resultado e folga',
      R(12, 14, 142, 118, 'f-surface il-box', 10) + t(83, 36, 'Resultado', 'il-b', 'middle') + t(83, 62, '200 × 160', 'il-t', 'middle') + t(83, 82, '− 28.000', 'il-t', 'middle') + L(34, 90, 132, 90, 'il-line') + t(83, 114, 'R$ 4.000', 'il-b', 'middle') +
      R(166, 14, 142, 118, 'f-ambersoft il-box', 10) + t(237, 36, 'Folga', 'il-b', 'middle') + t(237, 62, '(200 − 175)', 'il-t', 'middle') + t(237, 82, '÷ 200', 'il-t', 'middle') + L(188, 90, 286, 90, 'il-line') + t(237, 114, '12,5%', 'il-b', 'middle'),
      'Dois cartões: resultado de R$ 4.000 e folga de 12,5% da agenda',
      'Margem total menos o fixo dá o resultado; a folga dá a margem de segurança.',
      [['Resultado = 200 × 160 − 28.000 = R$ ___.', '4.000'], ['Segurança = (200 − 175) ÷ 200 = ___%.', '12,5']])
  ];
  D['r3:p4'] = [
    Q('O desconto come a margem',
      t(10, 34, 'preço 100', 'il-b') + R(80, 18, 88, 24, 'f-ambersoft il-box', 3) + R(168, 18, 132, 24, 'f-oksoft il-box', 3) + t(124, 35, 'custos 40', 'il-t', 'middle') + t(234, 35, 'margem 60', 'il-b', 'middle') +
      t(10, 84, 'preço 90', 'il-b') + R(80, 68, 88, 24, 'f-ambersoft il-box', 3) + R(168, 68, 110, 24, 'f-oksoft il-box', 3) + t(124, 85, 'custos 40', 'il-t', 'middle') + t(223, 85, 'margem 50', 'il-b', 'middle') +
      t(10, 108, '(−10%)', 'il-s') + t(160, 134, 'os custos não caem com o desconto', 'il-s', 'middle'),
      'Duas barras: preço 100 com margem 60; com 10% de desconto, preço 90 e margem 50, enquanto os custos seguem em 40',
      'O desconto sai inteiro da margem, que é menor que o preço.',
      [['Preço 100, margem 60: com 10% off, a margem cai para ___.', '50'], ['Dez por cento do preço pesam mais na ___.', 'margem']],
      'Para manter a margem total: 60 ÷ 50 = 1,2. São 20% mais pacientes.'),
    Q('Equilíbrio de caixa',
      t(10, 34, 'contábil', 'il-b') + R(80, 18, 130, 24, 'f-ambersoft il-box', 3) + R(210, 18, 90, 24, 'il-hatch', 3) + t(145, 35, 'fixo', 'il-t', 'middle') + t(255, 35, 'depreciação', 'il-t', 'middle') +
      t(10, 90, 'de caixa', 'il-b') + R(80, 74, 130, 24, 'f-ambersoft il-box', 3) + R(210, 74, 90, 24, 'f-water', 3) + t(145, 91, 'fixo', 'il-t', 'middle') + t(255, 91, 'parcela', 'il-w', 'middle') +
      t(160, 128, 'sai a depreciação, entra a parcela', 'il-b', 'middle'),
      'Duas barras: o equilíbrio contábil inclui a depreciação; o de caixa a troca pela parcela da dívida',
      'No equilíbrio de caixa, a depreciação sai da conta e a parcela da dívida entra.',
      [['A depreciação não é saída de ___.', 'dinheiro'], ['A parcela do financiamento sai do ___.', 'caixa']]),
    Q('Antes de abrir',
      P('M90 115 A70 70 0 0 1 125 54.4', 'st-bad') + P('M125 54.4 A70 70 0 0 1 195 54.4', 'st-amber') + P('M195 54.4 A70 70 0 0 1 230 115', 'st-ok') +
      L(160, 115, 101, 106, 'st-ink') + C(160, 115, 5, 'f-ink') + t(160, 140, 'margem de segurança: 5%', 'il-b', 'middle') + t(70, 105, 'frágil', 'il-s', 'middle') + t(250, 105, 'folgada', 'il-s', 'middle') +
      t(160, 28, 'compare com a agenda realista', 'il-s', 'middle'),
      'Medidor de margem de segurança com o ponteiro em 5%, na zona frágil',
      'Compare o equilíbrio com a agenda realista antes de investir.',
      [['Se o equilíbrio exige mais pacientes do que cabem, mude o ___.', 'plano'], ['Segurança de 5% significa que um mês fraco vira ___.', 'prejuízo']])
  ];
  /* ===== Região 4 · Mercado dos Preços ===== */
  D['r4:p1'] = [
    Q('Piso e teto',
      R(52, 24, 26, 100, 'f-line il-box', 6) + R(52, 98, 26, 26, 'f-ambersoft il-box', 6) + R(52, 24, 26, 26, 'f-soft il-box', 6) + C(65, 66, 7, 'f-ok') +
      L(80, 111, 94, 111, 'il-line') + t(98, 115, 'piso: cobre os custos', 'il-b') +
      L(80, 70, 94, 70, 'il-line') + t(98, 74, 'o preço mora entre os dois', 'il-t') +
      L(80, 37, 94, 37, 'il-line') + t(98, 41, 'teto: o que aceitam pagar', 'il-b'),
      'Régua vertical: embaixo o piso, que cobre os custos; em cima o teto, o que o paciente aceita pagar; o preço fica entre os dois',
      'O custo define o piso; quem paga define o teto; o preço mora entre os dois.',
      [['O ___ cobre variável, fixo rateado e impostos.', 'piso'], ['O teto vem do que o paciente aceita ___.', 'pagar']]),
    Q('Imposto é fatia do preço',
      t(160, 24, 'Preço cobrado: R$ 100', 'il-b', 'middle') +
      R(40, 36, 24, 34, 'f-badsoft il-box', 3) + R(64, 36, 144, 34, 'f-ambersoft il-box', 3) + R(208, 36, 72, 34, 'f-oksoft il-box', 3) +
      t(136, 58, 'custos 60', 'il-t', 'middle') + t(244, 58, 'lucro 30', 'il-t', 'middle') +
      AR(52, 106, 52, 76, 'st-bad') + t(52, 124, 'imposto e cartão: 10', 'il-b') + t(52, 142, 'uma fatia do preço, não do custo', 'il-s'),
      'Barra de preço R$ 100 dividida em imposto e cartão R$ 10, custos R$ 60 e lucro R$ 30',
      'Imposto e cartão são fatias do preço cobrado, não do custo.',
      [['Se o imposto é 10% do preço, de R$ 100 saem R$ ___.', '10'], ['Por isso a conta do preço ___, em vez de somar.', 'divide']]),
    Q('Markup multiplica o custo',
      R(20, 50, 80, 40, 'f-ambersoft il-box', 4) + t(60, 75, 'custo 50', 'il-b', 'middle') +
      AR(108, 70, 146, 70, 'st-amber') + t(127, 52, '× 2', 'il-b', 'middle') +
      R(154, 50, 80, 40, 'f-ambersoft il-box', 4) + R(234, 50, 80, 40, 'f-oksoft il-box', 4) +
      t(194, 75, 'custo 50', 'il-t', 'middle') + t(274, 75, 'sobra 50', 'il-t', 'middle') +
      t(234, 38, 'preço 100', 'il-b', 'middle') + t(160, 120, 'markup 2: o preço é o dobro do custo', 'il-b', 'middle'),
      'Custo de 50 multiplicado por 2 resulta em preço de 100, do qual 50 sobram',
      'Markup é o multiplicador do custo; a margem é a fatia que sobra do preço.',
      [['Preço = custo × ___.', 'markup'], ['Preço-alvo = piso mais o ___ desejado.', 'lucro']])
  ];
  D['r4:p2'] = [
    Q('Divida, não some',
      R(10, 12, 146, 124, 'f-badsoft il-box', 10) + t(83, 34, 'Somar 10%', 'il-b', 'middle') + t(83, 58, '70 + 10% = 77', 'il-t', 'middle') + t(83, 82, 'imposto: 7,70', 'il-t', 'middle') + L(30, 92, 136, 92, 'il-line') + t(83, 114, 'sobra 69,30', 'il-b', 'middle') +
      R(164, 12, 146, 124, 'f-oksoft il-box', 10) + t(237, 34, 'Dividir', 'il-b', 'middle') + t(237, 58, '70 ÷ 0,9 = 77,78', 'il-t', 'middle') + t(237, 82, 'imposto: 7,78', 'il-t', 'middle') + L(184, 92, 290, 92, 'il-line') + t(237, 114, 'sobra 70,00', 'il-b', 'middle'),
      'Duas contas: somar 10% ao custo de 70 deixa sobrar 69,30; dividir por 0,9 deixa sobrar os 70 inteiros',
      'O imposto incide sobre o preço, maior que o custo: por isso se divide.',
      [['Imposto de 10%, custo 70: preço = 70 ÷ ___.', '0,9'], ['Somar 10% dá R$ 77, mas não fecha a ___.', 'conta']],
      'Confira: preço menos imposto tem de sobrar o custo.'),
    Q('Markup não é margem',
      L(30, 120, 290, 120, 'il-axis') +
      R(60, 80, 60, 40, 'f-ambersoft il-box', 3) + R(60, 40, 60, 40, 'f-oksoft il-box', 3) + t(90, 104, 'custo', 'il-t', 'middle') + t(90, 64, 'margem', 'il-t', 'middle') +
      R(200, 100, 60, 20, 'f-ambersoft il-box', 3) + R(200, 40, 60, 60, 'f-oksoft il-box', 3) + t(230, 114, 'custo', 'il-s', 'middle') + t(230, 74, 'margem', 'il-t', 'middle') +
      t(90, 30, 'markup 2', 'il-b', 'middle') + t(230, 30, 'markup 4', 'il-b', 'middle') + t(90, 140, 'margem 50%', 'il-b', 'middle') + t(230, 140, 'margem 75%', 'il-b', 'middle'),
      'Duas colunas de preço 100: com markup 2 a margem é metade; com markup 4, três quartos',
      'Markup 2 deixa metade do preço de margem; markup 4, três quartos.',
      [['Markup 2: custo 50, preço 100, margem de ___%.', '50'], ['Margem = 1 − 1 ÷ ___.', 'markup']]),
    Q('Convênio abaixo do piso',
      L(26, 39, 294, 39, 'il-dash-amber') + t(30, 32, 'piso: R$ 90', 'il-b') +
      L(26, 100, 294, 100, 'il-dash-ink') + t(30, 117, 'variável: R$ 40', 'il-b') +
      R(220, 76, 40, 24, 'f-ok', 4) + C(240, 76, 5, 'f-ink') + t(210, 72, 'convênio paga R$ 60', 'il-b', 'end') + t(210, 92, 'margem de R$ 20', 'il-s', 'end'),
      'Régua de preços: o convênio paga R$ 60, abaixo do piso de R$ 90 e acima do variável de R$ 40, deixando R$ 20 de margem',
      'Abaixo do piso e acima do variável, ainda ajuda a pagar o fixo.',
      [['Se paga menos que o variável, cada atendimento dá ___.', 'prejuízo'], ['Em horário vago, margem positiva é ___.', 'ganho']],
      'Não tome a vaga de quem paga mais.')
  ];
  D['r4:p3'] = [
    Q('Do custo ao piso',
      board([['Fixo por atendimento: 12.000 ÷ 400', 'R$ 30'], ['+ variável', 'R$ 30'], ['piso: 60 ÷ (1 − 0,20)', 'R$ 75']], 34),
      'Fixo de R$ 30 mais variável de R$ 30 dão custo de R$ 60; com 20% de imposto e cartão, o piso é R$ 75',
      'Some variável e fixo por atendimento; depois divida por (1 − %).',
      [['R$ 12.000 ÷ 400 = R$ ___ de fixo por atendimento.', '30'], ['Piso = R$ 60 ÷ (1 − 0,20) = R$ ___.', '75']]),
    Q('Fatias do preço-alvo',
      t(160, 22, 'Todo o preço = 1,00', 'il-b', 'middle') +
      R(36, 32, 48, 34, 'f-badsoft il-box', 3) + R(84, 32, 24, 34, 'f-oksoft il-box', 3) + R(108, 32, 168, 34, 'f-ambersoft il-box', 3) +
      t(60, 54, '0,20', 'il-t', 'middle') + t(192, 54, '0,70', 'il-b', 'middle') + t(60, 82, 'imposto', 'il-s', 'middle') + t(96, 100, 'lucro 0,10', 'il-s', 'middle') + t(192, 82, 'sobra para o custo', 'il-s', 'middle') +
      t(160, 134, 'R$ 70 ÷ 0,70 = R$ 100', 'il-b', 'middle'),
      'Preço dividido em imposto 0,20, lucro 0,10 e custo 0,70; com custo de R$ 70, o preço-alvo é R$ 100',
      'No preço-alvo, reserve imposto e lucro como fatias antes de dividir.',
      [['Divisor = 1 − 0,20 − 0,10 = ___.', '0,70'], ['R$ 70 ÷ 0,70 = R$ ___.', '100']]),
    Q('Antes e depois do desconto',
      L(20, 120, 130, 120, 'il-axis') + R(34, 45, 38, 75, 'f-oksoft il-box', 3) + R(82, 58, 38, 62, 'f-ambersoft il-box', 3) +
      t(53, 38, 'R$ 50', 'il-b', 'middle') + t(101, 52, 'R$ 41', 'il-b', 'middle') + t(53, 138, 'antes', 'il-s', 'middle') + t(101, 138, 'depois', 'il-s', 'middle') +
      t(150, 40, 'Antes: 100 × 0,90 − 40', 'il-t') + t(150, 64, 'Depois: 90 × 0,90 − 40', 'il-t') + R(150, 80, 70, 28, 'f-badsoft il-box', 8) + t(185, 99, '−18%', 'il-b', 'middle') + t(228, 99, 'de margem', 'il-s'),
      'Margem antes do desconto, R$ 50, e depois, R$ 41, uma queda de 18%',
      'Calcule a margem antes e depois do desconto e compare.',
      [['Antes: 100 × 0,90 − 40 = ___.', '50'], ['Depois: 90 × 0,90 − 40 = ___.', '41']])
  ];
  D['r4:p4'] = [
    Q('O horário vazio',
      [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = 36 + (i % 4) * 62, y = 26 + Math.floor(i / 4) * 40; return i === 6 ? R(x, y, 54, 30, 'il-empty', 5) : R(x, y, 54, 30, 'f-water', 5); }).join('') +
      AR(205, 116, 205, 98, 'st-ok') + t(205, 130, 'vazio: convênio deixa R$ 30', 'il-b', 'middle') + t(205, 146, 'sem tomar a vaga de quem paga mais', 'il-s', 'middle'),
      'Agenda com sete horários ocupados e um vazio, que o convênio poderia preencher com R$ 30 de margem',
      'Horário que ficaria vazio: margem positiva ajuda o fixo, se não tomar vaga de quem paga mais.',
      [['Um horário vazio não gera ___.', 'receita'], ['Aceitar só vale se não tirar a vaga de quem paga ___.', 'mais']]),
    Q('Alvo acima do teto',
      L(30, 120, 290, 120, 'il-axis') + R(60, 36, 80, 84, 'f-ambersoft il-box', 4) + R(60, 36, 80, 14, 'il-hatch', 4) + R(190, 50, 80, 70, 'f-water', 4) +
      L(30, 50, 290, 50, 'il-dash-ink') + t(290, 44, 'teto do mercado', 'il-s', 'end') +
      t(100, 30, 'alvo R$ 120', 'il-b', 'middle') + t(230, 100, 'teto R$ 100', 'il-w', 'middle') + t(160, 140, 'o teto você não move', 'il-b', 'middle'),
      'Duas barras: o preço-alvo de R$ 120 passa da linha do teto de mercado, de R$ 100',
      'O teto não obedece à sua conta: mexa no que você controla.',
      [['Alvo acima do teto: reveja custo, volume ou a margem ___.', 'desejada'], ['Subir além do que o mercado paga esvazia a ___.', 'agenda']]),
    Q('Anúncio tem regra',
      P('M40 66 L96 40 L96 100 L40 76Z', 'f-amber il-box') + R(26, 64, 16, 14, 'f-ink', 3) + R(52, 98, 14, 22, 'f-ink', 3) +
      P('M108 56 Q122 70 108 84', 'st-ink') + P('M118 46 Q142 70 118 94', 'st-ink') +
      R(160, 28, 140, 84, 'f-surface il-box', 10) + t(230, 54, 'Publicidade médica', 'il-b', 'middle') + t(230, 74, 'tem regras do', 'il-t', 'middle') + t(230, 94, 'conselho (CFM)', 'il-t', 'middle') +
      t(160, 138, 'confira a resolução vigente', 'il-s', 'middle'),
      'Megafone ao lado de um aviso: publicidade médica tem regras do conselho, o CFM',
      'Desconto anunciado é publicidade: confira as regras do conselho antes de divulgar.',
      [['A publicidade médica tem regras do ___.', 'CFM'], ['Confira a resolução ___ antes de anunciar.', 'vigente']])
  ];
  /* ===== Região 5 · Fortaleza do Caixa ===== */
  D['r5:p1'] = [
    Q('Os três prazos',
      t(10, 40, 'PMR', 'il-b') + C(70, 34, 5, 'f-water') + AR(70, 34, 280, 34, 'st-water') + t(70, 24, 'vendi', 'il-s') + t(280, 24, 'recebi', 'il-s', 'end') +
      t(10, 88, 'PME', 'il-b') + C(70, 82, 5, 'f-amber') + AR(70, 82, 200, 82, 'st-amber') + t(70, 72, 'comprei', 'il-s') + t(200, 72, 'usei', 'il-s', 'end') +
      t(10, 136, 'PMP', 'il-b') + C(70, 130, 5, 'f-ok') + AR(70, 130, 240, 130, 'st-ok') + t(70, 120, 'comprei', 'il-s') + t(240, 120, 'paguei', 'il-s', 'end'),
      'Três setas de tempo: PMR vai da venda ao recebimento; PME da compra ao uso; PMP da compra ao pagamento',
      'Três prazos médios: esperar para receber, material parado e demora para pagar.',
      [['PMR é o prazo médio de ___.', 'recebimento'], ['PME é o prazo médio de ___.', 'estocagem'], ['PMP é o prazo médio de ___.', 'pagamento']]),
    Q('A conta da NCG',
      R(10, 16, 142, 50, 'f-ambersoft il-box', 8) + t(81, 46, 'a receber', 'il-b', 'middle') + t(166, 46, '+', 'il-b', 'middle') + R(180, 16, 130, 50, 'f-ambersoft il-box', 8) + t(245, 46, 'estoque', 'il-b', 'middle') +
      R(10, 84, 142, 50, 'f-oksoft il-box', 8) + t(81, 114, '− fornecedores', 'il-b', 'middle') + t(166, 114, '=', 'il-b', 'middle') + R(180, 84, 130, 50, 'f-water', 8) + t(245, 114, 'NCG', 'il-w', 'middle'),
      'Quatro caixas: contas a receber mais estoque, menos fornecedores, igual à NCG',
      'NCG é o dinheiro seu preso na operação, menos o que o fornecedor financia.',
      [['NCG = a receber + estoques − ___.', 'fornecedores'], ['O que o fornecedor financia entra com sinal de ___.', 'menos']]),
    Q('Filme, foto e extrato',
      R(25, 24, 60, 46, 'f-surface il-ring', 4) + [0, 1, 2].map(i => R(30 + i * 19, 32, 15, 30, 'f-line', 2)).join('') + t(55, 92, 'DRE', 'il-b', 'middle') + t(55, 110, 'o filme', 'il-s', 'middle') + t(55, 126, 'do período', 'il-s', 'middle') +
      R(130, 24, 60, 46, 'f-surface il-ring', 4) + C(146, 40, 5, 'f-amber') + P('M134 66 L152 46 L162 58 L170 50 L186 66Z', 'f-ok') + t(160, 92, 'Balanço', 'il-b', 'middle') + t(160, 110, 'a foto', 'il-s', 'middle') + t(160, 126, 'de um dia', 'il-s', 'middle') +
      R(235, 24, 60, 46, 'f-surface il-ring', 4) + L(244, 36, 286, 36, 'il-line') + L(244, 47, 274, 47, 'il-line') + L(244, 58, 280, 58, 'il-line') + t(265, 92, 'Fluxo de caixa', 'il-b', 'middle') + t(265, 110, 'o extrato', 'il-s', 'middle') + t(265, 126, 'do dinheiro real', 'il-s', 'middle'),
      'Três ícones: a DRE como filme do período, o balanço como foto de um dia e o fluxo de caixa como extrato',
      'DRE é o filme do período; o balanço, a foto de um dia; o fluxo de caixa, o extrato.',
      [['A ___ conta o que aconteceu no período.', 'DRE'], ['O balanço é a foto de um ___.', 'dia'], ['O fluxo de caixa mostra o dinheiro ___.', 'real']])
  ];
  D['r5:p2'] = [
    Q('Rio e banheira',
      P('M30 30 L110 30 L110 44', 'st-ink') + [0, 1, 2].map(i => P('M' + (110) + ' ' + (52 + i * 12) + ' q-3 4 0 8 q3 -4 0 -8', 'f-water')).join('') +
      R(70, 76, 190, 46, 'il-tank', 14) + R(74, 94, 182, 24, 'f-soft-strong', 10) +
      t(30, 22, 'fluxo: o que passa', 'il-b') + AR(250, 66, 210, 96, 'st-ink') + t(290, 62, 'NCG: nível', 'il-b', 'end') + t(290, 78, 'agora', 'il-b', 'end'),
      'Banheira com torneira: a água que passa é o fluxo; o nível da água na banheira é a NCG',
      'O fluxo é a água que passa no período; a NCG é o nível da banheira agora.',
      [['O fluxo de caixa mostra o que ___ no período.', 'passou'], ['A NCG mostra o que está ___ agora.', 'parado']]),
    Q('Valor por dia × dias',
      t(10, 22, 'convênio: 12 dias de venda esperando', 'il-b') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => R(10 + i * 25, 32, 22, 26, 'f-water', 3)).join('') +
      t(10, 92, 'particular à vista: nenhum dia', 'il-b') + R(10, 102, 22, 26, 'il-empty', 3) + t(44, 120, '0 dia, nada preso', 'il-s') + t(160, 146, 'cada bloco = um dia de vendas na mão do cliente', 'il-s', 'middle'),
      'Doze blocos de dias de venda presos no convênio contra nenhum bloco no particular à vista',
      'Dinheiro preso = valor por dia × dias esperando.',
      [['O valor anual ÷ 365 dá o valor por ___.', 'dia'], ['Quanto maior o prazo do convênio, maior o saldo ___.', 'preso']]),
    Q('Lucro mais depreciação',
      R(10, 36, 88, 52, 'f-oksoft il-box', 8) + t(54, 58, 'lucro', 'il-b', 'middle') + t(54, 76, '40 mil', 'il-t', 'middle') + t(108, 68, '+', 'il-b', 'middle') +
      R(118, 36, 100, 52, 'il-hatch', 8) + t(168, 58, 'depreciação', 'il-b', 'middle') + t(168, 76, '10 mil', 'il-t', 'middle') + t(228, 68, '=', 'il-b', 'middle') +
      R(238, 36, 72, 52, 'f-water', 8) + t(274, 58, 'caixa', 'il-w', 'middle') + t(274, 76, '50 mil', 'il-w', 'middle') +
      t(160, 120, 'antes de contar a NCG', 'il-s', 'middle') + t(168, 20, 'não saiu dinheiro', 'il-s', 'middle'),
      'Lucro de 40 mil mais depreciação de 10 mil resultam em 50 mil de caixa, antes de contar a NCG',
      'A depreciação reduz o lucro, mas não tira dinheiro do caixa.',
      [['No fluxo de caixa, a depreciação é somada de ___.', 'volta'], ['Comprar equipamento tira dinheiro do caixa de uma ___.', 'vez']],
      'EBITDA: o resultado da operação antes de juros, impostos e depreciação.')
  ];
  D['r5:p3'] = [
    Q('Dinheiro a receber',
      board([['Receita anual ÷ 365: 730 ÷ 365', '2 mil/dia'], ['× dias esperando (PMR)', '45'], ['= a receber', '90 mil']], 34),
      'Receita de 730 mil por ano dá 2 mil por dia; com 45 dias de espera, são 90 mil a receber',
      'Venda por dia vezes os dias de espera é o dinheiro preso a receber.',
      [['R$ 730 mil ÷ 365 = R$ ___ mil por dia.', '2'], ['2 mil × 45 dias = ___ mil a receber.', '90']]),
    Q('A NCG em barras',
      L(20, 124, 300, 124, 'il-axis') +
      R(30, 52, 50, 72, 'f-water', 3) + R(100, 36, 50, 16, 'f-amber', 3) + R(100, 52, 50, 72, 'f-line', 0) + R(170, 60, 50, 64, 'f-line', 0) + R(170, 36, 50, 24, 'f-badsoft il-box', 3) + R(240, 60, 50, 64, 'f-ok', 3) +
      t(55, 44, '90', 'il-b', 'middle') + t(125, 28, '+20', 'il-b', 'middle') + t(195, 28, '−30', 'il-b', 'middle') + t(265, 52, '80', 'il-b', 'middle') +
      t(55, 142, 'a receber', 'il-s', 'middle') + t(125, 142, 'estoque', 'il-s', 'middle') + t(195, 142, 'fornecedores', 'il-s', 'middle') + t(265, 142, 'NCG', 'il-b', 'middle'),
      'Barras em cascata em mil reais: 90 a receber, mais 20 de estoque, menos 30 de fornecedores, resultam em NCG de 80',
      'Some o que está preso e subtraia o que o fornecedor financia.',
      [['90 + 20 − 30 = ___ mil de NCG.', '80'], ['O estoque usa o ___, não a receita.', 'CPV']]),
    Q('Custo de antecipar',
      t(10, 24, 'Antecipar R$ 20.000', 'il-b') + R(10, 32, 220, 24, 'f-badsoft il-box', 4) + t(238, 49, 'custo 300', 'il-t') +
      t(10, 84, 'Retorno do dinheiro', 'il-b') + R(10, 92, 183, 24, 'f-oksoft il-box', 4) + R(193, 92, 37, 24, 'il-hatch', 4) + t(238, 109, 'retorno 250', 'il-t') +
      t(10, 140, 'R$ 20.000 × 1,5% = R$ 300; falta R$ 50', 'il-b'),
      'Duas barras: custo de antecipar, R$ 300 por mês, contra retorno do dinheiro de R$ 250; faltam R$ 50',
      'Converta a taxa em reais e compare com o que o dinheiro vai gerar.',
      [['R$ 20.000 × 1,5% = R$ ___ por mês.', '300'], ['Se o retorno é R$ 250, o ganho líquido é −R$ ___.', '50']])
  ];
  D['r5:p4'] = [
    Q('Lucro sem caixa',
      AR(80, 72, 80, 22, 'st-ok') + t(80, 92, 'lucro', 'il-b', 'middle') + AR(240, 22, 240, 72, 'st-bad') + t(240, 92, 'caixa', 'il-b', 'middle') +
      R(14, 104, 92, 34, 'f-ambersoft il-box', 8) + t(60, 125, 'receber devagar', 'il-s', 'middle') + R(114, 104, 92, 34, 'f-ambersoft il-box', 8) + t(160, 125, 'estoque maior', 'il-s', 'middle') + R(214, 104, 92, 34, 'f-ambersoft il-box', 8) + t(260, 125, 'equipamento', 'il-s', 'middle'),
      'Lucro subindo e caixa descendo, com três causas: receber devagar, estoque maior e compra de equipamento',
      'Lucro e caixa podem andar em direções opostas: o dinheiro pode estar preso.',
      [['Receber mais devagar ___ caixa.', 'prende'], ['Vender mais, no começo, ___ a NCG.', 'aumenta']]),
    Q('Feche o vazamento',
      R(110, 36, 100, 84, 'il-tank', 10) + R(113, 70, 94, 47, 'f-soft-strong', 6) + C(160, 118, 4, 'f-bad') +
      [0, 1].map(i => P('M160 ' + (124 + i * 10) + ' q-3 4 0 8 q3 -4 0 -8', 'f-bad')).join('') +
      AR(60, 100, 118, 118, 'st-bad') + t(56, 92, 'vazamento', 'il-b', 'middle') +
      R(236, 30, 46, 10, 'f-muted', 3) + R(254, 40, 10, 10, 'f-muted', 2) + C(259, 62, 4, 'f-water') + t(259, 22, 'crédito', 'il-s', 'middle') + t(259, 84, 'mais caro', 'il-s', 'middle') +
      t(160, 144, 'primeiro feche o ralo', 'il-b', 'middle'),
      'Caixa d’água com um vazamento: primeiro feche o ralo; o crédito é a torneira mais cara',
      'Antes de buscar crédito, feche o vazamento: receba antes e estoque menos.',
      [['A fonte mais barata é gerar caixa na ___.', 'operação'], ['Um sinal na marcação da cirurgia faz o dinheiro entrar ___.', 'antes']]),
    Q('Bate com a bilheteria',
      [0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => R(14 + c * 22, 22 + r * 22, 18, 16, 'f-water', 4)).join('')).join('') +
      t(76, 98, 'na sala: 18', 'il-b', 'middle') + t(76, 114, 'agenda', 'il-s', 'middle') + t(172, 62, '=', 'il-b', 'middle') +
      R(196, 24, 112, 52, 'f-ambersoft il-box', 8) + t(252, 46, 'bilheteria', 'il-b', 'middle') + t(252, 66, '18 ingressos', 'il-t', 'middle') +
      t(252, 98, 'valores recebidos', 'il-s', 'middle') + t(160, 140, 'quem cobra não é quem confere', 'il-b', 'middle'),
      'Uma sala com 18 pessoas que precisa bater com 18 ingressos vendidos, como a agenda com os valores recebidos',
      'Cruze os atendimentos da agenda com os valores recebidos: tem de bater.',
      [['Quem cobra não deve ser quem ___.', 'confere'], ['Dois registros diferentes dificultam esconder um ___.', 'desvio']])
  ];
  /* ===== Região 6 · Abismo de Dezembro ===== */
  D['r6:p1'] = [
    Q('O extrato do futuro',
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => R(10 + i * 23.5, 46, 20, 34, i === 0 ? 'f-water' : 'f-surface il-empty', 3)).join('') +
      t(20, 100, 'hoje', 'il-b', 'middle') + t(298, 100, '13', 'il-s', 'middle') + AR(40, 30, 296, 30, 'st-muted') + t(168, 22, '13 semanas à frente', 'il-s', 'middle') +
      t(160, 128, 'saldo + entradas − saídas, semana a semana', 'il-b', 'middle'),
      'Faixa com 13 semanas futuras, a primeira já preenchida, como um extrato que ainda não aconteceu',
      'O fluxo projetado é o extrato do futuro, semana a semana.',
      [['Saldo final = saldo inicial + entradas − ___.', 'saídas'], ['A projeção mostra cada semana ___ de ela chegar.', 'antes']]),
    Q('A data do dinheiro',
      L(30, 80, 290, 80, 'il-line') + C(70, 80, 8, 'f-water') + C(250, 80, 8, 'f-ok') +
      t(70, 62, 'atendimento', 'il-b', 'middle') + t(70, 108, 'dia 5', 'il-s', 'middle') + t(250, 62, 'dinheiro entra', 'il-b', 'middle') + t(250, 108, 'dia 35', 'il-s', 'middle') +
      t(70, 36, 'DRE olha aqui', 'il-s', 'middle') + t(250, 36, 'caixa olha aqui', 'il-s', 'middle') + AR(100, 128, 220, 128, 'st-amber') + t(160, 144, '30 dias de espera', 'il-s', 'middle'),
      'Linha do tempo: o atendimento no dia 5, que conta na DRE, e o dinheiro entrando no dia 35, que conta no caixa',
      'No regime de caixa, o que conta é o dia em que o dinheiro entra na conta.',
      [['A DRE olha a data do ___.', 'atendimento'], ['O caixa olha a data do ___.', 'dinheiro']]),
    Q('Buraco no meio do mês',
      L(30, 76, 290, 76, 'il-axis') + L(30, 62, 290, 62, 'il-dash-amber') + t(66, 56, 'reserva', 'il-s') +
      poly([[40, 50], [110, 100], [180, 84], [250, 44]], 'st-water') + [[40, 50], [110, 100], [180, 84], [250, 44]].map(p => C(p[0], p[1], 5, 'f-water')).join('') +
      t(110, 122, 'aluguel e folha', 'il-b', 'middle') + t(40, 142, 'sem 1', 'il-s', 'middle') + t(110, 142, 'sem 2', 'il-s', 'middle') + t(180, 142, 'sem 3', 'il-s', 'middle') + t(250, 142, 'sem 4', 'il-s', 'middle'),
      'Saldo semanal: positivo na primeira semana, abaixo de zero na segunda, e só volta acima da reserva no fim do mês',
      'O mês pode fechar positivo e faltar dinheiro na semana em que vencem aluguel e folha.',
      [['O buraco pode aparecer no ___ do mês.', 'meio'], ['A reserva é um saldo mínimo que a projeção não deve ___.', 'furar']])
  ];
  D['r6:p2'] = [
    Q('Entrada atrasa, saída não',
      t(10, 40, 'saídas', 'il-b') + L(70, 40, 300, 40, 'il-axis') + C(90, 40, 7, 'f-bad') + t(90, 24, 'aluguel e folha', 'il-s', 'middle') +
      t(10, 110, 'entradas', 'il-b') + L(70, 110, 300, 110, 'il-axis') + C(250, 110, 7, 'f-ok') + t(250, 94, 'convênio paga', 'il-s', 'middle') +
      AR(98, 46, 242, 104, 'st-amber') + t(160, 64, 'buraco', 'il-b', 'middle') + t(70, 140, 'semana 1', 'il-s') + t(300, 140, 'semana 4', 'il-s', 'end'),
      'Duas linhas do tempo: as saídas vencem na semana 1 e as entradas do convênio chegam só na semana 4',
      'Lucro no mês não paga conta na semana: entradas atrasam, saídas têm data.',
      [['O convênio paga semanas ___; o aluguel não espera.', 'depois'], ['Esse descasamento cria o ___ no caixa.', 'buraco']]),
    Q('O ponto mais fundo',
      L(30, 70, 290, 70, 'il-axis') + R(50, 10, 36, 60, 'f-oksoft il-box', 3) + R(110, 50, 36, 20, 'f-oksoft il-box', 3) + R(170, 70, 36, 18, 'f-badsoft il-box', 3) + R(230, 62, 36, 8, 'f-oksoft il-box', 3) +
      t(68, 108, '+30', 'il-b', 'middle') + t(128, 108, '+10', 'il-b', 'middle') + t(188, 108, '−8', 'il-b', 'middle') + t(248, 108, '+4', 'il-b', 'middle') +
      t(188, 134, 'menor saldo', 'il-b', 'middle') + t(248, 134, 'fim', 'il-s', 'middle') + t(40, 62, '0', 'il-s'),
      'Saldos semanais em mil reais: 30, 10, menos 8 e 4; o menor saldo é o da terceira semana, abaixo de zero',
      'O que decide se falta dinheiro é o ponto mais fundo, não onde a linha termina.',
      [['Olhe o menor ___ do período.', 'saldo'], ['Um final positivo não ___ um buraco no meio.', 'apaga']]),
    Q('Tudo que sai entra',
      L(30, 76, 290, 76, 'il-line') + [[40, 'dia 5', 'aluguel', 1], [105, 'dia 10', 'folha', 0], [195, 'dia 20', 'parcela', 1], [260, 'dia 25', 'retirada', 0]].map(k => C(k[0], 76, 6, 'f-bad') + t(k[0], k[3] ? 52 : 108, k[2], 'il-b', 'middle') + t(k[0], k[3] ? 38 : 124, k[1], 'il-s', 'middle')).join('') +
      t(160, 146, 'cada saída entra na data em que sai', 'il-s', 'middle'),
      'Linha do mês com quatro saídas: aluguel no dia 5, folha no dia 10, parcela no dia 20 e retirada no dia 25',
      'Tudo que sai da conta entra na projeção, na data em que sai.',
      [['A parcela do financiamento entra como ___.', 'saída'], ['A retirada dos sócios também muda o ___.', 'caixa']],
      'Decida olhando o cenário pessimista: ele testa um mês ruim.')
  ];
  D['r6:p3'] = [
    Q('Semana a semana',
      R(10, 10, 300, 130, 'f-surface il-box', 8) + t(98, 30, 'sem 1', 'il-b', 'middle') + t(170, 30, 'sem 2', 'il-b', 'middle') + t(242, 30, 'sem 3', 'il-b', 'middle') +
      t(18, 54, 'inicial', 'il-s') + t(98, 54, '20', 'il-t', 'middle') + t(170, 54, '14', 'il-t', 'middle') + t(242, 54, '2', 'il-t', 'middle') +
      t(18, 74, 'entradas', 'il-s') + t(98, 74, '+12', 'il-t', 'middle') + t(170, 74, '+10', 'il-t', 'middle') + t(242, 74, '+15', 'il-t', 'middle') +
      t(18, 94, 'saídas', 'il-s') + t(98, 94, '−18', 'il-t', 'middle') + t(170, 94, '−22', 'il-t', 'middle') + t(242, 94, '−9', 'il-t', 'middle') +
      R(14, 104, 292, 28, 'f-ambersoft il-box', 6) + t(18, 123, 'final', 'il-b') + t(98, 123, '14', 'il-b', 'middle') + t(170, 123, '2', 'il-b', 'middle') + t(242, 123, '8', 'il-b', 'middle'),
      'Tabela de três semanas em mil reais: saldos finais de 14, 2 e 8',
      'Cada saldo final vira o saldo inicial da semana seguinte.',
      [['Semana 1: 20 + 12 − 18 = ___ mil.', '14'], ['Semana 2: 14 + 10 − 22 = ___ mil.', '2']]),
    Q('Menor saldo e reserva',
      L(30, 122, 290, 122, 'il-axis') + R(70, 22, 70, 100, 'f-water', 4) + R(190, 82, 70, 40, 'f-water', 4) + R(190, 22, 70, 60, 'il-hatch', 4) +
      t(105, 14, 'reserva: 5 mil', 'il-b', 'middle') + t(225, 14, 'menor saldo: 2 mil', 'il-b', 'middle') + t(225, 56, 'faltam 3 mil', 'il-b', 'middle') +
      t(105, 142, 'o alvo', 'il-s', 'middle') + t(225, 142, 'o projetado', 'il-s', 'middle'),
      'Duas colunas: a reserva de 5 mil e o menor saldo projetado de 2 mil, faltando 3 mil',
      'Compare o menor saldo com a reserva: a diferença é o tamanho da ação.',
      [['Menor saldo 2 mil, reserva 5 mil: faltam ___ mil.', '3'], ['Uma referência comum: meses de custo ___.', 'fixo']],
      'Não existe reserva oficial: meses de custo fixo são só uma referência.'),
    Q('Quanto custa antecipar',
      R(20, 20, 120, 70, 'f-surface il-box', 10) + t(80, 44, 'R$ 8.000', 'il-b', 'middle') + t(80, 64, '× 2% ao mês', 'il-t', 'middle') + t(80, 82, '= R$ 160', 'il-b', 'middle') +
      AR(150, 55, 178, 55, 'st-ink') +
      R(184, 20, 120, 28, 'f-badsoft il-box', 8) + t(244, 39, 'cheque especial', 'il-t', 'middle') + R(184, 56, 120, 28, 'f-badsoft il-box', 8) + t(244, 75, 'multa por atraso', 'il-t', 'middle') +
      t(160, 122, 'compare o custo em reais', 'il-b', 'middle') + t(160, 140, 'com o da alternativa real', 'il-b', 'middle'),
      'Antecipar R$ 8.000 a 2% ao mês custa R$ 160, que se compara com cheque especial ou multa por atraso',
      'Taxa vira reais: compare o custo com o da alternativa real.',
      [['R$ 8.000 × 2% = R$ ___ por mês.', '160'], ['Compare com o cheque especial ou a multa por ___.', 'atraso']])
  ];
  D['r6:p4'] = [
    Q('Dá tempo de agir',
      L(30, 60, 290, 60, 'il-line') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => L(40 + i * 34, 54, 40 + i * 34, 66, 'il-line')).join('') + C(40, 60, 7, 'f-ok') + C(210, 60, 7, 'f-bad') +
      t(40, 44, 'hoje', 'il-b', 'middle') + t(210, 44, 'buraco: sem 6', 'il-b', 'middle') + P('M44 80 Q125 100 206 80', 'st-amber') + t(125, 104, 'dá tempo de agir', 'il-b', 'middle') +
      t(10, 138, 'mudar datas', 'il-s') + t(130, 138, 'antecipar', 'il-s', 'middle') + t(310, 138, 'usar a reserva', 'il-s', 'end'),
      'Linha de oito semanas: hoje na semana 1 e o buraco previsto na semana 6, com tempo para agir',
      'Buraco previsto: agir antes custa menos; ainda dá tempo de mudar datas.',
      [['Com a projeção, dá tempo de renegociar ___.', 'datas'], ['Compare o custo em ___ de cada saída.', 'reais']]),
    Q('Capital de abertura',
      R(130, 30, 60, 30, 'f-water', 3) + R(130, 60, 60, 60, 'f-badsoft il-box', 3) + t(160, 50, '10', 'il-w', 'middle') + t(160, 95, '20', 'il-b', 'middle') +
      t(200, 48, 'reserva 10 mil', 'il-t') + t(200, 98, 'buraco 20 mil', 'il-t') + P('M122 30 L116 30 L116 120 L122 120', 'st-ink') + t(110, 80, '30 mil', 'il-b', 'end') + t(160, 142, 'capital = buraco + reserva', 'il-b', 'middle'),
      'Coluna de capital: buraco de 20 mil mais reserva de 10 mil somam 30 mil',
      'Capital inicial = buraco mais reserva.',
      [['Buraco de 20 mil e reserva de 10 mil: capital de ___ mil.', '30'], ['Furar a reserva já é ___, mesmo sem saldo negativo.', 'alerta']]),
    Q('A média esconde janeiro',
      L(20, 120, 300, 120, 'il-axis') + L(20, 56, 300, 56, 'il-dash-ink') + t(300, 48, 'média', 'il-s', 'end') +
      poly([[30, 96], [53, 64], [76, 60], [99, 58], [122, 56], [145, 58], [168, 62], [191, 58], [214, 56], [237, 58], [260, 52], [283, 54]], 'st-water') + C(30, 96, 6, 'f-bad') +
      t(40, 112, 'janeiro: −30%', 'il-b') + t(160, 142, 'J F M A M J J A S O N D', 'il-s', 'middle'),
      'Receita mês a mês com janeiro 30% abaixo da média, que a média esconde',
      'Projetar a média esconde o mês em que o caixa aperta.',
      [['Se janeiro tem 30% menos atendimentos, projete a receita ___.', 'menor'], ['Sazonalidade é a variação que se ___ a cada ano.', 'repete']])
  ];
  /* ===== Região 7 · Observatório ===== */
  D['r7:p1'] = [
    Q('Ticket médio',
      coins(30, 100, 5) + t(47, 120, 'receita', 'il-b', 'middle') + t(104, 78, '÷', 'il-b', 'middle') +
      [0, 1, 2, 3].map(i => pers(150 + i * 26, 92, 'f-water')).join('') + t(200, 120, 'atendimentos', 'il-b', 'middle') +
      t(262, 78, '=', 'il-b', 'middle') + R(272, 58, 40, 32, 'f-ambersoft il-box', 6) + t(292, 79, '1', 'il-b', 'middle') + t(292, 120, 'ticket', 'il-b', 'middle'),
      'Receita dividida entre os atendimentos dá o valor de um ticket médio',
      'Ticket médio é quanto entra, em média, em cada atendimento.',
      [['Ticket = receita ÷ número de ___.', 'atendimentos'], ['Ele mistura particular, convênio e ___.', 'exames']]),
    Q('Ocupação e faltas',
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const x = 20 + (i % 6) * 40, y = 16 + Math.floor(i / 6) * 40; return i < 7 ? R(x, y, 34, 30, 'f-water', 5) : (i < 9 ? R(x, y, 34, 30, 'f-badsoft il-box', 5) + P('M' + (x + 10) + ' ' + (y + 9) + 'L' + (x + 24) + ' ' + (y + 21) + 'M' + (x + 24) + ' ' + (y + 9) + 'L' + (x + 10) + ' ' + (y + 21), 'st-bad') : R(x, y, 34, 30, 'il-empty', 5)); }).join('') +
      R(264, 20, 14, 14, 'f-water', 3) + t(284, 32, 'usado', 'il-s') + R(264, 44, 14, 14, 'f-badsoft il-box', 3) + t(284, 56, 'falta', 'il-s') + R(264, 68, 14, 14, 'il-empty', 3) + t(284, 80, 'vago', 'il-s') +
      t(160, 112, 'ocupação = usados ÷ disponíveis', 'il-b', 'middle') + t(160, 134, 'faltas = não vieram ÷ agendados', 'il-b', 'middle'),
      'Agenda de 12 horários: 7 usados, 2 faltas e 3 vagos',
      'Ocupação mede os horários usados; faltas medem os agendados que não vieram.',
      [['Ocupação = horários usados ÷ horários ___.', 'disponíveis'], ['Faltas = não vieram ÷ ___.', 'agendados']]),
    Q('O funil cirúrgico',
      P('M40 16 L280 16 L250 52 L70 52Z', 'f-ambersoft il-box') + P('M70 56 L250 56 L226 92 L94 92Z', 'f-soft il-box') + P('M94 96 L226 96 L206 130 L114 130Z', 'f-water') +
      t(160, 40, 'indicações de cirurgia', 'il-b', 'middle') + t(160, 80, 'aceitaram agendar', 'il-t', 'middle') + t(160, 118, 'operaram', 'il-w', 'middle'),
      'Funil com três níveis: indicações de cirurgia, pacientes que aceitaram agendar e pacientes que operaram',
      'Conversão: de cada 100 pacientes com indicação de cirurgia, quantos operaram.',
      [['Conversão = cirurgias feitas ÷ cirurgias ___.', 'indicadas'], ['O funil começa nas ___.', 'indicações']])
  ];
  D['r7:p2'] = [
    Q('A árvore da receita',
      R(105, 6, 110, 26, 'f-water', 6) + t(160, 24, 'receita', 'il-w', 'middle') +
      L(160, 32, 160, 38, 'il-line') + L(90, 38, 240, 38, 'il-line') + L(90, 38, 90, 48, 'il-line') + L(240, 38, 240, 48, 'il-line') + t(165, 62, '×', 'il-b', 'middle') +
      R(34, 48, 112, 26, 'f-ambersoft il-box', 6) + t(90, 66, 'atendimentos', 'il-b', 'middle') + R(190, 48, 100, 26, 'f-ambersoft il-box', 6) + t(240, 66, 'ticket médio', 'il-b', 'middle') +
      L(90, 74, 90, 86, 'il-line') + L(44, 86, 136, 86, 'il-line') + L(44, 86, 44, 96, 'il-line') + L(136, 86, 136, 96, 'il-line') + t(90, 114, '×', 'il-b', 'middle') +
      R(5, 96, 78, 26, 'f-soft il-box', 6) + t(44, 114, 'horários', 'il-t', 'middle') + R(97, 96, 78, 26, 'f-soft il-box', 6) + t(136, 114, 'ocupação', 'il-t', 'middle'),
      'Árvore: receita é atendimentos vezes ticket médio, e atendimentos são horários vezes ocupação',
      'Receita = atendimentos × ticket; cada galho pede uma ação diferente.',
      [['Se a receita caiu, veja se foi o número de atendimentos ou o ___.', 'ticket'], ['Atendimentos = horários × ___.', 'ocupação']]),
    Q('Um mês não é tendência',
      L(30, 120, 290, 120, 'il-axis') + poly([[40, 56], [90, 52], [140, 90], [190, 54], [240, 50]], 'st-water') + [[40, 56], [90, 52], [190, 54], [240, 50]].map(p => C(p[0], p[1], 5, 'f-water')).join('') + C(140, 90, 6, 'f-bad') +
      L(40, 54, 240, 52, 'il-dash-ink') + t(140, 112, 'um mês isolado', 'il-b', 'middle') + t(250, 40, 'tendência', 'il-s') + t(160, 142, 'olhe 3 meses antes de reagir', 'il-s', 'middle'),
      'Ocupação mês a mês: uma queda num só mês, enquanto a tendência de três meses segue estável',
      'Uma medida isolada não fecha diagnóstico; confirme a tendência.',
      [['Antes de reagir, olhe a ___ de três meses.', 'tendência'], ['Compare a média de 3 meses com a dos 3 ___.', 'anteriores']]),
    Q('Poucos, com semáforo',
      R(14, 14, 292, 36, 'f-surface il-box', 8) + C(36, 32, 9, 'f-ok') + t(56, 37, 'ocupação: dentro da meta', 'il-t') +
      R(14, 56, 292, 36, 'f-surface il-box', 8) + C(36, 74, 9, 'f-amber') + t(56, 79, 'faltas: atenção', 'il-t') +
      R(14, 98, 292, 36, 'f-surface il-box', 8) + C(36, 116, 9, 'f-bad') + t(56, 121, 'conversão: agir agora', 'il-t'),
      'Painel com três indicadores e semáforo: ocupação verde, faltas amarelo e conversão vermelho',
      'Poucos indicadores ligados a decisões; o semáforo mostra o que pede ação.',
      [['Acompanhe de 5 a 7 ___.', 'indicadores'], ['O semáforo acende quando precisa de ___.', 'ação']],
      'Falta é horário vazio: o fixo continua e a receita não vem.')
  ];
  D['r7:p3'] = [
    Q('Ticket e ocupação',
      R(12, 12, 296, 56, 'f-ambersoft il-box', 10) + t(24, 34, 'Ticket médio', 'il-b') + t(24, 56, '90.000 ÷ 300 atendimentos', 'il-t') + t(296, 56, 'R$ 300', 'il-b', 'end') +
      R(12, 78, 296, 56, 'f-oksoft il-box', 10) + t(24, 100, 'Ocupação', 'il-b') + t(24, 122, '240 usados ÷ 320 disponíveis', 'il-t') + t(296, 122, '75%', 'il-b', 'end'),
      'Dois cartões: ticket médio de R$ 300 e ocupação de 75%',
      'Divida a receita pelos atendimentos; divida os usados pelos disponíveis.',
      [['R$ 90.000 ÷ 300 = R$ ___ de ticket.', '300'], ['240 usados ÷ 320 disponíveis = ___%.', '75']]),
    Q('A árvore em números',
      R(6, 14, 92, 54, 'f-soft il-box', 8) + t(52, 38, '400', 'il-b', 'middle') + t(52, 58, 'horários', 'il-s', 'middle') + t(105, 46, '×', 'il-b', 'middle') +
      R(114, 14, 92, 54, 'f-soft il-box', 8) + t(160, 38, '80%', 'il-b', 'middle') + t(160, 58, 'ocupação', 'il-s', 'middle') + t(213, 46, '×', 'il-b', 'middle') +
      R(222, 14, 92, 54, 'f-ambersoft il-box', 8) + t(268, 38, 'R$ 250', 'il-b', 'middle') + t(268, 58, 'ticket', 'il-s', 'middle') +
      t(160, 96, '400 × 80% = 320 atendimentos', 'il-t', 'middle') + R(70, 104, 180, 34, 'f-water', 8) + t(160, 127, '320 × 250 = R$ 80.000', 'il-w', 'middle'),
      'Três caixas multiplicadas: 400 horários, 80% de ocupação e ticket de R$ 250, resultando em R$ 80.000',
      'Capacidade × ocupação × ticket dá a receita.',
      [['400 × 80% = ___ atendimentos.', '320'], ['320 × R$ 250 = R$ ___.', '80.000']]),
    Q('Faltas e seu custo',
      R(30, 30, 240, 28, 'f-water', 4) + R(251, 30, 19, 28, 'il-hatch', 3) + t(30, 22, '300 agendados', 'il-b') + t(260, 78, '24 faltaram', 'il-s', 'middle') +
      t(160, 104, '24 ÷ 300 = 8% de faltas', 'il-b', 'middle') + t(160, 128, '24 × R$ 250 = R$ 6.000 que não entram', 'il-t', 'middle'),
      'Barra de 300 agendados com 24 faltas, 8%, que deixam de render R$ 6.000',
      'Falta é um percentual dos agendados; o custo é faltas × ticket.',
      [['24 ÷ 300 = ___% de faltas.', '8'], ['24 × R$ 250 = R$ ___ deixam de entrar.', '6.000']])
  ];
  D['r7:p4'] = [
    Q('Um número engana',
      L(20, 112, 300, 112, 'il-axis') + R(44, 52, 30, 60, 'f-water', 3) + R(84, 40, 30, 72, 'f-water', 3) + R(196, 52, 30, 60, 'f-amber', 3) + R(236, 52, 30, 60, 'f-amber', 3) +
      t(79, 32, '75% → 90%', 'il-b', 'middle') + t(231, 32, 'igual', 'il-b', 'middle') + t(79, 132, 'ocupação subiu', 'il-s', 'middle') + t(231, 132, 'receita parada', 'il-s', 'middle') + t(160, 76, '?', 'il-big', 'middle'),
      'Ocupação subindo de 75% para 90% enquanto a receita fica igual: algo no ticket não bate',
      'Um indicador sozinho engana: use outro para conferir.',
      [['Ocupação subiu e a receita não: olhe o ___.', 'ticket'], ['Um indicador deve ser ___ por outro.', 'conferido']],
      'Retornos sem cobrança enchem a agenda sem pagar.'),
    Q('Primeiro, o porquê',
      AR(46, 26, 46, 86, 'st-bad') + t(46, 108, '60% → 40%', 'il-b', 'middle') + t(46, 126, 'conversão', 'il-s', 'middle') +
      R(100, 18, 100, 34, 'f-ambersoft il-box', 8) + t(150, 40, 'preço?', 'il-b', 'middle') + R(210, 18, 100, 34, 'f-ambersoft il-box', 8) + t(260, 40, 'medo?', 'il-b', 'middle') +
      R(100, 62, 100, 34, 'f-ambersoft il-box', 8) + t(150, 84, 'demora?', 'il-b', 'middle') + R(210, 62, 100, 34, 'f-ambersoft il-box', 8) + t(260, 84, 'concorrência?', 'il-b', 'middle') +
      t(205, 126, 'descubra a causa', 'il-b', 'middle') + t(205, 144, 'antes de agir', 'il-b', 'middle'),
      'Conversão caindo de 60% para 40%, com quatro causas possíveis: preço, medo, demora e concorrência',
      'Número caiu? Descubra a causa antes de agir.',
      [['Antes de agir, entenda o ___ da queda.', 'motivo'], ['Preço, medo e demora são possíveis ___.', 'causas']]),
    Q('Ação barata e testável',
      R(14, 16, 160, 62, 'f-surface il-box', 14) + t(94, 40, 'Amanhã, 9h:', 'il-b', 'middle') + t(94, 62, 'você confirma?', 'il-t', 'middle') +
      R(150, 88, 100, 36, 'f-water', 14) + t(200, 111, 'Confirmo!', 'il-w', 'middle') + t(280, 40, 'exemplo:', 'il-s', 'middle') + t(280, 56, 'faltas 15%', 'il-s', 'middle') +
      t(160, 144, 'meça antes e depois', 'il-b', 'middle'),
      'Conversa de mensagem: a clínica pergunta na véspera se o paciente confirma e ele responde que sim',
      'Ações baratas e testáveis, como confirmar na véspera, costumam compensar.',
      [['Confirme a consulta na ___.', 'véspera'], ['Meça antes e ___ na sua clínica.', 'depois']],
      'Compare serviços pela receita por hora de agenda.')
  ];
  return D;
})();
