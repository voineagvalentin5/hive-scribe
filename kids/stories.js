// Hive Scribe Kids Mode: starter content (v1, 2026-11-21).
// Add a story by appending one object to HSKids.stories; nothing else needs to change.
//
// Rules for content (please keep):
//  - Scripture quotes are KJV only (public domain), copied exactly from the app's own KJV text
//    (square-bracket italics removed). The test in /workspace/tgdiag/kids_test.py checks this.
//  - Story pages are our own simple RETELLINGS, always shown with the KJV reference so a grown-up
//    can read the real passage. 66-book canon only.
//  - Age bands: little = 2-5, middle = 6-8, big = 9-12. Every page has all three.
//  - Quiz "lv": 1 = every band, 2 = ages 6+, 3 = ages 9+. Keep at least three lv 1 questions.
//  - Song lyrics are original (Codex Hive Labs); each line is "b" beats long.
//  - Art: space-separated tokens drawn by kids.js (sky-day, sea, ark, rainbow ... see ART in kids.js),
//    or "EMOJI@x,y,size" sprites on a 320x200 scene, or "glow@x,y,r" for God's presence / Jesus
//    (we do not draw faces for God or Jesus). Real illustrations can replace a page later with
//    an "img" field (e.g. img:"kids/art/creation-1.webp"); kids.js already prefers img when present.
(function(){
'use strict';
const K = window.HSKids = window.HSKids || {};

K.bands = [
  {id:'little', label:'Ages 2–5', name:'Little Lambs', emoji:'🐑'},
  {id:'middle', label:'Ages 6–8', name:'Explorers', emoji:'🧭'},
  {id:'big',    label:'Ages 9–12', name:'Scribes', emoji:'📜'}
];

K.stories = [
// ---------------------------------------------------------------- 1. Creation
{
  id:'creation', title:'God Makes Everything', ref:'Genesis 1:1–2:3', open:'gen.1', emoji:'🌍', color:'#3f9b5a',
  cover:'sky-day sun clouds sea land trees flowers 🐟@60,178,22 🦁@120,150,30 🐘@250,146,36 🕊️@200,60,22', // optional: art for the story card
  verse:{ref:'Genesis 1:1', text:'In the beginning God created the heaven and the earth.'},
  bigIdea:{
    little:'God made everything. God made me!',
    middle:'God made everything out of nothing, and He made people to know Him.',
    big:'God is the Creator of all things. Everything belongs to Him, and we were made in His image to love and worship Him.'
  },
  pages:[
    {art:'sky-dark glow@160,80,46 sea-dark', t:{
      little:'In the beginning, there was only God. Then God made everything!',
      middle:'Before there was a sky, a sea, or a single star, there was God. Then God began to make the heaven and the earth.',
      big:'Before there was anything at all, there was God. The Bible begins, “In the beginning God created the heaven and the earth.” The earth was dark and empty, and the Spirit of God moved upon the waters.'}},
    {art:'sky-day light sea land trees flowers', t:{
      little:'God said, “Let there be light!” And there was light. God made the sky, the sea, the land, and the plants.',
      middle:'God spoke, and light shone! On the next days He made the sky, gathered the seas, and filled the dry land with grass, flowers, and fruit trees.',
      big:'God said, “Let there be light,” and there was light. On days two and three He made the sky, gathered the waters into seas, raised up the dry land, and covered it with plants and trees, each with its own seeds.'}},
    {art:'sky-dusk sun moon stars sea 🐟@60,172,26 🐠@110,182,22 🐦@230,60,24 🕊️@270,80,22', t:{
      little:'God made the sun, the moon, and the stars. God made fish to swim and birds to fly!',
      middle:'On day four God put the sun, the moon, and the stars in the sky. On day five He filled the seas with fish and the sky with birds.',
      big:'On day four God set the sun to rule the day, the moon to rule the night, and made the stars also. On day five He filled the waters with living creatures and the sky with birds, and He blessed them.'}},
    {art:'sky-day land trees 🦁@60,150,34 🐘@120,148,40 🦒@250,138,40 🐇@180,170,24 glow@290,60,26', t:{
      little:'God made all the animals. Then God made people, Adam and Eve. God made people to love Him!',
      middle:'On day six God made every kind of animal. Then God made the first man and woman, Adam and Eve, in His own image, to know Him and care for His world.',
      big:'On day six God made the animals, and then He made man in His own image: “male and female created he them.” People are special. We are not just clever animals; we were made to know God, love Him, and look after His world.'}},
    {art:'sky-dawn land flowers trees 🐑@80,165,28 🐑@120,170,24 glow@230,70,40', t:{
      little:'God looked at everything He made. It was very good! On day seven God rested.',
      middle:'God saw everything He had made, and it was very good! On the seventh day God rested and made it a special, holy day.',
      big:'God saw every thing that He had made, and “behold, it was very good.” On the seventh day God rested, not because He was tired, but because His work was finished, and He blessed that day and made it holy.'}}
  ],
  quiz:[
    {lv:1, q:'Who made everything?', a:['God 🙌','A big bang 💥','Nobody'], ok:0, why:'God created the heaven and the earth (Genesis 1:1).'},
    {lv:1, q:'What did God make first?', a:['Light ☀️','Elephants 🐘','Cookies 🍪'], ok:0, why:'God said, “Let there be light” on day one.'},
    {lv:1, q:'What did God do on day seven?', a:['He rested 😴','He made fish 🐟','He made a car 🚗'], ok:0, why:'God rested on the seventh day and made it holy.'},
    {lv:2, q:'What is special about people?', a:['God made us in His image','We are the biggest animals','We made ourselves'], ok:0, why:'Genesis 1:27: God created man in His own image.'},
    {lv:3, q:'What did God say about everything He made?', a:['It was very good','It was almost finished','It was an accident'], ok:0, why:'Genesis 1:31: “behold, it was very good.”'}
  ],
  song:{title:'Who Made It All?', beat:96, lines:[
    {t:'Who made the sun? (clap, clap)', b:4},
    {t:'God made the sun!', b:4},
    {t:'Who made the sea? (clap, clap)', b:4},
    {t:'God made the sea!', b:4},
    {t:'Who made the lions, the birds, and me?', b:4},
    {t:'God made it all, and He made me!', b:4},
    {t:'In the beginning God created', b:4, verse:true},
    {t:'the heaven and the earth!', b:4, verse:true},
    {t:'Genesis one and one!', b:4, verse:true}
  ]},
  family:{
    talk:['What is your favorite thing God made? Why?','God made you in His image. What does that tell you about how special every person is?','How can our family say thank you to God for His world this week?'],
    doIt:'Go outside or look out a window. Each person points to three things God made and says, “Thank you, God, for ___!”',
    prayer:'Dear God, You made the sky, the sea, the animals, and us. Everything You make is good. Thank You for making me and loving me. Help me take care of Your world. In Jesus’ name, Amen.'
  },
  lesson:{
    aim:'Children will know that God created everything out of nothing, that people are made in His image, and that we should thank and worship our Creator.',
    opening:'Hold up a simple object you made (a paper cup, a drawing). Ask: “Could this make itself?” Something made needs a maker. Today we meet the Maker of everything.',
    read:'Genesis 1:1–2:3 (KJV). Read verses 1, 3, 27 and 31 aloud slowly; tell the rest with the retelling.',
    activity:{title:'Seven Days Plate', materials:['Paper plate per child','Crayons or markers','Ruler or pencil'],
      steps:['Divide the plate into seven slices like a pie.','Draw one day in each slice (1 light, 2 sky and sea, 3 land and plants, 4 sun moon stars, 5 fish and birds, 6 animals and people, 7 rest).','Write or trace “God made it all” in the middle.','Little ones: color pre-drawn slices and point as you name the days.']},
    discuss:['What did God use to make the world? (Nothing! He spoke.)','Why are people different from animals?','God called His creation “very good.” How can we take care of it?'],
    close:'Say the memory verse together with the clap chant, then thank God for one thing each child made a picture of.'
  }
},
// ---------------------------------------------------------------- 2. Noah
{
  id:'noah', title:'Noah and the Big Boat', ref:'Genesis 6:5–9:17', open:'gen.6', emoji:'🌈', color:'#2f7fc1',
  cover:'sky-day rainbow land ark 🐘@46,162,30 🦒@282,150,32',
  verse:{ref:'Genesis 6:8', text:'But Noah found grace in the eyes of the LORD.'},
  bigIdea:{
    little:'God kept Noah safe. God keeps His promises!',
    middle:'God judges sin, but He made a way to be saved, and He always keeps His promises.',
    big:'God is holy and judges sin, yet He gave Noah grace and a way of rescue. The ark points us to Jesus, the one safe place from God’s judgment.'
  },
  pages:[
    {art:'sky-day land trees 🧔@150,150,40 glow@260,60,30', t:{
      little:'People stopped loving God and did bad things. But Noah loved God.',
      middle:'People all over the world had turned away from God and were doing wicked things. But Noah walked with God, and God was kind to him.',
      big:'The world had become full of violence, and “every imagination of the thoughts of his heart was only evil continually.” God was grieved. “But Noah found grace in the eyes of the LORD.”'}},
    {art:'sky-day land ark-build 🧔@70,160,32 🔨@100,150,22', t:{
      little:'God told Noah, “Build a big boat!” Noah obeyed God. Bang, bang, bang!',
      middle:'God told Noah that a great flood was coming and said, “Make thee an ark.” Noah obeyed, building a huge wooden boat exactly the way God said.',
      big:'God told Noah He would send a flood, and gave him the plans for an ark of gopher wood about 450 feet long. Noah believed God and did “according to all that God commanded him,” even though no flood had come yet.'}},
    {art:'sky-day land ark 🐘@50,160,34 🦒@90,148,34 🦁@250,162,30 🐑@280,168,24 🦓@210,162,28', t:{
      little:'The animals came two by two. Noah and his family went in. God shut the door!',
      middle:'The animals came to Noah two by two, and seven of some kinds. Noah, his wife, his three sons and their wives went into the ark, and the LORD shut them in.',
      big:'The animals came to the ark, pairs of every kind and sevens of the clean animals and birds. Noah and seven family members went inside, “and the LORD shut him in.” The door God closes keeps His people safe.'}},
    {art:'sky-storm rain waves ark-float', t:{
      little:'It rained and rained and rained! The water got very deep. But the boat floated, and everyone inside was safe.',
      middle:'It rained for forty days and forty nights. Water covered even the mountains. But the ark floated on top, and everyone inside was safe.',
      big:'The fountains of the deep broke open and it rained forty days and forty nights. The waters covered the highest mountains. Everything outside perished, but the ark rode the flood, and all inside were kept safe by God.'}},
    {art:'sky-dawn rainbow land ark-land 🕊️@230,70,26 🧔@160,165,30', t:{
      little:'The rain stopped. A dove found dry land. God put a rainbow in the sky. A promise!',
      middle:'At last the water went down. A dove brought back an olive leaf. Noah thanked God, and God put a rainbow in the cloud as a promise never to flood the whole earth again.',
      big:'God remembered Noah. The waters went down, the ark rested on the mountains of Ararat, and a dove returned with an olive leaf. Noah built an altar and worshipped. God set His bow in the cloud as the sign of His covenant: never again a flood to destroy the earth.'}}
  ],
  quiz:[
    {lv:1, q:'What did God tell Noah to build?', a:['A big boat 🚢','A tall tower 🗼','A sand castle 🏖️'], ok:0, why:'God said, “Make thee an ark” (Genesis 6:14).'},
    {lv:1, q:'How did the animals come?', a:['Two by two 🐘🐘','All alone','On a bus 🚌'], ok:0, why:'They came to Noah in pairs (Genesis 7:9).'},
    {lv:1, q:'What did God put in the sky as a promise?', a:['A rainbow 🌈','A rocket 🚀','A kite 🪁'], ok:0, why:'The rainbow is the sign of God’s promise (Genesis 9:13).'},
    {lv:2, q:'Who shut the door of the ark?', a:['The LORD','Noah','An elephant'], ok:0, why:'“The LORD shut him in” (Genesis 7:16).'},
    {lv:3, q:'Why was Noah saved?', a:['God showed him grace, and Noah believed and obeyed','He was the strongest swimmer','He was richer than everyone'], ok:0, why:'Noah found grace in the eyes of the LORD (6:8); by faith he built the ark (Hebrews 11:7).'}
  ],
  song:{title:'Grace for Noah', beat:100, lines:[
    {t:'Bang, bang, build the boat,', b:4},
    {t:'Noah trusted God!', b:4},
    {t:'Two by two, in they go,', b:4},
    {t:'God shut the door!', b:4},
    {t:'Rain came down, the boat stayed up,', b:4},
    {t:'Rainbow, God keeps His word!', b:4},
    {t:'But Noah found grace', b:4, verse:true},
    {t:'in the eyes of the LORD!', b:4, verse:true},
    {t:'Genesis six and eight!', b:4, verse:true}
  ]},
  family:{
    talk:['Noah obeyed God even before he saw any rain. When is it hard to obey?','Why do you think God shut the door of the ark Himself?','Next time we see a rainbow, what can we remember about God?'],
    doIt:'Build an “ark” from a blanket over two chairs. Everyone crawls in “two by two” while a grown-up tells how God kept Noah safe.',
    prayer:'Dear God, You are holy and good. Thank You for keeping Noah safe and for keeping every promise. Thank You for Jesus, who keeps us safe from sin. Help us trust and obey You. In Jesus’ name, Amen.'
  },
  lesson:{
    aim:'Children will learn that God judges sin, shows grace, keeps His people safe, and always keeps His promises; the ark points to Jesus.',
    opening:'Show an umbrella or raincoat. Ask: “What keeps you safe in a storm?” God gave Noah something much bigger to keep him safe.',
    read:'Genesis 6:5–22; 7:1–16; 8:1–12; 9:8–17 (KJV). Read 6:8, 7:16 and 9:13 aloud.',
    activity:{title:'Paper-Plate Rainbow Promise', materials:['Half a paper plate per child','Strips of colored paper or crayons','Cotton balls','Glue'],
      steps:['Color or glue rainbow stripes on the half plate.','Glue cotton-ball clouds on each end.','Write “God keeps His promises, Genesis 9:13” on the back.','Little ones: stick the cotton and name the colors together.']},
    discuss:['Why was God sad about the world?','How did Noah show he believed God?','Jesus is like the ark. How?','What promise does the rainbow remind us of?'],
    close:'March around the room “two by two” saying the memory verse, then pray thanking God for His promises.'
  }
},
// ---------------------------------------------------------------- 3. David and Goliath
{
  id:'david', title:'David and the Giant', ref:'1 Samuel 17', open:'1sam.17', emoji:'🪨', color:'#c26a2b',
  cover:'sky-day valley 🧒@90,152,38 🧔@250,132,64 🪨@128,182,14',
  verse:{ref:'Psalm 56:3', text:'What time I am afraid, I will trust in thee.'},
  bigIdea:{
    little:'When I am scared, I can trust God!',
    middle:'Our God is bigger than any giant. When we are afraid, we can trust Him.',
    big:'The battle is the LORD’s. David won by trusting God, not his own strength, and he points us to Jesus, who defeated our greatest enemies, sin and death.'
  },
  pages:[
    {art:'sky-day valley 🛡️@60,140,28 🛡️@90,145,24 🗡️@240,120,28 🧔@262,138,62', t:{
      little:'A giant named Goliath shouted at God’s people. Everyone was scared.',
      middle:'The Philistine army had a giant named Goliath, over nine feet tall! Every day he shouted and made fun of Israel and their God. King Saul’s soldiers were very afraid.',
      big:'The armies of Israel and the Philistines faced each other across the valley of Elah. Goliath of Gath, over nine feet tall in bronze armor, mocked Israel for forty days. King Saul and his army were “dismayed, and greatly afraid.”'}},
    {art:'sky-day land 🐑@60,165,26 🐑@95,170,22 🧒@160,150,36 🧺@190,170,20', t:{
      little:'David was a shepherd boy. He took care of sheep. He brought food to his big brothers.',
      middle:'David was the youngest son of Jesse, a shepherd who cared for his father’s sheep. One day his father sent him to bring food to his brothers in the army.',
      big:'David, the youngest son of Jesse of Bethlehem, kept his father’s sheep. God had already chosen him to be the next king. His father sent him to the battle lines with food for his brothers, and there David heard Goliath’s challenge.'}},
    {art:'sky-day land 🧒@150,150,36 🦁@70,165,28 🐻@240,165,30 glow@270,60,26', t:{
      little:'David said, “God helped me fight a lion and a bear. God will help me now!”',
      middle:'David asked, “Who is this man who defies the armies of the living God?” He told King Saul that God had rescued him from a lion and a bear, and God would rescue him from this giant too.',
      big:'David was not afraid for himself. He was upset that Goliath was defying “the armies of the living God.” He told Saul, “The LORD that delivered me out of the paw of the lion, and out of the paw of the bear, he will deliver me out of the hand of this Philistine.”'}},
    {art:'sky-day land stream 🧒@140,150,36 🪨@190,180,14 🪨@208,182,12 🪨@225,180,13', t:{
      little:'David picked up five smooth stones and his sling. He trusted God.',
      middle:'David would not wear King Saul’s heavy armor. He took his shepherd’s staff, his sling, and five smooth stones from the stream.',
      big:'David tried on Saul’s armor but set it aside. He chose five smooth stones from the brook and went with his sling. He told Goliath, “I come to thee in the name of the LORD of hosts,” and said the whole earth would know there is a God in Israel.'}},
    {art:'sky-day valley 🧒@80,150,36 🧔@250,172,54,90 💫@250,130,24 glow@160,60,30', t:{
      little:'Whoosh! The stone hit the giant, and he fell down. God won!',
      middle:'David ran toward the giant, swung his sling, and the stone hit Goliath in the forehead. The giant fell down! God gave Israel the victory.',
      big:'David ran toward the battle line, slung one stone, and it sank into Goliath’s forehead. The giant fell on his face. Israel won that day, and everyone learned that “the battle is the LORD’s.”'}}
  ],
  quiz:[
    {lv:1, q:'What was David’s job?', a:['Shepherd 🐑','Baker 🍞','Pilot ✈️'], ok:0, why:'David kept his father’s sheep (1 Samuel 17:15).'},
    {lv:1, q:'How many stones did David pick up?', a:['Five ✋','One','Twenty'], ok:0, why:'He chose five smooth stones (1 Samuel 17:40).'},
    {lv:1, q:'Who helped David win?', a:['God 🙌','King Saul’s armor','A big army'], ok:0, why:'David came in the name of the LORD (1 Samuel 17:45).'},
    {lv:2, q:'What animals had God helped David fight before?', a:['A lion and a bear','A wolf and a fox','A snake and a spider'], ok:0, why:'1 Samuel 17:37.'},
    {lv:3, q:'Why was David upset with Goliath?', a:['Goliath defied the living God','Goliath stole his sheep','Goliath was taller than him'], ok:0, why:'1 Samuel 17:26: “that he should defy the armies of the living God?”'}
  ],
  song:{title:'Bigger Than a Giant', beat:104, lines:[
    {t:'Big, big giant, stomp, stomp, stomp!', b:4},
    {t:'Little shepherd, trust, trust, trust!', b:4},
    {t:'Five smooth stones and a sling to swing,', b:4},
    {t:'Our God is bigger than anything!', b:4},
    {t:'What time I am afraid,', b:4, verse:true},
    {t:'I will trust in thee!', b:4, verse:true},
    {t:'Psalm fifty-six and three!', b:4, verse:true}
  ]},
  family:{
    talk:['What are some “giants” (scary things) kids face?','David remembered how God helped him before. How has God helped our family?','Why did David win: because he was strong, or because God is strong?'],
    doIt:'Write a few worries on paper “stones.” Pray over each one together, then put them in a jar labeled “God is bigger.”',
    prayer:'Dear God, You are bigger than every giant. When I am afraid, help me trust You like David did. Thank You for Jesus, who beat sin and death for us. In Jesus’ name, Amen.'
  },
  lesson:{
    aim:'Children will learn that God is greater than every enemy and fear, that victory comes from trusting Him, and that David points to Jesus, our greater champion.',
    opening:'Measure nine feet on the wall or floor with tape. Ask a child to stand next to it. Goliath was this tall! How would you feel facing him?',
    read:'1 Samuel 17 (KJV). Read verses 37, 45 and 47 aloud; tell the rest with the retelling.',
    activity:{title:'Five Smooth Stones', materials:['Five smooth rocks or paper stones per child','Paint pens or markers','Small bag'],
      steps:['On each stone write one word: GOD, IS, BIGGER, THAN, FEAR (or draw a heart, cross, crown, star, smile).','Put them in a small bag “like David’s shepherd bag.”','Practice saying Psalm 56:3 while taking out the stones one by one.','Little ones: count the five stones together.']},
    discuss:['Why was everyone else afraid?','What did David remember about God?','How is Jesus like David, only greater?','What can you do when you feel afraid?'],
    close:'Stand tall and say Psalm 56:3 together, then pray for each child to trust God with one fear this week.'
  }
},
// ---------------------------------------------------------------- 4. Jonah
{
  id:'jonah', title:'Jonah and the Great Fish', ref:'Jonah 1–4', open:'jonah.1', emoji:'🐟', color:'#1f8a8a',
  verse:{ref:'Jonah 2:9', text:'Salvation is of the LORD.', part:true},
  bigIdea:{
    little:'God loves people everywhere. I should obey God!',
    middle:'We cannot run away from God. He is merciful to everyone who turns to Him.',
    big:'Salvation is of the LORD. God pursued disobedient Jonah and showed mercy to wicked Nineveh; Jesus said Jonah’s three days in the fish pointed to His own death and resurrection.'
  },
  pages:[
    {art:'sky-day land city glow@70,60,28 🧔@150,165,32', t:{
      little:'God told Jonah, “Go tell the people of Nineveh to stop doing bad things.” But Jonah said, “No!”',
      middle:'God told Jonah to go to the big city of Nineveh and warn the people about their sin. But Jonah did not want to go. He ran the other way!',
      big:'The word of the LORD came to Jonah: go to Nineveh, that great city, and cry against it, for its wickedness had come up before God. Nineveh was Israel’s enemy. Jonah “rose up to flee unto Tarshish from the presence of the LORD.”'}},
    {art:'sky-storm rain lightning waves ship', t:{
      little:'Jonah got on a boat. God sent a big storm! Splash! Crash!',
      middle:'Jonah got on a ship sailing far away. But God sent a great wind and a mighty storm. The sailors were terrified, and Jonah was fast asleep below!',
      big:'Jonah paid his fare and boarded a ship for Tarshish. The LORD sent out a great wind, and the ship was about to break. The sailors cried to their gods while Jonah slept. When lots fell on Jonah, he confessed, “I fear the LORD, the God of heaven, which hath made the sea and the dry land.”'}},
    {art:'sea-deep 🐟@170,110,120 🧔@120,108,22', t:{
      little:'The sailors put Jonah in the sea. God sent a great big fish to swallow Jonah!',
      middle:'Jonah told the sailors to throw him into the sea, and the storm stopped. Then God sent a great fish to swallow Jonah. He was inside the fish three days and three nights.',
      big:'Jonah told them to cast him into the sea, and the sea grew calm. “Now the LORD had prepared a great fish to swallow up Jonah.” For three days and three nights in the fish, Jonah prayed, ending with, “Salvation is of the LORD.”'}},
    {art:'sky-day sea shore 🐟@70,172,56 🧔@235,150,32', t:{
      little:'Jonah prayed, “I’m sorry, God.” The fish spit Jonah out on the beach!',
      middle:'Inside the fish, Jonah prayed and thanked God. Then God spoke to the fish, and it spit Jonah out onto dry land!',
      big:'The LORD spoke to the fish, and it vomited Jonah out upon the dry land. The word of the LORD came to Jonah a second time, and this time Jonah went to Nineveh.'}},
    {art:'sky-dawn land city 🧔@120,165,30 👑@200,150,26 glow@270,60,30', t:{
      little:'Jonah told Nineveh about God. The people said sorry to God, and God forgave them!',
      middle:'Jonah warned the city. The people and even the king believed God, turned from their sin, and prayed. God had mercy on them and did not destroy the city.',
      big:'Jonah preached, “Yet forty days, and Nineveh shall be overthrown.” From the king down, the people believed God, fasted, and turned from evil. God showed mercy. Jonah sulked, but God taught him that He cares for every person, even his enemies.'}}
  ],
  quiz:[
    {lv:1, q:'Where did God tell Jonah to go?', a:['Nineveh 🏙️','The zoo 🦓','The moon 🌙'], ok:0, why:'God sent Jonah to Nineveh (Jonah 1:2).'},
    {lv:1, q:'What did God send to swallow Jonah?', a:['A great fish 🐟','A bird 🐦','A dog 🐕'], ok:0, why:'The LORD prepared a great fish (Jonah 1:17).'},
    {lv:1, q:'What did the people of Nineveh do?', a:['Said sorry to God 🙏','Threw a party 🎉','Ran away 🏃'], ok:0, why:'They believed God and turned from evil (Jonah 3:5–10).'},
    {lv:2, q:'How long was Jonah inside the fish?', a:['Three days and three nights','One hour','A whole year'], ok:0, why:'Jonah 1:17.'},
    {lv:3, q:'Jesus said Jonah’s time in the fish was a sign pointing to what?', a:['His death and resurrection','A new boat','The end of fishing'], ok:0, why:'Matthew 12:40: so shall the Son of man be three days and three nights in the heart of the earth.'}
  ],
  song:{title:'You Can’t Run From God', beat:100, lines:[
    {t:'Jonah ran, ran, ran away,', b:4},
    {t:'Down to the ship that very day!', b:4},
    {t:'Wind went whoosh and the waves went splash,', b:4},
    {t:'Gulp went the great fish, quick as a flash!', b:4},
    {t:'Jonah prayed, “I’ll go, I’ll go!”', b:4},
    {t:'God loves people, high and low!', b:4},
    {t:'Salvation is of the LORD!', b:4, verse:true},
    {t:'Jonah two and nine!', b:4, verse:true}
  ]},
  family:{
    talk:['Why do you think Jonah did not want to go to Nineveh?','Has there been a time you wanted to “run away” from what God or your parents asked?','God was kind to people Jonah did not like. Who can we be kind to this week?'],
    doIt:'Play “Jonah says” (like Simon says). Talk about how obeying right away is a way to love God.',
    prayer:'Dear God, thank You that I can never run away from Your love. Help me obey You quickly. Thank You for being merciful to everyone who turns to You, and for Jesus who rose again. In Jesus’ name, Amen.'
  },
  lesson:{
    aim:'Children will learn that we cannot run from God, that God hears prayer and gives second chances, and that salvation is of the LORD for all who repent and believe.',
    opening:'Play a quick game of “run and freeze.” Ask: “Can anyone run somewhere God can’t see?” (Psalm 139:7–10.)',
    read:'Jonah 1–4 (KJV). Read 1:3, 1:17, 2:9 and 3:10 aloud; tell the rest with the retelling.',
    activity:{title:'Paper-Bag Great Fish', materials:['Brown or white paper bag per child','Markers, googly eyes','Small paper “Jonah” figure','Tape'],
      steps:['Turn the bag into a fish: draw eyes, fins and scales; tape on a paper tail.','Put paper Jonah inside the fish.','Retell: Jonah runs, storm, fish swallows, Jonah prays, fish spits him out (pull Jonah out!).','Write “Salvation is of the LORD, Jonah 2:9” on the fish.']},
    discuss:['What happened when Jonah ran away?','What did Jonah do inside the fish?','How did God show mercy to Nineveh?','How does Jonah point to Jesus? (Matthew 12:40)'],
    close:'Say the memory verse with the chant, then pray for people in our town and around the world to know God.'
  }
},
// ---------------------------------------------------------------- 5. Jesus is born
{
  id:'birth', title:'Jesus Is Born', ref:'Luke 1:26–38; 2:1–20; Matthew 2:1–11', open:'luke.2', emoji:'⭐', color:'#7a4fb5',
  verse:{ref:'Luke 2:11', text:'For unto you is born this day in the city of David a Saviour, which is Christ the Lord.'},
  bigIdea:{
    little:'God sent baby Jesus to be our Saviour!',
    middle:'God kept His promise and sent His own Son, Jesus, to be the Saviour of the world.',
    big:'The mighty God came as a real human baby (Isaiah 9:6). Jesus came, as God promised long before, to save His people from their sins.'
  },
  pages:[
    {art:'sky-day land house 👩@130,160,34 angel@220,90,40', t:{
      little:'An angel visited Mary. He said, “You will have a baby. His name will be Jesus!”',
      middle:'God sent the angel Gabriel to a young woman named Mary. He told her she would have a baby by the power of God’s Holy Spirit, and she would name Him Jesus.',
      big:'God sent the angel Gabriel to Nazareth, to Mary, a virgin engaged to Joseph. Gabriel said she would bear a son by the power of the Holy Ghost, called “the Son of the Highest.” Mary answered, “Behold the handmaid of the Lord.”'}},
    {art:'sky-night stars desert 🐴@140,160,40 👩@135,130,26 🧔@190,160,34 town', t:{
      little:'Mary and Joseph took a long trip to Bethlehem. The town was full. There was no room!',
      middle:'The ruler ordered everyone to go to their family’s town to be counted. Joseph and Mary traveled to Bethlehem, the city of King David. It was so crowded there was no room in the inn.',
      big:'Caesar Augustus ordered a census, so Joseph went with Mary to Bethlehem, the city of David, because he was from David’s family. God had promised the Messiah would come from Bethlehem (Micah 5:2). When they arrived, there was no room for them in the inn.'}},
    {art:'sky-night star stable manger glow@160,150,34 🐄@80,170,30 🐑@240,172,24', t:{
      little:'Baby Jesus was born! Mary wrapped Him up and laid Him in a manger, where animals eat.',
      middle:'There Mary gave birth to her firstborn son. She wrapped Him in swaddling clothes and laid Him in a manger, a feeding box for animals.',
      big:'Mary “brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger.” The King of kings was born in the humblest place, as a real baby, fully God and fully man.'}},
    {art:'sky-night stars land 🐑@60,165,26 🐑@100,170,22 🧔@150,155,32 angel@210,70,40 angel@262,92,28', t:{
      little:'Angels told shepherds, “Good news! The Saviour is born!” The shepherds ran to see Jesus.',
      middle:'Out in the fields, an angel told shepherds the good news: “Unto you is born this day … a Saviour, which is Christ the Lord.” Many angels praised God! The shepherds hurried to find Jesus.',
      big:'An angel appeared to shepherds keeping watch by night: “Fear not: for, behold, I bring you good tidings of great joy.” Then a multitude of angels praised God: “Glory to God in the highest, and on earth peace, good will toward men.” The shepherds found the baby, just as they were told, and told everyone.'}},
    {art:'sky-night star town 🐪@70,160,40 🎁@150,172,22 👑@200,160,24 glow@250,150,24', t:{
      little:'Later, wise men followed a star. They brought gifts to Jesus and worshipped Him.',
      middle:'Some time later, wise men from the east followed a star to the house where Jesus was. They bowed down, worshipped Him, and gave Him gold, frankincense, and myrrh.',
      big:'Later, wise men from the east followed His star to Bethlehem. Entering the house, they fell down and worshipped the young child, opening treasures of gold, frankincense, and myrrh: gifts fit for a King, for God, and for One who would die for us.'}}
  ],
  quiz:[
    {lv:1, q:'Where did Mary lay baby Jesus?', a:['In a manger 🌾','In a car seat 🚗','In a boat ⛵'], ok:0, why:'She laid Him in a manger (Luke 2:7).'},
    {lv:1, q:'Who told the shepherds the good news?', a:['Angels ✨','A fox 🦊','The king 👑'], ok:0, why:'An angel of the Lord came to them (Luke 2:9–10).'},
    {lv:1, q:'Why did Jesus come?', a:['To be our Saviour ✝️','To be a fisherman','To be famous'], ok:0, why:'Luke 2:11: a Saviour, which is Christ the Lord.'},
    {lv:2, q:'In what town was Jesus born?', a:['Bethlehem','Nineveh','Rome'], ok:0, why:'Luke 2:4–7; promised in Micah 5:2.'},
    {lv:3, q:'What did the angels sing?', a:['Glory to God in the highest','Happy birthday','Row, row your boat'], ok:0, why:'Luke 2:14.'}
  ],
  song:{title:'Good News Tonight', beat:92, lines:[
    {t:'Shepherds, shepherds, look up high!', b:4},
    {t:'Angels singing in the sky!', b:4},
    {t:'In a manger, small and sweet,', b:4},
    {t:'Jesus came, our Saviour King!', b:4},
    {t:'For unto you is born this day', b:4, verse:true},
    {t:'in the city of David', b:4, verse:true},
    {t:'a Saviour, which is Christ the Lord!', b:4, verse:true},
    {t:'Luke two and eleven!', b:4, verse:true}
  ]},
  family:{
    talk:['Why do you think God chose a manger and shepherds, not a palace?','The angels said the news was for “all people.” Who can we share it with?','What gift can we give Jesus this week?'],
    doIt:'Act out the story with what you have at home: a blanket for Mary, a towel for a shepherd, a laundry basket manger.',
    prayer:'Dear God, thank You for sending Jesus to be our Saviour. Thank You that He came for all people, even me. Help me worship Him like the shepherds and wise men. In Jesus’ name, Amen.'
  },
  lesson:{
    aim:'Children will learn that God kept His promise by sending His Son, born of the virgin Mary in Bethlehem, to be the Saviour of the world.',
    opening:'Wrap an empty box like a present. Ask: “What is the best gift you ever got?” God gave the greatest gift of all.',
    read:'Luke 1:26–38; 2:1–20; Matthew 2:1–11 (KJV). Read Luke 2:7, 2:10–11 and 2:14 aloud.',
    activity:{title:'Shepherd’s Good-News Star', materials:['Yellow paper star per child','Crayons, glitter or stickers','String or tape'],
      steps:['Decorate the star.','Write or trace “A Saviour, Luke 2:11” in the center.','Hang it at home as a reminder to tell others the good news.','Little ones: add a sticker and say “Jesus is born!”']},
    discuss:['Who did God send to Mary?','Why was Jesus born in Bethlehem?','What did the shepherds do after they saw Jesus?','What does “Saviour” mean?'],
    close:'Sing the chant together and pray thanking God for Jesus.'
  }
},
// ---------------------------------------------------------------- 6. Jesus calms the storm
{
  id:'storm', title:'Jesus Calms the Storm', ref:'Mark 4:35–41', open:'mark.4', emoji:'⛵', color:'#3a5fa8',
  verse:{ref:'Mark 4:39', text:'And he arose, and rebuked the wind, and said unto the sea, Peace, be still. And the wind ceased, and there was a great calm.', short:'Peace, be still.'},
  bigIdea:{
    little:'Jesus is stronger than a storm. Jesus takes care of me!',
    middle:'Jesus is God. Even the wind and the waves obey Him, so we can trust Him when we are afraid.',
    big:'Only God commands the sea. When Jesus spoke and the storm obeyed, He showed He is the Son of God, worthy of our trust and worship in every storm of life.'
  },
  pages:[
    {art:'sky-dusk sea boat-calm glow@150,120,20', t:{
      little:'Jesus and His friends got in a boat. Jesus was tired, so He went to sleep.',
      middle:'One evening Jesus said to His disciples, “Let us pass over unto the other side.” They sailed across the Sea of Galilee, and Jesus fell asleep on a pillow in the back of the boat.',
      big:'At the end of a long day of teaching, Jesus said, “Let us pass over unto the other side.” The disciples, several of them experienced fishermen, took Him in the boat. Jesus, truly human and tired, fell asleep on a pillow in the stern.'}},
    {art:'sky-storm rain lightning waves boat-storm', t:{
      little:'A big storm came! Wind blew and waves splashed into the boat. The friends were scared.',
      middle:'Suddenly a great windstorm came. Huge waves crashed into the boat, and it began to fill with water. The disciples were terrified!',
      big:'“There arose a great storm of wind, and the waves beat into the ship, so that it was now full.” Even the fishermen thought they were going to drown.'}},
    {art:'sky-storm rain waves boat-storm 😨@120,120,22', t:{
      little:'They woke Jesus up. “Jesus, help us!”',
      middle:'They woke Jesus up and cried, “Master, carest thou not that we perish?” That means, “Don’t you care that we are going to die?”',
      big:'They woke Him: “Master, carest thou not that we perish?” They knew Jesus could do something, but they wondered whether He cared.'}},
    {art:'sky-day sun sea boat-calm glow@150,120,26', t:{
      little:'Jesus stood up and said, “Peace, be still.” The wind stopped. The water was calm!',
      middle:'Jesus stood up and spoke to the wind and the sea: “Peace, be still.” Right away the wind stopped, and everything became perfectly calm.',
      big:'“He arose, and rebuked the wind, and said unto the sea, Peace, be still. And the wind ceased, and there was a great calm.” No slow fading of the storm: just instant, total stillness at His word.'}},
    {art:'sky-dawn sun sea boat-calm glow@150,120,26 😮@110,120,20', t:{
      little:'The friends said, “Wow! Even the wind and the waves obey Jesus!”',
      middle:'Jesus asked, “Why are ye so fearful? how is it that ye have no faith?” The disciples were amazed and said, “What manner of man is this, that even the wind and the sea obey him?”',
      big:'Jesus asked, “Why are ye so fearful? how is it that ye have no faith?” Now they “feared exceedingly” and asked, “What manner of man is this, that even the wind and the sea obey him?” The answer: He is God manifest in the flesh (1 Timothy 3:16), the one who made the sea.'}}
  ],
  quiz:[
    {lv:1, q:'What was Jesus doing when the storm came?', a:['Sleeping 😴','Swimming 🏊','Eating 🍎'], ok:0, why:'He was asleep on a pillow (Mark 4:38).'},
    {lv:1, q:'What did Jesus say to the sea?', a:['“Peace, be still” 🤫','“Go faster!”','“Splash more!”'], ok:0, why:'Mark 4:39.'},
    {lv:1, q:'Who is stronger than any storm?', a:['Jesus 🙌','The boat','The wind 🌬️'], ok:0, why:'Even the wind and the sea obey Him (Mark 4:41).'},
    {lv:2, q:'What did the disciples ask Jesus when they woke Him?', a:['“Carest thou not that we perish?”','“What’s for dinner?”','“Can we go fishing?”'], ok:0, why:'Mark 4:38.'},
    {lv:3, q:'What did the calm sea show about who Jesus is?', a:['He is God, the Lord of creation','He was a good sailor','The storm was ending anyway'], ok:0, why:'Only God rules the raging sea (Psalm 89:9; Mark 4:41).'}
  ],
  song:{title:'Peace, Be Still', beat:88, lines:[
    {t:'Wind is blowing, whoo, whoo, whoo!', b:4},
    {t:'Waves are crashing, splash, splash, splash!', b:4},
    {t:'Jesus stood up, raised His hand,', b:4},
    {t:'Wind and waves obey His command!', b:4},
    {t:'Peace, be still!', b:4, verse:true},
    {t:'Peace, be still!', b:4, verse:true},
    {t:'And there was a great calm!', b:4, verse:true},
    {t:'Mark four, thirty-nine!', b:4, verse:true}
  ]},
  family:{
    talk:['What kinds of “storms” (scary or hard things) happen in real life?','Jesus was right there in the boat. How does it help to know Jesus is with us?','What can we say to Jesus when we are afraid?'],
    doIt:'Fill a bowl or the bathtub with water. Make “storm waves” with your hands, then say “Peace, be still!” and let the water go calm. Talk about how Jesus only had to speak.',
    prayer:'Dear Jesus, You are stronger than every storm. When I am scared, help me remember that You care for me and You are with me. I trust You. Amen.'
  },
  lesson:{
    aim:'Children will learn that Jesus is God, Lord over creation, and that He cares for us, so we can trust Him in our fears.',
    opening:'Play storm sounds (or have children make rain by rubbing hands, snapping, patting knees). Then hold up a hand: silence! Ask how fast a real storm stops.',
    read:'Mark 4:35–41 (KJV). Read verses 38, 39 and 41 aloud.',
    activity:{title:'Calm-the-Storm Paper Boat', materials:['Paper for folding boats (or pre-folded)','Blue crepe paper or a tub of water','Markers'],
      steps:['Fold (or hand out) a paper boat; write “Peace, be still” on the side.','Make waves with blue crepe paper (or water in a tub) while retelling the storm.','On “Peace, be still,” everyone freezes and the waves stop.','Little ones: shake the crepe-paper waves and shout “Jesus, help!” then freeze.']},
    discuss:['Why were the disciples afraid?','What did Jesus do?','Who can make a storm stop with words? What does that tell us about Jesus?','What fear can you give to Jesus?'],
    close:'Whisper the memory verse, getting quieter like a calming sea, then pray for children facing fears.'
  }
}
];
})();
