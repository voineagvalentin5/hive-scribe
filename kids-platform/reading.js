(function(root){'use strict';
const alphabet=[
['a','apple','short a'],['b','bat','/b/'],['c','cat','/k/'],['d','dog','/d/'],['e','egg','short e'],['f','fan','/f/'],['g','goat','/g/'],['h','hat','/h/'],['i','itch','short i'],['j','jam','j sound'],['k','kite','/k/'],['l','leaf','/l/'],['m','map','/m/'],['n','nest','/n/'],['o','octopus','short o'],['p','pig','/p/'],['q','queen','/kw/ with u'],['r','rug','/r/'],['s','sun','/s/'],['t','top','/t/'],['u','up','short u'],['v','van','/v/'],['w','web','/w/'],['x','box','/ks/ at the end'],['y','yes','y sound'],['z','zip','/z/']
].map(([letter,example,sound])=>({letter,example,sound}));
const levels=[
{id:'digraphs',name:'Two letters, one sound',hint:'Keep the letter pair together as you blend.',words:[['sh','i','p'],['sh','o','p'],['ch','i','p'],['ch','o','p'],['th','i','n'],['th','u','d'],['f','i','sh'],['r','i','ch']]},
{id:'blends',name:'Consonant blends',hint:'Say each consonant sound without adding an extra vowel.',words:[['s','t','o','p'],['s','p','i','n'],['f','l','a','t'],['c','l','a','p'],['f','r','o','g'],['d','r','u','m'],['s','w','i','m'],['t','r','i','p']]}
];
function scramble(parts){const result=parts.slice().reverse();if(result.join('')===parts.join(''))result.push(result.shift());return result;}
function choices(i){const target=alphabet[i].letter;return [target,alphabet[(i+7)%26].letter,alphabet[(i+15)%26].letter].sort();}
const api={alphabet,levels,scramble,choices};if(typeof module==='object'&&module.exports)module.exports=api;else root.HiveKidsReading=api;
})(typeof window==='object'?window:globalThis);