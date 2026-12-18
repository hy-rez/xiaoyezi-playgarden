import {Boar} from './Boar';
import {Eye,Hoof} from './Details';

export const hoofedNames=['horse','zebra','donkey','giraffe','boar'] as const;
export type HoofedName=typeof hoofedNames[number];

const coats={
 horse:['#b66a39','#804126','#512e23','#e6b078'],
 donkey:['#a49b8d','#746e66','#4b453f','#f6e9cf'],
 zebra:['#fff9eb','#c6c1b5','#353438','#615955'],
 giraffe:['#efb652','#c38738','#804328','#ffe1a4'],
};

// The hock bends back below the stifle. The front cannon stays nearly vertical.
function Legs({near,fill,split}:{near:boolean;fill:string;split:boolean}){
 return near?<g fill={fill}>
  <path d="M101 145Q81 161 102 193L94 216Q91 221 96 229L100 260H113L110 225Q112 213 134 194Q156 181 143 155Z"/>
  <path d="M211 151Q203 165 213 183L218 208Q215 215 219 222L216 252L219 261H232L229 250L232 221Q236 215 233 208L244 167Z"/>
  <Hoof x={108} y={267} width={18} split={split}/><Hoof x={226} y={267} width={18} split={split}/>
 </g>:<g fill={fill}>
  <path d="M120 164L146 201L138 221L157 251H170L153 219L168 187L161 158Z"/>
  <path d="M222 158L249 210L266 251H279L265 207L255 159Z"/>
  <Hoof x={165} y={258} width={17} split={split}/><Hoof x={274} y={258} width={17} split={split}/>
 </g>;
}

export function HoofedAnimal({name}:{name:HoofedName}){
 if(name==='boar')return <Boar/>;
 const [coat,shade,mane,muzzle]=coats[name];
 const tall=name==='giraffe',zebra=name==='zebra',horse=name==='horse',donkey=name==='donkey';
 return <g>
  {horse?<g>
   <path d="M112 131C46 112 75 205 32 224L51 221 45 233Q82 223 81 188L85 198Q80 153 111 148" fill={mane}/>
   <path d="M97 136C65 147 82 204 50 218M85 136Q65 145 62 182" fill="none" stroke="#926047" strokeWidth="3"/>
  </g>:<g>
   <path d="M112 138Q81 135 73 187L62 212" stroke={shade} strokeWidth="6" fill="none"/>
   <path d="M70 198Q50 205 47 231L55 224 53 235Q75 220 70 198" fill={mane}/>
  </g>}
  <Legs near={false} fill={shade} split={tall}/>
  {tall?<path d="M211 133L219 109 217 99 225 91 222 77 231 70 231 57 240 47 253 51 235 138" fill={mane}/>:
   <path d={horse?'M214 125L185 138Q197 132 198 108L186 119Q203 62 264 64L274 83 231 125Z':'M201 126L195 108 204 109 202 96 210 97 211 83 219 85 225 68 231 72 242 57 267 66 271 86Z'} fill={mane}/>}
  <path d={tall?
   'M94 163C96 132 118 126 155 129L209 120Q221 100 238 54Q243 31 276 41L306 59Q327 76 303 84Q288 88 266 73L260 156Q258 193 225 193Q169 181 132 191Q95 203 94 163':
   'M94 163C90 130 114 115 147 121Q183 130 207 116Q233 67 261 67Q286 61 301 93L334 126Q342 146 321 149L278 126Q265 127 258 115L260 156Q257 200 207 197Q173 197 144 185Q103 198 94 163'} fill={coat}/>
  <path d="M119 175Q157 168 188 181Q218 194 243 179Q223 208 148 185L119 191Z" fill={shade} opacity=".58"/>
  <Legs near fill={coat} split={tall}/>
  <path d="M119 141Q151 145 141 178L128 194Q138 170 119 141M234 124Q207 139 224 191Q192 159 234 124" fill={shade} opacity=".55"/>
  <path d="M104 154Q109 130 134 133M100 218L105 222M221 214L228 216" stroke="#fff0cd" opacity=".55" strokeWidth="3" fill="none"/>
  {tall?<g>
   <path d="M252 48L249 22M268 44L274 22" stroke={shade} strokeWidth="7"/>
   <circle cx="249" cy="21" r="6" fill={mane}/><circle cx="274" cy="21" r="6" fill={mane}/>
   <path d="M247 48Q210 24 219 47Q231 60 247 55M278 44Q302 24 303 38Q301 49 287 50" fill={coat}/>
   <path d="M224 42L239 50M288 44L297 38" stroke={shade} strokeWidth="3"/>
   {[[113,152],[131,137],[153,149],[178,139],[201,155],[223,135],[239,109],[246,79],[248,149],[125,172],[167,173],[188,165],[225,174],[111,192],[231,194]].map(([x,y],i)=>
    <path key={x} transform={`translate(${x} ${y}) rotate(${i*41})`} d="M-10-4L-3-10 8-7 10 3 4 10-8 7Z" fill={mane}/>)}
   <path d="M284 64Q300 55 313 65Q320 83 300 84L282 78" fill={muzzle}/>
  </g>:<>
   <path d={donkey?'M249 80C199 9 235-15 263 68M266 68C277 4 311 0 282 81':'M248 77L241 44Q257 46 266 69M268 69Q279 47 288 49L282 81'} fill={coat}/>
   <path d={donkey?'M250 64Q217 0 258 65M273 66Q297 2 280 68':'M249 54L261 70 254 69M276 69L284 56 280 72'} fill="#c88671"/>
   {horse&&<>
    <path d="M207 124Q218 72 263 63Q284 60 298 85L276 74 279 82 256 75Q240 87 226 120L224 105Z" fill={mane}/>
    <path d="M213 100Q231 72 255 69M233 96L246 81M266 68L284 76" fill="none" stroke="#986146" strokeWidth="3"/>
    <path d="M282 80L291 84 322 124 309 127Z" fill="#fff2d7"/>
   </>}
   {donkey&&<path d="M112 131Q139 121 168 132L203 127 197 119 210 117 218 131 212 168 205 134Z" fill={mane}/>}
   {zebra&&<g fill={mane}>
    <path d="M98 141L111 130Q135 128 147 161Q118 136 98 141M94 162L94 150Q125 145 139 171Q112 155 94 162M98 172Q118 162 135 180L103 184ZM125 121L139 120Q156 137 159 182Q147 139 125 121"/>
    {[150,172,194].map(x=><path key={x} transform={`translate(${x} 0)`} d="M0 123L13 123Q25 151 11 193Q16 151 0 123"/>)}
    <path d="M208 115L216 102 257 139 259 157ZM223 93L232 85 254 122ZM242 75L252 71 268 113ZM261 69L271 68 275 91ZM208 132L240 173 224 167 215 189ZM279 76L288 81 295 107Z"/>
    <path d="M265 114L278 124 286 129 277 124ZM291 92L295 94 302 122 296 117ZM305 108L311 112 313 118 308 119Z"/>
    <path d="M107 198l14 4M104 210l8 3M101 229l7 2M219 196l15 3M221 210l10 1M221 227l7 2" stroke={mane} strokeWidth="6"/>
   </g>}
   <path d="M304 118Q323 109 335 129Q340 145 321 148L298 135Z" fill={muzzle}/>
  </>}
  <path d={tall?'M266 50l-6-6M270 50l-2-7M274 52l2-5':'M257 104Q257 121 274 121'} fill="none" stroke={shade} strokeWidth="2"/>
  <g transform={tall?'translate(267 55)':'translate(280 96)'}>
   <path d="M-9-6Q0-13 10-4M29 35Q40 43 50 38" stroke="#5b4539" strokeWidth="2" fill="none" transform={tall?'scale(.85 .59)':undefined}/>
   <Eye x={0} y={0} r={5.6}/>
   <path d={tall?'M34 11Q39 6 44 11':'M39 31Q44 24 51 29'} stroke="#fff5db" strokeWidth="2" opacity=".7" fill="none"/>
   <ellipse cx={tall?40:46} cy={tall?13:32} rx="4" ry="3" fill="#332d27"/>
  </g>
 </g>
}
