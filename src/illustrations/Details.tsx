export const animalInk='#272f2b';
type EyeProps={
 x:number;
 y:number;
 r?:number;
 iris?:string;
 pupil?:'round'|'vertical'|'horizontal';
 mirrored?:boolean;
};

export function Eye({x,y,r=5.4,iris='#885b38',pupil='round',mirrored=false}:EyeProps){
 // Counter the enclosing face reflection so both catchlights face upper left.
 const wide=pupil==='horizontal';
 return <g transform={`translate(${x} ${y}) scale(${mirrored?-r:r} ${wide?r*.81:r})`} stroke="none">
  <ellipse rx={wide?1.42:1.12} ry="1.1" fill={animalInk}/>
  <ellipse rx={wide?1.24:.96} ry=".95" fill={iris}/>
  {r>=5&&<path d="M-.85 .15Q0 .96 .85 .15Q.62 1 -.06 .94Q-.75 .86-.85 .15" fill="#ffe6a5" opacity=".45"/>}
  <ellipse rx={wide?1.02:pupil==='vertical' ? .46 : .74} ry={wide ? .56 : .86} cy="-.07" fill="#202120"/>
  <circle cx="-.31" cy="-.41" r=".31" fill="#fffdf4"/>
  {r>=6&&<circle cx=".34" cy=".22" r=".13" fill="#fff1cf" opacity=".85"/>}
 </g>
}

export function Hoof({x,y,width=14,color='#655c50',split=true}:{x:number;y:number;width?:number;color?:string;split?:boolean}){
 return <g transform={`translate(${x} ${y}) scale(${width/16} 1)`}>
  <path d={split?'M-7-8Q0-11 7-8L9 0Q5 3 0 1Q-4 3-9 0Z':'M-7-9Q-1-7 6-10L12-1Q9 3-9 0Z'} fill={color}/>
  <path d={split?'M-6-6L-7-2M3-6L4-3':'M-4-5Q1-3 7-5'} stroke="#f6dcc0" strokeOpacity=".48" strokeWidth="1.6" fill="none"/>
  {split&&<path d="M0-6L2 2H-2Z" fill="#35291e"/>}
 </g>
}

export function FrontLegs({fill,shade,hoof='#6a6253'}:{fill:string;shade:string;hoof?:string}){
 return <g>
 <path d="M150 200L134 221 136 250H150L165 211M235 211L250 250H264L266 221 250 200" fill={shade}/>
 <Hoof x={143} y={257} width={12} color={hoof}/><Hoof x={257} y={257} width={12} color={hoof}/>
 <path d="M163 215 Q157 233 162 261 Q169 269 177 261 L183 218Z M218 218 L224 261 Q232 269 239 261 Q243 233 236 215Z" fill={fill}/>
 <Hoof x={170} y={265} width={16} color={hoof}/><Hoof x={232} y={265} width={16} color={hoof}/>
 </g>;
}
