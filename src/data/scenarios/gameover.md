---
id: gameover_supplies
character: Marcel
art: food
phase: gameover
conditions:
  gauge: supplies
weight: 1
---

Marcel s'assoit dans la poussiere, le regard vide. Les reserves sont a zero depuis deux jours. Les gens ne se levent plus, ils economisent la moindre calorie. Un enfant pleure doucement dans une tente. "Chef... y'a plus rien. J'ai retourne chaque boite, gratte chaque fond. L'eau est tarie, les conserves sont vides." Le camp meurt de faim et de soif, lentement, dans le silence.

> **left**: Tenter une derniere sortie desesperee
> supplies: 0

> **right**: Accepter la fin
> supplies: 0

===

---
id: gameover_resources
character: Henri
art: barricade
phase: gameover
conditions:
  gauge: resources
weight: 1
---

Henri contemple les barricades qui s'effondrent. Le vent passe a travers les murs comme a travers un grillage. Plus de planches, plus de toles, plus de clous, plus d'outils. Le generateur est mort, les lampes eteintes. "On n'a plus rien pour reparer, chef. Plus rien pour construire, plus rien pour maintenir quoi que ce soit debout." Cette nuit, le camp ressemble a ce qu'il est devenu : un cadavre de civilisation, ouvert aux quatre vents et a tout ce qui rode dans le noir.

> **left**: Fuir avant l'effondrement total
> resources: 0

> **right**: Rester dans les ruines
> resources: 0

===

---
id: gameover_discretion
character: Sergent Morel
art: horde
phase: gameover
conditions:
  gauge: discretion
weight: 1
---

Le sol tremble. Morel n'a meme plus besoin de regarder. "Ils savent qu'on est la, chef. Tous. Ils arrivent de partout, par centaines. On a fait trop de bruit, trop longtemps. Les tirs, le generateur, les travaux... on a brille comme un phare dans la nuit." Les premiers morts-vivants apparaissent a l'horizon, une maree sombre et lente. Derriere eux, d'autres. Toujours d'autres. Le camp est devenu le point de convergence de toute la region. Il n'y a nulle part ou se cacher.

> **left**: Se battre jusqu'au bout
> discretion: 0

> **right**: Tenter de fuir dans le chaos
> discretion: 0

===

---
id: gameover_wellbeing
character: Thomas
art: camp
phase: gameover
conditions:
  gauge: wellbeing
weight: 1
---

Thomas trouve le camp deserte au matin. Les tentes sont vides, les affaires eparpillees. "Ils sont partis, chef. Dans la nuit, par petits groupes. Sans un mot, sans un au revoir." Il ramasse une photo de famille abandonnee dans la boue. Les cauchemars, la faim, les morts, la peur permanente. Les corps ont tenu, mais les esprits ont lache. "On ne peut pas forcer les gens a esperer. Quand le moral meurt, le camp meurt avec." Il ne reste que quelques ombres, ceux qui n'ont nulle part ou aller.

> **left**: Tenter de retrouver les deserteurs
> wellbeing: 0

> **right**: Accepter la dissolution du groupe
> wellbeing: 0
