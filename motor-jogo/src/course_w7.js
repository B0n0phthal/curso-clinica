MODS.w7 = (function(H){
  const { rnd, pick, f, f2, brl } = H;
  const pc = v => f(v, 1) + '%';
  const D1 = 'A árvore da receita', D2 = 'Ticket médio', D3 = 'Taxa de ocupação', D4 = 'Faltas custam caro',
        D5 = 'Conversão cirúrgica', D6 = 'Receita por hora de agenda', D7 = 'Retornos sem cobrança', D8 = 'Tendência, não foto',
        D9 = 'Meta e semáforo', D10 = 'Poucos indicadores, como sinais vitais', D11 = 'Onde está o dinheiro escondido', D12 = 'Indicador que engana';
  const BANK = [
    { id:'t-ticket-def', level:1, tags:['receita'], type:'mc', q:'O que é o ticket médio?',
      opts:['Receita do período ÷ número de atendimentos', 'O preço da consulta particular na tabela', 'O valor que o convênio paga por consulta', 'A receita do mês ÷ número de dias úteis'],
      why:'É quanto entra, em média, por atendimento. Mistura particular, convênio e exames.' },
    { id:'t-ocup-def', level:1, tags:['agenda'], type:'mc', q:'Como se calcula a taxa de ocupação da agenda?',
      opts:['Horários usados ÷ horários disponíveis', 'Pacientes atendidos ÷ pacientes agendados', 'Horas trabalhadas ÷ horas do mês inteiro', 'Consultas novas ÷ total de consultas'],
      why:'Mede quanto da capacidade virou atendimento. Horário vazio é custo fixo sem receita.' },
    { id:'t-falta-def', level:1, tags:['agenda'], type:'mc', q:'Como se calcula a taxa de faltas (no-show)?',
      opts:['Faltas ÷ pacientes agendados', 'Faltas ÷ horários disponíveis na agenda', 'Cancelamentos ÷ pacientes atendidos', 'Faltas ÷ dias de atendimento do mês'],
      why:'A base são os agendados: de cada 100 marcados, quantos não vieram.' },
    { id:'t-conv-def', level:1, tags:['funil'], type:'mc', q:'O que é a taxa de conversão cirúrgica?',
      opts:['Cirurgias feitas ÷ cirurgias indicadas', 'Cirurgias ÷ total de consultas do mês', 'Pacientes novos ÷ pacientes de retorno', 'Indicações ÷ total de exames realizados'],
      why:'De cada 100 pacientes com indicação, quantos operaram com você.' },
    { id:'t-arvore', level:2, tags:['receita'], type:'mc', q:'A receita do mês caiu. Qual decomposição ajuda mais a achar a causa?',
      opts:['Atendimentos × ticket médio', 'Custos fixos + custos variáveis', 'Saldo inicial + entradas − saídas', 'Lucro ÷ receita do mês'],
      why:'Caiu o número de atendimentos ou o valor médio de cada um? Cada resposta leva a uma ação diferente.' },
    { id:'t-tendencia', level:2, tags:['painel'], type:'mc', q:'A ocupação caiu de 82% para 74% em um mês. O que fazer primeiro?',
      opts:['Olhar a tendência de 3 meses antes de reagir', 'Reduzir a equipe da recepção no mesmo mês', 'Baixar o preço da consulta particular', 'Ignorar: um mês isolado nunca significa nada'],
      why:'Como a pressão arterial: uma medida isolada não fecha diagnóstico, mas também não se ignora. Confirme a tendência.' },
    { id:'t-faltas-custo', level:2, tags:['agenda'], type:'mc', q:'Por que as faltas custam caro?',
      opts:['O horário vazio tem custo fixo e não gera receita', 'O paciente que falta paga uma multa à clínica', 'A falta aumenta o custo variável do mês', 'O convênio desconta as faltas do repasse'],
      why:'Aluguel, salários e equipamento custam o mesmo com o horário cheio ou vazio.' },
    { id:'t-poucos', level:2, tags:['painel'], type:'mc', q:'Quantos indicadores acompanhar no painel do mês?',
      opts:['Poucos, de 5 a 7, ligados a decisões', 'Todos os que o sistema consegue gerar', 'Só um: o faturamento do mês', 'Mais de 20, para não perder nada'],
      why:'Como sinais vitais: poucos números bem escolhidos dizem muito. Indicador que não muda decisão é ruído.' },
    { id:'t-semaforo', level:2, tags:['painel'], type:'mc', q:'Para que serve uma meta com semáforo (verde, amarelo, vermelho)?',
      opts:['Mostrar na hora o que precisa de ação', 'Punir a equipe quando um número cai', 'Substituir a análise da tendência', 'Deixar o relatório mensal mais bonito'],
      why:'É a luz do painel do carro: só acende quando você precisa olhar.' },
    { id:'t-retorno', level:2, tags:['agenda'], type:'mc', q:'Retornos sem cobrança dentro do prazo combinado…',
      opts:['Ocupam a agenda e baixam o ticket por atendimento', 'Aumentam a receita do mês, porque enchem a agenda', 'Não afetam nenhum indicador, porque são gratuitos', 'Reduzem a ocupação, porque não geram receita'],
      why:'O horário fica ocupado, mas não entra receita. Por isso vale medir o ticket por atendimento e por pagante.' },
    { id:'t-engano', level:4, tags:['painel'], type:'mc', q:'A ocupação subiu de 75% para 90%, mas a receita ficou igual. O que provavelmente aconteceu?',
      opts:['Os horários a mais foram retornos sem cobrança', 'O ticket médio subiu na mesma proporção', 'A taxa de faltas aumentou bastante', 'O preço da consulta particular subiu'],
      why:'Ocupação sozinha engana. Olhe junto com o ticket e a receita: um indicador confere o outro.' },
    { id:'t-alavanca', level:4, tags:['receita'], type:'mc', q:'Ocupação de 70% e preço já acima da média da região. Onde focar primeiro?',
      opts:['Encher a agenda: faltas, encaixes e captação', 'Subir de novo o preço da consulta particular', 'Cortar horários de atendimento da semana', 'Abrir um segundo consultório na cidade'],
      why:'A agenda vazia é a maior folga. Com o preço já alto, subir mais tende a esvaziar a agenda.' },
    { id:'t-conv-baixa', level:4, tags:['funil'], type:'mc', q:'A conversão de catarata caiu de 60% para 40%, com o mesmo número de indicações. Primeiro passo?',
      opts:['Entender por que os pacientes não estão operando', 'Indicar cirurgia para mais pacientes no mês', 'Baixar o preço da cirurgia na hora', 'Trocar a lente intraocular padrão'],
      why:'Antes de agir, descubra a causa: preço, medo, demora no agendamento, explicação ou concorrência.' },
    { id:'t-falta-acao', level:4, tags:['agenda'], type:'mc', q:'As faltas estão em 15%. Qual ação costuma ter o melhor custo-benefício?',
      opts:['Confirmar a consulta na véspera, por mensagem', 'Cobrar multa de todo paciente que faltar', 'Contratar mais uma pessoa para a recepção', 'Aumentar o preço para compensar as faltas'],
      why:'Confirmar custa pouco e libera o horário para encaixe quando o paciente desiste. Meça antes e depois na sua clínica.' },
    { id:'t-hora', level:4, tags:['receita'], type:'mc', q:'Uma consulta rende R$ 300 em 20 min; um exame rende R$ 200 em 10 min. Por hora de agenda…',
      opts:['O exame rende mais: R$ 1.200 contra R$ 900', 'A consulta rende mais, porque o preço é maior', 'Os dois rendem o mesmo valor por hora', 'Não dá para comparar serviços diferentes'],
      why:'Consulta: 3 por hora × 300 = 900. Exame: 6 por hora × 200 = 1.200. Compare também a margem (semana 4), não só a receita.' },

    { id:'c-ticket', level:3, tags:['receita'], type:'num', gen(){
      const n = pick([280, 320, 360, 400, 450]), t = pick([180, 200, 220, 250, 280]), R = n * t;
      return { q:'Qual é o ticket médio do mês?', data:[['Receita do mês', brl(R)], ['Atendimentos', f(n, 0)]], ans:t, unit:'reais', tol:1,
        hint:'Receita ÷ atendimentos.', steps:[f2(R) + ' ÷ ' + n + ' = ' + brl(t)],
        g:[{ p:'Receita ÷ atendimentos', a:t }],
        why:'É o valor médio por atendimento. Se cair, veja se mudou o mix (mais convênio, mais retorno) ou o preço.' };
    }},
    { id:'c-ocup', level:3, tags:['agenda'], type:'num', gen(){
      const H_ = pick([300, 360, 400, 480]), p = pick([65, 70, 75, 80, 85, 90]), u = H_ * p / 100;
      return { q:'Qual é a taxa de ocupação da agenda?', data:[['Horários disponíveis no mês', f(H_, 0)], ['Horários usados', f(u, 0)]], ans:p, unit:'%', tol:0.5,
        hint:'Usados ÷ disponíveis × 100.', steps:[f(u, 0) + ' ÷ ' + H_ + ' = ' + f(p / 100, 2), 'Em porcentagem: ' + pc(p)],
        g:[{ p:'Usados ÷ disponíveis (em fração)', a:p / 100, tol:0.005, u:'' }, { p:'Vezes 100', a:p, u:'%' }],
        why:'É quanto da capacidade virou atendimento. O resto é custo fixo pago sem receita.' };
    }},
    { id:'c-faltas', level:3, tags:['agenda'], type:'num', gen(){
      const A = pick([200, 250, 300, 400]), p = pick([6, 8, 10, 12, 15]), F = A * p / 100;
      return { q:'Qual é a taxa de faltas?', data:[['Pacientes agendados', f(A, 0)], ['Faltaram', f(F, 0)]], ans:p, unit:'%', tol:0.5,
        hint:'Faltas ÷ agendados × 100.', steps:[f(F, 0) + ' ÷ ' + A + ' = ' + f(p / 100, 2), 'Em porcentagem: ' + pc(p)],
        g:[{ p:'Faltas ÷ agendados (em fração)', a:p / 100, tol:0.005, u:'' }, { p:'Vezes 100', a:p, u:'%' }],
        why:'A base são os agendados. Acompanhe mês a mês: é um dos indicadores mais fáceis de melhorar.' };
    }},
    { id:'c-faltas-custo', level:3, tags:['agenda'], type:'num', gen(){
      const F = pick([20, 25, 30, 36, 40]), t = pick([150, 200, 250, 300]), a = F * t;
      return { q:'Quanto de receita as faltas deixam de trazer no mês?', data:[['Faltas no mês', f(F, 0)], ['Ticket médio', brl(t)]], ans:a, unit:'reais', tol:1,
        hint:'Faltas × ticket médio.', steps:[F + ' × ' + f2(t) + ' = ' + brl(a)],
        g:[{ p:'Faltas × ticket médio', a:a }],
        why:'É o teto do ganho se nenhum horário ficasse vazio. Na prática, parte se recupera com encaixes.' };
    }},
    { id:'c-conv', level:3, tags:['funil'], type:'num', gen(){
      const I = pick([20, 25, 40, 50]), p = pick([40, 50, 60, 70, 80]), C = I * p / 100;
      return { q:'Qual é a taxa de conversão cirúrgica?', data:[['Pacientes com indicação de cirurgia', f(I, 0)], ['Operaram com você', f(C, 0)]], ans:p, unit:'%', tol:0.5,
        hint:'Operaram ÷ indicados × 100.', steps:[f(C, 0) + ' ÷ ' + I + ' = ' + f(p / 100, 2), 'Em porcentagem: ' + pc(p)],
        g:[{ p:'Operaram ÷ indicados (em fração)', a:p / 100, tol:0.005, u:'' }, { p:'Vezes 100', a:p, u:'%' }],
        why:'Queda na conversão pede investigação: preço, medo, explicação, demora para agendar ou concorrência.' };
    }},
    { id:'c-receita', level:3, tags:['receita'], type:'num', gen(){
      const Hd = pick([300, 400, 500]), p = pick([70, 75, 80, 85]), t = pick([200, 220, 250]), n = Hd * p / 100, a = n * t;
      return { q:'Qual é a receita do mês pela árvore da receita?', data:[['Horários disponíveis', f(Hd, 0)], ['Ocupação', pc(p)], ['Ticket médio', brl(t)]], ans:a, unit:'reais', tol:1,
        hint:'Primeiro os atendimentos (horários × ocupação), depois × ticket.', steps:['Atendimentos: ' + Hd + ' × ' + pc(p) + ' = ' + f(n, 0), f(n, 0) + ' × ' + f2(t) + ' = ' + brl(a)],
        g:[{ p:'Atendimentos: horários × ocupação', a:n, u:'atendimentos' }, { p:'Atendimentos × ticket', a:a }],
        why:'Capacidade × ocupação × ticket: cada galho da árvore é uma alavanca diferente.' };
    }},
    { id:'c-hora', level:3, tags:['receita'], type:'num', gen(){
      const h = pick([80, 100, 120, 160]), v = pick([400, 500, 600, 750]), R = h * v;
      return { q:'Qual é a receita por hora de agenda?', data:[['Receita do mês', brl(R)], ['Horas de agenda no mês', f(h, 0)]], ans:v, unit:'reais/hora', tol:1,
        hint:'Receita ÷ horas.', steps:[f2(R) + ' ÷ ' + h + ' = ' + brl(v) + ' por hora'],
        g:[{ p:'Receita ÷ horas de agenda', a:v }],
        why:'A hora de agenda é o recurso escasso. Compare serviços pela receita (e pela margem) por hora.' };
    }},
    { id:'c-ganho-ocup', level:3, tags:['receita'], type:'num', gen(){
      const Hd = pick([300, 400, 500]), d = pick([5, 10]), t = pick([200, 250, 300]), extra = Hd * d / 100, a = extra * t;
      return { q:'Quanto a receita sobe se a ocupação subir ' + d + ' pontos percentuais?', data:[['Horários disponíveis', f(Hd, 0)], ['Aumento da ocupação', d + ' pontos (ex.: de 75% para ' + (75 + d) + '%)'], ['Ticket médio', brl(t)]], ans:a, unit:'reais', tol:1,
        hint:'Horários a mais (disponíveis × pontos) × ticket.', steps:['Atendimentos a mais: ' + Hd + ' × ' + d + '% = ' + f(extra, 0), f(extra, 0) + ' × ' + f2(t) + ' = ' + brl(a)],
        g:[{ p:'Atendimentos a mais', a:extra, u:'atendimentos' }, { p:'Vezes o ticket', a:a }],
        why:'Encher a agenda usa uma estrutura que você já paga. Por isso costuma ser a alavanca mais barata.' };
    }},
    { id:'c-ticket-real', level:3, tags:['agenda'], type:'num', gen(){
      const P = pick([240, 300, 320]), Rt = pick([60, 80, 100]), t = pick([200, 250]), R = P * t, n = P + Rt, a = R / n;
      return { q:'Qual é o ticket por atendimento, contando os retornos sem cobrança?', data:[['Atendimentos pagos', f(P, 0)], ['Retornos sem cobrança', f(Rt, 0)], ['Valor médio do atendimento pago', brl(t)]], ans:a, unit:'reais', tol:1,
        hint:'Receita (pagos × valor) ÷ todos os atendimentos.', steps:['Receita: ' + P + ' × ' + f2(t) + ' = ' + brl(R), 'Todos os atendimentos: ' + P + ' + ' + Rt + ' = ' + n, f2(R) + ' ÷ ' + n + ' = ' + brl(a)],
        g:[{ p:'Receita (pagos × valor)', a:R }, { p:'Total de atendimentos (pagos + retornos)', a:n, u:'atendimentos' }, { p:'Receita ÷ total', a:a }],
        why:'O retorno ocupa um horário que poderia ser pago. O ticket por atendimento mostra esse custo escondido.' };
    }},
    { id:'c-media3', level:3, tags:['painel'], type:'num', gen(){
      const v = [rnd(70, 88), rnd(70, 88), rnd(70, 88)], a = (v[0] + v[1] + v[2]) / 3;
      return { q:'Qual é a média de ocupação dos últimos 3 meses?', data:[['Mês 1', pc(v[0])], ['Mês 2', pc(v[1])], ['Mês 3', pc(v[2])]], ans:a, unit:'%', tol:0.15,
        hint:'Some os três e divida por 3.', steps:[v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]), (v[0] + v[1] + v[2]) + ' ÷ 3 = ' + pc(a)],
        g:[{ p:'Soma dos três meses', a:v[0] + v[1] + v[2], u:'' }, { p:'Dividido por 3', a:a }],
        why:'A média de 3 meses suaviza o ruído de um mês isolado. Compare com a média dos 3 meses anteriores.' };
    }},
    { id:'c-indicacoes', level:3, tags:['funil'], type:'num', gen(){
      const M = pick([12, 15, 18, 20, 24]), p = pick([40, 50, 60, 75]), a = Math.ceil(M / (p / 100) - 1e-9);
      return { q:'Quantas indicações por mês são necessárias para chegar à meta de cirurgias?', data:[['Meta de cirurgias por mês', f(M, 0)], ['Conversão cirúrgica', pc(p)]], ans:a, unit:'indicações', tol:1,
        hint:'Meta ÷ conversão (em fração). Arredonde para cima.', steps:[M + ' ÷ ' + f(p / 100, 2) + ' = ' + f(M / (p / 100), 1), 'Arredondando para cima: ' + a],
        g:[{ p:'Meta ÷ conversão (em fração)', a:M / (p / 100), u:'indicações', tol:0.1 }, { p:'Arredonde para cima', a:a, u:'indicações', tol:0.5 }],
        why:'O funil roda de trás para a frente: da meta de cirurgias você chega às indicações, e delas às consultas necessárias.' };
    }},

    { id:'t-f-painel', level:5, tags:['painel'], type:'free', q:'Monte o painel mensal da sua clínica: de 5 a 7 indicadores, com a fórmula e a meta de cada um.',
      model:'Exemplo: receita do mês; ticket médio (receita ÷ atendimentos); ocupação (usados ÷ disponíveis, meta 85%); faltas (faltas ÷ agendados, meta abaixo de 8%); conversão cirúrgica (operados ÷ indicados); pacientes novos no mês; menor saldo de caixa projetado (semana 6). As metas são suas: comece pelo seu histórico.',
      crit:['Tem de 5 a 7 indicadores', 'Cada um tem fórmula e meta', 'Cobre receita, agenda, funil e caixa'] },
    { id:'t-f-analogia', level:5, tags:['painel'], type:'free', q:'Explique ao sócio, com uma analogia sua, por que um mês ruim não é tendência, mas também não deve ser ignorado.',
      model:'Exemplo: é como uma pressão alta numa consulta. Você não fecha diagnóstico com uma medida, mas pede novas medidas e investiga. Com indicadores, olhe a média de 3 meses e procure a causa.',
      crit:['Diferencia ruído de tendência', 'Diz o que fazer: acompanhar e investigar', 'A analogia é sua'] },
    { id:'t-f-faltas', level:5, tags:['agenda'], type:'free', q:'As faltas estão em 15%. Escreva 3 ações, em ordem, e como vai medir se funcionaram.',
      model:'1) Confirmar na véspera por mensagem; 2) lista de espera para encaixe nos horários liberados; 3) avisar a política de remarcação no agendamento. Medida: taxa de faltas mensal, antes e depois, e quantos horários liberados foram reaproveitados.',
      crit:['Começa pela ação mais barata', 'Inclui reaproveitar o horário vazio', 'Define como medir antes e depois'] }
  ];
  BANK.forEach(q => { if (q.type === 'mc') q.a = 0; });
  const GUIDE = {
    't-ticket-def':{ ill:D2, steps:['Ticket é o valor médio de cada atendimento.', 'Média: o total dividido pela quantidade.'] },
    't-ocup-def':{ ill:D3, steps:['Ocupação mede o uso da capacidade.', 'Capacidade são os horários disponíveis.'] },
    't-falta-def':{ ill:D4, steps:['Quem pode faltar? Só quem foi agendado.', 'Então a base da conta são os agendados.'] },
    't-conv-def':{ ill:D5, steps:['Converter é transformar indicação em cirurgia.', 'De quantos indicados, quantos operaram?'] },
    't-arvore':{ ill:D1, steps:['Receita é quantidade × valor.', 'Qual decomposição separa quantidade de valor?'] },
    't-tendencia':{ ill:D8, steps:['Pense numa pressão alta em uma consulta só.', 'Você não ignora, mas confirma antes de tratar.'] },
    't-faltas-custo':{ ill:D4, steps:['O aluguel muda se o paciente faltar?', 'Então o horário vazio é custo sem receita.'] },
    't-poucos':{ ill:D10, steps:['Pense nos sinais vitais: são poucos.', 'Indicador bom é o que muda uma decisão.'] },
    't-semaforo':{ ill:D9, steps:['Pense na luz do painel do carro.', 'Ela acende para dizer: olhe aqui agora.'] },
    't-retorno':{ ill:D7, steps:['O retorno sem cobrança usa um horário?', 'E traz receita?'] },
    't-engano':{ ill:D12, steps:['A agenda encheu, mas a receita não mudou.', 'Que tipo de atendimento ocupa horário sem trazer receita?'] },
    't-alavanca':{ ill:D11, steps:['Onde está a maior folga: preço ou agenda?', 'Com o preço já alto, qual alavanca sobra?'] },
    't-conv-baixa':{ ill:D5, steps:['As indicações continuam iguais.', 'O que mudou foi a decisão do paciente. Por quê?'] },
    't-falta-acao':{ ill:D4, steps:['Compare o custo de cada ação.', 'Qual custa pouco e ainda libera o horário para outro paciente?'] },
    't-hora':{ ill:D6, steps:['Quantas consultas de 20 min cabem em uma hora? E exames de 10 min?', 'Multiplique cada uma pelo valor.'] },
    'c-ticket':{ ill:D2 }, 'c-ocup':{ ill:D3 }, 'c-faltas':{ ill:D4 }, 'c-faltas-custo':{ ill:D4 }, 'c-conv':{ ill:D5 }, 'c-receita':{ ill:D1 },
    'c-hora':{ ill:D6 }, 'c-ganho-ocup':{ ill:D11 }, 'c-ticket-real':{ ill:D7 }, 'c-media3':{ ill:D8 }, 'c-indicacoes':{ ill:D5 },
    't-f-painel':{ ill:D10 }, 't-f-analogia':{ ill:D8 }, 't-f-faltas':{ ill:D4 }
  };
  /* painel de indicadores com semáforo: rows [{l, v, meta, c}] */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  function kpis(rows, label, o){
    o = o || {}; const W = 320, rh = 30, top = o.title ? 24 : 6, Hh = top + rows.length * rh + (o.note ? 22 : 6);
    let g = o.title ? '<text x="8" y="14" class="il-s" text-anchor="start">' + esc(o.title) + '</text>' : '';
    rows.forEach((rw, i) => {
      const y = top + i * rh;
      g += '<rect x="6" y="' + y + '" width="308" height="' + (rh - 4) + '" rx="8" class="f-surface il-box"/>';
      g += '<circle cx="22" cy="' + (y + 13) + '" r="7" class="f-' + rw.c + '"/>';
      g += '<text x="36" y="' + (y + 17) + '" class="il-b" text-anchor="start">' + esc(rw.l) + '</text>';
      g += '<text x="' + (rw.meta ? 236 : 306) + '" y="' + (y + 17) + '" class="il-b" text-anchor="end">' + esc(rw.v) + '</text>';
      if (rw.meta) g += '<text x="306" y="' + (y + 17) + '" class="il-s" text-anchor="end">' + esc(rw.meta) + '</text>';
    });
    if (o.note) g += '<text x="8" y="' + (Hh - 6) + '" class="il-s" text-anchor="start">' + esc(o.note) + '</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + Hh + '" role="img" aria-label="' + esc(label) + '">' + g + '</svg>';
  }
  const ILL = {};
  ILL[D1] = () => IL.flow([{ l:'500|horários' }, { l:'× 80%|ocupação' }, { l:'× R$ 250|ticket', c:'oksoft' }], 'Árvore da receita: 500 horários vezes 80% de ocupação vezes 250 reais de ticket dá 100 mil reais', { note:'400 atendimentos × R$ 250 = R$ 100 mil' });
  ILL[D2] = () => IL.bars([{ l:'Particular|100 × R$ 400', v:400, c:'water', top:'R$ 400' }, { l:'Convênio|200 × R$ 120', v:120, c:'amber', top:'R$ 120' }], 'Ticket médio: 64 mil reais divididos por 300 atendimentos dá cerca de 213 reais', { hline:{ v:213.33, l:'ticket médio: R$ 213' }, title:'O mix puxa o ticket médio' });
  ILL[D3] = () => IL.seats([{ l:'Agenda da semana', total:20, filled:16, s:'16 de 20 usados: 80%' }], 'Agenda com 20 horários, 16 usados: ocupação de 80%');
  ILL[D4] = () => IL.seats([{ l:'Agendados: 20', total:20, filled:17, s:'3 faltaram: 15%' }], 'De 20 pacientes agendados, 3 faltaram: 15% de faltas');
  ILL[D5] = () => IL.stack([{ l:'Indicações de cirurgia: 50', segs:[{ v:50, c:'water', l:'indicados', in:'50' }] }, { l:'Operaram com você: 30', segs:[{ v:30, c:'ok', l:'operaram', in:'60%' }, { v:20, c:'ambersoft', l:'não operaram' }] }], 'Funil: de 50 indicações, 30 operaram, conversão de 60%', { max:50 });
  ILL[D6] = () => IL.bars([{ l:'Consulta|20 min × R$ 300', v:900, c:'water', top:'R$ 900/h' }, { l:'Exame|10 min × R$ 200', v:1200, c:'ok', top:'R$ 1.200/h' }], 'Por hora de agenda, o exame rende 1.200 reais e a consulta 900', { title:'Receita por hora de agenda (exemplo)' });
  ILL[D7] = () => IL.stack([{ l:'400 atendimentos no mês', segs:[{ v:300, c:'ok', l:'pagos', in:'300 pagos' }, { v:100, c:'amber', l:'retornos sem cobrança', in:'100' }] }], 'De 400 atendimentos, 100 são retornos sem cobrança', { note:'Receita: 300 × R$ 250 = R$ 75 mil|Por atendimento: R$ 75 mil ÷ 400 = R$ 187,50' });
  ILL[D8] = () => IL.lines({ H:190, xmax:7.4, ymin:60, ymax:92, series:[{ pts:[[1, 80], [2, 84], [3, 76], [4, 82], [5, 78], [6, 74], [7, 80]], c:'muted', l:'mês a mês', lpos:'start', ly:24 }, { pts:[[3, 80], [4, 80.7], [5, 78.7], [6, 78], [7, 77.3]], c:'water', l:'média de 3 meses', ly:40 }], xl:'meses', yl:'ocupação (%)' }, 'Ocupação mês a mês oscila; a média de 3 meses mostra a tendência de leve queda');
  ILL[D9] = () => kpis([{ l:'Ocupação', v:'78%', meta:'meta 85%', c:'amber' }, { l:'Faltas', v:'12%', meta:'meta < 8%', c:'bad' }, { l:'Conversão cirúrgica', v:'62%', meta:'meta 60%', c:'ok' }], 'Semáforo: ocupação em atenção, faltas em vermelho, conversão no verde', { note:'verde: na meta · amarelo: atenção · vermelho: agir' });
  ILL[D10] = () => kpis([{ l:'Receita do mês', v:'R$ 100 mil', c:'water' }, { l:'Ticket médio', v:'R$ 250', c:'water' }, { l:'Ocupação', v:'80%', c:'water' }, { l:'Faltas', v:'10%', c:'water' }, { l:'Conversão cirúrgica', v:'60%', c:'water' }, { l:'Pacientes novos', v:'120', c:'water' }, { l:'Menor saldo projetado', v:'R$ 18 mil', c:'water' }], 'Painel com 7 indicadores, como sinais vitais da clínica', { title:'Os sinais vitais da clínica (exemplo)' });
  ILL[D11] = () => IL.bars([{ l:'Hoje|75% · R$ 250', v:75, c:'muted', top:'R$ 75 mil' }, { l:'+5 pontos de|ocupação', v:80, c:'ok', top:'R$ 80 mil' }, { l:'+5% no|ticket', v:78.75, c:'water', top:'R$ 78,75 mil' }], 'Com 400 horários, 5 pontos a mais de ocupação rendem 5 mil; 5% a mais no ticket rendem 3,75 mil', { max:86, title:'400 horários no mês: o que rende mais?' });
  ILL[D12] = () => IL.stack([{ l:'Antes: ocupação 75%', r:'R$ 75 mil', segs:[{ v:300, c:'ok', l:'pagos' }, { v:100, c:'line', l:'vazios' }] }, { l:'Depois: ocupação 90%', r:'R$ 75 mil', segs:[{ v:300, c:'ok', l:'pagos' }, { v:60, c:'amber', l:'retornos sem cobrança' }, { v:40, c:'line', l:'vazios' }] }], 'A ocupação subiu de 75% para 90% com retornos sem cobrança, e a receita ficou igual', { note:'A agenda encheu; a receita, não.' });
  const LEARN = [
    { tag:'receita', t:D1, frase:'Receita = horários disponíveis × ocupação × ticket médio. Quando a receita muda, descubra qual galho mudou.', ana:'É a conta de luz: consumo × tarifa. Para entender a conta alta, você separa os dois.', conta:'500 horários × 80% de ocupação = 400 atendimentos. 400 × R$ 250 = R$ 100 mil.' },
    { tag:'receita', t:D2, frase:'Ticket médio = receita ÷ atendimentos. O mix de particular, convênio, exames e retornos puxa esse número para cima ou para baixo.', ana:'É o valor médio da comanda de um restaurante: depende do que cada mesa pediu.', conta:'100 particulares a R$ 400 e 200 convênios a R$ 120: R$ 64 mil ÷ 300 = cerca de R$ 213 por atendimento.' },
    { tag:'agenda', t:D3, frase:'Ocupação = horários usados ÷ horários disponíveis. Horário vazio é aluguel, salário e equipamento pagos sem receita.', ana:'São os assentos ocupados de um avião: o voo custa quase o mesmo cheio ou vazio.', conta:'400 horários no mês e 320 usados: 320 ÷ 400 = 80%.' },
    { tag:'agenda', t:D4, frase:'Taxa de faltas = faltas ÷ agendados. Cada falta é um horário pago sem receita, a menos que você consiga um encaixe.', ana:'É por isso que as companhias aéreas vendem mais assentos do que o avião tem.', conta:'De 400 agendados, 40 faltaram: 10%. Com ticket de R$ 250, são até R$ 10 mil por mês. A taxa varia muito entre clínicas: meça a sua.' },
    { tag:'funil', t:D5, frase:'Conversão cirúrgica = cirurgias feitas ÷ cirurgias indicadas. É o fim do funil: contato → consulta → indicação → cirurgia.', ana:'É um funil de vendas: em cada etapa alguém fica pelo caminho.', conta:'50 pacientes com indicação de catarata e 30 operaram com você: 30 ÷ 50 = 60%.' },
    { tag:'receita', t:D6, frase:'Receita por hora = receita ÷ horas de agenda. A hora de agenda é o seu recurso mais escasso.', ana:'É o faturamento por metro quadrado de uma loja: compara vitrines de tamanhos diferentes.', conta:'R$ 100 mil em 160 horas de agenda: R$ 625 por hora. Consulta de 20 min a R$ 300 rende R$ 900 por hora; exame de 10 min a R$ 200, R$ 1.200 por hora.' },
    { tag:'agenda', t:D7, frase:'Retornos sem cobrança ocupam horários e não trazem receita. Meça o ticket por atendimento e o ticket por paciente pagante.', ana:'É a garantia do mecânico: o carro volta para a oficina, ocupa o elevador e não paga de novo.', conta:'300 pagos a R$ 250 e 100 retornos: R$ 75 mil ÷ 400 = R$ 187,50 por atendimento, e não R$ 250.' },
    { tag:'painel', t:D8, frase:'Um mês isolado pode ser ruído. Acompanhe a média dos últimos 3 meses e compare com os 3 anteriores.', ana:'É a pressão arterial: uma medida alta não fecha diagnóstico, mas você também não a ignora. Repete e investiga.', conta:'Ocupação de 82%, 78% e 74%: média de 78%. Se os 3 meses anteriores tinham média de 81%, há uma tendência de queda.' },
    { tag:'painel', t:D9, frase:'Cada indicador precisa de uma meta e de faixas: verde (na meta), amarelo (atenção) e vermelho (agir). Assim você vê na hora onde agir.', ana:'É a luz do painel do carro: só acende quando você precisa olhar.', conta:'Exemplo: ocupação com meta de 85%; amarelo entre 75% e 85%; vermelho abaixo de 75%. As faixas são suas: comece pelo histórico da clínica.' },
    { tag:'painel', t:D10, frase:'Escolha de 5 a 7 indicadores ligados a decisões. Indicador que não muda nenhuma decisão é ruído.', ana:'São os sinais vitais: poucos números que dizem muito sobre o paciente.', conta:'Um painel possível: receita, ticket médio, ocupação, faltas, conversão cirúrgica, pacientes novos e o menor saldo projetado (semana 6).' },
    { tag:'receita', t:D11, frase:'Compare as alavancas em reais. Com agenda ociosa, encher horários costuma render mais que subir o preço, porque usa uma estrutura que você já paga.', ana:'É tapar o furo do balde antes de abrir mais a torneira.', conta:'400 horários, 75% de ocupação, ticket de R$ 250: R$ 75 mil. Mais 5 pontos de ocupação: R$ 80 mil (+R$ 5 mil). Mais 5% no ticket: R$ 78,75 mil (+R$ 3,75 mil).' },
    { tag:'painel', t:D12, frase:'Um indicador sozinho pode enganar, principalmente quando vira meta da equipe. Olhe os indicadores em par: ocupação com ticket, conversão com indicações.', ana:'É medir só a glicemia de jejum: ela pode estar boa enquanto a hemoglobina glicada mostra outra história.', conta:'A ocupação subiu de 75% para 90% com 60 retornos sem cobrança: a agenda encheu, mas a receita ficou em R$ 75 mil.' }
  ];
  const TAGS = { receita:'Receita e ticket', agenda:'Agenda: ocupação e faltas', funil:'Funil e conversão', painel:'Painel e metas' };
  return { BANK, GUIDE, ILL, LEARN, TAGS, kpis };
})(H);
