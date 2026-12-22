MODS.w3 = (function(H){
  const { rnd, pick, f, f2, brl, r2, priceParcela } = H;
  /* banco */
/* ---------- banco de perguntas: semana 3 + revisão ---------- */
const ceilDiv = (a, b) => Math.ceil(a / b);
const BANK = [
  // ===== Semana 3 =====
  // Nível 1
  { id:'mc-def', level:1, tags:['mc'], type:'mc', q:'O que é margem de contribuição?',
    opts:['Preço menos os custos variáveis do atendimento','Preço menos o custo fixo','O lucro do mês','A receita total'],
    why:'É o que sobra de cada atendimento para ajudar a pagar o custo fixo.' },
  { id:'pe-def', level:1, tags:['pe'], type:'mc', q:'O que é o ponto de equilíbrio?',
    opts:['O volume em que a receita paga exatamente todos os custos','O mês em que a clínica abre','O lucro máximo possível','O preço mínimo da consulta'],
    why:'Abaixo dele, prejuízo. Acima dele, cada atendimento vira lucro.' },
  { id:'ms-def', level:1, tags:['seguranca'], type:'mc', q:'O que é margem de segurança?',
    opts:['Quanto o volume previsto pode cair antes de dar prejuízo','O lucro garantido','O desconto máximo','A reserva de caixa'],
    why:'É a folga entre a agenda prevista e o ponto de equilíbrio.' },
  { id:'imc-def', level:1, tags:['mc'], type:'mc', q:'O que é o índice de margem de contribuição?',
    opts:['Margem de contribuição ÷ preço','Lucro ÷ custo fixo','Preço ÷ custo variável','Receita ÷ atendimentos'],
    why:'Mostra quantos centavos de cada real faturado sobram para pagar o fixo.' },
  { id:'pe-formula', level:1, tags:['pe'], type:'mc', q:'Qual é a fórmula do ponto de equilíbrio em atendimentos?',
    opts:['Custo fixo ÷ margem de contribuição por atendimento','Custo fixo ÷ preço','Receita ÷ custo variável','Margem × custo fixo'],
    why:'Quantos “baldes” de margem são necessários para encher a caixa d’água do custo fixo.' },

  // Nível 2
  { id:'mc-fixo', level:2, tags:['mc'], type:'mc', q:'Por que o custo fixo não entra no cálculo da margem de contribuição?',
    opts:['Ele não muda a cada atendimento: a margem existe justamente para pagá-lo','Porque ele é pequeno','Porque é pago por ano','Ele entra, sim'],
    why:'A margem olha só o que muda com cada atendimento. O fixo é o alvo que ela precisa cobrir.' },
  { id:'pe-arred', level:2, tags:['pe'], type:'mc', q:'O ponto de equilíbrio deu 75,4 atendimentos. Qual número usar?',
    opts:['76: arredonde para cima','75','75,4','70'],
    why:'Com 75 ainda falta um pedaço do fixo. Atendimento não se divide: arredonde para cima.' },
  { id:'pe-acima', level:2, tags:['pe'], type:'mc', q:'Acima do ponto de equilíbrio, cada atendimento a mais…',
    opts:['Vira lucro igual à sua margem de contribuição','Vira lucro igual ao preço inteiro','Não muda o resultado','Dá prejuízo'],
    why:'O fixo já está pago. Sobra a margem inteira de cada novo atendimento.' },
  { id:'mix-why', level:2, tags:['mix'], type:'mc', q:'Por que o mix de serviços muda o ponto de equilíbrio?',
    opts:['Cada serviço tem margem diferente, e a média depende da mistura','Porque muda o custo fixo','Porque muda o imposto','Não muda'],
    why:'Mais atendimentos de margem alta puxam a média para cima e o ponto de equilíbrio para baixo.' },
  { id:'pe-caixa', level:2, tags:['pe','caixa'], type:'mc', q:'No ponto de equilíbrio de caixa, o que acontece com a depreciação e com as parcelas de dívida?',
    opts:['A depreciação sai (não é saída de dinheiro) e as parcelas entram','As duas saem','As duas entram em dobro','A depreciação entra e as parcelas saem'],
    why:'O de caixa pergunta: quanto preciso atender para não faltar dinheiro? Desgaste contábil não sai do bolso; parcela de financiamento, sim.' },
  { id:'alav', level:2, tags:['seguranca'], type:'mc', q:'Custo fixo alto significa que…',
    opts:['Acima do equilíbrio o lucro cresce rápido; abaixo, o prejuízo também','O ponto de equilíbrio cai','Nada muda','O risco diminui'],
    why:'É uma alavanca: amplia o resultado para os dois lados.' },
  { id:'repasse', level:2, tags:['mc'], type:'mc', q:'Um repasse de 50% ao médico parceiro afeta…',
    opts:['A margem de contribuição de cada atendimento dele','O custo fixo','A depreciação','Nada'],
    why:'É variável: só existe quando ele atende, e reduz o que sobra de cada atendimento.' },
  { id:'pe-dia', level:2, tags:['pe'], type:'mc', q:'Por que converter o ponto de equilíbrio em atendimentos por dia?',
    opts:['Fica concreto: dá para comparar com a agenda real','Porque a contabilidade exige','Para calcular o imposto','Não faz diferença'],
    why:'“116 por mês” é abstrato. “6 por dia” você enxerga na agenda.' },

  // Nível 3
  { id:'c-mc', level:3, tags:['mc'], type:'num', gen(){
    const P = pick([100, 150, 200, 250, 300]), v = pick([5, 8, 10, 15, 20]), p = pick([8, 10, 12, 15]), a = P - v - P * p / 100;
    return { q:'Qual é a margem de contribuição por atendimento?', data:[['Preço', brl(P)], ['Custo variável', brl(v)], ['Cartão e impostos (exemplo)', p + '% do preço']], ans:a, unit:'reais', tol:0.5,
      g:[{ p:'Cartão e impostos: ' + p + '% de ' + f(P), a:P * p / 100 }, { p:'Preço − variável − esse valor', a:a }],
      hint:'Preço − custo variável − (% × preço).',
      steps:[p + '% de ' + f(P) + ' = ' + brl(P * p / 100), f(P) + ' − ' + f(v) + ' − ' + f2(P * p / 100) + ' = ' + brl(a)],
      why:'É o que cada atendimento entrega para pagar o fixo.' };
  }},
  { id:'c-imc', level:3, tags:['mc'], type:'num', gen(){
    const P = pick([100, 150, 200, 250, 300]), v = pick([5, 10, 15, 20, 30]), p = pick([8, 10, 12]), m = P - v - P * p / 100, a = m / P * 100;
    return { q:'Qual é o índice de margem de contribuição (%)?', data:[['Preço', brl(P)], ['Custo variável', brl(v)], ['Cartão e impostos (exemplo)', p + '% do preço']], ans:a, unit:'%', tol:0.2,
      g:[{ p:'Primeiro a margem: preço − variável − % do preço', a:m, u:'reais' }, { p:'Agora: margem ÷ preço × 100', a:a, u:'%' }],
      hint:'Margem ÷ preço × 100.',
      steps:['Margem: ' + f(P) + ' − ' + f(v) + ' − ' + f2(P * p / 100) + ' = ' + brl(m), f2(m) + ' ÷ ' + f(P) + ' × 100 = ' + f(a, 1) + '%'],
      why:'De cada R$ 100 faturados, esse é o pedaço que vai para pagar o fixo.' };
  }},
  { id:'c-pe', level:3, tags:['pe'], type:'num', gen(){
    const m = pick([60, 80, 100, 120, 150, 185]), F = rnd(8, 40) * 1000, raw = F / m, a = Math.ceil(raw - 1e-9);
    return { q:'Qual é o ponto de equilíbrio, em atendimentos por mês? (arredonde para cima)', data:[['Custo fixo do mês', brl(F)], ['Margem de contribuição por atendimento', brl(m)]], ans:a, unit:'atendimentos', tol:0.4,
      g:[{ p:'Custo fixo ÷ margem (com decimais)', a:raw, u:'', tol:0.01 }, { p:'Arredonde para cima', a:a, u:'atendimentos' }],
      hint:'Custo fixo ÷ margem. Arredonde para cima.',
      steps:[f2(F) + ' ÷ ' + f2(m) + ' = ' + f(raw, 2), 'Arredondando para cima: ' + a],
      why:'Esse é o volume mínimo para não ter prejuízo.' };
  }},
  { id:'c-pers', level:3, tags:['pe'], type:'num', gen(){
    const i = pick([50, 60, 70, 75, 80, 85]), F = rnd(8, 40) * 1000, a = F / (i / 100);
    return { q:'Qual é o ponto de equilíbrio em faturamento (R$)?', data:[['Custo fixo do mês', brl(F)], ['Índice de margem de contribuição', i + '%']], ans:a, unit:'reais', tol:Math.max(1, a * 0.003),
      g:[{ p:'O índice em decimal (75% vira 0,75)', a:i / 100, u:'', tol:0.001 }, { p:'Custo fixo ÷ esse decimal', a:a }],
      hint:'Custo fixo ÷ índice de margem (em decimal).',
      steps:[f2(F) + ' ÷ ' + f(i / 100, 2) + ' = ' + brl(a)],
      why:'Útil quando a clínica tem muitos serviços com preços diferentes.' };
  }},
  { id:'c-ms', level:3, tags:['seguranca'], type:'num', gen(){
    const N = pick([150, 200, 250, 300, 400]), PE = Math.round(N * pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9])), a = (N - PE) / N * 100;
    return { q:'Qual é a margem de segurança (%)?', data:[['Atendimentos previstos', String(N)], ['Ponto de equilíbrio', PE + ' atendimentos']], ans:a, unit:'%', tol:0.2,
      g:[{ p:'Folga: previstos − equilíbrio', a:N - PE, u:'atendimentos' }, { p:'Folga ÷ previstos × 100', a:a, u:'%' }],
      hint:'(Previstos − equilíbrio) ÷ previstos × 100.',
      steps:['Folga: ' + N + ' − ' + PE + ' = ' + (N - PE), (N - PE) + ' ÷ ' + N + ' × 100 = ' + f(a, 1) + '%'],
      why:'A agenda pode cair até esse ponto antes de entrar no prejuízo.' };
  }},
  { id:'c-meta', level:3, tags:['pe'], type:'num', gen(){
    const m = pick([80, 100, 120, 150, 200]), F = rnd(8, 30) * 1000, L = pick([10000, 15000, 20000, 30000]), raw = (F + L) / m, a = Math.ceil(raw - 1e-9);
    return { q:'Quantos atendimentos por mês para pagar o fixo e ainda sobrar a meta? (arredonde para cima)', data:[['Custo fixo do mês', brl(F)], ['Meta de sobra (ex.: pró-labore)', brl(L)], ['Margem por atendimento', brl(m)]], ans:a, unit:'atendimentos', tol:0.4,
      g:[{ p:'Custo fixo + meta', a:F + L, u:'reais' }, { p:'Esse total ÷ margem (com decimais)', a:raw, u:'', tol:0.01 }, { p:'Arredonde para cima', a:a, u:'atendimentos' }],
      hint:'(Custo fixo + meta) ÷ margem. Arredonde para cima.',
      steps:['(' + f(F) + ' + ' + f(L) + ') ÷ ' + f(m) + ' = ' + f(raw, 2), 'Arredondando para cima: ' + a],
      why:'É o ponto de equilíbrio com o salário de quem atende dentro da conta.' };
  }},
  { id:'c-res', level:3, tags:['pe'], type:'num', gen(){
    const m = pick([80, 100, 120, 150]), F = rnd(8, 20) * 1000, PE = Math.ceil(F / m), N = PE + rnd(10, 120), a = N * m - F;
    return { q:'Qual é o resultado do mês?', data:[['Atendimentos', String(N)], ['Margem por atendimento', brl(m)], ['Custo fixo do mês', brl(F)]], ans:a, unit:'reais', tol:1,
      g:[{ p:'Margem total: atendimentos × margem', a:N * m }, { p:'Menos o custo fixo', a:a }],
      hint:'Atendimentos × margem − custo fixo.',
      steps:[N + ' × ' + f(m) + ' = ' + brl(N * m), f2(N * m) + ' − ' + f2(F) + ' = ' + brl(a)],
      why:'Margem total menos o fixo: o resultado antes de juros e de impostos sobre o lucro.' };
  }},
  { id:'c-dia', level:3, tags:['pe'], type:'num', gen(){
    const PE = rnd(60, 260), d = pick([16, 18, 20, 22]), a = PE / d;
    return { q:'Quantos atendimentos por dia isso significa?', data:[['Ponto de equilíbrio', PE + ' atendimentos/mês'], ['Dias de atendimento no mês', String(d)]], ans:a, unit:'por dia', tol:0.1,
      g:[{ p:'Equilíbrio ÷ dias de atendimento', a:a, tol:0.05 }],
      hint:'Equilíbrio ÷ dias de atendimento.', steps:[PE + ' ÷ ' + d + ' = ' + f(a, 2) + ' por dia'],
      why:'Compare com quantos pacientes cabem num dia da sua agenda.' };
  }},
  { id:'c-mix', level:3, tags:['mix'], type:'num', gen(){
    const m1 = pick([60, 70, 80]), m2 = pick([200, 230, 250]), q1 = pick([100, 120, 150]), q2 = pick([30, 40, 50]), a = (m1 * q1 + m2 * q2) / (q1 + q2);
    return { q:'Qual é a margem média por atendimento?', data:[['Convênio (exemplo)', q1 + ' atend. × ' + brl(m1) + ' de margem'], ['Particular (exemplo)', q2 + ' atend. × ' + brl(m2) + ' de margem']], ans:a, unit:'reais', tol:0.5,
      g:[{ p:'Margem total do convênio: atendimentos × margem', a:m1 * q1, u:'reais' }, { p:'Margem total do particular', a:m2 * q2, u:'reais' }, { p:'Some as duas e divida pelo total de atendimentos', a:a }],
      hint:'Some as margens totais e divida pelo total de atendimentos.',
      steps:['Margem total: ' + q1 + ' × ' + m1 + ' + ' + q2 + ' × ' + m2 + ' = ' + brl(m1 * q1 + m2 * q2), 'Atendimentos: ' + (q1 + q2), 'Média: ' + brl(a)],
      why:'Média ponderada: quem tem mais volume pesa mais.' };
  }},
  { id:'c-pecx', level:3, tags:['pe','caixa'], type:'num', gen(){
    const m = pick([80, 100, 120, 150]), F = rnd(10, 30) * 1000, dp = pick([1000, 1500, 2000]), pc = pick([1000, 2000, 3000]), raw = (F - dp + pc) / m, a = Math.ceil(raw - 1e-9);
    return { q:'Qual é o ponto de equilíbrio de caixa? (arredonde para cima)', data:[['Custo fixo (com depreciação)', brl(F)], ['Depreciação incluída no fixo', brl(dp)], ['Parcela de financiamento', brl(pc) + '/mês'], ['Margem por atendimento', brl(m)]], ans:a, unit:'atendimentos', tol:0.4,
      g:[{ p:'Saída de caixa fixa: fixo − depreciação + parcela', a:F - dp + pc, u:'reais' }, { p:'Esse total ÷ margem (com decimais)', a:raw, u:'', tol:0.01 }, { p:'Arredonde para cima', a:a, u:'atendimentos' }],
      hint:'(Fixo − depreciação + parcela) ÷ margem. Arredonde para cima.',
      steps:['Saída de caixa fixa: ' + f(F) + ' − ' + f(dp) + ' + ' + f(pc) + ' = ' + brl(F - dp + pc), f2(F - dp + pc) + ' ÷ ' + f(m) + ' = ' + f(raw, 2), 'Arredondando para cima: ' + a],
      why:'Liga as semanas: a depreciação (semana 1) não sai do bolso, a parcela do financiamento sai.' };
  }},

  // Nível 4
  { id:'a-alav', level:4, tags:['pe'], type:'mc', q:'Qual destas NÃO reduz o ponto de equilíbrio?',
    opts:['Aumentar o custo variável por atendimento','Subir o preço','Reduzir o custo fixo','Atender mais o serviço de maior margem'],
    why:'Variável maior encolhe a margem. Com margem menor, você precisa de mais atendimentos.' },
  { id:'a-mix', level:4, tags:['mix'], type:'mc', q:'Só do ponto de vista financeiro: convênio tem margem de R$ 70 e particular, R$ 250. A agenda está cheia. O que mais reduz o ponto de equilíbrio?',
    opts:['Ocupar parte dos horários com particular em vez de convênio','Atender mais convênio','Cortar o café','Nada muda'],
    why:'Com a agenda cheia, cada horário é escasso: vale o que ele contribui. A decisão real também pesa volume garantido e relação com os convênios.' },
  { id:'a-ms', level:4, tags:['seguranca'], type:'mc', q:'Margem de segurança de 5%. O que isso indica?',
    opts:['Uma pequena queda na agenda já leva ao prejuízo','A clínica está muito segura','O preço está alto demais','Nada relevante'],
    why:'Com 5% de folga, um feriado prolongado ou um mês fraco viram prejuízo.' },
  { id:'a-desc', level:4, tags:['mc'], type:'mc', q:'Dar 20% de desconto na consulta particular, para manter a mesma margem total, exige…',
    opts:['Bem mais que 20% de pacientes a mais','Exatamente 20% a mais','Menos pacientes','Nada'],
    why:'O desconto sai inteiro da margem, que é menor que o preço. Exemplo: preço 300 e margem 234; com 20% off, a margem cai para cerca de 181. São cerca de 29% a mais de pacientes só para empatar.' },
  { id:'a-abrir', level:4, tags:['pe','seguranca'], type:'mc', q:'Antes de abrir a clínica, comparar o ponto de equilíbrio com a agenda esperada serve para…',
    opts:['Saber se a operação se sustenta e com que folga','Calcular o imposto','Definir a decoração','Nada'],
    why:'Se o equilíbrio exige mais pacientes do que a agenda realista comporta, o plano precisa mudar antes de investir.' },
  { id:'a-pecx', level:4, tags:['caixa'], type:'mc', q:'O equilíbrio contábil é de 80 atendimentos e o de caixa, de 95. O que explica?',
    opts:['As parcelas de dívida são maiores que a depreciação','A depreciação é maior que as parcelas','Erro de conta','Os impostos'],
    why:'O de caixa troca a depreciação pelas parcelas. Se as parcelas pesam mais, o equilíbrio de caixa sobe.' },

  // Nível 5
  { id:'e-pe-real', level:5, tags:['pe'], type:'free', q:'Com números da sua clínica (mesmo estimados), calcule o ponto de equilíbrio e diga quanto isso dá por dia de atendimento.',
    model:'Custo fixo mensal ÷ margem média por atendimento = equilíbrio (arredondado para cima). Depois, ÷ dias de atendimento no mês.',
    crit:['Usa margem (preço − variáveis), não o preço','Arredonda para cima','Converte em atendimentos por dia e compara com a agenda'] },
  { id:'e-analogia', level:5, tags:['pe'], type:'free', q:'Explique o ponto de equilíbrio para o sócio com uma analogia sua.',
    model:'Exemplo: é a lotação mínima de um ônibus fretado. Cada passageiro paga um pedaço do frete (fixo); com a lotação mínima, o frete está pago, e cada passageiro extra é lucro.',
    crit:['Tem um custo fixo a cobrir','Cada unidade contribui com uma parte','Mostra o que acontece acima e abaixo do ponto'] },
  { id:'e-alav', level:5, tags:['pe','mix'], type:'free', q:'Liste 3 alavancas para baixar o ponto de equilíbrio da clínica e o risco de cada uma.',
    model:'Exemplo: subir o preço (risco de perder pacientes), mudar o mix para serviços de maior margem (risco de ociosidade se a demanda não vier), cortar custo fixo (risco de piorar o atendimento).',
    crit:['Três alavancas diferentes','Cada uma tem um risco','Pelo menos uma mexe na margem e outra no fixo'] },

  // ===== Revisão: capital de giro =====
  { id:'rcg-formula', rev:true, level:1, tags:['rcg'], type:'mc', q:'Qual é a fórmula da NCG?',
    opts:['Contas a receber + Estoques − Fornecedores','Receita − Custo fixo','Lucro + Depreciação','Caixa − Dívidas'],
    why:'O dinheiro preso na operação, menos o que o fornecedor financia.' },
  { id:'rcg-pmr', rev:true, level:1, tags:['rcg'], type:'mc', q:'O que significa PMR?',
    opts:['Prazo Médio de Recebimento','Prazo Médio de Reposição','Preço Médio de Revenda','Pagamento Mínimo Recorrente'],
    why:'Dias, em média, entre a venda e o dinheiro entrar.' },
  { id:'rcg-pmp', rev:true, level:2, tags:['rcg'], type:'mc', q:'Por que um prazo maior com o fornecedor reduz a NCG?',
    opts:['O saldo de fornecedores cresce, e ele é subtraído','O 365 do denominador aumenta','O CPV diminui','As vendas aumentam'],
    why:'O 365 não muda. O prazo fica no numerador e o saldo de fornecedores entra com sinal de menos.' },
  { id:'rcg-depr', rev:true, level:2, tags:['rcg'], type:'mc', q:'Por que a depreciação é somada de volta no fluxo de caixa?',
    opts:['Reduziu o lucro, mas nenhum dinheiro saiu','É uma receita escondida','O governo devolve','O equipamento valorizou'],
    why:'Despesa contábil, sem saída de dinheiro no mês.' },
  { id:'rcg-rec', rev:true, level:3, tags:['rcg'], type:'num', gen(){
    const k = rnd(3, 20), R = 73 * k, P = pick([15, 20, 30, 45, 60, 90]), d = R / 365, a = d * P;
    return { q:'Quanto fica preso em contas a receber?', data:[['Receita anual', 'R$ ' + f(R) + ' mil'], ['PMR', P + ' dias']], ans:a, unit:'mil', tol:Math.max(0.5, a * 0.015),
      g:[{ p:'Venda por dia: receita anual ÷ 365', a:d, tol:0.01 }, { p:'Vezes os dias de espera (PMR)', a:a }],
      hint:'Receita ÷ 365 × dias.', steps:[f(R) + ' ÷ 365 = ' + f(d, 2) + ' mil por dia', f(d, 2) + ' × ' + P + ' = ' + f(a, 2) + ' mil'],
      why:'Venda por dia × dias esperando.' };
  }},
  { id:'rcg-libera', rev:true, level:3, tags:['rcg'], type:'num', gen(){
    const k = rnd(3, 20), R = 73 * k, from = pick([45, 60, 90]), cut = pick([10, 15, 20, 30]), d = R / 365, a = d * cut;
    return { q:'Quanto de caixa é liberado ao receber mais rápido?', data:[['Receita anual', 'R$ ' + f(R) + ' mil'], ['PMR atual', from + ' dias'], ['PMR novo', (from - cut) + ' dias']], ans:a, unit:'mil', tol:Math.max(0.5, a * 0.015),
      g:[{ p:'Venda por dia: receita anual ÷ 365', a:d, tol:0.01 }, { p:'Quantos dias a menos de espera?', a:cut, u:'dias', tol:0 }, { p:'Venda por dia × dias a menos', a:a }],
      hint:'Venda por dia × dias a menos.', steps:[f(R) + ' ÷ 365 = ' + f(d, 2) + ' mil por dia', f(d, 2) + ' × ' + cut + ' = ' + f(a, 2) + ' mil'],
      why:'Receber antes libera caixa sem juros.' };
  }},
  { id:'rcg-ncg', rev:true, level:3, tags:['rcg'], type:'num', gen(){
    let R, P1, C, P2, Cm, P3, rec, est, forn, a;
    do { R = 73 * rnd(5, 20); P1 = pick([20, 30, 45, 60]); C = 73 * rnd(1, 6); P2 = pick([10, 15, 20, 30]); Cm = 73 * rnd(1, 6); P3 = pick([15, 20, 30, 45]);
      rec = R / 365 * P1; est = C / 365 * P2; forn = Cm / 365 * P3; a = rec + est - forn; } while (a < 1);
    return { q:'Qual é a NCG?', data:[['Receita anual', 'R$ ' + f(R) + ' mil'], ['PMR', P1 + ' dias'], ['CPV anual', 'R$ ' + f(C) + ' mil'], ['PME', P2 + ' dias'], ['Compras anuais', 'R$ ' + f(Cm) + ' mil'], ['PMP', P3 + ' dias']], ans:a, unit:'mil', tol:Math.max(0.5, Math.abs(a) * 0.015),
      g:[{ p:'A receber: receita ÷ 365 × PMR', a:rec }, { p:'Estoque: CPV ÷ 365 × PME', a:est }, { p:'Fornecedores: compras ÷ 365 × PMP', a:forn }, { p:'NCG: receber + estoque − fornecedores', a:a }],
      hint:'Três saldos (valor ÷ 365 × dias), depois receber + estoque − fornecedores.',
      steps:['A receber: ' + f(rec, 2), 'Estoque: ' + f(est, 2), 'Fornecedores: ' + f(forn, 2), 'NCG: ' + f(a, 2) + ' mil'],
      why:'Soma o preso, subtrai o que o fornecedor financia.' };
  }},
  { id:'rcg-ant', rev:true, level:3, tags:['rcg'], type:'num', gen(){
    const V = pick([5, 10, 15, 20, 30]), t = pick([1, 1.5, 2, 2.5]), a = V * 1000 * t / 100;
    return { q:'Quanto custa antecipar por um mês, em reais?', data:[['Valor', 'R$ ' + f(V) + ' mil'], ['Taxa', f(t) + '% ao mês']], ans:a, unit:'reais', tol:1,
      g:[{ p:'O valor em reais (está em mil)', a:V * 1000, u:'reais', tol:0 }, { p:'Vezes a taxa: quanto custa?', a:a }],
      hint:'Valor × taxa. O valor está em mil.', steps:[f(V * 1000, 0) + ' × ' + f(t) + '% = ' + brl(a)],
      why:'Converta a taxa em reais e compare com o que o dinheiro vai gerar.' };
  }},
  { id:'rcg-causa', rev:true, level:4, tags:['rcg'], type:'mc', q:'Lucro positivo e caixa caindo. Qual destas NÃO explica isso?',
    opts:['O convênio passou a pagar mais rápido','A NCG aumentou','Compra de equipamento','Pagamento de empréstimo'],
    why:'Receber mais rápido libera caixa.' },

  // ===== Revisão: semana 1, equipamentos =====
  { id:'rs1-semjuros', rev:true, level:1, tags:['rs1'], type:'mc', q:'Desconto à vista e parcelado “sem juros”. O parcelado…',
    opts:['Tem juros embutidos: o desconto que você deixa de ganhar','Não custa nada','É sempre mais barato','Só custa se atrasar'],
    why:'A diferença entre os dois preços é o juro de pagar depois.' },
  { id:'rs1-curto', rev:true, level:2, tags:['rs1'], type:'mc', q:'Por que um acréscimo pequeno pode ser uma taxa alta?',
    opts:['O prazo é curto: o mesmo valor em menos tempo vira mais por mês','O fornecedor errou','O frete entra na taxa','Não pode'],
    why:'Exemplo: R$ 440 para adiar metade do valor por cerca de 2 semanas dá perto de 7% ao mês.' },
  { id:'rs1-price', rev:true, level:2, tags:['rs1'], type:'mc', q:'Na Tabela Price, onde fica a maior parte dos juros?',
    opts:['Nas primeiras parcelas','Nas últimas','Igual em todas','Só na última'],
    why:'Os juros incidem sobre o saldo devedor, maior no começo.' },
  { id:'rs1-1x', rev:true, level:3, tags:['rs1'], type:'num', gen(){
    const A = rnd(4, 100) * 500, r = pick([1, 1.5, 2, 3, 4, 5]), B = A * (1 + r / 100);
    return { q:'Qual é a taxa ao mês de pagar depois?', data:[['À vista', brl(A)], ['Em 30 dias, uma vez só', brl(B)]], ans:r, unit:'% ao mês', tol:0.1,
      g:[{ p:'Valor em 30 dias ÷ valor à vista', a:B / A, u:'', tol:0.0015 }, { p:'Menos 1, vezes 100', a:r, u:'%' }],
      hint:'(Valor em 30 dias ÷ à vista − 1) × 100.', steps:[f2(B) + ' ÷ ' + f2(A) + ' = ' + f(B / A, 4), '(' + f(B / A, 4) + ' − 1) × 100 = ' + f(r, 2) + '%'],
      why:'Com uma parcela só, a taxa é quanto ela supera o preço à vista.' };
  }},
  { id:'rs1-payback', rev:true, level:3, tags:['rs1'], type:'num', gen(){
    const M = pick([1500, 2000, 2500, 3000, 4000]), mo = pick([6, 8, 10, 12, 15, 18, 24]), I = M * mo;
    return { q:'Qual é o payback?', data:[['Investimento total', brl(I)], ['Margem mensal do equipamento', brl(M)]], ans:mo, unit:'meses', tol:0.1,
      g:[{ p:'Investimento ÷ margem mensal', a:mo, u:'meses' }],
      hint:'Investimento ÷ margem mensal.', steps:[f2(I) + ' ÷ ' + f2(M) + ' = ' + mo + ' meses'],
      why:'Depois disso, a margem do equipamento vira ganho.' };
  }},
  { id:'rs1-margem', rev:true, level:3, tags:['rs1'], type:'num', gen(){
    const N = pick([20, 30, 40, 60]), P = pick([60, 70, 80, 100]), c = pick([0, 5, 10]), F = pick([0, 100, 150, 200]), a = N * (P - c) - F;
    return { q:'Qual é a margem mensal do equipamento?', data:[['Exames por mês', String(N)], ['Recebido por exame', brl(P)], ['Custo variável por exame', brl(c)], ['Manutenção por mês', brl(F)]], ans:a, unit:'reais', tol:1,
      g:[{ p:'Margem por exame: recebido − variável', a:P - c }, { p:'Vezes os exames do mês', a:N * (P - c) }, { p:'Menos a manutenção', a:a }],
      hint:'Exames × (recebido − variável) − manutenção.', steps:[N + ' × (' + P + ' − ' + c + ') − ' + F + ' = ' + brl(a)],
      why:'Repare: é a margem de contribuição da semana 3 aplicada a um equipamento.' };
  }},
  { id:'rs1-regra', rev:true, level:4, tags:['rs1'], type:'mc', q:'Parcelar custa 1,6% ao mês, seu dinheiro rende 1% ao mês e o caixa está folgado. O que faz mais sentido?',
    opts:['Pagar à vista','Parcelar','Tanto faz','Financiar no banco'],
    why:'O fornecedor cobra mais do que o seu dinheiro rende.' },
  { id:'rs1-caixa', rev:true, level:4, tags:['rs1'], type:'mc', q:'Parcelar custa 1,6% ao mês, mas pagar à vista obrigaria a antecipar recebíveis a 2,5%. O que faz mais sentido?',
    opts:['Parcelar: a alternativa real custa 2,5%','Pagar à vista e antecipar','Pagar à vista: 1,6% é caro','Tanto faz'],
    why:'Compare com o custo real do outro caminho, não com o rendimento.' },

  // ===== Revisão: semana 2, custos =====
  { id:'rs2-fixo', rev:true, level:1, tags:['rs2'], type:'mc', q:'Qual destes é custo fixo?',
    opts:['Aluguel da sala','Colírio usado no exame','Taxa do cartão de cada pagamento','Descartável do procedimento'],
    why:'Não muda com o número de atendimentos.' },
  { id:'rs2-pct', rev:true, level:1, tags:['rs2'], type:'mc', q:'A taxa da maquininha é que tipo de custo?',
    opts:['Variável, proporcional à receita','Fixo','Investimento','Depreciação'],
    why:'É uma porcentagem de cada pagamento.' },
  { id:'rs2-degrau', rev:true, level:2, tags:['rs2'], type:'mc', q:'O que quer dizer que o custo fixo muda “em degraus”?',
    opts:['Fica estável até um limite e depois salta','Sobe um pouco a cada paciente','Cai com o tempo','Nunca muda'],
    why:'Uma secretária dá conta até certo volume; acima disso, entra a segunda.' },
  { id:'rs2-prolabore', rev:true, level:2, tags:['rs2'], type:'mc', q:'Por que o pró-labore precisa entrar na conta?',
    opts:['Sem ele, a clínica parece mais lucrativa do que é','Porque é variável','Porque sempre reduz imposto','Não precisa'],
    why:'O “lucro” incluiria um salário não pago.' },
  { id:'rs2-mensal', rev:true, level:3, tags:['rs2'], type:'num', gen(){
    const V = rnd(2, 20) * 600, a = V / 12;
    return { q:'Quanto esse custo anual pesa por mês?', data:[['Custo anual', brl(V)]], ans:a, unit:'reais/mês', tol:1,
      g:[{ p:'Valor anual ÷ 12', a:a }],
      hint:'Anual ÷ 12.', steps:[f2(V) + ' ÷ 12 = ' + brl(a)], why:'Mensalizar evita sustos no mês do vencimento.' };
  }},
  { id:'rs2-atend', rev:true, level:3, tags:['rs2'], type:'num', gen(){
    const F = rnd(15, 60) * 1000, N = pick([100, 150, 200, 250, 300, 400]), a = F / N;
    return { q:'Quanto de custo fixo cada atendimento carrega?', data:[['Custo fixo do mês', brl(F)], ['Atendimentos no mês', String(N)]], ans:a, unit:'reais', tol:Math.max(1, a * 0.005),
      g:[{ p:'Custo fixo ÷ atendimentos', a:a }],
      hint:'Fixo ÷ atendimentos.', steps:[f2(F) + ' ÷ ' + N + ' = ' + brl(a)], why:'Agenda cheia barateia cada atendimento.' };
  }},
  { id:'rs2-ocioso', rev:true, level:3, tags:['rs2'], type:'num', gen(){
    const F = rnd(15, 60) * 1000, N1 = pick([200, 300, 400]), N2 = N1 / 2, a = F / N2 - F / N1;
    return { q:'Com a agenda pela metade, quanto a mais de fixo cada atendimento carrega?', data:[['Custo fixo', brl(F)], ['Agenda cheia', N1 + ' atendimentos'], ['Pela metade', N2 + ' atendimentos']], ans:a, unit:'reais', tol:Math.max(1, a * 0.005),
      g:[{ p:'Fixo por atendimento com a agenda cheia', a:F / N1 }, { p:'Fixo por atendimento com a agenda pela metade', a:F / N2 }, { p:'A diferença entre os dois', a:a }],
      hint:'Fixo ÷ atendimentos nos dois casos, depois subtraia.', steps:['Cheia: ' + brl(F / N1), 'Metade: ' + brl(F / N2), 'A mais: ' + brl(a)],
      why:'Metade dos pacientes, o dobro de fixo por paciente.' };
  }},
  { id:'rs2-pareto', rev:true, level:4, tags:['rs2'], type:'mc', q:'Aluguel 40%, equipe 35% e outros dez itens somando 25% do custo fixo. Onde negociar primeiro?',
    opts:['Aluguel e equipe','Nos dez itens pequenos','Em todos igualmente','Em nenhum'],
    why:'Pareto: 2 de 12 linhas fazem 75% do custo.' }
];
BANK.forEach(q => { if (q.type === 'mc') q.a = 0; });




  /* roteiros guiados */
const GUIDE = {
  // revisão: capital de giro
  'rcg-formula': { ill:'NCG: o dinheiro preso', steps:['Pense na banheira: o que deixa dinheiro seu parado na operação?', 'O que os clientes ainda devem e o material na prateleira enchem a banheira.', 'O prazo do fornecedor é dinheiro dele financiando você: entra com sinal de menos.'] },
  'rcg-pmr': { ill:'PMR, PME e PMP', steps:['Separe a sigla: PM = prazo médio.', 'O R vem do que acontece quando o cliente paga você.', 'Recebimento: os dias entre atender e o dinheiro entrar.'] },
  'rcg-pmp': { ill:'PMR, PME e PMP', steps:['Escreva a conta do saldo: compras × prazo ÷ 365.', 'O 365 nunca muda. O prazo está em cima ou embaixo da fração?', 'Prazo maior gera saldo de fornecedores maior, e esse saldo é subtraído na NCG.'] },
  'rcg-depr': { ill:'Lucro não é caixa', steps:['A depreciação foi descontada na DRE. Saiu dinheiro da conta por causa dela?', 'Não saiu: é o desgaste contábil do equipamento.', 'Para ir do lucro ao caixa, devolvemos o que foi descontado sem sair dinheiro.'] },
  'rcg-rec': { ill:'Prazos viram saldos' },
  'rcg-libera': { ill:'Prazos viram saldos' },
  'rcg-ncg': { ill:'NCG: o dinheiro preso' },
  'rcg-ant': { ill:'Antecipar recebíveis' },
  'rcg-causa': { ill:'Lucro não é caixa', steps:['Liste o que tira dinheiro sem passar inteiro pelo lucro: NCG subindo, compra de equipamento, pagamento de dívida.', 'Agora procure a alternativa que faz o contrário: traz o dinheiro mais cedo.'] },
  // revisão: equipamentos
  'rs1-semjuros': { ill:'“Sem juros” com desconto à vista tem juros', steps:['Compare os dois preços: à vista e parcelado.', 'Se o à vista é menor, a diferença é o preço de pagar depois.', 'Preço de pagar depois tem nome: juros.'] },
  'rs1-curto': { ill:'Prazo curto, taxa alta', steps:['A taxa mensal é “quanto a mais” espalhado pelo tempo.', 'Mesmo acréscimo em menos tempo: a taxa por mês sobe ou desce?'] },
  'rs1-price': { ill:'Financiamento (Tabela Price)', steps:['Os juros de cada mês são calculados sobre o que você ainda deve.', 'Quando a dívida é maior: no começo ou no fim do financiamento?'] },
  'rs1-1x': { ill:'“Sem juros” com desconto à vista tem juros' },
  'rs1-payback': { ill:'Payback' },
  'rs1-margem': { ill:'Margem por exame' },
  'rs1-regra': { ill:'A regra de decisão', steps:['Coloque as duas taxas lado a lado: a do parcelamento e o rendimento.', 'Quem cobra mais caro: o fornecedor ou o seu dinheiro parado?', 'Com caixa folgado, use o dinheiro mais barato.'] },
  'rs1-caixa': { ill:'Mas cuidado com o caixa', steps:['Se pagar à vista, o que acontece com o caixa da clínica?', 'Para tapar o buraco, você antecipa recebíveis a 2,5%.', 'Compare 1,6% com 2,5%, e não com o rendimento.'] },
  // revisão: custos
  'rs2-fixo': { ill:'Custo fixo: o preço de abrir a porta', steps:['Imagine um mês com zero pacientes.', 'Qual destes custos continua chegando mesmo assim?'] },
  'rs2-pct': { ill:'Variável em % da receita', steps:['A taxa da maquininha é um valor fixo ou uma porcentagem de cada pagamento?', 'Se a receita dobra, ela dobra junto?'] },
  'rs2-degrau': { ill:'O custo fixo muda em degraus', steps:['Pense na secretária: até quantos atendimentos ela dá conta?', 'Passou do limite, o custo sobe aos poucos ou de uma vez?'] },
  'rs2-prolabore': { ill:'O trabalho de quem atende também custa', steps:['Se o médico não recebe pelo trabalho, para onde vai esse valor na conta?', 'Ele aparece como “lucro”, mas é um salário que não foi pago.'] },
  'rs2-mensal': { ill:'Mensalize o que é anual' },
  'rs2-atend': { ill:'Agenda vazia encarece cada consulta' },
  'rs2-ocioso': { ill:'Agenda vazia encarece cada consulta' },
  'rs2-pareto': { ill:'Pareto dos custos', steps:['Some o peso das duas maiores linhas.', 'Compare com o peso dos outros dez itens juntos.'] },
  // semana 3
  'mc-def': { ill:'Margem de contribuição', steps:['Separe o que só existe porque o atendimento aconteceu.', 'O que sobra do preço depois disso vai pagar o fixo.'] },
  'pe-def': { ill:'Acima do equilíbrio', steps:['Abaixo do ponto, a receita paga todos os custos?', 'No ponto exato, não há lucro nem prejuízo.'] },
  'ms-def': { ill:'Margem de segurança', steps:['Compare a agenda prevista com o equilíbrio.', 'A diferença é o quanto a agenda pode cair sem prejuízo.'] },
  'imc-def': { ill:'Índice de margem', steps:['É uma proporção: a margem dividida por quê?', 'Pelo preço: quantos centavos de margem por real faturado.'] },
  'pe-formula': { ill:'Ponto de equilíbrio', steps:['Cada atendimento traz um balde de margem.', 'Quantos baldes enchem a caixa d’água do custo fixo?'] },
  'mc-fixo': { ill:'Margem de contribuição', steps:['O custo fixo muda se você atender um paciente a mais?', 'A margem olha só o que muda a cada atendimento. O fixo é o alvo que ela precisa cobrir.'] },
  'pe-arred': { ill:'Ponto de equilíbrio', steps:['Com 75 atendimentos, o custo fixo está todo pago?', 'Atendimento não se divide: o que fazer com o 0,4 que sobra?'] },
  'pe-acima': { ill:'Acima do equilíbrio', steps:['Depois do equilíbrio, o fixo ainda precisa ser pago?', 'Então o que sobra de cada atendimento novo?'] },
  'mix-why': { ill:'O mix de serviços', steps:['Os serviços têm a mesma margem?', 'Mudar a mistura muda a margem média e, com ela, o equilíbrio.'] },
  'pe-caixa': { ill:'Equilíbrio de caixa', steps:['A depreciação sai do seu bolso no mês?', 'E a parcela do financiamento, sai?'] },
  'alav': { ill:'Custo fixo alto é uma alavanca', steps:['Veja as duas linhas: as duas empatam no mesmo ponto.', 'Qual delas sobe mais rápido depois do ponto e cai mais fundo antes dele?'] },
  'repasse': { ill:'Margem de contribuição', steps:['O repasse só existe quando o parceiro atende?', 'Então ele é variável e sai da margem de cada atendimento dele.'] },
  'pe-dia': { ill:'Em atendimentos por dia', steps:['“116 por mês” é fácil de comparar com a sua agenda?', 'Por dia, você enxerga se cabe ou não.'] },
  'a-alav': { ill:'Ponto de equilíbrio', steps:['O equilíbrio é fixo ÷ margem.', 'O que aumenta a margem ou reduz o fixo baixa o equilíbrio. Qual alternativa faz o contrário?'] },
  'a-mix': { ill:'O mix de serviços', steps:['Com a agenda cheia, cada horário é escasso.', 'Qual serviço deixa mais margem por horário?'] },
  'a-ms': { ill:'Margem de segurança', steps:['Numa agenda de 200, quanto é 5%?', 'São 10 atendimentos. Um feriado prolongado já leva isso.'] },
  'a-desc': { ill:'Desconto custa mais do que parece', steps:['O desconto sai do preço todo ou só da margem?', 'Sai inteiro da margem, que é menor que o preço. Compare 234 com 181.'] },
  'a-abrir': { ill:'Margem de segurança', steps:['Se o equilíbrio pede mais pacientes do que a agenda comporta, o que acontece?', 'É melhor descobrir isso antes de investir.'] },
  'a-pecx': { ill:'Equilíbrio de caixa', steps:['O equilíbrio de caixa troca a depreciação pelas parcelas da dívida.', 'Se ele ficou maior, quem pesou mais?'] },
  'c-mc': { ill:'Margem de contribuição' }, 'c-imc': { ill:'Índice de margem' }, 'c-pe': { ill:'Ponto de equilíbrio' }, 'c-pers': { ill:'Equilíbrio em reais' },
  'c-ms': { ill:'Margem de segurança' }, 'c-meta': { ill:'Com o pró-labore na conta' }, 'c-res': { ill:'Acima do equilíbrio' }, 'c-dia': { ill:'Em atendimentos por dia' },
  'c-mix': { ill:'O mix de serviços' }, 'c-pecx': { ill:'Equilíbrio de caixa' },
  'e-pe-real': { ill:'Em atendimentos por dia' }, 'e-analogia': { ill:'Ponto de equilíbrio' }, 'e-alav': { ill:'Ponto de equilíbrio' }
};
  /* ilustrações do módulo */
const ILL = {
  'Margem de contribuição': () => IL.stack([{ l:'Preço: R$ 220', segs:[{ v:8, c:'bad', l:'insumos: R$ 8' }, { v:26.4, c:'amber', l:'cartão e impostos: R$ 26,40' }, { v:185.6, c:'ok', l:'margem: R$ 185,60', in:'R$ 185,60' }] }], 'Do preço de 220 sobram 185,60 de margem'),
  'Índice de margem': () => IL.stack([{ l:'De cada R$ 100 faturados', segs:[{ v:16, c:'bad', l:'variáveis: R$ 16' }, { v:84, c:'ok', l:'para o fixo e o lucro: R$ 84', in:'84%' }] }], 'De cada 100 reais, 84 vão para o fixo e o lucro'),
  'Ponto de equilíbrio': () => IL.bucketsTank({ top:'custo fixo: R$ 14.000', bucket:'cada atendimento|= 1 balde de|R$ 185,60', count:'76 baldes enchem a caixa' }, 'Caixa d’água do custo fixo enchida por baldes de margem'),
  'Em atendimentos por dia': () => IL.days(20, 3.8, 'Vinte dias de agenda com quase quatro atendimentos por dia', '76 ÷ 20 dias ≈ 3,8 atendimentos por dia'),
  'Equilíbrio em reais': () => IL.flow([{ l:'R$ 14.000|custo fixo' }, { l:'÷ 0,844|índice' }, { l:'R$ 16.600|faturamento', c:'oksoft' }], 'Custo fixo dividido pelo índice de margem'),
  'Com o pró-labore na conta': () => IL.bars([{ l:'Só o|custo fixo', v:76, c:'water', top:'76' }, { l:'Fixo +|pró-labore', v:184, c:'amber', top:'184' }], 'Com o pró-labore, o equilíbrio sobe de 76 para 184 atendimentos', { title:'Atendimentos por mês para empatar' }),
  'Acima do equilíbrio': () => IL.lines({ xmax:150, ymax:35000, series:[{ pts:[[0, 14000], [150, 19160]], c:'bad', l:'custo total', ly:18 }, { pts:[[0, 0], [150, 33000]], c:'water', l:'receita' }], areas:[{ pts:[[75.4, 16590], [150, 33000], [150, 19160]], c:'oksoft' }, { pts:[[0, 0], [75.4, 16590], [0, 14000]], c:'badsoft' }], marks:[{ x:75.4, y:16590, l:'equilíbrio: 76', a:'end', dx:-8, dy:-10 }], xl:'atendimentos' }, 'A receita cruza o custo total em 76 atendimentos; depois disso é lucro'),
  'Margem de segurança': () => IL.stack([{ l:'Agenda prevista: 250', segs:[{ v:116, c:'amber', l:'até o equilíbrio: 116' }, { v:134, c:'ok', l:'folga: 134', in:'folga 54%' }] }], 'Da agenda de 250, 116 pagam a conta e 134 são folga'),
  'Custo fixo alto é uma alavanca': () => IL.lines({ xmax:200, ymin:-20000, ymax:21000, series:[{ pts:[[0, -20000], [200, 20000]], c:'bad', l:'fixo alto' }, { pts:[[0, -5000], [200, 5000]], c:'water', l:'fixo baixo', ly:-6 }], vlines:[{ x:100, l:'equilíbrio' }], xl:'atendimentos', yl:'resultado' }, 'Com fixo alto, o resultado varia muito mais para os dois lados'),
  'O mix de serviços': () => IL.stack([{ l:'Atendimentos: 250', segs:[{ v:120, c:'water', l:'convênio', in:'48%' }, { v:40, c:'ok', l:'particular', in:'16%' }, { v:90, c:'amber', l:'exames' }] }, { l:'Margem do mês: R$ 30.370', segs:[{ v:9600, c:'water', l:'convênio', in:'32%' }, { v:10240, c:'ok', l:'particular', in:'34%' }, { v:10530, c:'amber', l:'exames' }] }], 'Convênio é quase metade dos atendimentos, mas um terço da margem', { norm:true, note:'Convênio: 48% dos atendimentos, 32% da margem' }),
  'Desconto custa mais do que parece': () => IL.stack([{ l:'Preço: R$ 300', segs:[{ v:66, c:'bad', l:'variáveis' }, { v:234, c:'ok', l:'margem', in:'234' }] }, { l:'Com 20% de desconto: R$ 240', segs:[{ v:58.8, c:'bad', l:'variáveis' }, { v:181.2, c:'ok', l:'margem', in:'181' }] }], 'O desconto de 20% derruba a margem de 234 para 181', { max:300, note:'Para empatar: ≈ 29% mais pacientes' }),
  'Equilíbrio de caixa': () => IL.waterfall([{ l:'Custo|fixo', v:14000, k:'start' }, { l:'− deprec.|não sai', v:-1500 }, { l:'+ parcela|da dívida', v:2000 }, { l:'Saída de|caixa', k:'total' }], 'Do custo fixo à saída de caixa: tira a depreciação, soma a parcela', { invert:true })
};
Object.assign(ILL, {
  'Lucro não é caixa': () => IL.waterfall([{ l:'Lucro', v:14, k:'start' }, { l:'Depre-|ciação', v:5 }, { l:'NCG|subiu', v:-12 }, { l:'Equipa-|mento', v:-20 }, { l:'Caixa', k:'total' }], 'Cascata: lucro de 14, mais 5 de depreciação, menos 12 de NCG, menos 20 de equipamento: o caixa cai 13'),
  'NCG: o dinheiro preso': () => IL.tank({ cap:90, layers:[{ v:60, c:'water', l:'a receber: 60' }, { v:12, c:'amber', l:'estoque: 12' }], minus:{ v:12, l:'fornecedor: −12' }, net:'você banca: 60' }, 'Banheira: a receber e estoque enchem; o fornecedor financia uma parte; o resto é a NCG'),
  'Prazos viram saldos': () => IL.timeline({ max:30, ticks:[0, 15, 30], marks:[{ d:0, l:'atende|R$ 2 mil/dia' }, { d:30, l:'convênio|paga' }], spans:[{ a:0, b:30, l:'30 dias × R$ 2 mil = R$ 60 mil presos', c:'amber' }] }, 'Linha do tempo: 30 dias entre atender e receber deixam 60 mil presos'),
  'PMR, PME e PMP': () => IL.timeline({ max:50, ticks:[0, 20, 30, 50], marks:[{ d:0, l:'compra|a lente' }, { d:20, l:'cirurgia' }, { d:30, l:'paga o|fornecedor', c:'ok' }, { d:50, l:'convênio|paga' }], spans:[{ a:0, b:20, l:'PME: na gaveta', c:'amber', row:0 }, { a:20, b:50, l:'PMR: esperando', c:'water', row:0 }, { a:0, b:30, l:'PMP: o fornecedor financia', c:'ok', row:1 }] }, 'Linha do tempo com os três prazos'),
  'Antecipar recebíveis': () => IL.timeline({ max:30, ticks:[0, 30], marks:[{ d:0, l:'recebe hoje|menos a taxa', c:'ok' }, { d:30, l:'receberia|aqui' }], spans:[{ a:0, b:30, l:'adiantar 30 dias custa a taxa', c:'ambersoft' }] }, 'Antecipar traz o dinheiro de 30 dias para hoje, pagando a taxa'),
  '“Sem juros” com desconto à vista tem juros': () => IL.stack([{ l:'À vista', r:'R$ 28.000', segs:[{ v:28000, c:'water', l:'preço', in:'28.000' }] }, { l:'Em 21x', r:'R$ 33.600', segs:[{ v:28000, c:'water', l:'preço', in:'28.000' }, { v:5600, c:'bad', l:'juros embutidos', in:'+5.600' }] }], 'Exemplo: o parcelado tem 5,6 mil de juros embutidos', { note:'≈ 1,7% ao mês' }),
  'Prazo curto, taxa alta': () => IL.timeline({ max:30, ticks:[0, 14, 30], marks:[{ d:0, l:'1ª parte' }, { d:14, l:'2ª parte' }], spans:[{ a:0, b:14, l:'+R$ 440 em ~14 dias ≈ 7% ao mês', c:'bad', row:0 }, { a:0, b:30, l:'os mesmos R$ 440 em 30 dias ≈ 3,2% ao mês', c:'amber', row:1 }] }, 'O mesmo acréscimo em menos tempo vira uma taxa mensal maior'),
  'A regra de decisão': () => IL.ruler([{ l:'Retinógrafo A, básico', rate:1.7, yld:1, v:'→ pague à vista' }, { l:'Lente 20D (fornecedor C)', rate:0.54, yld:1, v:'→ parcele' }], 'Régua: compare a taxa do parcelamento com o rendimento do seu dinheiro'),
  'Mas cuidado com o caixa': () => IL.bars([{ l:'Caixa|hoje', v:60, c:'water', top:'R$ 60 mil' }, { l:'Depois de|pagar à vista', v:20, c:'bad', top:'R$ 20 mil' }], 'Pagar à vista pode deixar o caixa abaixo do mínimo para o giro', { hline:{ v:35, l:'mínimo para o giro' }, title:'Exemplo ilustrativo' }),
  'Payback': () => IL.lines({ xmax:18, ymax:47000, series:[{ pts:[[0, 30000], [18, 30000]], c:'ink', dash:true, l:'investimento: R$ 30 mil', lpos:'start' }, { pts:[[0, 0], [18, 45000]], c:'water', l:'margem acumulada' }], marks:[{ x:12, y:30000, l:'mês 12: se pagou', a:'start', dx:10, dy:22 }], xl:'meses' }, 'Payback: a margem acumulada cruza o investimento no mês 12'),
  'Margem por exame': () => IL.stack([{ l:'Cada exame: R$ 70', segs:[{ v:5, c:'bad', l:'custo variável: R$ 5' }, { v:65, c:'ok', l:'margem: R$ 65', in:'R$ 65' }] }], 'Cada exame de 70 deixa 65 de margem', { note:'40 exames × R$ 65 − R$ 150 de manutenção|= R$ 2.450 por mês' }),
  'Financiamento (Tabela Price)': () => IL.price(30000, 0.02, 24, 'Tabela Price: parcelas iguais; os juros diminuem e a amortização aumenta'),
  'Custo fixo: o preço de abrir a porta': () => IL.lines({ xmax:300, ymax:20000, series:[{ pts:[[0, 14000], [300, 14000]], c:'water', l:'custo fixo: R$ 14 mil', ly:-6 }], marks:[{ x:0, y:14000, l:'0 pacientes', a:'start', dx:6, dy:22 }, { x:300, y:14000, l:'300 pacientes', a:'end', dx:-6, dy:22 }], xl:'atendimentos no mês' }, 'O custo fixo é o mesmo com 0 ou 300 pacientes'),
  'Variável em % da receita': () => IL.stack([{ l:'Receita: R$ 30 mil', segs:[{ v:3600, c:'bad', l:'12%: cartão e impostos', in:'3,6 mil' }, { v:26400, c:'water', l:'o resto' }] }, { l:'Receita: R$ 60 mil', segs:[{ v:7200, c:'bad', l:'12%: cartão e impostos', in:'7,2 mil' }, { v:52800, c:'water', l:'o resto' }] }], 'A fatia de 12% cresce junto com a receita', { max:60000 }),
  'O custo fixo muda em degraus': () => IL.lines({ xmax:700, ymax:12500, series:[{ pts:[[0, 3500], [300, 3500], [300, 7000], [600, 7000], [600, 10500], [700, 10500]], c:'water' }], marks:[{ x:300, y:7000, l:'2ª secretária', a:'end', dx:-8, dy:-8 }, { x:600, y:10500, l:'3ª', a:'end', dx:-8, dy:-8 }], xl:'atendimentos no mês', yl:'custo da equipe' }, 'Escada: o custo da equipe salta a cada novo limite'),
  'Mensalize o que é anual': () => IL.months([{ l:'Sem mensalizar: o susto em abril', vals:[0, 0, 0, 2400, 0, 0, 0, 0, 0, 0, 0, 0], c:'bad' }, { l:'Mensalizado: R$ 200 todo mês', vals:[200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200, 200], c:'water' }], 'Uma licença de 2.400 em abril, ou 200 por mês'),
  'O trabalho de quem atende também custa': () => IL.waterfall([{ l:'Sobra sem|pró-labore', v:20000, k:'start' }, { l:'Trabalho|dos sócios', v:-20000 }, { l:'Lucro de|verdade', k:'total' }], 'A sobra de 20 mil vira zero quando o trabalho dos sócios entra na conta'),
  'Pareto dos custos': () => IL.bars([{ l:'Equipe', v:5500, c:'water' }, { l:'Aluguel', v:4000, c:'water' }, { l:'Depr.', v:1500, c:'water' }, { l:'Contad.', v:800, c:'line' }, { l:'Limp.', v:600, c:'line' }, { l:'Energ.', v:400, c:'line' }, { l:'Sist.', v:400, c:'line' }, { l:'Outros', v:783, c:'line' }], 'Três itens fazem perto de 80% do custo fixo', { cum:true, title:'Do maior para o menor, com o acumulado' }),
  'Agenda vazia encarece cada consulta': () => IL.seats([{ l:'Agenda cheia', total:20, filled:20, s:'R$ 100 de fixo|por paciente' }, { l:'Meio vazia', total:20, filled:10, s:'R$ 200 de fixo|por paciente' }], 'Ônibus cheio e meio vazio: com metade dos pacientes, cada um carrega o dobro')
});
  /* cartões do Aprender */
const LEARN = [
  { tag:'mc', t:'Margem de contribuição', frase:'É o preço menos tudo o que só existe porque o atendimento aconteceu: insumos, cartão, impostos sobre a receita, repasses.', ana:'Cada paciente traz um balde de água para encher a caixa d’água do custo fixo. O tamanho do balde é a margem.', conta:'Exemplo: R$ 220 − R$ 8 de insumos − 12% de cartão e impostos (R$ 26,40) = R$ 185,60 por atendimento.' },
  { tag:'mc', t:'Índice de margem', frase:'Margem ÷ preço: quantos centavos de cada real faturado vão para pagar o fixo.', ana:'É a parte do salário que sobra depois das despesas do próprio trabalho, como gasolina e estacionamento.', conta:'R$ 185,60 ÷ R$ 220 = 84%. De cada R$ 100 faturados, R$ 84 vão para o fixo e o lucro.' },
  { tag:'pe', t:'Ponto de equilíbrio', frase:'Custo fixo ÷ margem por atendimento = quantos atendimentos pagam exatamente a conta do mês.', ana:'Quantos baldes enchem a caixa d’água. Abaixo disso ela não enche; acima, a água transborda em lucro.', conta:'R$ 14.000 ÷ R$ 185,60 = 75,4. Arredonde para cima: 76 atendimentos por mês.' },
  { tag:'pe', t:'Em atendimentos por dia', frase:'Divida o equilíbrio pelos dias de atendimento. Fica fácil comparar com a agenda.', ana:'É transformar a meta da maratona em ritmo por quilômetro.', conta:'76 ÷ 20 dias = 3,8 atendimentos por dia só para empatar.' },
  { tag:'pe', t:'Equilíbrio em reais', frase:'Custo fixo ÷ índice de margem = quanto a clínica precisa faturar para empatar.', ana:'O mesmo alvo, medido em dinheiro em vez de pacientes. Útil quando há muitos serviços com preços diferentes.', conta:'R$ 14.000 ÷ 0,844 = cerca de R$ 16.600 de faturamento no mês.' },
  { tag:'pe', t:'Com o pró-labore na conta', frase:'Para pagar também o trabalho dos médicos, some a meta ao custo fixo antes de dividir.', ana:'Encher a caixa d’água e ainda o balde que vai para casa.', conta:'(R$ 14.000 + R$ 20.000) ÷ R$ 185,60 = 183,2. Arredondando, 184 atendimentos.' },
  { tag:'pe', t:'Acima do equilíbrio', frase:'Pago o fixo, cada atendimento a mais vira lucro igual à sua margem, e não ao preço inteiro.', ana:'Passou do pedágio, o resto da viagem é seu.', conta:'10 atendimentos acima do equilíbrio × R$ 185,60 = R$ 1.856 de lucro.' },
  { tag:'seguranca', t:'Margem de segurança', frase:'Quanto a agenda pode cair antes de dar prejuízo.', ana:'É a folga de combustível no tanque: quanto mais, mais imprevistos você aguenta.', conta:'Previstos 250, equilíbrio 116: (250 − 116) ÷ 250 = 54% de folga.' },
  { tag:'seguranca', t:'Custo fixo alto é uma alavanca', frase:'Com muito custo fixo, o resultado amplia para os dois lados: acima do equilíbrio, o lucro sobe rápido; abaixo, o prejuízo também.', ana:'Uma gangorra com o apoio perto de uma ponta: um empurrãozinho vira um salto grande.', conta:'Por isso clínicas novas, com agenda ainda enchendo, sentem tanto o peso do fixo.' },
  { tag:'mix', t:'O mix de serviços', frase:'Cada serviço tem uma margem. A margem média, e com ela o equilíbrio, depende da mistura.', ana:'Um time: o placar depende de quem está em campo, não só de quantos jogadores.', conta:'120 convênios × R$ 80 + 40 particulares × R$ 256 + 90 exames × R$ 117 = R$ 30.370 em 250 atendimentos. Média de R$ 121,48.' },
  { tag:'mix', t:'Desconto custa mais do que parece', frase:'O desconto sai inteiro da margem, que é menor que o preço. Para empatar, o volume precisa subir mais do que o desconto.', ana:'Tirar um pedaço da fatia e não do bolo inteiro.', conta:'Preço 300, margem 234. Com 20% de desconto, a margem cai para cerca de 181. São cerca de 29% a mais de pacientes só para empatar.' },
  { tag:'caixa', t:'Equilíbrio de caixa', frase:'Para saber se falta dinheiro, tire a depreciação (não sai do bolso) e coloque as parcelas de dívida (saem).', ana:'Liga tudo: capital de giro, equipamentos e custos se encontram aqui.', conta:'(R$ 14.000 − R$ 1.500 de depreciação + R$ 2.000 de parcela) ÷ R$ 185,60 = 78,1. Arredondando, 79 atendimentos.' }
];
  const TAGS = { mc: 'Margem de contribuição', pe: 'Ponto de equilíbrio', seguranca: 'Margem de segurança', mix: 'Mix de serviços', caixa: 'Equilíbrio de caixa', rcg: 'Revisão: capital de giro', rs1: 'Revisão: equipamentos', rs2: 'Revisão: custos' };
  return { BANK, GUIDE, ILL, LEARN, TAGS };
})(H);
