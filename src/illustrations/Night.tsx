import {Fir} from './Fir';
export function Night({scene}:{scene:string}){
 const moon=scene==='moon';
 return <>
  {[[62,94],[135,47],[223,42],[333,130],[103,151],[307,178]].map(([x,y],i)=>
   <path key={x} transform={`translate(${x} ${y}) scale(${i%2?.65:1})`} d="M0-12 3-3 11 0 3 3 0 12-3 3-11 0-3-3Z" fill="#ffe7a7"/>)}
  <g transform={moon?'translate(190 123)':'translate(294 68) scale(.54)'}>
   <circle r="102" fill="#ffedaa" opacity=".05"/>
   <circle r="85" fill="#ffeeb1" opacity=".07"/>
   <path d="M17-71A73 73 0 1 0 72 31A69 69 0 0 1 17-71" fill="#f9de93"/>
   <path d="M-24-51Q-58-37-57 3" fill="none" stroke="#fff0bc" strokeWidth="7" strokeLinecap="round"/>
  </g>
  <path d="M0 224Q75 145 148 198Q204 232 268 182Q344 134 400 175V300H0Z" fill="#395764"/>
  <path d={scene==='hill'?'M0 242Q95 12 268 227L400 300H0Z':'M0 250Q90 151 260 249V300H0Z'} fill="#526d68"/>
  <path d="M0 290Q104 280 218 217Q324 161 400 229V300H0Z" fill="#748568"/>
  {scene==='hill'&&<>
   <path d="M120 300Q252 227 111 127Q266 218 186 300" fill="#b6af84"/>
   <g transform="translate(64 173) scale(.37)"><Fir x={0}/></g>
   <g transform="translate(256 210) scale(.31)"><Fir x={0}/></g>
   <g transform="translate(319 197) scale(.44)"><Fir x={0}/></g>
  </>}
  {scene==='pond'&&<>
   <ellipse cx="210" cy="250" rx="169" ry="40" fill="#759ea2"/>
   <ellipse cx="210" cy="253" rx="154" ry="31" fill="#548694"/>
   <path d="M124 241q19 5 41 0m-22 20q20 5 35 0m35-11h19m85 8h20" stroke="#acd3c6" strokeWidth="3" strokeLinecap="round" fill="none"/>
   <path d="M252 227h44m-64 13h86m-60 14h37m-21 12h25" stroke="#eed99e" strokeWidth="5" strokeLinecap="round"/>
   <path d="M98 246q-47-97-41-90M101 252q-1-87 13-103M84 253q-31-36-52-33" stroke="#435f48" strokeWidth="5" fill="none"/>
   <path d="M113 152l-4 21M58 156l9 20" stroke="#ae784f" strokeWidth="12" strokeLinecap="round"/>
  </>}
  {scene==='home'&&<>
   <path d="M123 300Q120 280 145 262H163Q143 277 184 300" fill="#c2b383"/>
   <path d="M103 170 180 105 257 170V265H103Z" fill="#d6b98b"/>
   <path d="M219 147V97H241V157" fill="#a26c50"/>
   <path d="M103 170 180 105 257 170V189L180 127 103 189Z" fill="#996648"/>
   <path d="M215 99H245" stroke="#d18c65" strokeWidth="9"/>
   <circle cx="180" cy="154" r="13" fill="#ffde83" stroke="#9f654b" strokeWidth="5"/>
   <path d="M83 179 180 95 277 179" fill="none" stroke="#bd7458" strokeWidth="19" strokeLinejoin="round"/>
   <path d="M127 265V210a22 22 0 0 1 44 0V265" fill="#705348"/>
   <circle cx="161" cy="234" r="4" fill="#ffdc88"/>
   <circle cx="215" cy="209" r="39" fill="#ffeb91" opacity=".3"/>
   <rect x="193" y="188" width="44" height="42" fill="#ffe59c" stroke="#996343" strokeWidth="5"/>
   <path d="M215 188V230M193 209H237" stroke="#926748" strokeWidth="4"/>
   <path d="M186 234H244" stroke="#b37652" strokeWidth="7" strokeLinecap="round"/>
   <path d="M57 267Q48 237 78 242Q98 209 118 246L123 267ZM234 267Q234 240 252 242Q278 210 292 241Q315 237 311 267Z" fill="#375952"/>
  </>}
 </>
}
