export function ShapeArt({n,object=false}:{n:number;object?:boolean}){
 const outline=n===1?<circle cx="200" cy="150" r="85"/>:n===2?<path d="M200 55 295 240 H105Z"/>:n===3?<rect x="115" y="65" width="170" height="170"/>:n===4?<rect x="135" y="40" width="130" height="220"/>:n===5?<ellipse cx="200" cy="150" rx="105" ry="75"/>:n===6?<path d="m200 45 31 65 72 10-52 51 12 73-63-34-63 34 12-73-52-51 72-10Z"/>:n===7?<path d="M100 190 A100 100 0 0 1 300 190Z"/>:n===8?<path d="M200 40 280 150 200 260 120 150Z"/>:n===9?<path d="M90 65H310L270 245H130Z"/>:<path d="M200 250C175 225 85 160 100 100C115 40 175 45 200 90C225 45 285 40 300 100C315 160 225 225 200 250Z"/>;
 const colors=['#fdf6de','#eebc59','#9bcac1','#bd8358','#d4a25a','#e6b769','#ee7260','#e59554','#bd6947','#e6b769'];
 return <g fill={object?colors[n-1]:'#92aa90'} stroke="#65755d" strokeWidth="4" strokeLinejoin="round">
  {outline}
  {object&&<g fill="none" strokeWidth="3">
   {n===1&&<>
    <circle cx="200" cy="150" r="76" stroke="#5387a0" strokeWidth="5"/>
    <circle cx="200" cy="150" r="60" stroke="#d3c4a3" fill="#fffef2"/>
    <path d="M146 149A54 54 0 0 1 210 97" stroke="#e5dbc6" strokeWidth="6"/>
    {Array.from({length:16},(_,i)=><ellipse key={i} transform={`rotate(${i*22.5} 200 150)`} cx="200" cy="82" rx="5" ry="2" fill="#5387a0" stroke="none"/>)}
   </>}
   {n===2&&<>
    <path d="M116 233 200 67 284 233" stroke="#ffe4a2" strokeWidth="5"/>
    <path d="M200 107 252 212H148Z" stroke="#b07735" fill="#fff9eb"/>
    {Array.from({length:17},(_,i)=><path key={i} d={`M${120+i*10} 238v-${i%4?8:16}`} stroke="#725333"/>)}
   </>}
   {n===3&&<>
    <path d="M125 75H275V225H125Z" stroke="#fff" strokeDasharray="5 5"/>
    <path d="M139 66V234M261 66V234M116 89H284M116 211H284" stroke="#498f88" strokeWidth="9"/>
    <path d="M218 234 285 168V234Z" fill="#659891" stroke="none"/>
    <path d="M218 234 285 168 232 179Z" fill="#d1eade" stroke="#719f98"/>
   </>}
   {n===4&&<>
    <path d="M144 260V49H256V260M158 64H242V134H158ZM158 176H242V243H158Z" stroke="#875537" strokeWidth="6"/>
    <path d="M165 122V71H234M165 232V183H234" stroke="#a0623b" strokeWidth="7"/>
    <path d="M143 87v22M143 197v22" stroke="#5d5544" strokeWidth="7"/>
    <path d="M160 131H239V66M160 240H239V178" stroke="#e3ac79"/>
    <rect x="224" y="142" width="14" height="26" rx="5" fill="#75513d" stroke="none"/>
    <circle cx="231" cy="152" r="9" fill="#ffda77" stroke="#916331"/>
   </>}
   {n===5&&<>
    <ellipse cx="200" cy="150" rx="94" ry="64" fill="#add2db" stroke="#956734"/>
    <ellipse cx="200" cy="150" rx="88" ry="58" stroke="#dff3fb"/>
    <path d="M225 199Q267 187 276 156M115 119Q125 98 162 86" stroke="#fff1b7" strokeWidth="5" strokeLinecap="round"/>
    <path d="M142 180 209 103M166 183 218 123" stroke="white" opacity=".72" strokeWidth="12"/>
   </>}
   {(n===6||n===10)&&<>
    <g transform="translate(10 6) scale(.95)" stroke="#c7883d" strokeWidth="5">{outline}</g>
    <g transform="translate(30 22.5) scale(.85)" stroke="#fff0be" strokeWidth="6">{outline}</g>
    {[[185,136],[222,165],[176,177],[211,116],[201,195],[242,139],[156,140]].map(([x,y])=><path key={x} transform={`translate(${x} ${y}) rotate(${x})`} d="M-6 3Q-6-5 1-7Q9-1 5 5Q0 8-6 3" fill="#875030" stroke="none"/>)}
   </>}
   {n===7&&<>
    <path d="M111 188A89 89 0 0 1 289 188" stroke="#458355" strokeWidth="16"/>
    <path d="M123 188A77 77 0 0 1 277 188" stroke="#e5eeaa" strokeWidth="8"/>
    {[-60,-30,0,30,60].map(a=><path key={a} transform={`rotate(${a} 200 190)`} d="M200 141q-10-16 0-16t0 16" fill="#573a2f" stroke="none"/>)}
   </>}
   {n===8&&<>
    <path d="M200 42 278 150H200L122 150 200 258Z" fill="#64a4ac" stroke="none"/>
    <path d="M200 60L135 150 200 241 265 150Z" stroke="#ffe6ae" strokeDasharray="6 5"/>
    <path d="M200 40V260M120 150H280M200 260Q220 297 264 273T338 273"/>
    <circle cx="200" cy="150" r="6" fill="#ffe0a0"/>
    {[220,270,312].map((x,i)=><path key={x} transform={`translate(${x} ${[278,270,261][i]}) rotate(${i===1?-25:20})`} d="M-11-9 11 9V-9L-11 9Z" fill="#d55b48" stroke="none"/>)}
   </>}
   {n===9&&<>
    <path d="M91 67H309L301 103H99Z" fill="#e29464" stroke="#985535"/>
    <path d="M102 110H298M128 229H272" stroke="#9b4f33" strokeWidth="9"/>
    <path d="M294 116L268 224H250L276 116Z" fill="#a35336" stroke="none"/>
    <path d="M121 157H279M124 171H276" stroke="#f4c590" strokeWidth="5"/>
    <path d="M110 79H286M126 126 143 207" stroke="#f2b28c" strokeWidth="6"/>
   </>}
  </g>}
 </g>
}
