export function Night({scene}:{scene:string}){
 const moon=scene==='moon';
 return <>
  {[[62,94],[135,47],[223,42],[333,130],[103,151],[307,178]].map(([x,y],i)=>
   <path key={x} transform={`translate(${x} ${y}) scale(${i%2?.65:1})`} d="M0-12 3-3 11 0 3 3 0 12-3 3-11 0-3-3Z" fill="#ffe7a7"/>)}
  <g transform={moon?'translate(190 123)':'translate(294 68) scale(.54)'}>
   <path d="M17-71A73 73 0 1 0 72 31A69 69 0 0 1 17-71" fill="#f9de93"/>
   <path d="M-24-51Q-58-37-57 3" fill="none" stroke="#fff0bc" strokeWidth="7" strokeLinecap="round"/>
  </g>
  <path d={scene==='hill'?'M0 242Q95 12 268 227L400 300H0Z':'M0 250Q90 151 260 249V300H0Z'} fill="#526d68"/>
  <path d="M0 290Q104 280 218 217Q324 161 400 229V300H0Z" fill="#748568"/>
  {scene==='hill'&&<>
   <path d="M120 300Q252 227 111 127Q266 218 186 300" fill="#b6af84"/>
   {[66,259,317].map((x,i)=><path key={x} transform={`translate(${x} ${[163,205,194][i]})`} d="M-4 6V-6H-25L-12-31H-20L0-75 20-31H12L25-6H4V6Z" fill="#324e47"/>)}
  </>}
  {scene==='pond'&&<>
   <ellipse cx="210" cy="250" rx="169" ry="40" fill="#759ea2"/>
   <path d="M252 227h44m-64 13h86m-60 14h37m-21 12h25" stroke="#eed99e" strokeWidth="5" strokeLinecap="round"/>
   <path d="M98 246q-47-97-41-90M101 252q-1-87 13-103M84 253q-31-36-52-33" stroke="#435f48" strokeWidth="5" fill="none"/>
   <path d="M113 152l-4 21M58 156l9 20" stroke="#ae784f" strokeWidth="12" strokeLinecap="round"/>
  </>}
  {scene==='home'&&<>
   <path d="M103 170 180 105 257 170V265H103Z" fill="#d6b98b"/>
   <path d="M219 147V97H241V157" fill="#a26c50"/>
   <path d="M83 179 180 95 277 179" fill="none" stroke="#bd7458" strokeWidth="19" strokeLinejoin="round"/>
   <path d="M127 265V210a22 22 0 0 1 44 0V265" fill="#705348"/>
   <circle cx="161" cy="234" r="4" fill="#ffdc88"/>
   <rect x="193" y="188" width="44" height="42" fill="#ffe59c"/>
   <path d="M215 188V230M193 209H237" stroke="#926748" strokeWidth="4"/>
  </>}
 </>
}
