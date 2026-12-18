import {numberItems} from './numberContent';
import {NumberObjectArt} from './NumberObjectArt';
export function NumberArt({n,itemIndex=n,digit=false,intro=false}:{n:number;itemIndex?:number;digit?:boolean;intro?:boolean}){
 const columns=Math.min(n,5),rows=Math.ceil(n/5),stepX=n===2?150:n===3?112:74,stepY=rows===2?96:rows===3?68:52;
 // Both answers to a counting question use the same size, even across a row break.
 const capacity=intro?n:Math.max(n,itemIndex+1);
 const scale=capacity===1?2.75:capacity<=2?1.95:capacity<=3?1.55:capacity<=10?1.04:capacity<=15?0.84:0.68;
 const startX=200-(columns-1)*stepX/2,startY=(intro?184:150)-(rows-1)*stepY/2;
 return <>{(digit||intro)&&<text x="200" y={digit?210:71} textAnchor="middle" fontSize={digit?120:60} fontWeight="700" fill="#657b62">{n}</text>}
 {!digit&&<g>{Array.from({length:n},(_,i)=><g key={i} data-count-item={numberItems[itemIndex-1].id} transform={`translate(${startX+(i%5)*stepX} ${startY+Math.floor(i/5)*stepY}) scale(${scale})`}><NumberObjectArt itemIndex={itemIndex}/></g>)}</g>}</>;
}
