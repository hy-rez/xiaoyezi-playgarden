import {Fir} from './illustrations/Fir';
import {NumberObjectArt} from './NumberObjectArt';
import {comparisonConcepts} from './thinkingContent';

function LengthExample({long,pencil}:{long:boolean;pencil:boolean}){
 const half=long?150:76;
 if(pencil)return <g transform={`translate(${185-half} 150)`}>
  <rect x="-8" y="-22" width="36" height="44" rx="9" fill="#df7976"/>
  <path d={`M22-22H${2*half}l38 22-38 22H22Z`} fill="#edb235"/>
  <path d={`M22-22H${2*half}v12H22Z`} fill="#ffda71"/>
  <path d={`M22 10H${2*half}v12H22Z`} fill="#cb7f23"/>
  <g transform={`translate(${2*half} 0)`}>
   <path d="M0-22 38 0 0 22Q-7 15 0 9Q-8 0 0-9Q-7-15 0-22" fill="#e6bd83"/>
   <path d="M0 9 38 0 0 22Q-7 15 0 9" fill="#c88e57"/>
   <path d="M25-7 38 0 25 7Q22 0 25-7" fill="#42474a"/>
  </g>
  <rect x="13" y="-23" width="23" height="46" rx="3" fill="#8f9fa7"/>
  <path d="M14-12H35M14 11H35" stroke="#cddcda" strokeWidth="6"/>
  <path d="M18-21V21M31-21V21" stroke="#657986" strokeWidth="2"/>
 </g>;
 return <g transform="translate(200 150)">
  {[-1,1].map(side=><g key={side} transform={`scale(${side} 1) translate(${half} 0)`}>
   {[-23,-14,-5,4,13,22].map(y=><path key={y} d={`M-1 ${y}q7 -3 17 ${y*.16}`} stroke="#c65b43" strokeWidth="5" fill="none" strokeLinecap="round"/>)}
  </g>)}
  <rect x={-half} y="-29" width={2*half} height="58" rx="4" fill="#c75640"/>
  <path d={`M${-half} -23h${2*half}M${-half} 23h${2*half}`} stroke="#f58d66" strokeDasharray="5 4" strokeWidth="3"/>
  {[-1,1].map(side=><g key={side} transform={`scale(${side} 1) translate(${half} 0)`}>
   <path d="M-10-29V29M-36-29V29" stroke="#ffd899" strokeWidth="5"/>
   <path d="M-23-29V29" stroke="#ffb46c" strokeWidth="11"/>
  </g>)}
 </g>;
}

function BlockTower({tall}:{tall:boolean}){
 return <>{Array.from({length:tall?5:2},(_,i)=>
  <g key={i} transform={`translate(200 ${220-i*36})`}>
   <rect x="-42" width="74" height="34" rx="3" fill={i%2?'#e5a54d':'#58a58f'}/>
   <path d="M-42 1L-31-6H42L32 1Z" fill={i%2?'#ffcf80':'#aae0bf'}/>
   <path d="M32 1L42-6V27L32 34Z" fill={i%2?'#b8753c':'#327665'}/>
   <path d="M-37 25V5H24" stroke="#fff" opacity=".33" strokeWidth="3" fill="none"/>
  </g>)}</>;
}

function Object({concept,variant,level}:{concept:number;variant:number;level:number}){
 const dimension=comparisonConcepts[concept].dimension;
 if(dimension==='size')return <g transform={`translate(200 153) scale(${level?2:1})`}><NumberObjectArt itemIndex={variant?8:13}/></g>;
 if(dimension==='length')return <LengthExample long={!!level} pencil={!!variant}/>;
 if(dimension==='height')return <g>{variant?<BlockTower tall={!!level}/>:<g transform="translate(0 253)"><Fir height={level?218:103}/></g>}<path d="M100 255H300" stroke="#b6c3a4" strokeWidth="4"/></g>;
 const count=level?5:2;return <g>{Array.from({length:count},(_,i)=><g key={i} data-compare-count="item" transform={`translate(${count===2?155+i*90:90+i*55} 150) scale(.8)`}><NumberObjectArt itemIndex={variant?9:1}/></g>)}</g>;
}
export function ComparisonArt({concept,variant=0,level=1,intro=false}:{concept:number;variant?:number;level?:number;intro?:boolean}){
 if(intro&&comparisonConcepts[concept].dimension==='size')return <><g transform="translate(-55 30) scale(.8)"><Object concept={concept} variant={variant} level={1}/></g><g transform="translate(135 30) scale(.8)"><Object concept={concept} variant={variant} level={0}/></g></>;
 return intro?<><g transform="translate(-4 60) scale(.51)"><Object concept={concept} variant={variant} level={1}/></g><g transform="translate(200 60) scale(.51)"><Object concept={concept} variant={variant} level={0}/></g></>:<Object concept={concept} variant={variant} level={level}/>;
}
