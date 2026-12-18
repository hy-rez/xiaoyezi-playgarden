import {Eye} from './Details';

export function Turkey(){
 return <g>
  {Array.from({length:9},(_,i)=><g key={i} transform={`rotate(${-81+i*11} 189 187)`}>
   <path d="M181 190Q164 93 165 55Q188 36 213 55Q212 96 197 190Z" fill={i%2?'#884128':'#a4542f'} stroke="#673421" strokeWidth="2"/>
   <path d="M165 55Q187 38 213 55L212 79Q187 66 166 79Z" fill="#edbb75"/>
   <path d="M166 72Q190 59 212 72L210 88Q187 77 168 88Z" fill="#553430"/>
   <path d="M188 95V165" stroke="#d38249" strokeWidth="3"/>
  </g>)}
  <path d="M182 225L178 262L164 270M178 262L196 267M231 220L236 262L225 270M236 262L254 266" stroke="#bf7630" strokeWidth="6" fill="none"/>
  <path d="M100 166C135 131 198 130 231 148Q257 160 261 126L284 133C319 265 150 290 100 166" fill="#513537"/>
  <path d="M107 164Q182 132 221 187Q196 244 107 164" fill="#965732"/>
  <path d="M126 164Q174 157 201 179M139 177Q168 173 191 188M155 190L179 195" stroke="#e1a96d" strokeWidth="4" fill="none"/>
  <path d="M256 116Q260 144 241 155L254 171Q279 168 285 138L281 114Z" fill="#b84d3b"/>
  <path d="M256 129Q238 90 272 84Q301 79 306 111Q302 134 273 130Z" fill="#92b4be"/>
  <path d="M297 106L331 118L298 125Z" fill="#e3a340"/>
  <path d="M263 94Q265 75 286 79Q311 82 312 118Q312 131 304 126Q301 90 263 94M282 127Q306 118 300 147C296 176 271 172 279 151Z" fill="#d84937"/>
  <Eye x={284} y={107} r={6}/>
 </g>
}
