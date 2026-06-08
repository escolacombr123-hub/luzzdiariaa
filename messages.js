/* Acervo de mensagens cristãs — versículos + reflexões */
const messages = [
  {
    verse: "Posso todas as coisas naquele que me fortalece.",
    reference: "Filipenses 4,13"
  },
  {
    verse: "O Senhor é o meu pastor; nada me faltará.",
    reference: "Salmos 23,1"
  },
  {
    verse: "Lança o teu cuidado sobre o Senhor, e ele te susterá.",
    reference: "Salmos 55,22"
  },
  {
    verse: "Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal, para vos dar o fim que esperais.",
    reference: "Jeremias 29,11"
  },
  {
    verse: "Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo.",
    reference: "Salmos 23,4"
  },
  {
    verse: "Buscai primeiro o Reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas.",
    reference: "Mateus 6,33"
  },
  {
    verse: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",
    reference: "Mateus 11,28"
  },
  {
    verse: "O choro pode durar uma noite, mas a alegria vem pela manhã.",
    reference: "Salmos 30,5"
  },
  {
    verse: "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus.",
    reference: "Isaías 41,10"
  },
  {
    verse: "Tudo tem o seu tempo determinado, e há tempo para todo o propósito debaixo do céu.",
    reference: "Eclesiastes 3,1"
  },
  {
    verse: "Bem-aventurados os que choram, porque eles serão consolados.",
    reference: "Mateus 5,4"
  },
  {
    verse: "Aquietai-vos, e sabei que eu sou Deus.",
    reference: "Salmos 46,10"
  },

    {
      verse: "Não é a grandeza dos trabalhos, mas a grandeza do esforço que será recompensada. O que se faz por amor não é pequeno, ó meu Jesus, visto que o Vosso olhar tudo vê.",
      reference: "Santa Faustina Kowalska"
    },

    {
      verse: "Não há pecado que a misericórdia de Deus não possa alcançar",
      reference: "São Pio de Pietrelcina"
    },

    {
      verse: "O Senhor nos espera com os braços abertos de Pai. Ele nunca rejeita um coração arrependido.",
      reference: "São Josemaria Escrivá"
    },

    {
      verse: "A tristeza é o olhar voltado para si; a felicidade é o olhar voltado para Jesus.",
      reference: "São Carlo Acutis"
    },

    {
      verse:"A vida só tem sentido se você se consome pelo outro.",
      reference: "Serva de Deus Chiara Corbella Petrillo"
    },

    {
      verse:"O segredo da felicidade é viver momento a momento, e agradecer ao Senhor por tudo aquilo que em sua bondade nos manda dia a dia.",
      reference: "Santa Gianna Beretta Molla"
    },

    {
      verse: "Faz poucos propósitos. Faz propósitos concretos. E cumpre-os com a ajuda de Deus.",
      reference: "São Josemaria Escrivá"
    },

    {
      verse: "Não há amor sem sacrifício.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Que ninguém chegue a você sem sair melhor e mais feliz.",
      reference: "Madre Teresa de Calcutá"
    },

    {
      verse: "O maior prêmio é conhecer Jesus pessoalmente.",
      reference: "Madre Teresa de Calcutá"
    },

    {
      verse: "A oração é simplesmente conversar com Deus.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Minha filha, não ignore meu apelo. Desejo a salvação de almas.",
      reference: "Mensagem de Jesus a Santa Faustina"
    },

    {
      verse: "Uma vida sem finalidade é uma vida sem fruto.",
      reference: "Santo Tomás de Aquino"
    },

    {
      verse: "O primeiro dever de um cristão é conhecer a si mesmo.",
      reference: "Santo Agostinho"
    },

    {
      verse: "Ama-me como sou.",
      reference: "São Francisco de Assis"
    },

    {
      verse: "Comece aonde você está. Use o que você tem. Faça o que você pode.",
      reference: "Santo Agostinho"
    },

    {
      verse: "A verdadeira pobreza é aquela que não se conhece assim.",
      reference: "São Francisco de Assis"
    },

    {
      verse: "A alma que busca a Deus não possui nem tempo nem vontade para nada mais.",
      reference: "São João da Cruz"
    },

    {
      verse: "Deus nunca nos pede mais do que podemos dar.",
      reference: "Santa Rosa de Lima"
    },

    {
      verse: "A oração é o alimento da alma.",
      reference: "São Bento"
    },

    {
      verse: "O caminho para Deus é simples: através do coração de uma criança.",
      reference: "Santa Margarida Maria Alacoque"
    },

    {
      verse: "Nós plantamos as sementes, Deus faz crescer.",
      reference: "Santo Inácio de Loyola"
    },

    {
      verse: "A santidade não consiste em fazer coisas extraordinárias, mas em fazer coisas ordinárias extraordinariamente bem.",
      reference: "São Josemaria Escrivá"
    },

    {
      verse: "Vença a si mesmo e você terá vencido o maior inimigo.",
      reference: "Santo Agostinho"
    },

    {
      verse: "A virtude não é conquistada em um dia, mas construída pacientemente, dia após dia.",
      reference: "Santo Tomás de Aquino"
    },

    {
      verse: "Tudo o que você faz, faça com amor.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Que Cristo nasça em seus corações.",
      reference: "São Paulo"
    },

    {
      verse: "A paciência é a virtude dos fortes.",
      reference: "Santo Agostinho"
    },

    {
      verse: "O silêncio é a linguagem de Deus; tudo o mais é tradução ruim.",
      reference: "São João da Cruz"
    },

    {
      verse: "Cada dia nos é dado como um novo começo.",
      reference: "Madre Teresa de Calcutá"
    },

    {
      verse: "Seja em paz com todos e em conflito com seus próprios vícios.",
      reference: "Santo Agostinho"
    },

    {
      verse: "Um pequeno ato praticado diariamente é bem maior que um grande ato deixado para depois.",
      reference: "São Josemaria Escrivá"
    },

    {
      verse: "Deus não vê o tamanho das ações, mas o amor com o qual são feitas.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "A verdade vos libertará.",
      reference: "Jesus em João 8,32"
    },

    {
      verse: "Não julgue o dia ou sua vida pelo colheita, mas pelas sementes que você plantou.",
      reference: "Robert Louis Stevenson (inspiração cristã)"
    },

    {
      verse: "Quem ama espera.",
      reference: "São Paulo em 1 Coríntios 13"
    },

    {
      verse: "Levanta-te, caminha, não tenhas medo.",
      reference: "Jesus ressuscitado"
    },

    {
      verse: "A correção amorosa é maior que o elogio falso.",
      reference: "Santo Agostinho"
    },

    {
      verse: "Você é capaz de muito mais do que imagina.",
      reference: "Inspiração dos santos"
    },

    {
      verse: "Perdoe como quer ser perdoado.",
      reference: "Jesus em Mateus 7,12"
    },

    {
      verse: "A esperança não decepciona porque o amor de Deus foi derramado em nossos corações.",
      reference: "São Paulo em Romanos 5,5"
    },

    {
      verse: "Faça o bem e deixe de lado a vaidade de ser reconhecido.",
      reference: "São Francisco de Assis"
    },

    {
      verse: "Viver é escolher. E escolher é morrer para outras possibilidades.",
      reference: "Santo Agostinho"
    },

    {
      verse: "Não é pelo medo que se segue a Deus, mas pelo amor.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Confia de todo o teu coração no Senhor, e não te estribes na tua própria prudência.",
      reference: "Provérbios 3,5"
    },

    {
      verse: "O ódio suscita discórdias, mas o amor cobre todas as ofensas.",
      reference: "Provérbios 10,12"
    },

    {
      verse: "As misericórdias do Senhor são a causa de não sermos consumidos, porque os seus bens não tiveram fim.",
      reference: "Lamentações 3,22"
    },

    {
      verse: "Tu amas tudo o que existe, e não odeias coisa alguma do que fizeste.",
      reference: "Sabedoria 11,24"
    },

    {
      verse: "O começo da sabedoria é o temor do Senhor.",
      reference: "Sabedoria 1,14"
    },

    {
      verse: "Honra a teu pai e a tua mãe, para que te vá bem, e vivas muito tempo sobre a terra.",
      reference: "Efésios 6,2-3"
    },

    {
      verse: "Basta-te a minha graça, porque a virtude se aperfeiçoa na fraqueza.",
      reference: "2 Coríntios 12,9"
    },

    {
      verse: "Meus irmãos, tende por sumo gozo quando cairdes em várias tentações.",
      reference: "Tiago 1,2"
    },

    {
      verse: "A paz de Cristo presida em vossos corações, pois para ela fostes chamados num só corpo.",
      reference: "Colossenses 3,15"
    },

    {
      verse: "Amados, amemos uns aos outros, porque o amor é de Deus.",
      reference: "1 João 4,7"
    },

    {
      verse: "Eis que estou à porta e bato; se alguém ouve a minha voz e me abre a porta, entrarei em sua casa e cearei com ele, e ele comigo.",
      reference: "Apocalipse 3,20"
    },

     {
      verse: "Nunca é tarde demais para mudar a direção da sua vida. Sempre haverá um nova rota ou uma nova chance de recomeço.",
      reference: "Santa Rita de Cássia"
    },

    {
      verse: "Bienaventurados os puros de coração, porque eles verão a Deus.",
      reference: "Mateus 5,8"
    },

     {
      verse: "A batalha contra o pecado é a única batalha na qual vence aquele que foge.",
      reference: "São Felipe Neri"
    },

    {
      verse: "Bem-aventurados os que têm fome e sede de justiça, porque serão fartos.",
      reference: "Mateus 5,6"
    },

     {
      verse: "jesus não exige de nós grandes ações, mas simplesmente entrega e gratidão.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Bem-aventurados os misericordiosos, porque alcançarão misericórdia.",
      reference: "Mateus 5,7"
    },

    {
      verse: "Bem-aventurados os que sofrem perseguição por causa da justiça, porque deles é o Reino dos Céus.",
      reference: "Mateus 5,10"
    },


    {
      verse: "Há algo santo, divino. Escondido nas coisas mais comuns.",
      reference: "São Josemaria Escrivá"
    },



    {
      verse: "Amar-te-ás ao Senhor teu Deus de todo o teu coração, de toda a tua alma, e de todo o teu entendimento.",
      reference: "Mateus 22,37"
    },

    {
      verse: "Amarás o teu próximo como a ti mesmo.",
      reference: "Mateus 22,39"
    },

    {
      verse: "Em verdade vos digo que, se não vos converterdes e vos não fizerdes como criancinhas, de modo algum entrareis no Reino dos Céus.",
      reference: "Mateus 18,3"
    },

    {
      verse: "Ninguém sabe o que Deus faria de nós, se não opuséssemos tantos obstáculos à sua graça.",
      reference: "Santo Inacío de Loyola"
    },


    {
      verse: "Pedis e não recebeis, porque pedis mal, para o gastardes em vossos deleites.",
      reference: "Tiago 4,3"
    },

    {
      verse: "Deus não me chamou para ser um sucesso, mas para ser fiel.",
      reference: "Santa Teresa de Calcutá"
    },

    {
      verse: "Toda a boa dádiva e todo o dom perfeito vêm do alto, descendo do Pai das luzes.",
      reference: "Tiago 1,17"
    },

    {
      verse: "Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados, e nos purificar de toda a injustiça.",
      reference: "1 João 1,9"
    },


    {
      verse: "A vida é breve; após a morte não há méritos. Agora é o tempo de tornar-se santo!.",
      reference: "São Maximiliano Kolbe"
    },

    {
      verse: "Porque Deus é amor.",
      reference: "1 João 4,8"
    },

    {
      verse: "Não há medo no amor; antes o perfeito amor lança fora o medo.",
      reference: "1 João 4,18"
    },

    {
      verse: "Bem-aventurados os que leem e os que ouvem as palavras desta profecia.",
      reference: "Apocalipse 1,3"
    },

    {
      verse: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei. Tomai sobre vós o meu jugo, e aprendei de mim, que sou manso e humilde de coração; e encontrareis descanso para as vossas almas.",
      reference: "Mateus 11,28-29"
    },

    {
      verse: "Mudar custa, lutar cansa. Continue, não tenha medo!",
      reference: "Serva de Deus Irmã Clare Crockett"
    },

    {
      verse: "A força dos filhos de Deus está em confiar.",
      reference: "Isaías 30,15"
    },

    {
      verse: "Quando sentires que já não serve pra nada, lembra-te que ainda podes ser santo!.",
      reference: "Santo Agostinho"
    },


    {
      verse: "Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal.",
      reference: "Jeremias 29,11"
    },

    {
      verse: "Encomenda ao Senhor todas as tuas obras, e os teus desígnios se firmarão.",
      reference: "Provérbios 16,3"
    },

    {
      verse: "O caminho do justo é como a luz brilhante, que vai aumentando até ser dia perfeito.",
      reference: "Provérbios 4,18"
    },

    {
      verse: "Quando uma alma começa a saborear Jesus, perde necessariamente o gosto do mundo.",
      reference: "São Bernardino de Sena"
    },

    {
      verse: "A esperança do justo é alegria, mas a expectativa do ímpio é ira.",
      reference: "Provérbios 10,28"
    },

    {
      verse: "Se todos soubessem como Jesus é belo, como é amável, não procurariam senão o seu amor. Nosso coração é feito para amar uma só coisa: nosso grande Deus",
      reference: "Santa Gemma Galgani"
    },
    
    {
      verse: "O coração do prudente é a sua casa de entendimento.",
      reference: "Provérbios 14,33"
    },

    {
      verse: "Melhor é um pequeno que tens que ter grandes riquezas sem justiça.",
      reference: "Provérbios 16,8"
    },

    {
      verse: "Responder o chamado de Deus é sempre uma aventura, mas vale a pena correr o risco.",
      reference: "Santa Edith Stein"
    },

    {
      verse: "Rejeita a insensatez e viverás; caminha pela senda da inteligência.",
      reference: "Provérbios 9,6"
    },

    {
      verse: "Ouve, filho meu, a instrução de teu pai, e não deixes o ensinamento de tua mãe.",
      reference: "Provérbios 1,8"
    },

    {
      verse: "A coroa da sabedoria é o temor do Senhor.",
      reference: "Provérbios 14,27"
    },

    {
      verse: "Há mais alegria em dar do que em receber.",
      reference: "Atos 20,35"
    },

    {
      verse: "Portanto, tudo quanto vós quereis que os homens vos façam, fazei-o também a eles.",
      reference: "Mateus 7,12"
    },

    {
      verse: "A tristeza não terá lugar no coração de quem ama a vontade de Deus.",
      reference: "Santa Faustina Kowalska"
    },

    {
      verse: "Não matarás, não cometerás adultério, não furtarás, não dirás falso testemunho.",
      reference: "Êxodo 20,13-16"
    },

    {
      verse: "Honra teu pai e tua mãe, para que se prolonguem os teus dias na terra que o Senhor teu Deus te dá.",
      reference: "Êxodo 20,12"
    },

    {
      verse: "O Senhor é compassivo e gracioso, lento em iras e cheio de benevolência.",
      reference: "Salmos 103,8"
    },

    {
      verse: "Louvarei ao Senhor com todo o coração, e farei-o saber na multidão do seu povo.",
      reference: "Salmos 111,1"
    },

    {
      verse: "Bem-aventurado aquele que tem cuidado do pobre; o Senhor o livrará no dia da angústia.",
      reference: "Salmos 41,1"
    },

    {
      verse: "A boca do sábio é a fonte da vida.",
      reference: "Provérbios 10,11"
    },

    {
      verse: "O que cultiva a terra terá pão em abundância.",
      reference: "Provérbios 12,11"
    },

    {
      verse: "O trabalho das mãos do diligente enriquecerá.",
      reference: "Provérbios 10,4"
    },

    {
      verse: "Melhor é a humildade com o temor do Senhor do que as riquezas com a soberba.",
      reference: "Provérbios 15,33"
    },

    {
      verse: "O Senhor é a minha luz e a minha salvação; de quem terei medo?",
      reference: "Salmos 27,1"
    },

    {
      verse: "Espera no Senhor; tem bom ânimo, e ele fortalecerá o teu coração. Espera, pois, no Senhor.",
      reference: "Salmos 27,14"
    },

    {
      verse: "Ensina-nos a contar os nossos dias, para que nosso coração alcance a sabedoria.",
      reference: "Salmos 90,12"
    },

    {
      verse: "Senhor, faze-me conhecer o meu fim, e qual é a medida dos meus dias, para que eu saiba quão frágil sou.",
      reference: "Salmos 39,4"
    },

    {
      verse: "É tão bom ter mãe que Deus também quis ter uma.",
      reference: "Monsenhor Jonas Abib"
    },

    {
      verse: "Não temas, pois eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, sim, te ajudo, e te sustenho com a destra da minha justiça.",
      reference: "Isaías 41,10"
    },

    {
      verse: "Ainda que ande pela valle da sombra da morte, não temerei mal algum, porque tu estás comigo.",
      reference: "Salmos 23,4"
    },

    {
      verse: "Enche-te de alegria no Senhor; e o Senhor vos tornará prósperos.",
      reference: "Provérbios 12,25"
    },

    {
      verse: "Se Deus é por nós, quem será contra nós?",
      reference: "Romanos 8,31"
    },

    {
      verse: "Ou somos de Deus ou somos do demônio: nao há meio termo .",
      reference: "Venerável Lúcia"
    },

    {
      verse: "Nada podemos tirar deste mundo, e nada levaremos. Tendo alimento e vestuário, estejamos com isso contentes.",
      reference: "1 Timóteo 6,7-8"
    },

      {
        verse: "A raiz de todos os males é o amor do dinheiro; e algumas pessoas, cobiçando-o, se desviaram da fé.",
        reference: "1 Timóteo 6,10"
      },

    {
      verse: "Se os homens soubessem o que é a eternidade, fariam tudo para mudar de vida.",
      reference: "Santa Jacinta Marto"
    },

    {
      verse: "Riquezas e honra estão comigo, sim, riquezas duráveis e justiça.",
      reference: "Provérbios 8,18"
    },

    {
      verse: "Instrui ao menino no caminho em que deve andar; e até quando envelhecer não se desviará dele.",
      reference: "Provérbios 22,6"
    },

    {
      verse: "O filho sábio ouve a instrução de seu pai.",
      reference: "Provérbios 13,1"
    },

    {
      verse: "Entrega teu caminho ao Senhor, confia nele, e ele agirá.",
      reference: "Salmo 37,5"
    },

    {
      verse: "Defende o que é certo, mesmo que isso signifique estar sozinho.",
      reference: "Santa Joana D'Arc"
    },

    {
      verse: "A medida do amor é amar sem medida.",
      reference: "Santo Agostinho"
    },

    {
      verse: "Não tenhais medo! Abri, antes, escancarai as portas a Cristo.",
      reference: "São João Paulo II"
    },

    {
      verse: "Quem permanece no amor permanece em Deus, e Deus nele.",
      reference: "1 João 4,16"
    },

    {
      verse: "Comece fazendo o que é necessário, depois o que é possível, e logo estarás fazendo o impossível.",
      reference: "São Francisco de Assis"
    },

    {
      verse: "A oração é a melhor arma que temos; é a chave do coração de Deus.",
      reference: "São Padre Pio"
    },

    {
      verse: "Felizes os que promovem a paz, porque serão chamados filhos de Deus.",
      reference: "Mateus 5,9"
    },

    {
      verse: "Deus ama a quem dá com alegria.",
      reference: "2 Coríntios 9,7"
    },

    {
      verse: "Não basta amar; é preciso demonstrá-lo.",
      reference: "Santa Teresinha do Menino Jesus"
    },

    {
      verse: "Quem reza se salva; quem não reza se condena.",
      reference: "Santo Afonso Maria de Ligório"
    },

    {
      verse: "O amor tudo desculpa, tudo crê, tudo espera, tudo suporta.",
      reference: "1 Coríntios 13,7"
    },

    {
      verse: "Faça de cada pequeno sacrifício uma oferta de amor a Deus.",
      reference: "Santa Teresa de Calcutá"
    },

    {
      verse: "A paciência tudo alcança. Quem tem Deus nada lhe falta.",
      reference: "Santa Teresa de Ávila"
    },

    {
      verse: "O Senhor está perto dos que têm o coração ferido.",
      reference: "Salmo 34,19"
    },

    {
      verse: "A batalha contra o pecado é a unica batalha na qual vence quem foge.",
      reference: "São Felipe Neri"
    },

    {
      verse: "Brilhe a vossa luz diante dos homens.",
      reference: "Mateus 5,16"
    },

    {
      verse: "Prefiro o paraíso pelo paraíso, mas sobretudo porque nele Deus está.",
      reference: "São João Maria Vianney"
    },

    {
      verse: "Jesus, eu confio em Vós.",
      reference: "Santa Faustina Kowalska"
    },

    {
      verse: "Nunca é tarde demais para mudar a direção da sua vida. Sempre haverá um nova rota ou uma nova chance de recomeço.",
      reference: "Santa Rita de Cássia"
    },

    {
      verse: "Pode uma mulher esquecer-se daquele que amamenta? Não ter ternura pelo fruto de suas entranhas? E mesmo que ela o esquecesse, eu não te esquecerei nunca.",
      reference: "Isaías 49,15"
    }
]

