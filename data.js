/* English Quest · dados editáveis
   - Banco de questões do teste de nivelamento (QB). Em cada questão com opções, a PRIMEIRA opção (o[0]) é a correta;
     o site embaralha na hora de mostrar. Para atualizar o teste, é só adicionar itens aqui (ids únicos).
   - l = nível CEFR: 1=A1, 2=A2, 3=B1, 4=B2, 5=C1
   - Cards iniciais, missões da semana e etapas do mapa.
*/
window.QB = {
  grammar: [
    {id:'g1', l:1, q:'My brother ___ in a bank.', o:['works','work','working','is work'], t:'Present simple (he/she/it)'},
    {id:'g2', l:1, q:'We ___ from Brazil.', o:['are','is','am','be'], t:'Verb to be'},
    {id:'g3', l:1, q:'___ you like pizza?', o:['Do','Does','Are','Is'], t:'Perguntas com do/does'},
    {id:'g4', l:2, q:'I ___ to the gym yesterday.', o:['went','go','gone','going'], t:'Past simple irregular'},
    {id:'g5', l:2, q:"There isn't ___ milk in the fridge.", o:['any','some','a','many'], t:'some / any'},
    {id:'g6', l:2, q:'She is taller ___ her sister.', o:['than','that','then','as'], t:'Comparativos'},
    {id:'g7', l:3, q:'If I ___ more money, I would buy a new car.', o:['had','have','will have','would have'], t:'Second conditional'},
    {id:'g8', l:3, q:'The report ___ by the manager before the meeting.', o:['was reviewed','reviewed','has reviewing','is review'], t:'Passive voice'},
    {id:'g9', l:3, q:"I've lived here ___ 2019.", o:['since','for','during','from'], t:'Present perfect: for / since'},
    {id:'g10', l:4, q:'By the time we arrived, the film ___.', o:['had already started','already started','has already started','was already starting'], t:'Past perfect'},
    {id:'g11', l:4, q:'I wish I ___ harder when I was at school.', o:['had studied','studied','would study','have studied'], t:'Wish + past perfect'},
    {id:'g12', l:4, q:'He suggested ___ the meeting to Friday.', o:['moving','to move','move','to moving'], t:'Verb patterns (gerund / infinitive)'},
    {id:'g13', l:5, q:'Hardly ___ the office when it started to rain.', o:['had he left','he had left','he left','did he left'], t:'Inversion after negative adverbs'},
    {id:'g14', l:5, q:'Had it not been for your help, we ___ the deadline.', o:['would have missed','would miss','will miss','missed'], t:'Third conditional (inverted)'},
    {id:'g15', l:5, q:'She insisted that he ___ present at the meeting.', o:['be','is','was','would be'], t:'Subjunctive'}
  ],
  vocab: [
    {id:'v1', l:1, q:"The opposite of 'hot' is ___.", o:['cold','big','slow','late'], t:'Vocabulário básico'},
    {id:'v2', l:1, q:'Which one is a fruit?', o:['apple','chair','car','table'], t:'Vocabulário básico'},
    {id:'v3', l:1, q:'You use a ___ to write.', o:['pen','plate','shoe','door'], t:'Vocabulário básico'},
    {id:'v4', l:2, q:'I need to ___ my phone; the battery is low.', o:['charge','fill','load','pay'], t:'Vocabulário do dia a dia'},
    {id:'v5', l:2, q:'Can you ___ me a favour?', o:['do','make','take','have'], t:'Collocations (do / make)'},
    {id:'v6', l:2, q:"He's my ___: his father is my uncle.", o:['cousin','nephew','grandson','neighbour'], t:'Família'},
    {id:'v7', l:3, q:"Which word means the same as 'postpone'?", o:['delay','cancel','continue','finish'], t:'Sinônimos'},
    {id:'v8', l:3, q:"She's very ___; she never gives up.", o:['determined','ashamed','careless','generous'], t:'Adjetivos de personalidade'},
    {id:'v9', l:3, q:"I'm not sure whether to accept the job; I need to ___ the pros and cons.", o:['weigh','carry','pull','hold'], t:'Collocations'},
    {id:'v10', l:4, q:'The new law will ___ in January.', o:['take effect','make effect','do effect','get effects'], t:'Collocations'},
    {id:'v11', l:4, q:'His story was so ___ that nobody believed it.', o:['far-fetched','well-known','down-to-earth','straightforward'], t:'Adjetivos B2'},
    {id:'v12', l:4, q:'Despite the setback, the team remained ___ and kept working.', o:['resilient','fragile','reluctant','hostile'], t:'Adjetivos B2'},
    {id:'v13', l:5, q:"The politician's remarks were deliberately ___, leaving room for several interpretations.", o:['ambiguous','explicit','blunt','candid'], t:'Vocabulário C1'},
    {id:'v14', l:5, q:"'To mitigate' a risk means to ___.", o:['make it less severe','make it worse','ignore it','postpone it'], t:'Vocabulário C1'},
    {id:'v15', l:5, q:"Something 'ubiquitous' is ___.", o:['found everywhere','extremely rare','dangerous','very old'], t:'Vocabulário C1'}
  ],
  reading: [
    {id:'r1', l:2, text:"Hi Tom, I can't come to the party on Saturday because I have to work. But I'm free on Sunday. Do you want to have lunch together? There's a new Italian restaurant near the station. Let me know! Maria",
     qs:[{q:"Why can't Maria come to the party?", o:['She has to work.','She is sick.','She is on holiday.',"She doesn't like parties."]},
         {q:'What does Maria suggest?', o:['Lunch on Sunday','Dinner on Saturday','A film on Sunday','Coffee near the station']}]},
    {id:'r2', l:2, text:"Welcome to Green Park Hotel. Breakfast is served from 7 to 10 in the restaurant on the first floor. Check-out is at 11 a.m. If you need a taxi, please ask at the reception.",
     qs:[{q:'Where is breakfast served?', o:['In the restaurant on the first floor','At the reception','In your room','Outside the hotel']},
         {q:'What should guests do to get a taxi?', o:['Ask at the reception','Call the restaurant','Wait outside','Check out at 11']}]},
    {id:'r3', l:3, text:"Many companies have allowed employees to work from home since 2020. While workers say they save time and money on commuting, some managers worry that teams lose creativity when people rarely meet in person. A recent survey found that most employees would prefer a hybrid model, spending two or three days in the office.",
     qs:[{q:'According to the text, what do most employees prefer?', o:['A mix of home and office','Working only at home','Working only in the office','Changing jobs']},
         {q:'What worries some managers?', o:['Less creativity in teams','Higher costs','Longer commutes','Fewer clients']}]},
    {id:'r4', l:3, text:"Last year, Tom started running to lose weight. At first he could only run for five minutes, and he often wanted to quit. But he joined a local running club, and the support of the other members helped him keep going. Now he runs ten kilometres every weekend.",
     qs:[{q:'Why did Tom keep going?', o:['The club members supported him.','He lost weight quickly.','He won a race.','His doctor told him to.']},
         {q:'How far does Tom run at weekends now?', o:['Ten kilometres','Five kilometres','Five minutes','Twenty kilometres']}]},
    {id:'r5', l:4, text:"Although the city's new congestion charge was initially met with fierce opposition from local businesses, traffic in the centre has fallen by nearly 20 percent, and the revenue has been reinvested in public transport. Critics, however, argue that the policy disproportionately burdens low-income commuters who live in areas poorly served by buses and trains, and that it merely displaces congestion to surrounding districts rather than eliminating it.",
     qs:[{q:'What do critics say about the charge?', o:['It is unfair to poorer commuters who have few transport options.','It has failed to reduce traffic in the centre.','The money was never reinvested.','Local businesses now support it.']},
         {q:'Which best describes the tone of the passage?', o:['Balanced: it presents benefits and objections','Strongly in favour of the charge','Fiercely against the charge','Humorous']}]},
    {id:'r6', l:4, text:"Although electric cars are often described as zero-emission vehicles, their environmental impact depends largely on how the electricity is produced. In countries that rely heavily on coal, the carbon savings over a vehicle's lifetime are far smaller than in places powered by renewables. Manufacturers also face scrutiny over the mining of the materials needed for batteries.",
     qs:[{q:"What does the passage say affects an electric car's environmental impact?", o:['How the electricity used to charge it is generated','The colour and size of the car','The price of the battery','How fast the car can go']},
         {q:"What is the writer's main point?", o:['Their environmental benefits are not the same everywhere.','They are always cleaner than petrol cars.','They are too expensive to be useful.','Batteries are made without mining.']}]},
    {id:'r7', l:5, text:"The notion that creativity thrives under constraint is hardly new, yet organisations routinely overlook it, equating abundant resources with innovative output. Studies suggest, however, that tight budgets and deadlines can compel teams to challenge assumptions they would otherwise leave unexamined.",
     qs:[{q:'What do organisations often assume, according to the writer?', o:['That more resources lead to more innovation','That deadlines should be removed','That creativity cannot be measured','That small teams are inefficient']},
         {q:'What do studies suggest about constraints?', o:['They can push teams to question their assumptions.','They always reduce quality.','They are only useful for large companies.','They make teams ignore deadlines.']}]},
    {id:'r8', l:5, text:"Proponents of the policy contend that it will curb inflation without undermining employment; sceptics, however, caution that the evidence is thin and that its benefits may accrue disproportionately to those already well-off. Whether the measure succeeds will hinge, to a considerable extent, on how rigorously it is enforced.",
     qs:[{q:'What do the sceptics warn about?', o:['The evidence is limited and the benefits may be unevenly spread.','The policy will certainly raise unemployment.','The policy is too strict.','Nobody supports the policy.']},
         {q:'According to the passage, success will depend mainly on...', o:['how strictly the policy is enforced.','how many people support it.','how much inflation there is now.','how rich the country is.']}]}
  ],
  listening: [
    {id:'l1', l:1, au:'My name is Anna and I live in London.', q:'Where does Anna live?', o:['In London','In Paris','In Manchester','In New York'], t:'Escuta A1'},
    {id:'l2', l:1, au:'I have two brothers and one sister.', q:'How many brothers does the speaker have?', o:['Two','One','Three','None'], t:'Escuta A1'},
    {id:'l3', l:1, au:'The shop opens at nine o\'clock.', q:'When does the shop open?', o:['At nine','At six','At eleven','At noon'], t:'Escuta A1'},
    {id:'l4', l:2, au:'The train to Manchester leaves at half past four from platform six.', q:'What time does the train leave?', o:['4:30','4:00','6:30','6:00'], t:'Escuta A2 (horários)'},
    {id:'l5', l:2, au:'Could you tell me where the nearest bank is? I need to get some cash.', q:'What does the speaker want?', o:['To find a bank','To buy a ticket','To find a hotel','To get a taxi'], t:'Escuta A2'},
    {id:'l6', l:2, au:"I can't come tonight because I have to look after my little brother.", q:"Why can't the speaker come?", o:['They must take care of their brother.','They are sick.','They have to work.','They are travelling.'], t:'Escuta A2'},
    {id:'l7', l:3, au:'I was going to call you earlier, but I got stuck in a meeting that lasted much longer than expected.', q:"Why didn't the speaker call earlier?", o:['They were in a long meeting.','They forgot.','They lost their phone.','They were sick.'], t:'Escuta B1'},
    {id:'l8', l:3, au:"If it rains tomorrow, we'll have the barbecue inside instead.", q:'What will happen if it rains?', o:['They will have the barbecue indoors.','They will cancel it.','They will move it to Sunday.','They will go to a restaurant.'], t:'Escuta B1'},
    {id:'l9', l:3, au:'She has been learning the piano for three years, but she still gets nervous when she plays in front of people.', q:'How does she feel playing in public?', o:['Nervous','Confident','Bored','Angry'], t:'Escuta B1'},
    {id:'l10', l:4, au:"Unless the supplier delivers by Thursday, we'll have no choice but to postpone the launch.", q:'What happens if the supplier is late?', o:['The launch will be delayed.','The supplier will be fired.','They will change the product.','Nothing will change.'], t:'Escuta B2'},
    {id:'l11', l:4, au:"I'd have gone to the concert if I'd known the tickets were still available.", q:'What do we know?', o:["He didn't go because he didn't know there were tickets.",'He went to the concert.','The tickets were sold out.','He does not like concerts.'], t:'Escuta B2'},
    {id:'l12', l:4, au:'The manager pointed out that sales had dipped slightly, though not enough to cause real concern.', q:'What did the manager say?', o:["Sales fell a little, but it isn't serious.",'Sales were excellent.','Sales collapsed.','Sales did not change.'], t:'Escuta B2'},
    {id:'l13', l:5, au:'Not only did the project run over budget, but it also failed to deliver most of what had been promised.', q:'What does the speaker say about the project?', o:['It cost too much and under-delivered.','It was cheap and successful.','It was cancelled.','It finished early.'], t:'Escuta C1'},
    {id:'l14', l:5, au:'Had the committee been more transparent, the controversy might never have escalated.', q:'What does the speaker imply?', o:['More transparency could have prevented the controversy.','The committee was very transparent.','The controversy was unavoidable.','The committee no longer exists.'], t:'Escuta C1'},
    {id:'l15', l:5, au:"It's not that I disagree with the proposal; it's just that the timing couldn't be worse.", q:'What does the speaker mean?', o:['They like the idea but think the timing is bad.','They hate the proposal.','They want to rush the proposal.','They have not read the proposal.'], t:'Escuta C1'}
  ],
  dict: [
    {id:'d1', l:2, au:'I usually get up at seven and have coffee.'},
    {id:'d2', l:2, au:'We are going to the beach on Saturday.'},
    {id:'d3', l:3, au:'She told me she had been waiting for over an hour.'},
    {id:'d4', l:3, au:"I'd rather stay home than go out in this weather."},
    {id:'d5', l:4, au:"If we had left earlier, we wouldn't have missed the flight."},
    {id:'d6', l:4, au:'The meeting has been postponed until further notice.'},
    {id:'d7', l:5, au:'Despite having been warned, he went ahead with the plan regardless.'},
    {id:'d8', l:5, au:'The findings, albeit preliminary, raise serious questions about the method.'}
  ]
};

/* Prompts de escrita e fala: o texto vai para ser avaliado NO CHAT com o Claude */
window.WRITING = [
  'Write 120–150 words about your job and what a normal day looks like. (Present tenses, work vocabulary.)',
  'Write about a series or game you loved (Dexter, Prison Break, From, a Souls-like...). Explain why, without spoilers. (Opinions, connectors.)',
  'Write an email to a colleague asking to move a meeting to another day. Be polite and clear. (Formal register.)',
  'Tell a story: the last time something went wrong at work or on a trip. (Past tenses.)'
];

window.DECK_SEED = [
  ['reduce','reduzir','We need to reduce costs.'],['improve','melhorar','I want to improve my English.'],
  ['achieve','alcançar (um objetivo)','She achieved her goal.'],['avoid','evitar','Try to avoid the traffic.'],
  ['suggest','sugerir','I suggest we leave early.'],['require','exigir / requerer','This job requires experience.'],
  ['afford','ter condições de pagar','I can\'t afford a new phone.'],['borrow','pegar emprestado','Can I borrow your pen?'],
  ['lend','emprestar','Could you lend me some money?'],['rent','alugar','They rent a small flat.'],
  ['deal with','lidar com','How do you deal with stress?'],['look forward to','aguardar com expectativa','I look forward to meeting you.'],
  ['give up','desistir','Never give up on your dreams.'],['carry out','realizar / executar','They carried out an experiment.'],
  ['figure out','descobrir / entender','I can\'t figure out this problem.'],['turn down','recusar','He turned down the offer.'],
  ['come up with','ter (uma ideia)','She came up with a great plan.'],['although','embora','Although it was late, we kept working.'],
  ['however','no entanto','It is cheap; however, it is not good.'],['therefore','portanto','He was sick; therefore, he stayed home.'],
  ['actually','na verdade (≠ atualmente)','Actually, I prefer tea.'],['eventually','por fim (≠ eventualmente)','Eventually, he found the truth.'],
  ['pretend','fingir (≠ pretender)','He pretended to be asleep.'],['realize','perceber (≠ realizar)','I realized I was wrong.'],
  ['attend','comparecer / assistir (aula)','Did you attend the meeting?'],['enough','suficiente','We don\'t have enough time.'],
  ['whether','se (dúvida)','I don\'t know whether he will come.'],['reliable','confiável','He is a reliable person.'],
  ['harmful','prejudicial','Smoking is harmful to health.'],['challenge','desafio','This is a big challenge.'],
  ['approach','abordagem','We need a new approach.'],['purpose','propósito','What is the purpose of the visit?'],
  ['benefit','benefício','The job has many benefits.'],['issue','questão / problema','We need to fix this issue.'],
  ['shortage','escassez','There is a water shortage.'],['threat','ameaça','Pollution is a threat to nature.'],
  ['trust','confiar / confiança','I trust you.'],['guilty','culpado','The jury found him guilty.'],
  ['escape','fugir / escapar','The prisoners tried to escape.'],['reveal','revelar','The report reveals the truth.']
].map(a => ({en:a[0], pt:a[1], ex:a[2], streak:0, learned:false}));

/* Missões por dia da semana (0 = domingo) */
window.MISSIONS = {
  daily: ['Revisões do Anki no almoço', '10 cards novos', '2–3 frases digitadas (sem corretor)', 'Podcast na academia (ouvir sem ler)'],
  week: [
    ['Imersão livre: jogo, anime ou série em inglês (60 min)', 'Arena: 10 minutos'],
    ['Gramática: 1 tópico fraco do teste (30 min)'],
    ['Leitura: capítulo no Kindle ou livro graduado (30 min)'],
    ['Gramática: exercícios do tópico + escrever 3 frases (30 min)'],
    ['Leitura: continuar o livro e marcar palavras novas (30 min)'],
    ['Gramática: revisar o tópico da semana + 1 parágrafo escrito (30 min)'],
    ['Revisar cards difíceis', 'Episódio de Dexter / Prison Break / From / Hannibal com legenda em inglês (40 min)']
  ]
};

window.STAGES = [
  {id:'s0', n:'Fase 0 · Intake (diagnóstico e hábito)', d:'Descobrir o ponto de partida e travar a rotina.', c:[
    'Fazer o teste de nivelamento do site', 'Enviar um texto escrito para avaliação no chat', 'Fechar 7 dias seguidos de estudo',
    'Instalar o Language Reactor e testar em um episódio', 'Trocar o idioma de pelo menos 1 jogo para inglês']},
  {id:'s1', n:'Etapa 1 · The Escape (B1 sólido)', d:'Gramática estável e primeiros conteúdos sem pausa a cada frase.', c:[
    '1.500 palavras conhecidas', 'Ler 5 livros graduados (Kindle ou outro)', 'Entender ~80% de um podcast de nível intermediário',
    'Escrever 1 parágrafo por semana durante 4 semanas', 'Ver um episódio com legenda em inglês pausando menos de 10 vezes']},
  {id:'s2', n:'Etapa 2 · The Hunt (B2)', d:'Séries e livros de verdade, fala funcional.', c:[
    '3.000 palavras conhecidas', 'Primeiro livro NÃO graduado terminado', 'Série inteira (temporada) com legenda em inglês',
    'Escrever um e-mail profissional de 150 palavras sem erro grave', 'Primeira conversa de 15 minutos em inglês']},
  {id:'s3', n:'Etapa 3 · Dark Passenger (C1)', d:'Consumir sem depender de legenda ou dicionário.', c:[
    '5.000 palavras conhecidas', 'Jogar um RPG ou souls-like em inglês sem consultar', 'Série sem legenda entendendo ~70%',
    'Ler um romance de 300+ páginas', 'Conversa de 30 minutos com tutor ou nativo']},
  {id:'s4', n:'Etapa 4 · Final Cut (desenvoltura)', d:'Fazer tudo em inglês: trabalho, lazer, debate.', c:[
    'Reunião ou apresentação de trabalho em inglês', 'Ler notícia/artigo longo sem dicionário', 'Filme sem legenda entendendo quase tudo',
    'Debater um tema complexo por 30+ minutos', 'Escrever texto longo (500+ palavras) com poucos erros']}
];
