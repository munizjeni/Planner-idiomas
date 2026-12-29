// Uma questão por linha: idioma|nível|tipo|pergunta|opções separadas por ; (vazio = escrever)|resposta (alternativas com /)|explicação
// idioma: 0 inglês, 1 espanhol, 2 francês, 3 italiano, 4 Libras. nível: 0 a 5 (Libras: etapa). Acrescente linhas no fim.
const BANCO=`
0|0|Vocabulário|No aeroporto, "gate" é:|portão;balcão;esteira|portão|Gate é o portão de embarque.
0|0|Completar|I ___ a student.||am|Com I usa-se am.
0|1|Gramática|She ___ at a hotel.|work;works;working|works|No present simple, he/she/it recebe -s.
0|1|Tradução|Traduza: Onde fica o banheiro?||where is the bathroom/where is the toilet/where's the bathroom|Where is + lugar.
0|2|Completar|Yesterday we ___ (miss) our flight.||missed|Passado simples regular: -ed.
0|2|Interpretação|"Boarding has been delayed by 40 minutes." O que houve?|O embarque atrasou;O voo foi cancelado;O portão mudou|O embarque atrasou|Delayed = atrasado.
0|3|Gramática|If I ___ you, I would ask the crew.|am;were;will be|were|2ª condicional: If I were.
0|3|Atendimento|Um passageiro diz que a mala não chegou. A melhor resposta:|I'm sorry. Let's file a baggage report.;It's not my problem.;You must wait outside.|I'm sorry. Let's file a baggage report.|Peça desculpas e ofereça o próximo passo.
0|4|Completar|Passengers ___ requested to remain seated.||are|Voz passiva: are requested.
0|4|Vocabulário|"Turbulence ahead" pede que você:|aperte o cinto;desembarque;faça o check-in|aperte o cinto|Há turbulência à frente.
0|5|Gramática|Not only ___ late, but it was also full.|the flight was;was the flight;the flight|was the flight|Inversão após Not only.
0|5|Interpretação|"We regret to inform you that the service has been suspended." O tom é:|formal;informal;humorístico|formal|We regret to inform é registro formal.
1|0|Vocabulário|Na feira em Madri, "manzana" é:|maçã;manga;melancia|maçã|Manzana = maçã.
1|0|Completar|Buenos ___, señora. (de manhã)||días|Buenos días = bom dia.
1|1|Gramática|Me ___ los viajes.|gusta;gustan;gusto|gustan|O verbo concorda com "los viajes".
1|1|Tradução|Traduza: Onde fica a saída?||dónde está la salida|Estar indica localização.
1|2|Completar|Ayer yo ___ (llegar) al hotel.||llegué|Pretérito indefinido; leva u após g.
1|2|Interpretação|"El vuelo sale con retraso." O voo:|está atrasado;foi adiantado;foi cancelado|está atrasado|Retraso = atraso.
1|3|Gramática|Espero que usted ___ un buen viaje.|tiene;tenga;tendrá|tenga|Espero que pede subjuntivo.
1|3|Atendimento|Para oferecer ajuda formalmente:|¿En qué puedo ayudarle?;¿Qué quieres?;Espera ahí.|¿En qué puedo ayudarle?|Usa o tratamento formal.
1|4|Completar|Si tuviera tiempo, ___ (viajar, yo) más.||viajaría|Condicional após subjuntivo imperfeito.
1|4|Vocabulário|"Sin embargo" significa:|no entanto;sem embarque;portanto|no entanto|É um conector de contraste.
1|5|Gramática|Se ruega a los pasajeros que ___ sentados.|permanecen;permanezcan;permanecerán|permanezcan|Pedido formal com subjuntivo.
1|5|Interpretação|"No hay mal que por bien no venga" sugere que:|algo ruim pode trazer algo bom;tudo dá errado;é melhor não sair|algo ruim pode trazer algo bom|É um provérbio.
2|0|Vocabulário|Numa padaria em Paris, "pain" é:|pão;dor;pato|pão|Em francês, pain é pão.
2|0|Completar|J'___ vingt ans. (avoir)||ai|Idade usa o verbo avoir.
2|1|Gramática|Nous ___ deux valises.|avons;sommes;ont|avons|Avoir: nous avons.
2|1|Tradução|Traduza: A conta, por favor.||l'addition s'il vous plaît|L'addition é a conta.
2|2|Completar|Hier, j'___ pris l'avion.||ai|Passé composé com avoir.
2|2|Interpretação|"La boulangerie est fermée le lundi." A padaria:|não abre às segundas;só abre às segundas;fecha ao meio-dia|não abre às segundas|Fermée = fechada.
2|3|Gramática|Si j'avais le temps, je ___ à Lyon.|vais;irais;irai|irais|Si + imparfait pede conditionnel.
2|3|Atendimento|O hóspede diz que o quarto está barulhento. Responda:|Je peux vous proposer une autre chambre.;Ce n'est pas grave.;Revenez demain.|Je peux vous proposer une autre chambre.|Ofereça uma solução.
2|4|Completar|Il faut que vous ___ (être) à l'heure.||soyez|Subjonctif de être.
2|4|Vocabulário|"Avoir le cafard" quer dizer:|estar desanimado;ter baratas em casa;estar com pressa|estar desanimado|Expressão idiomática.
2|5|Gramática|Veuillez ___ vos ceintures.|attacher;attachez;attaché|attacher|Veuillez + infinitivo.
2|5|Interpretação|"Coûte que coûte" quer dizer:|a qualquer custo;muito barato;sem pressa|a qualquer custo|Expressão idiomática.
3|0|Vocabulário|"Bagaglio" significa:|bagagem;banheiro;bilhete|bagagem|Bagaglio = bagagem.
3|0|Completar|Un caffè, per ___. (por favor)||favore|Per favore = por favor.
3|1|Gramática|Mi ___ i viaggi.|piace;piacciono;piaccio|piacciono|Concorda com "i viaggi".
3|1|Tradução|Traduza: Quanto custa?||quanto costa|Costare = custar.
3|2|Completar|Ieri ___ arrivata in albergo. (eu)||sono|Arrivare usa essere.
3|2|Interpretação|"La camera è al terzo piano, senza ascensore." Você vai:|subir de escada;pegar o elevador;ficar no térreo|subir de escada|Senza ascensore = sem elevador.
3|3|Gramática|Domani ___ a Roma. (io, andare)|andrò;andavo;andai|andrò|Futuro semplice.
3|3|Atendimento|O cliente é alérgico a nozes. Pergunte com cuidado:|Ha altre allergie, signora?;Perché?;Mangi e basta.|Ha altre allergie, signora?|Confirme antes de servir.
3|4|Completar|Penso che il volo ___ (essere) pieno.||sia|Congiuntivo após penso che.
3|4|Vocabulário|"Magari!" em resposta a um convite indica:|quem dera;de jeito nenhum;já fui|quem dera|Expressa desejo.
3|5|Gramática|Se avessi saputo, ___ prima.|sarei partita;partivo;parto|sarei partita|Periodo ipotetico do passado.
3|5|Interpretação|"In bocca al lupo" serve para:|desejar boa sorte;avisar perigo;despedir-se à noite|desejar boa sorte|Expressão idiomática.
4|0|Cultura|A Libras é:|uma língua visual-espacial com gramática própria;português em gestos;um código universal|uma língua visual-espacial com gramática própria|Não é representação do português.
4|0|Cultura|Qual lei reconheceu a Libras como meio legal de comunicação?|Lei 10.436/2002;Lei 8.069/1990;Lei 9.503/1997|Lei 10.436/2002|É a lei de reconhecimento da Libras.
4|1|Vocabulário|Quando se usa o alfabeto manual?|Para soletrar nomes e termos;Para substituir todos os sinais;Apenas com crianças|Para soletrar nomes e termos|A datilologia complementa os sinais.
4|1|Cultura|O sinal pessoal serve para:|identificar alguém sem soletrar;indicar a idade;encerrar a conversa|identificar alguém sem soletrar|Costuma ser dado por pessoas surdas.
4|2|Situação|Para chamar a atenção de uma pessoa surda, é adequado:|tocar de leve no ombro ou acenar;gritar;segurar as mãos dela|tocar de leve no ombro ou acenar|Respeite o campo visual.
4|2|Situação|Durante a conversa, o ideal é:|manter contato visual;olhar para o lado;cobrir o rosto|manter contato visual|A informação é visual.
4|3|Estrutura|Qual é um parâmetro dos sinais?|Configuração de mãos;Volume da voz;Ortografia|Configuração de mãos|Também: ponto de articulação, movimento, orientação e expressões não manuais.
4|3|Estrutura|As expressões faciais:|têm função gramatical;são só enfeite;devem ser evitadas|têm função gramatical|Marcam, por exemplo, perguntas e negação.
4|4|Compreensão|Indicar pessoas no espaço e retomá-las apontando é:|uso gramatical do espaço;erro;soletração|uso gramatical do espaço|O espaço organiza referentes.
4|4|Situação|Ao não entender um sinal, o melhor é:|pedir para repetir ou explicar;fingir que entendeu;encerrar|pedir para repetir ou explicar|Faz parte da conversação.
4|5|Variação|A Libras:|tem variações regionais;é idêntica em todo o país;é igual à língua de sinais americana|tem variações regionais|Como toda língua natural.
4|5|Cultura|Identidade surda se relaciona com:|língua, experiência visual e comunidade;apenas o grau de audição;a leitura labial|língua, experiência visual e comunidade|É uma noção cultural e linguística.
`.trim().split('\n').map((x,id)=>{const[l,v,t,q,o,a,e]=x.split('|');return{id:l+'-'+v+'-'+q,l:+l,v:+v,t,q,o:o?o.split(';'):null,a,e}});
