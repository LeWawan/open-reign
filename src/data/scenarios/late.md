---
id: late_massive_horde
character: Sergent Morel
art: horde
phase: late
conditions:
  minSurvivors: 6
weight: 2
---

Morel est blanc comme un linge. Il n'a jamais eu cette tete-la. "Chef... c'est pas une attaque, c'est une migration. Des centaines, peut-etre plus. Ils arrivent de l'ouest, on a deux heures maximum. On peut barricader et defendre avec tout ce qu'on a, ou evacuer vers l'est pendant qu'il est encore temps. Si on reste, certains ne verront pas le matin."

> **left**: On reste et on defend le camp
> discretion: -15
> resources: -10
> wellbeing: +5
> survivors: -2

> **right**: Evacuation immediate vers l'est
> supplies: -10
> resources: -10
> discretion: +5
> wellbeing: -10

===

---
id: late_horde_aftermath
character: Henri
art: barricade
phase: late
conditions:
  minSurvivors: 4
weight: 1
---

Le silence apres la tempete. Henri parcourt les ruines du mur nord, le visage noirci par la poudre. "On a tenu, chef. Mais a quel prix. Les barricades sont en miettes, et les gens sont au bout du rouleau. Il faut decider maintenant : on repare en faisant du bruit, ou on se prepare a bouger. Ce camp est peut-etre devenu indefendable."

> **left**: Reparer et fortifier, c'est chez nous
> resources: -15
> discretion: -10
> wellbeing: +10

> **right**: Commencer a preparer une evacuation
> wellbeing: -10
> supplies: -5
> discretion: +5

===

---
id: late_bandit_assault
character: Claire
art: bandit
phase: late
conditions:
  minSurvivors: 5
weight: 2
---

Claire est blessee a l'epaule. "Les Loups, chef. Ils sont une trentaine, armes, organises. Ils ont un chef, une femme, elle se fait appeler La Commandante. Ils veulent le camp, pas nos ressources, le camp lui-meme. Ils nous laissent partir si on part maintenant. Sinon, ils attaquent a l'aube."

> **left**: Negocier, proposer un partage du camp
> supplies: -10
> wellbeing: -10
> discretion: -5

> **right**: Se preparer au combat, on ne cede rien
> discretion: -15
> resources: -10
> wellbeing: +10
> survivors: -2

===

---
id: late_betrayal
character: Diego
art: bandit
phase: late
conditions:
  minSurvivors: 5
weight: 1
---

Diego se tient devant vous, les mains levees. Derriere lui, Morel braque son arme. "C'est vrai, je transmettais des infos aux Loups. Mais j'avais pas le choix, ils tiennent ma soeur ! Je peux vous dire exactement comment ils vont attaquer, leurs points faibles. Tuez-moi si vous voulez, mais utilisez d'abord ce que je sais."

> **left**: Ecouter ses informations, le garder prisonnier
> wellbeing: -10
> discretion: +10
> resources: +5

> **right**: Le bannir immediatement du camp
> wellbeing: +5
> survivors: -1
> discretion: -5

===

---
id: late_mutiny
character: Sergent Morel
art: camp
phase: late
conditions:
  minSurvivors: 6
weight: 1
---

Morel vient vous voir, seul, la nuit. Son visage est ferme. "Chef, je vais etre direct. Certains pensent que vous n'etes plus capable de diriger. Trop de morts, trop de mauvais choix. Ils veulent un vote. Je peux calmer les esprits, mais il faudra faire des concessions. Ou vous pouvez affirmer votre autorite, mais ca va couter."

> **left**: Accepter un vote democratique
> wellbeing: +10
> supplies: -5
> discretion: +5

> **right**: Affirmer votre autorite, pas de vote en temps de guerre
> wellbeing: -15
> discretion: -5
> resources: +5

===

---
id: late_sacrifice_choice
character: Thomas
art: medic
phase: late
conditions:
  minSurvivors: 5
weight: 1
---

Thomas vous prend a part, le visage ravage. "Chef, on a un blesse grave. Pour le sauver, il me faut les derniers antibiotiques. Mais si je les utilise maintenant, et que quelqu'un d'autre tombe malade demain, je n'aurai rien. Ce sont les derniers. Je... je ne peux pas prendre cette decision seul."

> **left**: Utiliser les antibiotiques pour le sauver
> wellbeing: +10
> supplies: -10

> **right**: Garder les medicaments pour plus tard
> wellbeing: -15
> survivors: -1

===

---
id: late_abandon_people
character: Claire
art: survivor
phase: late
conditions:
  minSurvivors: 7
weight: 1
---

Claire est en larmes. C'est la premiere fois que vous la voyez pleurer. "Chef, on ne peut pas emmener tout le monde. Le vehicule a de la place pour douze, on est dix-huit. Les blesses, les vieux... ils nous ralentissent. Si la horde nous rattrape, on meurt tous. Si on laisse les plus faibles..." Elle ne finit pas sa phrase.

> **left**: On part tous ensemble, quitte a aller moins vite
> supplies: -15
> discretion: -10
> wellbeing: +10

> **right**: Les volontaires restent pour couvrir la retraite
> wellbeing: -15
> survivors: -3
> discretion: +5

===

---
id: late_radio_signal
character: Fatima
art: radio
phase: late
conditions:
  minSurvivors: 4
weight: 2
---

Fatima debarque en courant, la radio crepite dans ses mains. "Chef ! Un signal ! C'est un autre camp, a quatre-vingts kilometres au nord. Ils disent avoir un medecin, de l'electricite, des murs en beton. Ils acceptent des refugies. Mais quatre-vingts bornes a travers la zone infestee... c'est peut-etre un piege, ou c'est peut-etre le salut."

> **left**: Envoyer des eclaireurs verifier le signal
> discretion: -5
> supplies: -5
> wellbeing: +10

> **right**: C'est trop beau pour etre vrai, on reste
> wellbeing: -10
> discretion: +5

===

---
id: late_evolved_zombie
character: Claire
art: horde
phase: late
conditions:
  minSurvivors: 5
weight: 1
---

Claire est livide. "Chef, j'ai vu quelque chose que je ne peux pas expliquer. Un zombie... il commandait les autres. Il grognait et ils changeaient de direction. Il est plus grand, plus rapide, et il a esquive une balle. Les morts evoluent, chef. Si on ne l'elimine pas, il va revenir avec une armee."

> **left**: Organiser une chasse pour eliminer le zombie evolue
> discretion: -15
> resources: -10
> wellbeing: +15

> **right**: Renforcer les defenses et camoufler le camp
> discretion: +5
> resources: -10
> wellbeing: -5

===

---
id: late_brutal_winter
character: Marcel
art: storm
phase: late
conditions:
  minSurvivors: 4
weight: 2
---

Le froid est tombe d'un coup. Marcel grelotte devant le feu mourant. "Moins quinze cette nuit, chef. Les reserves de bois fondent, les gens se serrent dans les tentes mais ca ne suffit plus. On peut bruler les meubles et les planches pour se chauffer, mais on detruit nos propres defenses. Ou on rationne le feu et on endure le froid."

> **left**: Bruler les meubles, survivre au froid
> supplies: -15
> resources: -10
> wellbeing: +5

> **right**: Rationner le chauffage, endurer
> wellbeing: -10
> supplies: -5

===

---
id: late_camp_spotted
character: Sergent Morel
art: zombie
phase: late
conditions:
  minSurvivors: 5
weight: 1
---

Morel pointe du doigt la colline au sud. Des dizaines de silhouettes immobiles, tournees vers le camp. Elles ne bougent pas, elles regardent. "Ils savent qu'on est la, chef. Ils nous ont reperes. C'est fini pour la discretion. La question maintenant c'est quand ils viendront, pas si." Un frisson parcourt tout le camp.

> **left**: Preparer les defenses
> discretion: -15
> wellbeing: -10

> **right**: Renforcer les barricades
> discretion: -15
> wellbeing: -10

===

---
id: late_found_vehicle
character: Fatima
art: generator
phase: late
conditions:
  minSurvivors: 4
weight: 1
---

Fatima a repare un vieux camion dans un hangar a cinq kilometres. "Il roule, chef. Le moteur fait un bruit d'enfer, mais il roule. C'est notre billet de sortie si les choses tournent mal. Par contre, le ramener jusqu'au camp, ca va attirer tout ce qui bouge dans un rayon de dix bornes. Ou on le laisse la-bas, cache, et on y va a pied le jour venu."

> **left**: Ramener le camion au camp maintenant
> discretion: -15
> resources: +10
> wellbeing: +5

> **right**: Le laisser cache la-bas, on ira a pied
> discretion: +5
> wellbeing: -5

===

---
id: late_flee_or_stay
character: Sergent Morel
art: camp
phase: late
conditions:
  minSurvivors: 4
weight: 1
---

Morel pose son fusil sur la table. Ses mains tremblent — de fatigue, pas de peur. "Chef, soyons honnetes. Ce camp, on l'a construit de nos mains. Mais les murs tombent, les reserves s'epuisent, et la prochaine horde sera la derniere. On peut tout miser sur une derniere defense... ou tout abandonner et marcher vers le nord. Y'a pas de bonne reponse."

> **left**: Fortifier et tenir, c'est ici qu'on vit
> resources: -15
> discretion: -10
> wellbeing: +15

> **right**: Abandonner le camp, partir vers le nord
> supplies: -10
> discretion: +10
> wellbeing: -5

===

---
id: late_cannibalism_rumor
character: Thomas
art: food
phase: late
conditions:
  minSurvivors: 5
weight: 1
---

Thomas est vert. Il vous parle a voix basse. "Chef, je ne sais pas comment vous dire ca. Le groupe qui est arrive la semaine derniere... les provisions qu'ils avaient, c'etait pas du porc. J'ai examine les os. C'est humain. Ils ne savent pas que je sais. Si ca se repand dans le camp, c'est la panique."

> **left**: Les confronter et les expulser du camp
> wellbeing: -5
> survivors: -3
> supplies: -10

> **right**: Les surveiller en silence, ne rien dire
> wellbeing: -10
> supplies: +5

===

---
id: late_last_stand_prep
character: Henri
art: wall
phase: late
conditions:
  minSurvivors: 5
weight: 1
---

Henri travaille jour et nuit. Il a les mains en sang. "Chef, j'ai une idee folle. Le pont sur la riviere, si on le piege avec les dernieres reserves d'explosifs, on peut couper la route principale aux hordes. Mais ca veut dire une explosion enorme, tout le departement va savoir qu'on est la. Et plus de retraite possible."

> **left**: Pieger le pont, couper la route aux morts
> discretion: -15
> resources: -10
> wellbeing: +10

> **right**: Garder notre route de retraite ouverte
> wellbeing: -10
> discretion: +5

===

---
id: late_fire_in_camp
character: Fatima
art: explosion
phase: late
conditions:
  minSurvivors: 5
weight: 1
---

Le feu. Quelqu'un a renverse une lampe a huile dans la reserve. Fatima hurle des ordres pour l'eteindre. "Chef, on peut sauver les vivres ou le materiel, pas les deux ! Le feu se propage trop vite !" La fumee noire monte dans le ciel nocturne. Tout le secteur va savoir qu'on est la.

> **left**: Sauver les vivres en priorite
> supplies: +5
> resources: -15
> discretion: -10
> wellbeing: -5

> **right**: Sauver le materiel en priorite
> resources: +5
> supplies: -15
> discretion: -10
> wellbeing: -5

===

---
id: late_new_evacuation_broadcast
character: Fatima
art: radio
phase: late
conditions:
  minSurvivors: 5
weight: 2
---

Fatima fait irruption, les mains tremblantes. "Chef, un message militaire en clair ! L'armee francaise, ce qu'il en reste, organise une evacuation. Helicopteres, zone securisee, depart dans quarante-huit heures. Mais le point de rendez-vous est a deux cents kilometres au nord. A pied, c'est cinq jours minimum en zone infestee. En vehicule, peut-etre deux. C'est notre derniere chance ou notre derniere erreur."

> **left**: Tout abandonner et partir vers le point d'evacuation
> supplies: -15
> resources: -10
> discretion: -10
> wellbeing: +15

> **right**: C'est un piege ou un mirage, on reste
> wellbeing: -15
> discretion: +5

===

---
id: late_new_bait_trap
character: Claire
art: zombie
phase: late
conditions:
  minSurvivors: 5
weight: 1
---

Claire revient blanche comme un linge. "Chef, ils ont attache quelqu'un a un poteau pres de la route. Vivant. Il hurle. Et autour, les morts attendent dans l'ombre, immobiles. C'est un piege. Ils utilisent un humain comme appat pour attirer d'autres humains. Les zombies ne font pas ca. Sauf si quelqu'un les... dirige." Elle deglutit. "L'homme hurle toujours, chef."

> **left**: Tenter de sauver l'homme, c'est peut-etre un piege
> discretion: -15
> wellbeing: +10
> survivors: +1
> resources: -5

> **right**: C'est un piege, on ne peut pas y aller
> wellbeing: -15
> discretion: +5

===

---
id: late_new_elections
character: Henri
art: camp
phase: late
conditions:
  minSurvivors: 6
weight: 1
---

Henri prend la parole devant tout le camp. "On a survecu ensemble, on a saigne ensemble. Mais qui decide ? Un seul chef, ca va vite en dictature. Je propose des elections. Un conseil de cinq, vote a main levee." Morel secoue la tete. "La democratie, c'est un luxe qu'on n'a pas. Quand les morts defoncent le mur, on vote pas, on obeit." Le camp retient son souffle. C'est a vous de trancher.

> **left**: Organiser des elections, creer un conseil
> wellbeing: +15
> discretion: -5
> resources: -5

> **right**: Maintenir le commandement unique, pas le temps pour la politique
> wellbeing: -10
> discretion: +5
> resources: +5

===

---
id: late_new_tunnels
character: Leila
art: barricade
phase: late
conditions:
  minSurvivors: 4
weight: 1
---

Leila eclaire un trou dans le sol de la cave. "Chef, c'est un reseau de tunnels. Des catacombes, ou des anciennes carrieres. Ca s'etend sur des kilometres sous la ville. On pourrait se deplacer sans jamais etre vus, evacuer en secret, meme installer un camp secondaire sous terre. Mais c'est noir, etroit, et si les morts sont deja la-dedans..."

> **left**: Explorer les tunnels et cartographier le reseau
> discretion: +15
> wellbeing: -10
> resources: -5

> **right**: Trop dangereux, on condamne l'entree
> discretion: +5
> wellbeing: +5
> resources: -5

===

---
id: late_new_nuclear_winter
character: Marcel
art: storm
phase: late
conditions:
  minSurvivors: 4
weight: 2
---

Le ciel est devenu gris, un gris sale, permanent. Marcel regarde les plants du potager mourir un par un. "C'est la centrale de Gravelines, chef. Quelqu'un l'a fait sauter, ou elle a lache toute seule. Les retombees bloquent le soleil. Plus rien ne poussera pendant des mois. L'eau de pluie est contaminee." Il pose sa pelle. "Y'a rien a faire, chef. Rien du tout."

> **left**: Rationner tout et prier pour que ca passe
> supplies: -15
> wellbeing: -10

> **right**: Se preparer a l'hiver nucleaire
> supplies: -15
> wellbeing: -10

===

---
id: late_new_immune_child
character: Thomas
art: child
phase: late
conditions:
  minSurvivors: 5
weight: 1
---

Thomas vous appelle dans l'infirmerie, la voix febrile. "Chef, le petit Lucas. Il a ete mordu il y a trois jours. Il aurait du tourner en quelques heures. Il n'a rien. Pas de fievre, pas de symptomes. Son sang... son sang combat le virus. Si le Docteur Mercier est encore en vie quelque part, cet enfant pourrait etre la cle de tout. Mais le proteger va couter cher."

> **left**: Proteger Lucas a tout prix, c'est l'espoir de l'humanite
> supplies: -10
> resources: -10
> wellbeing: +15

> **right**: Le garder en securite mais ne pas tout sacrifier pour un enfant
> wellbeing: -5
> supplies: -5

===

---
id: late_new_coup
character: Sergent Morel
art: camp
phase: late
conditions:
  minSurvivors: 6
weight: 1
---

Vous vous reveillez avec un fusil pointe sur votre visage. C'est Veyrier. "Ne bougez pas, chef. C'est fini. Morel est enferme, vos partisans sont sous bonne garde. Le camp a besoin d'un vrai commandant, pas d'un gestionnaire." Dehors, des cris. Certains soutiennent Veyrier, d'autres appellent a l'aide. Vous avez quelques secondes pour agir.

> **left**: Negocier, gagner du temps pour que vos allies agissent
> wellbeing: -10
> discretion: -10
> resources: +5

> **right**: Appeler le camp a la resistance, risquer le combat interne
> wellbeing: -15
> survivors: -2
> discretion: -5

===

---
id: late_new_last_stand
character: Henri
art: wall
phase: late
conditions:
  minSurvivors: 5
weight: 2
---

Henri a les mains en sang et les yeux injectes. "C'est maintenant ou jamais, chef. La horde arrive, et les murs ne tiendront pas une heure. J'ai une idee : on remplit les couloirs d'obstacles, on piege les entrees avec tout ce qui explose, et on se replie etage par etage. On peut tenir un jour, peut-etre deux. Assez pour que les eclaireurs reviennent avec des renforts. Ou assez pour mourir debout."

> **left**: Preparer la defense en profondeur, on tient ce batiment
> resources: -15
> discretion: -15
> wellbeing: +10
> survivors: -1

> **right**: Fuir par les tunnels pendant qu'il est encore temps
> supplies: -10
> discretion: +10
> wellbeing: -10

===

---
id: late_new_helicopter
character: Fatima
art: generator
phase: late
conditions:
  minSurvivors: 4
weight: 1
---

Fatima est montee sur le toit de l'immeuble voisin. "Chef, venez voir. Un helicoptere, pose sur le toit de l'hopital a deux kilometres. Il a l'air intact. Si je peux le faire demarrer, c'est la liberte. Mais le reservoir est presque vide, assez pour cent kilometres, peut-etre cent cinquante. Et il n'y a que quatre places. On est bien plus nombreux que ca."

> **left**: Recuperer l'helicoptere, evacuer les plus vulnerables
> resources: -10
> discretion: -15
> wellbeing: -10
> survivors: -3

> **right**: Un helicoptere pour quatre, c'est une condamnation pour les autres
> wellbeing: -5
> discretion: +5

===

---
id: late_new_evolved_horde
character: Claire
art: horde
phase: late
conditions:
  minSurvivors: 5
weight: 2
---

Le sol vibre. Claire descend de son poste d'observation, les jumelles encore dans les mains tremblantes. "Il est revenu, chef. Le zombie evolue. Et cette fois, il n'est pas seul. Des centaines derriere lui, en formation. Ils ne marchent plus au hasard. Ils encerclent. Il y en a au nord, a l'est, au sud. Ils nous laissent une seule sortie, a l'ouest. C'est voulu. Ils nous poussent quelque part." Morel charge son fusil. "C'est un piege ou un dernier combat. A vous de choisir."

> **left**: Foncer a l'ouest, c'est peut-etre un piege mais on n'a pas le choix
> discretion: -10
> supplies: -10
> wellbeing: -5
> survivors: -1

> **right**: Refuser le piege, se barricader et tout donner dans la defense
> discretion: -15
> resources: -15
> wellbeing: +5
> survivors: -2

===

---
id: late_mercy_killing
character: Sergent Morel
art: zombie
phase: late
conditions:
  minSurvivors: 4
weight: 1
---

Morel vient vous voir, le visage de marbre. "C'est Leila, chef. Elle a ete mordue pendant la patrouille. Elle le sait, on le sait tous. Elle a demande... elle a demande qu'on n'attende pas. Avant qu'elle tourne. Thomas peut lui donner quelque chose pour qu'elle parte en douceur, ou... on peut attendre et esperer un miracle."

> **left**: Laisser Thomas l'accompagner en douceur
> wellbeing: -10
> survivors: -1
> discretion: +5

> **right**: Attendre, chercher un remede, garder espoir
> wellbeing: +5
> supplies: -10
> survivors: -1
