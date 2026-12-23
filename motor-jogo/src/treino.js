/* ===== CONTEÚDO DO TEMA: minijogos e guarda-roupa (trocar este arquivo ao trocar o tema) ===== */
const vf = (t, v, why) => ({ t, v, why });
const TREINO = {
  nomes:{ relampago:'Relâmpago', pares:'Combine os pares', classifique:'Classifique', valemais:'Qual vale mais?' },
  vf:[
    vf('Se há preço menor à vista, parcelar "sem juros" tem um custo.', 1, 'A diferença para o preço à vista é o que você paga para pagar depois.'),
    vf('Payback é o preço do equipamento dividido pela margem que ele gera por mês.', 1, 'Ele mostra em quantos meses a margem quita o investimento.'),
    vf('O mesmo acréscimo cobrado em menos tempo dá uma taxa mensal menor.', 0, 'Prazo mais curto com o mesmo acréscimo dá taxa mensal maior.'),
    vf('Equipamento parado continua se pagando.', 0, 'A margem vem dos exames feitos.'),
    vf('Se parcelar custa mais do que o seu dinheiro rende, pagar à vista tende a compensar.', 1, 'Compare as duas taxas, sem deixar o caixa abaixo do giro.'),
    vf('Desconto à vista vale a pena mesmo que o caixa fique abaixo do giro.', 0, 'Sem capital de giro, o desconto pode sair caro.'),
    vf('O custo fixo existe mesmo com a agenda vazia.', 1, 'Ele chega todo mês.'),
    vf('O custo variável por mês não muda com o número de atendimentos.', 0, 'O total variável cresce com os atendimentos.'),
    vf('Com menos pacientes, o custo fixo por atendimento sobe.', 1, 'O mesmo valor é dividido por menos gente.'),
    vf('Um custo anual pode ficar fora da conta do mês.', 0, 'Divida por 12 e some ao fixo do mês.'),
    vf('O custo fixo pode subir em degraus, como ao contratar mais uma secretária.', 1, 'Passou da capacidade, o custo salta.'),
    vf('Para reduzir o fixo, comece pelas menores despesas.', 0, 'Poucas linhas grandes concentram a maior parte: comece por elas.'),
    vf('Margem de contribuição é o preço menos o custo variável.', 1, 'É o que sobra para pagar o fixo.'),
    vf('No ponto de equilíbrio a clínica já tem lucro.', 0, 'No equilíbrio a margem só cobre o fixo.'),
    vf('Se o equilíbrio dá 120,3 atendimentos, é preciso fazer 121.', 1, 'Atendimento não se divide.'),
    vf('Um desconto de 10% no preço reduz a margem em exatamente 10%.', 0, 'Os custos não caem junto; a margem cai mais que 10%.'),
    vf('No equilíbrio de caixa, sai a depreciação e entra a parcela da dívida.', 1, 'Depreciação não tira dinheiro do caixa; parcela tira.'),
    vf('Passado o equilíbrio, cada atendimento a mais gera prejuízo.', 0, 'Cada um acrescenta a sua margem ao lucro.'),
    vf('O custo define o piso do preço e quem paga define o teto.', 1, 'O preço mora entre os dois.'),
    vf('Para incluir 10% de imposto no preço, basta somar 10% ao custo.', 0, 'Imposto é fatia do preço: divida por (1 − 10%).'),
    vf('Markup 2 significa margem de 50% sobre o preço.', 1, 'Custo 50, preço 100: sobram 50.'),
    vf('Markup e margem são a mesma coisa.', 0, 'Markup multiplica o custo; margem é fatia do preço.'),
    vf('Um horário que ficaria vazio pode valer a pena com margem positiva.', 1, 'Desde que não tire a vaga de quem paga mais.'),
    vf('Desconto anunciado ao público não precisa seguir regras de publicidade médica.', 0, 'Publicidade médica tem regras do conselho; confira a resolução vigente.'),
    vf('NCG = a receber + estoque − fornecedores.', 1, 'É o seu dinheiro preso na operação.'),
    vf('Lucro no mês garante dinheiro em caixa.', 0, 'O dinheiro pode estar preso em recebíveis, estoque ou equipamento.'),
    vf('Receber mais devagar prende mais caixa.', 1, 'Aumenta o que você tem a receber.'),
    vf('Ter mais estoque libera caixa.', 0, 'Estoque é dinheiro parado.'),
    vf('A depreciação reduz o lucro, mas não tira dinheiro do caixa.', 1, 'Não há pagamento quando ela é lançada.'),
    vf('O prazo do fornecedor aumenta a necessidade de capital de giro.', 0, 'O fornecedor financia parte dela: diminui.'),
    vf('No caixa, o que conta é o dia em que o dinheiro entra na conta.', 1, 'A DRE olha a data do serviço.'),
    vf('Se o mês fecha positivo, não falta dinheiro em nenhuma semana.', 0, 'O buraco pode aparecer no meio do mês.'),
    vf('O ponto que decide se vai faltar dinheiro é o menor saldo do período.', 1, 'Um final positivo não mostra o fundo do buraco.'),
    vf('A parcela do financiamento fica fora da projeção de caixa.', 0, 'Tudo que sai da conta entra, na data em que sai.'),
    vf('O saldo final de uma semana é o saldo inicial da seguinte.', 1, 'É assim que a projeção se encadeia.'),
    vf('Projetar pela média mostra bem o mês mais fraco.', 0, 'A média esconde o mês em que o caixa aperta.'),
    vf('Ticket médio é a receita dividida pelo número de atendimentos.', 1, 'É quanto entra, em média, por atendimento.'),
    vf('Um único mês ruim já mostra uma tendência.', 0, 'Olhe alguns meses antes de concluir.'),
    vf('Ocupação é usados dividido por disponíveis.', 1, 'Mede quanto da agenda foi usada.'),
    vf('Se a ocupação sobe, a receita obrigatoriamente sobe.', 0, 'O ticket pode ter caído: confira outro indicador.'),
    vf('Antes de agir sobre um número que caiu, vale descobrir a causa.', 1, 'A ação certa depende do motivo.'),
    vf('Quanto mais indicadores acompanhados, melhor a decisão.', 0, 'Poucos, ligados a decisões, funcionam melhor.')
  ],
  pares:[
    [['Payback','meses para a margem quitar o investimento'],['Custo fixo','existe com a agenda vazia'],['Margem de contribuição','preço menos o variável'],['Ticket médio','receita ÷ atendimentos'],['NCG','a receber + estoque − fornecedores']],
    [['Aluguel','custo fixo'],['Descartável do exame','custo variável'],['Comprar um equipamento','investimento'],['Seguro anual','dividir por 12'],['Segunda secretária','custo em degrau']],
    [['PMR','prazo para receber'],['PME','tempo do material parado'],['PMP','prazo para pagar'],['Depreciação','reduz lucro, não tira caixa'],['Antecipação','trazer dinheiro pagando uma taxa']],
    [['Piso do preço','cobre os custos'],['Teto do preço','o que aceitam pagar'],['Markup','multiplica o custo'],['Margem','fatia que sobra do preço'],['Imposto no preço','dividir por (1 − %)']],
    [['DRE','filme do período'],['Balanço','foto de um dia'],['Fluxo de caixa','extrato do dinheiro'],['Menor saldo','o ponto que pede ação'],['Reserva','colchão contra o buraco']],
    [['Ponto de equilíbrio','margem cobre o fixo'],['Margem de segurança','folga antes do prejuízo'],['Índice de margem','margem ÷ preço'],['Desconto','sai inteiro da margem'],['Mix','muda a margem média']],
    [['Ocupação','usados ÷ disponíveis'],['Faltas','não vieram ÷ agendados'],['Conversão','operaram ÷ indicados'],['Árvore da receita','atendimentos × ticket'],['Semáforo','mostra o que pede ação']]
  ],
  cestos:['Fixo','Variável','Investimento'],
  itens:[
    ['Aluguel da sala',0],['Salário fixo da recepção',0],['Mensalidade do software de agenda',0],['Seguro anual da clínica',0],['Honorário mensal fixo do contador',0],['Mensalidade da limpeza contratada',0],['Licença anual de sistema',0],['Condomínio',0],['Mensalidade da internet',0],['Contrato mensal de manutenção',0],
    ['Lente descartável do exame',1],['Colírio usado em cada exame',1],['Taxa do cartão sobre a consulta',1],['Imposto sobre o valor faturado',1],['Repasse ao médico por consulta',1],['Comissão por atendimento',1],['Papel do laudo impresso de cada exame',1],['Ponteira descartável usada no paciente',1],['Kit descartável de cada cirurgia',1],['Lente intraocular implantada no paciente',1],
    ['Compra de um tomógrafo (OCT)',2],['Obra da sala de exames',2],['Compra de um campímetro',2],['Compra do autorrefrator',2],['Compra da lâmpada de fenda',2],['Reforma da recepção',2],['Compra de microscópio cirúrgico',2],['Compra dos computadores novos',2],['Mobiliário da nova sala',2],['Instalação elétrica da nova sala',2]
  ],
  porqueCesto:['Chega todo mês (ou é anual, dividido por 12), com ou sem paciente.','Só aparece quando há atendimento e cresce com ele.','Gasto para montar ou ampliar a capacidade, que se paga ao longo do tempo.'],
  /* duelos: o gabarito é sempre calculado aqui, nunca digitado. melhor = 'menor' | 'maior' */
  duelos:[
    { crit:'Payback mais rápido', melhor:'menor', gera:R => { const i = R(20,60)*1000, m = R(20,60)*100; return { txt:['Investimento ' + brl(i), 'Margem de ' + brl(m) + ' por mês'], v:i/m, conta:brl(i) + ' ÷ ' + brl(m) + ' = ' + f(i/m,1) + ' meses' }; } },
    { crit:'Menor custo por atendimento', melhor:'menor', gera:R => { const fx = R(80,240)*100, n = R(20,60)*10, v = R(10,60); return { txt:['Fixo ' + brl(fx), n + ' atendimentos', 'Variável ' + brl(v) + ' cada'], v:fx/n+v, conta:brl(fx) + ' ÷ ' + n + ' + ' + brl(v) + ' = ' + brl(fx/n+v) }; } },
    { crit:'Maior margem de contribuição', melhor:'maior', gera:R => { const p = R(12,40)*10, v = R(2,10)*10, c = R(2,6); const m = p*(1-c/100)-v; return { txt:['Preço ' + brl(p), 'Variável ' + brl(v), 'Cartão ' + c + '%'], v:m, conta:brl(p) + ' − ' + c + '% − ' + brl(v) + ' = ' + brl(m) }; } },
    { crit:'Menor total pago', melhor:'menor', gera:R => { const n = R(4,12), p = R(10,40)*100, e = R(0,8)*500; return { txt:['Entrada ' + brl(e), n + ' parcelas de ' + brl(p)], v:e+n*p, conta:brl(e) + ' + ' + n + ' × ' + brl(p) + ' = ' + brl(e+n*p) }; } },
    { crit:'Menos atendimentos para empatar', melhor:'menor', gera:R => { const fx = R(10,40)*1000, m = R(8,20)*10; return { txt:['Fixo ' + brl(fx), 'Margem ' + brl(m) + ' por atendimento'], v:Math.ceil(fx/m), conta:brl(fx) + ' ÷ ' + brl(m) + ' = ' + Math.ceil(fx/m) }; } },
    { crit:'Menor necessidade de capital de giro', melhor:'menor', gera:R => { const a = R(50,120), e = R(10,40), fo = R(10,45); return { txt:['A receber ' + a + ' mil', 'Estoque ' + e + ' mil', 'Fornecedores ' + fo + ' mil'], v:a+e-fo, conta:a + ' + ' + e + ' − ' + fo + ' = ' + (a+e-fo) + ' mil' }; } }
  ]
};
/* guarda-roupa: peças desenhadas sobre o mascote (mesmo viewBox 0 0 120 120) */
const ROUPAS = [
  { id:'bone', nome:'Boné', slot:'cabeca', preco:30, svg:'<path d="M36 40Q38 20 60 20T84 40Z" fill="#1B7F96" stroke="#13606F" stroke-width="2"/><path d="M80 40h22q-4 8-22 4z" fill="#13606F"/>' },
  { id:'capelo', nome:'Capelo', slot:'cabeca', preco:60, svg:'<path d="M60 12l34 13-34 13-34-13z" fill="#1D2433"/><path d="M42 33v9q18 9 36 0v-9l-18 7z" fill="#1D2433"/><path d="M90 26v16" stroke="#E8A317" stroke-width="2.5"/><circle cx="90" cy="44" r="3.5" fill="#E8A317"/>' },
  { id:'coroa', nome:'Coroa', slot:'cabeca', preco:120, svg:'<path d="M40 38l-4-24 14 11 10-17 10 17 14-11-4 24z" fill="#F2C230" stroke="#B57A08" stroke-width="2" stroke-linejoin="round"/>' },
  { id:'oculos', nome:'Óculos', slot:'rosto', preco:25, svg:'<g fill="none" stroke="#1D2433" stroke-width="3"><circle cx="44" cy="65" r="13"/><circle cx="76" cy="65" r="13"/><path d="M57 63h6M31 63l-9-4M89 63l9-4"/></g>' },
  { id:'monoculo', nome:'Monóculo', slot:'rosto', preco:45, svg:'<circle cx="76" cy="65" r="14" fill="none" stroke="#B57A08" stroke-width="3.5"/><path d="M87 74q10 14 4 34" fill="none" stroke="#B57A08" stroke-width="1.8"/>' },
  { id:'gravata', nome:'Gravata-borboleta', slot:'pescoco', preco:35, svg:'<path d="M60 108l-17-9v19zM60 108l17-9v19z" fill="#B8344F" stroke="#7A1F33" stroke-width="1.6"/><circle cx="60" cy="108" r="4.5" fill="#7A1F33"/>' },
  { id:'jaleco', nome:'Estetoscópio', slot:'pescoco', preco:50, svg:'<path d="M36 100q0 20 24 18t24-18" fill="none" stroke="#1D2433" stroke-width="3.5" stroke-linecap="round"/><circle cx="84" cy="98" r="5.5" fill="#C9D3DA" stroke="#1D2433" stroke-width="2"/>' }
];
