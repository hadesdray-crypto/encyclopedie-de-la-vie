export type ItemChoix = { n: 1 | 2 | 3; q: string; choix: string[]; bon: number; aide: string };

export const GRAMMAIRE: ItemChoix[] = [
  { n: 1, q: "Dans « Le **renard** dort dans son terrier. », quelle est la nature du mot en gras ?", choix: ["nom propre", "nom commun", "déterminant"], bon: 1, aide: "« renard » est un mot de nature : nom commun. Un nom commun désigne un animal, une personne ou une chose. On peut mettre le, la, un ou une devant." },
  { n: 1, q: "Dans « La **girafe** mange des feuilles. », quelle est la nature du mot en gras ?", choix: ["nom commun", "déterminant", "adjectif", "verbe"], bon: 0, aide: "« girafe » est un mot de nature : nom commun. Un nom commun désigne un animal, une personne ou une chose. On peut mettre le, la, un ou une devant." },
  { n: 2, q: "Dans « Une **souris** grignote du fromage. », quelle est la nature du mot en gras ?", choix: ["adjectif", "verbe", "pronom personnel", "nom commun"], bon: 3, aide: "« souris » est un mot de nature : nom commun. Un nom commun désigne un animal, une personne ou une chose. On peut mettre le, la, un ou une devant." },
  { n: 2, q: "Dans « Inès caresse son **cheval**. », quelle est la nature du mot en gras ?", choix: ["verbe", "nom commun", "pronom personnel"], bon: 1, aide: "« cheval » est un mot de nature : nom commun. Un nom commun désigne un animal, une personne ou une chose. On peut mettre le, la, un ou une devant." },
  { n: 1, q: "Dans « **Jade** donne une carotte au lapin. », quelle est la nature du mot en gras ?", choix: ["pronom personnel", "nom propre", "adverbe", "nom commun"], bon: 1, aide: "« Jade » est un mot de nature : nom propre. Un nom propre est le nom d'une personne ou d'un animal précis. Il prend une majuscule." },
  { n: 2, q: "Dans « Sami regarde **Plume** voler. », quelle est la nature du mot en gras ?", choix: ["nom propre", "adverbe", "nom commun", "déterminant"], bon: 0, aide: "« Plume » est un mot de nature : nom propre. Un nom propre est le nom d'une personne ou d'un animal précis. Il prend une majuscule." },
  { n: 1, q: "Dans « **Tom** et Lina jouent avec le chiot. », quelle est la nature du mot en gras ?", choix: ["nom commun", "nom propre", "déterminant"], bon: 1, aide: "« Tom » est un mot de nature : nom propre. Un nom propre est le nom d'une personne ou d'un animal précis. Il prend une majuscule." },
  { n: 2, q: "Dans « Léo et **Zoé** cherchent des champignons. », quelle est la nature du mot en gras ?", choix: ["déterminant", "adjectif", "nom propre", "verbe"], bon: 2, aide: "« Zoé » est un mot de nature : nom propre. Un nom propre est le nom d'une personne ou d'un animal précis. Il prend une majuscule." },
  { n: 1, q: "Dans « **Les** oiseaux chantent. », quelle est la nature du mot en gras ?", choix: ["adjectif", "déterminant", "verbe", "pronom personnel"], bon: 1, aide: "« Les » est un mot de nature : déterminant. Le déterminant se place devant le nom : le, la, les, un, une, des, mes, ces." },
  { n: 1, q: "Dans « Zoé caresse **un** petit chat. », quelle est la nature du mot en gras ?", choix: ["verbe", "déterminant", "pronom personnel"], bon: 1, aide: "« un » est un mot de nature : déterminant. Le déterminant se place devant le nom : le, la, les, un, une, des, mes, ces." },
  { n: 2, q: "Dans « Noé range **ses** crayons. », quelle est la nature du mot en gras ?", choix: ["pronom personnel", "adverbe", "nom commun", "déterminant"], bon: 3, aide: "« ses » est un mot de nature : déterminant. Le déterminant se place devant le nom : le, la, les, un, une, des, mes, ces." },
  { n: 2, q: "Dans « Ma sœur aime **cette** chouette. », quelle est la nature du mot en gras ?", choix: ["adverbe", "nom commun", "déterminant", "nom propre"], bon: 2, aide: "« cette » est un mot de nature : déterminant. Le déterminant se place devant le nom : le, la, les, un, une, des, mes, ces." },
  { n: 1, q: "Dans « La chouette **grise** vole la nuit. », quelle est la nature du mot en gras ?", choix: ["nom commun", "adjectif", "nom propre"], bon: 1, aide: "« grise » est un mot de nature : adjectif. L'adjectif donne une précision sur le nom et s'accorde avec lui." },
  { n: 1, q: "Dans « Un **petit** lapin mange de l'herbe. », quelle est la nature du mot en gras ?", choix: ["adjectif", "nom propre", "déterminant", "verbe"], bon: 0, aide: "« petit » est un mot de nature : adjectif. L'adjectif donne une précision sur le nom et s'accorde avec lui." },
  { n: 2, q: "Dans « Lina a un chat **blanc**. », quelle est la nature du mot en gras ?", choix: ["déterminant", "verbe", "pronom personnel", "adjectif"], bon: 3, aide: "« blanc » est un mot de nature : adjectif. L'adjectif donne une précision sur le nom et s'accorde avec lui." },
  { n: 2, q: "Dans « La tortue est **lente**. », quelle est la nature du mot en gras ?", choix: ["verbe", "adjectif", "pronom personnel"], bon: 1, aide: "« lente » est un mot de nature : adjectif. L'adjectif donne une précision sur le nom et s'accorde avec lui." },
  { n: 3, q: "Dans « Le hibou **silencieux** glisse dans la nuit. », quelle est la nature du mot en gras ?", choix: ["pronom personnel", "adjectif", "adverbe", "nom commun"], bon: 1, aide: "« silencieux » est un mot de nature : adjectif. L'adjectif donne une précision sur le nom et s'accorde avec lui." },
  { n: 1, q: "Dans « Le poisson **nage** dans l'eau. », quelle est la nature du mot en gras ?", choix: ["verbe", "adverbe", "nom commun", "nom propre"], bon: 0, aide: "« nage » est un mot de nature : verbe. Le verbe dit ce que l'on fait ou ce qui se passe. Son écriture change avec le temps." },
  { n: 2, q: "Dans « Les enfants **mangent** une pomme. », quelle est la nature du mot en gras ?", choix: ["nom commun", "verbe", "nom propre"], bon: 1, aide: "« mangent » est un mot de nature : verbe. Le verbe dit ce que l'on fait ou ce qui se passe. Son écriture change avec le temps." },
  { n: 2, q: "Dans « Tom **ouvre** la porte de l'école. », quelle est la nature du mot en gras ?", choix: ["nom propre", "déterminant", "verbe", "adjectif"], bon: 2, aide: "« ouvre » est un mot de nature : verbe. Le verbe dit ce que l'on fait ou ce qui se passe. Son écriture change avec le temps." },
  { n: 3, q: "Dans « Les abeilles **butinent** les fleurs. », quelle est la nature du mot en gras ?", choix: ["déterminant", "verbe", "adjectif", "pronom personnel"], bon: 1, aide: "« butinent » est un mot de nature : verbe. Le verbe dit ce que l'on fait ou ce qui se passe. Son écriture change avec le temps." },
  { n: 1, q: "Dans « **Ils** jouent dans la cour. », quelle est la nature du mot en gras ?", choix: ["adjectif", "pronom personnel", "verbe"], bon: 1, aide: "« Ils » est un mot de nature : pronom personnel. Le pronom personnel remplace un nom : je, tu, il, elle, nous, vous, ils, elles." },
  { n: 2, q: "Dans « Zoé aime les chats. **Elle** les caresse. », quelle est la nature du mot en gras ?", choix: ["verbe", "adverbe", "nom commun", "pronom personnel"], bon: 3, aide: "« Elle » est un mot de nature : pronom personnel. Le pronom personnel remplace un nom : je, tu, il, elle, nous, vous, ils, elles." },
  { n: 2, q: "Dans « **Nous** allons à l'école. », quelle est la nature du mot en gras ?", choix: ["adverbe", "nom commun", "pronom personnel", "nom propre"], bon: 2, aide: "« Nous » est un mot de nature : pronom personnel. Le pronom personnel remplace un nom : je, tu, il, elle, nous, vous, ils, elles." },
  { n: 2, q: "Dans « Léo est gentil. **Il** aide Inès. », quelle est la nature du mot en gras ?", choix: ["nom commun", "pronom personnel", "nom propre"], bon: 1, aide: "« Il » est un mot de nature : pronom personnel. Le pronom personnel remplace un nom : je, tu, il, elle, nous, vous, ils, elles." },
  { n: 3, q: "Dans « Les girafes arrivent. **Elles** ont soif. », quelle est la nature du mot en gras ?", choix: ["pronom personnel", "nom propre", "déterminant", "adjectif"], bon: 0, aide: "« Elles » est un mot de nature : pronom personnel. Le pronom personnel remplace un nom : je, tu, il, elle, nous, vous, ils, elles." },
  { n: 2, q: "Dans « L'escargot avance **lentement**. », quelle est la nature du mot en gras ?", choix: ["déterminant", "adjectif", "verbe", "adverbe"], bon: 3, aide: "« lentement » est un mot de nature : adverbe. L'adverbe précise le verbe et ne change jamais : vite, souvent, bien." },
  { n: 2, q: "Dans « Le chat dort **souvent** au soleil. », quelle est la nature du mot en gras ?", choix: ["adjectif", "adverbe", "verbe"], bon: 1, aide: "« souvent » est un mot de nature : adverbe. L'adverbe précise le verbe et ne change jamais : vite, souvent, bien." },
  { n: 2, q: "Dans « Le chien aboie **fort**. », quelle est la nature du mot en gras ?", choix: ["verbe", "adverbe", "pronom personnel", "nom commun"], bon: 1, aide: "« fort » est un mot de nature : adverbe. L'adverbe précise le verbe et ne change jamais : vite, souvent, bien." },
  { n: 2, q: "Dans « Jade chante **bien**. », quelle est la nature du mot en gras ?", choix: ["adverbe", "pronom personnel", "nom commun", "nom propre"], bon: 0, aide: "« bien » est un mot de nature : adverbe. L'adverbe précise le verbe et ne change jamais : vite, souvent, bien." },
  { n: 3, q: "Dans « Le lapin court **vite** dans le pré. », quelle est la nature du mot en gras ?", choix: ["nom commun", "adverbe", "nom propre"], bon: 1, aide: "« vite » est un mot de nature : adverbe. L'adverbe précise le verbe et ne change jamais : vite, souvent, bien." },
  { n: 1, q: "Dans « Les petits canards **nagent** dans la mare. », quel est le sujet du verbe en gras ?", choix: ["la mare", "Les petits canards", "dans la mare"], bon: 1, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « nagent » ? Réponse : Les petits canards." },
  { n: 1, q: "Dans « Le chat de Jade **dort** sur le lit. », quel est le sujet du verbe en gras ?", choix: ["Le chat de Jade", "Jade", "sur le lit"], bon: 0, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « dort » ? Réponse : Le chat de Jade." },
  { n: 1, q: "Dans « Tom et Lina **mangent** une glace. », quel est le sujet du verbe en gras ?", choix: ["Lina", "une glace", "Tom et Lina"], bon: 2, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « mangent » ? Réponse : Tom et Lina." },
  { n: 1, q: "Dans « Sami **regarde** les poissons. », quel est le sujet du verbe en gras ?", choix: ["les poissons", "Sami", "Sami regarde"], bon: 1, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « regarde » ? Réponse : Sami." },
  { n: 1, q: "Dans « Ce soir, la petite chouette **chante**. », quel est le sujet du verbe en gras ?", choix: ["la petite chouette", "Ce soir", "la petite"], bon: 0, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « chante » ? Réponse : la petite chouette." },
  { n: 2, q: "Dans « Dans le jardin, les abeilles **butinent**. », quel est le sujet du verbe en gras ?", choix: ["Dans le jardin", "le jardin", "les abeilles"], bon: 2, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « butinent » ? Réponse : les abeilles." },
  { n: 2, q: "Dans « Les enfants de la classe **ont** un lapin. », quel est le sujet du verbe en gras ?", choix: ["la classe", "Les enfants de la classe", "un lapin"], bon: 1, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « ont » ? Réponse : Les enfants de la classe." },
  { n: 2, q: "Dans « Dans la forêt, un hérisson **cherche** des feuilles. », quel est le sujet du verbe en gras ?", choix: ["un hérisson", "la forêt", "des feuilles"], bon: 0, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « cherche » ? Réponse : un hérisson." },
  { n: 2, q: "Dans « Le grand arbre de la cour **perd** ses feuilles. », quel est le sujet du verbe en gras ?", choix: ["la cour", "ses feuilles", "Le grand arbre de la cour"], bon: 2, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « perd » ? Réponse : Le grand arbre de la cour." },
  { n: 2, q: "Dans « Zoé et son frère **dessinent** un éléphant. », quel est le sujet du verbe en gras ?", choix: ["son frère", "Zoé et son frère", "un éléphant"], bon: 1, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « dessinent » ? Réponse : Zoé et son frère." },
  { n: 2, q: "Dans « Demain, mes cousins **viendront** à la maison. », quel est le sujet du verbe en gras ?", choix: ["mes cousins", "Demain", "la maison"], bon: 0, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « viendront » ? Réponse : mes cousins." },
  { n: 2, q: "Dans « Le soir, Plume la chouette **ouvre** ses grands yeux. », quel est le sujet du verbe en gras ?", choix: ["Le soir", "ses grands yeux", "Plume la chouette"], bon: 2, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « ouvre » ? Réponse : Plume la chouette." },
  { n: 2, q: "Dans « Les chevaux du pré **courent** vite. », quel est le sujet du verbe en gras ?", choix: ["le pré", "Les chevaux du pré", "vite"], bon: 1, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « courent » ? Réponse : Les chevaux du pré." },
  { n: 3, q: "Dans « Les poissons rouges de l'aquarium **nagent** en rond. », quel est le sujet du verbe en gras ?", choix: ["Les poissons rouges de l'aquarium", "l'aquarium", "en rond"], bon: 0, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « nagent » ? Réponse : Les poissons rouges de l'aquarium." },
  { n: 3, q: "Dans « Au fond du jardin, les lapins de Noé **mangent** du trèfle. », quel est le sujet du verbe en gras ?", choix: ["Noé", "Au fond du jardin", "les lapins de Noé"], bon: 2, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « mangent » ? Réponse : les lapins de Noé." },
  { n: 3, q: "Dans « Sous la table, Lina et Inès **cherchent** leur balle. », quel est le sujet du verbe en gras ?", choix: ["la table", "Lina et Inès", "leur balle"], bon: 1, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « cherchent » ? Réponse : Lina et Inès." },
  { n: 1, q: "Quel est le verbe conjugué dans « Le chat dort sur le canapé. » ?", choix: ["dort", "chat", "canapé"], bon: 0, aide: "Le verbe conjugué change quand on change le sujet. Ici, c'est « dort »." },
  { n: 1, q: "Quel est le verbe conjugué dans « Léo mange une pomme rouge. » ?", choix: ["pomme", "rouge", "mange"], bon: 2, aide: "Le verbe conjugué change quand on change le sujet. Ici, c'est « mange »." },
  { n: 1, q: "Quel est le verbe conjugué dans « Les oiseaux chantent le matin. » ?", choix: ["oiseaux", "chantent", "matin"], bon: 1, aide: "Le verbe conjugué change quand on change le sujet. Ici, c'est « chantent »." },
  { n: 2, q: "Quel est le verbe conjugué dans « Inès ouvre la porte de la classe. » ?", choix: ["ouvre", "Inès", "classe"], bon: 0, aide: "Le verbe conjugué change quand on change le sujet. Ici, c'est « ouvre »." },
  { n: 2, q: "Quel est le verbe conjugué dans « Nous regardons les étoiles. » ?", choix: ["Nous", "étoiles", "regardons"], bon: 2, aide: "Le verbe conjugué change quand on change le sujet. Ici, c'est « regardons »." },
  { n: 2, q: "Quel est le verbe conjugué dans « Ma sœur danse avec son chien. » ?", choix: ["sœur", "danse", "chien"], bon: 1, aide: "Le verbe conjugué change quand on change le sujet. Ici, c'est « danse »." },
  { n: 2, q: "Quel est le verbe conjugué dans « Tu as un joli chapeau. » ?", choix: ["as", "joli", "chapeau"], bon: 0, aide: "Le verbe conjugué change quand on change le sujet. Ici, c'est « as »." },
  { n: 2, q: "Quel est le verbe conjugué dans « Jade ferme la fenêtre. » ?", choix: ["Jade", "fenêtre", "ferme"], bon: 2, aide: "Le verbe conjugué change quand on change le sujet. Ici, c'est « ferme »." },
  { n: 3, q: "Quel est le verbe conjugué dans « Les enfants de la ferme nourrissent les poules. » ?", choix: ["enfants", "nourrissent", "poules"], bon: 1, aide: "Le verbe conjugué change quand on change le sujet. Ici, c'est « nourrissent »." },
  { n: 1, q: "Dans « Nous **mangeons** une pomme. », quel est l'infinitif du verbe en gras ?", choix: ["manger", "mangir", "mangeter"], bon: 0, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « mangeons » vient du verbe « manger »." },
  { n: 1, q: "Dans « Le chat **dort** sur le lit. », quel est l'infinitif du verbe en gras ?", choix: ["dorter", "dormer", "dormir"], bon: 2, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « dort » vient du verbe « dormir »." },
  { n: 1, q: "Dans « Tu **finis** ton dessin. », quel est l'infinitif du verbe en gras ?", choix: ["finer", "finir", "finisser"], bon: 1, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « finis » vient du verbe « finir »." },
  { n: 1, q: "Dans « Tu **lis** un livre. », quel est l'infinitif du verbe en gras ?", choix: ["lire", "lisir", "liser"], bon: 0, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « lis » vient du verbe « lire »." },
  { n: 2, q: "Dans « Ils **vont** à l'école. », quel est l'infinitif du verbe en gras ?", choix: ["vonner", "voir", "aller"], bon: 2, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « vont » vient du verbe « aller »." },
  { n: 2, q: "Dans « Elle **prend** son sac. », quel est l'infinitif du verbe en gras ?", choix: ["prender", "prendre", "prendir"], bon: 1, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « prend » vient du verbe « prendre »." },
  { n: 2, q: "Dans « Je **vois** un oiseau. », quel est l'infinitif du verbe en gras ?", choix: ["voir", "voyer", "voiser"], bon: 0, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « vois » vient du verbe « voir »." },
  { n: 2, q: "Dans « Nous **faisons** un gâteau. », quel est l'infinitif du verbe en gras ?", choix: ["faiser", "faisir", "faire"], bon: 2, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « faisons » vient du verbe « faire »." },
  { n: 2, q: "Dans « Elle **dit** bonjour. », quel est l'infinitif du verbe en gras ?", choix: ["dir", "dire", "diter"], bon: 1, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « dit » vient du verbe « dire »." },
  { n: 2, q: "Dans « Les enfants **courent** vite. », quel est l'infinitif du verbe en gras ?", choix: ["courir", "couré", "courer"], bon: 0, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « courent » vient du verbe « courir »." },
  { n: 2, q: "Dans « Vous **êtes** contents. », quel est l'infinitif du verbe en gras ?", choix: ["avoir", "aller", "être"], bon: 2, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « êtes » vient du verbe « être »." },
  { n: 2, q: "Dans « Il **met** son manteau. », quel est l'infinitif du verbe en gras ?", choix: ["metter", "mettre", "mettir"], bon: 1, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « met » vient du verbe « mettre »." },
  { n: 3, q: "Dans « Nous **venons** de loin. », quel est l'infinitif du verbe en gras ?", choix: ["venir", "venter", "venoir"], bon: 0, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « venons » vient du verbe « venir »." },
  { n: 3, q: "Dans « Ils **peuvent** jouer. », quel est l'infinitif du verbe en gras ?", choix: ["peuver", "pouvre", "pouvoir"], bon: 2, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « peuvent » vient du verbe « pouvoir »." },
  { n: 1, q: "Quel est le type de la phrase « Le chat dort sur le canapé. » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 0, aide: "La phrase déclarative raconte quelque chose et finit par un point." },
  { n: 1, q: "Quel est le type de la phrase « Où vit le koala ? » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 1, aide: "La phrase interrogative pose une question et finit par un point d'interrogation." },
  { n: 1, q: "Quel est le type de la phrase « Quel beau papillon ! » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 2, aide: "La phrase exclamative exprime une émotion et finit par un point d'exclamation." },
  { n: 1, q: "Quel est le type de la phrase « Range ton cahier. » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 3, aide: "La phrase impérative donne un ordre ou un conseil. Elle commence souvent par un verbe." },
  { n: 1, q: "Quel est le type de la phrase « Lina a un petit chien. » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 0, aide: "La phrase déclarative raconte quelque chose et finit par un point." },
  { n: 2, q: "Quel est le type de la phrase « Est-ce que tu aimes les chevaux ? » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 1, aide: "La phrase interrogative pose une question et finit par un point d'interrogation." },
  { n: 2, q: "Quel est le type de la phrase « Comme ce poussin est mignon ! » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 2, aide: "La phrase exclamative exprime une émotion et finit par un point d'exclamation." },
  { n: 2, q: "Quel est le type de la phrase « Ferme la porte, s'il te plaît. » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 3, aide: "La phrase impérative donne un ordre ou un conseil. Elle commence souvent par un verbe." },
  { n: 2, q: "Quel est le type de la phrase « Viens jouer avec moi ! » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 3, aide: "La phrase impérative donne un ordre ou un conseil. Elle commence souvent par un verbe." },
  { n: 2, q: "Quel est le type de la phrase « Que cette chouette est grande ! » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 2, aide: "La phrase exclamative exprime une émotion et finit par un point d'exclamation." },
  { n: 2, q: "Quel est le type de la phrase « Tom regarde les étoiles avec son père. » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 0, aide: "La phrase déclarative raconte quelque chose et finit par un point." },
  { n: 1, q: "Comment écrire « Le chat dort. » à la forme négative avec « ne … pas » ?", choix: ["Le chat dort ne pas.", "Le chat ne pas dort.", "Le chat ne dort pas."], bon: 2, aide: "À la forme négative, le verbe est entouré : « ne » devant, et « pas », « jamais » ou « plus » derrière. Devant une voyelle, « ne » devient « n' »." },
  { n: 1, q: "Comment écrire « Le lapin mange. » à la forme négative avec « ne … jamais » ?", choix: ["Le lapin mange ne jamais.", "Le lapin ne mange jamais.", "Le lapin ne jamais mange."], bon: 1, aide: "À la forme négative, le verbe est entouré : « ne » devant, et « pas », « jamais » ou « plus » derrière. Devant une voyelle, « ne » devient « n' »." },
  { n: 2, q: "Comment écrire « Léo joue au ballon. » à la forme négative avec « ne … plus » ?", choix: ["Léo ne joue plus au ballon.", "Léo ne plus joue au ballon.", "Léo joue plus ne au ballon."], bon: 0, aide: "À la forme négative, le verbe est entouré : « ne » devant, et « pas », « jamais » ou « plus » derrière. Devant une voyelle, « ne » devient « n' »." },
  { n: 2, q: "Comment écrire « Il aime les épinards. » à la forme négative avec « ne … pas » ?", choix: ["Il ne aime pas les épinards.", "Il aime n'pas les épinards.", "Il n'aime pas les épinards."], bon: 2, aide: "À la forme négative, le verbe est entouré : « ne » devant, et « pas », « jamais » ou « plus » derrière. Devant une voyelle, « ne » devient « n' »." },
  { n: 2, q: "Comment écrire « Tu écoutes. » à la forme négative avec « ne … jamais » ?", choix: ["Tu ne écoutes jamais.", "Tu n'écoutes jamais.", "Tu écoutes n'jamais."], bon: 1, aide: "À la forme négative, le verbe est entouré : « ne » devant, et « pas », « jamais » ou « plus » derrière. Devant une voyelle, « ne » devient « n' »." },
  { n: 2, q: "Comment écrire « La tortue court vite. » à la forme négative avec « ne … pas » ?", choix: ["La tortue ne court pas vite.", "La tortue court pas ne vite.", "La tortue ne pas court vite."], bon: 0, aide: "À la forme négative, le verbe est entouré : « ne » devant, et « pas », « jamais » ou « plus » derrière. Devant une voyelle, « ne » devient « n' »." },
  { n: 2, q: "Comment écrire « Les grenouilles chantent. » à la forme négative avec « ne … plus » ?", choix: ["Les grenouilles ne plus chantent.", "Les grenouilles chantent ne plus.", "Les grenouilles ne chantent plus."], bon: 2, aide: "À la forme négative, le verbe est entouré : « ne » devant, et « pas », « jamais » ou « plus » derrière. Devant une voyelle, « ne » devient « n' »." },
  { n: 3, q: "Comment écrire « Nous mangeons des bonbons. » à la forme négative avec « ne … pas » ?", choix: ["Nous ne mangeons pas des bonbons.", "Nous ne mangeons pas de bonbons.", "Nous mangeons ne pas de bonbons."], bon: 1, aide: "À la forme négative, le verbe est entouré : « ne » devant, et « pas », « jamais » ou « plus » derrière. Devant une voyelle, « ne » devient « n' »." },
  { n: 1, q: "Dans « Le lapin **mange** une carotte. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 0, aide: "Au présent, on parle de ce qui se passe maintenant." },
  { n: 1, q: "Dans « Les enfants **jouent** dans la cour. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 0, aide: "Au présent, on parle de ce qui se passe maintenant." },
  { n: 2, q: "Dans « Hier, le chat **dormait** au soleil. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 1, aide: "À l'imparfait, on parle du passé, et les verbes finissent souvent par -ait ou -aient." },
  { n: 2, q: "Dans « Autrefois, nous **allions** chez mamie. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 1, aide: "À l'imparfait, on parle du passé, et les verbes finissent souvent par -ait ou -aient." },
  { n: 2, q: "Dans « Demain, Léo **ira** au zoo. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 2, aide: "Au futur, on parle de demain, et les verbes ont souvent -r- avant la fin : ira, mangerons." },
  { n: 2, q: "Dans « Plus tard, la chenille **deviendra** un papillon. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 2, aide: "Au futur, on parle de demain, et les verbes ont souvent -r- avant la fin : ira, mangerons." },
  { n: 2, q: "Dans « Ce matin, Inès **a nourri** le poisson. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 3, aide: "Le passé composé a deux mots : avoir ou être, puis le participe passé." },
  { n: 2, q: "Dans « Hier, les oiseaux **sont partis**. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 3, aide: "Le passé composé a deux mots : avoir ou être, puis le participe passé." },
  { n: 2, q: "Dans « Nous **mangerons** des fraises ce soir. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 2, aide: "Au futur, on parle de demain, et les verbes ont souvent -r- avant la fin : ira, mangerons." },
  { n: 3, q: "Dans « Quand j'étais petite, je **jouais** avec un ours en peluche. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 1, aide: "À l'imparfait, on parle du passé, et les verbes finissent souvent par -ait ou -aient." },
  { n: 3, q: "Dans « Samedi dernier, nous **avons visité** une ferme. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 3, aide: "Le passé composé a deux mots : avoir ou être, puis le participe passé." },
  { n: 3, q: "Dans « L'été prochain, tu **verras** la mer. », à quel temps est le verbe en gras ?", choix: ["présent", "imparfait", "futur", "passé composé"], bon: 2, aide: "Au futur, on parle de demain, et les verbes ont souvent -r- avant la fin : ira, mangerons." },
  { n: 1, q: "Mets au pluriel : « le petit chat ».", choix: ["les petits chats", "les petit chats", "le petits chats"], bon: 0, aide: "Au pluriel, le déterminant, le nom et l'adjectif s'accordent : les petits chats." },
  { n: 1, q: "Mets au pluriel : « la grande girafe ».", choix: ["les grande girafes", "les grandes girafe", "les grandes girafes"], bon: 2, aide: "Au pluriel, tous les mots du groupe nominal changent : les grandes girafes." },
  { n: 2, q: "Mets au pluriel : « l'oiseau bleu ».", choix: ["les oiseaux bleu", "les oiseaux bleus", "les oiseau bleus"], bon: 1, aide: "Le nom et l'adjectif prennent le pluriel : oiseau devient oiseaux, bleu devient bleus." },
  { n: 2, q: "Mets au féminin : « un petit chat ».", choix: ["une petite chatte", "une petit chatte", "une petite chat"], bon: 0, aide: "Au féminin, « un » devient « une », « petit » devient « petite » et « chat » devient « chatte »." },
  { n: 2, q: "Mets au féminin : « un chien gentil ».", choix: ["une chienne gentil", "une chien gentille", "une chienne gentille"], bon: 2, aide: "Au féminin, le nom et l'adjectif changent : une chienne gentille." },
  { n: 2, q: "Mets au masculin : « une lionne blanche ».", choix: ["un lion blanche", "un lion blanc", "un lionne blanc"], bon: 1, aide: "Au masculin, « une » devient « un », lionne devient lion et blanche devient blanc." },
  { n: 2, q: "Mets au singulier : « les chevaux noirs ».", choix: ["le cheval noir", "le chevaux noir", "le cheval noirs"], bon: 0, aide: "Au singulier, on enlève la marque du pluriel : le cheval noir." },
  { n: 2, q: "Mets au masculin : « une petite voisine ».", choix: ["un petit voisine", "un petite voisin", "un petit voisin"], bon: 2, aide: "Au masculin, tous les mots s'accordent : un petit voisin." },
  { n: 3, q: "Mets au pluriel : « le cheval gris ».", choix: ["les chevals gris", "les chevaux gris", "les chevaux griss"], bon: 1, aide: "Cheval devient chevaux. Gris finit déjà par s : il ne change pas au pluriel." },
  { n: 3, q: "Mets au féminin : « un ami joyeux ».", choix: ["une amie joyeuse", "une amie joyeux", "une ami joyeuse"], bon: 0, aide: "Au féminin, ami devient amie et joyeux devient joyeuse." },
  { n: 2, q: "Dans « Le **lion** se repose à l'ombre. », quelle est la nature du mot en gras ?", choix: ["adjectif", "nom commun", "verbe"], bon: 1, aide: "« lion » est un mot de nature : nom commun. Un nom commun désigne un animal, une personne ou une chose. On peut mettre le, la, un ou une devant." },
  { n: 2, q: "Dans « **Mon** frère donne à manger au poisson. », quelle est la nature du mot en gras ?", choix: ["verbe", "pronom personnel", "adverbe", "déterminant"], bon: 3, aide: "« Mon » est un mot de nature : déterminant. Le déterminant se place devant le nom : le, la, les, un, une, des, mes, ces." },
  { n: 2, q: "Dans « Le **gentil** chien attend Léo. », quelle est la nature du mot en gras ?", choix: ["pronom personnel", "adverbe", "adjectif"], bon: 2, aide: "« gentil » est un mot de nature : adjectif. L'adjectif donne une précision sur le nom et s'accorde avec lui." },
  { n: 2, q: "Dans « Les poules **picorent** des graines. », quelle est la nature du mot en gras ?", choix: ["adverbe", "nom commun", "nom propre", "verbe"], bon: 3, aide: "« picorent » est un mot de nature : verbe. Le verbe dit ce que l'on fait ou ce qui se passe. Son écriture change avec le temps." },
  { n: 2, q: "Dans « **Vous** êtes très gentils. », quelle est la nature du mot en gras ?", choix: ["pronom personnel", "nom commun", "nom propre"], bon: 0, aide: "« Vous » est un mot de nature : pronom personnel. Le pronom personnel remplace un nom : je, tu, il, elle, nous, vous, ils, elles." },
  { n: 2, q: "Dans « La chouette vole **doucement**. », quelle est la nature du mot en gras ?", choix: ["nom propre", "déterminant", "adjectif", "adverbe"], bon: 3, aide: "« doucement » est un mot de nature : adverbe. L'adverbe précise le verbe et ne change jamais : vite, souvent, bien." },
  { n: 2, q: "Dans « Ce matin, **Noé** a vu un écureuil. », quelle est la nature du mot en gras ?", choix: ["adjectif", "nom propre", "verbe"], bon: 1, aide: "« Noé » est un mot de nature : nom propre. Un nom propre est le nom d'une personne ou d'un animal précis. Il prend une majuscule." },
  { n: 2, q: "Dans « Une **abeille** se pose sur la fleur. », quelle est la nature du mot en gras ?", choix: ["verbe", "pronom personnel", "adverbe", "nom commun"], bon: 3, aide: "« abeille » est un mot de nature : nom commun. Un nom commun désigne un animal, une personne ou une chose. On peut mettre le, la, un ou une devant." },
  { n: 2, q: "Dans « Le petit chiot de Lina **joue** avec une balle. », quel est le sujet du verbe en gras ?", choix: ["Le petit chiot de Lina", "Lina", "une balle"], bon: 0, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « joue » ? Réponse : Le petit chiot de Lina." },
  { n: 2, q: "Dans « Les poules de la ferme **picorent** des graines. », quel est le sujet du verbe en gras ?", choix: ["la ferme", "des graines", "Les poules de la ferme"], bon: 2, aide: "Pour trouver le sujet, on pose la question « Qui est-ce qui ? » devant le verbe. Ici : qui est-ce qui fait l'action de « picorent » ? Réponse : Les poules de la ferme." },
  { n: 2, q: "Dans « Tu **bois** de l'eau. », quel est l'infinitif du verbe en gras ?", choix: ["boiser", "boire", "boir"], bon: 1, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « bois » vient du verbe « boire »." },
  { n: 2, q: "Dans « Elle **écrit** une lettre. », quel est l'infinitif du verbe en gras ?", choix: ["écrire", "écrir", "écriver"], bon: 0, aide: "L'infinitif est le nom du verbe, celui du dictionnaire. « écrit » vient du verbe « écrire »." },
  { n: 2, q: "Quel est le type de la phrase « Que fais-tu après l'école ? » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 1, aide: "La phrase interrogative pose une question et finit par un point d'interrogation." },
  { n: 2, q: "Quel est le type de la phrase « Donne une carotte au lapin. » ?", choix: ["déclarative", "interrogative", "exclamative", "impérative"], bon: 3, aide: "La phrase impérative donne un ordre ou un conseil. Elle commence souvent par un verbe." },
];

export const ACCORDS: ItemChoix[] = [
  { n: 2, q: "Léa range ses ___ dans une boîte.", choix: ["bijoux", "bijous"], bon: 0, aide: "Sept mots en -ou prennent un x au pluriel : bijou, caillou, chou, genou, hibou, joujou, pou. Les autres prennent un s." },
  { n: 2, q: "Jade ramasse des ___ au bord du ruisseau.", choix: ["cailloux", "caillous", "cailloues"], bon: 0, aide: "Sept mots en -ou prennent un x au pluriel : bijou, caillou, chou, genou, hibou, joujou, pou. Les autres prennent un s." },
  { n: 2, q: "Après la course, j'ai mal aux ___.", choix: ["genous", "genoues", "genoux"], bon: 2, aide: "Sept mots en -ou prennent un x au pluriel : bijou, caillou, chou, genou, hibou, joujou, pou. Les autres prennent un s." },
  { n: 2, q: "Dans le bois, deux ___ dorment sur une branche.", choix: ["hibous", "hiboux", "hibouxs"], bon: 1, aide: "Sept mots en -ou prennent un x au pluriel : bijou, caillou, chou, genou, hibou, joujou, pou. Les autres prennent un s." },
  { n: 3, q: "Le chien se gratte : il a des ___.", choix: ["poux", "pous"], bon: 0, aide: "Sept mots en -ou prennent un x au pluriel : bijou, caillou, chou, genou, hibou, joujou, pou. Les autres prennent un s." },
  { n: 2, q: "Papi a planté des ___ dans le potager.", choix: ["chous", "choux"], bon: 1, aide: "Sept mots en -ou prennent un x au pluriel : bijou, caillou, chou, genou, hibou, joujou, pou. Les autres prennent un s." },
  { n: 3, q: "Le bébé a deux ___ dans son berceau.", choix: ["joujoux", "joujous"], bon: 0, aide: "Sept mots en -ou prennent un x au pluriel : bijou, caillou, chou, genou, hibou, joujou, pou. Les autres prennent un s." },
  { n: 1, q: "Les enfants aiment les ___ de la cour.", choix: ["jeus", "jeux"], bon: 1, aide: "Les mots en -eu prennent un x au pluriel : un jeu, des jeux." },
  { n: 1, q: "Quatre ___ chantent dans l'arbre.", choix: ["oiseaux", "oiseaus"], bon: 0, aide: "Les mots en -eau prennent un x au pluriel : un oiseau, des oiseaux." },
  { n: 1, q: "Les ___ galopent dans le pré.", choix: ["chevals", "chevaux"], bon: 1, aide: "Les noms en -al font -aux au pluriel : un cheval, des chevaux." },
  { n: 2, q: "Tous les ___ de la ferme mangent.", choix: ["animaux", "animals"], bon: 0, aide: "Les noms en -al font -aux au pluriel : un cheval, des chevaux." },
  { n: 2, q: "Papa lit les ___ chaque matin.", choix: ["journals", "journaux"], bon: 1, aide: "Les noms en -al font -aux au pluriel : un cheval, des chevaux." },
  { n: 1, q: "Tom range ses ___ dans sa trousse.", choix: ["crayons", "crayonx"], bon: 0, aide: "Au pluriel, on ajoute en général un s à la fin du nom." },
  { n: 1, q: "Des ___ sautent dans l'herbe.", choix: ["lapinx", "lapins"], bon: 1, aide: "Au pluriel, on ajoute en général un s à la fin du nom." },
  { n: 2, q: "Le lapin creuse des ___ dans le sol.", choix: ["trous", "troux"], bon: 0, aide: "Trou est une exception : on écrit des trous avec un s." },
  { n: 2, q: "Papa plante des ___ dans le mur.", choix: ["cloux", "clous"], bon: 1, aide: "Clou prend un s au pluriel : des clous. Seuls sept mots en -ou prennent un x." },
  { n: 2, q: "Maman a acheté deux ___ en chocolat.", choix: ["gâteaux", "gâteaus"], bon: 0, aide: "Les mots en -eau prennent un x au pluriel : un oiseau, des oiseaux." },
  { n: 2, q: "Les ___ sont dans le tiroir.", choix: ["couteaus", "couteaux"], bon: 1, aide: "Les mots en -eau prennent un x au pluriel : un oiseau, des oiseaux." },
  { n: 2, q: "Sur la mer, il y a des ___.", choix: ["bateaux", "bateaus"], bon: 0, aide: "Les mots en -eau prennent un x au pluriel : un oiseau, des oiseaux." },
  { n: 2, q: "Inès a de longs ___ bruns.", choix: ["cheveus", "cheveux"], bon: 1, aide: "Les mots en -eu prennent un x au pluriel : un cheveu, des cheveux." },
  { n: 2, q: "Au musée, il y a de grands ___.", choix: ["tableaux", "tableaus"], bon: 0, aide: "Les mots en -eau prennent un x au pluriel : un oiseau, des oiseaux." },
  { n: 3, q: "Les ___ de la ville sont finis.", choix: ["travails", "travaux", "travaus"], bon: 1, aide: "Le pluriel de travail est travaux." },
  { n: 3, q: "Les péniches passent sur les ___.", choix: ["canaux", "canals", "canaus"], bon: 0, aide: "Les noms en -al font -aux au pluriel : un cheval, des chevaux." },
  { n: 3, q: "Dans la ville, il y a trois ___.", choix: ["hôpitals", "hôpitaus", "hôpitaux"], bon: 2, aide: "Les noms en -al font -aux au pluriel : un cheval, des chevaux." },
  { n: 3, q: "Maman range les confitures dans des ___.", choix: ["bocals", "bocaux", "bocaus"], bon: 1, aide: "Les noms en -al font -aux au pluriel : un cheval, des chevaux." },
  { n: 2, q: "Léo est un bon lecteur. Inès est une bonne ___.", choix: ["lectrice", "lecteuse", "lectere"], bon: 0, aide: "Les noms en -teur font souvent -trice au féminin : lecteur, lectrice." },
  { n: 2, q: "Mon frère est joyeux. Ma sœur est ___.", choix: ["joyeux", "joyeuxe", "joyeuse"], bon: 2, aide: "Les mots en -eux font -euse au féminin : joyeux, joyeuse." },
  { n: 1, q: "Le garçon est gentil. La fille est ___.", choix: ["gentile", "gentille", "gentil"], bon: 1, aide: "Gentil devient gentille, avec deux l." },
  { n: 1, q: "Le mur est blanc. La maison est ___.", choix: ["blanche", "blanc", "blanque"], bon: 0, aide: "Blanc devient blanche au féminin." },
  { n: 1, q: "Le chaton est petit. La chatte est ___.", choix: ["petit", "petitte", "petite"], bon: 2, aide: "Petit devient petite : on ajoute un e." },
  { n: 2, q: "Le lièvre est vif. La souris est ___.", choix: ["vif", "vive", "vife"], bon: 1, aide: "Les mots en -if font -ive au féminin : vif, vive." },
  { n: 1, q: "Un chat, une ___.", choix: ["chatte", "chate", "chat"], bon: 0, aide: "Chat devient chatte : on double le t." },
  { n: 1, q: "Un chien, une ___.", choix: ["chiene", "chien", "chienne"], bon: 2, aide: "Chien devient chienne : on double le n." },
  { n: 2, q: "Un renard, une ___.", choix: ["renarte", "renarde", "renard"], bon: 1, aide: "Renard devient renarde : on ajoute un e." },
  { n: 2, q: "Un loup, une ___.", choix: ["louve", "loupe", "loupine"], bon: 0, aide: "Loup devient louve au féminin." },
  { n: 2, q: "Un danseur, une ___.", choix: ["danseure", "danseuze", "danseuse"], bon: 2, aide: "Les noms en -eur font souvent -euse au féminin : danseur, danseuse." },
  { n: 2, q: "Un chanteur, une ___.", choix: ["chanteure", "chanteuse", "chanteuze"], bon: 1, aide: "Les noms en -eur font souvent -euse au féminin : chanteur, chanteuse." },
  { n: 3, q: "Un acteur, une ___.", choix: ["actrice", "acteuse", "actere"], bon: 0, aide: "Certains noms en -teur font -trice : acteur, actrice." },
  { n: 3, q: "Un boulanger, une ___.", choix: ["boulangeuse", "boulangere", "boulangère"], bon: 2, aide: "Les noms en -er font -ère au féminin : boulanger, boulangère." },
  { n: 2, q: "Mon ami est content. Mon amie est ___.", choix: ["content", "contente", "contante"], bon: 1, aide: "Content devient contente : on ajoute un e." },
  { n: 2, q: "Le renard est rusé. La belette est ___.", choix: ["rusée", "rusé", "rusés"], bon: 0, aide: "Rusé devient rusée au féminin : on ajoute un e." },
  { n: 3, q: "Un ours brun, une ourse ___.", choix: ["brun", "bruine", "brune"], bon: 2, aide: "Brun devient brune au féminin." },
  { n: 2, q: "Un vendeur, une ___.", choix: ["vendeure", "vendeuse", "vendeuze"], bon: 1, aide: "Les noms en -eur font souvent -euse au féminin : vendeur, vendeuse." },
  { n: 1, q: "Les petites chouettes ___ dorment.", choix: ["grises", "gris", "grise"], bon: 0, aide: "L'adjectif s'accorde avec le nom : chouettes est féminin pluriel, donc grises." },
  { n: 1, q: "Les ___ chouettes grises dorment.", choix: ["petit", "petite", "petites", "petits"], bon: 2, aide: "L'adjectif s'accorde avec le nom : chouettes est féminin pluriel, donc petites." },
  { n: 1, q: "Une ___ souris blanche mange.", choix: ["petit", "petite", "petits"], bon: 1, aide: "Souris est féminin singulier : on écrit petite." },
  { n: 1, q: "Les chats ___ ronronnent.", choix: ["noirs", "noir", "noire", "noires"], bon: 0, aide: "Chats est masculin pluriel : on écrit noirs." },
  { n: 2, q: "Mes ___ amies jouent au ballon.", choix: ["petite", "petits", "petites"], bon: 2, aide: "Amies est féminin pluriel : l'adjectif s'accorde, petites." },
  { n: 2, q: "Ces girafes sont très ___.", choix: ["grand", "grande", "grandes", "grands"], bon: 2, aide: "Girafes est féminin pluriel : on écrit grandes." },
  { n: 2, q: "Les petits oiseaux sont ___.", choix: ["bleus", "bleu", "bleues"], bon: 0, aide: "Oiseaux est masculin pluriel : on écrit bleus." },
  { n: 2, q: "La grande tortue est ___.", choix: ["lente", "lent", "lents", "lentes"], bon: 0, aide: "Tortue est féminin singulier : on écrit lente." },
  { n: 2, q: "Ces ___ lapins mangent des carottes.", choix: ["joli", "jolis", "jolie", "jolies"], bon: 1, aide: "Lapins est masculin pluriel : on écrit jolis." },
  { n: 2, q: "Les fleurs jaunes et ___ sentent bon.", choix: ["rouges", "rouge", "rougent"], bon: 0, aide: "Fleurs est féminin pluriel : rouge prend un s, rouges." },
  { n: 2, q: "Léonie est contente et ses amies sont ___ aussi.", choix: ["content", "contente", "contents", "contentes"], bon: 3, aide: "Amies est féminin pluriel : on écrit contentes." },
  { n: 3, q: "Les belles chouettes ___ volent la nuit.", choix: ["blanches", "blanc", "blanche", "blancs"], bon: 0, aide: "Chouettes est féminin pluriel : blanc devient blanches." },
  { n: 3, q: "Mon chat et mon chien sont très ___.", choix: ["gentil", "gentils", "gentille", "gentilles"], bon: 1, aide: "Chat et chien sont masculins : on écrit gentils." },
  { n: 3, q: "Ma sœur et ma cousine sont ___ de partir.", choix: ["prête", "prêts", "prêtes", "prêt"], bon: 2, aide: "Sœur et cousine sont féminins : on écrit prêtes." },
  { n: 1, q: "Léo ___ au ballon.", choix: ["jouent", "joue", "jouons"], bon: 1, aide: "Avec il, elle ou un seul nom, le verbe jouer finit par -e : Léo joue." },
  { n: 1, q: "Les enfants ___ dans la cour.", choix: ["jouent", "joue", "jouons"], bon: 0, aide: "Avec ils, elles ou plusieurs noms, le verbe finit par -ent : jouent." },
  { n: 1, q: "Nous ___ avec le chien.", choix: ["jouent", "joue", "jouons"], bon: 2, aide: "Avec nous, le verbe finit par -ons : nous jouons." },
  { n: 1, q: "Tu ___ une chanson.", choix: ["chante", "chantes", "chantent"], bon: 1, aide: "Avec tu, le verbe finit par -es : tu chantes." },
  { n: 1, q: "Je ___ une pomme.", choix: ["mange", "manges", "mangent"], bon: 0, aide: "Avec je, le verbe finit par -e : je mange." },
  { n: 2, q: "Les oiseaux ___ très haut.", choix: ["vole", "voles", "volent"], bon: 2, aide: "Les oiseaux = ils. Avec ils, le verbe finit par -ent : volent." },
  { n: 2, q: "Léo et Inès ___ un film.", choix: ["regarde", "regardent", "regardes"], bon: 1, aide: "Léo et Inès = ils. Avec ils, le verbe finit par -ent." },
  { n: 2, q: "Vous ___ trop vite.", choix: ["parlez", "parle", "parlent"], bon: 0, aide: "Avec vous, le verbe finit par -ez : vous parlez." },
  { n: 2, q: "Elles ___ les chats.", choix: ["aime", "aimes", "aiment"], bon: 2, aide: "Avec elles, le verbe finit par -ent : elles aiment." },
  { n: 2, q: "Le lapin et le chat ___ ensemble.", choix: ["dort", "dorment", "dors"], bon: 1, aide: "Le lapin et le chat = ils : on écrit dorment." },
  { n: 2, q: "Ils ___ au zoo ce matin.", choix: ["vont", "va", "vas"], bon: 0, aide: "Le verbe aller fait ils vont." },
  { n: 2, q: "Nous ___ contents de te voir.", choix: ["sont", "êtes", "sommes"], bon: 2, aide: "Le verbe être fait nous sommes." },
  { n: 2, q: "Elles ___ deux chats.", choix: ["a", "ont", "as"], bon: 1, aide: "Le verbe avoir fait elles ont." },
  { n: 2, q: "Tu ___ un beau gâteau.", choix: ["fais", "fait", "font"], bon: 0, aide: "Le verbe faire fait tu fais." },
  { n: 3, q: "Les chiens de ma voisine ___ dans le jardin.", choix: ["court", "cours", "courent"], bon: 2, aide: "Le sujet est « les chiens », pas « ma voisine » : le verbe est au pluriel, courent." },
  { n: 3, q: "Le chat, avec ses deux petits, ___ dans le panier.", choix: ["dorment", "dort", "dors"], bon: 1, aide: "Le sujet est « le chat » : le verbe est au singulier, dort." },
  { n: 3, q: "La classe de Zoé ___ au musée.", choix: ["va", "vont", "vas"], bon: 0, aide: "Le sujet est « la classe » : singulier, donc va." },
  { n: 3, q: "Les chouettes sont ___ tôt.", choix: ["parties", "parti", "partie", "partis"], bon: 0, aide: "Avec être, le participe passé s'accorde avec le sujet : chouettes est féminin pluriel." },
  { n: 3, q: "Léa est ___ à l'école à pied.", choix: ["allé", "allée", "allés", "allées"], bon: 1, aide: "Avec être, le participe passé s'accorde avec le sujet : Léa est féminin singulier." },
  { n: 3, q: "Les garçons sont ___ au zoo.", choix: ["allé", "allée", "allés", "allées"], bon: 2, aide: "Avec être, le participe passé s'accorde avec le sujet : garçons est masculin pluriel." },
  { n: 3, q: "Ma sœur est ___ hier soir.", choix: ["rentré", "rentrés", "rentrées", "rentrée"], bon: 3, aide: "Avec être, le participe passé s'accorde avec le sujet : sœur est féminin singulier." },
  { n: 3, q: "Les lapins sont ___ dans leur terrier.", choix: ["entrés", "entré", "entrée", "entrées"], bon: 0, aide: "Avec être, le participe passé s'accorde avec le sujet : lapins est masculin pluriel." },
  { n: 3, q: "Inès et Jade sont ___ au parc.", choix: ["venu", "venues", "venue", "venus"], bon: 1, aide: "Avec être, le participe passé s'accorde avec le sujet : Inès et Jade, féminin pluriel." },
  { n: 3, q: "Le chat est ___ sur le toit.", choix: ["montée", "montés", "monté", "montées"], bon: 2, aide: "Avec être, le participe passé s'accorde avec le sujet : chat est masculin singulier." },
  { n: 3, q: "Les filles sont ___ en avance.", choix: ["arrivé", "arrivée", "arrivés", "arrivées"], bon: 3, aide: "Avec être, le participe passé s'accorde avec le sujet : filles est féminin pluriel." },
  { n: 2, q: "Les chiens ___ après la balle.", choix: ["courent", "court", "cours"], bon: 0, aide: "Les chiens = ils. Avec ils, le verbe finit par -ent : courent." },
  { n: 2, q: "Nous ___ une chanson à la fête.", choix: ["chantent", "chante", "chantons"], bon: 2, aide: "Avec nous, le verbe finit par -ons : nous chantons." },
  { n: 2, q: "Vous ___ un beau dessin.", choix: ["fait", "faites", "faisez"], bon: 1, aide: "Le verbe faire fait vous faites." },
  { n: 2, q: "Tu ___ à la cantine.", choix: ["manges", "mange", "mangent"], bon: 0, aide: "Avec tu, le verbe finit par -es : tu manges." },
  { n: 2, q: "Ma sœur ___ du piano.", choix: ["jouent", "jouons", "joue"], bon: 2, aide: "Ma sœur = elle. Avec elle, le verbe finit par -e : joue." },
  { n: 2, q: "Les poules ___ des œufs.", choix: ["pond", "pondent", "ponds"], bon: 1, aide: "Les poules = elles. Avec elles, le verbe finit par -ent : pondent." },
  { n: 2, q: "Les vaches ___ de l'herbe.", choix: ["mangent", "mange", "manges"], bon: 0, aide: "Les vaches = elles. Avec elles, le verbe finit par -ent : mangent." },
  { n: 2, q: "Les enfants ___ leurs devoirs.", choix: ["fait", "fais", "font"], bon: 2, aide: "Le verbe faire fait ils font." },
  { n: 2, q: "Mes parents ___ dans le jardin.", choix: ["travaille", "travaillent", "travailles"], bon: 1, aide: "Mes parents = ils. Avec ils, le verbe finit par -ent." },
  { n: 2, q: "Vous ___ un beau chapeau.", choix: ["avez", "avons", "ont"], bon: 0, aide: "Le verbe avoir fait vous avez." },
  { n: 2, q: "Elles ___ à la piscine.", choix: ["va", "vas", "vont"], bon: 2, aide: "Le verbe aller fait elles vont." },
  { n: 2, q: "Nous ___ au parc.", choix: ["vont", "allons", "allez"], bon: 1, aide: "Le verbe aller fait nous allons." },
  { n: 2, q: "Tu ___ très gentille.", choix: ["es", "est", "êtes"], bon: 0, aide: "Le verbe être fait tu es." },
  { n: 2, q: "Au zoo, nous voyons des ___.", choix: ["éléphant", "éléphantx", "éléphants"], bon: 2, aide: "Au pluriel, on ajoute en général un s à la fin du nom." },
  { n: 2, q: "Dans le ciel, il y a des ___.", choix: ["nuage", "nuages", "nuagex"], bon: 1, aide: "Au pluriel, on ajoute en général un s à la fin du nom." },
  { n: 2, q: "Les enfants mettent leurs ___.", choix: ["manteaus", "manteaux"], bon: 1, aide: "Les mots en -eau prennent un x au pluriel : un oiseau, des oiseaux." },
  { n: 2, q: "Au marché, on achète des ___.", choix: ["chapeaux", "chapeaus"], bon: 0, aide: "Les mots en -eau prennent un x au pluriel : un oiseau, des oiseaux." },
  { n: 2, q: "Un lion, une ___.", choix: ["lione", "lionne", "lion"], bon: 1, aide: "Lion devient lionne : on double le n." },
  { n: 2, q: "Un ami, une ___.", choix: ["amie", "ami", "amy"], bon: 0, aide: "Ami devient amie : on ajoute un e." },
  { n: 2, q: "Un cousin, une ___.", choix: ["cousin", "cousse", "cousine"], bon: 2, aide: "Cousin devient cousine : on ajoute un e." },
  { n: 2, q: "Les ___ fleurs sentent bon.", choix: ["jolies", "joli", "jolie", "jolis"], bon: 0, aide: "Fleurs est féminin pluriel : on écrit jolies." },
  { n: 2, q: "Mes chaussures sont ___.", choix: ["neuf", "neuves", "neuve", "neufs"], bon: 1, aide: "Chaussures est féminin pluriel : neuf devient neuves." },
  { n: 2, q: "Les grands arbres sont ___.", choix: ["vert", "verte", "verts", "vertes"], bon: 2, aide: "Arbres est masculin pluriel : on écrit verts." },
  { n: 2, q: "Ma tortue est très ___.", choix: ["doux", "douce", "douces"], bon: 1, aide: "Tortue est féminin singulier : doux devient douce." },
];

export const HOMOPHONES: ItemChoix[] = [
  { n: 1, q: "Le chat ___ faim.", choix: ["à", "a"], bon: 1, aide: "a : on peut dire avait. À : on ne peut pas dire avait." },
  { n: 1, q: "Nous allons ___ l'école.", choix: ["à", "a"], bon: 0, aide: "à : on ne peut pas dire avait. a : on peut dire avait." },
  { n: 1, q: "Léo ___ un petit chien.", choix: ["à", "a"], bon: 1, aide: "a : on peut dire avait. À : on ne peut pas dire avait." },
  { n: 1, q: "Je donne une carotte ___ mon lapin.", choix: ["à", "a"], bon: 0, aide: "à : on ne peut pas dire avait. a : on peut dire avait." },
  { n: 1, q: "Inès ___ mangé une pomme.", choix: ["à", "a"], bon: 1, aide: "a : on peut dire avait. À : on ne peut pas dire avait." },
  { n: 2, q: "La chouette ___ de grands yeux.", choix: ["a", "à"], bon: 0, aide: "a : on peut dire avait. À : on ne peut pas dire avait." },
  { n: 2, q: "Tom joue ___ la balle avec Sami.", choix: ["a", "à"], bon: 1, aide: "à : on ne peut pas dire avait. a : on peut dire avait." },
  { n: 2, q: "Ma sœur ___ dormi chez mamie.", choix: ["a", "à"], bon: 0, aide: "a : on peut dire avait. À : on ne peut pas dire avait." },
  { n: 2, q: "Le zoo est ___ côté de la gare.", choix: ["a", "à"], bon: 1, aide: "à : on ne peut pas dire avait. a : on peut dire avait." },
  { n: 2, q: "Qui ___ vu mon crayon ?", choix: ["a", "à"], bon: 0, aide: "a : on peut dire avait. À : on ne peut pas dire avait." },
  { n: 2, q: "Elle pense ___ son lapin.", choix: ["a", "à"], bon: 1, aide: "à : on ne peut pas dire avait. a : on peut dire avait." },
  { n: 1, q: "Le ciel ___ bleu.", choix: ["est", "et"], bon: 0, aide: "est : on peut dire était. et : on peut dire et puis." },
  { n: 1, q: "Jade ___ Lina jouent ensemble.", choix: ["est", "et"], bon: 1, aide: "et : on peut dire et puis. est : on peut dire était." },
  { n: 1, q: "Mon chat ___ doux.", choix: ["est", "et"], bon: 0, aide: "est : on peut dire était. et : on peut dire et puis." },
  { n: 1, q: "J'aime les pommes ___ les poires.", choix: ["est", "et"], bon: 1, aide: "et : on peut dire et puis. est : on peut dire était." },
  { n: 2, q: "Le lapin ___ dans son terrier.", choix: ["est", "et"], bon: 0, aide: "est : on peut dire était. et : on peut dire et puis." },
  { n: 2, q: "Léo ___ Sami sont amis.", choix: ["est", "et"], bon: 1, aide: "et : on peut dire et puis. est : on peut dire était." },
  { n: 2, q: "Le chien ___ très content.", choix: ["est", "et"], bon: 0, aide: "est : on peut dire était. et : on peut dire et puis." },
  { n: 2, q: "Elle ouvre la porte ___ elle sort.", choix: ["est", "et"], bon: 1, aide: "et : on peut dire et puis. est : on peut dire était." },
  { n: 2, q: "Où ___ ton cartable ?", choix: ["est", "et"], bon: 0, aide: "est : on peut dire était. et : on peut dire et puis." },
  { n: 2, q: "Zoé mange du pain ___ du fromage.", choix: ["est", "et"], bon: 1, aide: "et : on peut dire et puis. est : on peut dire était." },
  { n: 1, q: "À midi, ___ mange à la cantine.", choix: ["on", "ont"], bon: 0, aide: "on : on peut dire il ou elle. ont : on peut dire avaient." },
  { n: 1, q: "Les chats ___ faim.", choix: ["on", "ont"], bon: 1, aide: "ont : on peut dire avaient. on : on peut dire il ou elle." },
  { n: 1, q: "Les oiseaux ___ des plumes.", choix: ["ont", "on"], bon: 0, aide: "ont : on peut dire avaient. on : on peut dire il ou elle." },
  { n: 1, q: "Le soir, ___ lit une histoire.", choix: ["ont", "on"], bon: 1, aide: "on : on peut dire il ou elle. ont : on peut dire avaient." },
  { n: 2, q: "Les enfants ___ gagné le jeu.", choix: ["ont", "on"], bon: 0, aide: "ont : on peut dire avaient. on : on peut dire il ou elle." },
  { n: 2, q: "Dans la classe, ___ range les affaires.", choix: ["ont", "on"], bon: 1, aide: "on : on peut dire il ou elle. ont : on peut dire avaient." },
  { n: 2, q: "Ils ___ un beau jardin.", choix: ["ont", "on"], bon: 0, aide: "ont : on peut dire avaient. on : on peut dire il ou elle." },
  { n: 2, q: "Quand il pleut, ___ reste à la maison.", choix: ["ont", "on"], bon: 1, aide: "on : on peut dire il ou elle. ont : on peut dire avaient." },
  { n: 2, q: "Les abeilles ___ fait du miel.", choix: ["ont", "on"], bon: 0, aide: "ont : on peut dire avaient. on : on peut dire il ou elle." },
  { n: 1, q: "Léo range ___ sac.", choix: ["sont", "son"], bon: 1, aide: "son : on peut dire mon ou ton. sont : on peut dire étaient." },
  { n: 1, q: "Les lapins ___ dans le pré.", choix: ["sont", "son"], bon: 0, aide: "sont : on peut dire étaient. son : on peut dire mon ou ton." },
  { n: 1, q: "Le chien mange ___ os.", choix: ["sont", "son"], bon: 1, aide: "son : on peut dire mon ou ton. sont : on peut dire étaient." },
  { n: 1, q: "Ils ___ contents.", choix: ["sont", "son"], bon: 0, aide: "sont : on peut dire étaient. son : on peut dire mon ou ton." },
  { n: 2, q: "Les enfants ___ à l'école.", choix: ["son", "sont"], bon: 1, aide: "sont : on peut dire étaient. son : on peut dire mon ou ton." },
  { n: 2, q: "Tom a perdu ___ crayon.", choix: ["son", "sont"], bon: 0, aide: "son : on peut dire mon ou ton. sont : on peut dire étaient." },
  { n: 2, q: "Zoé caresse ___ chat.", choix: ["sont", "son"], bon: 1, aide: "son : on peut dire mon ou ton. sont : on peut dire étaient." },
  { n: 2, q: "Mes amis ___ partis.", choix: ["sont", "son"], bon: 0, aide: "sont : on peut dire étaient. son : on peut dire mon ou ton." },
  { n: 2, q: "Le koala dort sur ___ arbre.", choix: ["sont", "son"], bon: 1, aide: "son : on peut dire mon ou ton. sont : on peut dire étaient." },
  { n: 2, q: "Ces fleurs ___ jolies.", choix: ["sont", "son"], bon: 0, aide: "sont : on peut dire étaient. son : on peut dire mon ou ton." },
  { n: 2, q: "Veux-tu du thé ___ du lait ?", choix: ["où", "ou"], bon: 1, aide: "ou : on peut dire ou bien. où : on parle d'un lieu." },
  { n: 2, q: "Dis-moi ___ tu vas.", choix: ["où", "ou"], bon: 0, aide: "où : on parle d'un lieu, on ne peut pas dire ou bien. ou : on peut dire ou bien." },
  { n: 2, q: "Le lapin est dans le terrier ___ dans le jardin.", choix: ["où", "ou"], bon: 1, aide: "ou : on peut dire ou bien. où : on parle d'un lieu." },
  { n: 2, q: "Voici la maison ___ vit le chien.", choix: ["où", "ou"], bon: 0, aide: "où : on parle d'un lieu, on ne peut pas dire ou bien. ou : on peut dire ou bien." },
  { n: 2, q: "Tu préfères le chat ___ le chien ?", choix: ["où", "ou"], bon: 1, aide: "ou : on peut dire ou bien. où : on parle d'un lieu." },
  { n: 2, q: "Je ne sais pas ___ est mon cartable.", choix: ["où", "ou"], bon: 0, aide: "où : on parle d'un lieu, on ne peut pas dire ou bien. ou : on peut dire ou bien." },
  { n: 2, q: "La ferme ___ vivent les poules est grande.", choix: ["ou", "où"], bon: 1, aide: "où : on parle d'un lieu, on ne peut pas dire ou bien. ou : on peut dire ou bien." },
  { n: 2, q: "On joue au ballon ___ aux cartes ?", choix: ["ou", "où"], bon: 0, aide: "ou : on peut dire ou bien. où : on parle d'un lieu." },
  { n: 2, q: "Regarde ___ jolies fleurs, là-bas !", choix: ["ses", "ces"], bon: 1, aide: "ces : on montre, on peut dire ceux-ci. ses : on peut dire mes, c'est à lui ou à elle." },
  { n: 2, q: "Zoé prend son sac et ___ propres cahiers.", choix: ["ses", "ces"], bon: 0, aide: "ses : on peut dire mes, c'est à lui ou à elle. ces : on montre, on peut dire ceux-ci." },
  { n: 2, q: "Le chien retrouve ___ maîtres.", choix: ["ces", "ses"], bon: 1, aide: "ses : on peut dire mes, c'est à lui ou à elle. ces : on montre, on peut dire ceux-ci." },
  { n: 2, q: "Regarde ___ chevaux qui galopent !", choix: ["ces", "ses"], bon: 0, aide: "ces : on montre, on peut dire ceux-ci. ses : on peut dire mes, c'est à lui ou à elle." },
  { n: 2, q: "Inès range ___ propres jouets dans sa chambre.", choix: ["ces", "ses"], bon: 1, aide: "ses : on peut dire mes, c'est à lui ou à elle. ces : on montre, on peut dire ceux-ci." },
  { n: 2, q: "Tu as vu ___ oiseaux, là-haut ?", choix: ["ces", "ses"], bon: 0, aide: "ces : on montre, on peut dire ceux-ci. ses : on peut dire mes, c'est à lui ou à elle." },
  { n: 2, q: "Léo met ___ propres chaussures et son manteau.", choix: ["ces", "ses"], bon: 1, aide: "ses : on peut dire mes, c'est à lui ou à elle. ces : on montre, on peut dire ceux-ci." },
  { n: 2, q: "Regarde, ___ mon lapin !", choix: ["c'est", "s'est"], bon: 0, aide: "c'est : on peut dire cela est. s'est : on peut dire il s'était." },
  { n: 2, q: "Le chat ___ endormi sur le canapé.", choix: ["c'est", "s'est"], bon: 1, aide: "s'est : on peut dire il s'était. c'est : on peut dire cela est." },
  { n: 2, q: "Léo ___ lavé les mains.", choix: ["s'est", "c'est"], bon: 0, aide: "s'est : on peut dire il s'était. c'est : on peut dire cela est." },
  { n: 2, q: "Je crois que ___ un hérisson.", choix: ["s'est", "c'est"], bon: 1, aide: "c'est : on peut dire cela est. s'est : on peut dire il s'était." },
  { n: 2, q: "Ma sœur ___ levée tôt.", choix: ["s'est", "c'est"], bon: 0, aide: "s'est : on peut dire il s'était. c'est : on peut dire cela est." },
  { n: 2, q: "Avec toi, ___ toujours drôle.", choix: ["s'est", "c'est"], bon: 1, aide: "c'est : on peut dire cela est. s'est : on peut dire il s'était." },
  { n: 2, q: "Le lapin ___ caché sous la table.", choix: ["s'est", "c'est"], bon: 0, aide: "s'est : on peut dire il s'était. c'est : on peut dire cela est." },
  { n: 2, q: "Aujourd'hui, ___ mon anniversaire.", choix: ["s'est", "c'est"], bon: 1, aide: "c'est : on peut dire cela est. s'est : on peut dire il s'était." },
  { n: 3, q: "Le chien ___ lave.", choix: ["se", "ce"], bon: 0, aide: "se : on peut dire me ou te devant un verbe. ce : on peut dire cet, cette ou un devant un nom." },
  { n: 3, q: "Je range ___ cahier.", choix: ["se", "ce"], bon: 1, aide: "ce : on peut dire cet, cette ou un devant un nom. se : on peut dire me ou te devant un verbe." },
  { n: 3, q: "Léo ___ lève tôt.", choix: ["se", "ce"], bon: 0, aide: "se : on peut dire me ou te devant un verbe. ce : on peut dire cet, cette ou un devant un nom." },
  { n: 3, q: "Regarde ___ oiseau !", choix: ["se", "ce"], bon: 1, aide: "ce : on peut dire cet, cette ou un devant un nom. se : on peut dire me ou te devant un verbe." },
  { n: 3, q: "Elle ___ promène avec son chien.", choix: ["se", "ce"], bon: 0, aide: "se : on peut dire me ou te devant un verbe. ce : on peut dire cet, cette ou un devant un nom." },
  { n: 3, q: "Je préfère ___ livre rouge.", choix: ["se", "ce"], bon: 1, aide: "ce : on peut dire cet, cette ou un devant un nom. se : on peut dire me ou te devant un verbe." },
  { n: 3, q: "La chouette ___ réveille le soir.", choix: ["se", "ce"], bon: 0, aide: "se : on peut dire me ou te devant un verbe. ce : on peut dire cet, cette ou un devant un nom." },
  { n: 3, q: "Qui a mangé ___ gâteau ?", choix: ["se", "ce"], bon: 1, aide: "ce : on peut dire cet, cette ou un devant un nom. se : on peut dire me ou te devant un verbe." },
  { n: 3, q: "Le chat ___ cache sous le lit.", choix: ["se", "ce"], bon: 0, aide: "se : on peut dire me ou te devant un verbe. ce : on peut dire cet, cette ou un devant un nom." },
  { n: 3, q: "Inès aime ___ jeu.", choix: ["se", "ce"], bon: 1, aide: "ce : on peut dire cet, cette ou un devant un nom. se : on peut dire me ou te devant un verbe." },
  { n: 2, q: "J'aime les chats, ___ je préfère les chiens.", choix: ["mais", "mes"], bon: 0, aide: "mais : on peut dire pourtant. mes : on peut dire tes." },
  { n: 2, q: "Léo range ___ jouets.", choix: ["mais", "mes"], bon: 1, aide: "mes : on peut dire tes. mais : on peut dire pourtant." },
  { n: 2, q: "Le chien est petit, ___ rapide.", choix: ["mais", "mes"], bon: 0, aide: "mais : on peut dire pourtant. mes : on peut dire tes." },
  { n: 2, q: "Je prends ___ livres.", choix: ["mais", "mes"], bon: 1, aide: "mes : on peut dire tes. mais : on peut dire pourtant." },
  { n: 2, q: "Je veux jouer, ___ il pleut.", choix: ["mais", "mes"], bon: 0, aide: "mais : on peut dire pourtant. mes : on peut dire tes." },
  { n: 2, q: "Papa lit ___ histoires préférées.", choix: ["mais", "mes"], bon: 1, aide: "mes : on peut dire tes. mais : on peut dire pourtant." },
  { n: 2, q: "Tom a perdu ___ gants.", choix: ["mes", "mais"], bon: 0, aide: "mes : on peut dire tes. mais : on peut dire pourtant." },
  { n: 2, q: "Il est tard, ___ nous jouons encore.", choix: ["mes", "mais"], bon: 1, aide: "mais : on peut dire pourtant. mes : on peut dire tes." },
];

export const LECTURE: { n: 1 | 2 | 3; titre: string; texte: string; questions: { q: string; choix: string[]; bon: number; aide: string }[] }[] = [
  {
    "n": 1,
    "titre": "Le koala",
    "texte": "Le koala vit en Australie. Il passe presque toute la journée dans un arbre. Il mange surtout des feuilles d'eucalyptus. Il dort beaucoup. Ses griffes sont fortes : elles l'aident à s'accrocher aux branches. Il a de petites oreilles rondes et un gros nez noir. Le bébé koala grandit dans la poche de sa maman. Puis il monte sur son dos pour découvrir le monde.",
    "questions": [
      {
        "q": "Que mange surtout le koala ?",
        "choix": [
          "des feuilles d'eucalyptus",
          "des carottes",
          "des poissons"
        ],
        "bon": 0,
        "aide": "Le texte dit : « Il mange surtout des feuilles d'eucalyptus. »"
      },
      {
        "q": "Que peut-on comprendre sur le bébé koala ?",
        "choix": [
          "Il reste toute sa vie dans la poche.",
          "Il vit tout seul dès sa naissance.",
          "Il quitte la poche quand il grandit."
        ],
        "bon": 2,
        "aide": "Il est d'abord dans la poche, puis il monte sur le dos : il grandit."
      },
      {
        "q": "Dans « Puis il monte sur son dos », qui est « il » ?",
        "choix": [
          "l'arbre",
          "le bébé koala",
          "l'Australie"
        ],
        "bon": 1,
        "aide": "Le mot « il » remplace le bébé koala, dont on vient de parler."
      }
    ]
  },
  {
    "n": 1,
    "titre": "La chouette",
    "texte": "La chouette dort le jour. Quand la nuit arrive, elle se réveille. Elle a de grands yeux ronds qui voient bien dans le noir. Ses plumes sont douces, alors elle vole sans faire de bruit. Sa tête peut tourner très loin, presque jusqu'à regarder derrière elle. Le jour, elle se cache dans un arbre creux ou dans un vieux grenier. Elle cherche à manger des souris et des insectes.",
    "questions": [
      {
        "q": "Quand la chouette se réveille-t-elle ?",
        "choix": [
          "le matin",
          "quand la nuit arrive",
          "à midi"
        ],
        "bon": 1,
        "aide": "Le texte dit : « Quand la nuit arrive, elle se réveille. »"
      },
      {
        "q": "Si Léonie veut voir une chouette, quand doit-elle regarder ?",
        "choix": [
          "le soir ou la nuit",
          "en plein jour",
          "au petit déjeuner"
        ],
        "bon": 0,
        "aide": "La chouette dort le jour et se réveille la nuit."
      },
      {
        "q": "Dans le texte, « douces » veut dire :",
        "choix": [
          "très bruyantes",
          "sucrées",
          "agréables à toucher"
        ],
        "bon": 2,
        "aide": "Des plumes douces sont agréables à toucher."
      }
    ]
  },
  {
    "n": 1,
    "titre": "Le hérisson",
    "texte": "Le hérisson a le dos couvert de piquants. Il aime les jardins avec des buissons. Il se déplace surtout la nuit. Les petits boivent le lait de leur maman, car le hérisson est un mammifère. Quand il a peur, il se met en boule. Il sort le soir et mange des vers, des limaces et des insectes. En hiver, il fait un long sommeil dans un tas de feuilles.",
    "questions": [
      {
        "q": "Que fait le hérisson quand il a peur ?",
        "choix": [
          "Il saute dans l'eau.",
          "Il monte dans un arbre.",
          "Il se met en boule."
        ],
        "bon": 2,
        "aide": "Le texte dit : « Quand il a peur, il se met en boule. »"
      },
      {
        "q": "Pourquoi le hérisson se met-il en boule ?",
        "choix": [
          "pour jouer avec Léonie",
          "pour se protéger avec ses piquants",
          "pour manger des vers"
        ],
        "bon": 1,
        "aide": "En boule, il cache son ventre et montre ses piquants : il se protège."
      },
      {
        "q": "Dans « Il sort le soir », qui est « il » ?",
        "choix": [
          "le hérisson",
          "le dos",
          "l'hiver"
        ],
        "bon": 0,
        "aide": "Le mot « il » remplace le hérisson."
      }
    ]
  },
  {
    "n": 1,
    "titre": "La tortue de Jade",
    "texte": "Jade a une tortue qui s'appelle Mimi. Mimi marche très lentement. Elle a de petites pattes et une petite queue. Le midi, elle se cache à l'ombre d'un buisson. Elle porte sa maison sur son dos : c'est sa carapace. Le matin, Mimi mange une feuille de salade. Puis elle se repose au soleil. Jade lui sourit.",
    "questions": [
      {
        "q": "Comment s'appelle la tortue de Jade ?",
        "choix": [
          "Mimi",
          "Jade",
          "Salade"
        ],
        "bon": 0,
        "aide": "Le texte dit : « une tortue qui s'appelle Mimi »."
      },
      {
        "q": "Que veut dire « elle porte sa maison sur son dos » ?",
        "choix": [
          "La tortue porte une vraie maison.",
          "La tortue habite dans un arbre.",
          "La tortue a une carapace sur le dos."
        ],
        "bon": 2,
        "aide": "La carapace est comme une maison que la tortue garde sur elle."
      },
      {
        "q": "Dans « Jade lui sourit », à qui sourit Jade ?",
        "choix": [
          "à la salade",
          "à Mimi",
          "au soleil"
        ],
        "bon": 1,
        "aide": "Le mot « lui » remplace Mimi, la tortue."
      }
    ]
  },
  {
    "n": 2,
    "titre": "Les abeilles",
    "texte": "Les abeilles vivent dans une ruche. Une ruche abrite beaucoup d'abeilles. Au centre vit la reine, qui pond les œufs. Chaque abeille a son travail. Certaines nettoient la ruche, d'autres partent chercher des fleurs. Avec leur longue langue, les butineuses boivent le nectar des fleurs. Elles le rapportent à la ruche, et c'est ainsi que se fabrique le miel. En allant d'une fleur à l'autre, les abeilles transportent aussi du pollen. Grâce à elles, beaucoup de plantes donnent des fruits.",
    "questions": [
      {
        "q": "Avec quoi les abeilles fabriquent-elles le miel ?",
        "choix": [
          "avec des feuilles",
          "avec le nectar des fleurs",
          "avec de l'eau de pluie"
        ],
        "bon": 1,
        "aide": "Le texte dit que les butineuses rapportent le nectar à la ruche, et que cela fabrique le miel."
      },
      {
        "q": "Pourquoi les abeilles sont-elles utiles aux plantes ?",
        "choix": [
          "Elles transportent le pollen d'une fleur à l'autre.",
          "Elles arrosent les fleurs.",
          "Elles mangent les mauvaises herbes."
        ],
        "bon": 0,
        "aide": "En transportant le pollen, les abeilles aident les plantes à donner des fruits."
      },
      {
        "q": "Que veut dire « butineuses » ?",
        "choix": [
          "des abeilles qui nettoient la ruche",
          "des abeilles qui dorment",
          "des abeilles qui récoltent le nectar sur les fleurs"
        ],
        "bon": 2,
        "aide": "Butiner, c'est aller de fleur en fleur pour récolter le nectar."
      }
    ]
  },
  {
    "n": 2,
    "titre": "La girafe",
    "texte": "La girafe est le plus haut des animaux de la savane. Elle vit en Afrique. Elle a de longues pattes fines et une robe à taches brunes. Elle peut rester longtemps sans boire, car les feuilles contiennent de l'eau. Son cou très long lui permet d'attraper les feuilles tout en haut des arbres. Elle aime surtout les feuilles d'acacia. Sa langue est longue, elle l'enroule autour des branches. Les bébés girafes sont déjà plus grands qu'un enfant quand ils naissent.",
    "questions": [
      {
        "q": "Où vit la girafe ?",
        "choix": [
          "en Australie",
          "au pôle Nord",
          "en Afrique"
        ],
        "bon": 2,
        "aide": "Le texte dit : « Elle vit en Afrique. »"
      },
      {
        "q": "Pourquoi la girafe a-t-elle besoin d'un cou très long ?",
        "choix": [
          "pour mieux nager",
          "pour atteindre les feuilles tout en haut des arbres",
          "pour dormir par terre"
        ],
        "bon": 1,
        "aide": "Son long cou lui permet d'attraper les feuilles en haut des arbres."
      },
      {
        "q": "Dans « Son cou très long lui permet d'attraper les feuilles », qui est « lui » ?",
        "choix": [
          "la girafe",
          "l'arbre",
          "la savane"
        ],
        "bon": 0,
        "aide": "Le mot « lui » remplace la girafe, dont on parle."
      }
    ]
  },
  {
    "n": 2,
    "titre": "La chauve-souris",
    "texte": "La chauve-souris est le seul mammifère qui sait vraiment voler. Le jour, elle dort la tête en bas, accrochée dans une grotte ou dans un arbre. Le soir, elle part chercher des insectes. Elle est très utile, car elle en mange beaucoup. Beaucoup de chauves-souris vivent en groupe. Dans le noir, elle utilise ses oreilles : elle lance de petits cris que nous n'entendons pas. Quand un cri rebondit sur un objet, elle l'entend revenir et elle sait où se trouve l'objet. On appelle cela l'écho.",
    "questions": [
      {
        "q": "Comment dort la chauve-souris ?",
        "choix": [
          "la tête en bas",
          "sur le dos",
          "debout dans l'herbe"
        ],
        "bon": 0,
        "aide": "Le texte dit qu'elle dort la tête en bas."
      },
      {
        "q": "Pourquoi la chauve-souris peut-elle voler dans le noir sans se cogner ?",
        "choix": [
          "Elle allume une lumière.",
          "Elle suit les étoiles.",
          "Elle écoute l'écho de ses cris."
        ],
        "bon": 2,
        "aide": "Elle entend revenir ses cris et sait où sont les objets."
      },
      {
        "q": "Que veut dire « rebondit » ?",
        "choix": [
          "tombe par terre",
          "repart en arrière après avoir touché quelque chose",
          "devient plus gros"
        ],
        "bon": 1,
        "aide": "Une balle qui rebondit repart en arrière : un cri aussi."
      }
    ]
  },
  {
    "n": 2,
    "titre": "Biscotte, le chien de Sami",
    "texte": "Sami a un chien qui s'appelle Biscotte. Chaque matin, Biscotte attend près de la porte. Quand Sami met ses chaussures, le chien remue la queue. Il sait que la promenade va commencer. Parfois, Biscotte rencontre un autre chien. Les deux chiens se sentent le museau, puis ils jouent ensemble. Sami rit et dit : « Tu es un bon chien ! » Dans le parc, Biscotte court après une balle, puis il la rapporte à Sami. Le soir, il est fatigué et il s'endort dans son panier.",
    "questions": [
      {
        "q": "Quand Biscotte remue-t-il la queue ?",
        "choix": [
          "quand Sami dort",
          "quand Sami met ses chaussures",
          "quand le soir arrive"
        ],
        "bon": 1,
        "aide": "Le texte dit : « Quand Sami met ses chaussures, le chien remue la queue. »"
      },
      {
        "q": "Comment se sent Biscotte quand Sami met ses chaussures ?",
        "choix": [
          "content",
          "triste",
          "fâché"
        ],
        "bon": 0,
        "aide": "Un chien qui remue la queue et attend la promenade est content."
      },
      {
        "q": "Dans « il la rapporte à Sami », que veut dire « la » ?",
        "choix": [
          "la queue",
          "la promenade",
          "la balle"
        ],
        "bon": 2,
        "aide": "Biscotte court après la balle, puis il rapporte la balle."
      }
    ]
  },
  {
    "n": 2,
    "titre": "Le poisson-clown",
    "texte": "Le poisson-clown est un petit poisson orange avec des bandes blanches. Il vit dans la mer chaude, près des récifs de corail. Il se cache parmi les longs bras d'une anémone de mer. Les piquants de l'anémone ne lui font pas de mal, car sa peau est couverte d'une sorte de gel. Il mange de minuscules algues et de petits animaux de la mer. L'anémone le protège, et le poisson-clown aide à garder l'anémone propre. Ils s'aident l'un l'autre.",
    "questions": [
      {
        "q": "De quelle couleur est le poisson-clown ?",
        "choix": [
          "tout bleu",
          "rouge avec des taches noires",
          "orange avec des bandes blanches"
        ],
        "bon": 2,
        "aide": "Le texte dit qu'il est orange avec des bandes blanches."
      },
      {
        "q": "Pourquoi dit-on que le poisson et l'anémone s'aident ?",
        "choix": [
          "Ils se battent.",
          "Chacun rend service à l'autre.",
          "Ils mangent la même chose."
        ],
        "bon": 1,
        "aide": "L'anémone protège le poisson, et le poisson garde l'anémone propre."
      },
      {
        "q": "Que veut dire « protège » ?",
        "choix": [
          "garde en sécurité",
          "fait peur",
          "donne à manger"
        ],
        "bon": 0,
        "aide": "Protéger, c'est mettre en sécurité."
      }
    ]
  },
  {
    "n": 2,
    "titre": "Le panda géant",
    "texte": "Le panda géant vit dans les montagnes de Chine. Il a un pelage blanc avec des taches noires autour des yeux, sur les oreilles et sur les pattes. Il passe beaucoup de temps à se reposer. Il mange presque uniquement du bambou, et il en mange pendant de nombreuses heures chaque jour. Pour tenir le bambou, il se sert de ses pattes de devant comme de petites mains. Le bébé panda est tout petit à sa naissance et il reste longtemps près de sa maman.",
    "questions": [
      {
        "q": "Que mange presque uniquement le panda ?",
        "choix": [
          "du bambou",
          "des fraises",
          "du poisson"
        ],
        "bon": 0,
        "aide": "Le texte dit : « Il mange presque uniquement du bambou. »"
      },
      {
        "q": "Comment voit-on que le bébé panda a besoin de sa maman ?",
        "choix": [
          "Il part tout de suite.",
          "Il vit dans un arbre.",
          "Il reste longtemps près d'elle."
        ],
        "bon": 2,
        "aide": "Le bébé reste longtemps près de sa maman parce qu'il a besoin d'elle."
      },
      {
        "q": "Que veut dire « pelage » ?",
        "choix": [
          "la tête d'un animal",
          "les poils d'un animal",
          "la nourriture d'un animal"
        ],
        "bon": 1,
        "aide": "Le pelage, c'est l'ensemble des poils qui couvrent un animal."
      }
    ]
  },
  {
    "n": 2,
    "titre": "Le renard roux",
    "texte": "Le renard roux vit dans un terrier, un abri creusé dans la terre. Il sort surtout au crépuscule, quand le soleil se couche. Il a un beau pelage roux et une longue queue touffue. Dans la journée, il se repose souvent près de son terrier. Quand il fait froid, sa queue lui sert aussi de couverture. Ses grandes oreilles l'aident à bien entendre. Le renard mange des baies, des fruits et des insectes. Au printemps, les renardeaux naissent dans le terrier.",
    "questions": [
      {
        "q": "Où vit le renard ?",
        "choix": [
          "dans un nid",
          "dans un terrier",
          "dans un lac"
        ],
        "bon": 1,
        "aide": "Le texte dit : « Le renard roux vit dans un terrier. »"
      },
      {
        "q": "Quand a-t-on le plus de chances de voir un renard ?",
        "choix": [
          "le soir, quand le soleil se couche",
          "en plein midi",
          "pendant la récréation"
        ],
        "bon": 0,
        "aide": "Il sort surtout au crépuscule, quand le soleil se couche."
      },
      {
        "q": "Que veut dire « renardeaux » ?",
        "choix": [
          "des terriers",
          "des oreilles de renard",
          "des bébés renards"
        ],
        "bon": 2,
        "aide": "Un renardeau est un petit du renard."
      }
    ]
  },
  {
    "n": 3,
    "titre": "L'escargot",
    "texte": "Les escargots ont une coquille sur le dos. Quand il fait trop sec ou trop froid, l'escargot se cache dans sa coquille et ferme l'entrée avec une fine peau. Quand il fait très froid, il peut dormir tout l'hiver, bien fermé dans sa coquille. Sa coquille grandit en même temps que lui. Il avance grâce à un seul pied large et musclé, et il laisse derrière lui une traînée de bave brillante. Cette bave l'aide à glisser sans se faire mal, même sur un chemin rugueux. Sur sa tête, il a deux paires de tentacules : les grandes portent les yeux, les petites servent à sentir. Il aime sortir les jours de pluie, car il a besoin d'humidité.",
    "questions": [
      {
        "q": "À quoi sert la bave de l'escargot ?",
        "choix": [
          "à parler aux autres escargots",
          "à fabriquer sa coquille",
          "à glisser sans se faire mal"
        ],
        "bon": 2,
        "aide": "Le texte dit que la bave l'aide à glisser sans se faire mal."
      },
      {
        "q": "Pourquoi l'escargot sort-il volontiers quand il pleut ?",
        "choix": [
          "Il veut se laver les yeux.",
          "Il a besoin d'humidité.",
          "Il a peur du soleil."
        ],
        "bon": 1,
        "aide": "Le texte explique qu'il aime les jours de pluie, car il a besoin d'humidité."
      },
      {
        "q": "Dans le texte, « rugueux » veut dire :",
        "choix": [
          "pas lisse",
          "très chaud",
          "plein d'eau"
        ],
        "bon": 0,
        "aide": "Un chemin rugueux n'est pas lisse : il est un peu râpeux."
      }
    ]
  },
  {
    "n": 3,
    "titre": "Les hirondelles",
    "texte": "Chaque automne, les hirondelles quittent notre pays. Elles voyagent en groupe pendant plusieurs jours pour rejoindre l'Afrique, où il fait plus chaud. Là-bas, elles trouvent assez d'insectes à manger tout l'hiver. Au printemps, elles reviennent. On dit qu'elles sont migratrices. Leur queue est fourchue et leurs ailes sont longues et pointues. Elles attrapent les insectes en plein vol. Les petits restent dans le nid jusqu'à ce qu'ils sachent voler. Souvent, elles retrouvent le même endroit pour construire leur nid de boue, sous un toit ou dans une grange. Quand les premières hirondelles arrivent, c'est un signe que les beaux jours reviennent.",
    "questions": [
      {
        "q": "Où vont les hirondelles en hiver ?",
        "choix": [
          "en Afrique",
          "au pôle Nord",
          "dans une grange"
        ],
        "bon": 0,
        "aide": "Le texte dit qu'elles rejoignent l'Afrique, où il fait plus chaud."
      },
      {
        "q": "Pourquoi les hirondelles partent-elles à l'automne ?",
        "choix": [
          "pour construire un nid",
          "pour jouer avec les enfants",
          "pour trouver de la chaleur et de la nourriture"
        ],
        "bon": 2,
        "aide": "En Afrique, il fait plus chaud et elles trouvent assez d'insectes à manger."
      },
      {
        "q": "Que veut dire « migratrices » ?",
        "choix": [
          "qui dorment tout l'hiver",
          "qui voyagent loin selon les saisons",
          "qui vivent dans l'eau"
        ],
        "bon": 1,
        "aide": "Un oiseau migrateur part loin à l'automne et revient au printemps."
      }
    ]
  },
  {
    "n": 3,
    "titre": "Le dauphin",
    "texte": "Le dauphin n'est pas un poisson : c'est un mammifère marin. Comme nous, il respire de l'air. Il remonte donc régulièrement à la surface pour respirer par un trou situé sur le haut de sa tête, appelé l'évent. Sa peau est lisse, sans poils ni écailles. Il nage très vite. Un petit dauphin reste très proche de sa maman pendant longtemps. Les dauphins vivent en groupe et communiquent avec des sifflements et des claquements. Ils aiment sauter hors de l'eau et nager à côté des bateaux. La maman dauphin donne du lait à son petit.",
    "questions": [
      {
        "q": "Par où respire le dauphin ?",
        "choix": [
          "par ses nageoires",
          "par l'évent, sur le haut de sa tête",
          "par sa queue"
        ],
        "bon": 1,
        "aide": "Le texte dit qu'il respire par un trou sur le haut de sa tête, l'évent."
      },
      {
        "q": "Pourquoi le dauphin doit-il remonter à la surface ?",
        "choix": [
          "Il respire de l'air.",
          "Il cherche du sable.",
          "Il veut dormir au soleil."
        ],
        "bon": 0,
        "aide": "Comme il respire de l'air, il doit remonter pour respirer."
      },
      {
        "q": "Dans « Comme nous, il respire de l'air », que veut dire « nous » ?",
        "choix": [
          "les poissons",
          "les bateaux",
          "les humains"
        ],
        "bon": 2,
        "aide": "Le mot « nous » désigne les personnes, comme toi et moi."
      }
    ]
  }
];
