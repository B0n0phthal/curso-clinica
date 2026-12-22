MODS.w4 = (function(H){
  const { rnd, pick, f, f2, brl, r2 } = H;
  const C1 = 'O piso: o menor preço que não dá prejuízo', C2 = 'Por que dividir, e não somar', C3 = 'Markup e margem não são a mesma coisa', C4 = 'Preço-alvo com lucro desejado',
        C5 = 'O teto: o que o paciente aceita pagar', C6 = 'Valor percebido', C7 = 'Convênio: tabela fixa, a conta é outra', C8 = 'Margem por hora de agenda',
        C9 = 'Convênio abaixo do piso: quando aceitar', C10 = 'Desconto sai da margem', C11 = 'Reajuste: corrija o piso quando o custo sobe', C12 = 'Divulgação de preços tem regras próprias';
  const BANK = [
    { id:'p-piso-def', level:1, tags:['piso'], type:'mc', q:'O que é o preço mínimo (piso)?',
      opts:['O preço que cobre variável, fixo rateado e impostos', 'O menor preço cobrado pelos concorrentes da sua região', 'O preço que o convênio paga por um atendimento', 'O valor do custo variável de um único atendimento'],
      why:'Abaixo do piso, cada atendimento piora o resultado do mês.' },
    { id:'p-markup-def', level:1, tags:['markup'], type:'mc', q:'O que é markup?',
      opts:['O número que multiplica o custo para chegar ao preço', 'A fatia do preço que sobra depois de todos os custos', 'O desconto máximo que pode ser dado sem prejuízo', 'A diferença entre o preço e o valor do convênio'],
      why:'Markup é multiplicador sobre o custo. A fatia que sobra do preço é a margem.' },
    { id:'p-teto-def', level:1, tags:['mercado'], type:'mc', q:'O que define o teto do preço?',
      opts:['O quanto os pacientes aceitam pagar pelo que recebem', 'O custo fixo mensal dividido pelo número de atendimentos', 'A tabela de valores que os convênios usam', 'O custo variável somado aos impostos sobre a receita'],
      why:'O custo define o mínimo. O máximo vem de quem paga: mercado e valor percebido.' },
    { id:'p-imp-onde', level:1, tags:['impostos'], type:'mc', q:'Impostos sobre a receita e taxa de cartão são calculados sobre…',
      opts:['O preço cobrado do paciente', 'O custo variável do atendimento', 'O lucro que sobra no fim do mês', 'O custo fixo dividido pelos atendimentos'],
      why:'Eles são uma fatia do preço. Por isso a conta do preço divide, em vez de somar.' },
    { id:'p-alvo-def', level:1, tags:['markup'], type:'mc', q:'O que é o preço-alvo?',
      opts:['O preço que cobre os custos e deixa o lucro desejado', 'O preço mais alto que o mercado da região aceita pagar', 'O preço que o convênio paga pelo mesmo atendimento', 'O menor preço possível sem dar prejuízo no mês'],
      why:'É o piso com uma fatia a mais: o lucro que você quer que sobre.' },
    { id:'p-dividir', level:2, tags:['impostos'], type:'mc', q:'Por que dividir o custo por (1 − 12%) em vez de somar 12%?',
      opts:['Porque os 12% incidem sobre o preço, que é maior que o custo', 'Porque dividir sempre dá um preço menor e mais competitivo', 'Porque somar 12% é proibido pela legislação tributária', 'Porque o custo já inclui os impostos e não precisa de ajuste'],
      why:'Somando 12% ao custo de R$ 76, o preço fica em R$ 85,12, e 12% dele não deixa os R$ 76 inteiros. Dividindo, dá R$ 86,36, que fecha a conta.' },
    { id:'p-margem-markup', level:2, tags:['markup'], type:'mc', q:'Markup de 2 corresponde a qual margem sobre o preço?',
      opts:['50%', '100%', '200%', '25%'],
      why:'Custo 50 e preço 100: dobrou o custo, mas sobra metade do preço. Margem = 1 − 1 ÷ markup.' },
    { id:'p-hora', level:2, tags:['convenio'], type:'mc', q:'Por que comparar serviços pela margem por hora de agenda?',
      opts:['Porque a agenda é o recurso escasso: tempo também custa', 'Porque o convênio exige esse cálculo para liberar o pagamento', 'Porque a margem por atendimento costuma ser igual em todos', 'Porque os impostos são cobrados por hora trabalhada na clínica'],
      why:'Um serviço com margem menor e mais rápido pode render mais por hora do que um de margem maior e lento.' },
    { id:'p-valor', level:2, tags:['mercado'], type:'mc', q:'O que sustenta um preço acima da média do mercado?',
      opts:['Valor percebido: espera curta, explicação clara, confiança', 'Um custo fixo maior que o das outras clínicas da região', 'A tabela do convênio, que serve de referência para o preço', 'Um markup mais alto, calculado sobre o custo variável'],
      why:'O paciente não vê o seu custo. Ele vê a experiência e o resultado.' },
    { id:'p-reajuste', level:2, tags:['piso'], type:'mc', q:'Os custos subiram e o preço ficou parado. O que acontece?',
      opts:['A margem encolhe, mesmo com a agenda igual', 'Nada, porque o preço já tinha folga de sobra', 'O piso cai, porque o custo fixo é diluído', 'O lucro sobe, porque o volume compensa o custo'],
      why:'Custo maior com o mesmo preço é uma fatia menor sobrando. Revise o piso quando o custo muda.' },
    { id:'p-conv-var', level:2, tags:['convenio'], type:'mc', q:'Um convênio paga menos que o custo variável do atendimento. Cada atendimento…',
      opts:['Piora o resultado: dá prejuízo antes mesmo do fixo', 'Ajuda a pagar o custo fixo, mesmo com margem pequena', 'Não muda nada, porque o fixo já está pago', 'Melhora o caixa, porque traz volume para a agenda'],
      why:'Se o valor não cobre nem o que o atendimento custa por si, cada um a mais aumenta o prejuízo.' },
    { id:'p-conv-fixo', level:2, tags:['convenio'], type:'mc', q:'Por que um convênio que cobre o variável pode valer a pena, mesmo abaixo do piso?',
      opts:['Porque a margem positiva ajuda a pagar o fixo de horários ociosos', 'Porque o convênio sempre paga mais do que o particular nesta região', 'Porque abaixo do piso os impostos deixam de ser cobrados', 'Porque o custo fixo diminui quando o convênio é aceito'],
      why:'Num horário que ficaria vazio, qualquer margem positiva é ganho. O risco é tomar a vaga de quem paga mais.' },
    { id:'p-ociosa', level:4, tags:['convenio'], type:'mc', q:'Horário que ficaria vazio. O convênio deixa R$ 30 de margem: cobre o variável, mas não o piso. Só financeiramente, o que faz sentido?',
      opts:['Aceitar, se não tirar a vaga de quem paga mais', 'Recusar: tudo abaixo do piso deve ser recusado sempre', 'Aceitar e baixar o preço particular para o mesmo valor', 'Recusar, porque convênio nunca contribui para o fixo'],
      why:'O horário vazio não gera nada. R$ 30 de margem ajudam o fixo, desde que não ocupem a vaga de um particular.' },
    { id:'p-desconto', level:4, tags:['desconto'], type:'mc', q:'Exame: preço R$ 150, variável R$ 60, 12% de impostos e cartão. Um desconto de 10% reduz a margem em cerca de…',
      opts:['18%', '10%', '5%', '12%'],
      why:'Antes: 150 × 0,88 − 60 = 72. Depois: 135 × 0,88 − 60 = 58,80. Queda de cerca de 18%, porque o variável alto não cai com o desconto.' },
    { id:'p-mercado-baixo', level:4, tags:['mercado'], type:'mc', q:'O seu piso é R$ 90 e a região paga cerca de R$ 80. Qual é o problema?',
      opts:['Custo ou volume: o preço não fecha a conta', 'O preço: basta subir para R$ 90 que tudo resolve', 'O imposto: está calculado de forma errada', 'Nenhum: atender abaixo do piso nunca traz prejuízo'],
      why:'Subir acima do que o mercado paga esvazia a agenda. O piso vem do custo e do volume: é ali que se mexe.' },
    { id:'p-anuncio', level:4, tags:['mercado'], type:'mc', q:'Antes de anunciar um desconto na consulta, o que conferir?',
      opts:['As regras do CFM sobre publicidade médica', 'Só se o desconto cabe no preço de mercado', 'Apenas o impacto no faturamento do mês', 'Nada: anúncio de preço é livre para todos'],
      why:'A publicidade médica tem regras próprias do conselho profissional. Confira a resolução vigente ou pergunte ao CRM antes de anunciar.' },
    { id:'p-alvo-teto', level:4, tags:['mercado'], type:'mc', q:'Seu preço-alvo é R$ 120 e o mercado paga até R$ 100. O que fazer?',
      opts:['Rever custos, volume ou a margem desejada', 'Cobrar R$ 120 mesmo assim, porque o custo é quem manda', 'Cobrar R$ 100 e cortar os impostos', 'Desistir do serviço imediatamente'],
      why:'O teto não se move por decisão sua. O que você controla é o custo, o volume e quanto quer que sobre.' },

    { id:'c-piso', level:3, tags:['piso'], type:'num', gen(){
      const v = pick([10, 15, 20, 25, 30]), F = pick([10, 12, 14, 16, 20]) * 1000, N = pick([200, 250, 320, 400]), t = pick([8, 10, 12, 15]);
      const fx = F / N, c = v + fx, d = 1 - t / 100, a = c / d;
      return { q:'Qual é o preço mínimo (piso) do atendimento?', data:[['Custo variável por atendimento', brl(v)], ['Custo fixo do mês', brl(F)], ['Atendimentos por mês', String(N)], ['Cartão e impostos', t + '% do preço']], ans:a, unit:'reais', tol:Math.max(0.5, a * 0.005),
        hint:'Custo por atendimento (variável + fixo ÷ atendimentos) ÷ (1 − %).',
        steps:['Fixo por atendimento: ' + f2(F) + ' ÷ ' + N + ' = ' + brl(fx), 'Custo por atendimento: ' + f2(v) + ' + ' + f2(fx) + ' = ' + brl(c), 'Divisor: 1 − ' + t + '% = ' + f(d, 2), 'Piso: ' + f2(c) + ' ÷ ' + f(d, 2) + ' = ' + brl(a)],
        g:[{ p:'Fixo por atendimento: fixo ÷ atendimentos', a:fx }, { p:'Custo por atendimento: variável + fixo por atendimento', a:c }, { p:'Piso: custo ÷ (1 − %)', a:a }],
        why:'Abaixo desse preço, cada atendimento piora o resultado do mês.' };
    }},
    { id:'c-alvo', level:3, tags:['markup'], type:'num', gen(){
      const C = rnd(12, 24) * 5, t = pick([8, 10, 12]), m = pick([10, 15, 20, 25]), d = 1 - t / 100 - m / 100, a = C / d;
      return { q:'Qual é o preço-alvo?', data:[['Custo por atendimento', brl(C)], ['Cartão e impostos', t + '% do preço'], ['Lucro desejado', m + '% do preço']], ans:a, unit:'reais', tol:Math.max(0.5, a * 0.005),
        hint:'Custo ÷ (1 − impostos − lucro), com os percentuais em decimal.',
        steps:['Divisor: 1 − ' + f(t / 100, 2) + ' − ' + f(m / 100, 2) + ' = ' + f(d, 2), f2(C) + ' ÷ ' + f(d, 2) + ' = ' + brl(a)],
        g:[{ p:'Divisor: 1 − impostos − lucro (em decimal)', a:d, u:'', tol:0.001 }, { p:'Custo ÷ divisor', a:a }],
        why:'Reserve as fatias do preço antes: imposto, lucro e o resto para pagar o custo.' };
    }},
    { id:'c-mk2', level:3, tags:['markup'], type:'num', gen(){
      const mk = pick([1.25, 1.5, 2, 2.5, 4]), a = (1 - 1 / mk) * 100;
      return { q:'Que margem sobre o preço corresponde a esse markup?', data:[['Markup', f(mk, 2) + ' ×']], ans:a, unit:'%', tol:0.2,
        hint:'Margem = 1 − 1 ÷ markup.', steps:['1 ÷ ' + f(mk, 2) + ' = ' + f(1 / mk, 4), '(1 − ' + f(1 / mk, 4) + ') × 100 = ' + f(a, 2) + '%'],
        g:[{ p:'1 ÷ markup', a:1 / mk, u:'', tol:0.001 }, { p:'(1 − esse valor) × 100', a:a, u:'%' }],
        why:'Markup e margem medem coisas diferentes: um multiplica o custo, a outra é a fatia do preço.' };
    }},
    { id:'c-mk', level:3, tags:['markup'], type:'num', gen(){
      const C = pick([40, 50, 60, 80, 100]), k = pick([1.5, 2, 2.5, 3, 4]), P = C * k, a = P / C;
      return { q:'Qual é o markup?', data:[['Custo por atendimento', brl(C)], ['Preço', brl(P)]], ans:a, unit:'×', tol:0.01,
        hint:'Preço ÷ custo.', steps:[f2(P) + ' ÷ ' + f2(C) + ' = ' + f(a, 2)],
        g:[{ p:'Preço ÷ custo', a:a, u:'×', tol:0.01 }],
        why:'Markup de ' + f(a, 2) + ' significa uma margem de ' + f((1 - 1 / a) * 100, 1) + '% sobre o preço.' };
    }},
    { id:'c-conv-mc', level:3, tags:['convenio'], type:'num', gen(){
      const V = pick([60, 70, 80, 100, 120, 150]), t = pick([8, 10, 12, 15]), v = pick([10, 15, 20, 25, 30]), liq = V * (1 - t / 100), a = liq - v;
      return { q:'Quanto cada atendimento do convênio deixa de margem?', data:[['Convênio paga', brl(V)], ['Cartão e impostos', t + '% do valor'], ['Custo variável', brl(v)]], ans:a, unit:'reais', tol:Math.max(0.5, a * 0.005),
        hint:'Valor × (1 − %) − variável.', steps:['Líquido: ' + f2(V) + ' × ' + f(1 - t / 100, 2) + ' = ' + brl(liq), 'Menos o variável: ' + f2(liq) + ' − ' + f2(v) + ' = ' + brl(a)],
        g:[{ p:'Líquido do convênio: valor × (1 − %)', a:liq }, { p:'Menos o custo variável', a:a }],
        why:'Margem positiva ajuda o fixo. Compare com o piso para saber se ela paga a parte inteira do fixo.' };
    }},
    { id:'c-hora', level:3, tags:['convenio'], type:'num', gen(){
      const M = pick([40, 60, 68, 80, 120, 180, 244]), T = pick([15, 20, 30, 40, 60]), a = M * 60 / T;
      return { q:'Quanto esse serviço rende de margem por hora de agenda?', data:[['Margem por atendimento', brl(M)], ['Duração', T + ' min']], ans:a, unit:'reais/hora', tol:Math.max(0.5, a * 0.005),
        hint:'Margem × atendimentos que cabem em uma hora.', steps:['Em 1 hora ' + (60 / T === 1 ? 'cabe' : 'cabem') + ' 60 ÷ ' + T + ' = ' + f(60 / T, 2) + (60 / T === 1 ? ' atendimento' : ' atendimentos'), f2(M) + ' × ' + f(60 / T, 2) + ' = ' + brl(a)],
        g:[{ p:'Quantos atendimentos cabem em 1 hora?', a:60 / T, u:'', tol:0.01 }, { p:'Margem × atendimentos por hora', a:a }],
        why:'Quando a agenda é o limite, a margem por hora decide qual serviço priorizar.' };
    }},
    { id:'c-desc', level:3, tags:['desconto'], type:'num', gen(){
      const P = pick([120, 150, 200, 250, 300]), v = pick([20, 40, 60]), t = pick([10, 12]), d = pick([10, 15, 20]);
      const m0 = P * (1 - t / 100) - v, m1 = P * (1 - d / 100) * (1 - t / 100) - v, a = (1 - m1 / m0) * 100;
      return { q:'Quanto a margem cai, em %, com o desconto?', data:[['Preço', brl(P)], ['Custo variável', brl(v)], ['Cartão e impostos', t + '%'], ['Desconto', d + '%']], ans:a, unit:'%', tol:0.2,
        hint:'Calcule a margem antes e depois do desconto e compare.',
        steps:['Antes: ' + f2(P) + ' × ' + f(1 - t / 100, 2) + ' − ' + f2(v) + ' = ' + brl(m0), 'Depois: ' + f2(P * (1 - d / 100)) + ' × ' + f(1 - t / 100, 2) + ' − ' + f2(v) + ' = ' + brl(m1), 'Queda: (1 − ' + f2(m1) + ' ÷ ' + f2(m0) + ') × 100 = ' + f(a, 1) + '%'],
        g:[{ p:'Margem antes: preço × (1 − %) − variável', a:m0, u:'reais' }, { p:'Margem depois do desconto', a:m1, u:'reais' }, { p:'Queda: (1 − depois ÷ antes) × 100', a:a, u:'%' }],
        why:'O desconto sai da margem. Quanto maior o variável, maior a queda em % da margem.' };
    }},
    { id:'c-sobra', level:3, tags:['piso'], type:'num', gen(){
      const P = pick([150, 200, 250, 300]), t = pick([10, 12]), v = pick([20, 30, 40]), F = pick([12, 14, 16]) * 1000, N = pick([200, 250, 300, 400]);
      const liq = P * (1 - t / 100), a = liq - v - F / N;
      return { q:'Quanto sobra de lucro por atendimento nesse preço?', data:[['Preço', brl(P)], ['Cartão e impostos', t + '%'], ['Custo variável', brl(v)], ['Custo fixo do mês', brl(F)], ['Atendimentos por mês', String(N)]], ans:a, unit:'reais', tol:Math.max(0.5, Math.abs(a) * 0.005),
        hint:'Preço líquido − variável − fixo por atendimento.',
        steps:['Líquido: ' + f2(P) + ' × ' + f(1 - t / 100, 2) + ' = ' + brl(liq), 'Menos o variável: ' + brl(liq - v), 'Menos o fixo por atendimento (' + f2(F) + ' ÷ ' + N + ' = ' + f2(F / N) + '): ' + brl(a)],
        g:[{ p:'Líquido do preço: preço × (1 − %)', a:liq }, { p:'Menos o variável', a:liq - v }, { p:'Menos o fixo por atendimento', a:a }],
        why:'Esse é o lucro antes de impostos sobre o lucro e de retiradas.' };
    }},
    { id:'c-imp', level:3, tags:['impostos'], type:'num', gen(){
      const P = pick([100, 150, 200, 250, 300, 400]), t = pick([6, 8, 10, 12, 15]), a = P * t / 100;
      return { q:'Quanto do preço vai para cartão e impostos?', data:[['Preço', brl(P)], ['Cartão e impostos', t + '% do preço']], ans:a, unit:'reais', tol:0.5,
        hint:'Preço × %.', steps:[f2(P) + ' × ' + t + '% = ' + brl(a)],
        g:[{ p:'Preço × %', a:a }],
        why:'Essa fatia sai do preço, não do custo. Por isso a fórmula divide pelo (1 − %).' };
    }},

    { id:'p-f-piso', level:5, tags:['piso'], type:'free', q:'Com números estimados da sua clínica, calcule o piso da consulta e explique cada parte.',
      model:'Piso = (variável + fixo do mês ÷ atendimentos) ÷ (1 − % de cartão e impostos). Exemplo: (R$ 20 + R$ 14.000 ÷ 250) ÷ 0,88 = R$ 86,36.',
      crit:['Inclui o variável e o fixo rateado', 'Divide pelo (1 − %), em vez de somar', 'Diz de onde veio cada número'] },
    { id:'p-f-conv', level:5, tags:['convenio'], type:'free', q:'Explique ao sócio, com uma analogia sua, quando vale aceitar um convênio que paga pouco.',
      model:'Exemplo: é vender o assento vazio do avião mais barato. Vale se pagar o lanche (o variável) e se o assento ficaria vazio, sem tirar o lugar de quem paga a passagem cheia.',
      crit:['Compara o valor com o variável', 'Fala do horário que ficaria vazio', 'Fala do risco de tomar a vaga de quem paga mais'] },
    { id:'p-f-preco', level:5, tags:['mercado'], type:'free', q:'Proponha o preço de um serviço particular: piso, alvo e teto. Qual escolheria e por quê?',
      model:'Piso pela conta de custos, alvo com o lucro desejado e teto pelo levantamento da região. O preço fica entre o alvo e o teto, ajustado pelo valor percebido.',
      crit:['Tem piso, alvo e teto', 'Justifica a escolha com mercado ou valor percebido', 'Lembra de rever quando o custo mudar'] }
  ];
  BANK.forEach(q => { if (q.type === 'mc') q.a = 0; });
  const GUIDE = {
    'p-piso-def':{ ill:C1, steps:['O piso precisa pagar tudo o que cada atendimento custa.', 'Isso inclui o variável, a parte do fixo e os impostos sobre o preço.'] },
    'p-markup-def':{ ill:C3, steps:['Markup é um multiplicador.', 'O que você multiplica para chegar ao preço?'] },
    'p-teto-def':{ ill:C5, steps:['O custo diz o mínimo.', 'Quem diz o máximo é quem paga.'] },
    'p-imp-onde':{ ill:C2, steps:['A taxa do cartão é descontada de qual valor, na maquininha?', 'Do valor que o paciente pagou.'] },
    'p-alvo-def':{ ill:C4, steps:['O alvo é o piso mais uma fatia.', 'Que fatia você quer que sobre?'] },
    'p-dividir':{ ill:C2, steps:['Os 12% são 12% de qual valor?', 'Do preço, que é maior que o custo. Somar 12% do custo fica curto.'] },
    'p-margem-markup':{ ill:C3, steps:['Markup 2: custo 50, preço 100.', 'Que fatia dos 100 sobra?'] },
    'p-hora':{ ill:C8, steps:['O que limita quantos atendimentos você faz por dia?', 'A agenda. Então compare quanto cada hora rende.'] },
    'p-valor':{ ill:C6, steps:['O paciente enxerga o seu custo?', 'Ele enxerga espera, explicação e confiança.'] },
    'p-reajuste':{ ill:C11, steps:['O custo subiu e o preço ficou igual.', 'O que acontece com a fatia que sobra?'] },
    'p-conv-var':{ ill:C9, steps:['Compare o que o convênio paga com o variável.', 'Se paga menos, cada atendimento custa mais do que traz.'] },
    'p-conv-fixo':{ ill:C9, steps:['Abaixo do piso, mas acima do variável: sobra alguma margem?', 'Sobra. Num horário que ficaria vazio, ela ajuda o fixo.'] },
    'p-ociosa':{ ill:C9, steps:['O horário ficaria vazio?', 'Então a margem de R$ 30 é ganho, se não tirar a vaga de um particular.'] },
    'p-desconto':{ ill:C10, steps:['Margem antes: 150 × 0,88 − 60.', 'Margem depois: 135 × 0,88 − 60. Compare as duas.'] },
    'p-mercado-baixo':{ ill:C5, steps:['Se o mercado paga menos que o seu piso, subir o preço resolve?', 'O piso vem do custo e do volume: é ali que se mexe.'] },
    'p-anuncio':{ ill:C12, steps:['Publicidade na medicina tem regras do conselho profissional.', 'Confira a resolução vigente antes de anunciar.'] },
    'p-alvo-teto':{ ill:C5, steps:['O alvo está acima do que o mercado aceita.', 'O que você controla: custo, volume ou a margem desejada.'] },
    'c-piso':{ ill:C1 }, 'c-alvo':{ ill:C4 }, 'c-mk2':{ ill:C3 }, 'c-mk':{ ill:C3 }, 'c-conv-mc':{ ill:C7 }, 'c-hora':{ ill:C8 }, 'c-desc':{ ill:C10 }, 'c-sobra':{ ill:C4 }, 'c-imp':{ ill:C2 },
    'p-f-piso':{ ill:C1 }, 'p-f-conv':{ ill:C9 }, 'p-f-preco':{ ill:C5 }
  };
  const ILL = {};
  ILL[C1] = () => IL.stack([{ l:'Piso: R$ 86,36', segs:[{ v:20, c:'bad', l:'variável: R$ 20' }, { v:56, c:'amber', l:'fixo por atendimento: R$ 56' }, { v:10.36, c:'ink', l:'cartão e impostos: R$ 10,36' }] }], 'O piso soma variável, fixo rateado e impostos', { note:'Fixo de R$ 14.000 ÷ 250 atendimentos = R$ 56' });
  ILL[C2] = () => IL.bars([{ l:'Somando|12%', v:85.12, c:'bad', top:'R$ 85,12' }, { l:'Dividindo|por 0,88', v:86.36, c:'ok', top:'R$ 86,36' }], 'Somar 12% ao custo deixa o preço curto; dividir fecha a conta', { title:'Custo de R$ 76 e 12% de cartão e impostos' });
  ILL[C3] = () => IL.stack([{ l:'Custo 50 → preço 100 (markup 2)', segs:[{ v:50, c:'bad', l:'custo' }, { v:50, c:'ok', l:'margem', in:'margem 50%' }] }, { l:'Custo 80 → preço 100 (markup 1,25)', segs:[{ v:80, c:'bad', l:'custo' }, { v:20, c:'ok', l:'margem', in:'20%' }] }], 'Markup multiplica o custo; margem é a fatia do preço', { max:100 });
  ILL[C4] = () => IL.stack([{ l:'Preço-alvo: R$ 111,76', segs:[{ v:76, c:'bad', l:'custo: R$ 76', in:'76' }, { v:13.41, c:'ink', l:'cartão e impostos (12%)' }, { v:22.35, c:'ok', l:'lucro (20%): R$ 22,35', in:'22,35' }] }], 'O preço-alvo reserva as fatias de imposto e lucro');
  ILL[C5] = () => IL.bars([{ l:'Piso', v:86, c:'amber', top:'R$ 86' }, { l:'Alvo', v:112, c:'water', top:'R$ 112' }, { l:'Mercado|(exemplo)', v:300, c:'ok', top:'R$ 300' }], 'Entre o piso e o teto do mercado, você escolhe', { title:'Entre o piso e o teto, você escolhe' });
  ILL[C6] = () => IL.flow([{ l:'Espera|curta' }, { l:'Explicação|clara' }, { l:'Confiança|e retorno', c:'oksoft' }], 'O que o paciente percebe e sustenta o preço');
  ILL[C7] = () => IL.waterfall([{ l:'Convênio|paga', v:100, k:'start' }, { l:'Cartão e|impostos', v:-12 }, { l:'Variável', v:-20 }, { l:'Margem', k:'total' }], 'De R$ 100 do convênio sobram R$ 68 de margem');
  ILL[C8] = () => IL.bars([{ l:'Convênio|20 min', v:204, c:'water', top:'R$ 204/h' }, { l:'Particular|40 min', v:366, c:'ok', top:'R$ 366/h' }], 'Margem por hora de agenda: convênio e particular', { title:'Margem por hora de agenda' });
  ILL[C9] = () => IL.bars([{ l:'Variável +|impostos', v:28.4, c:'bad', top:'R$ 28,40' }, { l:'Convênio', v:70, c:'water', top:'R$ 70' }, { l:'Piso', v:86.36, c:'amber', top:'R$ 86,36' }], 'O convênio de R$ 70 cobre o variável, mas fica abaixo do piso', { title:'Convênio que paga R$ 70' });
  ILL[C10] = () => IL.stack([{ l:'Exame a R$ 150', segs:[{ v:60, c:'bad', l:'variável' }, { v:18, c:'ink', l:'cartão e impostos' }, { v:72, c:'ok', l:'margem', in:'72' }] }, { l:'Com 10% de desconto: R$ 135', segs:[{ v:60, c:'bad', l:'variável' }, { v:16.2, c:'ink', l:'cartão e impostos' }, { v:58.8, c:'ok', l:'margem', in:'58,80' }] }], 'Dez por cento no preço viram 18% na margem', { max:150, note:'−10% no preço, −18% na margem' });
  ILL[C11] = () => IL.bars([{ l:'Piso|antes', v:86.36, c:'amber', top:'R$ 86,36' }, { l:'Piso|depois', v:96.59, c:'bad', top:'R$ 96,59' }], 'O piso sobe quando o custo sobe', { title:'Variável 20→25 e fixo por atendimento 56→60' });
  ILL[C12] = () => IL.flow([{ l:'Ideia de|promoção' }, { l:'Conferir|as regras', c:'ambersoft' }, { l:'Anunciar', c:'oksoft' }], 'Antes de anunciar preço ou desconto, conferir as regras');
  const LEARN = [
    { tag:'piso', t:C1, frase:'É o preço que paga o custo variável, a parte do custo fixo de cada atendimento e os impostos sobre a receita. Abaixo dele, cada atendimento piora o resultado.', ana:'É o preço de custo de uma loja: vender abaixo dele é pagar para trabalhar.', conta:'Variável R$ 20 + fixo por atendimento R$ 56 (R$ 14.000 ÷ 250) = R$ 76. Com 12% de cartão e impostos: 76 ÷ 0,88 = R$ 86,36.' },
    { tag:'impostos', t:C2, frase:'Impostos sobre a receita e taxa de cartão são calculados sobre o preço. Se você soma 12% ao custo, o preço fica curto.', ana:'É uma gorjeta embutida: ela é um pedaço do total, não do custo.', conta:'76 × 1,12 = 85,12 (fica faltando). 76 ÷ 0,88 = 86,36: os 12% de 86,36 são 10,36, e sobram exatamente os 76.' },
    { tag:'markup', t:C3, frase:'Markup é quanto você multiplica o custo. Margem é a fatia do preço que sobra. Markup de 2 é margem de 50%, e não de 100%.', ana:'Comprar por 50 e vender por 100: você dobrou o custo (markup 2), mas metade do que entra fica (margem 50%).', conta:'Margem = 1 − 1 ÷ markup. Markup 1,25 → margem 20%. Markup 2 → margem 50%.' },
    { tag:'markup', t:C4, frase:'Para sobrar uma margem de lucro sobre o preço, divida o custo por (1 − impostos − margem).', ana:'Reserve as fatias do bolo antes de cortar: imposto, lucro e o resto para pagar o custo.', conta:'Custo 76, impostos 12% e lucro 20%: 76 ÷ (1 − 0,12 − 0,20) = 76 ÷ 0,68 = R$ 111,76.' },
    { tag:'mercado', t:C5, frase:'O custo diz o mínimo; o mercado e o valor percebido dizem o máximo. Preço acima do teto esvazia a agenda.', ana:'Um restaurante pode calcular o prato a R$ 200, mas o bairro paga R$ 80.', conta:'Exemplo: piso de R$ 86 e alvo de R$ 112. Se o seu levantamento mostra a região cobrando perto de R$ 300, há espaço para escolher; se mostra R$ 80, o problema é custo ou volume, não preço.' },
    { tag:'mercado', t:C6, frase:'O paciente não vê o seu custo: vê espera, explicação, exames no mesmo dia e confiança. Isso sustenta preço.', ana:'Dois cafés iguais custam diferente conforme o lugar e o atendimento.', conta:'Não há fórmula: mude uma coisa por vez e meça agenda e conversão antes e depois.' },
    { tag:'convenio', t:C7, frase:'No convênio, você não escolhe o preço. A pergunta é quanto cada atendimento deixa de margem e quanto tempo de agenda ocupa.', ana:'Um frete de valor fixo: você decide se vale a viagem, não o valor.', conta:'Convênio paga R$ 100; cartão e impostos de 12% levam R$ 12 e o variável, R$ 20: sobram R$ 68 de margem por atendimento.' },
    { tag:'convenio', t:C8, frase:'Compare serviços pela margem por hora, não por atendimento: um atendimento rápido de margem menor pode render mais por hora.', ana:'O taxista compara quanto rende por hora, e não por corrida.', conta:'Convênio: R$ 68 em 20 min = R$ 204 por hora. Particular de R$ 300: 300 − 12% − 20 = R$ 244 em 40 min = R$ 366 por hora.' },
    { tag:'convenio', t:C9, frase:'Se o convênio cobre o variável, cada atendimento ajuda a pagar o fixo. Se fica abaixo do piso, só faz sentido em horários que ficariam vazios.', ana:'Vender o assento vazio do avião mais barato: vale, desde que pague o lanche e não tome o lugar de quem paga mais.', conta:'Convênio de R$ 70: tira 12% (R$ 8,40) e R$ 20 de variável, e sobram R$ 41,60 para o fixo. Mas R$ 70 está abaixo do piso de R$ 86,36: não paga a parte inteira do fixo.' },
    { tag:'desconto', t:C10, frase:'O desconto sai inteiro da margem. Quando o custo variável é alto, 10% no preço viram bem mais que 10% na margem.', ana:'Tirar um pedaço da fatia, e não do bolo inteiro.', conta:'Exame de R$ 150 com R$ 60 de variável e 12% de impostos: margem de R$ 72. Com 10% de desconto (R$ 135), a margem cai para R$ 58,80: 18% a menos.' },
    { tag:'piso', t:C11, frase:'Se os custos sobem e o preço fica parado, a margem encolhe sem ninguém perceber. Revise o piso sempre que o custo mudar, e pelo menos uma vez por ano.', ana:'É a tabela de preços de um restaurante que não acompanha o preço dos ingredientes.', conta:'Variável sobe de R$ 20 para R$ 25 e o fixo por atendimento de R$ 56 para R$ 60: o piso vai de R$ 86,36 para R$ 96,59.' },
    { tag:'mercado', t:C12, frase:'Anúncio de preços, descontos e promoções na medicina segue regras do conselho profissional. Confira antes de divulgar.', ana:'Antes de pintar a fachada, veja a regra do condomínio.', conta:'Não tenho certeza dos detalhes atuais dessas regras: consulte a resolução vigente do CFM sobre publicidade médica ou o seu CRM.' }
  ];
  const TAGS = { piso:'Preço mínimo', impostos:'Impostos no preço', markup:'Markup e margem', mercado:'Mercado e valor', convenio:'Convênio', desconto:'Desconto' };
  return { BANK, GUIDE, ILL, LEARN, TAGS };
})(H);
