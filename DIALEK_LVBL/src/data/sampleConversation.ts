import type { ConversationMessage } from "@/types/analysis";

export interface ConversationData {
  id: number;
  title: string;
  messages: ConversationMessage[];
}

export const conversations: ConversationData[] = [
  {
    id: 1,
    title: 'The "Animus" Project',
    messages: [
      {
        role: "user",
        content: "Bonjour. Ah oui... ce moment j'ai un projet qui sont sur le topic psychologie et Large Language Models. Alors... le projet s'appelle Animus et le projet c'est un projet qui sont fait du profil psychologie... utilisé LLMs. Donc on fait en une set questions... ou une conversation qui le LLM est demandé quelles questions avec le user... avec le user... I don't know how to say it... et... en fait c'est un replacement dans le chose \"Ocean framework\". Donc ce moment, c'est typical pour faire un questionnaire avec plusieurs choix et tu as un score ta psychologie avec 30 questions. Mais je pense que c'est plus bien pour avoir du data plus riche dans des réponses conversationnelles ou des réponses comme data journal. Donc ça c'est moi... mon... my take.",
      },
      {
        role: "tutor",
        content: "Salut Bobby, ça fait plaisir de te parler ! Alors, raconte-moi, qu'est-ce qui t'occupe en ce moment ? Tu travailles sur quelque chose d'intéressant ?",
      },
      {
        role: "user",
        content: "Euh... moi je suis un individual qui sont très intéressante avec psychologie... comme ça. Donc et j'ai étudié une cohort qui s'appelle Creative Computing. Donc c'était un... un mariage natural. Mais aussi je suis une personne qui sont faire beaucoup des pratiques journal... journaling... comment on dit en français. Et je pense que c'est très très bien pour se... pour te comprendre tes ton profil psychologie. Donc j'ai essayé servir des models LLMs pour plus... plus... plus connaître ma profil psychologie.",
      },
      {
        role: "tutor",
        content: "Ah, c'est fascinant ! La psychologie et les LLM... comment tu connectes ces deux domaines ? Je vois, c'est très ambitieux ! Donc vous menez une conversation pour permettre au LLM d'établir un profil... Et comment ça fonctionne d'un point de vue psychologique ?",
      },
      {
        role: "user",
        content: "Je voudrais créer un projet ou un système qui sont... qui sont objectif c'est aider moi de sortir dans les... les trous psychologie ou des trous anxiety qui j'ai... j'ai plusieurs fois devenu. Et pour me développer une interface ou une façon de regarde tous les progrès qui j'ai à fait. Parce que je pense que les progrès c'est par ici, par là-bas, c'est partout, mais c'est pas dans un place. Je voudrais un... un système qui a me montré tous les progrès et tous les... tous les choses qui sont attachés avec cette projet. Et les... les étudiants ont différents projets comment cette overlap comme ça.",
      },
      {
        role: "tutor",
        content: "Je vois, c'est très intéressant. Tu cherches donc à remplacer les questionnaires traditionnels par une collecte de données plus nuancée, en quelque sorte. C'est une bonne idée, pour avoir des données plus riches ? Qu'est-ce qui t'a initialement intéressé dans ce croisement des domaines ? C'est un objectif fascinant et très ambitieux. Si je comprends bien, ce système aurait pour objectif de t'aider à gérer ces moments de trous psychologiques — j'aime bien cette expression — et surtout, ça te permettrait de visualiser tes progrès, qui sont partout et nulle part à la fois. C'est ça ?",
      },
    ],
  },
  {
    id: 2,
    title: 'The "Dialect" Project',
    messages: [
      {
        role: "user",
        content: "Bonjour. Oui, ça va bien merci. Euh oui, je suis... je suis préparé pour conversation... converser... how do you say converse... converser... converser.",
      },
      {
        role: "tutor",
        content: "Ah, bonjour Bobby ! Comment ça va ce matin ? Prêt à discuter ? On va converser. Exactement. Tu as bien raison. Et de quoi t'as envie de parler aujourd'hui ? On peut revenir sur ton projet Animus si tu veux ?",
      },
      {
        role: "user",
        content: "Oui... je n'ai pas de préférence mais c'est possible pour revisiter le projet Animus. Alors... euh... j'ai dit la dernière fois que j'utilise un questionnaire plus open, avec des questions comme... comme des journal... pour gagner... how do you say to get... pour gagner des data plus riches qui questionne choix plusieurs. Euh... depuis le conversation dernière à cette conversation... j'ai pense que le projet Animus c'est... c'est important, mais j'ai focus plus dans les... les applications de cette projet. Pas de les projets psychologie comme ça mais les realisations qui le projet est me donné.",
      },
      {
        role: "tutor",
        content: "Je vois, c'est très intéressant de voir comment le Creative Computing peut se marier naturellement avec la psychologie. Pour ce qui est du \"journaling\", on appelle cela \"tenir un journal\" ou simplement \"avoir un journal\". Et c'est vrai que c'est une pratique très utile pour l'introspection et la connaissance de soi. Comment les LLM peuvent-ils, selon toi, enrichir ce processus ?",
      },
      {
        role: "user",
        content: "Donc j'ai décidé mettre plus de ma temps et mes efforts dans le projet Dialect parce que Dialect c'est un projet qui plus focus sur l'application de cette data. J'essaie étudier quel... quel progrès il y a pour faire un système adaptable. Et si je suis... si je suis successful... si ça marchait... si ça marchait bien... il y a plus de validation qui c'est possible pour faire un système adaptive euh... sur ma data psychologie. Est-ce que ça comprend ? Est-ce que ça make sense?",
      },
      {
        role: "tutor",
        content: "Je vois, tu t'intéresses plus aux cas d'utilisation et aux retombées concrètes. C'est intéressant ? Quelles sont les applications que tu explores en priorité ?",
      },
      {
        role: "user",
        content: "Oui merci. Euh... Alors, le projet Dialect c'est un projet qui sont focus sur me aide apprendre une langage, et cette langage c'est français. Et les architectes ou les projets c'est un projet qui utilise des agents LLM et plus important des modalités vocal ou des modalités conversation pour m'étude bien. Et en arrière dans le façon cette systeme.",
      },
      {
        role: "tutor",
        content: "Ah d'accord. Donc le projet Dialect se concentre sur ton apprentissage du français. C'est très intéressant. Et il utilise des agents LLM avec une approche plus conversationnelle, c'est bien ça ?",
      },
      {
        role: "user",
        content: "Oui, oui. Et en plus, il y a une... ou j'essaie créer une... une système qui sont adaptable. Donc il y a... comment dire... parce que je peux prendre le transcript de cette conversation et prend cette transcript et donner avec une autre agent qui sont taské avec regarde tous les... les erreurs et des comment... des erreurs comment et des plus... les parts plus forts pour moi ou des parts plus weak qui sont doit... qui sont je me dois étudier plus bien et prend cette information et donné avec vous, avec les agents conversationnelle. Et en plus, c'est une système qui sont adaptés avec moi et qui sont focus sur mes erreurs et prend des apprentissages plus bien et pas... pas dans un cercle qui sont pas... qui sont pas m'aide. Je ne sais pas comment expliquer mais je pense que tu as comprend avec ça.",
      },
      {
        role: "tutor",
        content: "C'est une très bonne approche. Se concentrer sur ses études est une façon de \"debugger\" le \"overthinking\" en quelque sorte. Et dans ces études, y a-t-il un domaine en particulier que tu trouves plus difficile à coder en français ?",
      },
    ],
  },
  {
    id: 3,
    title: 'Feedback Loops and "Zone Out"',
    messages: [
      {
        role: "user",
        content: "Bonjour. Oui, ça va bien merci. Oui, je suis... je suis préparé pour conversation.",
      },
      {
        role: "tutor",
        content: "Bonjour Bobby, ça va ? Tu as l'air en pleine énergie pour \"débugger\" ton français aujourd'hui, non ? On dirait que tu as des idées très précises sur comment architecturer ton apprentissage. Tu as réfléchi à de nouvelles méthodes depuis la dernière fois ?",
      },
      {
        role: "user",
        content: "Alors... tu es dit beaucoup et je ne comprends pas tout mais je pense que j'ai comprend plus que necessaire pour me réponds. Alors... euh... si il y a une erreur qui sont revenu... répété... euh... ce moment c'est juste une réalisation et ça fait une document pour les l'autres... pour les prochaines sessions. Mais je pense qu'il y a... il doit une... une autre session avec cette session conversationnelle qui sont avec une tuteur anglais-français, pas juste français, qui sont explique moi bien les erreurs et qu'est-ce qu'il y a pour dire en place et qu'est-ce que c'est mes erreurs pour cette erreur. Expliquer plus que juste me dit qu'est-ce qu'il y a en place. Tu as comprend ? Tu me comprends, ouais ?",
      },
      {
        role: "tutor",
        content: "J'ai repensé à notre discussion sur la boucle de rétroaction de ton système Dialect. C'était très intéressant. Si ton système détecte une erreur récurrente, comme par exemple le genre des mots, comment penses-tu qu'il devrait réagir pour aider, sans bloquer la conversation ?",
      },
      {
        role: "user",
        content: "Attends, est-ce que tu répéter ou explique plus plus ? Je... je... I zoned out. Comment dit zoned out en français ?",
      },
      {
        role: "tutor",
        content: "Ah, \"zone out\". On pourrait dire \"être dans la lune\", \"planer\" ou \"déconnecter\". Ça dépend un peu du contexte. Mais pour revenir à ton système, est-ce qu'il devrait prendre en compte ces moments de déconnexion, dans sa manière de corriger ?",
      },
      {
        role: "user",
        content: "Ouais... ouais je pense que c'est ça plus qu'autre chose. Ouais, alors... merci... \"dans la lune\"... j'aime beaucoup c'est comme I'm in the moon, ça c'est le translation anglais. Alors... euh... ce moment c'est pas explicite, il n'y a pas une process formel ce moment. Mais je pense que ça peut prend une forme différent. Donc pas conversationnelle mais dans une interface plus explicite le... comme une website, une application comme ça quand... qu'il y a des transcripts avec des erreurs est highlighted... et quand tu as clique sur ça ou quand tu as regarde les transcr... une interface... une interface pour explicite où... comment dire en français... pour interface avec des erreurs. Je voudrais une... une application ou une page qui sont fait facile pour me repérer qu'est-ce qu'il y a pour dire en place, qu'est-ce qu'il y a les mots, les grammaires correcte.",
      },
      {
        role: "tutor",
        content: "Je vois, tu veux approfondir tes études. C'est un bon objectif. Et comment ton projet Animus s'intègre-t-il là-dedans ? Bien sûr, je reformule. Dans ton projet de système Dialect, imaginons que tu remarques une erreur récurrente, comme par exemple le genre des mots. Est-ce que ton système devrait reformuler pour t'aider à améliorer ta grammaire ou penses-tu qu'il faudrait un mode d'apprentissage différent ?",
      },
      {
        role: "user",
        content: "Merci. Et qu'est-ce que tu comprends comme le... le système ? Tu as une... une document système contexte et il y a des instructions pour vous. Qu'est-ce que tu comprends avec cette instruction ? Est-ce que tu es conversationnelle dans une cette façon ? Ou est-ce que tu penses que tu dois une autre ?",
      },
      {
        role: "tutor",
        content: "Oui, je saisis l'idée. C'est comme une boucle de rétroaction mais plus explicite, plus didactique. Tu proposes presque un mode \"debug\" pour la langue, c'est ça ? On pourrait tout à fait en discuter dans une session dédiée. Mais pour ce projet plus conversationnel, si tu détectes une erreur récurrente de genre par exemple, comment penses-tu que le système devrait reformuler pour que tu améliores ta compréhension ?",
      },
    ],
  },
  {
    id: 4,
    title: "The Overthinker",
    messages: [
      {
        role: "user",
        content: "Bonjour. Oui, oui.",
      },
      {
        role: "tutor",
        content: "Bien sûr, on est là pour ça. Tu dois m'aider à explorer les méthodes d'apprentissage. C'est bien ça ? Revenons à ton système. Est-ce qu'il devrait proposer des parcours personnalisés selon les types d'erreurs comme le genre ou la grammaire ?",
      },
      {
        role: "user",
        content: "Alors... dis-moi plus... je voudrais apprendre français... tu... tu me... tu dois m'aide.",
      },
      {
        role: "tutor",
        content: "Plus pratique, je vois. C'est tout à fait logique. Parfois, on peut trop réfléchir à l'architecture et oublier de commencer par les premières lignes de code, n'est-ce pas ? Qu'est-ce qui te bloque pour commencer, pratiquement ?",
      },
      {
        role: "user",
        content: "Pas de méthodes nouvelles mais des... des façons qui je dois servir pour me... pour me achieve... pour me fait cette méthodes devenait vrai.",
      },
      {
        role: "tutor",
        content: "Je vois, tu es un \"overthinker\", comme on dit. Tu rumines beaucoup avant d'agir. C'est tout à fait ton profil. Comment on pourrait trouver une méthode plus efficace, comme tu dis, pour passer directement à la pratique sans trop planifier ?",
      },
      {
        role: "user",
        content: "Euh... oui et non. Moi je suis une... une person... un personne... une homme ? Non, un homme. Je suis un homme qui sont plus... plus pensement... euh comment dit overthinker en français ? Je suis un overthinker. Donc c'est plus... c'est une méthode plus efficace... comment on dit effective ? Une méthode plus effective pour me mettre plus important sur commencement. Pas dans mettre plan et des stages comme ça. Ça c'est une observation que j'ai fait sur ma même... sur moi.",
      },
      {
        role: "tutor",
        content: "C'est une très bonne analyse de système d'apprentissage. Tu parles donc d'une architecture globale, fondamentale, avec des objectifs communs : grammaire, vocabulaire, conversation. Et à l'intérieur de ce cadre, un parcours personnalisé qui s'adapte en fonction de tes erreurs. C'est un projet très analytique, je comprends. C'est un système qui irait plus loin que le simple feedback direct.",
      },
      {
        role: "user",
        content: "Alors je vraiment je ne sais pas. Je ne sais pas. Ce moment j'ai juste des focus sur mes études et mes apprentissages et ça c'est ça. Il n'y a pas plus pour penser dans cette chose. Penser dans cette chose c'est en place une... une façon de ruminer et pour... Attends je pense... je pense qu'est-ce que tu as dit moi. Pour... euh... perdu du temps. Ouais. Pour perdu du temps.",
      },
      {
        role: "tutor",
        content: "C'est intéressant. On dirait que tu es dans une phase de \"débuggage\" de ton processus. Comment tu pourrais simplifier certaines étapes pour gagner du temps, selon toi ?",
      },
      {
        role: "user",
        content: "Euh... Je pense que je n'ai pas un bloc. Cette... cette... cette stage... c'est cette stage et je pense que je... je dans une bon... bon place ce moment. Mais si je peux dire il y a un bloc, c'est un bloc technical. Donc toute stage prend moi plus temps qui je voudrais. Euh je dois mettre tous les plans en anglais et après je dois mettre en... en diagrams... comment on dit diagram... diagramme c'est un mot en français... et après je dois ideate avec une LLM et après je dois faire une test et comme ça comme ça. Mais c'est comme ça le stage.",
      },
      {
        role: "tutor",
        content: "Je vois, c'est très structuré. C'est comme une planification de projet avec plusieurs étapes. \"Stage\", on appelle ça une étape en français. Et les \"diagrams\" sont des diagrammes. C'est un bloc technique comme tu dis, qui prend peut-être plus de temps que prévu. C'est ça ?",
      },
      {
        role: "user",
        content: "Oui mais non aussi. Pour faire une maison, c'est plus que tu mettre le plan et le plan et le plan. Mais je pense que je fais trop de plans. C'est plus... c'est plus bien pour me faire une plan et je commence et après quand j'ai fini le stage 1, les étapes 1... l'aire là... l'aire là c'est il y a une... une possibilité pour faire l'étape 2. Parce que je pense que la plupart du temps, je fais les plans plus long qui... qui c'est nécessare.",
      },
      {
        role: "tutor",
        content: "C'est une très bonne conscience de tes propres patterns. Procrastiner, se dit exactement comme ça en français. Et \"waste time\" se traduit par \"perdre du temps\". C'est un équilibre constant à trouver entre la réflexion et l'action. Comment tu pourrais restreindre, comme tu dis, ces moments de rumination pour plus de productivité ?",
      },
    ],
  },
];
