// Hive Scribe: Scribelets, contenido en español (r30). Se superpone a kids/stories.js: todo campo que falte vuelve al inglés.
// Versículos para memorizar y citas: Reina-Valera 1909 (dominio público), copiados de data/rvr1909.
(function(){
'use strict';
const K = window.HSKids = window.HSKids || {};
(K.L10N = K.L10N || {}).es = {
bible:'RVR 1909',
ui:{
  contentNote:'',
  grown1:'Las páginas de las historias son <b>relatos</b> sencillos escritos para niños, siempre con la cita bíblica. Los versículos para memorizar y las citas de las Escrituras son de la <b>Reina-Valera 1909</b>. Lean también el pasaje en su Biblia con su niño.',
  kitFooter:'Hive Scribe: Scribelets. Gratis para imprimir y usar en la iglesia y en casa. El texto de la historia es un relato sencillo; las citas de las Escrituras son de la Reina-Valera 1909 (dominio público). scribe.codex-hive.com',
  ttsYes:'¡Sí! ¡Muy bien!', ttsTry:'¡Buen intento!'
},
stories:{
creation:{
  title:'Dios hace todas las cosas',
  verse:{text:'En el principio crió Dios los cielos y la tierra.'},
  bigIdea:{
    little:'Dios hizo todo. ¡Dios me hizo a mí!',
    middle:'Dios hizo todo de la nada, y creó a las personas para que lo conocieran.',
    big:'Dios es el Creador de todas las cosas. Todo le pertenece, y fuimos hechos a su imagen para amarle y adorarle.'
  },
  pages:[
    {little:'En el principio solo estaba Dios. ¡Luego Dios hizo todo!',
     middle:'Antes de que hubiera cielo, mar o una sola estrella, estaba Dios. Entonces Dios comenzó a hacer los cielos y la tierra.',
     big:'Antes de que existiera cualquier cosa, estaba Dios. La Biblia comienza así: «En el principio crió Dios los cielos y la tierra». La tierra estaba desordenada y vacía, y el Espíritu de Dios se movía sobre las aguas.'},
    {little:'Dios dijo: «¡Sea la luz!». Y fue la luz. Dios hizo el cielo, el mar, la tierra y las plantas.',
     middle:'¡Dios habló, y la luz brilló! En los días siguientes hizo el cielo, juntó los mares y llenó la tierra seca de hierba, flores y árboles frutales.',
     big:'Dios dijo: «Sea la luz», y fue la luz. En los días segundo y tercero hizo el cielo, juntó las aguas en mares, hizo aparecer la tierra seca y la cubrió de plantas y árboles, cada uno con su propia semilla.'},
    {little:'Dios hizo el sol, la luna y las estrellas. ¡Dios hizo peces para nadar y aves para volar!',
     middle:'El día cuarto Dios puso el sol, la luna y las estrellas en el cielo. El día quinto llenó los mares de peces y el cielo de aves.',
     big:'El día cuarto Dios puso el sol para señorear el día y la luna para señorear la noche, e hizo también las estrellas. El día quinto llenó las aguas de seres vivientes y el cielo de aves, y los bendijo.'},
    {little:'Dios hizo todos los animales. Luego Dios hizo a las personas, a Adán y Eva. ¡Dios hizo a las personas para amarle!',
     middle:'El día sexto Dios hizo toda clase de animales. Luego hizo al primer hombre y a la primera mujer, Adán y Eva, a su imagen, para que lo conocieran y cuidaran su mundo.',
     big:'El día sexto Dios hizo los animales, y luego creó al hombre a su imagen: «varón y hembra los crió». Las personas son especiales. No somos solo animales inteligentes; fuimos hechos para conocer a Dios, amarle y cuidar su mundo.'},
    {little:'Dios miró todo lo que había hecho. ¡Era muy bueno! El día séptimo Dios descansó.',
     middle:'Dios vio todo lo que había hecho, ¡y era muy bueno! El día séptimo Dios descansó y lo hizo un día especial y santo.',
     big:'Dios vio todo lo que había hecho, «y he aquí que era bueno en gran manera». El día séptimo Dios descansó, no porque estuviera cansado, sino porque su obra estaba terminada, y bendijo aquel día y lo santificó.'}
  ],
  quiz:[
    {q:'¿Quién hizo todo?', a:['Dios 🙌','Una gran explosión 💥','Nadie'], why:'Dios crió los cielos y la tierra (Génesis 1:1).'},
    {q:'¿Qué hizo Dios primero?', a:['La luz ☀️','Los elefantes 🐘','Las galletas 🍪'], why:'El primer día Dios dijo: «Sea la luz».'},
    {q:'¿Qué hizo Dios el día séptimo?', a:['Descansó 😴','Hizo los peces 🐟','Hizo un coche 🚗'], why:'Dios descansó el día séptimo y lo santificó.'},
    {q:'¿Qué tienen de especial las personas?', a:['Dios nos hizo a su imagen','Somos los animales más grandes','Nos hicimos a nosotros mismos'], why:'Génesis 1:27: Dios crió al hombre a su imagen.'},
    {q:'¿Qué dijo Dios de todo lo que había hecho?', a:['Que era bueno en gran manera','Que estaba casi terminado','Que fue un accidente'], why:'Génesis 1:31: «y he aquí que era bueno en gran manera».'}
  ],
  song:{title:'¿Quién lo hizo todo?', lines:[
    '¿Quién hizo el sol? (clap, clap)',
    '¡Dios hizo el sol!',
    '¿Quién hizo el mar? (clap, clap)',
    '¡Dios hizo el mar!',
    '¿Quién hizo los leones, las aves y a mí?',
    '¡Dios hizo todo, y me hizo a mí!',
    'En el principio crió Dios',
    '¡los cielos y la tierra!',
    '¡Génesis uno, uno!'
  ]},
  family:{
    talk:['¿Qué es lo que más te gusta de lo que Dios hizo? ¿Por qué?','Dios te hizo a su imagen. ¿Qué nos dice eso de lo especial que es cada persona?','¿Cómo puede nuestra familia darle gracias a Dios por su mundo esta semana?'],
    doIt:'Salgan afuera o miren por una ventana. Cada uno señala tres cosas que Dios hizo y dice: «¡Gracias, Dios, por ___!».',
    prayer:'Querido Dios, tú hiciste el cielo, el mar, los animales y a nosotros. Todo lo que haces es bueno. Gracias por hacerme y amarme. Ayúdame a cuidar tu mundo. En el nombre de Jesús, amén.'
  },
  lesson:{
    aim:'Los niños sabrán que Dios creó todo de la nada, que las personas están hechas a su imagen, y que debemos dar gracias y adorar a nuestro Creador.',
    opening:'Muestre un objeto sencillo que usted hizo (un vaso de papel, un dibujo). Pregunte: «¿Pudo esto hacerse solo?». Lo que está hecho necesita a alguien que lo haga. Hoy conocemos al que hizo todo.',
    read:'Génesis 1:1 a 2:3 (RVR 1909). Lea despacio en voz alta los versículos 1, 3, 27 y 31; cuente el resto con el relato.',
    activity:{title:'El plato de los siete días', materials:['Un plato de cartón por niño','Crayones o marcadores','Regla o lápiz'],
      steps:['Divida el plato en siete partes, como un pastel.','Dibuje un día en cada parte (1 la luz, 2 el cielo y el mar, 3 la tierra y las plantas, 4 el sol, la luna y las estrellas, 5 los peces y las aves, 6 los animales y las personas, 7 el descanso).','Escriba o repase «Dios lo hizo todo» en el centro.','Los pequeños: coloreen partes ya dibujadas y señálenlas mientras nombran los días.']},
    discuss:['¿Con qué hizo Dios el mundo? (¡Con nada! Él habló.)','¿Por qué las personas son diferentes de los animales?','Dios dijo que su creación era «buena en gran manera». ¿Cómo podemos cuidarla?'],
    close:'Digan juntos el versículo para memorizar con el canto de palmas, y luego den gracias a Dios por algo que cada niño dibujó.'
  }
},
noah:{
  title:'Noé y el gran barco',
  verse:{text:'Empero Noé halló gracia en los ojos de Jehová.'},
  bigIdea:{
    little:'Dios cuidó a Noé. ¡Dios cumple sus promesas!',
    middle:'Dios juzga el pecado, pero preparó un camino para ser salvos, y siempre cumple sus promesas.',
    big:'Dios es santo y juzga el pecado; sin embargo, le dio gracia a Noé y un camino de rescate. El arca nos señala a Jesús, el único lugar seguro ante el juicio de Dios.'
  },
  pages:[
    {little:'La gente dejó de amar a Dios y hacía cosas malas. Pero Noé amaba a Dios.',
     middle:'En todo el mundo, la gente se había apartado de Dios y hacía cosas malvadas. Pero Noé caminaba con Dios, y Dios fue bueno con él.',
     big:'El mundo se había llenado de violencia, y «todo designio de los pensamientos del corazón de ellos era de continuo solamente el mal». Dios se dolió. «Empero Noé halló gracia en los ojos de Jehová».'},
    {little:'Dios le dijo a Noé: «¡Construye un barco grande!». Noé obedeció a Dios. ¡Pum, pum, pum!',
     middle:'Dios le dijo a Noé que vendría un gran diluvio, y le dijo: «Hazte un arca». Noé obedeció y construyó un enorme barco de madera, tal como Dios le dijo.',
     big:'Dios le dijo a Noé que enviaría un diluvio y le dio los planos de un arca de madera de gofer, de unos 137 metros (450 pies) de largo. Noé creyó a Dios e «hizo conforme á todo lo que Dios le mandó», aunque todavía no había llegado ningún diluvio.'},
    {little:'Los animales llegaron de dos en dos. Noé y su familia entraron. ¡Dios cerró la puerta!',
     middle:'Los animales llegaron a Noé de dos en dos, y de algunas especies, de siete en siete. Noé, su esposa, sus tres hijos y las esposas de ellos entraron en el arca, y Jehová los encerró.',
     big:'Los animales llegaron al arca: parejas de cada especie, y de siete en siete de los animales y aves limpios. Noé y siete miembros de su familia entraron, «y Jehová le cerró la puerta». La puerta que Dios cierra mantiene seguro a su pueblo.'},
    {little:'¡Llovió, llovió y llovió! El agua se puso muy honda. Pero el barco flotaba, y todos los de adentro estaban a salvo.',
     middle:'Llovió cuarenta días y cuarenta noches. El agua cubrió hasta las montañas. Pero el arca flotaba encima, y todos los de adentro estaban a salvo.',
     big:'Se rompieron las fuentes del grande abismo y llovió cuarenta días y cuarenta noches. Las aguas cubrieron los montes más altos. Todo lo que estaba afuera pereció, pero el arca flotó sobre el diluvio, y Dios guardó a salvo a todos los que estaban adentro.'},
    {little:'La lluvia paró. Una paloma encontró tierra seca. Dios puso un arco iris en el cielo. ¡Una promesa!',
     middle:'Por fin el agua bajó. Una paloma trajo una hoja de olivo. Noé le dio gracias a Dios, y Dios puso un arco iris en las nubes como promesa de no volver a inundar toda la tierra.',
     big:'Dios se acordó de Noé. Las aguas bajaron, el arca reposó sobre los montes de Ararat, y una paloma volvió con una hoja de olivo. Noé edificó un altar y adoró. Dios puso su arco en las nubes como señal de su pacto: nunca más un diluvio para destruir la tierra.'}
  ],
  quiz:[
    {q:'¿Qué le dijo Dios a Noé que construyera?', a:['Un barco grande 🚢','Una torre alta 🗼','Un castillo de arena 🏖️'], why:'Dios dijo: «Hazte un arca» (Génesis 6:14).'},
    {q:'¿Cómo llegaron los animales?', a:['De dos en dos 🐘🐘','Cada uno solo','En autobús 🚌'], why:'Llegaron a Noé en parejas (Génesis 7:9).'},
    {q:'¿Qué puso Dios en el cielo como promesa?', a:['Un arco iris 🌈','Un cohete 🚀','Una cometa 🪁'], why:'El arco iris es la señal de la promesa de Dios (Génesis 9:13).'},
    {q:'¿Quién cerró la puerta del arca?', a:['Jehová','Noé','Un elefante'], why:'«Y Jehová le cerró la puerta» (Génesis 7:16).'},
    {q:'¿Por qué se salvó Noé?', a:['Dios le dio gracia, y Noé creyó y obedeció','Era el mejor nadador','Era más rico que todos'], why:'Noé halló gracia en los ojos de Jehová (6:8); por la fe construyó el arca (Hebreos 11:7).'}
  ],
  song:{title:'Gracia para Noé', lines:[
    'Pum, pum, construye el barco,',
    '¡Noé confió en Dios!',
    'De dos en dos, entran ya,',
    '¡Dios cerró la puerta!',
    'Cae la lluvia, el barco flota,',
    '¡Arco iris, Dios cumple su palabra!',
    'Empero Noé halló gracia',
    '¡en los ojos de Jehová!',
    '¡Génesis seis y ocho!'
  ]},
  family:{
    talk:['Noé obedeció a Dios antes de ver la lluvia. ¿Cuándo es difícil obedecer?','¿Por qué crees que Dios mismo cerró la puerta del arca?','La próxima vez que veamos un arco iris, ¿qué podemos recordar de Dios?'],
    doIt:'Hagan un «arca» con una manta sobre dos sillas. Todos entran gateando «de dos en dos» mientras un adulto cuenta cómo Dios cuidó a Noé.',
    prayer:'Querido Dios, tú eres santo y bueno. Gracias por cuidar a Noé y por cumplir todas tus promesas. Gracias por Jesús, que nos guarda del pecado. Ayúdanos a confiar en ti y obedecerte. En el nombre de Jesús, amén.'
  },
  lesson:{
    aim:'Los niños aprenderán que Dios juzga el pecado, da gracia, guarda a su pueblo y siempre cumple sus promesas; el arca nos señala a Jesús.',
    opening:'Muestre un paraguas o un impermeable. Pregunte: «¿Qué te protege en una tormenta?». Dios le dio a Noé algo mucho más grande para protegerlo.',
    read:'Génesis 6:5-22; 7:1-16; 8:1-12; 9:8-17 (RVR 1909). Lea en voz alta 6:8, 7:16 y 9:13.',
    activity:{title:'El arco iris de la promesa', materials:['Medio plato de cartón por niño','Tiras de papel de colores o crayones','Bolitas de algodón','Pegamento'],
      steps:['Coloreen o peguen franjas de arco iris en el medio plato.','Peguen nubes de algodón en cada extremo.','Escriban al reverso «Dios cumple sus promesas, Génesis 9:13».','Los pequeños: peguen el algodón y nombren juntos los colores.']},
    discuss:['¿Por qué estaba Dios triste por el mundo?','¿Cómo mostró Noé que creía a Dios?','Jesús es como el arca. ¿Cómo?','¿Qué promesa nos recuerda el arco iris?'],
    close:'Marchen por el salón «de dos en dos» diciendo el versículo para memorizar, y luego oren dando gracias a Dios por sus promesas.'
  }
},
david:{
  title:'David y el gigante',
  verse:{text:'En el día que temo, yo en ti confío.'},
  bigIdea:{
    little:'¡Cuando tengo miedo, puedo confiar en Dios!',
    middle:'Nuestro Dios es más grande que cualquier gigante. Cuando tenemos miedo, podemos confiar en él.',
    big:'De Jehová es la guerra. David ganó confiando en Dios, no en su propia fuerza, y nos señala a Jesús, que venció a nuestros peores enemigos: el pecado y la muerte.'
  },
  pages:[
    {little:'Un gigante llamado Goliat le gritaba al pueblo de Dios. Todos tenían miedo.',
     middle:'El ejército de los filisteos tenía un gigante llamado Goliat, ¡de casi tres metros de alto! Todos los días gritaba y se burlaba de Israel y de su Dios. Los soldados del rey Saúl tenían mucho miedo.',
     big:'Los ejércitos de Israel y de los filisteos estaban frente a frente, a cada lado del valle de Ela. Goliat de Gat, de casi tres metros (más de nueve pies) y con armadura de bronce, se burló de Israel durante cuarenta días. El rey Saúl y su ejército «conturbáronse, y tuvieron gran miedo».'},
    {little:'David era un pastorcito. Cuidaba ovejas. Les llevó comida a sus hermanos mayores.',
     middle:'David era el hijo menor de Isaí, un pastor que cuidaba las ovejas de su padre. Un día su padre lo envió a llevarles comida a sus hermanos en el ejército.',
     big:'David, el hijo menor de Isaí de Belén, apacentaba las ovejas de su padre. Dios ya lo había escogido para ser el próximo rey. Su padre lo envió al campo de batalla con comida para sus hermanos, y allí David oyó el desafío de Goliat.'},
    {little:'David dijo: «Dios me ayudó a pelear contra un león y un oso. ¡Dios me ayudará ahora!».',
     middle:'David preguntó: «¿Quién es este hombre que provoca a los escuadrones del Dios viviente?». Le dijo al rey Saúl que Dios lo había librado de un león y de un oso, y que también lo libraría de este gigante.',
     big:'David no tenía miedo por sí mismo. Le molestaba que Goliat provocara «á los escuadrones del Dios viviente». Le dijo a Saúl: «Jehová que me ha librado de las garras del león y de las garras del oso, él también me librará de la mano de este Filisteo».'},
    {little:'David recogió cinco piedras lisas y su honda. Confiaba en Dios.',
     middle:'David no quiso usar la pesada armadura del rey Saúl. Tomó su cayado de pastor, su honda y cinco piedras lisas del arroyo.',
     big:'David se probó la armadura de Saúl, pero la dejó a un lado. Escogió cinco piedras lisas del arroyo y salió con su honda. Le dijo a Goliat: «Yo vengo á ti en el nombre de Jehová de los ejércitos», y afirmó que toda la tierra sabría que hay Dios en Israel.'},
    {little:'¡Zum! La piedra le pegó al gigante, y se cayó. ¡Dios ganó!',
     middle:'David corrió hacia el gigante, giró su honda, y la piedra le dio a Goliat en la frente. ¡El gigante cayó! Dios le dio la victoria a Israel.',
     big:'David corrió hacia la línea de batalla, lanzó una sola piedra, y se le clavó a Goliat en la frente. El gigante cayó sobre su rostro. Israel ganó aquel día, y todos supieron que «de Jehová es la guerra».'}
  ],
  quiz:[
    {q:'¿Cuál era el trabajo de David?', a:['Pastor 🐑','Panadero 🍞','Piloto ✈️'], why:'David apacentaba las ovejas de su padre (1 Samuel 17:15).'},
    {q:'¿Cuántas piedras recogió David?', a:['Cinco ✋','Una','Veinte'], why:'Escogió cinco piedras lisas (1 Samuel 17:40).'},
    {q:'¿Quién ayudó a David a ganar?', a:['Dios 🙌','La armadura del rey Saúl','Un gran ejército'], why:'David vino en el nombre de Jehová (1 Samuel 17:45).'},
    {q:'¿Contra qué animales ya le había ayudado Dios a pelear a David?', a:['Un león y un oso','Un lobo y un zorro','Una serpiente y una araña'], why:'1 Samuel 17:37.'},
    {q:'¿Por qué estaba David molesto con Goliat?', a:['Goliat provocaba al Dios viviente','Goliat le robó las ovejas','Goliat era más alto que él'], why:'1 Samuel 17:26: «¿quién es este Filisteo incircunciso, para que provoque á los escuadrones del Dios viviente?».'}
  ],
  song:{title:'Más grande que un gigante', lines:[
    '¡Gran, gran gigante, pum, pum, pum!',
    '¡Pastorcito, confía, confía!',
    'Cinco piedras lisas y la honda a girar,',
    '¡Nuestro Dios es más grande que todo lo demás!',
    'En el día que temo,',
    '¡yo en ti confío!',
    '¡Salmo cincuenta y seis y tres!'
  ]},
  family:{
    talk:['¿Cuáles son algunos «gigantes» (cosas que dan miedo) que enfrentan los niños?','David recordó cómo Dios le había ayudado antes. ¿Cómo ha ayudado Dios a nuestra familia?','¿Por qué ganó David: porque era fuerte, o porque Dios es fuerte?'],
    doIt:'Escriban algunas preocupaciones en «piedras» de papel. Oren juntos por cada una, y luego pónganlas en un frasco con la etiqueta «Dios es más grande».',
    prayer:'Querido Dios, tú eres más grande que todos los gigantes. Cuando tenga miedo, ayúdame a confiar en ti como David. Gracias por Jesús, que venció el pecado y la muerte por nosotros. En el nombre de Jesús, amén.'
  },
  lesson:{
    aim:'Los niños aprenderán que Dios es más grande que todo enemigo y todo miedo, que la victoria viene de confiar en él, y que David nos señala a Jesús, nuestro campeón más grande.',
    opening:'Mida nueve pies (unos 2,75 m) en la pared o el piso con cinta. Pida a un niño que se pare al lado. ¡Goliat era así de alto! ¿Cómo te sentirías frente a él?',
    read:'1 Samuel 17 (RVR 1909). Lea en voz alta los versículos 37, 45 y 47; cuente el resto con el relato.',
    activity:{title:'Cinco piedras lisas', materials:['Cinco piedras lisas o piedras de papel por niño','Marcadores de pintura o marcadores','Bolsita'],
      steps:['En cada piedra escriban una palabra: DIOS, ES, MÁS, GRANDE, QUE EL MIEDO (o dibujen un corazón, una cruz, una corona, una estrella, una sonrisa).','Pónganlas en una bolsita «como la bolsa de pastor de David».','Practiquen Salmos 56:3 mientras sacan las piedras una por una.','Los pequeños: cuenten juntos las cinco piedras.']},
    discuss:['¿Por qué tenían miedo todos los demás?','¿Qué recordó David acerca de Dios?','¿En qué se parece Jesús a David, pero más grande?','¿Qué puedes hacer cuando sientes miedo?'],
    close:'Párense derechos y digan juntos Salmos 56:3, y luego oren para que cada niño confíe a Dios un miedo esta semana.'
  }
},
jonah:{
  title:'Jonás y el gran pez',
  verse:{text:'La salvación pertenece á Jehová.'},
  bigIdea:{
    little:'Dios ama a la gente de todas partes. ¡Quiero obedecer a Dios!',
    middle:'No podemos huir de Dios. Él tiene misericordia de todos los que se vuelven a él.',
    big:'La salvación pertenece a Jehová. Dios fue tras Jonás, que desobedecía, y tuvo misericordia de la malvada Nínive; Jesús dijo que los tres días de Jonás en el pez señalaban su propia muerte y resurrección.'
  },
  pages:[
    {little:'Dios le dijo a Jonás: «Ve y diles a los de Nínive que dejen de hacer cosas malas». Pero Jonás dijo: «¡No!».',
     middle:'Dios le dijo a Jonás que fuera a la gran ciudad de Nínive para advertir a la gente de su pecado. Pero Jonás no quería ir. ¡Se fue en dirección contraria!',
     big:'La palabra de Jehová vino a Jonás: ve a Nínive, aquella gran ciudad, y pregona contra ella, porque su maldad había subido delante de Dios. Nínive era enemiga de Israel. «Jonás se levantó para huir de la presencia de Jehová á Tarsis».'},
    {little:'Jonás se subió a un barco. ¡Dios mandó una gran tormenta! ¡Chas! ¡Pum!',
     middle:'Jonás se subió a un barco que iba muy lejos. Pero Dios mandó un gran viento y una fuerte tormenta. Los marineros estaban aterrados, ¡y Jonás dormía profundamente abajo!',
     big:'Jonás pagó su pasaje y subió a un barco que iba a Tarsis. Jehová hizo levantar un gran viento, y el barco estaba a punto de romperse. Los marineros clamaban cada uno a su dios mientras Jonás dormía. Cuando la suerte cayó sobre Jonás, confesó: «Hebreo soy, y temo á Jehová, Dios de los cielos, que hizo la mar y la tierra».'},
    {little:'Los marineros pusieron a Jonás en el mar. ¡Dios mandó un pez enorme para tragarse a Jonás!',
     middle:'Jonás les dijo a los marineros que lo echaran al mar, y la tormenta paró. Entonces Dios mandó un gran pez para tragarse a Jonás. Estuvo dentro del pez tres días y tres noches.',
     big:'Jonás les dijo que lo echaran al mar, y el mar se calmó. Jehová había preparado un gran pez que tragase a Jonás. Durante tres días y tres noches en el pez, Jonás oró, y terminó diciendo: «La salvación pertenece á Jehová».'},
    {little:'Jonás oró: «Perdóname, Dios». ¡El pez escupió a Jonás en la playa!',
     middle:'Dentro del pez, Jonás oró y le dio gracias a Dios. Luego Dios le habló al pez, ¡y el pez escupió a Jonás en tierra seca!',
     big:'«Y mandó Jehová al pez, y vomitó á Jonás en tierra». La palabra de Jehová vino a Jonás por segunda vez, y esta vez Jonás fue a Nínive.'},
    {little:'Jonás les habló de Dios a los de Nínive. La gente le pidió perdón a Dios, ¡y Dios los perdonó!',
     middle:'Jonás advirtió a la ciudad. La gente, y hasta el rey, creyó a Dios, se apartó de su pecado y oró. Dios tuvo misericordia de ellos y no destruyó la ciudad.',
     big:'Jonás pregonó: «De aquí á cuarenta días Nínive será destruída». Desde el rey hasta el más pequeño, la gente creyó a Dios, ayunó y se apartó del mal. Dios tuvo misericordia. Jonás se enojó, pero Dios le enseñó que él cuida de cada persona, aun de sus enemigos.'}
  ],
  quiz:[
    {q:'¿Adónde le dijo Dios a Jonás que fuera?', a:['A Nínive 🏙️','Al zoológico 🦓','A la luna 🌙'], why:'Dios envió a Jonás a Nínive (Jonás 1:2).'},
    {q:'¿Qué mandó Dios para tragarse a Jonás?', a:['Un gran pez 🐟','Un pájaro 🐦','Un perro 🐕'], why:'Jehová preparó un gran pez (Jonás 1:17).'},
    {q:'¿Qué hizo la gente de Nínive?', a:['Le pidió perdón a Dios 🙏','Hizo una fiesta 🎉','Salió corriendo 🏃'], why:'Creyeron a Dios y se apartaron del mal (Jonás 3:5-10).'},
    {q:'¿Cuánto tiempo estuvo Jonás dentro del pez?', a:['Tres días y tres noches','Una hora','Un año entero'], why:'Jonás 1:17.'},
    {q:'Jesús dijo que el tiempo de Jonás en el pez era una señal. ¿De qué?', a:['De su muerte y resurrección','De un barco nuevo','Del fin de la pesca'], why:'San Mateo 12:40: así estará el Hijo del hombre en el corazón de la tierra tres días y tres noches.'}
  ],
  song:{title:'No puedes huir de Dios', lines:[
    'Jonás corrió, corrió, corrió,',
    '¡al barco ese día se subió!',
    'El viento sopló y las olas chas,',
    '¡el gran pez se lo tragó, glup, y zas!',
    'Jonás oró: «¡Iré, iré!».',
    '¡Dios ama a todos, chicos y grandes!',
    '¡La salvación pertenece á Jehová!',
    '¡Jonás dos y nueve!'
  ]},
  family:{
    talk:['¿Por qué crees que Jonás no quería ir a Nínive?','¿Alguna vez quisiste «huir» de lo que Dios o tus padres te pidieron?','Dios fue bueno con gente que a Jonás no le caía bien. ¿Con quién podemos ser buenos esta semana?'],
    doIt:'Jueguen a «Jonás dice» (como «Simón dice»). Hablen de que obedecer enseguida es una forma de amar a Dios.',
    prayer:'Querido Dios, gracias porque nunca podré huir de tu amor. Ayúdame a obedecerte enseguida. Gracias por tener misericordia de todos los que se vuelven a ti, y por Jesús, que resucitó. En el nombre de Jesús, amén.'
  },
  lesson:{
    aim:'Los niños aprenderán que no podemos huir de Dios, que Dios oye la oración y da segundas oportunidades, y que la salvación pertenece a Jehová para todos los que se arrepienten y creen.',
    opening:'Jueguen un momento a «corre y congélate». Pregunte: «¿Puede alguien correr a un lugar donde Dios no lo vea?» (Salmos 139:7-10).',
    read:'Jonás 1 a 4 (RVR 1909). Lea en voz alta 1:3, 1:17, 2:9 y 3:10; cuente el resto con el relato.',
    activity:{title:'El gran pez de bolsa de papel', materials:['Una bolsa de papel marrón o blanca por niño','Marcadores, ojos móviles','Figurita de «Jonás» de papel','Cinta adhesiva'],
      steps:['Conviertan la bolsa en un pez: dibujen ojos, aletas y escamas; peguen una cola de papel.','Pongan al Jonás de papel dentro del pez.','Vuelvan a contar: Jonás huye, la tormenta, el pez se lo traga, Jonás ora, el pez lo escupe (¡saquen a Jonás!).','Escriban «La salvación pertenece á Jehová, Jonás 2:9» en el pez.']},
    discuss:['¿Qué pasó cuando Jonás huyó?','¿Qué hizo Jonás dentro del pez?','¿Cómo mostró Dios misericordia a Nínive?','¿Cómo nos señala Jonás a Jesús? (San Mateo 12:40)'],
    close:'Digan el versículo para memorizar con el canto, y luego oren para que la gente de nuestra ciudad y de todo el mundo conozca a Dios.'
  }
},
birth:{
  title:'Jesús nace',
  verse:{text:'Que os ha nacido hoy, en la ciudad de David, un Salvador, que es Cristo el Señor.'},
  bigIdea:{
    little:'¡Dios envió al niño Jesús para ser nuestro Salvador!',
    middle:'Dios cumplió su promesa y envió a su propio Hijo, Jesús, para ser el Salvador del mundo.',
    big:'El «Dios fuerte» vino como un verdadero bebé humano (Isaías 9:6). Jesús vino, como Dios lo había prometido mucho antes, para salvar a su pueblo de sus pecados.'
  },
  pages:[
    {little:'Un ángel visitó a María. Le dijo: «Vas a tener un bebé. ¡Se llamará Jesús!».',
     middle:'Dios envió al ángel Gabriel a una joven llamada María. Le dijo que tendría un bebé por el poder del Espíritu Santo de Dios, y que le pondría por nombre Jesús.',
     big:'Dios envió al ángel Gabriel a Nazaret, a María, una virgen desposada con José. Gabriel le dijo que daría a luz un hijo por el poder del Espíritu Santo, y que sería llamado «Hijo del Altísimo». María respondió: «He aquí la sierva del Señor».'},
    {little:'María y José hicieron un viaje largo a Belén. El pueblo estaba lleno. ¡No había lugar!',
     middle:'El gobernante ordenó que todos fueran al pueblo de su familia para ser empadronados. José y María viajaron a Belén, la ciudad del rey David. Había tanta gente que no había lugar en el mesón.',
     big:'César Augusto ordenó un censo, así que José fue con María a Belén, la ciudad de David, porque era de la familia de David. Dios había prometido que el Mesías vendría de Belén (Miqueas 5:2). Cuando llegaron, no había lugar para ellos en el mesón.'},
    {little:'¡Nació el niño Jesús! María lo envolvió y lo acostó en un pesebre, donde comen los animales.',
     middle:'Allí María dio a luz a su hijo primogénito. Lo envolvió en pañales y lo acostó en un pesebre, un comedero para animales.',
     big:'María «parió á su hijo primogénito, y le envolvió en pañales, y acostóle en un pesebre». El Rey de reyes nació en el lugar más humilde, como un bebé de verdad, plenamente Dios y plenamente hombre.'},
    {little:'Unos ángeles les dijeron a los pastores: «¡Buenas noticias! ¡Nació el Salvador!». Los pastores corrieron a ver a Jesús.',
     middle:'En el campo, un ángel les dio a unos pastores la buena noticia: «Os ha nacido hoy… un Salvador, que es Cristo el Señor». ¡Muchos ángeles alabaron a Dios! Los pastores fueron deprisa a buscar a Jesús.',
     big:'Un ángel se apareció a unos pastores que velaban de noche: «No temáis; porque he aquí os doy nuevas de gran gozo, que será para todo el pueblo». Luego una multitud de ángeles alabó a Dios: «Gloria en las alturas á Dios, y en la tierra paz, buena voluntad para con los hombres». Los pastores hallaron al niño, tal como se les había dicho, y lo contaron a todos.'},
    {little:'Más tarde, unos sabios siguieron una estrella. Le llevaron regalos a Jesús y lo adoraron.',
     middle:'Tiempo después, unos sabios del oriente siguieron una estrella hasta la casa donde estaba Jesús. Se postraron, lo adoraron y le dieron oro, incienso y mirra.',
     big:'Más tarde, unos sabios del oriente siguieron su estrella hasta Belén. Al entrar en la casa, se postraron y adoraron al niño, y abrieron sus tesoros: oro, incienso y mirra, regalos dignos de un Rey, de Dios, y de Aquel que moriría por nosotros.'}
  ],
  quiz:[
    {q:'¿Dónde acostó María al niño Jesús?', a:['En un pesebre 🌾','En una sillita de coche 🚗','En un barco ⛵'], why:'Lo acostó en un pesebre (San Lucas 2:7).'},
    {q:'¿Quién les dio la buena noticia a los pastores?', a:['Ángeles ✨','Un zorro 🦊','El rey 👑'], why:'Un ángel del Señor vino a ellos (San Lucas 2:9-10).'},
    {q:'¿Por qué vino Jesús?', a:['Para ser nuestro Salvador ✝️','Para ser pescador','Para ser famoso'], why:'San Lucas 2:11: un Salvador, que es Cristo el Señor.'},
    {q:'¿En qué pueblo nació Jesús?', a:['Belén','Nínive','Roma'], why:'San Lucas 2:4-7; prometido en Miqueas 5:2.'},
    {q:'¿Qué cantaron los ángeles?', a:['Gloria en las alturas á Dios','Feliz cumpleaños','Rema, rema tu barquito'], why:'San Lucas 2:14.'}
  ],
  song:{title:'Buenas noticias esta noche', lines:[
    '¡Pastores, pastores, miren allá!',
    '¡Los ángeles cantan en el cielo ya!',
    'En un pesebre, chiquito y tierno,',
    '¡Jesús llegó, nuestro Rey Salvador!',
    'Que os ha nacido hoy,',
    'en la ciudad de David,',
    '¡un Salvador, que es Cristo el Señor!',
    '¡San Lucas dos y once!'
  ]},
  family:{
    talk:['¿Por qué crees que Dios escogió un pesebre y unos pastores, y no un palacio?','El ángel dijo que la noticia era «para todo el pueblo». ¿Con quién la podemos compartir?','¿Qué regalo le podemos dar a Jesús esta semana?'],
    doIt:'Representen la historia con lo que tengan en casa: una manta para María, una toalla para un pastor, un cesto de ropa como pesebre.',
    prayer:'Querido Dios, gracias por enviar a Jesús para ser nuestro Salvador. Gracias porque vino para todos, incluso para mí. Ayúdame a adorarle como los pastores y los sabios. En el nombre de Jesús, amén.'
  },
  lesson:{
    aim:'Los niños aprenderán que Dios cumplió su promesa al enviar a su Hijo, nacido de la virgen María en Belén, para ser el Salvador del mundo.',
    opening:'Envuelva una caja vacía como regalo. Pregunte: «¿Cuál es el mejor regalo que has recibido?». Dios dio el regalo más grande de todos.',
    read:'San Lucas 1:26-38; 2:1-20; San Mateo 2:1-11 (RVR 1909). Lea en voz alta San Lucas 2:7, 2:10-11 y 2:14.',
    activity:{title:'La estrella de las buenas noticias', materials:['Una estrella de papel amarillo por niño','Crayones, brillantina o calcomanías','Hilo o cinta adhesiva'],
      steps:['Decoren la estrella.','Escriban o repasen «Un Salvador, San Lucas 2:11» en el centro.','Cuélguenla en casa para recordar contar a otros la buena noticia.','Los pequeños: peguen una calcomanía y digan «¡Jesús nació!».']},
    discuss:['¿A quién envió Dios a María?','¿Por qué nació Jesús en Belén?','¿Qué hicieron los pastores después de ver a Jesús?','¿Qué quiere decir «Salvador»?'],
    close:'Canten juntos el canto y oren dando gracias a Dios por Jesús.'
  }
},
storm:{
  title:'Jesús calma la tormenta',
  verse:{text:'Y levantándose, increpó al viento, y dijo á la mar: Calla, enmudece. Y cesó el viento, y fué hecha grande bonanza.', short:'Calla, enmudece.'},
  bigIdea:{
    little:'Jesús es más fuerte que una tormenta. ¡Jesús me cuida!',
    middle:'Jesús es Dios. Hasta el viento y las olas le obedecen, así que podemos confiar en él cuando tenemos miedo.',
    big:'Solo Dios manda sobre el mar. Cuando Jesús habló y la tormenta obedeció, mostró que es el Hijo de Dios, digno de nuestra confianza y adoración en cada tormenta de la vida.'
  },
  pages:[
    {little:'Jesús y sus amigos se subieron a un barco. Jesús estaba cansado, así que se durmió.',
     middle:'Una tarde Jesús les dijo a sus discípulos: «Pasemos de la otra parte». Cruzaron el mar de Galilea, y Jesús se durmió sobre un cabezal en la parte de atrás del barco.',
     big:'Al final de un largo día de enseñanza, Jesús dijo: «Pasemos de la otra parte». Los discípulos, varios de ellos pescadores con experiencia, lo llevaron en el barco. Jesús, verdaderamente hombre y cansado, se durmió en la popa sobre un cabezal.'},
    {little:'¡Vino una gran tormenta! El viento soplaba y las olas entraban al barco. Los amigos tenían miedo.',
     middle:'De repente vino una gran tempestad de viento. Olas enormes golpeaban el barco, y empezaba a llenarse de agua. ¡Los discípulos estaban aterrados!',
     big:'«Y se levantó una grande tempestad de viento, y echaba las olas en el barco, de tal manera que ya se henchía». Hasta los pescadores pensaron que se iban a ahogar.'},
    {little:'Despertaron a Jesús. «¡Jesús, ayúdanos!».',
     middle:'Despertaron a Jesús y clamaron: «¿Maestro, no tienes cuidado que perecemos?». Eso quiere decir: «¿No te importa que nos vamos a morir?».',
     big:'Lo despertaron: «¿Maestro, no tienes cuidado que perecemos?». Sabían que Jesús podía hacer algo, pero se preguntaban si le importaban.'},
    {little:'Jesús se levantó y dijo: «Calla, enmudece». El viento paró. ¡El agua estaba tranquila!',
     middle:'Jesús se levantó y le habló al viento y al mar: «Calla, enmudece». Enseguida el viento paró, y todo quedó en perfecta calma.',
     big:'«Y levantándose, increpó al viento, y dijo á la mar: Calla, enmudece. Y cesó el viento, y fué hecha grande bonanza». La tormenta no se fue apagando poco a poco: a su palabra todo quedó quieto, al instante y por completo.'},
    {little:'Los amigos dijeron: «¡Guau! ¡Hasta el viento y las olas le obedecen a Jesús!».',
     middle:'Jesús preguntó: «¿Por qué estáis así amedrentados? ¿Cómo no tenéis fe?». Los discípulos, asombrados, dijeron: «¿Quién es éste, que aun el viento y la mar le obedecen?».',
     big:'Jesús preguntó: «¿Por qué estáis así amedrentados? ¿Cómo no tenéis fe?». Entonces «temieron con gran temor» y se preguntaban: «¿Quién es éste, que aun el viento y la mar le obedecen?». La respuesta: él es «Dios» que «ha sido manifestado en carne» (1 Timoteo 3:16), el que hizo el mar.'}
  ],
  quiz:[
    {q:'¿Qué hacía Jesús cuando llegó la tormenta?', a:['Dormía 😴','Nadaba 🏊','Comía 🍎'], why:'Dormía sobre un cabezal (Marcos 4:38).'},
    {q:'¿Qué le dijo Jesús al mar?', a:['«Calla, enmudece» 🤫','«¡Más rápido!»','«¡Salpica más!»'], why:'Marcos 4:39.'},
    {q:'¿Quién es más fuerte que cualquier tormenta?', a:['Jesús 🙌','El barco','El viento 🌬️'], why:'Hasta el viento y la mar le obedecen (Marcos 4:41).'},
    {q:'¿Qué le preguntaron los discípulos a Jesús al despertarlo?', a:['«¿No tienes cuidado que perecemos?»','«¿Qué hay de cenar?»','«¿Podemos ir a pescar?»'], why:'Marcos 4:38.'},
    {q:'¿Qué mostró el mar en calma acerca de quién es Jesús?', a:['Que él es Dios, el Señor de la creación','Que era un buen marinero','Que la tormenta ya se iba a acabar'], why:'Solo Dios domina la braveza del mar (Salmos 89:9; Marcos 4:41).'}
  ],
  song:{title:'Calla, enmudece', lines:[
    '¡Sopla el viento, uuh, uuh, uuh!',
    '¡Chocan las olas, chas, chas, chas!',
    'Jesús se levantó, alzó su mano,',
    '¡viento y olas obedecen su mandato!',
    '¡Calla, enmudece!',
    '¡Calla, enmudece!',
    '¡Y fué hecha grande bonanza!',
    '¡Marcos cuatro, treinta y nueve!'
  ]},
  family:{
    talk:['¿Qué clases de «tormentas» (cosas que dan miedo o son difíciles) pasan en la vida real?','Jesús estaba ahí mismo en el barco. ¿Cómo nos ayuda saber que Jesús está con nosotros?','¿Qué le podemos decir a Jesús cuando tenemos miedo?'],
    doIt:'Llenen un tazón o la bañera con agua. Hagan «olas de tormenta» con las manos, luego digan «¡Calla, enmudece!» y dejen que el agua se calme. Hablen de que a Jesús le bastó con hablar.',
    prayer:'Querido Jesús, tú eres más fuerte que cualquier tormenta. Cuando tenga miedo, ayúdame a recordar que tú me cuidas y estás conmigo. Confío en ti. Amén.'
  },
  lesson:{
    aim:'Los niños aprenderán que Jesús es Dios, Señor de la creación, y que él nos cuida, así que podemos confiar en él en nuestros miedos.',
    opening:'Ponga sonidos de tormenta (o que los niños hagan lluvia frotándose las manos, chasqueando los dedos y dándose palmaditas en las rodillas). Luego levante la mano: ¡silencio! Pregunte qué tan rápido se detiene una tormenta de verdad.',
    read:'Marcos 4:35-41 (RVR 1909). Lea en voz alta los versículos 38, 39 y 41.',
    activity:{title:'El barquito de papel de la tormenta calmada', materials:['Papel para doblar barquitos (o ya doblados)','Papel crepé azul o una tina con agua','Marcadores'],
      steps:['Doblen (o repartan) un barquito de papel; escriban «Calla, enmudece» en el costado.','Hagan olas con el papel crepé azul (o el agua de la tina) mientras cuentan la tormenta.','Al decir «Calla, enmudece», todos se congelan y las olas se detienen.','Los pequeños: sacudan las olas de crepé y griten «¡Jesús, ayúdanos!», y luego se congelan.']},
    discuss:['¿Por qué tenían miedo los discípulos?','¿Qué hizo Jesús?','¿Quién puede detener una tormenta con palabras? ¿Qué nos dice eso de Jesús?','¿Qué miedo le puedes dar a Jesús?'],
    close:'Susurren el versículo para memorizar, cada vez más bajito como un mar que se calma, y luego oren por los niños que tienen miedos.'
  }
}
}};
})();
