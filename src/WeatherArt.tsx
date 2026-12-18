function Sun(){
 return <g transform="translate(105 83)" strokeLinecap="round">
  <circle r="29" fill="#ffc442"/>
  <path d="M-20 1Q-19-14-6-19" stroke="#ffec95" strokeWidth="5" fill="none"/>
  {Array.from({length:12},(_,i)=><path key={i} d="M0-35V-42" transform={`rotate(${i*30})`} stroke="#ed992a" strokeWidth="5"/>)}
 </g>;
}

function Cloud({x=185,y=79,scale=1}:{x?:number;y?:number;scale?:number}){
 return <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <path d="M-42 20A20 20 0 0 1-39-20A32 32 0 0 1 22-24Q46-29 49-9A15 15 0 0 1 47 20Z" fill="#f9fcff"/>
  <path d="M-61 4Q-43 17-25 7Q-5 19 18 7Q42 15 61 2Q62 20 44 20H-43Q-59 20-61 4" fill="#d6e6ed"/>
 </g>;
}

function Tree({season=1,wind=false}:{season?:number;wind?:boolean}){
 const spring=season===0,autumn=season===2,winter=season===3;
 const colors=spring?['#83b953','#b1d56d','#95c455']:autumn?['#d86b39','#ef9635','#f7be42']:['#38845d','#55a258','#78b954'];
 return <g transform={`translate(249 236)${wind?' rotate(12)':''}`}>
  <ellipse cy="1" rx="39" ry="7" fill={winter?'#fff':'#6e8953'} opacity={winter?1:.36}/>
  <path d="M-21 2Q-5-12-8-58L-3-116H3L7-60Q5-9 22 2Z" fill="#94603d"/>
  <path d="M-8-6Q-2-22-3-48" fill="none" stroke="#d1995f" strokeWidth="4"/>
  <g fill="none" stroke="#875737" strokeLinecap="round">
   <path d="M0-50Q-30-70-41-102M0-68Q30-80 41-112M0-89L-19-122M0-95L13-137" strokeWidth="6"/>
   <path d="M-28-78L-55-84M-33-87L-30-111M23-84L52-89M29-92L24-120M-12-110L-11-135M9-123L33-136" strokeWidth="3.5"/>
  </g>
  {winter?<path d="M-54-87L-30-81M23-87L49-92M13-128L30-138M-43-103L-36-91" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round"/>:
   [[-43,-93],[34,-100],[-15,-122],[14,-135],[-7,-86],[40,-78],[-34,-69]].map(([x,y],i)=>
    <g key={i} transform={`translate(${x} ${y}) scale(${spring ? .63 : 1})`}>
     <path d="M-26 3Q-36-13-19-18Q-9-35 9-25Q30-26 28-7Q42 9 21 18Q11 32-8 21Q-32 24-26 3" fill={colors[i%3]}/>
     <path d="M-25 6Q-9 14-3 6Q11 13 31-3Q36 11 21 18Q11 32-8 21Q-30 23-25 6" fill="#633618" opacity=".14"/>
     <path d="M-18-6Q-18-18-6-16Q-7-7-18-6M-2-12Q5-23 13-15Q7-8-2-12" fill="#fffaad" opacity=".65"/>
     {spring&&<g transform="translate(11 -1) scale(1.35)"><Blossom/></g>}
    </g>)}
  {autumn&&<path d="M-55-6q13-14 25-1q-14 10-25 1M26 4q12-13 23-2q-11 10-23 2M-53-39q16-7 16 10q-15 0-16-10M49-36q11-15 19-7q-4 13-19 7" fill="#d96b31"/>}
 </g>;
}
function Blossom(){
 return <>{[0,72,144,216,288].map(a=><ellipse key={a} cy="-5" rx="3.5" ry="5" transform={`rotate(${a})`} fill="#ffadc1"/>)}<circle r="3.3" fill="#f39e33"/></>;
}
function Flower({x,y}:{x:number;y:number}){
 return <g transform={`translate(${x} ${y})`}><path d="M0 0v20M0 17q0-8 10-8q0 8-10 8" stroke="#61944a" fill="#61944a" strokeWidth="2.5"/><Blossom/></g>;
}
function Snow(){
 return <g stroke="#fff" fill="none" strokeWidth="2.8" strokeLinecap="round">
  {[[82,142,1],[141,166,.8],[182,123,.95],[322,146,1.1],[106,198,.65],[306,197,.74]].map(([x,y,size])=>
   <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
    {[0,60,120].map(a=><path key={a} transform={`rotate(${a})`} d="M0-12V12M-4-10L0-6 4-10M-4 10L0 6 4 10"/>)}
   </g>)}
 </g>;
}
export function WeatherArt({index,season=false}:{index:number;season?:boolean}){
 const fog=!season&&index===5,rain=!season&&index===2,snow=index===3,wind=!season&&index===4;
 return <g>
 <rect x="32" y="35" width="336" height="235" rx="22" fill={fog?'#dce1d8':snow?'#9ebacc':rain?'#acc3cd':wind?'#cbe0e2':'#cbe6ef'}/>
 <path d="M32 206Q92 146 170 195Q255 142 368 194V226H32Z" fill={snow?'#d6e6f0':fog?'#cad5cf':season&&index===2?'#e3ba73':'#90b9a0'} opacity=".72"/>
 <path d="M32 221Q123 185 209 221Q295 190 368 220V249Q368 270 345 270H55Q32 270 32 249Z" fill={snow?'#eeeee1':season&&index===2?'#d4d7b4':'#c9d7b7'}/>
 <path d="M67 270Q92 224 166 217Q113 236 109 270Z" fill={snow?'#e0e2d2':'#efe0be'}/>
 {(season&&index<3)||(!season&&index===0)?<Sun/>:null}
 {(!season&&(index===1||rain||snow))&&<><Cloud x={142} y={86} scale={.86}/><Cloud x={266} y={100} scale={.85}/></>}
 <g opacity={fog ? .45 : 1}><Tree season={season?index:snow?3:1} wind={wind}/></g>
 {season&&index===0&&<><Flower x={93} y={227}/><Flower x={151} y={244}/><Flower x={192} y={229}/></>}
 {rain&&<><g stroke="#397eaa" strokeWidth="5" strokeLinecap="round">{[[85,135],[131,148],[166,130],[162,183],[70,180],[332,152],[111,191]].map(([x,y])=><path key={x} d={`M${x} ${y}l-7 16`}/>)}</g><ellipse cx="154" cy="247" rx="42" ry="8" fill="#72aabf"/><path d="M130 246q14 5 28 0m9-2h12" fill="none" stroke="#ebf6ff" strokeWidth="3"/></>}
 {snow&&<Snow/>}
 {wind&&<><path d="M65 106H137q20 0 20-10q0-10-12-8M60 130H155q20 0 20 12q0 10-13 7M87 155H143" stroke="#638d98" strokeWidth="5" fill="none" strokeLinecap="round"/><path d="M90 192q18-16 26-2q-17 12-26 2M153 179q15-13 20-1q-14 10-20 1" fill="#b9b786" transform="rotate(-12 120 185)"/></>}
 {fog&&<g fill="#f9fafa" opacity=".76">
  <path d="M42 117Q92 91 186 105T357 98Q314 131 214 120T42 117"/>
  <path d="M47 161Q110 133 199 151T355 141Q338 170 213 168T47 161"/>
  <path d="M43 203Q87 171 162 189T360 179Q320 213 218 208T43 203"/>
  <path d="M53 238Q108 210 189 226T340 220Q283 249 196 241T53 238"/>
 </g>}
 </g>;
}
export function WeatherGear({coat=false}:{coat?:boolean}){
 return <g transform="translate(200 151) scale(2.6)" strokeLinejoin="round" strokeLinecap="round">
  {coat?<>
   <path d="M-16-29C-29-53 29-53 16-29L0-17Z" fill="#873d30" stroke="#d66d42" strokeWidth="5"/>
   {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
    <path d="M14-29Q28-28 31-16L42 20L27 25L15-3Z" fill="#ce5d37" stroke="#a9452e"/>
    <path d="M28 25L41 21L43 27L30 31Z" fill="#894037"/>
    <path d="M23-9L32-12M26 2L35-1M29 13L38 10" fill="none" stroke="#ac4b2e" strokeWidth="1.6"/>
   </g>)}
   <rect x="-23" y="-27" width="46" height="68" rx="7" fill="#ed8047" stroke="#b74f32" strokeWidth="1.4"/>
   {[-12,1,14,27].map(y=><g key={y}><path d={`M-22 ${y}q11 3 22 0q11 3 22 0`} stroke="#c95c37" strokeWidth="2" fill="none"/><path d={`M-18 ${y+5}h11`} stroke="#ffae6a" strokeWidth="2"/></g>)}
   <path d="M-20-29L-15-37 0-26 15-37 20-29 8-17 0-23-8-17Z" fill="#ffdfab"/>
   <path d="M0-24V40M-19 12L-9 22M19 12L9 22" stroke="#923d2c" strokeWidth="3"/>
   <path d="M0-20V38" stroke="#ffe1b2" strokeWidth="1.2"/>
   <rect x="-2.5" y="-22" width="5" height="8" rx="1" fill="#ffd677"/>
  </>:<>
   <path d="M-31-31H31L38 29H6L0 5-6 29H-38Z" fill="#518eba" stroke="#315f89" strokeWidth="1.6"/>
   <path d="M-31-31H31V-22H-31Z" fill="#336795"/>
   <path d="M-31-18Q-27-8-16-8M31-18Q27-8 16-8M-36 22H-6M6 22H36" fill="none" stroke="#bee3e8" strokeWidth="2.4"/>
   <path d="M0-21V4" stroke="#31678d" strokeWidth="2"/>
   <path d="M0-22C-19-33-13-12 0-22C15-32 17-14 0-22L-5-10M0-22L5-13" stroke="#fff0c2" strokeWidth="2" fill="none"/>
  </>}
 </g>;
}
