import {Fir} from './illustrations/Fir';
import {Table,StorageBox} from './illustrations/Furniture';
import {NumberObjectArt} from './NumberObjectArt';

function Ball({x,y,inside=false}:{x:number;y:number;inside?:boolean}){
 return <g transform={`translate(${x} ${y}) scale(1.16)`}>
  {!inside&&<ellipse cx="2" cy="24" rx="22" ry="3.5" fill="#574231" opacity=".22"/>}
  <NumberObjectArt itemIndex={13}/>
 </g>;
}

export function PositionArt({position}:{position:number}){
 if(position>=6||position<2)return <>
  <Table narrow={position>=6}/>
  <Ball x={position===6?80:position===7?320:200} y={position===0?103:231}/>
 </>;
 if(position<4)return <>
  <g transform="translate(-20 0)"><StorageBox>{position===2&&<Ball x={200} y={119} inside/>}</StorageBox></g>
  {position===3&&<Ball x={339} y={234}/>}
 </>;
 return <>
  {position===5&&<Ball x={231} y={233}/>}
  <g transform="translate(0 265)"><Fir x={210}/></g>
  {position===4&&<Ball x={211} y={239}/>}
 </>;
}
