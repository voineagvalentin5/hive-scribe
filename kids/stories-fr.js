// Hive Scribe: Scribelets, contenu en français (r30). Superpose kids/stories.js : tout champ absent retombe sur l’anglais.
// Versets à retenir et citations : Louis Segond 1910 (domaine public), copiés depuis data/lsg (numérotation KJV de l’application).
(function(){
'use strict';
const K = window.HSKids = window.HSKids || {};
(K.L10N = K.L10N || {}).fr = {
bible:'LSG',
ui:{
  contentNote:'',
  grown1:'Les pages des histoires sont de simples <b>récits</b> écrits pour les enfants, toujours accompagnés de la référence biblique. Les versets à retenir et les citations de l’Écriture viennent de la <b>Louis Segond 1910</b>. Lisez aussi le passage dans votre Bible avec votre enfant.',
  kitFooter:'Hive Scribe : Scribelets. Libre d’impression et d’utilisation à l’église et à la maison. Le texte de l’histoire est un récit simple ; les citations de l’Écriture viennent de la Louis Segond 1910 (domaine public). scribe.codex-hive.com',
  ttsYes:'Oui ! Bravo !', ttsTry:'Bel essai !'
},
stories:{
creation:{
  title:'Dieu crée toutes choses',
  verse:{text:'Au commencement, Dieu créa les cieux et la terre.'},
  bigIdea:{
    little:'Dieu a tout fait. Dieu m’a fait, moi aussi !',
    middle:'Dieu a tout créé à partir de rien, et il a fait les hommes pour qu’ils le connaissent.',
    big:'Dieu est le Créateur de toutes choses. Tout lui appartient, et nous avons été créés à son image pour l’aimer et l’adorer.'
  },
  pages:[
    {little:'Au commencement, il n’y avait que Dieu. Puis Dieu a tout fait !',
     middle:'Avant le ciel, avant la mer, avant la moindre étoile, il y avait Dieu. Puis Dieu commença à faire les cieux et la terre.',
     big:'Avant que quoi que ce soit existe, il y avait Dieu. La Bible commence ainsi : « Au commencement, Dieu créa les cieux et la terre. » La terre était informe et vide, et l’Esprit de Dieu se mouvait au-dessus des eaux.'},
    {little:'Dieu dit : « Que la lumière soit ! » Et la lumière fut. Dieu fit le ciel, la mer, la terre et les plantes.',
     middle:'Dieu parla, et la lumière brilla ! Les jours suivants, il fit le ciel, rassembla les mers, et remplit la terre sèche d’herbe, de fleurs et d’arbres fruitiers.',
     big:'Dieu dit : « Que la lumière soit ! » Et la lumière fut. Le deuxième et le troisième jour, il fit le ciel, rassembla les eaux en mers, fit paraître la terre sèche et la couvrit de plantes et d’arbres, chacun avec sa propre semence.'},
    {little:'Dieu fit le soleil, la lune et les étoiles. Dieu fit les poissons pour nager et les oiseaux pour voler !',
     middle:'Le quatrième jour, Dieu plaça le soleil, la lune et les étoiles dans le ciel. Le cinquième jour, il remplit les mers de poissons et le ciel d’oiseaux.',
     big:'Le quatrième jour, Dieu établit le soleil pour présider au jour et la lune pour présider à la nuit ; il fit aussi les étoiles. Le cinquième jour, il remplit les eaux d’êtres vivants et le ciel d’oiseaux, et il les bénit.'},
    {little:'Dieu fit tous les animaux. Puis Dieu fit les premiers humains, Adam et Ève. Dieu a fait les hommes pour l’aimer !',
     middle:'Le sixième jour, Dieu fit toutes sortes d’animaux. Puis Dieu fit le premier homme et la première femme, Adam et Ève, à son image, pour le connaître et prendre soin de son monde.',
     big:'Le sixième jour, Dieu fit les animaux, puis il créa l’homme à son image : « il créa l’homme et la femme ». Les êtres humains sont précieux. Nous ne sommes pas seulement des animaux intelligents ; nous avons été faits pour connaître Dieu, l’aimer et prendre soin de son monde.'},
    {little:'Dieu regarda tout ce qu’il avait fait. C’était très bon ! Le septième jour, Dieu se reposa.',
     middle:'Dieu vit tout ce qu’il avait fait, et c’était très bon ! Le septième jour, Dieu se reposa et en fit un jour spécial et saint.',
     big:'Dieu vit tout ce qu’il avait fait « et voici, cela était très bon ». Le septième jour, Dieu se reposa, non parce qu’il était fatigué, mais parce que son œuvre était achevée ; il bénit ce jour et le sanctifia.'}
  ],
  quiz:[
    {q:'Qui a tout fait ?', a:['Dieu 🙌','Un grand boum 💥','Personne'], why:'Dieu créa les cieux et la terre (Genèse 1:1).'},
    {q:'Qu’est-ce que Dieu a fait en premier ?', a:['La lumière ☀️','Les éléphants 🐘','Les biscuits 🍪'], why:'Le premier jour, Dieu dit : « Que la lumière soit ! »'},
    {q:'Qu’a fait Dieu le septième jour ?', a:['Il s’est reposé 😴','Il a fait les poissons 🐟','Il a fait une voiture 🚗'], why:'Dieu se reposa le septième jour et le sanctifia.'},
    {q:'Qu’est-ce qui rend les humains spéciaux ?', a:['Dieu nous a faits à son image','Nous sommes les plus gros animaux','Nous nous sommes faits nous-mêmes'], why:'Genèse 1:27 : Dieu créa l’homme à son image.'},
    {q:'Qu’a dit Dieu de tout ce qu’il avait fait ?', a:['C’était très bon','C’était presque fini','C’était un accident'], why:'Genèse 1:31 : « et voici, cela était très bon ».'}
  ],
  song:{title:'Qui a tout fait ?', lines:[
    'Qui a fait le soleil ? (clap, clap)',
    'Dieu a fait le soleil !',
    'Qui a fait la mer ? (clap, clap)',
    'Dieu a fait la mer !',
    'Qui a fait les lions, les oiseaux et moi ?',
    'Dieu a tout fait, et il m’a fait, moi !',
    'Au commencement, Dieu créa',
    'les cieux et la terre !',
    'Genèse un, verset un !'
  ]},
  family:{
    talk:['Quelle est ta chose préférée que Dieu a faite ? Pourquoi ?','Dieu t’a fait à son image. Qu’est-ce que cela nous dit sur la valeur de chaque personne ?','Comment notre famille peut-elle dire merci à Dieu pour son monde cette semaine ?'],
    doIt:'Sortez dehors ou regardez par la fenêtre. Chacun montre trois choses que Dieu a faites et dit : « Merci, Dieu, pour ___ ! »',
    prayer:'Cher Dieu, tu as fait le ciel, la mer, les animaux, et nous aussi. Tout ce que tu fais est bon. Merci de m’avoir fait et de m’aimer. Aide-moi à prendre soin de ton monde. Au nom de Jésus, amen.'
  },
  lesson:{
    aim:'Les enfants sauront que Dieu a tout créé à partir de rien, que les humains sont faits à son image, et que nous devons remercier et adorer notre Créateur.',
    opening:'Montrez un objet simple que vous avez fabriqué (un gobelet en papier, un dessin). Demandez : « Est-ce que ceci a pu se faire tout seul ? » Ce qui est fabriqué a besoin de quelqu’un qui le fabrique. Aujourd’hui, nous rencontrons celui qui a tout fait.',
    read:'Genèse 1:1 à 2:3 (LSG). Lisez lentement à voix haute les versets 1, 3, 27 et 31 ; racontez le reste avec le récit.',
    activity:{title:'L’assiette des sept jours', materials:['Une assiette en carton par enfant','Crayons de couleur ou feutres','Règle ou crayon'],
      steps:['Partagez l’assiette en sept parts, comme une tarte.','Dessinez un jour dans chaque part (1 la lumière, 2 le ciel et la mer, 3 la terre et les plantes, 4 le soleil, la lune et les étoiles, 5 les poissons et les oiseaux, 6 les animaux et les humains, 7 le repos).','Écrivez ou repassez « Dieu a tout fait » au milieu.','Les petits : coloriez des parts déjà dessinées et montrez-les en nommant les jours.']},
    discuss:['Avec quoi Dieu a-t-il fait le monde ? (Avec rien ! Il a parlé.)','Pourquoi les humains sont-ils différents des animaux ?','Dieu a dit que sa création était « très bonne ». Comment pouvons-nous en prendre soin ?'],
    close:'Dites ensemble le verset à retenir avec le chant en tapant des mains, puis remerciez Dieu pour une chose que chaque enfant a dessinée.'
  }
},
noah:{
  title:'Noé et la grande arche',
  verse:{text:'Mais Noé trouva grâce aux yeux de l’Éternel.'},
  bigIdea:{
    little:'Dieu a gardé Noé en sécurité. Dieu tient ses promesses !',
    middle:'Dieu juge le péché, mais il a préparé un moyen d’être sauvé, et il tient toujours ses promesses.',
    big:'Dieu est saint et il juge le péché ; pourtant il a fait grâce à Noé et lui a donné un moyen d’être sauvé. L’arche nous montre Jésus, le seul abri sûr contre le jugement de Dieu.'
  },
  pages:[
    {little:'Les gens ont arrêté d’aimer Dieu et faisaient de mauvaises choses. Mais Noé aimait Dieu.',
     middle:'Partout dans le monde, les gens s’étaient détournés de Dieu et faisaient le mal. Mais Noé marchait avec Dieu, et Dieu fut bon envers lui.',
     big:'Le monde était rempli de violence, et « toutes les pensées de leur cœur se portaient chaque jour uniquement vers le mal ». Dieu en fut affligé. « Mais Noé trouva grâce aux yeux de l’Éternel. »'},
    {little:'Dieu dit à Noé : « Construis un grand bateau ! » Noé obéit à Dieu. Pan, pan, pan !',
     middle:'Dieu dit à Noé qu’un grand déluge allait venir, et lui dit : « Fais-toi une arche. » Noé obéit et construisit un immense bateau en bois, exactement comme Dieu l’avait dit.',
     big:'Dieu annonça à Noé qu’il enverrait un déluge, et lui donna le plan d’une arche en bois de gopher, longue d’environ 137 mètres (450 pieds). Noé crut Dieu et « exécuta tout ce que Dieu lui avait ordonné », alors qu’aucun déluge n’était encore venu.'},
    {little:'Les animaux sont venus deux par deux. Noé et sa famille sont entrés. Dieu a fermé la porte !',
     middle:'Les animaux vinrent vers Noé deux par deux, et sept de certaines espèces. Noé, sa femme, ses trois fils et leurs femmes entrèrent dans l’arche, et l’Éternel ferma la porte sur eux.',
     big:'Les animaux vinrent à l’arche : un couple de chaque espèce, et sept des animaux et des oiseaux purs. Noé et sept membres de sa famille entrèrent, « puis l’Éternel ferma la porte sur lui ». La porte que Dieu ferme garde son peuple en sécurité.'},
    {little:'Il a plu, plu et encore plu ! L’eau est devenue très profonde. Mais le bateau flottait, et tous ceux qui étaient dedans étaient en sécurité.',
     middle:'Il plut pendant quarante jours et quarante nuits. L’eau recouvrit même les montagnes. Mais l’arche flottait par-dessus, et tous ceux qui étaient dedans étaient en sécurité.',
     big:'Les sources du grand abîme jaillirent, et il plut quarante jours et quarante nuits. Les eaux couvrirent les plus hautes montagnes. Tout ce qui était dehors périt, mais l’arche flotta sur le déluge, et Dieu garda en sécurité tous ceux qui étaient dedans.'},
    {little:'La pluie s’est arrêtée. Une colombe a trouvé la terre sèche. Dieu a mis un arc-en-ciel dans le ciel. Une promesse !',
     middle:'Enfin, l’eau baissa. Une colombe rapporta une feuille d’olivier. Noé remercia Dieu, et Dieu plaça un arc-en-ciel dans la nue, promesse de ne plus jamais inonder toute la terre.',
     big:'Dieu se souvint de Noé. Les eaux baissèrent, l’arche s’arrêta sur les montagnes d’Ararat, et une colombe revint avec une feuille d’olivier. Noé bâtit un autel et adora. Dieu plaça son arc dans la nue comme signe de son alliance : plus jamais de déluge pour détruire la terre.'}
  ],
  quiz:[
    {q:'Qu’est-ce que Dieu a demandé à Noé de construire ?', a:['Un grand bateau 🚢','Une haute tour 🗼','Un château de sable 🏖️'], why:'Dieu dit : « Fais-toi une arche » (Genèse 6:14).'},
    {q:'Comment les animaux sont-ils venus ?', a:['Deux par deux 🐘🐘','Tout seuls','En autobus 🚌'], why:'Ils vinrent vers Noé par couples (Genèse 7:9).'},
    {q:'Qu’est-ce que Dieu a mis dans le ciel comme promesse ?', a:['Un arc-en-ciel 🌈','Une fusée 🚀','Un cerf-volant 🪁'], why:'L’arc-en-ciel est le signe de la promesse de Dieu (Genèse 9:13).'},
    {q:'Qui a fermé la porte de l’arche ?', a:['L’Éternel','Noé','Un éléphant'], why:'« Puis l’Éternel ferma la porte sur lui » (Genèse 7:16).'},
    {q:'Pourquoi Noé a-t-il été sauvé ?', a:['Dieu lui a fait grâce, et Noé a cru et obéi','Il était le meilleur nageur','Il était plus riche que tout le monde'], why:'Noé trouva grâce aux yeux de l’Éternel (6:8) ; par la foi, il construisit l’arche (Hébreux 11:7).'}
  ],
  song:{title:'Grâce pour Noé', lines:[
    'Pan, pan, construis l’arche,',
    'Noé croit en Dieu !',
    'Deux par deux, ils entrent,',
    'Dieu ferme la porte !',
    'La pluie tombe, l’arche flotte,',
    'Arc-en-ciel : Dieu tient parole !',
    'Mais Noé trouva grâce',
    'aux yeux de l’Éternel !',
    'Genèse six, verset huit !'
  ]},
  family:{
    talk:['Noé a obéi à Dieu avant même de voir la pluie. Quand est-ce difficile d’obéir ?','Pourquoi Dieu a-t-il fermé lui-même la porte de l’arche, à ton avis ?','La prochaine fois que nous verrons un arc-en-ciel, de quoi pourrons-nous nous souvenir au sujet de Dieu ?'],
    doIt:'Construisez une « arche » avec une couverture posée sur deux chaises. Tout le monde entre à quatre pattes « deux par deux » pendant qu’un adulte raconte comment Dieu a gardé Noé en sécurité.',
    prayer:'Cher Dieu, tu es saint et bon. Merci d’avoir gardé Noé en sécurité et de tenir toutes tes promesses. Merci pour Jésus, qui nous garde du péché. Aide-nous à te faire confiance et à t’obéir. Au nom de Jésus, amen.'
  },
  lesson:{
    aim:'Les enfants apprendront que Dieu juge le péché, fait grâce, garde son peuple en sécurité et tient toujours ses promesses ; l’arche nous montre Jésus.',
    opening:'Montrez un parapluie ou un imperméable. Demandez : « Qu’est-ce qui te protège pendant un orage ? » Dieu a donné à Noé quelque chose de bien plus grand pour le protéger.',
    read:'Genèse 6:5-22 ; 7:1-16 ; 8:1-12 ; 9:8-17 (LSG). Lisez à voix haute 6:8, 7:16 et 9:13.',
    activity:{title:'L’arc-en-ciel de la promesse', materials:['Une demi-assiette en carton par enfant','Bandes de papier de couleur ou crayons','Boules de coton','Colle'],
      steps:['Coloriez ou collez des bandes d’arc-en-ciel sur la demi-assiette.','Collez des nuages en coton à chaque bout.','Écrivez au dos « Dieu tient ses promesses, Genèse 9:13 ».','Les petits : collez le coton et nommez les couleurs ensemble.']},
    discuss:['Pourquoi Dieu était-il triste à cause du monde ?','Comment Noé a-t-il montré qu’il croyait Dieu ?','Jésus est comme l’arche. Comment ?','De quelle promesse l’arc-en-ciel nous fait-il souvenir ?'],
    close:'Marchez dans la salle « deux par deux » en disant le verset à retenir, puis priez pour remercier Dieu de ses promesses.'
  }
},
david:{
  title:'David et le géant',
  verse:{text:'Quand je suis dans la crainte, En toi je me confie.'},
  bigIdea:{
    little:'Quand j’ai peur, je peux faire confiance à Dieu !',
    middle:'Notre Dieu est plus grand que n’importe quel géant. Quand nous avons peur, nous pouvons lui faire confiance.',
    big:'La victoire appartient à l’Éternel. David a gagné en faisant confiance à Dieu, pas à sa propre force, et il nous montre Jésus, qui a vaincu nos plus grands ennemis : le péché et la mort.'
  },
  pages:[
    {little:'Un géant appelé Goliath criait contre le peuple de Dieu. Tout le monde avait peur.',
     middle:'L’armée des Philistins avait un géant appelé Goliath, haut de près de trois mètres ! Chaque jour, il criait et se moquait d’Israël et de son Dieu. Les soldats du roi Saül avaient très peur.',
     big:'Les armées d’Israël et des Philistins se faisaient face de chaque côté de la vallée d’Éla. Goliath, de Gath, haut de près de trois mètres (plus de neuf pieds) et couvert d’une armure de bronze, se moqua d’Israël pendant quarante jours. Le roi Saül et son armée « furent effrayés et saisis d’une grande crainte ».'},
    {little:'David était un petit berger. Il prenait soin des moutons. Il apporta à manger à ses grands frères.',
     middle:'David était le plus jeune fils d’Isaï ; il était berger et gardait les moutons de son père. Un jour, son père l’envoya porter à manger à ses frères, qui étaient à l’armée.',
     big:'David, le plus jeune fils d’Isaï de Bethléhem, gardait les brebis de son père. Dieu l’avait déjà choisi pour être le prochain roi. Son père l’envoya sur le champ de bataille avec de la nourriture pour ses frères, et là, David entendit le défi de Goliath.'},
    {little:'David dit : « Dieu m’a aidé à combattre un lion et un ours. Dieu va m’aider maintenant ! »',
     middle:'David demanda : « Qui est cet homme qui insulte l’armée du Dieu vivant ? » Il dit au roi Saül que Dieu l’avait délivré d’un lion et d’un ours, et que Dieu le délivrerait aussi de ce géant.',
     big:'David n’avait pas peur pour lui-même. Ce qui le choquait, c’est que Goliath insultait « l’armée du Dieu vivant ». Il dit à Saül : « L’Éternel, qui m’a délivré de la griffe du lion et de la patte de l’ours, me délivrera aussi de la main de ce Philistin. »'},
    {little:'David ramassa cinq pierres lisses et prit sa fronde. Il faisait confiance à Dieu.',
     middle:'David refusa de porter la lourde armure du roi Saül. Il prit son bâton de berger, sa fronde et cinq pierres lisses dans le ruisseau.',
     big:'David essaya l’armure de Saül, mais la laissa de côté. Il choisit cinq pierres polies dans le torrent et s’avança avec sa fronde. Il dit à Goliath : « Je marche contre toi au nom de l’Éternel des armées », et il annonça que toute la terre saurait qu’Israël a un Dieu.'},
    {little:'Whoush ! La pierre a touché le géant, et il est tombé. Dieu a gagné !',
     middle:'David courut vers le géant, fit tourner sa fronde, et la pierre frappa Goliath au front. Le géant tomba ! Dieu donna la victoire à Israël.',
     big:'David courut vers la ligne de bataille, lança une seule pierre, et elle s’enfonça dans le front de Goliath. Le géant tomba le visage contre terre. Israël gagna ce jour-là, et tous apprirent que « la victoire appartient à l’Éternel ».'}
  ],
  quiz:[
    {q:'Quel était le travail de David ?', a:['Berger 🐑','Boulanger 🍞','Pilote ✈️'], why:'David gardait les brebis de son père (1 Samuel 17:15).'},
    {q:'Combien de pierres David a-t-il ramassées ?', a:['Cinq ✋','Une','Vingt'], why:'Il choisit cinq pierres polies (1 Samuel 17:40).'},
    {q:'Qui a aidé David à gagner ?', a:['Dieu 🙌','L’armure du roi Saül','Une grande armée'], why:'David vint au nom de l’Éternel (1 Samuel 17:45).'},
    {q:'Quels animaux Dieu avait-il déjà aidé David à combattre ?', a:['Un lion et un ours','Un loup et un renard','Un serpent et une araignée'], why:'1 Samuel 17:37.'},
    {q:'Pourquoi David était-il fâché contre Goliath ?', a:['Goliath insultait le Dieu vivant','Goliath avait volé ses moutons','Goliath était plus grand que lui'], why:'1 Samuel 17:26 : « pour insulter l’armée du Dieu vivant ? »'}
  ],
  song:{title:'Plus grand qu’un géant', lines:[
    'Grand, grand géant, boum, boum, boum !',
    'Petit berger, confiance, confiance !',
    'Cinq pierres lisses et la fronde qui tourne,',
    'Notre Dieu est plus grand que tout !',
    'Quand je suis dans la crainte,',
    'En toi je me confie !',
    'Psaume cinquante-six, verset trois !'
  ]},
  family:{
    talk:['Quels sont les « géants » (les choses qui font peur) que les enfants rencontrent ?','David s’est souvenu de la façon dont Dieu l’avait aidé avant. Comment Dieu a-t-il aidé notre famille ?','Pourquoi David a-t-il gagné : parce qu’il était fort, ou parce que Dieu est fort ?'],
    doIt:'Écrivez quelques soucis sur des « pierres » en papier. Priez ensemble pour chacun, puis mettez-les dans un bocal avec l’étiquette « Dieu est plus grand ».',
    prayer:'Cher Dieu, tu es plus grand que tous les géants. Quand j’ai peur, aide-moi à te faire confiance comme David. Merci pour Jésus, qui a vaincu le péché et la mort pour nous. Au nom de Jésus, amen.'
  },
  lesson:{
    aim:'Les enfants apprendront que Dieu est plus grand que tout ennemi et toute peur, que la victoire vient de la confiance en lui, et que David nous montre Jésus, notre plus grand champion.',
    opening:'Mesurez neuf pieds (environ 2,75 m) sur le mur ou le sol avec du ruban adhésif. Demandez à un enfant de se tenir à côté. Goliath était aussi grand que ça ! Comment te sentirais-tu face à lui ?',
    read:'1 Samuel 17 (LSG). Lisez à voix haute les versets 37, 45 et 47 ; racontez le reste avec le récit.',
    activity:{title:'Cinq pierres lisses', materials:['Cinq galets lisses ou pierres en papier par enfant','Feutres peinture ou marqueurs','Petit sac'],
      steps:['Sur chaque pierre, écrivez un mot : DIEU, EST, PLUS, GRAND, QUE MA PEUR (ou dessinez un cœur, une croix, une couronne, une étoile, un sourire).','Mettez-les dans un petit sac « comme le sac de berger de David ».','Entraînez-vous à dire Psaume 56:3 en sortant les pierres une par une.','Les petits : comptez les cinq pierres ensemble.']},
    discuss:['Pourquoi tous les autres avaient-ils peur ?','De quoi David s’est-il souvenu au sujet de Dieu ?','En quoi Jésus ressemble-t-il à David, en plus grand ?','Que peux-tu faire quand tu as peur ?'],
    close:'Tenez-vous bien droits et dites ensemble Psaume 56:3, puis priez pour que chaque enfant confie une peur à Dieu cette semaine.'
  }
},
jonah:{
  title:'Jonas et le grand poisson',
  verse:{text:'Le salut vient de l’Éternel.'},
  bigIdea:{
    little:'Dieu aime les gens partout. Je veux obéir à Dieu !',
    middle:'On ne peut pas fuir loin de Dieu. Il fait miséricorde à tous ceux qui se tournent vers lui.',
    big:'Le salut vient de l’Éternel. Dieu a poursuivi Jonas qui désobéissait, et il a fait miséricorde à la méchante ville de Ninive ; Jésus a dit que les trois jours de Jonas dans le poisson annonçaient sa propre mort et sa résurrection.'
  },
  pages:[
    {little:'Dieu dit à Jonas : « Va dire aux gens de Ninive d’arrêter de faire le mal. » Mais Jonas dit : « Non ! »',
     middle:'Dieu demanda à Jonas d’aller dans la grande ville de Ninive pour avertir les habitants de leur péché. Mais Jonas ne voulait pas y aller. Il partit dans l’autre sens !',
     big:'La parole de l’Éternel fut adressée à Jonas : va à Ninive, la grande ville, et crie contre elle, car sa méchanceté est montée jusqu’à Dieu. Ninive était l’ennemie d’Israël. Jonas « se leva pour s’enfuir à Tarsis, loin de la face de l’Éternel ».'},
    {little:'Jonas monta sur un bateau. Dieu envoya une grosse tempête ! Plouf ! Boum !',
     middle:'Jonas monta sur un navire qui partait très loin. Mais Dieu envoya un grand vent et une forte tempête. Les marins étaient terrifiés, et Jonas dormait profondément au fond du bateau !',
     big:'Jonas paya le prix du voyage et s’embarqua sur un navire pour Tarsis. L’Éternel fit souffler un grand vent, et le navire menaçait de se briser. Les marins criaient chacun à son dieu pendant que Jonas dormait. Quand le sort tomba sur Jonas, il avoua : « Je crains l’Éternel, le Dieu des cieux, qui a fait la mer et la terre. »'},
    {little:'Les marins mirent Jonas dans la mer. Dieu envoya un très grand poisson pour avaler Jonas !',
     middle:'Jonas dit aux marins de le jeter à la mer, et la tempête s’arrêta. Puis Dieu envoya un grand poisson pour avaler Jonas. Il resta dans le poisson trois jours et trois nuits.',
     big:'Jonas leur dit de le jeter à la mer, et la mer se calma. « L’Éternel fit venir un grand poisson pour engloutir Jonas. » Pendant trois jours et trois nuits dans le poisson, Jonas pria, et il termina par ces mots : « Le salut vient de l’Éternel. »'},
    {little:'Jonas pria : « Pardon, mon Dieu. » Le poisson recracha Jonas sur la plage !',
     middle:'Dans le poisson, Jonas pria et remercia Dieu. Puis Dieu parla au poisson, et le poisson recracha Jonas sur la terre ferme !',
     big:'L’Éternel parla au poisson, et le poisson vomit Jonas sur la terre. La parole de l’Éternel fut adressée à Jonas une seconde fois, et cette fois, Jonas alla à Ninive.'},
    {little:'Jonas parla de Dieu aux gens de Ninive. Les gens demandèrent pardon à Dieu, et Dieu leur pardonna !',
     middle:'Jonas avertit la ville. Les habitants, et même le roi, crurent Dieu, se détournèrent de leur péché et prièrent. Dieu eut pitié d’eux et ne détruisit pas la ville.',
     big:'Jonas prêcha : « Encore quarante jours, et Ninive est détruite ! » Du roi jusqu’au plus petit, les habitants crurent Dieu, jeûnèrent et se détournèrent du mal. Dieu fit miséricorde. Jonas bouda, mais Dieu lui apprit qu’il prend soin de chaque personne, même de ses ennemis.'}
  ],
  quiz:[
    {q:'Où Dieu a-t-il envoyé Jonas ?', a:['À Ninive 🏙️','Au zoo 🦓','Sur la lune 🌙'], why:'Dieu envoya Jonas à Ninive (Jonas 1:2).'},
    {q:'Qu’est-ce que Dieu a envoyé pour avaler Jonas ?', a:['Un grand poisson 🐟','Un oiseau 🐦','Un chien 🐕'], why:'L’Éternel fit venir un grand poisson (Jonas 1:17).'},
    {q:'Qu’ont fait les gens de Ninive ?', a:['Ils ont demandé pardon à Dieu 🙏','Ils ont fait la fête 🎉','Ils se sont enfuis 🏃'], why:'Ils crurent Dieu et se détournèrent du mal (Jonas 3:5-10).'},
    {q:'Combien de temps Jonas est-il resté dans le poisson ?', a:['Trois jours et trois nuits','Une heure','Une année entière'], why:'Jonas 1:17.'},
    {q:'Jésus a dit que le temps passé par Jonas dans le poisson était un signe. De quoi ?', a:['De sa mort et de sa résurrection','D’un nouveau bateau','De la fin de la pêche'], why:'Matthieu 12:40 : de même le Fils de l’homme sera trois jours et trois nuits dans le sein de la terre.'}
  ],
  song:{title:'On ne peut pas fuir Dieu', lines:[
    'Jonas court, court, court au loin,',
    'Vers le bateau, ce jour-là !',
    'Le vent fait whoush, les vagues font plouf,',
    'Le grand poisson fait gloup, d’un seul coup !',
    'Jonas prie : « J’irai, j’irai ! »',
    'Dieu aime tous les gens, petits et grands !',
    'Le salut vient de l’Éternel !',
    'Jonas deux, verset neuf !'
  ]},
  family:{
    talk:['Pourquoi Jonas ne voulait-il pas aller à Ninive, à ton avis ?','T’est-il déjà arrivé de vouloir « fuir » ce que Dieu ou tes parents te demandaient ?','Dieu a été bon envers des gens que Jonas n’aimait pas. Envers qui pouvons-nous être bons cette semaine ?'],
    doIt:'Jouez à « Jonas a dit » (comme « Jacques a dit »). Parlez du fait qu’obéir tout de suite est une façon d’aimer Dieu.',
    prayer:'Cher Dieu, merci de ce que je ne pourrai jamais fuir loin de ton amour. Aide-moi à t’obéir vite. Merci d’être miséricordieux envers tous ceux qui se tournent vers toi, et merci pour Jésus, qui est ressuscité. Au nom de Jésus, amen.'
  },
  lesson:{
    aim:'Les enfants apprendront qu’on ne peut pas fuir Dieu, que Dieu entend la prière et donne une seconde chance, et que le salut vient de l’Éternel pour tous ceux qui se repentent et qui croient.',
    opening:'Jouez rapidement à « cours et arrête-toi ». Demandez : « Quelqu’un peut-il courir à un endroit où Dieu ne voit pas ? » (Psaume 139:7-10.)',
    read:'Jonas 1 à 4 (LSG). Lisez à voix haute 1:3, 1:17, 2:9 et 3:10 ; racontez le reste avec le récit.',
    activity:{title:'Le grand poisson en sac de papier', materials:['Un sac en papier brun ou blanc par enfant','Feutres, yeux mobiles','Petit personnage « Jonas » en papier','Ruban adhésif'],
      steps:['Transformez le sac en poisson : dessinez les yeux, les nageoires et les écailles ; collez une queue en papier.','Mettez Jonas en papier dans le poisson.','Racontez : Jonas s’enfuit, la tempête, le poisson l’avale, Jonas prie, le poisson le recrache (sortez Jonas !).','Écrivez « Le salut vient de l’Éternel, Jonas 2:9 » sur le poisson.']},
    discuss:['Que s’est-il passé quand Jonas s’est enfui ?','Qu’a fait Jonas dans le poisson ?','Comment Dieu a-t-il fait miséricorde à Ninive ?','En quoi Jonas nous montre-t-il Jésus ? (Matthieu 12:40)'],
    close:'Dites le verset à retenir avec le chant, puis priez pour que les gens de notre ville et du monde entier connaissent Dieu.'
  }
},
birth:{
  title:'Jésus est né',
  verse:{text:'Aujourd’hui, dans la ville de David, il vous est né un Sauveur, qui est le Christ, le Seigneur.', part:true},
  bigIdea:{
    little:'Dieu a envoyé le bébé Jésus pour être notre Sauveur !',
    middle:'Dieu a tenu sa promesse et a envoyé son propre Fils, Jésus, pour être le Sauveur du monde.',
    big:'Le « Dieu puissant » est venu comme un vrai bébé humain (Ésaïe 9:6). Jésus est venu, comme Dieu l’avait promis longtemps avant, pour sauver son peuple de ses péchés.'
  },
  pages:[
    {little:'Un ange rendit visite à Marie. Il dit : « Tu vas avoir un bébé. Il s’appellera Jésus ! »',
     middle:'Dieu envoya l’ange Gabriel à une jeune femme appelée Marie. Il lui annonça qu’elle aurait un bébé par la puissance du Saint-Esprit de Dieu, et qu’elle l’appellerait Jésus.',
     big:'Dieu envoya l’ange Gabriel à Nazareth, chez Marie, une vierge fiancée à Joseph. Gabriel lui annonça qu’elle enfanterait un fils par la puissance du Saint-Esprit, et qu’il serait appelé « Fils du Très-Haut ». Marie répondit : « Je suis la servante du Seigneur. »'},
    {little:'Marie et Joseph firent un long voyage jusqu’à Bethléhem. La ville était pleine. Il n’y avait pas de place !',
     middle:'Le chef du pays ordonna à chacun d’aller dans la ville de sa famille pour être recensé. Joseph et Marie partirent pour Bethléhem, la ville du roi David. Il y avait tant de monde qu’il n’y avait pas de place à l’hôtellerie.',
     big:'César Auguste ordonna un recensement ; Joseph alla donc avec Marie à Bethléhem, la ville de David, parce qu’il était de la famille de David. Dieu avait promis que le Messie viendrait de Bethléhem (Michée 5:2). Quand ils arrivèrent, il n’y avait pas de place pour eux dans l’hôtellerie.'},
    {little:'Le bébé Jésus est né ! Marie l’enveloppa et le coucha dans une crèche, là où mangent les animaux.',
     middle:'Là, Marie mit au monde son fils premier-né. Elle l’emmaillota et le coucha dans une crèche, une mangeoire pour les animaux.',
     big:'Marie « enfanta son fils premier-né. Elle l’emmaillota, et le coucha dans une crèche ». Le Roi des rois est né dans l’endroit le plus humble, comme un vrai bébé, pleinement Dieu et pleinement homme.'},
    {little:'Des anges dirent aux bergers : « Bonne nouvelle ! Le Sauveur est né ! » Les bergers coururent voir Jésus.',
     middle:'Dans les champs, un ange annonça la bonne nouvelle à des bergers : « Il vous est né un Sauveur, qui est le Christ, le Seigneur. » Beaucoup d’anges louèrent Dieu ! Les bergers se dépêchèrent d’aller trouver Jésus.',
     big:'Un ange apparut à des bergers qui veillaient la nuit : « Ne craignez point ; car je vous annonce une bonne nouvelle, qui sera pour tout le peuple le sujet d’une grande joie. » Puis une multitude d’anges loua Dieu : « Gloire à Dieu dans les lieux très hauts, et paix sur la terre parmi les hommes qu’il agrée ! » Les bergers trouvèrent le bébé, comme on le leur avait dit, et le racontèrent à tout le monde.'},
    {little:'Plus tard, des mages suivirent une étoile. Ils apportèrent des cadeaux à Jésus et l’adorèrent.',
     middle:'Quelque temps après, des mages venus d’Orient suivirent une étoile jusqu’à la maison où était Jésus. Ils se prosternèrent, l’adorèrent et lui offrirent de l’or, de l’encens et de la myrrhe.',
     big:'Plus tard, des mages d’Orient suivirent son étoile jusqu’à Bethléhem. Entrés dans la maison, ils se prosternèrent et adorèrent le petit enfant, et ils ouvrirent leurs trésors : de l’or, de l’encens et de la myrrhe, des cadeaux dignes d’un Roi, de Dieu, et de celui qui allait mourir pour nous.'}
  ],
  quiz:[
    {q:'Où Marie a-t-elle couché le bébé Jésus ?', a:['Dans une crèche 🌾','Dans un siège auto 🚗','Dans un bateau ⛵'], why:'Elle le coucha dans une crèche (Luc 2:7).'},
    {q:'Qui a annoncé la bonne nouvelle aux bergers ?', a:['Des anges ✨','Un renard 🦊','Le roi 👑'], why:'Un ange du Seigneur leur apparut (Luc 2:9-10).'},
    {q:'Pourquoi Jésus est-il venu ?', a:['Pour être notre Sauveur ✝️','Pour être pêcheur','Pour être célèbre'], why:'Luc 2:11 : un Sauveur, qui est le Christ, le Seigneur.'},
    {q:'Dans quelle ville Jésus est-il né ?', a:['Bethléhem','Ninive','Rome'], why:'Luc 2:4-7 ; promis en Michée 5:2.'},
    {q:'Qu’ont chanté les anges ?', a:['Gloire à Dieu dans les lieux très hauts','Joyeux anniversaire','Bateau sur l’eau'], why:'Luc 2:14.'}
  ],
  song:{title:'Bonne nouvelle ce soir', lines:[
    'Bergers, bergers, regardez là-haut !',
    'Les anges chantent dans le ciel !',
    'Dans la crèche, tout petit,',
    'Jésus est né, notre Roi Sauveur !',
    'Aujourd’hui, dans la ville de David,',
    'il vous est né un Sauveur,',
    'qui est le Christ, le Seigneur !',
    'Luc deux, verset onze !'
  ]},
  family:{
    talk:['Pourquoi Dieu a-t-il choisi une crèche et des bergers, et pas un palais, à ton avis ?','L’ange a dit que la nouvelle était pour « tout le peuple ». Avec qui pouvons-nous la partager ?','Quel cadeau pouvons-nous offrir à Jésus cette semaine ?'],
    doIt:'Jouez l’histoire avec ce que vous avez à la maison : une couverture pour Marie, une serviette pour un berger, un panier à linge pour la crèche.',
    prayer:'Cher Dieu, merci d’avoir envoyé Jésus pour être notre Sauveur. Merci de ce qu’il est venu pour tous, même pour moi. Aide-moi à l’adorer comme les bergers et les mages. Au nom de Jésus, amen.'
  },
  lesson:{
    aim:'Les enfants apprendront que Dieu a tenu sa promesse en envoyant son Fils, né de la vierge Marie à Bethléhem, pour être le Sauveur du monde.',
    opening:'Emballez une boîte vide comme un cadeau. Demandez : « Quel est le plus beau cadeau que tu aies jamais reçu ? » Dieu a fait le plus grand cadeau de tous.',
    read:'Luc 1:26-38 ; 2:1-20 ; Matthieu 2:1-11 (LSG). Lisez à voix haute Luc 2:7, 2:10-11 et 2:14.',
    activity:{title:'L’étoile de la bonne nouvelle', materials:['Une étoile en papier jaune par enfant','Crayons, paillettes ou autocollants','Ficelle ou ruban adhésif'],
      steps:['Décorez l’étoile.','Écrivez ou repassez « Un Sauveur, Luc 2:11 » au centre.','Accrochez-la à la maison pour vous souvenir d’annoncer la bonne nouvelle.','Les petits : ajoutez un autocollant et dites « Jésus est né ! »']},
    discuss:['Qui Dieu a-t-il envoyé à Marie ?','Pourquoi Jésus est-il né à Bethléhem ?','Qu’ont fait les bergers après avoir vu Jésus ?','Que veut dire « Sauveur » ?'],
    close:'Chantez le chant ensemble et priez pour remercier Dieu pour Jésus.'
  }
},
storm:{
  title:'Jésus calme la tempête',
  verse:{text:'S’étant réveillé, il menaça le vent, et dit à la mer: Silence! Tais-toi! Et le vent cessa, et il y eut un grand calme.', short:'Silence! Tais-toi!'},
  bigIdea:{
    little:'Jésus est plus fort que la tempête. Jésus prend soin de moi !',
    middle:'Jésus est Dieu. Même le vent et les vagues lui obéissent ; nous pouvons donc lui faire confiance quand nous avons peur.',
    big:'Dieu seul commande à la mer. Quand Jésus a parlé et que la tempête a obéi, il a montré qu’il est le Fils de Dieu, digne de notre confiance et de notre adoration dans toutes les tempêtes de la vie.'
  },
  pages:[
    {little:'Jésus et ses amis montèrent dans un bateau. Jésus était fatigué, alors il s’endormit.',
     middle:'Un soir, Jésus dit à ses disciples : « Passons à l’autre bord. » Ils traversèrent la mer de Galilée, et Jésus s’endormit sur un coussin à l’arrière de la barque.',
     big:'À la fin d’une longue journée d’enseignement, Jésus dit : « Passons à l’autre bord. » Les disciples, dont plusieurs étaient des pêcheurs expérimentés, l’emmenèrent dans la barque. Jésus, vraiment homme et fatigué, s’endormit à la poupe sur le coussin.'},
    {little:'Une grosse tempête arriva ! Le vent soufflait et les vagues entraient dans le bateau. Les amis avaient peur.',
     middle:'Tout à coup, un grand vent se leva. D’énormes vagues frappaient la barque, et elle commençait à se remplir d’eau. Les disciples étaient terrifiés !',
     big:'« Il s’éleva un grand tourbillon, et les flots se jetaient dans la barque, au point qu’elle se remplissait déjà. » Même les pêcheurs pensaient qu’ils allaient se noyer.'},
    {little:'Ils réveillèrent Jésus. « Jésus, aide-nous ! »',
     middle:'Ils réveillèrent Jésus et crièrent : « Maître, ne t’inquiètes-tu pas de ce que nous périssons ? » Cela veut dire : « Ça ne te fait rien que nous allions mourir ? »',
     big:'Ils le réveillèrent : « Maître, ne t’inquiètes-tu pas de ce que nous périssons ? » Ils savaient que Jésus pouvait faire quelque chose, mais ils se demandaient s’il se souciait d’eux.'},
    {little:'Jésus se leva et dit : « Silence ! Tais-toi ! » Le vent s’arrêta. L’eau était calme !',
     middle:'Jésus se leva et parla au vent et à la mer : « Silence ! Tais-toi ! » Aussitôt, le vent s’arrêta, et tout devint parfaitement calme.',
     big:'« S’étant réveillé, il menaça le vent, et dit à la mer : Silence ! Tais-toi ! Et le vent cessa, et il y eut un grand calme. » La tempête ne s’est pas calmée peu à peu : à sa parole, tout fut immobile, tout de suite et complètement.'},
    {little:'Les amis dirent : « Waouh ! Même le vent et les vagues obéissent à Jésus ! »',
     middle:'Jésus demanda : « Pourquoi avez-vous ainsi peur ? Comment n’avez-vous point de foi ? » Les disciples, émerveillés, dirent : « Quel est donc celui-ci, à qui obéissent même le vent et la mer ? »',
     big:'Jésus demanda : « Pourquoi avez-vous ainsi peur ? Comment n’avez-vous point de foi ? » Alors ils « furent saisis d’une grande frayeur » et se demandèrent : « Quel est donc celui-ci, à qui obéissent même le vent et la mer ? » La réponse : il est Dieu lui-même, celui qui « a été manifesté en chair » (1 Timothée 3:16), celui qui a fait la mer.'}
  ],
  quiz:[
    {q:'Que faisait Jésus quand la tempête est arrivée ?', a:['Il dormait 😴','Il nageait 🏊','Il mangeait 🍎'], why:'Il dormait sur le coussin (Marc 4:38).'},
    {q:'Qu’a dit Jésus à la mer ?', a:['« Silence ! Tais-toi ! » 🤫','« Va plus vite ! »','« Éclabousse encore ! »'], why:'Marc 4:39.'},
    {q:'Qui est plus fort que toutes les tempêtes ?', a:['Jésus 🙌','Le bateau','Le vent 🌬️'], why:'Même le vent et la mer lui obéissent (Marc 4:41).'},
    {q:'Qu’ont demandé les disciples à Jésus en le réveillant ?', a:['« Ne t’inquiètes-tu pas de ce que nous périssons ? »','« Qu’est-ce qu’on mange ce soir ? »','« On peut aller pêcher ? »'], why:'Marc 4:38.'},
    {q:'Que montre la mer calmée au sujet de Jésus ?', a:['Il est Dieu, le Seigneur de la création','C’était un bon marin','La tempête allait finir de toute façon'], why:'Dieu seul dompte l’orgueil de la mer (Psaume 89:9 ; Marc 4:41).'}
  ],
  song:{title:'Silence ! Tais-toi !', lines:[
    'Le vent souffle, whou, whou, whou !',
    'Les vagues frappent, plouf, plouf, plouf !',
    'Jésus se lève, lève la main,',
    'Le vent et les vagues obéissent !',
    'Silence ! Tais-toi !',
    'Silence ! Tais-toi !',
    'Et il y eut un grand calme !',
    'Marc quatre, trente-neuf !'
  ]},
  family:{
    talk:['Quelles sortes de « tempêtes » (des choses qui font peur ou qui sont difficiles) arrivent dans la vraie vie ?','Jésus était là, dans la barque. En quoi cela nous aide-t-il de savoir que Jésus est avec nous ?','Que pouvons-nous dire à Jésus quand nous avons peur ?'],
    doIt:'Remplissez un saladier ou la baignoire d’eau. Faites des « vagues de tempête » avec vos mains, puis dites « Silence ! Tais-toi ! » et laissez l’eau redevenir calme. Parlez du fait que Jésus n’a eu qu’à parler.',
    prayer:'Cher Jésus, tu es plus fort que toutes les tempêtes. Quand j’ai peur, aide-moi à me souvenir que tu prends soin de moi et que tu es avec moi. J’ai confiance en toi. Amen.'
  },
  lesson:{
    aim:'Les enfants apprendront que Jésus est Dieu, Seigneur de la création, et qu’il prend soin de nous ; nous pouvons donc lui faire confiance dans nos peurs.',
    opening:'Faites entendre des bruits d’orage (ou faites faire la pluie aux enfants en frottant les mains, en claquant des doigts, en tapotant les genoux). Puis levez la main : silence ! Demandez à quelle vitesse une vraie tempête s’arrête.',
    read:'Marc 4:35-41 (LSG). Lisez à voix haute les versets 38, 39 et 41.',
    activity:{title:'Le bateau en papier de la tempête calmée', materials:['Papier pour plier des bateaux (ou bateaux déjà pliés)','Papier crépon bleu ou une bassine d’eau','Feutres'],
      steps:['Pliez (ou distribuez) un bateau en papier ; écrivez « Silence ! Tais-toi ! » sur le côté.','Faites des vagues avec le papier crépon bleu (ou l’eau de la bassine) en racontant la tempête.','Au moment de « Silence ! Tais-toi ! », tout le monde s’immobilise et les vagues s’arrêtent.','Les petits : secouez les vagues en crépon et criez « Jésus, au secours ! », puis immobilisez-vous.']},
    discuss:['Pourquoi les disciples avaient-ils peur ?','Qu’a fait Jésus ?','Qui peut arrêter une tempête par sa parole ? Qu’est-ce que cela nous apprend sur Jésus ?','Quelle peur peux-tu confier à Jésus ?'],
    close:'Chuchotez le verset à retenir, de plus en plus doucement, comme une mer qui se calme, puis priez pour les enfants qui ont des peurs.'
  }
}
}};
})();
