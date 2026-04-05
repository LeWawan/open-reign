---
id: mid_internal_conflict
character: Diego
art: camp
phase: mid
conditions:
  minSurvivors: 5
weight: 2
---

Diego et Morel se font face, les poings serres. Le camp entier regarde. "Ce type nous cache quelque chose !" crie Morel. Diego replique : "Et toi, tu te prends pour un dictateur !" La tension monte. Si vous ne faites rien, ca va degenerer. Vous pouvez prendre parti ou imposer une mediation.

> **left**: Soutenir Morel, la discipline est necessaire
> wellbeing: -10
> discretion: -5
> resources: +5

> **right**: Calmer le jeu, imposer une mediation
> wellbeing: +5
> discretion: +5

===

---
id: mid_food_theft
character: Leila
art: food
phase: mid
conditions:
  minSurvivors: 5
weight: 1
---

Leila vous tire a l'ecart. "Chef, quelqu'un vole dans les reserves. J'ai compte ce matin, il manque quatre boites de conserve. Ca fait la troisieme fois cette semaine. Si on ne fait rien, ca va se generaliser. Mais si on commence a fouiller les affaires des gens, ca va creer de la mefiance."

> **left**: Fouiller les tentes et trouver le voleur
> wellbeing: -15
> supplies: +5

> **right**: Mettre un cadenas et laisser passer
> supplies: -10
> wellbeing: +5
> resources: -5

===

---
id: mid_zombie_attack
character: Sergent Morel
art: zombie
phase: mid
conditions:
  minSurvivors: 4
weight: 2
---

L'alerte retentit a trois heures du matin. Morel hurle des ordres. "Une quinzaine, peut-etre vingt ! Ils arrivent par le nord et l'est en meme temps. C'est pas un hasard, ces saloperies apprennent. On peut concentrer le feu sur un front ou se repartir. Chef, decidez vite !"

> **left**: Concentrer les forces au nord, feu nourri
> discretion: -15
> resources: -10
> wellbeing: +5

> **right**: Se repartir sur les deux fronts, combat silencieux
> discretion: -5
> wellbeing: -10
> survivors: -1

===

---
id: mid_storm_damage
character: Henri
art: storm
phase: mid
conditions:
  minSurvivors: 4
weight: 2
---

La tempete a frappe dans la nuit. Le vent a arrache des toles, la pluie a inonde les reserves. Henri examine les degats, la mine defaite. "Le mur est s'est effondre, le toit de l'infirmerie a vole. On peut tout reparer, mais ca va faire un boucan enorme, marteaux et scies toute la journee. Ou on repare seulement l'essentiel, en silence."

> **left**: Reparer integralement les degats
> resources: -15
> discretion: -10
> wellbeing: +5

> **right**: Reparer seulement l'essentiel, discretement
> resources: -5
> discretion: +5
> wellbeing: -10

===

---
id: mid_fog_cover
character: Claire
art: night
phase: mid
conditions:
  minSurvivors: 4
weight: 1
---

Un brouillard epais enveloppe le camp depuis l'aube. On ne voit pas a dix metres. Claire propose : "Chef, c'est l'occasion revee. Avec cette puree de pois, on peut sortir explorer sans etre vus. Les morts ne nous repereront pas, les bandits non plus. Ou alors on reste planques et on profite du calme pour se reposer."

> **left**: Profiter du brouillard pour une expedition discrete
> discretion: +15
> supplies: +10
> wellbeing: -5

> **right**: Rester au camp, se reposer sous couvert du brouillard
> discretion: +10
> wellbeing: +10

===

---
id: mid_trader_arrival
character: Youssef
art: trader
phase: mid
conditions:
  minSurvivors: 4
weight: 1
---

Un homme en manteau de cuir se presente aux portes avec un chariot bache. "Je m'appelle Youssef, je fais la route entre les camps. J'ai des outils, des plaques de metal, du fil de fer. Je prends les vivres en echange. Les prix sont pas donnes, mais essayez de trouver mieux." Il sourit, mais ses yeux restent froids.

> **left**: Echanger des vivres contre des ressources
> supplies: -15
> resources: +15
> wellbeing: +5

> **right**: On garde nos vivres, pas de commerce
> wellbeing: -5
> supplies: +5

===

---
id: mid_lost_child
character: Claire
art: child
phase: mid
conditions:
  minSurvivors: 4
weight: 1
---

Claire revient d'expedition avec un enfant dans les bras. Un garcon d'environ sept ans, muet, les yeux vides. "Il etait cache dans un placard. La maison etait... il ne faut pas que je decrive. Il n'a pas parle, pas pleure. Il s'accroche a moi et c'est tout." Claire vous regarde. "On ne peut pas le laisser, chef."

> **left**: Accueillir l'enfant, lui trouver une place
> supplies: -5
> wellbeing: +15
> survivors: +1

> **right**: On l'emmene au prochain camp qu'on croise
> wellbeing: -10

===

---
id: mid_disease_outbreak
character: Thomas
art: medic
phase: mid
conditions:
  minSurvivors: 5
weight: 2
---

Thomas est grave. "On a trois cas de fievre, chef. Ca pourrait etre une grippe, ou pire. Si c'est contagieux, ca va traverser le camp en quelques jours. Je peux mettre les malades en quarantaine, mais ca veut dire construire un abri separe et mobiliser quelqu'un pour s'en occuper. Ou je les traite sur place et on prie."

> **left**: Mettre en place une quarantaine stricte
> resources: -10
> wellbeing: -5
> discretion: +5

> **right**: Traiter les malades sur place, pas de quarantaine
> wellbeing: +5
> supplies: -5
> survivors: -1

===

---
id: mid_supply_run_warehouse
character: Leila
art: scout
phase: mid
conditions:
  minSurvivors: 5
weight: 1
---

Leila a localise un entrepot a dix kilometres. "Il est en zone infestee, chef. Mais si le stock n'a pas ete pille, on parle de conserves, de materiel de camping, peut-etre des outils. Il faut une equipe rapide et discrete. Si on fait trop de bruit la-bas, on attire toute la zone sur nous."

> **left**: Lancer l'expedition, vite et en silence
> discretion: -5
> supplies: +10
> resources: +5
> wellbeing: -5

> **right**: Le risque est trop grand
> wellbeing: -5
> discretion: +5

===

---
id: mid_supply_run_risky
character: Sergent Morel
art: scout
phase: mid
conditions:
  minSurvivors: 5
weight: 1
---

Morel etale une carte sur la table. "Il y a une caserne a vingt bornes. Probablement submergee par les morts, mais les depots sont en sous-sol, derriere des portes blindees. Si on arrive a y entrer, on est tranquilles en materiel pour des mois. Mais faudra forcer des portes, faire du bruit."

> **left**: Organiser un raid sur la caserne
> discretion: -15
> resources: +15
> wellbeing: +5

> **right**: Trop loin, trop dangereux
> wellbeing: -5
> discretion: +5

===

---
id: mid_bandit_scouts
character: Claire
art: bandit
phase: mid
conditions:
  minSurvivors: 4
weight: 2
---

Claire a repere deux inconnus qui observaient le camp depuis la colline. "Des jumelles, des armes, ils prenaient des notes. C'est du reperage, chef. Des bandits. On peut essayer de les intercepter pour envoyer un message. Ou rester caches, ne pas montrer nos forces, et les laisser croire qu'on est moins nombreux."

> **left**: Intercepter les eclaireurs
> discretion: -10
> wellbeing: +5
> resources: -5

> **right**: Rester caches, ne rien reveler
> discretion: +10
> wellbeing: -5

===

---
id: mid_bandit_threat
character: Sergent Morel
art: bandit
phase: mid
conditions:
  minSurvivors: 5
weight: 1
---

Un mot cloue a un arbre pres du camp. Morel le lit a voix haute : "Donnez la moitie de vos vivres au croisement ce soir, ou on vient les prendre nous-memes. Signe, Les Loups." Morel froisse le papier. "On peut payer pour avoir la paix, ou leur montrer qu'on n'est pas des agneaux."

> **left**: Leur tendre une embuscade au croisement
> discretion: -15
> resources: -10
> wellbeing: +10

> **right**: Deposer une partie des vivres, eviter le conflit
> supplies: -15
> wellbeing: -10

===

---
id: mid_horde_passes
character: Sergent Morel
art: horde
phase: mid
conditions:
  minSurvivors: 4
weight: 1
---

Morel vous reveille, un doigt sur les levres. "Ne bougez pas, chef. Regardez." Par la fenetre, des dizaines de silhouettes passent sur la route, lentement, dans le noir. Ils ne se dirigent pas vers le camp, ils migrent. Mais le sol tremble sous leurs pas. Personne n'ose respirer. Le passage dure une heure entiere. Au matin, tout le monde est bleme.

> **left**: Rester immobiles et silencieux
> discretion: -10
> wellbeing: -10

> **right**: Personne ne bouge
> discretion: -10
> wellbeing: -10

===

---
id: mid_solar_panel
character: Fatima
art: sun
phase: mid
conditions:
  minSurvivors: 4
weight: 1
---

Fatima rayonne. "Chef, j'ai trouve des panneaux solaires sur le toit d'une maison. Si on les installe correctement, on n'aura plus besoin du generateur bruyant. Ca prendra du temps et du materiel, mais apres, c'est de l'energie silencieuse et gratuite. Fini le diesel qui attire tout le quartier."

> **left**: Installer les panneaux solaires
> resources: +10
> discretion: +10
> wellbeing: +5

> **right**: On a des priorites plus urgentes
> resources: -5

===

---
id: mid_wall_expansion
character: Henri
art: wall
phase: mid
conditions:
  minSurvivors: 6
weight: 1
---

Henri a un plan ambitieux. "On peut agrandir le perimetre, chef. Integrer les deux batiments adjacents. Plus d'espace de vie, un vrai poste de garde en hauteur, et un potager protege. Mais c'est un chantier enorme, des jours de marteaux et de scies. Tout le quartier va nous entendre."

> **left**: Lancer l'agrandissement du camp
> resources: -15
> discretion: -10
> wellbeing: +10

> **right**: Le camp actuel suffit pour l'instant
> wellbeing: -5
> discretion: +5

===

---
id: mid_night_screams
character: Thomas
art: night
phase: mid
conditions:
  minSurvivors: 5
weight: 1
---

Des cris dans la nuit. Thomas examine une survivante en tremblant. "Elle fait des cauchemars toutes les nuits, chef. Et elle n'est pas la seule. Le stress post-traumatique, ca ronge les gens de l'interieur. Je peux organiser des groupes de parole, prendre du temps chaque jour. Mais ca veut dire moins de bras pour le reste."

> **left**: Organiser un soutien psychologique
> wellbeing: +15
> supplies: -5
> discretion: +5

> **right**: Les gens doivent tenir, pas le temps pour ca
> wellbeing: -15
> discretion: -5

===

---
id: mid_new_rival_envoy
character: Youssef
art: trader
phase: mid
conditions:
  minSurvivors: 5
weight: 1
---

Youssef revient avec un message inattendu. "Y'a un camp organise a trente bornes, chef. Ils s'appellent les Batisseurs. Leur envoyee, une femme nommee Capitaine Renaud, propose une alliance. Echange de ressources, entraide militaire, communication radio. Mais ils veulent qu'on partage nos reserves de nourriture a parts egales. Morel dit que c'est un piege."

> **left**: Accepter l'alliance, on est plus forts ensemble
> supplies: -10
> wellbeing: +10
> discretion: +5

> **right**: Refuser, on ne fait confiance a personne
> wellbeing: -5
> discretion: +5
> resources: +5

===

---
id: mid_new_fast_zombies
character: Claire
art: zombie
phase: mid
conditions:
  minSurvivors: 4
weight: 2
---

Claire revient de patrouille en boitant, le souffle court. "Ils courent, chef. Trois d'entre eux m'ont poursuivie sur deux cents metres. C'est pas normal, les morts ne courent pas. Ceux-la sont differents, plus maigres, plus rapides, les yeux... presque vivants. J'ai failli y rester. On doit adapter nos defenses ou nos tactiques de sortie, sinon les patrouilles c'est du suicide."

> **left**: Renforcer les defenses, doubler les barricades
> resources: -10
> discretion: -5
> wellbeing: +5

> **right**: Modifier les patrouilles, ne sortir qu'en groupe arme
> wellbeing: -5
> discretion: +5
> supplies: -5

===

---
id: mid_new_traitor
character: Sergent Morel
art: bandit
phase: mid
conditions:
  minSurvivors: 5
weight: 1
---

Morel pose une radio sur la table. "J'ai trouve ca dans les affaires de Sylvain. Il emet toutes les nuits vers le sud. Nos positions, nos effectifs, nos reserves. Quelqu'un achete ses informations. Quand je l'ai confronte, il a avoue. Des bandits lui ont promis la securite pour sa famille en echange." Morel attend votre verdict, la machoire serree.

> **left**: L'expulser du camp, il nous a tous mis en danger
> wellbeing: -10
> survivors: -1
> discretion: +5

> **right**: Le garder sous surveillance, utiliser sa radio pour desinformer
> wellbeing: -5
> discretion: +10
> resources: -5

===

---
id: mid_new_pregnant
character: Thomas
art: medic
phase: mid
conditions:
  minSurvivors: 5
weight: 1
---

Thomas vous tire a l'ecart. "Chef, Aurelie est enceinte. Sept mois environ. Dans ce monde, un accouchement sans hopital, sans equipement... c'est extremement risque. Il me faut du materiel, de l'eau propre en quantite, et du calme. Si on veut que cette femme et ce bebe survivent, il faut investir maintenant. C'est peut-etre le premier enfant de l'apres-epidemie."

> **left**: Preparer une infirmerie dediee pour l'accouchement
> resources: -10
> supplies: -5
> wellbeing: +15

> **right**: Thomas se debrouillera avec ce qu'il a
> wellbeing: -10
> supplies: -5

===

---
id: mid_new_drug_stash
character: Leila
art: medic
phase: mid
conditions:
  minSurvivors: 4
weight: 1
---

Leila vide un sac sur la table. Des dizaines de boites de medicaments, mais aussi des sachets de poudre blanche, des seringues. "J'ai trouve ca dans un appartement barricade. Les medicaments sont utilisables, antibiotiques, antidouleurs. Mais les drogues... Thomas dit que la morphine est utile en chirurgie. Morel dit que si les gens y touchent, le camp explose."

> **left**: Garder les medicaments et la morphine, detruire le reste
> supplies: +5
> wellbeing: +5
> resources: +5

> **right**: Tout detruire, le risque est trop grand
> wellbeing: +10
> supplies: -5

===

---
id: mid_new_bridge_collapse
character: Henri
art: barricade
phase: mid
conditions:
  minSurvivors: 4
weight: 2
---

Un grondement enorme fait trembler le camp. Henri revient en courant. "Le pont de la nationale, chef. Il s'est effondre. La riviere est en crue, impossible de traverser. C'etait notre seule route d'evacuation vers le sud. On peut tenter de construire un passage de fortune, mais ca prendra du temps et des materiaux. Ou on cherche un autre itineraire, plus long, plus expose."

> **left**: Construire un passage de fortune sur la riviere
> resources: -15
> discretion: -10
> wellbeing: +5

> **right**: Chercher une route alternative vers le sud
> supplies: -5
> discretion: -5
> wellbeing: -5

===

---
id: mid_new_scientist
character: Fatima
art: radio
phase: mid
conditions:
  minSurvivors: 5
weight: 1
---

Fatima vous amene un homme hagard, la blouse encore tachee de produits chimiques. "Il dit s'appeler Docteur Mercier, virologue a l'Institut Pasteur. Chef, il pretend comprendre le mecanisme du virus. Il a besoin d'un espace de travail, de materiel, et de specimens... des echantillons de morts-vivants. Si c'est vrai, ca pourrait tout changer. Mais ca veut dire risquer des vies pour capturer un mort."

> **left**: Lui donner un labo et organiser la capture d'un specimen
> resources: -10
> discretion: -10
> wellbeing: +10

> **right**: On ne risque personne pour des theories
> wellbeing: -5
> discretion: +5

===

---
id: mid_new_night_raid
character: Sergent Morel
art: bandit
phase: mid
conditions:
  minSurvivors: 5
weight: 2
---

Trois heures du matin. Un cri, puis des coups de feu. Morel vous rejoint, du sang sur le front. "Bandits, chef. Une dizaine, ils ont perce le mur est. Ils sont dans les reserves. On a deux blesses chez nous, mais on les tient en tenaille. On peut attaquer maintenant et les ecraser, ou negocier. Leur chef crie qu'ils veulent juste de la bouffe et qu'ils partiront."

> **left**: Attaquer, pas de pitie pour les pillards
> discretion: -15
> resources: -5
> wellbeing: +5
> survivors: -1

> **right**: Negocier, leur donner des rations pour qu'ils partent
> supplies: -10
> wellbeing: -10
> discretion: +5

===

---
id: mid_new_dense_fog
character: Sergent Morel
art: night
phase: mid
conditions:
  minSurvivors: 4
weight: 1
---

Le brouillard est tombe comme un rideau. Impossible de voir a cinq metres. Le camp entier est enveloppe dans un silence cotonneux. Meme les morts semblent perdus dans cette puree de pois. Morel murmure : "Personne ne peut nous trouver dans ca, chef. C'est comme si on avait disparu du monde." Pendant quelques heures, pour la premiere fois depuis des semaines, personne n'a peur.

> **left**: Profiter du repit, camouflage naturel
> discretion: +10
> wellbeing: +5

> **right**: Le brouillard nous protege, repos pour tout le monde
> discretion: +10
> wellbeing: +5

===

---
id: mid_new_power_struggle
character: Henri
art: camp
phase: mid
conditions:
  minSurvivors: 6
weight: 2
---

Henri et le Commandant Veyrier se tiennent face a face dans la cour. Veyrier veut militariser le camp : couvre-feu, rationnement strict, entrainement obligatoire. Henri defend la liberte : "On n'est pas des soldats, on est des survivants. Si on perd notre humanite, autant etre morts." Le camp se divise. Les gens chuchotent, choisissent leur camp. La fracture menace.

> **left**: Soutenir Veyrier, la discipline nous sauvera
> wellbeing: -10
> discretion: +10
> resources: +5

> **right**: Soutenir Henri, preserver la cohesion du groupe
> wellbeing: +10
> discretion: -5
> resources: -5

===

---
id: mid_water_contamination
character: Marcel
art: water
phase: mid
conditions:
  minSurvivors: 4
weight: 1
---

Marcel revient du puits, le visage sombre. "L'eau est trouble, chef. Ca sent mauvais. Quelque chose a contamine la nappe, peut-etre un cadavre en amont. On peut purifier avec du feu et des filtres de fortune, mais ca prend du materiel et ca fait de la fumee. Ou on cherche une autre source d'eau, mais faut sortir du camp."

> **left**: Purifier l'eau sur place, feu et filtres
> resources: -10
> supplies: +5
> discretion: -5

> **right**: Chercher une nouvelle source d'eau a l'exterieur
> supplies: +10
> discretion: -10
> wellbeing: -5
