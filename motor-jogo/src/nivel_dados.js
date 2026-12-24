/* ===== CONTEÚDO DO TEMA: nível médio e difícil (trocar ao trocar o tema). Valores fictícios. ===== */
const vfn = a => a.map(x => ({ t:x[0], v:x[1], why:x[2] }));
/* quadro: título, texto (cada [[resposta]] vira lacuna), conta */
const AVANCADO = {
  r1:{ m:[
    ['Quanto custa dar entrada','À vista R$ 9.500, ou R$ 5.000 hoje e R$ 5.000 em um mês. Na prática você financia [[R$ 4.500]] e paga R$ 5.000: acréscimo de [[11,1%]] em um mês.','5.000 ÷ 4.500 − 1 = 11,1%'],
    ['Payback com os custos do aparelho','Investimento de R$ 60.000, margem de R$ 4.000 e manutenção de R$ 1.000 por mês. Sobra [[R$ 3.000]] por mês e o payback é de [[20 meses]].','60.000 ÷ (4.000 − 1.000) = 20'] ],
  d:[
    ['Valor presente','Com dinheiro rendendo 10% ao ano, R$ 11.000 daqui a um ano valem hoje [[R$ 10.000]]. Para trazer ao presente, [[divide-se]] por 1,10.','11.000 ÷ 1,10 = 10.000'],
    ['O que o payback não mostra','Dois aparelhos de R$ 30.000: A rende R$ 3.000 por 12 meses; B rende R$ 2.000 por 60 meses. A se paga [[antes]], mas B sobra [[R$ 90.000]] contra R$ 6.000 de A, sem contar o valor do dinheiro no tempo.','A: 36.000 − 30.000 · B: 120.000 − 30.000'] ] },
  r2:{ m:[
    ['Custo semivariável','A energia tem R$ 600 fixos mais R$ 2 por exame. Com 200 exames a conta é [[R$ 1.000]]. Só a parte de [[R$ 2 por exame]] cresce com o volume.','600 + 200 × 2 = 1.000'],
    ['Custo em degrau','Uma secretária dá conta de 400 pacientes. No paciente 401 entra outra, por R$ 3.000: o custo fixo [[salta]]. Logo depois do degrau, o custo por paciente [[sobe]].','Capacidade nova chega antes de estar cheia'] ],
  d:[
    ['Separar fixo e variável','Com 200 atendimentos o custo é R$ 10.000; com 300, R$ 11.500. O variável é [[R$ 15]] por atendimento e o fixo é [[R$ 7.000]]. É uma estimativa por dois pontos.','1.500 ÷ 100 = 15 · 10.000 − 200 × 15 = 7.000'],
    ['O preço da ociosidade','Fixo de R$ 24.000 e 160 horas de agenda: cada hora custa [[R$ 150]]. Usando 120 horas, ficam [[R$ 6.000]] de capacidade parada.','24.000 ÷ 160 = 150 · 40 × 150 = 6.000'] ] },
  r3:{ m:[
    ['Equilíbrio em reais','Preço R$ 300 e variável R$ 120: o índice de margem é [[60%]]. Com fixo de R$ 18.000, a receita de equilíbrio é [[R$ 30.000]].','180 ÷ 300 = 60% · 18.000 ÷ 0,60'],
    ['Meta de lucro','Com os mesmos números, para lucrar R$ 9.000 some o lucro ao fixo: [[R$ 27.000]]. São [[150]] atendimentos.','(18.000 + 9.000) ÷ 180 = 150'] ],
  d:[
    ['Quanto o desconto exige','Desconto de 10% no preço de R$ 300 baixa a margem de R$ 180 para [[R$ 150]]. Para ganhar o mesmo que em 150 atendimentos, são [[180]], ou 20% a mais.','150 × 180 ÷ 150 = 180'],
    ['Equilíbrio com mix','Uma consulta deixa R$ 150 e um exame R$ 90, na proporção de 1 para 2. A margem média é [[R$ 110]]; com fixo de R$ 22.000, o equilíbrio é [[200]] atendimentos.','(150 + 2 × 90) ÷ 3 = 110'] ] },
  r4:{ m:[
    ['Preço com taxas e margem','Custo de R$ 120, taxas de 10% e margem de 30% sobre o preço: divida por [[0,60]]. O preço é [[R$ 200]].','200 − 20 − 60 = 120'],
    ['Markup não é margem','Para ter margem de 40% sobre o preço, o markup é [[1,67]] (e não 1,40). Custo de R$ 100 vira cerca de [[R$ 167]].','1 ÷ (1 − 0,40) = 1,667'] ],
  d:[
    ['Manter o quê no reajuste','Custo R$ 100 e preço R$ 160. O custo vai a R$ 110. Manter os R$ 60 pede [[R$ 170]]; manter a margem de 37,5% pede [[R$ 176]].','110 + 60 · 110 ÷ 0,625'],
    ['Encaixe que custa caro','Um convênio deixa R$ 50 de margem e o particular R$ 200. Em horário vazio, o convênio [[soma R$ 50]]. No lugar de um particular, [[perde R$ 150]].','50 − 200 = −150'] ] },
  r5:{ m:[
    ['Ciclo financeiro','Material parado 30 dias, recebimento em 45 e fornecedor pago em 20: o ciclo é de [[55 dias]]. Negociar mais prazo com o fornecedor [[encurta]] o ciclo.','30 + 45 − 20 = 55'],
    ['Dinheiro preso','A receber R$ 60 mil, estoque R$ 15 mil e fornecedores R$ 20 mil: a NCG é [[R$ 55 mil]].','60 + 15 − 20 = 55'] ],
  d:[
    ['Crescer consome caixa','Se tudo cresce 20% com os mesmos prazos, a NCG de R$ 55 mil vai a [[R$ 66 mil]]. É preciso achar mais [[R$ 11 mil]], mesmo com lucro.','55 × 1,20 = 66'],
    ['Taxa da antecipação','R$ 10.000 para daqui a dois meses viram R$ 9.400 hoje. O custo é de [[6,4%]] no período, perto de [[3,1% ao mês]] em juros compostos.','600 ÷ 9.400 = 6,38%'] ] },
  r6:{ m:[
    ['Saldo encadeado','Saldo inicial R$ 8 mil, entradas R$ 20 mil e saídas R$ 31 mil: o final é [[− R$ 3 mil]], e é ele que [[abre]] o período seguinte.','8 + 20 − 31 = −3'],
    ['O fundo do buraco','Começa com R$ 10 mil, a semana 1 tira R$ 12 mil e a 2 põe R$ 20 mil. Termina com R$ 18 mil, mas faltaram [[R$ 2 mil]] na semana [[1]].','10 − 12 = −2 · −2 + 20 = 18'] ],
  d:[
    ['Cenário pessimista','Receita R$ 100 mil, variável 30% e fixo R$ 60 mil: sobram R$ 10 mil. Com receita 20% menor, o resultado vira [[− R$ 4 mil]], uma queda de [[R$ 14 mil]].','80 − 24 − 60 = −4'],
    ['Tamanho da reserva','Se o menor saldo projetado é −R$ 15 mil e você quer R$ 5 mil de folga, separe [[R$ 20 mil]] antes do mês do [[buraco]].','15 + 5 = 20'] ] },
  r7:{ m:[
    ['Árvore da receita','400 atendimentos a R$ 250 dão R$ 100 mil. Com 10% mais atendimentos e ticket 10% menor, a receita é [[R$ 99 mil]]: ela [[cai]].','440 × 225 = 99.000'],
    ['Faltas','De 200 agendados, 30 não vieram: a taxa de faltas é [[15%]]. Em agendados, compareceram [[170]].','30 ÷ 200 = 15%'] ],
  d:[
    ['Funil cirúrgico','De 100 indicados, 40 operaram: conversão de [[40%]]. Levar a 50% significa [[10]] cirurgias a mais com as mesmas indicações.','100 × (50% − 40%) = 10'],
    ['Ticket que cai sem baixar preço','50 consultas de R$ 300 e 50 exames de R$ 100 dão ticket de [[R$ 200]]. Com 30 e 70, nos mesmos preços, o ticket é [[R$ 160]]. Mudou o mix.','(30 × 300 + 70 × 100) ÷ 100 = 160'] ] }
};
const NIVEIS = {
  m:{
    tempo:60000,
    vf:vfn([
      ['Com entrada, o juro deve ser calculado só sobre o valor que ficou financiado.',1,'A entrada já foi paga hoje.'],
      ['Se o custo fixo sobe e a margem unitária não muda, o ponto de equilíbrio sobe.',1,'Equilíbrio é fixo ÷ margem.'],
      ['Índice de margem de 60% quer dizer que o custo fixo é 40% da receita.',0,'Quer dizer que o variável é 40% do preço.'],
      ['Para calcular a meta com lucro, soma-se o lucro desejado ao custo fixo.',1,'Depois divide-se pela margem unitária.'],
      ['Um custo em degrau deixa o custo por paciente menor logo após a contratação.',0,'Logo após o degrau ele sobe.'],
      ['Ciclo financeiro é PME + PMR − PMP.',1,'São os dias em que a clínica banca a operação.'],
      ['Markup 1,5 é o mesmo que margem de 50% sobre o preço.',0,'Custo 100, preço 150: margem de 33%.'],
      ['Dar mais prazo ao paciente, sem mudar mais nada, aumenta a NCG.',1,'Cresce o valor a receber.'],
      ['Um custo semivariável tem uma parte fixa e uma que acompanha o volume.',1,'Separe as duas antes de calcular a margem.'],
      ['Se o ticket cai, algum preço necessariamente foi reduzido.',0,'A mistura de serviços pode ter mudado.'],
      ['Imposto e taxa de cartão entram no preço dividindo o custo por (1 − %).',1,'Eles são fatias do preço.'],
      ['O payback já desconta o valor do dinheiro no tempo.',0,'O payback simples não desconta.']
    ]),
    pares:[
      [['Índice de margem','margem ÷ preço'],['Meta de lucro','(fixo + lucro) ÷ margem'],['Ciclo financeiro','PME + PMR − PMP'],['Custo semivariável','parte fixa mais parte por volume'],['Ociosidade','capacidade paga e não usada']],
      [['Payback','investimento ÷ sobra mensal'],['Valor presente','valor futuro ÷ (1 + taxa)'],['Conversão','operaram ÷ indicados'],['Custo em degrau','salta ao passar da capacidade'],['Markup','preço ÷ custo']]
    ],
    cestos:['Só o lucro','Só o caixa','Os dois'],
    porqueCesto:['Entra na conta do resultado do mês, mas o dinheiro não se move neste mês.','O dinheiro se move neste mês, mas não é despesa nem receita deste mês.','É receita ou despesa do mês e o dinheiro também se move.'],
    itens:[
      ['Depreciação do aparelho no mês',0],['Consulta feita hoje e recebida no mês que vem',0],['Material usado neste mês, a pagar no mês que vem',0],['Aluguel do mês, a pagar no dia 5 do mês que vem',0],['Exame feito agora, pago pelo convênio em 60 dias',0],
      ['Amortização do principal de um empréstimo',1],['Compra de equipamento paga à vista',1],['Recebimento de consulta do mês passado',1],['Pagamento de fornecedor por material usado no mês passado',1],
      ['Aluguel do mês pago no próprio mês',2],['Consulta feita e paga em dinheiro hoje',2],['Juros do mês pagos no mês',2],['Salário do mês pago no próprio mês',2]
    ],
    duelos:[
      { crit:'Menor acréscimo por mês', melhor:'menor', gera:R => { const p = R(8,20)*1000, a = R(4,20), n = R(2,8); const t = p*(1+a/100); return { txt:['À vista ' + brl(p), 'Parcelado: total ' + brl(t), 'Prazo médio ' + n + ' meses'], v:a/n, conta:a + '% ÷ ' + n + ' = ' + f(a/n,2) + '% ao mês (aproximação simples)' }; } },
      { crit:'Menos atendimentos para atingir o lucro', melhor:'menor', gera:R => { const fx = R(10,30)*1000, lu = R(3,12)*1000, m = R(8,20)*10; const v = Math.ceil((fx+lu)/m); return { txt:['Fixo ' + brl(fx), 'Lucro desejado ' + brl(lu), 'Margem ' + brl(m)], v, conta:'(' + brl(fx) + ' + ' + brl(lu) + ') ÷ ' + brl(m) + ' = ' + v }; } },
      { crit:'Menor ciclo financeiro', melhor:'menor', gera:R => { const e = R(10,45), r = R(15,70), pg = R(5,50); return { txt:['PME ' + e + ' dias', 'PMR ' + r + ' dias', 'PMP ' + pg + ' dias'], v:e+r-pg, conta:e + ' + ' + r + ' − ' + pg + ' = ' + (e+r-pg) + ' dias' }; } }
    ]
  },
  d:{
    tempo:75000,
    vf:vfn([
      ['Com a mesma taxa nominal, pagar em prazo mais longo sempre custa mais em valor presente.',0,'Comparar exige trazer cada parcela ao presente pela sua taxa.'],
      ['Um desconto de 10% num serviço com margem de 40% corta um quarto da margem.',1,'Os 10 pontos saem dos 40.'],
      ['Comprar estoque a prazo, no momento da compra, não muda a NCG.',1,'Estoque e fornecedores sobem no mesmo valor.'],
      ['Crescer com prazos de recebimento longos pode faltar caixa mesmo com lucro.',1,'A NCG cresce junto com a receita.'],
      ['No equilíbrio com mix, pode-se usar a margem do serviço principal sozinha.',0,'Use a margem média ponderada pelo mix.'],
      ['Antecipar recebíveis reduz a NCG, mas tem custo.',1,'O dinheiro vem antes, com desconto.'],
      ['Um convênio com margem positiva sempre aumenta o lucro.',0,'Não se tomar a vaga de quem deixa mais.'],
      ['Separar fixo e variável por dois meses dá o valor exato de cada um.',0,'É estimativa; um mês atípico distorce.'],
      ['Manter a margem em reais e manter a margem em % dão o mesmo preço após um aumento de custo.',0,'Manter a % pede preço maior quando o custo sobe.'],
      ['Uma taxa de 6% em dois meses equivale a um pouco menos de 3% ao mês.',1,'Em juros compostos, cerca de 2,96%.'],
      ['Se a ocupação está em 100%, baixar o preço é a melhor forma de crescer.',0,'Sem vaga, desconto só reduz a margem.'],
      ['A depreciação muda o lucro, mas não muda o menor saldo projetado.',1,'Ela não é pagamento.']
    ]),
    pares:[
      [['Margem média ponderada','margem segundo o mix'],['Juros compostos','juro sobre juro'],['Margem de segurança','quanto a receita pode cair'],['Reserva','cobre o menor saldo com folga'],['Custo de oportunidade','o que se deixa de ganhar']],
      [['Cenário pessimista','testa o mês ruim'],['Antecipação','caixa agora por uma taxa'],['Amortização','devolve o principal'],['Alavanca do desconto','corta mais a margem que o preço'],['Capacidade','limite de atendimentos']]
    ],
    cestos:['NCG sobe','NCG desce','NCG não muda'],
    porqueCesto:['A receber + estoque − fornecedores aumenta.','A receber + estoque − fornecedores diminui.','A conta não se altera: os efeitos se anulam ou ficam fora dela.'],
    itens:[
      ['Convênio passa a pagar em 90 dias em vez de 60',0],['Compra de estoque extra paga à vista',0],['Pagar um fornecedor antes do vencimento',0],['Liberar mais parcelas no cartão ao paciente',0],['Fornecedor passa a exigir pagamento à vista',0],
      ['Fornecedor dá 30 dias a mais de prazo',1],['Antecipar recebíveis do cartão',1],['Paciente passa a pagar à vista',1],['Usar o estoque parado antes de comprar de novo',1],
      ['Comprar estoque a prazo',2],['Lançar a depreciação do mês',2],['Comprar um equipamento à vista',2],['Pagar o aluguel do mês',2]
    ],
    duelos:[
      { crit:'Maior lucro no mês', melhor:'maior', gera:R => { const p = R(20,40)*10, v = R(6,12)*10, n = R(10,30)*10, fx = R(15,30)*1000; const l = n*(p-v)-fx; return { txt:['Preço ' + brl(p) + ', variável ' + brl(v), n + ' atendimentos', 'Fixo ' + brl(fx)], v:l, conta:n + ' × ' + brl(p-v) + ' − ' + brl(fx) + ' = ' + brl(l) }; } },
      { crit:'Menor ponto de equilíbrio em receita', melhor:'menor', gera:R => { const fx = R(10,40)*1000, i = R(35,75); return { txt:['Fixo ' + brl(fx), 'Índice de margem ' + i + '%'], v:fx/(i/100), conta:brl(fx) + ' ÷ ' + i + '% = ' + brl(fx/(i/100)) }; } },
      { crit:'Antecipação mais barata por mês', melhor:'menor', gera:R => { const a = R(20,90)/10, n = R(2,6); const liq = 10000*(1-a/100); const am = (Math.pow(10000/liq, 1/n)-1)*100; return { txt:['R$ 10.000 em ' + n + ' meses', 'Recebe hoje ' + brl(liq)], v:am, conta:'(10.000 ÷ ' + brl(liq) + ')^(1/' + n + ') − 1 = ' + f(am,2) + '% ao mês' }; } }
    ]
  }
};
