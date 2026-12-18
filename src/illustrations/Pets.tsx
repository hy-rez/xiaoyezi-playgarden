import {Eye} from './Details';

const milk='#fff9e9', ginger='#e79946', stripe='#ac542c', line='#634334';

function Muzzle({y}:{y:number}){
 return <g transform={`translate(200 ${y})`}>
  <path d="M-9 0Q0-5 9 0Q8 6 0 9Q-8 6-9 0" fill="#bb675f"/>
  <path d="M-4 1L1 .6" stroke="#ffc4ad" strokeWidth="2"/>
  <path d="M0 8V13Q-9 23-17 14M0 13Q9 23 17 14" fill="none" stroke={line} strokeWidth="2.8"/>
 </g>
}

export function Tabby(){
 return <g>
  <path d="M240 236C326 263 291 135 324 147" fill="none" stroke={ginger} strokeWidth="28"/>
  <path d="M276 221l23 12m-13-35 25 7m-18-30 26 6" fill="none" stroke={stripe} strokeWidth="10" strokeLinecap="butt"/>
  <path d="M307 155Q316 140 324 147" fill="none" stroke={milk} strokeWidth="24"/>
  <path d="M152 151C148 187 106 218 132 250Q159 270 249 259C301 253 268 182 237 156Z" fill={ginger}/>
  <path d="M241 171Q268 192 269 208Q242 196 241 171M250 204Q274 214 274 230Q254 223 250 204" fill={stripe}/>
  <path d="M141 186Q117 212 137 246L154 246 171 204M247 181Q285 215 249 248L223 248 208 207" fill="#c47738"/>
  <path d="M148 151L159 190 165 181 179 208 186 200 196 224 207 199 212 211 226 183 232 194 246 151" fill={milk}/>
  <path d="M148 162Q143 193 154 213L147 250H182L180 217 162 174M241 162Q251 196 237 217L243 250H208L211 211 226 171" fill={ginger}/>
  <path d="M149 193L169 204 150 202M153 212L174 222 153 220M241 193L219 206 240 201M237 214L216 225 238 222" fill={stripe}/>
  <path d="M183 224Q196 235 210 221L211 248H181Z" fill="#d9b284"/>
  {[166,224].map(x=><g key={x} transform={`translate(${x} 254)`}>
   <ellipse rx="25" ry="14" fill={milk}/>
   <path d="M-10 3l-1 8M0 4v9" stroke="#c9a17b" strokeWidth="2"/>
  </g>)}
  <g transform="translate(18 -3) scale(.91)">
  <path d="M120 112Q111 64 121 36Q134 34 169 70Q201 61 231 70Q269 31 280 36Q289 66 280 112C307 167 251 192 200 192S93 167 120 112Z" fill={ginger}/>
  {[1,-1].map(side=><g key={side} transform={`translate(${side===1?0:400} 0) scale(${side} 1)`}>
   <path d="M128 96Q121 73 126 49L158 79Z" fill="#f4b09b"/>
   <path d="M127 52Q126 68 144 81L136 79 140 88 129 85" fill="#cf7c63"/>
   <path d="M127 100L123 77 135 91 136 82 144 91 149 85 154 91" fill="#ffe2b9"/>
   <path d="M117 118L147 131 114 128ZM114 139L144 146 118 151ZM169 70L188 102 180 68Z" fill={stripe}/>
   <path d="M150 116Q163 99 182 114Q173 137 150 116" fill="#745238"/>
   <Eye x={166} y={116} r={10.5} iris="#8da955" pupil="vertical" mirrored={side===-1}/>
   <path d="M147 111Q162 102 180 111Q164 106 154 117Z" fill="#563425"/>
   <path d="M145 98Q155 88 168 93L158 94 159 97" fill="#ffda95"/>
  </g>)}
  <path d="M192 66H208L200 96Z" fill={stripe}/>
  <path d="M200 108Q193 136 165 137Q136 142 126 162Q150 192 200 192Q251 192 274 162Q263 142 235 137Q207 136 200 108" fill={milk}/>
  <path d="M141 161Q156 178 178 173Q201 190 222 173Q246 176 259 161Q232 199 200 191Q161 193 141 161" fill="#f3deb7"/>
  {[173,227].map(x=><g key={x} transform={`translate(${x} 148)`} fill="#a77b56">
   <circle r="1.9"/><circle cx="-4" cy="7" r="1.6"/><circle cx="5" cy="6" r="1.6"/>
  </g>)}
  <Muzzle y={141}/>
  <path d="M164 150Q126 142 89 142M165 158Q127 158 95 170M236 150Q274 142 297 141M235 158Q273 158 292 169" fill="none" stroke={line} strokeWidth="2.4"/>
 </g>
 </g>
}

export function Bunny(){
 const fur='#f6e4cb', shade='#dfbf9e';
 return <g>
  <path d="M258 206C274 178 313 205 298 225Q300 247 269 239Z" fill={milk}/>
  <path d="M149 173Q224 132 267 192Q298 252 238 262H154Q119 239 149 173" fill={fur}/>
  <path d="M203 249C192 198 242 173 264 209Q286 256 232 262L199 265Q181 258 203 249" fill={shade}/>
  <path d="M211 228Q222 188 252 207L240 209 254 218Q224 211 211 228M259 215Q271 238 246 246L251 240 238 241" fill="#f4d5ae"/>
  <path d="M144 184Q130 206 154 252H187L201 187" fill={milk}/>
  <path d="M196 204Q208 225 191 251M143 213L150 251M168 221L169 251" stroke={shade} fill="none" strokeWidth="4"/>
  {[150,187,233].map(x=><g key={x} transform={`translate(${x} 257)`}>
   <ellipse rx="22" ry="12" fill={milk}/>
   <path d="M-12 1v7M-3 2v8" stroke="#c9a17b" strokeWidth="2"/>
  </g>)}
  <g transform="translate(15 0) scale(.92)">
  <path d="M145 129C99 78 93 13 119 16C147 17 170 68 176 111M206 107C213 39 255 4 270 24C289 47 250 110 235 130" fill={fur}/>
  <path d="M153 110Q109 43 121 30Q141 31 163 106M217 107Q244 30 262 32Q273 52 226 112" fill="#ecaa9b"/>
  <path d="M124 36Q143 52 158 97M261 38Q239 55 224 99" stroke="#d68173" strokeWidth="4" fill="none"/>
  <path d="M129 59Q132 75 147 97M253 58L232 100" stroke="#fcd6bd" strokeWidth="3" fill="none"/>
  <path d="M190 91Q244 89 256 137C290 186 238 207 190 207S91 186 124 137Q135 89 190 91" fill={fur}/>
  <path d="M159 110Q178 96 209 103L200 106 210 110 194 110 199 116 180 109 174 113" fill="#fff5df"/>
  <path d="M190 114Q186 159 149 161Q116 167 128 190Q188 224 252 190Q264 167 231 161Q194 159 190 114" fill={milk}/>
  {[153,227].map(x=><g key={x}>
   <Eye x={x} y={145} r={9}/>
   <ellipse cx={x+(x<190?-10:10)} cy="165" rx="12" ry="6" fill="#edaf99"/>
  </g>)}
  <g transform="translate(-10 0)"><Muzzle y={161}/></g>
  <path d="M151 175 96 170M155 182 107 192M229 175 284 170M225 182 273 192" stroke="#966e56" strokeWidth="2" fill="none"/>
 </g>
 </g>
}

export function Puppy(){
 const coat='#b86a36',shade='#884323',ear='#663822';
 return <g>
  <path d="M256 245C334 255 350 192 318 172Q331 223 255 218" fill={coat}/>
  <path d="M318 172Q338 186 334 208L321 205 317 196Q321 187 318 172" fill={milk}/>
  <path d="M143 150C151 180 84 188 102 236Q111 265 167 252H242Q293 268 299 227Q304 196 269 185L255 146Z" fill={shade}/>
  <path d="M153 135Q116 173 142 216L141 256H259L257 220Q285 171 242 136" fill={coat}/>
  <path d="M156 160L166 195 173 187 185 218 192 211 203 237 218 207 222 213 241 165" fill={milk}/>
  {[1,-1].map(side=><g key={side} transform={side===1?undefined:'translate(400) scale(-1 1)'}>
   <path d="M104 237Q117 225 142 239L150 253Q101 267 104 237" fill="#e5b486"/>
   <path d="M139 183Q130 198 145 222L139 250H176L178 218 170 196" fill="#d48440"/>
   <path d="M145 224L158 230 165 223 177 228 182 257Q182 272 132 266Q120 258 143 244" fill={milk}/>
   <path d="M131 256Q152 249 173 260L169 262 178 264Q148 271 132 265" fill="#efdcbc"/>
   <path d="M145 255Q139 257 140 265M158 257L157 266" stroke="#bd9268" strokeWidth="2.3" fill="none"/>
   <path d="M128 201Q109 208 112 226L119 218 127 214M162 188L170 218 166 214 167 221" fill="#edab69"/>
   <path d="M151 61C113 54 105 90 91 124Q74 168 111 178Q136 180 149 136L172 74" fill={ear}/>
   <path d="M143 70Q116 72 114 108L108 101 102 138 116 117 115 133Q127 116 143 70" fill="#98542d"/>
   <path d="M99 150Q104 167 121 165M109 146L114 153" stroke="#af643c" strokeWidth="3" fill="none"/>
  </g>)}
  <path d="M132 106C136 29 260 23 268 106Q271 127 265 147Q246 184 201 184Q143 181 132 145Q127 131 132 106" fill={coat}/>
  <path d="M191 46Q201 69 186 101L191 96 173 134H226L210 94 216 101Q201 70 210 45" fill={milk}/>
  <path d="M151 93Q160 78 178 90L175 94Q165 89 151 93M249 93Q240 78 222 90L225 94Q235 89 249 93" fill="#f4b871"/>
  <Eye x={166} y={107} r={9}/><Eye x={234} y={107} r={9}/>
  <path d="M170 151Q175 188 201 190Q228 186 232 151" fill="#492d29"/>
  <path d="M185 168Q200 160 215 168C219 209 181 209 185 168" fill="#e88984"/>
  <path d="M200 169V184" stroke="#bb5256" strokeWidth="2.5"/>
  <path d="M200 158C161 186 139 137 175 126Q200 111 225 126C261 137 239 186 200 158" fill={milk}/>
  <path d="M174 145l3 1m-8 6 3 1m8 0 2 1M226 145l-3 1m8 6-3 1m-8 0-2 1" stroke="#b88152" strokeWidth="2.8"/>
  <path d="M182 133C180 119 220 119 218 133Q217 145 200 150Q183 145 182 133" fill="#312c29"/>
  <path d="M190 130Q195 127 202 128" stroke="#998479" strokeWidth="3" fill="none"/>
  <path d="M200 148V158" stroke={line} strokeWidth="3"/>
 </g>
}
