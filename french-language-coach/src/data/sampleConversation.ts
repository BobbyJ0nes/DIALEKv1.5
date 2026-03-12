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
        content: "Bonjour. Ah oui... ce moment j'ai un projet qui sont sur le topic psychologie et Large Language Models. Alors... le projet s'appelle Animus et le projet c'est un projet qui sont fait du profil psychologie... utilisÃ© LLMs. Donc on fait en une set questions... ou une conversation qui le LLM est demandÃ© quelles questions avec le user... avec le user... I don't know how to say it... et... en fait c'est un replacement dans le chose \"Ocean framework\". Donc ce moment, c'est typical pour faire un questionnaire avec plusieurs choix et tu as un score ta psychologie avec 30 questions. Mais je pense que c'est plus bien pour avoir du data plus riche dans des rÃ©ponses conversationnelles ou des rÃ©ponses comme data journal. Donc Ã§a c'est moi... mon... my take.",
      },
      {
        role: "tutor",
        content: "Salut Bobby, Ã§a fait plaisir de te parler ! Alors, raconte-moi, qu'est-ce qui t'occupe en ce moment ? Tu travailles sur quelque chose d'intÃ©ressant ?",
      },
      {
        role: "user",
        content: "Euh... moi je suis un individual qui sont trÃ¨s intÃ©ressante avec psychologie... comme Ã§a. Donc et j'ai Ã©tudiÃ© une cohort qui s'appelle Creative Computing. Donc c'Ã©tait un... un mariage natural. Mais aussi je suis une personne qui sont faire beaucoup des pratiques journal... journaling... comment on dit en franÃ§ais. Et je pense que c'est trÃ¨s trÃ¨s bien pour se... pour te comprendre tes ton profil psychologie. Donc j'ai essayÃ© servir des models LLMs pour plus... plus... plus connaÃ®tre ma profil psychologie.",
      },
      {
        role: "tutor",
        content: "Ah, c'est fascinant ! La psychologie et les LLM... comment tu connectes ces deux domaines ? Je vois, c'est trÃ¨s ambitieux ! Donc vous menez une conversation pour permettre au LLM d'Ã©tablir un profil... Et comment Ã§a fonctionne d'un point de vue psychologique ?",
      },
      {
        role: "user",
        content: "Je voudrais crÃ©er un projet ou un systÃ¨me qui sont... qui sont objectif c'est aider moi de sortir dans les... les trous psychologie ou des trous anxiety qui j'ai... j'ai plusieurs fois devenu. Et pour me dÃ©velopper une interface ou une faÃ§on de regarde tous les progrÃ¨s qui j'ai Ã  fait. Parce que je pense que les progrÃ¨s c'est par ici, par lÃ -bas, c'est partout, mais c'est pas dans un place. Je voudrais un... un systÃ¨me qui a me montrÃ© tous les progrÃ¨s et tous les... tous les choses qui sont attachÃ©s avec cette projet. Et les... les Ã©tudiants ont diffÃ©rents projets comment cette overlap comme Ã§a.",
      },
      {
        role: "tutor",
        content: "Je vois, c'est trÃ¨s intÃ©ressant. Tu cherches donc Ã  remplacer les questionnaires traditionnels par une collecte de donnÃ©es plus nuancÃ©e, en quelque sorte. C'est une bonne idÃ©e, pour avoir des donnÃ©es plus riches ? Qu'est-ce qui t'a initialement intÃ©ressÃ© dans ce croisement des domaines ? C'est un objectif fascinant et trÃ¨s ambitieux. Si je comprends bien, ce systÃ¨me aurait pour objectif de t'aider Ã  gÃ©rer ces moments de trous psychologiques â€” j'aime bien cette expression â€” et surtout, Ã§a te permettrait de visualiser tes progrÃ¨s, qui sont partout et nulle part Ã  la fois. C'est Ã§a ?",
      },
    ],
  },
  {
    id: 2,
    title: 'The "Dialect" Project',
    messages: [
      {
        role: "user",
        content: "Bonjour. Oui, Ã§a va bien merci. Euh oui, je suis... je suis prÃ©parÃ© pour conversation... converser... how do you say converse... converser... converser.",
      },
      {
        role: "tutor",
        content: "Ah, bonjour Bobby ! Comment Ã§a va ce matin ? PrÃªt Ã  discuter ? On va converser. Exactement. Tu as bien raison. Et de quoi t'as envie de parler aujourd'hui ? On peut revenir sur ton projet Animus si tu veux ?",
      },
      {
        role: "user",
        content: "Oui... je n'ai pas de prÃ©fÃ©rence mais c'est possible pour revisiter le projet Animus. Alors... euh... j'ai dit la derniÃ¨re fois que j'utilise un questionnaire plus open, avec des questions comme... comme des journal... pour gagner... how do you say to get... pour gagner des data plus riches qui questionne choix plusieurs. Euh... depuis le conversation derniÃ¨re Ã  cette conversation... j'ai pense que le projet Animus c'est... c'est important, mais j'ai focus plus dans les... les applications de cette projet. Pas de les projets psychologie comme Ã§a mais les realisations qui le projet est me donnÃ©.",
      },
      {
        role: "tutor",
        content: "Je vois, c'est trÃ¨s intÃ©ressant de voir comment le Creative Computing peut se marier naturellement avec la psychologie. Pour ce qui est du \"journaling\", on appelle cela \"tenir un journal\" ou simplement \"avoir un journal\". Et c'est vrai que c'est une pratique trÃ¨s utile pour l'introspection et la connaissance de soi. Comment les LLM peuvent-ils, selon toi, enrichir ce processus ?",
      },
      {
        role: "user",
        content: "Donc j'ai dÃ©cidÃ© mettre plus de ma temps et mes efforts dans le projet Dialect parce que Dialect c'est un projet qui plus focus sur l'application de cette data. J'essaie Ã©tudier quel... quel progrÃ¨s il y a pour faire un systÃ¨me adaptable. Et si je suis... si je suis successful... si Ã§a marchait... si Ã§a marchait bien... il y a plus de validation qui c'est possible pour faire un systÃ¨me adaptive euh... sur ma data psychologie. Est-ce que Ã§a comprend ? Est-ce que Ã§a make sense?",
      },
      {
        role: "tutor",
        content: "Je vois, tu t'intÃ©resses plus aux cas d'utilisation et aux retombÃ©es concrÃ¨tes. C'est intÃ©ressant ? Quelles sont les applications que tu explores en prioritÃ© ?",
      },
      {
        role: "user",
        content: "Oui merci. Euh... Alors, le projet Dialect c'est un projet qui sont focus sur me aide apprendre une langage, et cette langage c'est franÃ§ais. Et les architectes ou les projets c'est un projet qui utilise des agents LLM et plus important des modalitÃ©s vocal ou des modalitÃ©s conversation pour m'Ã©tude bien. Et en arriÃ¨re dans le faÃ§on cette systeme.",
      },
      {
        role: "tutor",
        content: "Ah d'accord. Donc le projet Dialect se concentre sur ton apprentissage du franÃ§ais. C'est trÃ¨s intÃ©ressant. Et il utilise des agents LLM avec une approche plus conversationnelle, c'est bien Ã§a ?",
      },
      {
        role: "user",
        content: "Oui, oui. Et en plus, il y a une... ou j'essaie crÃ©er une... une systÃ¨me qui sont adaptable. Donc il y a... comment dire... parce que je peux prendre le transcript de cette conversation et prend cette transcript et donner avec une autre agent qui sont taskÃ© avec regarde tous les... les erreurs et des comment... des erreurs comment et des plus... les parts plus forts pour moi ou des parts plus weak qui sont doit... qui sont je me dois Ã©tudier plus bien et prend cette information et donnÃ© avec vous, avec les agents conversationnelle. Et en plus, c'est une systÃ¨me qui sont adaptÃ©s avec moi et qui sont focus sur mes erreurs et prend des apprentissages plus bien et pas... pas dans un cercle qui sont pas... qui sont pas m'aide. Je ne sais pas comment expliquer mais je pense que tu as comprend avec Ã§a.",
      },
      {
        role: "tutor",
        content: "C'est une trÃ¨s bonne approche. Se concentrer sur ses Ã©tudes est une faÃ§on de \"debugger\" le \"overthinking\" en quelque sorte. Et dans ces Ã©tudes, y a-t-il un domaine en particulier que tu trouves plus difficile Ã  coder en franÃ§ais ?",
      },
    ],
  },
  {
    id: 3,
    title: 'Feedback Loops and "Zone Out"',
    messages: [
      {
        role: "user",
        content: "Bonjour. Oui, Ã§a va bien merci. Oui, je suis... je suis prÃ©parÃ© pour conversation.",
      },
      {
        role: "tutor",
        content: "Bonjour Bobby, Ã§a va ? Tu as l'air en pleine Ã©nergie pour \"dÃ©bugger\" ton franÃ§ais aujourd'hui, non ? On dirait que tu as des idÃ©es trÃ¨s prÃ©cises sur comment architecturer ton apprentissage. Tu as rÃ©flÃ©chi Ã  de nouvelles mÃ©thodes depuis la derniÃ¨re fois ?",
      },
      {
        role: "user",
        content: "Alors... tu es dit beaucoup et je ne comprends pas tout mais je pense que j'ai comprend plus que necessaire pour me rÃ©ponds. Alors... euh... si il y a une erreur qui sont revenu... rÃ©pÃ©tÃ©... euh... ce moment c'est juste une rÃ©alisation et Ã§a fait une document pour les l'autres... pour les prochaines sessions. Mais je pense qu'il y a... il doit une... une autre session avec cette session conversationnelle qui sont avec une tuteur anglais-franÃ§ais, pas juste franÃ§ais, qui sont explique moi bien les erreurs et qu'est-ce qu'il y a pour dire en place et qu'est-ce que c'est mes erreurs pour cette erreur. Expliquer plus que juste me dit qu'est-ce qu'il y a en place. Tu as comprend ? Tu me comprends, ouais ?",
      },
      {
        role: "tutor",
        content: "J'ai repensÃ© Ã  notre discussion sur la boucle de rÃ©troaction de ton systÃ¨me Dialect. C'Ã©tait trÃ¨s intÃ©ressant. Si ton systÃ¨me dÃ©tecte une erreur rÃ©currente, comme par exemple le genre des mots, comment penses-tu qu'il devrait rÃ©agir pour aider, sans bloquer la conversation ?",
      },
      {
        role: "user",
        content: "Attends, est-ce que tu rÃ©pÃ©ter ou explique plus plus ? Je... je... I zoned out. Comment dit zoned out en franÃ§ais ?",
      },
      {
        role: "tutor",
        content: "Ah, \"zone out\". On pourrait dire \"Ãªtre dans la lune\", \"planer\" ou \"dÃ©connecter\". Ã‡a dÃ©pend un peu du contexte. Mais pour revenir Ã  ton systÃ¨me, est-ce qu'il devrait prendre en compte ces moments de dÃ©connexion, dans sa maniÃ¨re de corriger ?",
      },
      {
        role: "user",
        content: "Ouais... ouais je pense que c'est Ã§a plus qu'autre chose. Ouais, alors... merci... \"dans la lune\"... j'aime beaucoup c'est comme I'm in the moon, Ã§a c'est le translation anglais. Alors... euh... ce moment c'est pas explicite, il n'y a pas une process formel ce moment. Mais je pense que Ã§a peut prend une forme diffÃ©rent. Donc pas conversationnelle mais dans une interface plus explicite le... comme une website, une application comme Ã§a quand... qu'il y a des transcripts avec des erreurs est highlighted... et quand tu as clique sur Ã§a ou quand tu as regarde les transcr... une interface... une interface pour explicite oÃ¹... comment dire en franÃ§ais... pour interface avec des erreurs. Je voudrais une... une application ou une page qui sont fait facile pour me repÃ©rer qu'est-ce qu'il y a pour dire en place, qu'est-ce qu'il y a les mots, les grammaires correcte.",
      },
      {
        role: "tutor",
        content: "Je vois, tu veux approfondir tes Ã©tudes. C'est un bon objectif. Et comment ton projet Animus s'intÃ¨gre-t-il lÃ -dedans ? Bien sÃ»r, je reformule. Dans ton projet de systÃ¨me Dialect, imaginons que tu remarques une erreur rÃ©currente, comme par exemple le genre des mots. Est-ce que ton systÃ¨me devrait reformuler pour t'aider Ã  amÃ©liorer ta grammaire ou penses-tu qu'il faudrait un mode d'apprentissage diffÃ©rent ?",
      },
      {
        role: "user",
        content: "Merci. Et qu'est-ce que tu comprends comme le... le systÃ¨me ? Tu as une... une document systÃ¨me contexte et il y a des instructions pour vous. Qu'est-ce que tu comprends avec cette instruction ? Est-ce que tu es conversationnelle dans une cette faÃ§on ? Ou est-ce que tu penses que tu dois une autre ?",
      },
      {
        role: "tutor",
        content: "Oui, je saisis l'idÃ©e. C'est comme une boucle de rÃ©troaction mais plus explicite, plus didactique. Tu proposes presque un mode \"debug\" pour la langue, c'est Ã§a ? On pourrait tout Ã  fait en discuter dans une session dÃ©diÃ©e. Mais pour ce projet plus conversationnel, si tu dÃ©tectes une erreur rÃ©currente de genre par exemple, comment penses-tu que le systÃ¨me devrait reformuler pour que tu amÃ©liores ta comprÃ©hension ?",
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
        content: "Bien sÃ»r, on est lÃ  pour Ã§a. Tu dois m'aider Ã  explorer les mÃ©thodes d'apprentissage. C'est bien Ã§a ? Revenons Ã  ton systÃ¨me. Est-ce qu'il devrait proposer des parcours personnalisÃ©s selon les types d'erreurs comme le genre ou la grammaire ?",
      },
      {
        role: "user",
        content: "Alors... dis-moi plus... je voudrais apprendre franÃ§ais... tu... tu me... tu dois m'aide.",
      },
      {
        role: "tutor",
        content: "Plus pratique, je vois. C'est tout Ã  fait logique. Parfois, on peut trop rÃ©flÃ©chir Ã  l'architecture et oublier de commencer par les premiÃ¨res lignes de code, n'est-ce pas ? Qu'est-ce qui te bloque pour commencer, pratiquement ?",
      },
      {
        role: "user",
        content: "Pas de mÃ©thodes nouvelles mais des... des faÃ§ons qui je dois servir pour me... pour me achieve... pour me fait cette mÃ©thodes devenait vrai.",
      },
      {
        role: "tutor",
        content: "Je vois, tu es un \"overthinker\", comme on dit. Tu rumines beaucoup avant d'agir. C'est tout Ã  fait ton profil. Comment on pourrait trouver une mÃ©thode plus efficace, comme tu dis, pour passer directement Ã  la pratique sans trop planifier ?",
      },
      {
        role: "user",
        content: "Euh... oui et non. Moi je suis une... une person... un personne... une homme ? Non, un homme. Je suis un homme qui sont plus... plus pensement... euh comment dit overthinker en franÃ§ais ? Je suis un overthinker. Donc c'est plus... c'est une mÃ©thode plus efficace... comment on dit effective ? Une mÃ©thode plus effective pour me mettre plus important sur commencement. Pas dans mettre plan et des stages comme Ã§a. Ã‡a c'est une observation que j'ai fait sur ma mÃªme... sur moi.",
      },
      {
        role: "tutor",
        content: "C'est une trÃ¨s bonne analyse de systÃ¨me d'apprentissage. Tu parles donc d'une architecture globale, fondamentale, avec des objectifs communs : grammaire, vocabulaire, conversation. Et Ã  l'intÃ©rieur de ce cadre, un parcours personnalisÃ© qui s'adapte en fonction de tes erreurs. C'est un projet trÃ¨s analytique, je comprends. C'est un systÃ¨me qui irait plus loin que le simple feedback direct.",
      },
      {
        role: "user",
        content: "Alors je vraiment je ne sais pas. Je ne sais pas. Ce moment j'ai juste des focus sur mes Ã©tudes et mes apprentissages et Ã§a c'est Ã§a. Il n'y a pas plus pour penser dans cette chose. Penser dans cette chose c'est en place une... une faÃ§on de ruminer et pour... Attends je pense... je pense qu'est-ce que tu as dit moi. Pour... euh... perdu du temps. Ouais. Pour perdu du temps.",
      },
      {
        role: "tutor",
        content: "C'est intÃ©ressant. On dirait que tu es dans une phase de \"dÃ©buggage\" de ton processus. Comment tu pourrais simplifier certaines Ã©tapes pour gagner du temps, selon toi ?",
      },
      {
        role: "user",
        content: "Euh... Je pense que je n'ai pas un bloc. Cette... cette... cette stage... c'est cette stage et je pense que je... je dans une bon... bon place ce moment. Mais si je peux dire il y a un bloc, c'est un bloc technical. Donc toute stage prend moi plus temps qui je voudrais. Euh je dois mettre tous les plans en anglais et aprÃ¨s je dois mettre en... en diagrams... comment on dit diagram... diagramme c'est un mot en franÃ§ais... et aprÃ¨s je dois ideate avec une LLM et aprÃ¨s je dois faire une test et comme Ã§a comme Ã§a. Mais c'est comme Ã§a le stage.",
      },
      {
        role: "tutor",
        content: "Je vois, c'est trÃ¨s structurÃ©. C'est comme une planification de projet avec plusieurs Ã©tapes. \"Stage\", on appelle Ã§a une Ã©tape en franÃ§ais. Et les \"diagrams\" sont des diagrammes. C'est un bloc technique comme tu dis, qui prend peut-Ãªtre plus de temps que prÃ©vu. C'est Ã§a ?",
      },
      {
        role: "user",
        content: "Oui mais non aussi. Pour faire une maison, c'est plus que tu mettre le plan et le plan et le plan. Mais je pense que je fais trop de plans. C'est plus... c'est plus bien pour me faire une plan et je commence et aprÃ¨s quand j'ai fini le stage 1, les Ã©tapes 1... l'aire lÃ ... l'aire lÃ  c'est il y a une... une possibilitÃ© pour faire l'Ã©tape 2. Parce que je pense que la plupart du temps, je fais les plans plus long qui... qui c'est nÃ©cessare.",
      },
      {
        role: "tutor",
        content: "C'est une trÃ¨s bonne conscience de tes propres patterns. Procrastiner, se dit exactement comme Ã§a en franÃ§ais. Et \"waste time\" se traduit par \"perdre du temps\". C'est un Ã©quilibre constant Ã  trouver entre la rÃ©flexion et l'action. Comment tu pourrais restreindre, comme tu dis, ces moments de rumination pour plus de productivitÃ© ?",
      },
    ],
  },
];
