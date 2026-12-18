import {Monkey} from './illustrations/Monkey';
import {Lion} from './illustrations/Lion';
import {Sheep} from './illustrations/Sheep';
import {Panda} from './illustrations/Panda';
import {Bear} from './illustrations/Bear';
import {Bunny,Tabby,Puppy} from './illustrations/Pets';
import {Tiger} from './illustrations/Tiger';
import {Goat} from './illustrations/Goat';
import {Deer} from './illustrations/Deer';
import {Bison} from './illustrations/Bison';
import {Camel} from './illustrations/Camel';
import {Elephant} from './illustrations/Elephant';
import {Bird,birdNames,type BirdName} from './illustrations/Bird';
import {Insect,insectNames,type InsectName} from './illustrations/Insect';
import {Cow} from './illustrations/Cow';
import {AquaticAnimal,type AquaticName} from './illustrations/AquaticAnimal';
import {ForestAnimal,type ForestName} from './illustrations/ForestAnimal';

import {Eye,FrontLegs} from './illustrations/Details';
import {HoofedAnimal,hoofedNames,type HoofedName} from './illustrations/HoofedAnimal';
import {ExtraAnimalArt,extraAnimalNames,type ExtraAnimalName} from './ExtraAnimalArt';
// Each animal keeps its own silhouette and identifying anatomy at thumbnail size.
export const animalNames = ['cat','dog','cow','rabbit','sheep','pig','horse','duck','chicken','goose','panda','bear','elephant','giraffe','lion','tiger','monkey','zebra','penguin','turtle',...extraAnimalNames] as const;
export type AnimalName = typeof animalNames[number];
const ink='#3c493f',pink='#e4afa5';
function Eyes({y=140,spread=24}:{y?:number;spread?:number}){return <><Eye x={200-spread} y={y}/><Eye x={200+spread} y={y}/></>}
function Smile({y=176}:{y?:number}){return <path d={`M188 ${y} Q200 ${y+12} 212 ${y}`} stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round"/>}
// Scale smaller silhouettes about the ground line so feet stay planted.
const framing:Partial<Record<AnimalName,number>>={
 'guinea-pig':1.46,badger:1.34,boar:1.28,bison:1.34,cicada:1.5,
 bee:1.32,cricket:1.21,seal:1.28,parrot:1.18,squirrel:1.23,
 pigeon:1.21,duck:1.2,crow:1.18,eagle:1.15,raccoon:1.14,hyena:1.17,goat:1.09,cow:1.08,pig:1.1,
};
export function AnimalArt({name}:{name:AnimalName}){let drawing;
if(name==='goat'){drawing=<Goat/>;}else if(name==='deer'){drawing=<Deer/>;}else if(name==='bison'){drawing=<Bison/>;}else if(name==='camel'){drawing=<Camel/>;}else if(birdNames.includes(name as BirdName)){drawing=<Bird name={name as BirdName}/>;}else if(insectNames.includes(name as InsectName)){drawing=<Insect name={name as InsectName}/>;}else if(hoofedNames.includes(name as HoofedName)){drawing=<HoofedAnimal name={name as HoofedName}/>;}else if(['wolf','badger','guinea-pig','raccoon','squirrel'].includes(name)){drawing=<ForestAnimal name={name as ForestName}/>;}else if(['dolphin','whale','seal','alligator','turtle','frog'].includes(name)){drawing=<AquaticAnimal name={name as AquaticName}/>;}else switch(name){
case 'tiger':drawing=<Tiger/>;break;
case 'cat':drawing=<Tabby/>;break;
case 'rabbit':drawing=<Bunny/>;break;
case 'cow':drawing=<Cow/>;break;
case 'dog':drawing=<Puppy/>;break;
case 'pig':drawing=<><FrontLegs fill={pink} shade="#cf9c92" hoof="#9b7166"/><path d="M251 209 C292 170 318 213 295 216 C273 218 283 182 305 192L316 200" fill="none" stroke="#cf8f88" strokeWidth="5"/><ellipse cx="200" cy="214" rx="65" ry="31" fill={pink}/><path d="M135 123Q112 111 122 72Q140 54 180 96M265 123Q288 111 278 72Q260 54 220 96" fill="#d99692"/><path d="M129 77L151 98 137 111ZM271 77L249 98 263 111Z" fill="#b87875"/><path d="M154 215Q158 225 161 246L177 251 182 222Q161 221 154 215M220 222L224 251 242 249Q242 227 248 215Q230 224 220 222" fill="#d79084"/>
 <path d="M131 140C132 54 268 54 269 140C296 226 104 226 131 140" fill={pink}/><Eyes/><path d="M151 157 Q159 153 166 157 M234 157 Q241 153 249 157" fill="none" stroke="#d99c92" strokeWidth="3"/><ellipse cx="200" cy="172" rx="38" ry="28" fill="#d88d8a"/><ellipse cx="186" cy="170" rx="6" ry="9" fill="#8f5b5b"/><ellipse cx="214" cy="170" rx="6" ry="9" fill="#8f5b5b"/><Smile y={189}/></>;break;
case 'sheep':drawing=<Sheep/>;break;
case 'panda':drawing=<Panda/>;break;
case 'bear':drawing=<Bear/>;break;
case 'elephant':drawing=<Elephant/>;break;
case 'lion':drawing=<Lion/>;break;
case 'monkey':drawing=<Monkey/>;break;
default:drawing=<ExtraAnimalArt name={name as ExtraAnimalName}/>;
}
const zoom=framing[name];
return <g className="character animal-illustration" stroke="none" strokeLinejoin="round" strokeLinecap="round">
 {zoom?<g transform={`translate(200 264) scale(${zoom}) translate(-200 -264)`}>{drawing}</g>:drawing}
</g>;
}
