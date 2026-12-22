MODS.w5 = (function(H){
  const { rnd, pick, f, f2, brl, r2, priceParcela } = H;
  /* banco */
/* ---------- banco de perguntas ---------- */
const mil = v => 'R$ ' + f(v, 2) + ' mil';
const BANK = [
  // Nível 1: lembrar
  { id:'n-formula', level:1, tags:['ncg'], type:'mc', q:'Qual é a fórmula da NCG?',
    opts:['Contas a receber + Estoques − Fornecedores','Receita − CPV − Despesas','Lucro + Depreciação','Caixa + Estoques − Empréstimos'],
    why:'Somam o dinheiro seu que está com os outros (a receber) e o que está parado (estoque). Subtraem o que o fornecedor financia.' },
  { id:'n-pmr', level:1, tags:['prazos'], type:'mc', q:'O que significa PMR?',
    opts:['Prazo Médio de Recebimento','Prazo Médio de Reposição','Preço Médio de Revenda','Pagamento Mínimo Recorrente'],
    why:'São os dias, em média, entre fazer a venda e o dinheiro entrar.' },
  { id:'n-pme', level:1, tags:['prazos'], type:'mc', q:'O que significa PME?',
    opts:['Prazo Médio de Estocagem','Prazo Médio de Entrega','Pagamento Médio de Estoque','Preço Médio de Estoque'],
    why:'São os dias, em média, que o material fica parado antes de ser usado.' },
  { id:'n-pmp', level:1, tags:['prazos'], type:'mc', q:'O que significa PMP?',
    opts:['Prazo Médio de Pagamento','Prazo Médio de Produção','Preço Médio do Produto','Prazo Mínimo de Pagamento'],
    why:'São os dias, em média, que você leva para pagar o fornecedor.' },
  { id:'n-filme', level:1, tags:['dre'], type:'mc', q:'Qual relatório é o “filme” do período?',
    opts:['DRE','Balanço','Fluxo de caixa','Orçamento'],
    why:'A DRE conta o que aconteceu no período, da receita até o lucro.' },
  { id:'n-foto', level:1, tags:['balanco'], type:'mc', q:'Qual relatório é a “foto” de um dia?',
    opts:['Balanço','DRE','Fluxo de caixa','Plano de contas'],
    why:'O balanço congela num momento o que a empresa tem e o que deve.' },
  { id:'n-extrato', level:1, tags:['fluxo'], type:'mc', q:'Qual relatório é o “extrato”, com o dinheiro que entrou e saiu?',
    opts:['Fluxo de caixa','DRE','Balanço','NCG'],
    why:'O fluxo de caixa mostra o dinheiro real, não o placar contábil.' },
  { id:'n-pl', level:1, tags:['balanco'], type:'mc', q:'No balanço, o que é o patrimônio dos sócios?',
    opts:['O que sobra: o que a empresa tem menos o que deve','O dinheiro em caixa','O lucro do mês','O valor dos equipamentos'],
    why:'Tudo o que a empresa tem, menos tudo o que ela deve, pertence aos sócios.' },
  { id:'n-cpv', level:1, tags:['dre'], type:'mc', q:'Qual destes é CPV numa clínica?',
    opts:['A lente usada na cirurgia','O aluguel da sala','O salário da recepção','O anúncio no Instagram'],
    why:'CPV é o custo direto de cada procedimento: sem procedimento, ele não existe.' },

  // Nível 2: entender
  { id:'e-depr', level:2, tags:['fluxo'], type:'mc', q:'Por que a depreciação é somada de volta no fluxo de caixa?',
    opts:['Ela reduziu o lucro, mas nenhum dinheiro saiu','Ela é uma receita escondida','O governo devolve esse valor','O equipamento ganhou valor'],
    why:'A depreciação é o desgaste do equipamento registrado na DRE. É uma despesa contábil, sem saída de dinheiro no mês.' },
  { id:'e-pmp', level:2, tags:['prazos','ncg'], type:'mc', q:'Por que um prazo maior com o fornecedor reduz a NCG?',
    opts:['O saldo de fornecedores cresce, e ele é subtraído na fórmula','O 365 do denominador aumenta','O CPV diminui','As vendas aumentam'],
    why:'O 365 nunca muda. O prazo fica no numerador: mais dias geram um saldo maior de fornecedores, que entra com sinal de menos.' },
  { id:'e-rio', level:2, tags:['fluxo','ncg'], type:'mc', q:'Fluxo de caixa e NCG: qual analogia está certa?',
    opts:['Fluxo é o rio passando; NCG é o nível da banheira','Fluxo é o nível; NCG é o rio','São a mesma coisa','Fluxo é a foto; NCG é o filme'],
    why:'O fluxo mostra o que passou no período. A NCG mostra o que está parado agora.' },
  { id:'e-base', level:2, tags:['prazos'], type:'mc', q:'Por que o estoque é calculado com o CPV, e não com a receita?',
    opts:['Porque o estoque está registrado pelo custo','Porque o CPV é sempre maior','Porque o fornecedor exige','Por costume, sem motivo'],
    why:'Cada saldo usa a base do que ele é: receita para o que o cliente deve, CPV para o estoque, compras para o que você deve.' },
  { id:'e-mkt', level:2, tags:['dre','crescimento'], type:'mc', q:'Marketing digital entra onde?',
    opts:['Na DRE, como despesa','No CPV','Nos estoques','Em fornecedores'],
    why:'É custo de atrair pacientes, não de executar o procedimento. Na NCG ele só aparece de forma indireta, pelas vendas que gera.' },
  { id:'e-365', level:2, tags:['prazos'], type:'mc', q:'Por que “valor anual × prazo ÷ 365” funciona?',
    opts:['Valor ÷ 365 é o valor por dia; vezes os dias de espera dá o que fica preso','Porque o ano tem 365 dias úteis','Porque é a taxa de juros diária','Porque converte lucro em caixa'],
    why:'É só “venda por dia × dias esperando”.' },
  { id:'e-conv', level:2, tags:['prazos','ncg'], type:'mc', q:'Por que o convênio pesa mais na NCG que o particular à vista?',
    opts:['Porque o convênio demora mais para pagar','Porque tem ticket maior','Porque paga mais imposto','Porque tem mais CPV'],
    why:'O particular à vista tem prazo zero e não prende nada. Quanto maior o prazo, maior o saldo preso.' },
  { id:'e-capex', level:2, tags:['fluxo','dre'], type:'mc', q:'Comprar um equipamento novo aparece inteiro como despesa na DRE do mês?',
    opts:['Não: o dinheiro sai, mas o custo entra aos poucos como depreciação','Sim, inteiro no mês','Não aparece em lugar nenhum','Só aparece na NCG'],
    why:'A compra (CapEx) sai do caixa de uma vez. Na DRE, ela é distribuída ao longo da vida útil como depreciação.' },
  { id:'e-ebitda', level:2, tags:['dre'], type:'mc', q:'O que o EBITDA mostra?',
    opts:['Quanto a operação rende antes de juros, impostos e depreciação','O dinheiro que sobrou na conta','O lucro final dos sócios','O valor da empresa'],
    why:'Ele mede se a operação funciona, sem misturar dívida, imposto e desgaste de máquina.' },

  // Nível 3: calcular
  { id:'c-rec', level:3, tags:['prazos','ncg'], type:'num', gen(){
    const k = rnd(3, 20), R = 73 * k, P = pick([15, 20, 30, 45, 60, 90]), d = R / 365, a = d * P;
    return { q:'Quanto fica preso em contas a receber?', data:[['Receita anual', mil(R)], ['PMR', P + ' dias']], ans:a, unit:'mil',
      g:[{ p:'Venda por dia: receita ÷ 365', a:d, tol:0.01 }, { p:'Vezes os dias de espera (PMR)', a:a }],
      hint:'Venda por dia (receita ÷ 365) × dias até receber.',
      steps:['Venda por dia: ' + f(R) + ' ÷ 365 = ' + f(d, 2) + ' mil', 'Dias esperando: ' + P, f(d, 2) + ' × ' + P + ' = ' + f(a, 2) + ' mil'],
      why:'Cada dia de prazo deixa mais um dia de vendas na mão do cliente.' };
  }},
  { id:'c-est', level:3, tags:['prazos','ncg'], type:'num', gen(){
    const k = rnd(1, 8), C = 73 * k, P = pick([5, 10, 15, 20, 30, 45]), d = C / 365, a = d * P;
    return { q:'Quanto fica parado em estoque?', data:[['CPV anual', mil(C)], ['PME', P + ' dias']], ans:a, unit:'mil',
      g:[{ p:'CPV por dia: CPV ÷ 365', a:d, tol:0.01 }, { p:'Vezes os dias parado (PME)', a:a }],
      hint:'CPV por dia × dias de estoque.',
      steps:['CPV por dia: ' + f(C) + ' ÷ 365 = ' + f(d, 2) + ' mil', 'Dias parado: ' + P, f(d, 2) + ' × ' + P + ' = ' + f(a, 2) + ' mil'],
      why:'O estoque é contado pelo custo (CPV), não pelo preço de venda.' };
  }},
  { id:'c-forn', level:3, tags:['prazos','ncg'], type:'num', gen(){
    const k = rnd(1, 8), C = 73 * k, P = pick([7, 10, 14, 20, 28, 30, 45]), d = C / 365, a = d * P;
    return { q:'Quanto o fornecedor está financiando?', data:[['Compras anuais', mil(C)], ['PMP', P + ' dias']], ans:a, unit:'mil',
      g:[{ p:'Compras por dia: compras ÷ 365', a:d, tol:0.01 }, { p:'Vezes os dias até pagar (PMP)', a:a }],
      hint:'Compras por dia × dias até pagar.',
      steps:['Compras por dia: ' + f(C) + ' ÷ 365 = ' + f(d, 2) + ' mil', 'Dias até pagar: ' + P, f(d, 2) + ' × ' + P + ' = ' + f(a, 2) + ' mil'],
      why:'É crédito grátis: cada dia de prazo é um dia de compras bancado pelo fornecedor. Esse valor entra com sinal de menos na NCG.' };
  }},
  { id:'c-ncg', level:3, tags:['ncg'], type:'num', gen(){
    const k1 = rnd(5, 20), R = 73 * k1, P1 = pick([20, 30, 45, 60]);
    const k2 = rnd(1, 6), C = 73 * k2, P2 = pick([10, 15, 20, 30]);
    const k3 = rnd(1, k2), Cm = 73 * k3, P3 = pick([15, 20, 30, 45]);
    const rec = R / 365 * P1, est = C / 365 * P2, forn = Cm / 365 * P3, a = rec + est - forn;
    return { q:'Qual é a NCG?', data:[['Receita anual', mil(R)], ['PMR', P1 + ' dias'], ['CPV anual', mil(C)], ['PME', P2 + ' dias'], ['Compras anuais', mil(Cm)], ['PMP', P3 + ' dias']], ans:a, unit:'mil',
      g:[{ p:'A receber: receita ÷ 365 × PMR', a:rec }, { p:'Estoque: CPV ÷ 365 × PME', a:est }, { p:'Fornecedores: compras ÷ 365 × PMP', a:forn }, { p:'Receber + estoque − fornecedores', a:a }],
      hint:'Calcule os três saldos (valor ÷ 365 × dias) e depois: receber + estoque − fornecedores.',
      steps:['A receber: ' + f(R) + ' ÷ 365 × ' + P1 + ' = ' + f(rec, 2), 'Estoque: ' + f(C) + ' ÷ 365 × ' + P2 + ' = ' + f(est, 2), 'Fornecedores: ' + f(Cm) + ' ÷ 365 × ' + P3 + ' = ' + f(forn, 2), 'NCG: ' + f(rec, 2) + ' + ' + f(est, 2) + ' − ' + f(forn, 2) + ' = ' + f(a, 2) + ' mil'],
      why:'Soma o que está preso e subtrai o que o fornecedor financia.' };
  }},
  { id:'c-libera', level:3, tags:['prazos','ncg'], type:'num', gen(){
    const k = rnd(3, 20), R = 73 * k, from = pick([45, 60, 90]), cut = pick([10, 15, 20, 30]), to = from - cut, d = R / 365, a = d * cut;
    return { q:'Quanto de caixa é liberado?', data:[['Receita anual', mil(R)], ['PMR atual', from + ' dias'], ['PMR novo', to + ' dias']], ans:a, unit:'mil',
      g:[{ p:'Venda por dia: receita ÷ 365', a:d, tol:0.01 }, { p:'Quantos dias a menos?', a:cut, u:'dias', tol:0 }, { p:'Venda por dia × dias a menos', a:a }],
      hint:'Venda por dia × dias a menos.',
      steps:['Venda por dia: ' + f(R) + ' ÷ 365 = ' + f(d, 2) + ' mil', 'Dias a menos: ' + from + ' − ' + to + ' = ' + cut, f(d, 2) + ' × ' + cut + ' = ' + f(a, 2) + ' mil'],
      why:'Receber mais rápido tira dinheiro da mão do cliente e põe na sua conta, sem juros.' };
  }},
  { id:'c-mix', level:3, tags:['prazos','ncg'], type:'num', gen(){
    const k = rnd(1, 4), R = 365 * k, cv = pick([20, 30, 40]), ct = pick([20, 30]), Pc = pick([30, 45, 60]), Pk = pick([30, 60]), pv = 100 - cv - ct;
    const rc = k * cv / 100 * Pc, rk = k * ct / 100 * Pk, a = rc + rk;
    return { q:'Qual é o total a receber?', data:[['Receita anual', mil(R)], ['Convênio', cv + '%, paga em ' + Pc + ' dias'], ['Cartão parcelado', ct + '%, média de ' + Pk + ' dias'], ['Particular à vista', pv + '%, 0 dias']], ans:a, unit:'mil',
      g:[{ p:'Venda por dia: receita ÷ 365', a:k, tol:0.01 }, { p:'Convênio: venda por dia × % × prazo', a:rc }, { p:'Cartão: venda por dia × % × prazo', a:rk }, { p:'Total (o à vista dá zero)', a:a }],
      hint:'Faça um canal por vez: receita do canal ÷ 365 × prazo do canal. O à vista dá zero.',
      steps:['Venda por dia: ' + f(R) + ' ÷ 365 = ' + f(k) + ' mil', 'Convênio: ' + f(k) + ' × ' + cv + '% × ' + Pc + ' = ' + f(rc, 2), 'Cartão: ' + f(k) + ' × ' + ct + '% × ' + Pk + ' = ' + f(rk, 2), 'À vista: 0', 'Total: ' + f(a, 2) + ' mil'],
      why:'O à vista não prende nada. O canal com maior prazo costuma dominar o saldo.' };
  }},
  { id:'c-custo', level:3, tags:['antecipacao'], type:'num', gen(){
    const V = pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), t = pick([1, 1.5, 2, 2.5, 3]), m = pick([1, 1, 1, 2]), mes = V * 1000 * t / 100, a = mes * m;
    const steps = [f(V * 1000, 0) + ' × ' + f(t) + '% = R$ ' + f2(mes) + ' por mês'];
    if (m > 1) steps.push('R$ ' + f2(mes) + ' × ' + m + ' meses = R$ ' + f2(a));
    return { q:'Quanto custa antecipar, em reais?', data:[['Valor antecipado', 'R$ ' + f(V) + ' mil'], ['Taxa', f(t) + '% ao mês'], ['Tempo', m + (m > 1 ? ' meses' : ' mês')]], ans:a, unit:'reais', tol:Math.max(1, a * 0.01),
      g:[{ p:'O valor em reais (está em mil)', a:V * 1000, u:'reais', tol:0 }, { p:'Custo de um mês: valor × taxa', a:mes }, { p:'Vezes o número de meses', a:a }],
      hint:'Valor × taxa. Atenção: o valor está em mil.',
      steps, why:'Sempre converta a taxa em reais. É o valor em reais que você compara com o retorno.',
      note:'Conta simplificada (juros simples). O contrato real pode calcular diferente.' };
  }},
  { id:'c-ganho', level:3, tags:['antecipacao'], type:'num', signed:true, gen(){
    const V = pick([10, 15, 20, 25, 30]), t = pick([1.5, 2, 2.5, 3]), c = V * 1000 * t / 100;
    const M = Math.max(50, Math.round(c * pick([0.6, 0.8, 1.2, 1.5, 2, 3]) / 50) * 50), a = M - c;
    const why = a <= 0 ? 'Não vale: o custo come todo o retorno.' : (M < c * 1.5 ? 'Vale, mas apertado: qualquer atraso ou queda de vendas apaga o ganho.' : 'Vale, com folga.');
    return { q:'Qual é o ganho líquido de antecipar? (pode ser negativo)', data:[['Valor antecipado', 'R$ ' + f(V) + ' mil'], ['Taxa', f(t) + '% por 1 mês'], ['Margem que o dinheiro gera', 'R$ ' + f(M, 0)]], ans:a, unit:'reais', tol:Math.max(1, Math.abs(a) * 0.01),
      g:[{ p:'Custo: valor × taxa', a:c }, { p:'Ganho: margem − custo (pode ser negativo)', a:a }],
      hint:'Primeiro o custo (valor × taxa). Depois: margem − custo.',
      steps:['Custo: ' + f(V * 1000, 0) + ' × ' + f(t) + '% = R$ ' + f2(c), 'Ganho: ' + f(M, 0) + ' − ' + f2(c) + ' = R$ ' + f2(a)], why };
  }},
  { id:'c-ebitda', level:3, tags:['dre'], type:'num', gen(){
    const R = rnd(8, 30) * 10, C = Math.round(R * pick([.1, .15, .2, .25, .3])), D = Math.round(R * pick([.3, .35, .4, .45])), a = R - C - D;
    return { q:'Qual é o EBITDA do mês?', data:[['Receita', mil(R)], ['CPV', mil(C)], ['Despesas', mil(D)]], ans:a, unit:'mil',
      g:[{ p:'Receita − CPV', a:R - C }, { p:'Menos as despesas', a:a }],
      hint:'Receita − CPV − despesas.', steps:[f(R) + ' − ' + f(C) + ' − ' + f(D) + ' = ' + f(a) + ' mil'],
      why:'É quanto a operação rende antes de juros, impostos e depreciação.' };
  }},
  { id:'c-lucro', level:3, tags:['dre'], type:'num', gen(){
    let E = rnd(20, 80); const dp = rnd(2, 10), j = rnd(0, 10), im = rnd(2, 12);
    if (E - dp - j - im < 3) E += 30;
    const a = E - dp - j - im;
    return { q:'Qual é o lucro líquido?', data:[['EBITDA', mil(E)], ['Depreciação', mil(dp)], ['Juros', mil(j)], ['Impostos', mil(im)]], ans:a, unit:'mil',
      g:[{ p:'EBITDA − depreciação', a:E - dp }, { p:'Menos os juros', a:E - dp - j }, { p:'Menos os impostos', a:a }],
      hint:'EBITDA − depreciação − juros − impostos.', steps:[f(E) + ' − ' + f(dp) + ' − ' + f(j) + ' − ' + f(im) + ' = ' + f(a) + ' mil'],
      why:'Do EBITDA até o lucro, saem o desgaste dos equipamentos, o custo da dívida e a parte do governo.' };
  }},
  { id:'c-caixaop', level:3, tags:['fluxo','ncg'], type:'num', signed:true, gen(){
    const L = rnd(10, 60), dp = rnd(2, 10), dn = pick([-8, -5, 5, 8, 10, 12, 15, 20]), a = L + dp - dn;
    return { q:'Qual é o caixa operacional?', data:[['Lucro líquido', mil(L)], ['Depreciação', mil(dp)], ['NCG', (dn > 0 ? 'subiu ' : 'caiu ') + f(Math.abs(dn)) + ' mil']], ans:a, unit:'mil',
      g:[{ p:'Lucro + depreciação', a:L + dp }, { p:'Ajuste da NCG: se subiu, tire; se caiu, some', a:a }],
      hint:'Lucro + depreciação. NCG que sobe tira caixa; NCG que cai devolve.',
      steps:[f(L) + ' + ' + f(dp) + (dn > 0 ? ' − ' : ' + ') + f(Math.abs(dn)) + ' = ' + f(a) + ' mil'],
      why:'A depreciação volta porque não saiu dinheiro. A NCG que sobe prende caixa; a que cai libera.' };
  }},
  { id:'c-caixatotal', level:3, tags:['fluxo','crescimento'], type:'num', signed:true, gen(){
    const L = rnd(10, 40), dp = rnd(3, 10), dn = rnd(5, 20), cap = rnd(10, 40), a = L + dp - dn - cap;
    return { q:'Quanto o caixa variou no período?', data:[['Lucro líquido', mil(L)], ['Depreciação', mil(dp)], ['NCG subiu', mil(dn)], ['Equipamento comprado (CapEx)', mil(cap)]], ans:a, unit:'mil',
      g:[{ p:'Lucro + depreciação', a:L + dp }, { p:'Menos o aumento da NCG', a:L + dp - dn }, { p:'Menos o equipamento', a:a }],
      hint:'Lucro + depreciação − aumento da NCG − equipamento.',
      steps:[f(L) + ' + ' + f(dp) + ' − ' + f(dn) + ' − ' + f(cap) + ' = ' + f(a) + ' mil'],
      why: a < 0 ? 'Lucro de ' + f(L) + ' e caixa caindo ' + f(-a) + ': é assim que uma empresa lucrativa fica sem dinheiro.' : 'O equipamento sai do caixa inteiro, mas na DRE entra aos poucos como depreciação.' };
  }},

  // Nível 4: analisar
  { id:'a-causa', level:4, tags:['fluxo','ncg'], type:'mc', q:'Uma clínica teve lucro e o caixa caiu. Qual destas NÃO explica isso?',
    opts:['O convênio passou a pagar mais rápido','A NCG aumentou','Ela comprou um equipamento','Ela pagou parte de um empréstimo'],
    why:'Receber mais rápido libera caixa. As outras três consomem caixa sem passar inteiras pelo lucro.' },
  { id:'a-dobrar', level:4, tags:['crescimento'], type:'mc', q:'Dobrar o faturamento, no curto prazo, tende a…',
    opts:['Apertar o caixa, porque a NCG cresce junto','Melhorar o caixa na hora','Não mudar nada','Zerar a NCG'],
    why:'Mais vendas significam mais dinheiro esperando para entrar e mais material comprado antes de receber.' },
  { id:'a-comparar', level:4, tags:['antecipacao'], type:'mc', q:'Antes de antecipar recebíveis, o que você compara?',
    opts:['O custo em reais com o retorno do uso do dinheiro','Só a taxa percentual','Só o prazo','O preço da maquininha'],
    why:'Taxa pequena pode ser cara em reais. O que decide é custo em reais contra o que o dinheiro vai gerar.' },
  { id:'a-semjuros', level:4, tags:['ncg','antecipacao'], type:'mc', q:'Qual destas reduz a NCG sem pagar juros?',
    opts:['Cobrar um sinal na marcação da cirurgia','Antecipar o cartão','Pegar uma linha de crédito','Usar o cheque especial'],
    why:'O sinal faz o dinheiro entrar antes do procedimento. As outras trazem dinheiro, mas cobram por isso.' },
  { id:'a-conciliar', level:4, tags:['controle'], type:'mc', q:'Qual é o controle mais forte para descobrir desvio no caixa?',
    opts:['Cruzar os atendimentos da agenda com os valores recebidos','Confiar em quem está há mais tempo','Contar o caixa uma vez por mês','Instalar câmera e nunca conferir'],
    why:'Como no cinema: o número de pessoas na sala precisa bater com a bilheteria.' },
  { id:'a-segrega', level:4, tags:['controle'], type:'mc', q:'Por que “quem cobra não é quem confere” reduz desvio?',
    opts:['Uma pessoa sozinha não consegue esconder o furo','Porque fica mais barato','Porque acelera o atendimento','Porque dispensa conferência'],
    why:'Para esconder um desvio, seria preciso enganar duas pessoas em dois registros diferentes.' },
  { id:'a-fonte', level:4, tags:['antecipacao'], type:'mc', q:'Qual é a primeira fonte para financiar a NCG?',
    opts:['Gerar caixa na própria operação (receber antes, estoque menor)','Linha de crédito','Antecipação de recebíveis','Cheque especial'],
    why:'Antes de comprar água, feche o vazamento. É a fonte mais barata.' },
  { id:'a-mkt', level:4, tags:['crescimento','dre'], type:'mc', q:'Uma campanha de marketing aumenta as cirurgias. O que acontece com o caixa no começo?',
    opts:['Aperta: o marketing sai na hora e a NCG cresce antes do retorno','Melhora no mesmo mês','Não muda, porque marketing é despesa','Só muda o balanço'],
    why:'Você paga o anúncio já e só recebe as cirurgias depois do prazo de cada forma de pagamento.' },

  // Nível 5: criar
  { id:'f-leigo', level:5, tags:['ncg'], type:'free', q:'Explique a NCG para alguém leigo, sem usar nenhuma sigla.',
    model:'É o dinheiro que a empresa precisa ter guardado para esperar: o cliente ainda não pagou e o material está parado na prateleira. Uma parte disso é coberta pelo prazo que o fornecedor dá; o resto sai do seu bolso.',
    crit:['Fala de dinheiro esperando ou preso','Inclui quem ainda não pagou e o material parado','Mostra que o prazo do fornecedor ajuda'] },
  { id:'f-analogia', level:5, tags:['ncg'], type:'free', q:'Crie uma analogia sua para a NCG, fora de clínica.',
    model:'Exemplo: um food truck que vende no vale-refeição e recebe em 30 dias, mantém uma semana de ingredientes no freezer e paga o atacadista em 15 dias. O que ele banca é o que está no vale e no freezer, menos o que o atacadista ainda não cobrou.',
    crit:['Tem um dinheiro que entra depois','Tem algo parado (estoque)','Tem alguém que espera para receber de você'] },
  { id:'f-plano', level:5, tags:['ncg','crescimento'], type:'free', q:'Uma clínica dá lucro, mas vive sem caixa. Monte um plano de 3 ações.',
    model:'Cobrar sinal e incentivar PIX à vista; negociar prazo com fornecedores e convênios; segurar o crescimento até ter reserva ou crédito planejado.',
    crit:['Uma ação para receber antes','Uma ação para pagar depois ou estocar menos','Uma ação sobre o ritmo de crescimento ou a fonte do dinheiro'] },
  { id:'f-quebra', level:5, tags:['crescimento','fluxo'], type:'free', q:'Explique por que uma empresa lucrativa pode quebrar ao crescer rápido.',
    model:'Cada venda nova prende dinheiro até o cliente pagar, e o material precisa ser comprado antes. Se o crescimento for rápido demais, o dinheiro preso cresce mais rápido que o caixa disponível, mesmo com lucro no papel.',
    crit:['Diferencia lucro de caixa','Cita o dinheiro preso (NCG) crescendo com as vendas','Fala de ritmo ou de falta de reserva'] }
];
BANK.forEach(q => { if (q.type === 'mc') q.a = 0; });


  /* roteiros guiados */
const GUIDE = {
  'n-formula': { ill:'NCG: o dinheiro preso', steps:['Pense na banheira: o que deixa dinheiro seu parado na operação?', 'O que os clientes devem e o material na prateleira enchem a banheira.', 'O prazo do fornecedor é dinheiro dele financiando você: entra com sinal de menos.'] },
  'n-pmr': { ill:'PMR, PME e PMP', steps:['PM = prazo médio.', 'O R vem do que acontece quando o cliente paga você.'] },
  'n-pme': { ill:'PMR, PME e PMP', steps:['PM = prazo médio.', 'O E é onde o material fica parado antes de ser usado.'] },
  'n-pmp': { ill:'PMR, PME e PMP', steps:['PM = prazo médio.', 'O último P é o que você faz com o fornecedor no fim do prazo.'] },
  'n-filme': { ill:'DRE: o filme do período', steps:['Um filme conta uma história do começo ao fim de um período.', 'Qual relatório vai da receita até o lucro de um mês?'] },
  'n-foto': { ill:'Balanço: a foto do dia', steps:['Uma foto congela um único momento.', 'Qual relatório mostra o que a empresa tem e deve num dia?'] },
  'n-extrato': { ill:'Fluxo de caixa: o extrato', steps:['O extrato do banco mostra o dinheiro que entrou e saiu.', 'Qual relatório mostra o dinheiro real, e não o placar?'] },
  'n-pl': { ill:'Balanço: a foto do dia', steps:['Some tudo o que a empresa tem.', 'Tire tudo o que ela deve. O que sobra é de quem?'] },
  'n-cpv': { ill:'CPV, despesa e EBITDA', steps:['O CPV só existe quando o procedimento acontece.', 'Qual item some se você não operar ninguém?'] },
  'e-depr': { ill:'Lucro não é caixa', steps:['A depreciação reduziu o lucro na DRE.', 'Saiu dinheiro da conta por causa dela?', 'Para chegar ao caixa, o que não saiu do bolso volta.'] },
  'e-pmp': { ill:'PMR, PME e PMP', steps:['Saldo de fornecedores = compras × prazo ÷ 365. O 365 muda?', 'Prazo maior, saldo maior. E esse saldo entra com que sinal na NCG?'] },
  'e-rio': { ill:'Fluxo de caixa: o extrato', steps:['Um rio é movimento: água passando.', 'Uma banheira tem um nível: água parada.', 'Qual dos dois é o dinheiro preso na operação?'] },
  'e-base': { ill:'Prazos viram saldos', steps:['O estoque é registrado pelo que você pagou ou pelo que vai cobrar?', 'Pelo custo. Por isso a conta usa o CPV.'] },
  'e-mkt': { ill:'Marketing: onde entra', steps:['Marketing é custo de executar o procedimento ou de atrair o paciente?', 'Custo de atrair vai para as despesas da DRE.'] },
  'e-365': { ill:'Prazos viram saldos', steps:['Valor anual ÷ 365 dá quanto por dia?', 'Vezes os dias de espera dá o quanto fica preso.'] },
  'e-conv': { ill:'Prazos viram saldos', steps:['Qual dos dois demora mais para pagar?', 'Quanto maior o prazo, maior o saldo preso.'] },
  'e-capex': { ill:'Lucro não é caixa', steps:['O dinheiro do equipamento sai de uma vez.', 'Mas o equipamento dura anos: como o custo dele chega à DRE?'] },
  'e-ebitda': { ill:'DRE: o filme do período', steps:['Na cascata da DRE, o EBITDA aparece antes de quais linhas?', 'Antes de depreciação, juros e impostos: mostra só a operação.'] },
  'a-causa': { ill:'Lucro não é caixa', steps:['Liste o que tira caixa sem passar inteiro pelo lucro: NCG, equipamento, dívida.', 'Procure a alternativa que faz o contrário: traz o dinheiro mais cedo.'] },
  'a-dobrar': { ill:'Crescer consome caixa', steps:['Mais vendas significam mais dinheiro esperando para entrar.', 'E mais material comprado antes de receber. O que isso faz com o caixa?'] },
  'a-comparar': { ill:'Antecipar recebíveis', steps:['Converta a taxa em reais.', 'Compare com o que esse dinheiro vai gerar.'] },
  'a-semjuros': { ill:'De onde tirar o dinheiro', steps:['Qual alternativa faz o dinheiro entrar antes, sem ninguém cobrar por isso?'] },
  'a-conciliar': { ill:'Controles contra desvio', steps:['No cinema, como se descobre que alguém entrou sem pagar?', 'Comparando quem está na sala com os ingressos vendidos.'] },
  'a-segrega': { ill:'Controles contra desvio', steps:['Para esconder um desvio, o que uma pessoa sozinha precisaria alterar?', 'Se outra pessoa confere, o furo aparece.'] },
  'a-fonte': { ill:'De onde tirar o dinheiro', steps:['Ordene as fontes pelo custo.', 'Qual delas não cobra juros de ninguém?'] },
  'a-mkt': { ill:'Marketing: onde entra', steps:['Quando você paga o anúncio?', 'E quando recebe pelas cirurgias que ele trouxe?'] },
  'f-leigo': { ill:'NCG: o dinheiro preso' }, 'f-analogia': { ill:'NCG: o dinheiro preso' }, 'f-plano': { ill:'De onde tirar o dinheiro' }, 'f-quebra': { ill:'Crescer consome caixa' },
  'c-rec': { ill:'Prazos viram saldos' }, 'c-est': { ill:'Prazos viram saldos' }, 'c-forn': { ill:'PMR, PME e PMP' }, 'c-ncg': { ill:'NCG: o dinheiro preso' },
  'c-libera': { ill:'Prazos viram saldos' }, 'c-mix': { ill:'Prazos viram saldos' }, 'c-custo': { ill:'Antecipar recebíveis' }, 'c-ganho': { ill:'Antecipar recebíveis' },
  'c-ebitda': { ill:'DRE: o filme do período' }, 'c-lucro': { ill:'DRE: o filme do período' }, 'c-caixaop': { ill:'Fluxo de caixa: o extrato' }, 'c-caixatotal': { ill:'Lucro não é caixa' }
};
  /* ilustrações do módulo */
const ILL = {
  'Lucro não é caixa': () => IL.waterfall([{ l:'Lucro', v:14, k:'start' }, { l:'Depre-|ciação', v:5 }, { l:'NCG|subiu', v:-12 }, { l:'Equipa-|mento', v:-20 }, { l:'Caixa', k:'total' }], 'Cascata: lucro de 14, mais 5 de depreciação, menos 12 de NCG, menos 20 de equipamento: o caixa cai 13'),
  'DRE: o filme do período': () => IL.waterfall([{ l:'Receita', v:100, k:'start' }, { l:'CPV', v:-30 }, { l:'Desp.', v:-40 }, { l:'EBITDA', k:'total' }, { l:'Depr.', v:-5 }, { l:'Juros', v:-5 }, { l:'Impost.', v:-6 }, { l:'Lucro', k:'total' }], 'Cascata da DRE: receita 100 até lucro 14'),
  'CPV, despesa e EBITDA': () => IL.stack([{ l:'Receita: 100', segs:[{ v:30, c:'bad', l:'CPV (custo de cada procedimento)', in:'30' }, { v:40, c:'amber', l:'despesas (custo de existir)' }, { v:30, c:'water', l:'EBITDA (o que a operação rende)', in:'30' }] }], 'Receita dividida em CPV, despesas e EBITDA'),
  'Balanço: a foto do dia': () => IL.sheet({ tem:[{ l:'Caixa', v:20, c:'water' }, { l:'Equipamentos', v:60, c:'ink' }, { l:'A receber', v:20, c:'water' }], deve:[{ l:'Fornecedores', v:10, c:'bad' }, { l:'Empréstimo', v:40, c:'bad' }], sobra:'Sócios' }, 'Balanço: o que tem é igual ao que deve mais o que sobra para os sócios'),
  'NCG: o dinheiro preso': () => IL.tank({ cap:90, layers:[{ v:60, c:'water', l:'a receber: 60' }, { v:12, c:'amber', l:'estoque: 12' }], minus:{ v:12, l:'fornecedor: −12' }, net:'você banca: 60' }, 'Banheira: a receber e estoque enchem; o fornecedor financia uma parte; o resto é a NCG'),
  'Prazos viram saldos': () => IL.timeline({ max:30, ticks:[0, 15, 30], marks:[{ d:0, l:'atende|R$ 2 mil/dia' }, { d:30, l:'convênio|paga' }], spans:[{ a:0, b:30, l:'30 dias × R$ 2 mil = R$ 60 mil presos', c:'amber' }] }, 'Linha do tempo: 30 dias entre atender e receber deixam 60 mil presos'),
  'PMR, PME e PMP': () => IL.timeline({ max:50, ticks:[0, 20, 30, 50], marks:[{ d:0, l:'compra|a lente' }, { d:20, l:'cirurgia' }, { d:30, l:'paga o|fornecedor', c:'ok' }, { d:50, l:'convênio|paga' }], spans:[{ a:0, b:20, l:'PME: na gaveta', c:'amber', row:0 }, { a:20, b:50, l:'PMR: esperando', c:'water', row:0 }, { a:0, b:30, l:'PMP: o fornecedor financia', c:'ok', row:1 }] }, 'Linha do tempo com os três prazos'),
  'Fluxo de caixa: o extrato': () => IL.flow([{ l:'Lucro|o placar' }, { l:'Ajustes|+ deprec.|− NCG', c:'ambersoft' }, { l:'Caixa|o extrato', c:'oksoft' }], 'Do lucro ao caixa: ajustes de depreciação e NCG', { bh:64 }),
  'Crescer consome caixa': () => IL.bars([{ l:'A receber|hoje', v:60, c:'amber', top:'R$ 60 mil' }, { l:'A receber com|+20% de vendas', v:72, c:'bad', top:'R$ 72 mil' }], 'Com 20% mais vendas, o dinheiro a receber sobe de 60 para 72 mil', { title:'Mais vendas, mais dinheiro esperando' }),
  'Marketing: onde entra': () => IL.flow([{ l:'Anúncio|sai hoje', c:'badsoft' }, { l:'Mais|cirurgias' }, { l:'Mais|receita' }, { l:'Mais a|receber', c:'ambersoft' }], 'Dominós: anúncio, mais cirurgias, mais receita, mais a receber'),
  'Antecipar recebíveis': () => IL.timeline({ max:30, ticks:[0, 30], marks:[{ d:0, l:'recebe hoje|menos a taxa', c:'ok' }, { d:30, l:'receberia|aqui' }], spans:[{ a:0, b:30, l:'adiantar 30 dias custa a taxa', c:'ambersoft' }] }, 'Antecipar traz o dinheiro de 30 dias para hoje, pagando a taxa'),
  'De onde tirar o dinheiro': () => IL.bars([{ l:'Gerar caixa|na operação', v:1, c:'ok', top:'1º' }, { l:'Lucro retido|ou aporte', v:2, c:'water', top:'2º' }, { l:'Antecipação', v:3, c:'amber', top:'3º' }, { l:'Crédito', v:4, c:'bad', top:'4º' }], 'Fontes de dinheiro, da mais barata à mais cara', { title:'Custo de cada fonte (ilustrativo): use nesta ordem' }),
  'Controles contra desvio': () => IL.flow([{ l:'Agenda|20 atendidos' }, { l:'Recebido|20 pagos' }, { l:'Bate?|sem furo ✓', c:'oksoft' }], 'Cinema: os atendidos precisam bater com os pagamentos')
};

  /* cartões do Aprender */
const LEARN = [
  { tag:'fluxo', t:'Lucro não é caixa', frase:'Lucro é o placar do período. Caixa é o dinheiro que está na conta. Dá para ter lucro e ficar sem dinheiro.', ana:'É como um plantão que só é pago daqui a 60 dias: você trabalhou e “ganhou”, mas a conta continua vazia.', conta:'Lucro 14 + depreciação 5 − aumento da NCG 12 − equipamento 20 = caixa caiu 13.' },
  { tag:'dre', t:'DRE: o filme do período', frase:'Conta o que aconteceu no período, de cima para baixo, até chegar no lucro.', ana:'É o filme do mês: começa no faturamento e termina no que sobrou.', conta:'Receita 100 − CPV 30 − despesas 40 = EBITDA 30. Menos depreciação 5, juros 5 e impostos 6 = lucro 14.' },
  { tag:'dre', t:'CPV, despesa e EBITDA', frase:'CPV é o custo de executar cada procedimento. Despesa é o custo de existir. EBITDA é quanto a operação rende antes de juros, impostos e desgaste dos equipamentos.', ana:'CPV é a lente que vai no olho. Despesa é o aluguel, que você paga mesmo sem operar.', conta:'EBITDA = Receita − CPV − Despesas.' },
  { tag:'balanco', t:'Balanço: a foto do dia', frase:'Mostra o que a empresa tem e o que deve, num momento. O que sobra é dos sócios.', ana:'É a foto: congela tudo num dia.', conta:'Tem: caixa, equipamentos, valores a receber, estoque. Deve: fornecedores, empréstimos. Sobra: patrimônio dos sócios.' },
  { tag:'ncg', t:'NCG: o dinheiro preso', frase:'É o dinheiro que a operação prende enquanto o cliente não paga e o material está parado, descontado o que o fornecedor financia.', ana:'Uma banheira: a torneira é a venda, o ralo é o pagamento. O nível da água é o que você banca enquanto espera.', conta:'NCG = Contas a receber + Estoques − Fornecedores.' },
  { tag:'prazos', t:'Prazos viram saldos', frase:'Venda por dia × dias de espera = dinheiro preso.', ana:'Se entram 2 mil por dia e o convênio demora 30 dias, ficam 30 “diárias” penduradas.', conta:'730 ÷ 365 = 2 mil por dia. 2 × 30 = 60 mil. PMR usa a receita, PME usa o CPV, PMP usa as compras.' },
  { tag:'prazos', t:'PMR, PME e PMP', frase:'PMR: Prazo Médio de Recebimento. PME: Prazo Médio de Estocagem. PMP: Prazo Médio de Pagamento.', ana:'PMR é quanto o paciente ou o convênio demora. PME é quanto a lente fica na gaveta. PMP é quanto você demora para pagar.', conta:'PMR e PME aumentam a NCG. PMP diminui.' },
  { tag:'fluxo', t:'Fluxo de caixa: o extrato', frase:'Mostra o dinheiro que realmente entrou e saiu. Parte do lucro e corrige o que não foi dinheiro.', ana:'O fluxo de caixa é o rio passando. A NCG é o nível da banheira.', conta:'Lucro + depreciação − aumento da NCG = caixa operacional. Depois, menos equipamentos comprados (CapEx).' },
  { tag:'crescimento', t:'Crescer consome caixa', frase:'Mais vendas significam mais dinheiro esperando para entrar.', ana:'Cada paciente novo chega com uma mochila de dinheiro preso.', conta:'Receita sobe 20% com PMR de 30 dias: contas a receber vai de 60 para 72. São 12 mil a mais de NCG.' },
  { tag:'crescimento', t:'Marketing: onde entra', frase:'Marketing é despesa na DRE e sai do caixa na hora. Na NCG, ele entra só de forma indireta, pelas vendas que gera.', ana:'Dominós: marketing, mais procedimentos, mais receita, mais a receber.', conta:'Marketing 50 + NCG extra 12 = 62 de caixa antes de ver o retorno.' },
  { tag:'antecipacao', t:'Antecipar recebíveis', frase:'É pagar para trazer o dinheiro mais cedo. Só vale se o uso do dinheiro render mais que o custo.', ana:'Um táxi para não perder o voo: vale se o voo valer mais que a corrida.', conta:'20 mil × 2% = 400 reais. Margem 600 − 400 = ganho de 200: vale, mas apertado.' },
  { tag:'antecipacao', t:'De onde tirar o dinheiro', frase:'Da fonte mais barata à mais cara: gerar caixa na operação, lucro retido ou aporte dos sócios, antecipação, crédito.', ana:'Antes de comprar água, feche o vazamento da banheira.', conta:'Regra de bolso: dinheiro de curto prazo para necessidade de curto prazo.' },
  { tag:'controle', t:'Controles contra desvio', frase:'O dinheiro não passa pela mão de quem atende. Toda consulta tem cobrança. Quem cobra não é quem confere.', ana:'Cinema: ingresso numerado, bilheteria separada da porta, e a sala precisa bater com a bilheteria.', conta:'Atendimentos na agenda × valores recebidos: tem que fechar.' }
];
  const TAGS = { ncg: 'NCG', prazos: 'Prazos', dre: 'DRE', balanco: 'Balanço', fluxo: 'Fluxo de caixa', crescimento: 'Crescimento', antecipacao: 'Antecipação', controle: 'Controles' };
  return { BANK, GUIDE, ILL, LEARN, TAGS };
})(H);
