import {Eye} from './Details';

export function Tiger(){
 const coat='#e3913e', ink='#493a30', white='#fff5df';
 const tail='M246 231C335 267 355 168 310 183';
 return <g>
  <path d={tail} stroke={coat} strokeWidth="21" fill="none"/>
  <path d={tail} pathLength="100" strokeDasharray="0 21 7 11 7 11 7 11 7 8 10 1" stroke={ink} strokeWidth="21" fill="none" strokeLinecap="butt"/>
  <path d="M127 251Q91 246 107 208Q118 185 142 192H258Q282 185 293 208Q309 246 273 251Z" fill="#c77932"/>
  <path d="M136 243Q108 194 138 140H262Q292 194 264 243Z" fill={coat}/>
  <path d="M130 163L171 175 126 178M270 163L229 175 274 178" fill={ink}/>
  <path d="M158 145L165 208 177 199 181 232 190 226 200 246 210 226 219 232 223 199 235 208 242 145" fill={white}/>
  {[1,-1].map(side=><g key={side} transform={side===1?'':'translate(400) scale(-1 1)'}>
   <path d="M132 179Q122 205 138 216L130 252H183L176 208 166 171" fill={coat}/>
   <path d="M113 200Q131 200 135 216L107 209ZM105 219L131 230 104 229ZM134 201L167 215 134 212ZM133 222L160 235 132 232Z" fill={ink}/>
   <ellipse cx="156" cy="253" rx="31" ry="15" fill={white}/>
   <path d="M143 253q-4 4-3 11m16-9-1 12" stroke="#ae8765" strokeWidth="2" fill="none"/>
  </g>)}
  <g transform="translate(24 -4) scale(.88)">
  {[1,-1].map(side=><g key={side} transform={side===1?undefined:"translate(400) scale(-1 1)"}>
   <circle cx="135" cy="80" r="29" fill={ink}/><circle cx="135" cy="80" r="17" fill={white}/>
  </g>)}
  <path d="M200 53Q127 50 114 121L101 146 115 142 106 169 120 165Q142 211 200 210Q258 211 280 165L294 169 285 142 299 146 286 121Q273 50 200 53" fill={coat}/>
  <path d="M185 197Q200 220 215 197" fill={white}/>
  {[1,-1].map(side=><g key={side} transform={side===1?'':'translate(400) scale(-1 1)'}>
   <path d="M113 141Q140 164 164 145L200 159V197Q133 216 113 141" fill={white}/>
   <path d="M120 101L153 118 116 111ZM112 125L152 143 108 135ZM117 152L153 168 123 166ZM137 182L164 185 147 192ZM154 63L184 100 169 60Z" fill={ink}/>
   <path d="M145 116Q171 99 187 128Q165 117 145 116" fill={white}/>
   <path d="M146 123Q160 118 180 130L186 141 175 136 163 140Z" fill={ink}/>
   <Eye x={167} y={132} r={9} iris="#e9a333" mirrored={side===-1}/>
   <path d="M121 138L149 150 134 150 145 158 125 154" fill="#f3cc93"/>
   <path d="M159 168 94 158M160 178 97 188" stroke={ink} strokeWidth="2" fill="none"/>
   <circle cx="172" cy="168" r="2" fill={ink}/><circle cx="180" cy="175" r="2" fill={ink}/>
  </g>)}
  <path d="M192 53H208L200 109ZM185 153Q200 148 215 153L200 167Z" fill={ink}/>
  <path d="M190 154Q200 151 210 154L200 161Z" fill="#c57b66"/>
  <path d="M200 166V181Q188 195 177 183M200 181Q212 195 223 183" stroke={ink} strokeWidth="4" fill="none"/>
  </g>
 </g>
}
