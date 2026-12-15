(function(root){'use strict';
const units=[
{id:'a',label:'Short a',sound:'/ă/ as in apple',words:['sat','mat','tap','pat','nap','map','cat','fan']},
{id:'i',label:'Short i',sound:'/ĭ/ as in itch',words:['sit','pin','tin','fin','lip','tip','pig','fit']},
{id:'o',label:'Short o',sound:'/ŏ/ as in octopus',words:['hot','pot','top','mop','dog','log','cot','box']},
{id:'e',label:'Short e',sound:'/ĕ/ as in egg',words:['pet','net','pen','ten','bed','red','leg','hen']},
{id:'u',label:'Short u',sound:'/ŭ/ as in up',words:['sun','run','cup','pup','bug','rug','mud','bud']}
];
// All targets use three letters. "box" ends in /ks/, so keep it out of initial three-phoneme practice.
units[2].words[7]='rod';
const words=units.flatMap(u=>u.words);
const api={units,words};if(typeof module==='object'&&module.exports)module.exports=api;else root.HiveKidsCurriculum=api;
})(typeof window==='object'?window:globalThis);