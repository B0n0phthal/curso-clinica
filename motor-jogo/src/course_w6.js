MODS.w6 = (function(H){
  const { rnd, pick, f, f2, brl, r2 } = H;
  const mil = v => 'R$ ' + f(v, 2) + ' mil';
  const D1 = 'Projeção: o extrato do futuro', D2 = 'Regime de caixa × competência', D3 = 'Entradas chegam com atraso', D4 = 'Saídas com data marcada',
        D5 = 'Parcelas e retiradas também saem do caixa', D6 = 'Reserva mínima de caixa', D7 = 'O ponto mais baixo decide', D8 = 'Três cenários',
        D9 = 'Quanto capital para abrir', D10 = 'Projeção rolante', D11 = 'Antecipar ou deixar faltar?', D12 = 'Sazonalidade';
  const BANK = [
    { id:'f-def', level:1, tags:['proj'], type:'mc', q:'O que é o fluxo de caixa projetado?',
      opts:['Saldo + entradas − saídas, semana a semana, à frente', 'O lucro do mês calculado pela DRE, com todos os custos', 'O total de atendimentos previstos para o próximo mês', 'A soma dos custos fixos e variáveis do ano'],
      why:'É o extrato do futuro: mostra o saldo de cada semana antes de ela chegar.' },
    { id:'f-regime', level:1, tags:['proj'], type:'mc', q:'No regime de caixa, um atendimento conta quando…',
      opts:['O dinheiro entra na conta', 'O paciente é atendido no consultório', 'A nota fiscal é emitida pela clínica', 'O atendimento é agendado na recepção'],
      why:'Caixa olha a data do dinheiro. A DRE (competência) olha a data do serviço.' },
    { id:'f-reserva-def', level:1, tags:['reserva'], type:'mc', q:'O que é a reserva mínima de caixa?',
      opts:['Um saldo que a projeção não deve furar', 'O lucro mínimo que a clínica precisa ter no mês', 'O valor que fica guardado para pagar impostos', 'O limite do cheque especial disponível no banco'],
      why:'É um limite que você define para imprevistos. Ficar abaixo dele é alarme para agir.' },
    { id:'f-horizonte', level:1, tags:['proj'], type:'mc', q:'Por que projetar semana a semana, e não só por mês?',
      opts:['Porque o buraco pode aparecer no meio do mês', 'Porque a DRE da clínica precisa ser feita por semana', 'Porque os impostos da clínica são cobrados toda semana', 'Porque o resultado mensal sempre fecha no negativo'],
      why:'O mês pode fechar positivo e, ainda assim, faltar dinheiro na semana em que vencem aluguel e folha.' },
    { id:'f-atraso', level:2, tags:['prazo'], type:'mc', q:'Por que uma clínica com lucro pode ter caixa negativo numa semana?',
      opts:['As entradas chegam depois e as saídas têm data fixa', 'O lucro só é calculado no fim do ano fiscal da clínica', 'Os impostos são maiores que a receita da semana', 'A DRE e o caixa sempre mostram o mesmo número'],
      why:'O convênio paga semanas depois; aluguel e folha não esperam. O buraco nasce desse descasamento.' },
    { id:'f-ponto-baixo', level:2, tags:['reserva'], type:'mc', q:'Qual número da projeção decide se vai faltar dinheiro?',
      opts:['O menor saldo do período', 'O saldo do fim do mês', 'A média dos saldos semanais', 'A soma das entradas previstas'],
      why:'O que importa é o ponto mais fundo do caminho, não onde ele termina.' },
    { id:'f-parcela', level:2, tags:['saidas'], type:'mc', q:'A parcela de um financiamento entra na projeção de caixa?',
      opts:['Sim, como saída na data do vencimento', 'Não, porque não é despesa operacional', 'Só no mês em que o equipamento chega', 'Só se o banco exigir no contrato'],
      why:'Se o dinheiro sai da conta, entra na projeção, na data em que sai.' },
    { id:'f-cenario', level:2, tags:['cenarios'], type:'mc', q:'Por que decidir olhando o cenário pessimista?',
      opts:['Ele mostra se você aguenta o que pode dar errado', 'Ele é sempre o cenário que acaba acontecendo na prática', 'Ele dá o maior lucro entre os três cenários', 'Ele dispensa a reserva mínima de caixa'],
      why:'O base mostra o esperado; o pessimista mostra se o plano sobrevive a um mês ruim.' },
    { id:'f-rolante', level:2, tags:['proj'], type:'mc', q:'O que é a projeção rolante?',
      opts:['Trocar a semana passada pelo real e somar uma nova', 'Refazer a projeção inteira uma vez por ano, em janeiro', 'Projetar só o mês seguinte, sempre do zero', 'Usar a mesma projeção até ela acabar'],
      why:'Assim a projeção sempre olha 13 semanas à frente e aprende com o que errou.' },
    { id:'f-retirada', level:2, tags:['saidas'], type:'mc', q:'A retirada dos sócios afeta…',
      opts:['O caixa, na data em que sai', 'Só a DRE, como despesa operacional', 'Nada, porque é dinheiro dos sócios', 'Só o balanço, no fim do ano'],
      why:'Saiu da conta da clínica, mudou o caixa. Ela precisa estar na projeção.' },
    { id:'f-buraco', level:4, tags:['reserva'], type:'mc', q:'A projeção mostra saldo de −R$ 8 mil na semana 6, que volta ao positivo na semana 8. O que fazer agora?',
      opts:['Agir já: antecipar, mudar datas ou usar a reserva', 'Esperar a semana 6 para ver se o buraco se confirma', 'Ignorar: o saldo volta ao positivo duas semanas depois', 'Cortar o marketing, mesmo que traga pacientes'],
      why:'Com o buraco previsto, agir antes custa menos: dá tempo de renegociar datas ou escolher a forma mais barata de cobrir.' },
    { id:'f-abrir', level:4, tags:['abertura'], type:'mc', q:'Na abertura, a projeção cai até −R$ 35 mil. A reserva desejada é de R$ 14 mil. Qual capital inicial é necessário?',
      opts:['Cerca de R$ 49 mil', 'Cerca de R$ 35 mil', 'Cerca de R$ 21 mil', 'Cerca de R$ 14 mil'],
      why:'É preciso cobrir o buraco de R$ 35 mil e ainda ficar com a reserva de R$ 14 mil.' },
    { id:'f-antecipa', level:4, tags:['prazo'], type:'mc', q:'Buraco de uma semana. Antecipar R$ 10 mil custa R$ 200; o cheque especial custaria cerca de R$ 800. O que faz mais sentido?',
      opts:['Antecipar: custa menos que a alternativa real', 'Cheque especial, porque é mais simples de contratar', 'Nada: o buraco é só de uma semana', 'Atrasar o aluguel, que não tem custo'],
      why:'Compare o custo em reais das alternativas reais. Atrasar contas também custa: multa, juros e relação com o fornecedor.' },
    { id:'f-sazonal', level:4, tags:['cenarios'], type:'mc', q:'Janeiro costuma ter 30% menos atendimentos na sua clínica. Como projetar?',
      opts:['Com a receita 30% menor em janeiro', 'Com a média do ano, igual em todos os meses', 'Com a receita de dezembro repetida', 'Sem janeiro: é só um mês fraco'],
      why:'Projetar a média esconde exatamente o mês em que o caixa pode apertar.' },
    { id:'f-reserva-uso', level:4, tags:['reserva'], type:'mc', q:'O saldo projetado fica abaixo da reserva por duas semanas, mas não fica negativo. Isso significa…',
      opts:['Alerta: é hora de agir, mesmo sem saldo negativo', 'Nada a fazer, porque o saldo continua positivo', 'Que a reserva foi definida grande demais para a clínica', 'Que a projeção está errada'],
      why:'A reserva é o alarme, não o fundo do poço. Furou o alarme, age.' },

    { id:'c-saldo', level:3, tags:['proj'], type:'num', gen(){
      let S0, E, Sa, a; do { S0 = rnd(5, 40); E = rnd(5, 30); Sa = rnd(5, 30); a = S0 + E - Sa; } while (a < 1);
      return { q:'Qual é o saldo no fim da semana?', data:[['Saldo inicial', mil(S0)], ['Entradas', mil(E)], ['Saídas', mil(Sa)]], ans:a, unit:'mil', tol:0.1,
        hint:'Saldo inicial + entradas − saídas.', steps:[f(S0) + ' + ' + f(E) + ' − ' + f(Sa) + ' = ' + f(a) + ' mil'],
        g:[{ p:'Saldo inicial + entradas', a:S0 + E }, { p:'Menos as saídas', a:a }],
        why:'É a linha básica da projeção. Repetida semana a semana, mostra o caminho do caixa.' };
    }},
    { id:'c-entrada', level:3, tags:['prazo'], type:'num', gen(){
      const R = pick([8, 10, 12, 15, 20]), p1 = pick([40, 50, 60]), p2 = pick([20, 30]), p3 = 100 - p1 - p2, a = R * p1 / 100;
      return { q:'Quanto da receita desta semana entra na própria semana?', data:[['Receita da semana', mil(R)], ['PIX e dinheiro', p1 + '% (entra na hora)'], ['Cartão', p2 + '% (cerca de 4 semanas)'], ['Convênio', p3 + '% (cerca de 8 semanas)']], ans:a, unit:'mil', tol:0.05,
        hint:'Só a parte à vista entra já.', steps:[f(R) + ' × ' + p1 + '% = ' + f(a, 2) + ' mil'],
        g:[{ p:'Receita × % à vista', a:a }],
        why:'O resto da receita desta semana só vira caixa daqui a semanas. A projeção usa a data do dinheiro.' };
    }},
    { id:'c-acum', level:3, tags:['reserva'], type:'num', signed:true, gen(){
      const S0 = rnd(5, 20), w = [1, 2, 3, 4].map(() => [rnd(5, 15), rnd(5, 20)]);
      let s = S0; const sal = w.map(x => { s = s + x[0] - x[1]; return s; }), a = Math.min(...sal);
      return { q:'Qual é o menor saldo das 4 semanas? (pode ser negativo)', data:[['Saldo inicial', mil(S0)]].concat(w.map((x, i) => ['Semana ' + (i + 1), 'entra ' + f(x[0]) + ', sai ' + f(x[1]) + ' (mil)'])), ans:a, unit:'mil', tol:0.1,
        hint:'Calcule o saldo de cada semana, uma depois da outra, e pegue o menor.',
        steps:sal.map((v, i) => 'Fim da semana ' + (i + 1) + ': ' + f(v) + ' mil').concat(['Menor saldo: ' + f(a) + ' mil']),
        g:sal.map((v, i) => ({ p:'Saldo ao fim da semana ' + (i + 1), a:v })).concat([{ p:'O menor desses saldos', a:a }]),
        why:'O ponto mais baixo decide se falta dinheiro, não o saldo final.' };
    }},
    { id:'c-reserva', level:3, tags:['reserva'], type:'num', gen(){
      const F = pick([10, 12, 14, 16, 20]) * 1000, k = pick([1, 2, 3]), a = F * k;
      return { q:'Qual é a reserva mínima pela regra escolhida?', data:[['Custo fixo do mês', brl(F)], ['Regra escolhida', k + (k === 1 ? ' mês' : ' meses') + ' de custo fixo']], ans:a, unit:'reais', tol:1,
        hint:'Custo fixo × meses.', steps:[f2(F) + ' × ' + k + ' = ' + brl(a)],
        g:[{ p:'Custo fixo × meses', a:a }],
        why:'Não há número oficial para a reserva: a regra de meses de custo fixo é uma referência. Ajuste ao seu risco.' };
    }},
    { id:'c-capital', level:3, tags:['abertura'], type:'num', gen(){
      const T = rnd(10, 60), R = pick([10, 14, 20]), a = T + R;
      return { q:'Qual capital inicial evita furar a reserva?', data:[['Menor saldo da projeção de abertura', '−R$ ' + f(T) + ' mil'], ['Reserva desejada', mil(R)]], ans:a, unit:'mil', tol:0.1,
        hint:'Tamanho do buraco + reserva.', steps:['Buraco: ' + f(T) + ' mil', f(T) + ' + ' + f(R) + ' = ' + f(a) + ' mil'],
        g:[{ p:'Tamanho do buraco (sem o sinal)', a:T }, { p:'Mais a reserva', a:a }],
        why:'O capital precisa cobrir o ponto mais fundo e ainda deixar a reserva intacta.' };
    }},
    { id:'c-deficit', level:3, tags:['reserva'], type:'num', gen(){
      const r = pick([10, 14, 15, 20]), s = rnd(1, r - 1), a = r - s;
      return { q:'Quanto falta para o saldo voltar à reserva?', data:[['Saldo projetado na semana', mil(s)], ['Reserva mínima', mil(r)]], ans:a, unit:'mil', tol:0.1,
        hint:'Reserva − saldo.', steps:[f(r) + ' − ' + f(s) + ' = ' + f(a) + ' mil'],
        g:[{ p:'Reserva − saldo projetado', a:a }],
        why:'Esse é o tamanho da ação: antecipação, mudança de datas ou corte de saída.' };
    }},
    { id:'c-cenario', level:3, tags:['cenarios'], type:'num', signed:true, gen(){
      const S0 = rnd(10, 30), Rb = pick([40, 50, 60]), q = pick([10, 20, 30]), X = pick([40, 45, 50]), Rp = Rb * (1 - q / 100), a = S0 + Rp - X;
      return { q:'Qual é o saldo do mês no cenário pessimista? (pode ser negativo)', data:[['Saldo inicial', mil(S0)], ['Receita do mês (base)', mil(Rb)], ['Queda no pessimista', q + '%'], ['Saídas do mês', mil(X)]], ans:a, unit:'mil', tol:0.1,
        hint:'Receita com a queda, mais o saldo inicial, menos as saídas.',
        steps:['Receita no pessimista: ' + f(Rb) + ' × ' + f(1 - q / 100, 2) + ' = ' + f(Rp) + ' mil', f(S0) + ' + ' + f(Rp) + ' − ' + f(X) + ' = ' + f(a) + ' mil'],
        g:[{ p:'Receita no pessimista', a:Rp }, { p:'Saldo inicial + essa receita', a:S0 + Rp }, { p:'Menos as saídas', a:a }],
        why:'Se o pessimista fura a reserva, decida agora como cobrir.' };
    }},
    { id:'c-antecip', level:3, tags:['prazo'], type:'num', gen(){
      const V = pick([5, 10, 15, 20]), t = pick([1.5, 2, 2.5, 3]), a = V * 1000 * t / 100;
      return { q:'Quanto custa antecipar por um mês, em reais?', data:[['Valor', 'R$ ' + f(V) + ' mil'], ['Taxa', f(t) + '% ao mês']], ans:a, unit:'reais', tol:1,
        hint:'Valor em reais × taxa.', steps:[f(V * 1000, 0) + ' × ' + f(t) + '% = ' + brl(a)],
        g:[{ p:'Valor em reais (está em mil)', a:V * 1000, u:'reais', tol:0 }, { p:'Vezes a taxa', a:a }],
        why:'Compare com o custo real da alternativa: cheque especial, multa por atraso ou deixar de comprar.' };
    }},
    { id:'c-competencia', level:3, tags:['proj'], type:'num', gen(){
      const R = pick([20, 30, 40, 50]), pc = pick([20, 30, 40, 50]), conv = R * pc / 100, a = R - conv;
      return { q:'Quanto da receita de março entra no caixa de março?', data:[['Atendimentos de março', mil(R)], ['Convênio', pc + '% (paga em 60 dias)'], ['O restante', 'à vista']], ans:a, unit:'mil', tol:0.05,
        hint:'Tire a parte do convênio, que só entra em maio.', steps:['Convênio: ' + f(R) + ' × ' + pc + '% = ' + f(conv) + ' mil (entra em maio)', 'Em março: ' + f(R) + ' − ' + f(conv) + ' = ' + f(a) + ' mil'],
        g:[{ p:'Parte do convênio (entra em maio)', a:conv }, { p:'Receita − convênio', a:a }],
        why:'Na DRE de março entra tudo; no caixa de março, só o que foi pago.' };
    }},

    { id:'f-f-13', level:5, tags:['proj'], type:'free', q:'Liste as linhas da projeção de 13 semanas da sua clínica: quais entradas e quais saídas, e em que semana cada uma cai.',
      model:'Entradas: PIX e dinheiro (na semana), cartão (após o prazo da adquirente), convênios (após o prazo de cada um). Saídas: aluguel e folha (data fixa), insumos, impostos, parcelas de financiamento, retirada dos sócios.',
      crit:['Separa as entradas por forma de pagamento', 'Põe cada saída na semana em que vence', 'Inclui parcelas e retiradas'] },
    { id:'f-f-analogia', level:5, tags:['proj'], type:'free', q:'Explique ao sócio, com uma analogia sua, por que lucro não garante caixa na semana.',
      model:'Exemplo: é o salário que cai no dia 5, enquanto as contas vencem no dia 1. Você ganhou o mês, mas no dia 1 a conta está vazia.',
      crit:['Diferencia ganhar de receber', 'Fala de datas: quando entra e quando sai', 'A analogia é sua, fora de clínica'] },
    { id:'f-f-plano', level:5, tags:['reserva'], type:'free', q:'A projeção mostra um buraco na semana 6. Escreva 3 ações, em ordem, com o custo de cada uma.',
      model:'1) Mudar datas de pagamento ou de compras (custo baixo); 2) antecipar parte do cartão (custo da taxa); 3) usar a reserva e repô-la nas semanas seguintes.',
      crit:['Ordena da mais barata para a mais cara', 'Diz o custo de cada ação', 'Age antes da semana 6'] }
  ];
  BANK.forEach(q => { if (q.type === 'mc') q.a = 0; });
  const GUIDE = {
    'f-def':{ ill:D1, steps:['Pense num extrato do banco, só que do futuro.', 'Começa no saldo, soma o que entra e tira o que sai.'] },
    'f-regime':{ ill:D2, steps:['Caixa é dinheiro na conta.', 'Quando o dinheiro entra?'] },
    'f-reserva-def':{ ill:D6, steps:['É um limite que você mesmo define.', 'Para imprevistos: a projeção não deve passar abaixo dele.'] },
    'f-horizonte':{ ill:D7, steps:['O mês pode fechar positivo e ainda faltar dinheiro no meio.', 'Onde aparece o buraco?'] },
    'f-atraso':{ ill:D3, steps:['O lucro conta o atendimento quando ele acontece.', 'O caixa espera o dinheiro chegar; os boletos não esperam.'] },
    'f-ponto-baixo':{ ill:D7, steps:['O fim do mês pode estar bem.', 'O que importa é o ponto mais fundo do caminho.'] },
    'f-parcela':{ ill:D5, steps:['A parcela sai da conta?', 'Então entra na projeção, na data em que vence.'] },
    'f-cenario':{ ill:D8, steps:['Decidir pelo pessimista é se preparar para o que pode dar errado.', 'Qual cenário testa se você aguenta?'] },
    'f-rolante':{ ill:D10, steps:['Toda semana, uma semana vira passado.', 'O que fazer com ela e com o fim da projeção?'] },
    'f-retirada':{ ill:D5, steps:['A retirada sai da conta da clínica?', 'Então ela muda o caixa na data em que sai.'] },
    'f-buraco':{ ill:D7, steps:['O buraco já está previsto.', 'Agir antes custa menos do que agir no dia.'] },
    'f-abrir':{ ill:D9, steps:['Para não furar, é preciso cobrir o buraco de 35.', 'E ainda ficar com a reserva de 14.'] },
    'f-antecipa':{ ill:D11, steps:['Compare o custo em reais das saídas possíveis.', 'Atrasar o aluguel tem custo: multa, juros e a relação com o proprietário.'] },
    'f-sazonal':{ ill:D12, steps:['Se janeiro é diferente, projetar a média esconde o buraco.'] },
    'f-reserva-uso':{ ill:D6, steps:['A reserva é um alarme, não o fundo do poço.', 'Furou o alarme: hora de agir.'] },
    'c-saldo':{ ill:D1 }, 'c-entrada':{ ill:D3 }, 'c-acum':{ ill:D7 }, 'c-reserva':{ ill:D6 }, 'c-capital':{ ill:D9 }, 'c-deficit':{ ill:D6 }, 'c-cenario':{ ill:D8 }, 'c-antecip':{ ill:D11 }, 'c-competencia':{ ill:D2 },
    'f-f-13':{ ill:D4 }, 'f-f-analogia':{ ill:D2 }, 'f-f-plano':{ ill:D11 }
  };
  const ILL = {};
  ILL[D1] = () => IL.waterfall([{ l:'Saldo|inicial', v:20, k:'start' }, { l:'Entradas', v:15 }, { l:'Saídas', v:-18 }, { l:'Saldo|final', k:'total' }], 'Saldo inicial 20, mais 15 de entradas, menos 18 de saídas: saldo final 17 mil');
  ILL[D2] = () => IL.timeline({ max:60, ticks:[0, 30, 60], marks:[{ d:0, l:'março:|atende (DRE)' }, { d:60, l:'maio:|recebe (caixa)', c:'ok' }], spans:[{ a:0, b:60, l:'o dinheiro ainda não entrou', c:'ambersoft' }] }, 'O atendimento de março entra na DRE de março e no caixa de maio');
  ILL[D3] = () => IL.timeline({ max:8, unit:' sem', ticks:[0, 4, 8], marks:[{ d:0, l:'atende' }], spans:[{ a:0, b:0.35, l:'PIX e dinheiro: na hora', c:'ok', row:0 }, { a:0, b:4, l:'cartão: cerca de 4 semanas', c:'amber', row:1 }, { a:0, b:8, l:'convênio: cerca de 8 semanas', c:'bad', row:2 }] }, 'Cada forma de pagamento entra numa semana diferente');
  ILL[D4] = () => IL.bars([{ l:'Sem. 1', v:12, c:'bad', top:'R$ 12 mil' }, { l:'Sem. 2', v:3, c:'water', top:'R$ 3 mil' }, { l:'Sem. 3', v:3.5, c:'water', top:'R$ 3,5 mil' }, { l:'Sem. 4', v:4, c:'water', top:'R$ 4 mil' }], 'As saídas se concentram na primeira semana do mês', { title:'Saídas por semana do mês (exemplo)' });
  ILL[D5] = () => IL.waterfall([{ l:'Lucro|do mês', v:20, k:'start' }, { l:'Parcela', v:-3 }, { l:'Retirada|sócios', v:-15 }, { l:'Sobra|de caixa', k:'total' }], 'Do lucro de 20 mil sobram 2 mil de caixa depois da parcela e da retirada');
  ILL[D6] = () => IL.lines({ xmax:12, ymax:24, series:[{ pts:[[0, 10], [12, 10]], c:'bad', dash:true, l:'reserva: R$ 10 mil', lpos:'start', ly:16 }, { pts:[[0, 20], [1, 17], [2, 14], [3, 9], [4, 16], [5, 13], [6, 10], [7, 6], [8, 13], [9, 11], [10, 9], [11, 7], [12, 15]], c:'water', l:'saldo' }], marks:[{ x:7, y:6, l:'semana 7: R$ 6 mil', a:'start', dx:8, dy:14 }], xl:'semanas' }, 'O saldo fura a reserva de 10 mil na semana 7, sem ficar negativo');
  ILL[D7] = () => IL.bars([{ l:'Sem. 1', v:20, c:'ok', top:'20' }, { l:'Sem. 2', v:9, c:'amber', top:'9' }, { l:'Sem. 3', v:16, c:'ok', top:'16' }, { l:'Sem. 4', v:6, c:'bad', top:'6' }, { l:'Sem. 5', v:13, c:'ok', top:'13' }], 'O mês termina bem, mas a semana 4 fura a reserva', { hline:{ v:10, l:'' }, title:'Saldos semanais em R$ mil; tracejado: reserva de 10' });
  ILL[D8] = () => IL.lines({ xmax:12, ymax:38, series:[{ pts:[[0, 10], [12, 10]], c:'muted', dash:true, l:'reserva', lpos:'start', ly:16 }, { pts:[[0, 20], [4, 21], [8, 28], [12, 35]], c:'ok', l:'otimista' }, { pts:[[0, 20], [4, 18], [8, 22], [12, 26]], c:'water', l:'base', ly:16 }, { pts:[[0, 20], [4, 12], [8, 6], [12, 2]], c:'bad', l:'pessimista' }], xl:'semanas' }, 'Três cenários: o pessimista cai abaixo da reserva');
  ILL[D9] = () => IL.lines({ xmax:12, ymin:-48, ymax:8, series:[{ pts:[[0, 0], [2, -12], [4, -22], [6, -30], [8, -35], [10, -25], [12, -10]], c:'bad', l:'saldo sem aporte' }], marks:[{ x:8, y:-35, l:'semana 8: −R$ 35 mil', a:'end', dx:-10, dy:18 }], xl:'semanas' }, 'Na abertura, o saldo cai até menos 35 mil na semana 8');
  ILL[D10] = () => IL.flow([{ l:'A semana|passou' }, { l:'Lança|o real' }, { l:'Soma a|semana 14', c:'oksoft' }], 'Projeção rolante: troque o previsto pelo real e acrescente uma semana');
  ILL[D11] = () => IL.bars([{ l:'Antecipar|a 2%', v:200, c:'water', top:'R$ 200' }, { l:'Cheque especial|a 8% (exemplo)', v:800, c:'bad', top:'R$ 800' }], 'Cobrir 10 mil por um mês: antecipar custa 200, o cheque especial 800', { title:'Cobrir R$ 10 mil por um mês' });
  ILL[D12] = () => IL.months([{ l:'Receita prevista (exemplo, % da média)', vals:[70, 90, 100, 100, 100, 95, 90, 100, 100, 100, 100, 85], c:'water' }], 'Janeiro com 30% menos receita e dezembro com 15% menos');
  const LEARN = [
    { tag:'proj', t:D1, frase:'Saldo inicial + entradas − saídas = saldo final, semana a semana, para as próximas 13 semanas.', ana:'É o GPS do caixa: mostra o buraco da estrada antes de você chegar nele.', conta:'Saldo de R$ 20 mil + entradas de R$ 15 mil − saídas de R$ 18 mil = R$ 17 mil no fim da semana.' },
    { tag:'proj', t:D2, frase:'A DRE registra quando o serviço acontece (competência). O fluxo de caixa registra quando o dinheiro entra ou sai.', ana:'Você trabalhou em março, mas o salário só cai em maio.', conta:'Atendimento de convênio em março, pago em 60 dias: está na DRE de março e no caixa de maio.' },
    { tag:'prazo', t:D3, frase:'Cada forma de pagamento entra numa data: PIX na hora, cartão e convênio semanas depois. A projeção usa a data em que o dinheiro chega.', ana:'É o salário depositado no dia 5, e não no dia em que você trabalhou.', conta:'Exemplo: R$ 10 mil numa semana, com 50% em PIX (entra já), 20% no cartão (cerca de 4 semanas) e 30% de convênio (cerca de 8 semanas). Os prazos reais dependem dos seus contratos.' },
    { tag:'saidas', t:D4, frase:'Aluguel, salários, impostos e parcelas têm dia certo. Coloque cada um na semana em que sai.', ana:'Quando todas as contas vencem no começo do mês, é ali que o caixa aperta.', conta:'Aluguel e folha somam R$ 9,5 mil no dia 5; com as demais saídas, a semana 1 chega a cerca de R$ 12 mil, e as outras ficam entre R$ 3 e 4 mil.' },
    { tag:'saidas', t:D5, frase:'Parcela de financiamento e retirada dos sócios não aparecem como despesa operacional, mas saem do caixa.', ana:'O carro financiado não aparece na conta do supermercado, mas sai do salário.', conta:'Lucro de R$ 20 mil, parcela de R$ 3 mil e retirada de R$ 15 mil: sobram R$ 2 mil de caixa (supondo que o lucro virou dinheiro).' },
    { tag:'reserva', t:D6, frase:'Defina um saldo que a projeção não deve furar, para imprevistos e meses fracos. Não existe número certo: uma referência usada é de 1 a 3 meses de custo fixo, ajustada ao seu risco.', ana:'É o estepe do carro: você não planeja usar, mas não sai sem ele.', conta:'Na figura, a reserva é de R$ 10 mil e a semana 7 cai para R$ 6 mil: furou a reserva, mesmo sem ficar negativa.' },
    { tag:'reserva', t:D7, frase:'O número que importa não é o saldo do fim do mês, é o menor saldo do caminho.', ana:'Para atravessar um rio, o que importa é o ponto mais fundo, e não a profundidade média.', conta:'Saldos semanais de 20, 9, 16, 6 e 13 (R$ mil): o mês termina bem, mas na semana com 6 você furaria uma reserva de 10.' },
    { tag:'cenarios', t:D8, frase:'Projete o cenário base, um pessimista (receita menor, atrasos) e um otimista. Decida olhando o pessimista.', ana:'Planejar a viagem pensando no trânsito ruim, e não no melhor horário.', conta:'Se, no pessimista, o saldo cai abaixo da reserva, decida agora como cobrir: reserva, crédito ou corte de saídas.' },
    { tag:'abertura', t:D9, frase:'Na abertura, a receita demora a entrar e os custos começam no primeiro dia. O capital necessário é o tamanho do buraco mais fundo, mais a reserva.', ana:'Encher a piscina antes de abrir o clube: a água precisa estar lá antes de os sócios chegarem.', conta:'Se a projeção cai até −R$ 35 mil na semana 8 e a reserva é de R$ 14 mil, o capital inicial necessário é de cerca de R$ 49 mil.' },
    { tag:'proj', t:D10, frase:'Toda semana, troque a semana que passou pelo real e acrescente uma nova no fim. A projeção sempre olha 13 semanas à frente.', ana:'É a previsão do tempo, atualizada todo dia.', conta:'A semana 1 vira real e a semana 14 entra no fim. Diferenças grandes entre previsto e real mostram onde a projeção erra.' },
    { tag:'prazo', t:D11, frase:'Se o buraco é curto e a antecipação custa pouco, ela pode sair mais barata do que deixar faltar. Compare o custo em reais com a alternativa real.', ana:'Pegar um táxi só no trecho em que o ônibus não passa.', conta:'Antecipar R$ 10 mil a 2% custa R$ 200 no mês. No cheque especial, a 8% ao mês (exemplo), o mesmo valor custaria R$ 800. Confira as taxas reais do seu banco.' },
    { tag:'cenarios', t:D12, frase:'Alguns meses podem ter menos atendimentos, como férias e fim de ano. Use o seu histórico, quando houver, para não projetar todos os meses iguais.', ana:'A sorveteria não projeta julho igual a janeiro.', conta:'Se janeiro costuma ter 30% menos atendimentos na sua clínica, projete janeiro com 30% menos receita, e não com a média do ano.' }
  ];
  const TAGS = { proj:'Projeção', prazo:'Prazos e entradas', saidas:'Saídas e datas', reserva:'Reserva de caixa', cenarios:'Cenários', abertura:'Abertura da clínica' };
  return { BANK, GUIDE, ILL, LEARN, TAGS };
})(H);
