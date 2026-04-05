---
id: early_barricades
character: Henri
art: barricade
phase: early
conditions:
  minSurvivors: 2
weight: 2
---

Henri, ancien ouvrier du BTP, examine les alentours du camp d'un air inquiet. "Chef, on est a decouvert ici. J'ai repere des toles et des planches dans l'entrepot d'a cote. Si on monte des barricades maintenant, on dormira plus tranquilles cette nuit. Mais ca fait du bruit, tout le quartier va savoir qu'on est la."

> **left**: Construire les barricades immediatement
> resources: -10
> discretion: -5
> wellbeing: +10

> **right**: Reporter a plus tard, economiser les ressources
> wellbeing: -5
> resources: +5

===

---
id: early_generator
character: Fatima
art: generator
phase: early
conditions:
  minSurvivors: 2
weight: 2
---

Fatima, ancienne ingenieure chez EDF, a trouve un generateur diesel dans un garage abandonne. "Il est en bon etat, je peux le faire tourner. Mais il fait du bruit... beaucoup de bruit. Les morts-vivants sont attires par le son. Par contre, sans electricite, on n'a ni lumiere ni moyen de recharger quoi que ce soit."

> **left**: Installer le generateur
> resources: +10
> discretion: -10

> **right**: Trop risque, on s'en passe pour l'instant
> resources: -5
> discretion: +5

===

---
id: early_well
character: Marcel
art: water
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Marcel, un vieux paysan du coin, gratte le sol avec sa pelle. "Y'a une nappe phreatique pas loin, j'en suis sur. Si on creuse ici, on aura de l'eau potable. Faudra du monde et du temps, mais on sera autonomes. L'alternative c'est de continuer a piller les supermarches, tant qu'il en reste."

> **left**: Creuser le puits
> resources: -10
> supplies: +10
> discretion: -5

> **right**: Continuer le pillage pour l'instant
> supplies: +5
> discretion: -5

===

---
id: early_guard_duty
character: Sergent Morel
art: camp
phase: early
conditions:
  minSurvivors: 3
weight: 2
---

Le Sergent Morel, ancien militaire, se tient droit malgre la fatigue. "On ne peut pas tous dormir en meme temps, c'est du suicide. Je propose des tours de garde de quatre heures. Ca va fatiguer les gens, mais on ne se fera pas surprendre. Et surtout, on reste discrets, on repere les menaces avant qu'elles arrivent."

> **left**: Organiser les tours de garde
> wellbeing: -5
> discretion: +10

> **right**: Pas de garde, tout le monde se repose
> wellbeing: +5
> discretion: -10

===

---
id: early_survivor_family
character: Claire
art: survivor
phase: early
conditions:
  minSurvivors: 2
weight: 2
---

Claire, votre eclaireuse, revient en courant. "Chef ! Une famille de trois personnes, un couple et leur fille. Ils sont caches dans une voiture sur l'autoroute. Ils ont l'air affames mais en bonne sante. On les prend avec nous ? Plus on est nombreux, plus on consomme... mais plus on a de bras aussi."

> **left**: Les accueillir au camp
> supplies: -10
> wellbeing: +10
> survivors: +3

> **right**: Leur indiquer une autre direction
> wellbeing: -10
> supplies: +5

===

---
id: early_lone_pharmacist
character: Thomas
art: survivor
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Un homme se presente aux barricades, les mains en l'air. Il dit s'appeler Thomas, ancien pharmacien. "S'il vous plait, je suis seul depuis trois semaines. Je connais les medicaments, je peux soigner les gens. J'ai juste besoin d'un toit et d'un repas." Il a l'air epuise mais sincere.

> **left**: L'accueillir, un pharmacien c'est precieux
> supplies: -5
> wellbeing: +10
> survivors: +1

> **right**: Lui donner des provisions et le renvoyer
> supplies: -5
> wellbeing: -5

===

---
id: early_explore_supermarket
character: Leila
art: food
phase: early
conditions:
  minSurvivors: 2
weight: 2
---

Leila, jeune et agile, a repere un supermarche pas completement pille a deux kilometres. "J'ai vu des conserves, de l'eau en bouteille, peut-etre des piles. Par contre, j'ai aussi vu des traces fraiches sur le parking. Des trainees de sang. On y va quand meme ? Il faut etre rapide."

> **left**: Envoyer une equipe au supermarche
> supplies: +15
> discretion: -10
> wellbeing: -5

> **right**: Trop dangereux, on cherche ailleurs
> wellbeing: -5
> discretion: +5

===

---
id: early_explore_pharmacy
character: Thomas
art: medic
phase: early
conditions:
  minSurvivors: 3
weight: 1
---

Thomas le pharmacien vous interpelle. "Il y a une pharmacie sur la place du village. Si elle n'a pas ete pillee, on pourrait trouver des antibiotiques, du desinfectant, des antidouleurs. Avec l'hiver qui approche, les infections vont se multiplier. Mais la place est ouverte, pas d'endroit ou se cacher si ca tourne mal."

> **left**: Organiser une expedition a la pharmacie
> wellbeing: +10
> discretion: -5
> resources: -5

> **right**: On a d'autres priorites pour l'instant
> wellbeing: -5

===

---
id: early_zombie_lone
character: Sergent Morel
art: zombie
phase: early
conditions:
  minSurvivors: 2
weight: 2
---

Morel vous reveille en pleine nuit. "Chef, un rodeur. Un seul, il tourne autour des barricades nord. Il a du nous sentir. On peut le descendre au fusil, mais le bruit va peut-etre en attirer d'autres. Ou alors je m'en occupe au couteau, en silence. C'est risque pour moi, mais personne n'entendra rien."

> **left**: Tir au fusil, eliminer a distance
> discretion: -10
> wellbeing: +5
> resources: -5

> **right**: Morel s'en charge au couteau, en silence
> discretion: +5
> wellbeing: -5
> resources: +5

===

---
id: early_stray_dog
character: Leila
art: dog
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Leila a trouve un berger allemand pres de la riviere. Il est maigre mais vif, et il ne grogne pas quand elle s'approche. "Chef, ce chien est dresse, regardez son collier. Un chien comme ca, c'est une alarme vivante la nuit. Et puis... ca fait du bien au moral d'avoir un animal. Mais faut le nourrir."

> **left**: Adopter le chien
> supplies: -5
> wellbeing: +10
> discretion: +5

> **right**: On ne peut pas se permettre une bouche de plus
> wellbeing: -5

===

---
id: early_radio
character: Fatima
art: radio
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Fatima vous appelle, febrile. "J'ai trouve une radio militaire dans la caserne abandonnee ! Avec quelques reparations, on pourrait capter d'autres frequences. Savoir si on est vraiment seuls, ou s'il y a un gouvernement quelque part, une zone securisee... Mais il me faut du materiel et du temps."

> **left**: Reparer la radio, c'est prioritaire
> resources: -10
> wellbeing: +10

> **right**: On a des urgences plus concretes
> resources: +5
> wellbeing: -5

===

---
id: early_rationing
character: Marcel
art: food
phase: early
conditions:
  minSurvivors: 2
weight: 2
---

Marcel compte les boites de conserve d'un air sombre. "Chef, au rythme actuel, on tient dix jours. Si on rationne, on peut doubler. Mais les gens vont raler, surtout ceux qui bossent dur sur les barricades. Des gens affames, c'est des gens qui font des erreurs. A vous de voir."

> **left**: Rationner les vivres
> supplies: +10
> wellbeing: -10

> **right**: Maintenir les rations normales
> supplies: -10
> wellbeing: +5

===

---
id: early_rain
character: Marcel
art: rain
phase: early
conditions:
  minSurvivors: 2
weight: 2
---

La pluie tombe depuis l'aube, lourde et froide. Marcel dispose des seaux et des baches. "C'est une benediction, chef. Si on installe un vrai systeme de collecte, on aura de l'eau propre pour des jours. Mais ca veut dire mobiliser du monde sous la flotte, et avec le froid, les gens risquent de tomber malades."

> **left**: Installer le systeme de collecte d'eau
> supplies: +10
> wellbeing: -5

> **right**: Laisser les gens a l'abri
> wellbeing: +5
> supplies: -5

===

---
id: early_heat_wave
character: Thomas
art: sun
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Le soleil tape depuis trois jours sans repit. L'eau s'evapore des reserves, les gens titubent. Thomas vous alerte : "Chef, on a deux cas d'insolation. Il faut soit qu'on arrete tout travail en journee et qu'on vive la nuit, soit qu'on donne double ration d'eau a tout le monde. Mais nos reserves vont fondre."

> **left**: Passer en mode nocturne, aucun travail en journee
> discretion: +10
> resources: -5
> wellbeing: +5

> **right**: Double ration d'eau pour tout le monde
> supplies: -10
> wellbeing: +5

===

---
id: early_distant_noise
character: Sergent Morel
art: night
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Un grondement sourd resonne dans la nuit. Tout le camp se fige. Morel scrute l'horizon. "Ca vient du sud, peut-etre une explosion, peut-etre un effondrement. Impossible de savoir." Personne ne dort cette nuit. L'angoisse est palpable, et au matin, tout le monde est epuise et nerveux.

> **left**: Rester vigilants
> discretion: -5
> wellbeing: -5

> **right**: Garder son calme
> discretion: -5
> wellbeing: -5

===

---
id: early_cache_found
character: Leila
art: food
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Leila revient de patrouille avec un sourire rare. "Chef, vous allez pas le croire. Un abri souterrain sous la ferme au bout du chemin. Des conserves, des bouteilles d'eau, des couvertures. Quelqu'un avait prepare ca avant l'epidemie. Il n'y a personne, c'est pour nous."

> **left**: Recuperer tout
> supplies: +10
> wellbeing: +5

> **right**: Ramener les provisions au camp
> supplies: +10
> wellbeing: +5

===

---
id: early_farm_idea
character: Marcel
art: farm
phase: early
conditions:
  minSurvivors: 3
weight: 1
---

Marcel vous montre un terrain derriere le camp. "La terre est bonne ici. Si on commence a planter maintenant, dans quelques semaines on aura des legumes. C'est un investissement a long terme. Faut des graines, de l'eau, et du temps de travail. Mais c'est ca ou on reste dependants du pillage."

> **left**: Commencer un potager
> resources: -5
> supplies: +5
> discretion: +5
> wellbeing: +5

> **right**: On n'a pas le luxe de penser a long terme
> wellbeing: -5
> resources: +5

===

---
id: early_new_bunker
character: Leila
art: barricade
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Leila revient essoufflee, les yeux brillants. "Chef, j'ai trouve un truc enorme. Un bunker, sous l'ancien bureau de poste. Porte blindee, cadenas militaire. Ca a l'air intact, personne n'y a touche. Si c'est un depot de l'armee, ca peut changer la donne. Mais forcer la porte, ca fait du boucan. Et si c'est piege ?"

> **left**: Forcer l'entree du bunker
> resources: -5
> discretion: -10
> supplies: +15

> **right**: Marquer l'emplacement et revenir plus tard
> discretion: +5
> wellbeing: -5

===

---
id: early_new_guard_asleep
character: Sergent Morel
art: night
phase: early
conditions:
  minSurvivors: 3
weight: 2
---

Morel vous secoue a quatre heures du matin, furieux. "Romain s'est endormi pendant sa garde, chef. Deux heures sans surveillance sur le flanc sud. N'importe quoi aurait pu entrer. Par miracle, rien ne s'est passe. Mais si je laisse passer ca, tout le monde va se relacher. Il faut un exemple." Romain, vingt ans, tremble de peur et de honte.

> **left**: Punir Romain, double garde pendant une semaine
> wellbeing: -10
> discretion: +10

> **right**: Le reprimander sans plus, tout le monde est epuise
> wellbeing: +5
> discretion: -5

===

---
id: early_new_soldier
character: Commandant Veyrier
art: survivor
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Un homme en treillis se presente a l'entree, fusil d'assaut en bandouliere. Il se tient droit, le regard dur. "Commandant Veyrier, 27eme regiment d'infanterie. Mon unite a ete decimee a Lyon. Je cherche un groupe organise." Morel le jauge. "Un militaire comme lui, c'est un atout. Mais les types comme ca finissent toujours par vouloir commander."

> **left**: L'integrer au camp, il sera utile
> supplies: -5
> discretion: +10
> wellbeing: +5
> survivors: +1

> **right**: Trop risque, on ne sait rien de lui
> wellbeing: -5
> discretion: -5

===

---
id: early_new_vehicle
character: Fatima
art: generator
phase: early
conditions:
  minSurvivors: 3
weight: 1
---

Fatima a repere un fourgon utilitaire dans un parking souterrain. "Le moteur tourne encore, chef. Le reservoir est a moitie plein. On pourrait faire des allers-retours aux zones de pillage en une fraction du temps. Mais un moteur diesel dans le silence de mort de cette ville... c'est comme crier 'venez nous bouffer' a tous les rodeurs du quartier."

> **left**: Recuperer le vehicule, la mobilite est vitale
> resources: +10
> discretion: -15
> wellbeing: +5

> **right**: Un vehicule c'est trop bruyant, on reste a pied
> discretion: +5
> wellbeing: -5

===

---
id: early_new_wounded
character: Thomas
art: medic
phase: early
conditions:
  minSurvivors: 2
weight: 2
---

Des coups faibles contre la barricade. Thomas ouvre et recule d'un pas. Une femme, la quarantaine, une plaie profonde a la jambe, a moitie consciente. "S'il... vous plait..." Elle s'effondre. Thomas vous regarde. "Si je ne la soigne pas maintenant, elle meurt avant l'aube. Mais ca me prend nos derniers bandages et du desinfectant. Et on ne sait pas comment elle a ete blessee."

> **left**: Soigner la survivante, c'est un etre humain
> supplies: -10
> wellbeing: +10
> survivors: +1

> **right**: On ne peut pas se le permettre, lui donner de l'eau et la laisser
> wellbeing: -10
> supplies: -5

===

---
id: early_new_canned_food
character: Marcel
art: food
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Marcel remonte de la cave d'un immeuble voisin, les bras charges de boites de conserve. Il rit, pour la premiere fois depuis des semaines. "Chef, y'en a des dizaines la-dessous ! Du cassoulet, des lentilles, de la ratatouille. Quelqu'un avait fait des reserves pour un regiment. Tout est encore bon, les dates sont largement dans les clous." Un moment de grace dans l'horreur du quotidien.

> **left**: Distribuer une ration supplementaire a tout le monde
> supplies: +10
> wellbeing: +10

> **right**: Ramener tout au camp et stocker
> supplies: +10
> wellbeing: +10

===

---
id: early_new_radio_signal
character: Fatima
art: radio
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Fatima ajuste la frequence, le front plisse. "Chef, y'a un signal. Faible, mais regulier. Quelqu'un emet en boucle sur une frequence militaire. Ca dit... 'base Echo, coordonnees 45.7 nord, 3.2 est, protocole survie actif.' C'est a cinquante kilometres. Ca peut etre un piege pour attirer des survivants, ou un vrai refuge. On envoie quelqu'un verifier ?"

> **left**: Envoyer une equipe de reconnaissance
> discretion: -10
> supplies: -5
> wellbeing: +10

> **right**: Ignorer le signal, trop risque
> discretion: +5
> wellbeing: -5

===

---
id: early_new_raccoons
character: Marcel
art: food
phase: early
conditions:
  minSurvivors: 2
weight: 2
---

Marcel jure en decouvrant les degats au petit matin. Des ratons laveurs ont trouve un passage dans les reserves. Trois sacs de riz eventres, des emballages dechiquetes partout. "Ces sales betes ont bouffe pour quatre jours de rations, chef. J'ai colmate le trou, mais ce qui est perdu est perdu." Il donne un coup de pied dans une boite vide. Rien a faire.

> **left**: Accepter les pertes et renforcer le stockage
> supplies: -10
> resources: -5

> **right**: Constater les degats et securiser ce qui reste
> supplies: -10
> resources: -5

===

---
id: early_new_rain_system
character: Marcel
art: rain
phase: early
conditions:
  minSurvivors: 3
weight: 1
---

Marcel etudie les goutieres du batiment principal. "Chef, avec quelques tuyaux et des bidons, je peux installer un vrai systeme de recuperation d'eau de pluie. Propre, autonome, silencieux. Ca demande un peu de materiel, mais apres on depend plus de la riviere qui est a cinq cents metres en terrain decouvert. Plus besoin de s'exposer pour boire."

> **left**: Installer le systeme de recuperation d'eau
> resources: -10
> supplies: +10
> discretion: +5

> **right**: La riviere suffit pour l'instant
> supplies: +5
> wellbeing: -5

===

---
id: early_new_infection
character: Thomas
art: medic
phase: early
conditions:
  minSurvivors: 3
weight: 2
---

Thomas vous prend a part, le visage grave. "Chef, Nadia a une plaie qui s'infecte. De la fievre, des frissons, et cette odeur... c'est pas une morsure, c'est une coupure sur du metal rouille. Mais les gens paniquent, ils pensent que c'est le virus. Si on ne gere pas ca vite, la peur va faire plus de degats que l'infection elle-meme."

> **left**: Quarantaine et traitement, rassurer le groupe
> supplies: -10
> wellbeing: +5
> discretion: +5

> **right**: Traiter discretement, ne pas alarmer le camp
> wellbeing: -5
> supplies: -5

===

---
id: early_suspicious_survivor
character: Diego
art: survivor
phase: early
conditions:
  minSurvivors: 2
weight: 1
---

Diego est arrive au camp hier, mais quelque chose ne colle pas. Votre garde, Morel, vous prend a part. "Ce type ment sur d'ou il vient. Il dit qu'il etait seul, mais ses chaussures sont militaires et il a des marques de corde aux poignets. Soit il a ete prisonnier, soit il est en reperage pour quelqu'un d'autre."

> **left**: L'interroger et le garder sous surveillance
> wellbeing: -5
> discretion: -5

> **right**: Le chasser du camp immediatement
> wellbeing: -5
> survivors: -1
