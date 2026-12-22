MODS.w2 = (function(H){
  const { rnd, pick, f, f2, brl, r2, priceParcela } = H;
  /* banco */
/* ---------- banco de perguntas: semana 2 ---------- */
const ceilDiv = (a, b) => Math.ceil(a / b);
const BANK = [
  // Nível 1
  { id:'fx-def', level:1, tags:['fixo'], type:'mc', q:'O que é custo fixo?',
    opts:['O que você paga todo mês, com qualquer volume de atendimentos','O que aparece a cada paciente atendido','O custo de comprar um equipamento','O imposto sobre cada consulta'],
    why:'É o preço de abrir a porta: aluguel, equipe, contador, sistema. Vem com a agenda cheia ou vazia.' },
  { id:'fx-ex', level:1, tags:['fixo'], type:'mc', q:'Qual destes é custo fixo?',
    opts:['Aluguel da sala','Colírio usado no exame','Taxa do cartão de cada pagamento','Descartável de cada procedimento'],
    why:'O aluguel não muda se você atende 50 ou 300 pacientes.' },
  { id:'vr-ex', level:1, tags:['variavel'], type:'mc', q:'Qual destes é custo variável?',
    opts:['O descartável usado em cada exame','O aluguel','O salário da secretária','A mensalidade do sistema'],
    why:'Só existe quando o exame acontece. Zero exames, zero custo.' },
  { id:'vr-pct', level:1, tags:['variavel'], type:'mc', q:'A taxa da maquininha de cartão é que tipo de custo?',
    opts:['Variável, proporcional à receita','Fixo','Investimento','Depreciação'],
    why:'Ela é uma porcentagem de cada pagamento: cresce junto com o faturamento.' },
  { id:'mx-def', level:1, tags:['misto'], type:'mc', q:'O que é um custo semivariável?',
    opts:['Tem uma parte fixa e outra que cresce com o uso','É metade do custo fixo','É um custo que vem a cada seis meses','É um custo sem nota fiscal'],
    why:'Como um plano de celular: mensalidade fixa mais o excedente.' },
  { id:'rt-def', level:1, tags:['rateio'], type:'mc', q:'O que é rateio?',
    opts:['Dividir um custo compartilhado por um critério combinado','Um desconto do fornecedor','Um tipo de imposto','Cortar um custo'],
    why:'Quando duas partes usam a mesma coisa (recepção, sala, sistema), o custo precisa de uma regra de divisão.' },

  // Nível 2
  { id:'oc-why', level:2, tags:['unit'], type:'mc', q:'Por que a agenda vazia encarece cada consulta?',
    opts:['O custo fixo é dividido por menos atendimentos','O custo variável sobe','O imposto aumenta','A taxa do cartão aumenta'],
    why:'O fixo é o mesmo. Com metade dos pacientes, cada um carrega o dobro.' },
  { id:'ms-why', level:2, tags:['mensal'], type:'mc', q:'Por que mensalizar custos anuais (licenças, seguro, manutenção)?',
    opts:['Senão a maioria dos meses parece mais barata do que é','Para pagar menos imposto','Porque o fornecedor exige','Não é necessário'],
    why:'Se o custo anual não entra aos poucos, um mês “dá lucro” e outro leva o susto.' },
  { id:'dg-why', level:2, tags:['misto'], type:'mc', q:'O que quer dizer que o custo fixo muda “em degraus”?',
    opts:['Fica estável até um limite e depois salta','Sobe um pouco a cada paciente','Cai com o tempo','Nunca muda'],
    why:'Uma secretária dá conta até certo volume. Passou disso, você contrata a segunda: o custo pula de uma vez.' },
  { id:'pl-why', level:2, tags:['fixo'], type:'mc', q:'Por que o trabalho dos médicos (pró-labore) precisa entrar na conta?',
    opts:['Sem ele, a clínica parece mais lucrativa do que é','Porque é custo variável','Porque sempre reduz imposto','Não precisa'],
    why:'Se o trabalho de quem atende fica de fora, o “lucro” inclui um salário que não foi pago.' },
  { id:'dp-why', level:2, tags:['fixo'], type:'mc', q:'Depreciação dos equipamentos é custo fixo ou variável?',
    opts:['Fixo: acontece todo mês, com qualquer volume','Variável','Não é custo','Só existe no ano da compra'],
    why:'O desgaste contábil é distribuído mês a mês, independente da agenda. Não sai dinheiro, mas o custo existe.' },
  { id:'en-why', level:2, tags:['misto'], type:'mc', q:'A conta de energia de uma clínica costuma ser…',
    opts:['Semivariável: tem uma base e cresce com o uso','Totalmente fixa','Totalmente variável','Um investimento'],
    why:'Há um consumo mínimo, e mais horas de ar-condicionado e equipamentos ligados aumentam a conta.' },
  { id:'pr-why', level:2, tags:['fixo'], type:'mc', q:'Por que ordenar os custos fixos do maior para o menor?',
    opts:['Poucas linhas concentram a maior parte: negociar nelas faz diferença','Porque a contabilidade exige','Para pagar em ordem','Não faz diferença'],
    why:'Pareto: cortar 10% do aluguel costuma valer mais do que zerar cinco custos pequenos.' },
  { id:'hr-why', level:2, tags:['unit'], type:'mc', q:'O que o custo por hora de agenda mostra?',
    opts:['Quanto cada hora aberta custa, com ou sem paciente','O valor da consulta','O salário por hora da equipe','O imposto por hora'],
    why:'É o taxímetro parado: mesmo sem passageiro, o custo da hora corre.' },

  // Nível 3
  { id:'c-mensal', level:3, tags:['mensal'], type:'num', gen(){
    const V = rnd(2, 20) * 600, a = V / 12;
    return { q:'Quanto esse custo anual pesa por mês?', data:[['Custo anual', brl(V)]], ans:a, unit:'reais/mês', tol:1,
      g:[{ p:'Valor anual ÷ 12', a:a }],
      hint:'Valor anual ÷ 12.', steps:[f2(V) + ' ÷ 12 = ' + brl(a)],
      why:'Guarde esse valor todo mês, como uma parcela invisível.' };
  }},
  { id:'c-fixo', level:3, tags:['fixo','mensal'], type:'num', gen(){
    const al = pick([3000, 3500, 4000, 5000]), eq = pick([3500, 5000, 6000, 7000]), ct = pick([600, 800, 1000]), si = pick([300, 400, 500]), li = pick([1200, 2400, 3600]), se = pick([1200, 1800, 2400]);
    const mes = al + eq + ct + si, an = (li + se) / 12, a = mes + an;
    return { q:'Qual é o custo fixo mensal?', data:[['Aluguel', brl(al) + '/mês'], ['Equipe', brl(eq) + '/mês'], ['Contador', brl(ct) + '/mês'], ['Sistema', brl(si) + '/mês'], ['Licenças', brl(li) + '/ano'], ['Seguro', brl(se) + '/ano']], ans:a, unit:'reais/mês', tol:1,
      g:[{ p:'Some os custos mensais', a:mes }, { p:'Some os anuais e divida por 12', a:an }, { p:'Mensais + anuais mensalizados', a:a }],
      hint:'Some os mensais. Depois some os anuais e divida por 12.',
      steps:['Mensais: ' + [al, eq, ct, si].map(x => f(x)).join(' + ') + ' = ' + brl(mes), 'Anuais: (' + f(li) + ' + ' + f(se) + ') ÷ 12 = ' + brl(an), 'Total: ' + brl(a)],
      why:'Esquecer os anuais deixa o custo do mês menor do que ele é.' };
  }},
  { id:'c-hora', level:3, tags:['unit'], type:'num', gen(){
    const F = rnd(15, 60) * 1000, H = pick([80, 100, 120, 160, 200]), a = F / H;
    return { q:'Quanto custa cada hora de agenda?', data:[['Custo fixo do mês', brl(F)], ['Horas de agenda no mês', String(H)]], ans:a, unit:'reais/hora', tol:Math.max(1, a * 0.005),
      g:[{ p:'Custo fixo ÷ horas', a:a }],
      hint:'Custo fixo ÷ horas.', steps:[f2(F) + ' ÷ ' + H + ' = ' + brl(a) + ' por hora'],
      why:'Cada hora sem paciente custa isso do mesmo jeito.' };
  }},
  { id:'c-atend', level:3, tags:['unit'], type:'num', gen(){
    const F = rnd(15, 60) * 1000, N = pick([100, 150, 200, 250, 300, 400]), a = F / N;
    return { q:'Quanto de custo fixo cada atendimento precisa cobrir?', data:[['Custo fixo do mês', brl(F)], ['Atendimentos no mês', String(N)]], ans:a, unit:'reais', tol:Math.max(1, a * 0.005),
      g:[{ p:'Custo fixo ÷ atendimentos', a:a }],
      hint:'Custo fixo ÷ atendimentos.', steps:[f2(F) + ' ÷ ' + N + ' = ' + brl(a)],
      why:'Esse valor muda com o volume: é por isso que a agenda cheia barateia cada consulta.' };
  }},
  { id:'c-ocioso', level:3, tags:['unit'], type:'num', gen(){
    const F = rnd(15, 60) * 1000, N1 = pick([200, 300, 400]), N2 = N1 / 2, a = F / N2 - F / N1;
    return { q:'Com a agenda pela metade, quanto a mais de custo fixo cada atendimento carrega?', data:[['Custo fixo do mês', brl(F)], ['Agenda cheia', N1 + ' atendimentos'], ['Agenda pela metade', N2 + ' atendimentos']], ans:a, unit:'reais', tol:Math.max(1, a * 0.005),
      g:[{ p:'Agenda cheia: fixo ÷ atendimentos', a:F / N1 }, { p:'Pela metade: fixo ÷ atendimentos', a:F / N2 }, { p:'A diferença entre os dois', a:a }],
      hint:'Calcule fixo ÷ atendimentos nos dois cenários e subtraia.',
      steps:['Cheia: ' + f2(F) + ' ÷ ' + N1 + ' = ' + brl(F / N1), 'Metade: ' + f2(F) + ' ÷ ' + N2 + ' = ' + brl(F / N2), 'A mais: ' + brl(a)],
      why:'Metade dos pacientes, o dobro de custo fixo por paciente.' };
  }},
  { id:'c-var', level:3, tags:['variavel'], type:'num', gen(){
    const ins = pick([5, 8, 10, 15]), N = pick([150, 200, 250, 300]), T = pick([150, 200, 250]), p = pick([8, 10, 12]), R = N * T, a = ins * N + R * p / 100;
    return { q:'Qual é o custo variável do mês?', data:[['Atendimentos', String(N)], ['Receita média por atendimento', brl(T)], ['Insumos por atendimento', brl(ins)], ['Cartão e impostos (exemplo)', p + '% da receita']], ans:a, unit:'reais', tol:Math.max(1, a * 0.005),
      g:[{ p:'Insumos: valor × atendimentos', a:ins * N }, { p:'Receita do mês: atendimentos × receita média', a:R }, { p:'Cartão e impostos: % da receita', a:R * p / 100 }, { p:'Insumos + cartão e impostos', a:a }],
      hint:'Insumos × atendimentos + % × receita do mês.',
      steps:['Insumos: ' + ins + ' × ' + N + ' = ' + brl(ins * N), 'Receita: ' + N + ' × ' + f(T) + ' = ' + brl(R), p + '% da receita: ' + brl(R * p / 100), 'Total: ' + brl(a)],
      why:'Uma parte cresce com o número de atendimentos e a outra com o faturamento.' };
  }},
  { id:'c-unit', level:3, tags:['unit','variavel'], type:'num', gen(){
    const F = rnd(15, 40) * 1000, N = pick([200, 250, 300, 400]), ins = pick([5, 8, 10]), T = pick([150, 200, 250]), p = pick([8, 10, 12]), a = F / N + ins + T * p / 100;
    return { q:'Qual é o custo total de cada atendimento?', data:[['Custo fixo do mês', brl(F)], ['Atendimentos no mês', String(N)], ['Insumos por atendimento', brl(ins)], ['Receita média por atendimento', brl(T)], ['Cartão e impostos (exemplo)', p + '% da receita']], ans:a, unit:'reais', tol:Math.max(1, a * 0.005),
      g:[{ p:'Fixo por atendimento: fixo ÷ atendimentos', a:F / N }, { p:'Cartão e impostos: % da receita média', a:T * p / 100 }, { p:'Fixo + insumos + cartão e impostos', a:a }],
      hint:'Fixo por atendimento + insumos + % sobre a receita média.',
      steps:['Fixo por atendimento: ' + f2(F) + ' ÷ ' + N + ' = ' + brl(F / N), 'Insumos: ' + brl(ins), p + '% de ' + f(T) + ' = ' + brl(T * p / 100), 'Total: ' + brl(a)],
      why:'Se a receita média ficar abaixo disso, cada atendimento dá prejuízo. É o tema da semana 3.' };
  }},
  { id:'c-rateio', level:3, tags:['rateio'], type:'num', gen(){
    const C = pick([2000, 3000, 4000, 5000, 6000]), sh = pick([30, 40, 60, 70]), a = C * sh / 100;
    return { q:'Pelo critério de horas de uso, quanto cabe a você?', data:[['Custo compartilhado', brl(C) + '/mês'], ['Sua parte das horas', sh + '%']], ans:a, unit:'reais', tol:1,
      g:[{ p:'Custo × sua porcentagem', a:a }],
      hint:'Custo × sua porcentagem.', steps:[f2(C) + ' × ' + sh + '% = ' + brl(a)],
      why:'O critério precisa ser combinado antes e por escrito, para não virar discussão todo mês.' };
  }},
  { id:'c-semi', level:3, tags:['misto'], type:'num', gen(){
    const B = pick([300, 400, 500]), h = pick([20, 40, 60]), c = pick([2, 3, 5]), a = B + h * c;
    return { q:'Qual será a conta de energia do mês?', data:[['Parte fixa', brl(B)], ['Horas extras de agenda', String(h)], ['Custo de energia por hora extra (exemplo)', brl(c)]], ans:a, unit:'reais', tol:1,
      g:[{ p:'Parte que varia: horas × custo por hora', a:h * c }, { p:'Mais a parte fixa', a:a }],
      hint:'Parte fixa + horas × custo por hora.', steps:[f(B) + ' + ' + h + ' × ' + c + ' = ' + brl(a)],
      why:'Semivariável: uma base que sempre vem, mais um pedaço que acompanha o uso.' };
  }},
  { id:'c-degrau', level:3, tags:['misto'], type:'num', gen(){
    const N = rnd(5, 14) * 50, K = pick([250, 300]), S = pick([3500, 4000]), q = ceilDiv(N, K), a = q * S;
    return { q:'Quanto a equipe de recepção vai custar no mês?', data:[['Atendimentos previstos', String(N)], ['Uma secretária dá conta de até', K + ' atendimentos'], ['Custo de cada secretária', brl(S)]], ans:a, unit:'reais', tol:1,
      g:[{ p:'Atendimentos ÷ capacidade de uma secretária', a:N / K, u:'', tol:0.01 }, { p:'Arredonde para cima: quantas secretárias?', a:q, u:'secretárias', tol:0 }, { p:'Vezes o custo de cada', a:a }],
      hint:'Quantas secretárias são necessárias (arredonde para cima) × custo de cada.',
      steps:[N + ' ÷ ' + K + ' = ' + f(N / K, 2) + ', arredondando para cima: ' + q, q + ' × ' + f(S) + ' = ' + brl(a)],
      why:'Degrau: até ' + K + ' atendimentos é um custo; passou disso, ele salta inteiro.' };
  }},
  { id:'c-pareto', level:3, tags:['fixo'], type:'num', gen(){
    const al = pick([4000, 5000, 6000]), eq = pick([5000, 6000, 7000]), o = [pick([600, 800]), pick([300, 400]), pick([200, 250]), pick([300, 500])];
    const tot = al + eq + o.reduce((x, y) => x + y, 0), a = (al + eq) / tot * 100;
    return { q:'Quanto as duas maiores linhas representam do custo fixo (%)?', data:[['Aluguel', brl(al)], ['Equipe', brl(eq)], ['Contador', brl(o[0])], ['Sistema', brl(o[1])], ['Internet', brl(o[2])], ['Limpeza', brl(o[3])]], ans:a, unit:'%', tol:0.2,
      g:[{ p:'Custo fixo total', a:tot, u:'reais' }, { p:'Aluguel + equipe', a:al + eq, u:'reais' }, { p:'Duas maiores ÷ total × 100', a:a, u:'%' }],
      hint:'(Aluguel + equipe) ÷ total × 100.',
      steps:['Total: ' + brl(tot), 'Duas maiores: ' + brl(al + eq), f2(al + eq) + ' ÷ ' + f2(tot) + ' × 100 = ' + f(a, 1) + '%'],
      why:'Duas linhas fazem a maior parte do custo. Negociar nelas vale mais do que cortar as pequenas.' };
  }},

  // Nível 4
  { id:'a-negociar', level:4, tags:['fixo'], type:'mc', q:'Seus custos fixos: aluguel 40%, equipe 35% e outros dez itens somando 25%. Onde negociar primeiro?',
    opts:['Aluguel e equipe','Nos dez itens pequenos','Em todos igualmente','Em nenhum'],
    why:'Pareto: 2 de 12 linhas fazem 75% do custo.' },
  { id:'a-agenda', level:4, tags:['unit'], type:'mc', q:'Custo fixo alto e agenda pela metade. O que reduz mais rápido o custo por atendimento?',
    opts:['Encher a agenda, com os mesmos custos fixos','Cortar o café da recepção','Trocar a maquininha','Comprar mais um equipamento'],
    why:'O custo por atendimento é fixo ÷ volume. Aumentar o volume mexe no denominador inteiro.' },
  { id:'a-degrau', level:4, tags:['misto'], type:'mc', q:'A agenda vai passar do limite de uma secretária. O que verificar antes de contratar?',
    opts:['Se a receita extra paga o salto do custo fixo','Nada: contratar logo','Se dá para reduzir o preço','Se o sistema é bonito'],
    why:'O degrau só compensa se o volume extra gerar margem suficiente para pagá-lo.' },
  { id:'a-repasse', level:4, tags:['variavel'], type:'mc', q:'Um médico parceiro recebe 50% de cada consulta que faz. Esse repasse é…',
    opts:['Variável: só existe quando ele atende','Fixo','Depreciação','Investimento'],
    why:'Sem consulta, sem repasse. Isso torna o modelo mais seguro para a clínica nos meses fracos.' },
  { id:'a-rateio', level:4, tags:['rateio'], type:'mc', q:'Você e o sócio dividem a recepção, e ele usa a agenda 70% do tempo. Qual critério reflete melhor o uso?',
    opts:['Dividir pelas horas de uso, combinado por escrito','Meio a meio, sempre','Quem fatura menos paga mais','Sem critério: cada mês um paga'],
    why:'Um critério objetivo e combinado antes evita conflito. Qual critério adotar é decisão dos sócios.' },
  { id:'a-anual', level:4, tags:['mensal'], type:'mc', q:'Em março a clínica “deu lucro” alto. Em abril venceu a licença anual e o mês fechou no vermelho. O que faltou?',
    opts:['Mensalizar o custo anual','Aumentar o preço em abril','Cortar a equipe','Nada: é normal'],
    why:'Com 1/12 da licença em cada mês, março teria mostrado o lucro real e abril não teria surpresa.' },

  // Nível 5
  { id:'e-mapa', level:5, tags:['fixo','variavel'], type:'free', q:'Liste os 5 maiores custos da sua clínica e classifique cada um (fixo, variável ou semivariável).',
    model:'Exemplo: aluguel ou sublocação (fixo), equipe da recepção (fixo, em degraus), depreciação dos equipamentos (fixo), energia (semivariável), taxa do cartão e impostos sobre a receita (variável).',
    crit:['Tem pelo menos 5 itens','Cada um tem uma classificação','Lembra de algum custo “invisível”: depreciação, anuais ou o trabalho dos sócios'] },
  { id:'e-explica', level:5, tags:['fixo','variavel'], type:'free', q:'Explique para o seu sócio a diferença entre custo fixo e variável, com uma analogia sua.',
    model:'Exemplo: custo fixo é a mensalidade da academia, que vem mesmo se você não for. Variável é o personal por aula: só paga quando treina.',
    crit:['O fixo independe do volume','O variável acompanha o volume','A analogia é sua, fora de clínica'] },
  { id:'e-rateio', level:5, tags:['rateio'], type:'free', q:'Proponha um critério de rateio dos custos compartilhados entre os sócios e justifique.',
    model:'Exemplo: custos de recepção e sistema divididos pelas horas de agenda de cada um; aluguel pela área ou pelos turnos usados; revisão a cada 6 meses, tudo por escrito.',
    crit:['O critério é mensurável (horas, área, receita)','Está combinado por escrito','Prevê revisão periódica'] },

  // Revisão (intercalada)
  { id:'r-ncg', level:1, tags:['revisao'], type:'mc', q:'Revisão: qual é a fórmula da NCG?',
    opts:['Contas a receber + Estoques − Fornecedores','Receita − Custos fixos','Lucro + Depreciação','Caixa − Dívidas'],
    why:'Da semana do capital de giro: o dinheiro preso na operação, menos o que o fornecedor financia.' },
  { id:'r-payback', level:1, tags:['revisao'], type:'mc', q:'Revisão: como se calcula o payback?',
    opts:['Investimento total ÷ margem mensal','Preço ÷ número de parcelas','Receita ÷ custo fixo','Margem × garantia'],
    why:'Da semana 1: quantos meses o equipamento leva para se pagar.' },
  { id:'r-taxa', level:2, tags:['revisao'], type:'mc', q:'Revisão: R$ 1.000 à vista ou R$ 1.030 pagando em 30 dias. Qual é a taxa?',
    opts:['3% ao mês','30% ao mês','0,3% ao mês','1% ao mês'],
    why:'1.030 ÷ 1.000 − 1 = 3% em um mês.' },
  { id:'r-crescer', level:2, tags:['revisao'], type:'mc', q:'Revisão: crescer rápido, no curto prazo, tende a…',
    opts:['Apertar o caixa, porque a NCG cresce junto','Aliviar o caixa na hora','Reduzir o custo fixo','Zerar a depreciação'],
    why:'Mais vendas significam mais dinheiro esperando para entrar.' },
  { id:'r-regra', level:4, tags:['revisao'], type:'mc', q:'Revisão: o parcelamento custa 0,5% ao mês e seu dinheiro rende 1% ao mês. Com caixa folgado, o que faz mais sentido?',
    opts:['Parcelar e deixar o dinheiro rendendo','Pagar à vista','Tanto faz','Financiar no banco'],
    why:'O fornecedor está cobrando menos do que o seu dinheiro rende.' }
];
BANK.forEach(q => { if (q.type === 'mc') q.a = 0; });



  /* roteiros guiados */
const GUIDE = {
  'fx-def': { ill:'Custo fixo: o preço de abrir a porta', steps:['Imagine um mês com 10 pacientes e outro com 300.', 'Qual custo é igual nos dois?'] },
  'fx-ex': { ill:'Custo fixo: o preço de abrir a porta', steps:['Imagine um mês com zero pacientes.', 'Qual destes custos continua chegando?'] },
  'vr-ex': { ill:'Custo variável: aparece a cada atendimento', steps:['Imagine zero exames no mês.', 'Qual destes custos some?'] },
  'vr-pct': { ill:'Variável em % da receita', steps:['A taxa é um valor fixo ou uma porcentagem de cada pagamento?', 'Se a receita dobra, ela dobra junto?'] },
  'mx-def': { ill:'Semivariável: um pedaço de cada', steps:['Pense no plano de celular.', 'Mensalidade fixa mais um excedente que varia.'] },
  'rt-def': { ill:'Rateio: dividir o que é compartilhado', steps:['Duas pessoas usam a mesma recepção.', 'Como dividir a conta?'] },
  'oc-why': { ill:'Agenda vazia encarece cada consulta', steps:['O custo fixo muda com a agenda vazia?', 'Dividido por menos pacientes, cada um carrega mais.'] },
  'ms-why': { ill:'Mensalize o que é anual', steps:['Se a licença anual cai toda em abril, como ficam os outros meses?', 'Parecem mais baratos do que são.'] },
  'dg-why': { ill:'O custo fixo muda em degraus', steps:['Até quantos atendimentos uma secretária dá conta?', 'Passou disso, o custo sobe aos poucos ou de uma vez?'] },
  'pl-why': { ill:'O trabalho de quem atende também custa', steps:['Se o médico não recebe, para onde vai esse valor na conta?', 'Vira um “lucro” que é salário não pago.'] },
  'dp-why': { ill:'Depreciação também é custo fixo', steps:['A depreciação muda com o número de pacientes?', 'Ela vem todo mês, igual.'] },
  'en-why': { ill:'Semivariável: um pedaço de cada', steps:['Com a clínica fechada, a conta de energia zera?', 'E com a agenda cheia, ela sobe?'] },
  'pr-why': { ill:'Pareto dos custos', steps:['Quanto pesam as duas maiores linhas?', 'Negociar 10% nelas vale mais que zerar as pequenas.'] },
  'hr-why': { ill:'Custo da hora de agenda', steps:['Divida o custo fixo pelas horas abertas.', 'Esse custo existe com ou sem paciente?'] },
  'a-negociar': { ill:'Pareto dos custos', steps:['Quanto somam as duas maiores linhas?', 'E os dez itens pequenos juntos?'] },
  'a-agenda': { ill:'Agenda vazia encarece cada consulta', steps:['Custo por atendimento = fixo ÷ atendimentos.', 'O que mexe mais nessa divisão?'] },
  'a-degrau': { ill:'O custo fixo muda em degraus', steps:['A segunda secretária é um salto no custo fixo.', 'O volume extra paga esse salto?'] },
  'a-repasse': { ill:'Custo variável: aparece a cada atendimento', steps:['Sem consulta do parceiro, existe repasse?', 'Então ele é fixo ou variável?'] },
  'a-rateio': { ill:'Rateio: dividir o que é compartilhado', steps:['Quem usa mais a recepção?', 'Um critério mensurável e combinado por escrito evita discussão.'] },
  'a-anual': { ill:'Mensalize o que é anual', steps:['Em março, a licença anual estava na conta?', 'Se cada mês carregasse 1/12, abril teria surpresa?'] },
  'r-ncg': { ill:'NCG: o dinheiro preso', steps:['Pense na banheira.', 'A receber e estoque enchem; o fornecedor financia uma parte.'] },
  'r-payback': { ill:'Payback', steps:['Em quanto tempo a margem devolve o investimento?'] },
  'r-taxa': { ill:'“Sem juros” com desconto à vista tem juros', steps:['1.030 ÷ 1.000 = ?', 'Menos 1, vezes 100.'] },
  'r-crescer': { ill:'Crescer consome caixa', steps:['Mais vendas, mais dinheiro esperando para entrar.', 'O que isso faz com o caixa no curto prazo?'] },
  'r-regra': { ill:'A regra de decisão', steps:['Quem cobra mais caro: o fornecedor ou o seu dinheiro parado?'] },
  'e-mapa': { ill:'Pareto dos custos' }, 'e-explica': { ill:'Custo fixo: o preço de abrir a porta' }, 'e-rateio': { ill:'Rateio: dividir o que é compartilhado' },
  'c-mensal': { ill:'Mensalize o que é anual' }, 'c-fixo': { ill:'Mensalize o que é anual' }, 'c-hora': { ill:'Custo da hora de agenda' },
  'c-atend': { ill:'Agenda vazia encarece cada consulta' }, 'c-ocioso': { ill:'Agenda vazia encarece cada consulta' }, 'c-var': { ill:'Variável em % da receita' },
  'c-unit': { ill:'Agenda vazia encarece cada consulta' }, 'c-rateio': { ill:'Rateio: dividir o que é compartilhado' }, 'c-semi': { ill:'Semivariável: um pedaço de cada' },
  'c-degrau': { ill:'O custo fixo muda em degraus' }, 'c-pareto': { ill:'Pareto dos custos' }
};
  /* ilustrações do módulo */
const ILL = {
  'Custo fixo: o preço de abrir a porta': () => IL.lines({ xmax:300, ymax:20000, series:[{ pts:[[0, 14000], [300, 14000]], c:'water', l:'custo fixo: R$ 14 mil', ly:-6 }], marks:[{ x:0, y:14000, l:'0 pacientes', a:'start', dx:6, dy:22 }, { x:300, y:14000, l:'300 pacientes', a:'end', dx:-6, dy:22 }], xl:'atendimentos no mês' }, 'O custo fixo é o mesmo com 0 ou 300 pacientes'),
  'Custo variável: aparece a cada atendimento': () => IL.lines({ xmax:300, ymax:2800, series:[{ pts:[[0, 0], [300, 2400]], c:'amber', l:'R$ 8 × atendimentos', ly:-6 }], marks:[{ x:250, y:2000, l:'250 → R$ 2.000', a:'end', dx:-10, dy:-8 }], xl:'atendimentos no mês' }, 'O custo variável cresce com cada atendimento'),
  'Variável em % da receita': () => IL.stack([{ l:'Receita: R$ 30 mil', segs:[{ v:3600, c:'bad', l:'12%: cartão e impostos', in:'3,6 mil' }, { v:26400, c:'water', l:'o resto' }] }, { l:'Receita: R$ 60 mil', segs:[{ v:7200, c:'bad', l:'12%: cartão e impostos', in:'7,2 mil' }, { v:52800, c:'water', l:'o resto' }] }], 'A fatia de 12% cresce junto com a receita', { max:60000 }),
  'Semivariável: um pedaço de cada': () => IL.lines({ xmax:300, ymax:1400, series:[{ pts:[[0, 400], [300, 400]], c:'muted', dash:true, l:'base fixa: R$ 400', ly:18 }, { pts:[[0, 400], [300, 1100]], c:'amber', l:'conta de energia' }], xl:'horas de uso' }, 'Energia: uma base fixa mais o que cresce com o uso'),
  'O custo fixo muda em degraus': () => IL.lines({ xmax:700, ymax:12500, series:[{ pts:[[0, 3500], [300, 3500], [300, 7000], [600, 7000], [600, 10500], [700, 10500]], c:'water' }], marks:[{ x:300, y:7000, l:'2ª secretária', a:'end', dx:-8, dy:-8 }, { x:600, y:10500, l:'3ª', a:'end', dx:-8, dy:-8 }], xl:'atendimentos no mês', yl:'custo da equipe' }, 'Escada: o custo da equipe salta a cada novo limite'),
  'Mensalize o que é anual': () => IL.months([{ l:'Sem mensalizar: o susto em abril', vals:[0, 0, 0, 2400, 0, 0, 0, 0, 0, 0, 0, 0], c:'bad' }, { l:'Mensalizado: R$ 200 todo mês', vals:[200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200], c:'water' }], 'Uma licença de 2.400 em abril, ou 200 por mês'),
  'Depreciação também é custo fixo': () => IL.flow([{ l:'R$ 180 mil|equipamentos' }, { l:'÷ 120|meses' }, { l:'R$ 1.500|todo mês', c:'ambersoft' }], 'Equipamentos divididos pela vida útil viram um custo fixo mensal'),
  'O trabalho de quem atende também custa': () => IL.waterfall([{ l:'Sobra sem|pró-labore', v:20000, k:'start' }, { l:'Trabalho|dos sócios', v:-20000 }, { l:'Lucro de|verdade', k:'total' }], 'A sobra de 20 mil vira zero quando o trabalho dos sócios entra na conta'),
  'Pareto dos custos': () => IL.bars([{ l:'Equipe', v:5500, c:'water' }, { l:'Aluguel', v:4000, c:'water' }, { l:'Depr.', v:1500, c:'water' }, { l:'Contad.', v:800, c:'line' }, { l:'Limp.', v:600, c:'line' }, { l:'Energ.', v:400, c:'line' }, { l:'Sist.', v:400, c:'line' }, { l:'Outros', v:783, c:'line' }], 'Três itens fazem perto de 80% do custo fixo', { cum:true, title:'Do maior para o menor, com o acumulado' }),
  'Custo da hora de agenda': () => IL.flow([{ l:'R$ 30.000|por mês' }, { l:'÷ 160 h|de agenda' }, { l:'R$ 187,50|por hora', c:'ambersoft' }], 'Custo fixo dividido pelas horas de agenda'),
  'Agenda vazia encarece cada consulta': () => IL.seats([{ l:'Agenda cheia', total:20, filled:20, s:'R$ 100 de fixo|por paciente' }, { l:'Meio vazia', total:20, filled:10, s:'R$ 200 de fixo|por paciente' }], 'Ônibus cheio e meio vazio: com metade dos pacientes, cada um carrega o dobro'),
  'Rateio: dividir o que é compartilhado': () => IL.stack([{ l:'Recepção: R$ 4.000 por mês', segs:[{ v:2400, c:'water', l:'você: 60% do uso', in:'R$ 2.400' }, { v:1600, c:'ink', l:'sócio: 40% do uso', in:'R$ 1.600' }] }], 'Rateio da recepção pelas horas de uso')
};
Object.assign(ILL, {
  'NCG: o dinheiro preso': () => IL.tank({ cap:90, layers:[{ v:60, c:'water', l:'a receber: 60' }, { v:12, c:'amber', l:'estoque: 12' }], minus:{ v:12, l:'fornecedor: −12' }, net:'você banca: 60' }, 'Banheira: a receber e estoque enchem; o fornecedor financia uma parte; o resto é a NCG'),
  'Crescer consome caixa': () => IL.bars([{ l:'A receber|hoje', v:60, c:'amber', top:'R$ 60 mil' }, { l:'A receber com|+20% de vendas', v:72, c:'bad', top:'R$ 72 mil' }], 'Com 20% mais vendas, o dinheiro a receber sobe de 60 para 72 mil', { title:'Mais vendas, mais dinheiro esperando' }),
  '“Sem juros” com desconto à vista tem juros': () => IL.stack([{ l:'À vista', r:'R$ 28.000', segs:[{ v:28000, c:'water', l:'preço', in:'28.000' }] }, { l:'Em 21x', r:'R$ 33.600', segs:[{ v:28000, c:'water', l:'preço', in:'28.000' }, { v:5600, c:'bad', l:'juros embutidos', in:'+5.600' }] }], 'Exemplo: o parcelado tem 5,6 mil de juros embutidos', { note:'≈ 1,7% ao mês' }),
  'A regra de decisão': () => IL.ruler([{ l:'Retinógrafo A, básico', rate:1.7, yld:1, v:'→ pague à vista' }, { l:'Lente 20D (fornecedor C)', rate:0.54, yld:1, v:'→ parcele' }], 'Régua: compare a taxa do parcelamento com o rendimento do seu dinheiro'),
  'Payback': () => IL.lines({ xmax:18, ymax:47000, series:[{ pts:[[0, 30000], [18, 30000]], c:'ink', dash:true, l:'investimento: R$ 30 mil', lpos:'start' }, { pts:[[0, 0], [18, 45000]], c:'water', l:'margem acumulada' }], marks:[{ x:12, y:30000, l:'mês 12: se pagou', a:'start', dx:10, dy:22 }], xl:'meses' }, 'Payback: a margem acumulada cruza o investimento no mês 12')
});
  /* cartões do Aprender */
const LEARN = [
  { tag:'fixo', t:'Custo fixo: o preço de abrir a porta', frase:'É o que você paga todo mês, atendendo 10 ou 300 pacientes.', ana:'É a mensalidade da academia: você indo ou não, ela vem.', conta:'Aluguel + equipe + contador + sistema + internet + depreciação + anuais mensalizados = custo fixo do mês.' },
  { tag:'variavel', t:'Custo variável: aparece a cada atendimento', frase:'Só existe quando você atende. Zero pacientes, zero custo variável.', ana:'É o combustível do táxi: só gasta quando o carro roda.', conta:'Insumos de R$ 8 por atendimento × 250 atendimentos = R$ 2.000 no mês.' },
  { tag:'variavel', t:'Variável em % da receita', frase:'Taxa do cartão e impostos sobre o faturamento crescem junto com a receita.', ana:'É uma gorjeta embutida: quanto maior a conta, maior a gorjeta.', conta:'Exemplo: 12% sobre R$ 55.000 = R$ 6.600. A alíquota real depende do regime da empresa: confirme com o contador.' },
  { tag:'misto', t:'Semivariável: um pedaço de cada', frase:'Tem uma parte fixa e uma parte que cresce com o uso.', ana:'Plano de celular: a mensalidade é fixa, o excedente varia.', conta:'Energia: uma base de R$ 400 mais o que os equipamentos e o ar-condicionado gastam a mais quando a agenda enche.' },
  { tag:'misto', t:'O custo fixo muda em degraus', frase:'Ele fica parado até um limite e depois salta de uma vez.', ana:'Uma escada, não uma rampa: até certo volume uma secretária dá conta; acima disso, entra a segunda.', conta:'Equipe: R$ 3.500 até 300 atendimentos; de 301 a 600, R$ 7.000.' },
  { tag:'mensal', t:'Mensalize o que é anual', frase:'Licenças, seguro e manutenção anual precisam entrar aos poucos em cada mês.', ana:'É o IPVA: se você não separa um pouco por mês, janeiro assusta.', conta:'R$ 2.400 por ano ÷ 12 = R$ 200 por mês.' },
  { tag:'fixo', t:'Depreciação também é custo fixo', frase:'O equipamento se desgasta todo mês. Não sai dinheiro, mas o custo existe.', ana:'É guardar um pouco por mês para trocar o carro um dia.', conta:'Ilustrativo: R$ 180.000 em equipamentos ÷ 10 anos ÷ 12 = R$ 1.500 por mês.' },
  { tag:'fixo', t:'O trabalho de quem atende também custa', frase:'Se o pró-labore dos médicos fica fora da conta, a clínica parece mais lucrativa do que é.', ana:'Um restaurante em que o chef trabalha de graça parece ótimo, até o chef ir embora.', conta:'Sobra de R$ 20.000 sem pró-labore vira R$ 0 se o trabalho dos sócios valer R$ 20.000. Na semana 9 vemos pró-labore × lucros.' },
  { tag:'fixo', t:'Pareto dos custos', frase:'Poucas linhas costumam concentrar a maior parte do custo fixo. É nelas que vale negociar.', ana:'Na mala de viagem, o peso está nas botas, não nas meias.', conta:'Ordene do maior para o menor e vá somando até chegar a 80%. Comece a negociar por essas linhas.' },
  { tag:'unit', t:'Custo da hora de agenda', frase:'Custo fixo ÷ horas de agenda = quanto custa cada hora em que a clínica está aberta.', ana:'É o taxímetro de um táxi parado: sem passageiro, o relógio do custo continua correndo.', conta:'R$ 30.000 ÷ 160 horas = R$ 187,50 por hora.' },
  { tag:'unit', t:'Agenda vazia encarece cada consulta', frase:'O custo fixo é o mesmo com a agenda cheia ou vazia. Dividido por menos pacientes, cada um fica mais caro.', ana:'Ônibus com assentos vazios: a viagem custa o mesmo, mas cada passageiro “carrega” mais.', conta:'R$ 30.000 ÷ 300 atendimentos = R$ 100 cada. ÷ 150 atendimentos = R$ 200 cada.' },
  { tag:'rateio', t:'Rateio: dividir o que é compartilhado', frase:'Custo dividido entre sócios ou com outra clínica precisa de um critério combinado: área, horas de uso ou receita.', ana:'Dividir a conta do restaurante: igual, pelo que cada um comeu, ou por um combinado feito antes.', conta:'Recepção de R$ 4.000 com uso de 60% e 40%: R$ 2.400 e R$ 1.600.' }
];
  const TAGS = { fixo: 'Custo fixo', variavel: 'Custo variável', misto: 'Semivariável e degraus', mensal: 'Mensalizar', unit: 'Custo por hora e por paciente', rateio: 'Rateio', revisao: 'Revisão das semanas 0 e 1' };
  return { BANK, GUIDE, ILL, LEARN, TAGS };
})(H);
