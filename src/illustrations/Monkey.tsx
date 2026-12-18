import {Eye} from './Details';

export function Monkey(){
 const coat='#99562e',dark='#6e3924',light='#facb8b';
 return <g>
  <path d="M239 236C331 287 364 164 326 149C288 132 277 189 310 184" stroke={dark} strokeWidth="16" fill="none"/>
  <path d="M271 246C334 268 355 157 319 154" stroke="#bf7843" strokeWidth="4" fill="none"/>
  <path d="M157 133Q126 159 140 224Q143 258 200 258Q257 258 260 224Q274 159 243 133" fill={coat}/>
  <path d="M166 160Q146 238 201 241Q253 238 234 160" fill="#df9d60"/>
  {[1,-1].map(side=><g key={side} transform={side===1?undefined:'translate(400) scale(-1 1)'}>
   <path d="M163 221C127 169 77 194 108 234Q124 250 168 260L179 240 142 219" fill={dark}/>
   <path d="M157 148Q121 156 117 192Q112 221 164 226L172 211 145 193 168 171" fill={coat}/>
   <path d="M141 165Q123 171 128 198L135 181 135 189 150 170" fill="#cc8247"/>
   <path d="M162 207Q174 205 180 213L192 220Q197 231 188 233L168 229Q153 224 162 207" fill={light}/>
   <path d="M156 242Q176 233 189 249Q200 272 159 266Q141 260 156 242" fill={light}/>
   <path d="M178 218L190 224M174 222L187 229M171 255L173 265M179 253L183 264" stroke="#ac673b" strokeWidth="2" fill="none"/>
   <circle cx="128" cy="103" r="31" fill={coat}/>
   <circle cx="128" cy="103" r="21" fill={light}/>
   <path d="M116 107Q115 86 135 99L126 104 130 114" fill="#cb8051"/>
  </g>)}
  <path d="M132 101Q127 55 176 43L165 30 194 38 190 23 211 36Q278 45 268 114L278 128 265 125Q250 169 200 174Q150 169 135 125L122 128 132 114" fill={coat}/>
  <path d="M200 84C165 42 130 94 158 118C118 178 282 178 242 118C270 94 235 42 200 84" fill={light}/>
  {[173,227].map(x=><Eye key={x} x={x} y={105} r={8}/>)}
  <path d="M194 124L190 121M206 124L210 121" stroke={dark} strokeWidth="5"/>
  <path d="M178 136Q200 155 222 136" stroke={dark} strokeWidth="3" fill="none"/>
 </g>
}
