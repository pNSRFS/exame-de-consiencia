/* Perguntas do exame de consciência, agrupadas por mandamento.
   Cada item é [id, texto]. Não mude os ids: é por eles que as marcações ficam salvas.
   Itens adicionais incluídos: IDs 102 a 132. */
var SECOES = [
  {
    num: '1º',
    titulo: 'Amar a Deus sobre todas as coisas',
    itens: [
      [1, 'Frequentei outras religiões ou seitas?'],
      [2, 'Acreditei em horóscopos, tarôs, búzios, sortilégios etc?'],
      [3, 'Duvidei de alguma verdade da fé, perdi a fé em Deus?'],
      [4, 'Tive vergonha de demonstrar minha fé católica?'],
      [5, 'Li algum tipo de literatura contra a fé católica?'],
      [6, 'Neguei a existência de Deus?'],
      [7, 'Blasfemei contra Deus?'],
      [8, 'Deixei de rezar por muito tempo?'],
      [102, 'Coloquei alguma pessoa, relacionamento, dinheiro ou trabalho acima de Deus?'],
      [103, 'Desconfiei da providência divina em momentos difíceis?'],
      [104, 'Desesperei da misericórdia de Deus, achando que Ele não poderia me perdoar?'],
      [105, 'Deixei de buscar a Deus por comodismo ou falta de interesse?']
    ]
  },
  {
    num: '2º',
    titulo: 'Não tomar seu santo nome em vão',
    itens: [
      [9, 'Falei o nome de Deus sem respeito?'],
      [10, 'Jurei por Deus, jurei falso?'],
      [11, 'Disse palavras injuriosas contra Deus?'],
      [12, 'Usei o nome de Deus em piadas ou de forma irreverente?'],
      [13, 'Cantei músicas blasfemas?'],
      [14, 'Zombei da Igreja, das cerimônias religiosas ou dos seus representantes?'],
      [15, 'Roguei pragas a alguém?'],
      [16, 'Contei piadas em que Deus foi o personagem e ri?'],
      [106, 'Fiz promessas a Deus e não tive intenção de cumpri-las?'],
      [107, 'Usei objetos, imagens ou símbolos religiosos de maneira desrespeitosa?'],
      [108, 'Fiz juramentos desnecessários ou irresponsáveis?']
    ]
  },
  {
    num: '3º',
    titulo: 'Guardar domingos e festas',
    itens: [
      [17, 'Faltei à santa Missa aos domingos e dias de preceito?'],
      [18, 'Cheguei tarde à santa Missa, por culpa própria?'],
      [19, 'Fiquei fora da igreja ou não prestei atenção?'],
      [20, 'Deixei de guardar o jejum e a abstinência de carne nos dias prescritos pela Igreja?'],
      [21, 'Por minha culpa, rezei mal, conversei na igreja?'],
      [22, 'Deixei de fazer a Páscoa (confissão e comunhão)?'],
      [23, 'Trabalhei sem necessidade em dias santos?'],
      [24, 'Não descansei adequadamente no domingo?'],
      [25, 'Me visto ou já me vesti com roupas indecentes para a santa Missa?'],
      [36, 'Recebi a sagrada comunhão tendo algum pecado grave não confessado?'],
      [109, 'Deixei de incentivar minha família a participar da vida religiosa?']
    ]
  },
  {
    num: '4º',
    titulo: 'Honrar pai e mãe',
    itens: [
      [26, 'Desobedeci, fui malcriado, xinguei meus pais?'],
      [27, 'Desobedeci autoridades (civis e/ou religiosas) ou superiores?'],
      [28, 'Entristeci, de alguma forma, meus pais?'],
      [30, 'Obedeci-lhes em coisas contrárias à lei de Deus?'],
      [31, 'Ofendi gravemente meus irmãos ou outras pessoas?'],
      [32, 'Tratei mal minha esposa (meu esposo)?'],
      [33, 'Fui negligente com meus filhos?'],
      [34, 'Não dei bom exemplo para minha família?'],
      [110, 'Deixei de cuidar dos meus pais quando precisavam de mim?'],
      [111, 'Fui ingrato com aqueles que cuidaram de mim?'],
      [112, 'Deixei de cumprir minhas responsabilidades familiares?'],
      [113, 'Falhei na educação moral e religiosa dos meus filhos?']
    ]
  },
  {
    num: '5º',
    titulo: 'Não matar',
    itens: [
      [37, 'Fui violento fisicamente com alguém?'],
      [38, 'Causei dano a alguém com minhas ações?'],
      [39, 'Tive ódio?'],
      [29, 'Desejei mal a alguém?'],
      [40, 'Recusei perdão a quem me pediu?'],
      [41, 'Ensinei alguém a praticar algum pecado?'],
      [42, 'Desejei a morte para mim ou para outros?'],
      [43, 'Seduzi alguém ao pecado?'],
      [44, 'Defendi/fiz o aborto?'],
      [45, 'Desejei guerra, ou me entusiasmei por ela?'],
      [114, 'Pratiquei bullying ou humilhei alguém repetidamente?'],
      [115, 'Incentivei alguém a se machucar ou prejudicar a própria vida?'],
      [116, 'Fui indiferente ao sofrimento de alguém quando poderia ajudar?'],
      [117, 'Guardei ressentimento e desejei vingança?'],
      [118, 'Causei escândalo, levando alguém a pecar pelo meu exemplo?']
    ]
  },
  {
    num: '6º e 9º',
    titulo: 'Não pecar contra a castidade e não cobiçar a mulher (ou o marido) do próximo',
    itens: [
      [46, 'Provoquei alguém a fazer atos indecentes comigo?'],
      [47, 'Namorei só para me aproveitar?'],
      [48, 'Usei meios imorais para "controlar" a gravidez (pílulas, DIU, ligadura de trompas, vasectomia, preservativos)?'],
      [49, 'Traí, ainda que por pensamentos ou desejos, minha esposa (meu esposo)?'],
      [50, 'Fiquei vendo vídeos, fotos, revistas ou sites pornográficos?'],
      [51, 'Vivo a vida sexual antes do casamento, fora do plano de Deus?'],
      [52, 'Utilizei-me de animais para me satisfazer sexualmente?'],
      [53, 'Me envergonhei da minha virgindade, rejeitando-a?'],
      [54, 'Zombei da virgindade de alguém?'],
      [55, 'Aprovo a prostituição?'],
      [56, 'Fiz intriga para acabar namoros ou casamentos que eu não aprovava, ou cobiçava?'],
      [57, 'Me masturbei?'],
      [58, 'Faço ou aprovo o sexo sem o matrimônio ou fora do matrimônio?'],
      [59, 'Acaso me divirto observando na rua o corpo das pessoas, e fazendo gracejos com elas, ou em conversas indecentes sobre as pessoas que passam?'],
      [60, 'Tenho me vestido de maneira sensual?'],
      [61, 'Fui infiel ao meu cônjuge em pensamentos?'],
      [62, 'Abracei ou toquei alguém com intenções impuras?'],
      [64, 'Aprovo a poligamia?'],
      [66, 'Já pensei, pratiquei ou pratico o incesto?'],
      [119, 'Enviei ou compartilhei conteúdos íntimos ou sexualmente explícitos?'],
      [120, 'Desrespeitei a dignidade de alguém por meio de comentários ou atitudes sexuais?'],
      [121, 'Incentivei outras pessoas a praticarem atos contrários à castidade?'],
      [122, 'Usei alguém para satisfazer meus desejos, sem respeitar sua dignidade?']
    ]
  },
  {
    num: '7º e 10º',
    titulo: 'Não roubar e não cobiçar as coisas alheias',
    itens: [
      [67, 'Roubei?'],
      [68, 'Fui ganancioso?'],
      [69, 'Usei o trabalho dos outros sem pagar?'],
      [70, 'Enganei alguém para obter vantagem financeira?'],
      [71, 'Prejudiquei alguém ou tive desejo de prejudicar?'],
      [72, 'Fiz dívidas desnecessárias à subsistência?'],
      [73, 'Comprei bebidas ou cigarros a fiado, sem ter como pagar?'],
      [74, 'Gastei meu salário com outras coisas, faltando em casa para a comida?'],
      [75, 'Deixei de devolver algo que não me pertence?'],
      [76, 'Fui egoísta com meus bens?'],
      [77, 'Tive vício (videogame, celular, jogo, etc.)?'],
      [78, 'Fui materialista?'],
      [79, 'Invejei as posses alheias?'],
      [84, 'Tenho ciúmes dos outros?'],
      [80, 'Desejei o que não era meu?'],
      [81, 'Fui guloso?'],
      [82, 'Roubei de Deus o dinheiro que devia dar a Ele para o sustento da igreja?'],
      [83, 'Deixei de pagar com justiça os meus empregados?'],
      [123, 'Soneguei impostos ou agi desonestamente com dinheiro?'],
      [124, 'Danifiquei intencionalmente bens de outras pessoas?'],
      [125, 'Fui desonesto no trabalho ou nos estudos?'],
      [126, 'Retive injustamente dinheiro ou bens que pertenciam a outra pessoa?'],
      [127, 'Deixei de ajudar pessoas necessitadas quando poderia fazê-lo?']
    ]
  },
  {
    num: '8º',
    titulo: 'Não mentir',
    itens: [
      [85, 'Menti?'],
      [86, 'Pensei mal, falei mal dos outros?'],
      [87, 'Fiz fofocas?'],
      [88, 'Ofendi alguém com palavras pesadas?'],
      [89, 'Disse mentiras sobre alguém?'],
      [90, 'Acusei alguém injustamente?'],
      [91, 'Exagerei ou inventei qualidades para ganhar um emprego ou subir no emprego?'],
      [92, 'Prejudiquei alguém com minhas palavras?'],
      [93, 'Fiz alguém perder o emprego?'],
      [94, 'Fiz juízo errado das pessoas?'],
      [95, 'Duvidei da honestidade de alguém?'],
      [96, 'Acusei algum mendigo ou pedinte de desonestidade?'],
      [97, 'Revelei faltas ocultas dos outros?'],
      [98, 'Ridicularizei ou humilhei alguém na frente dos outros?'],
      [99, 'Fui fingido?'],
      [100, 'Digo aos outros que sou católico, mas não frequento a Igreja?'],
      [101, 'Caluniei e/ou falei mal dos sacerdotes e religiosos?'],
      [128, 'Espalhei informações sem saber se eram verdadeiras?'],
      [129, 'Revelei segredos que alguém confiou a mim?'],
      [130, 'Fui injusto ao julgar alguém sem conhecer os fatos?'],
      [131, 'Fiquei em silêncio diante de uma injustiça quando tinha responsabilidade de falar?'],
      [132, 'Usei elogios falsos para conseguir vantagens?']
    ]
  }
];

/* Guarda as marcações e as anotações no próprio aparelho (localStorage).
   Se o navegador bloquear o armazenamento, funciona só até fechar a página. */
var Exame = (function () {
  var CHAVE = 'exame-consciencia:v2';
  var memoria = { marcados: [], notas: '' };

  function ler() {
    try {
      var bruto = localStorage.getItem(CHAVE);
      if (bruto) {
        var dados = JSON.parse(bruto);
        return {
          marcados: Array.isArray(dados.marcados) ? dados.marcados : [],
          notas: typeof dados.notas === 'string' ? dados.notas : ''
        };
      }
    } catch (e) {}
    return memoria;
  }

  function gravar(dados) {
    memoria = dados;
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) {}
  }

  return {
    lerMarcados: function () { return new Set(ler().marcados); },
    salvarMarcados: function (conjunto) {
      var d = ler();
      d.marcados = Array.from(conjunto);
      gravar(d);
    },
    lerNotas: function () { return ler().notas; },
    salvarNotas: function (texto) {
      var d = ler();
      d.notas = texto;
      gravar(d);
    }
  };
})();
