import type {ReactNode} from 'react';

export function Table({narrow}:{narrow:boolean}){
 const half=narrow?65:117;
 return <g transform="translate(200 0)">
  {[-1,1].map(side=><g key={side} transform={`scale(${side} 1) translate(${half-20} 0)`}>
   <path d="M-25 141H-11L-13 242H-23Z" fill="#94613f"/>
   <path d="M-10 146H10L7 260H-6Z" fill="#c68b54"/>
   <path d="M-10 146H-4L-2 260H-6Z" fill="#99603b"/>
   <path d="M3 167V248" stroke="#e7b375" strokeWidth="3"/>
  </g>)}
  <rect x={12-half} y="145" width={2*half-24} height="18" rx="3" fill="#aa683e"/>
  <path d={`M${-half} 137l13-16h${2*half-26}l13 16Z`} fill="#f1c58a"/>
  <rect x={-half} y="136" width={2*half} height="16" rx="5" fill="#d79858"/>
  <path d={`M${4-half} 138h${2*half-8}`} stroke="#ffe0a7" strokeWidth="3"/>
 </g>;
}

export function StorageBox({children}:{children?:ReactNode}){
 return <g strokeLinejoin="round">
  <path d="M85 138 110 88H290L315 138Z" fill="#eaba7d"/>
  <path d="M96 138 116 97H284L304 138Z" fill="#925937"/>
  <path d="M96 138 116 97V138M304 138 284 97V138" fill="#73452d"/>
  {children}
  <path d="M87 141H313L300 252Q299 263 289 263H111Q101 263 100 252Z" fill="#d69b5f"/>
  <path d="M91 157H309L308 169H92M100 248Q102 260 114 258H286Q296 258 300 248L298 258Q296 264 287 264H113Q100 264 100 248" fill="#b07347"/>
  <path d="M111 188Q133 184 147 187M229 239Q260 234 285 238M104 222H140M255 196H292" stroke="#efbc80" strokeWidth="3" fill="none" strokeLinecap="round"/>
  <rect x="81" y="135" width="238" height="24" rx="8" fill="#e4a55d"/>
  <path d="M90 139H310" stroke="#ffda93" strokeWidth="4" strokeLinecap="round"/>
  <rect x="162" y="194" width="76" height="21" rx="10" fill="#f1bd81"/>
  <rect x="162" y="190" width="76" height="21" rx="10" fill="#73452d"/>
  <path d="M167 202Q167 195 175 195H226" stroke="#573523" strokeWidth="4" fill="none"/>
 </g>;
}

export function Bookshelf(){
 return <g>
  <path d="M88 240V266H113L120 240M312 240V266H287L280 240" fill="#95613e"/>
  <rect x="78" y="60" width="244" height="190" rx="9" fill="#ca905b"/>
  <rect x="96" y="77" width="208" height="152" rx="3" fill="#976343"/>
  <path d="M106 91H304V229H106Z" fill="#ecd1a2"/>
  {['#548e80','#cc7153','#e3ad48','#62899f','#8b7491'].map((color,i)=>{
   const height=[123,108,133,116,124][i];
   return <g key={color} transform={`translate(${117+32*i} 228) rotate(${i===4?12:0})`}>
    <rect y={-height} width="30" height={height} rx="4" fill={color}/>
    <path d={`M5 ${5-height}V-5`} stroke="#fff" opacity=".28" strokeWidth="3"/>
    <path d={`M1 ${14-height}h28M1 -16h28M1 -10h28`} stroke="#ffe6b8" strokeWidth="3"/>
    <rect x="8" y={24-height} width="14" height="32" rx="3" fill="#fff1cc"/>
   </g>;
  })}
  <rect x="70" y="47" width="260" height="22" rx="6" fill="#dfa76c"/>
  <path d="M79 52H321M84 232H316" stroke="#ffcf91" strokeWidth="5" strokeLinecap="round"/>
 </g>;
}

export function Basket({children}:{children:ReactNode}){
 return <g>
  <ellipse cx="200" cy="164" rx="106" ry="26" fill="#466d60" stroke="#779b76" strokeWidth="8"/>
  {children}
  <path d="M94 164Q200 206 306 164L276 253Q200 276 124 253Z" fill="#629077"/>
  {[-3,-2,-1,0,1,2,3].map(i=><path key={i} d={`M${200+i*29} ${185-i*i*1.5}l${-i*8} ${76+i*i*.25}`} stroke="#a6bf86" strokeWidth="10"/>)}
  <path d="M109 201Q200 232 291 201M117 226Q200 255 283 226M126 251Q200 273 274 251" fill="none" stroke="#c9d698" strokeWidth="9"/>
  <path d="M94 164Q200 206 306 164" fill="none" stroke="#88ac77" strokeWidth="18" strokeLinecap="round"/>
  <path d="M94 160Q200 201 306 160" fill="none" stroke="#d5e7ac" strokeWidth="4" strokeLinecap="round"/>
 </g>;
}
