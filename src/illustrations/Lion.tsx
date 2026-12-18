import {Eye} from './Details';

export function Lion(){
 return <g>
  <path d="M252 232Q329 252 316 178" fill="none" stroke="#c58a3c" strokeWidth="11"/>
  <path d="M315 193Q291 177 322 141L321 156 329 151Q338 174 315 193" fill="#783e21"/>
  <path d="M144 155Q86 174 102 241Q110 264 161 251H239Q290 264 298 241Q314 174 256 155" fill="#c67c33"/>
  <path d="M153 140L145 240Q200 263 255 240L247 140" fill="#f0c582"/>
  {[1,-1].map(side=><g key={side} transform={side===1?undefined:'translate(400) scale(-1 1)'}>
   <path d="M106 235Q107 198 137 198L130 217Q119 225 132 238Q143 255 106 246" fill="#a15a2f"/>
   <path d="M136 160Q125 186 142 214L139 254H180L186 190Z" fill="#e3a544"/>
   <path d="M163 196L176 246 183 203" fill="#bc7637"/>
   <path d="M132 263Q116 240 151 236Q184 236 185 259Q181 272 132 263" fill="#ffe0a7"/>
   <path d="M145 251Q139 259 145 265M160 252Q155 259 160 266" fill="none" stroke="#ae713d" strokeWidth="2.5"/>
  </g>)}
  <path d="M200 28Q141 17 112 69L96 61 101 85 86 79 97 117 84 111Q90 145 117 163L104 165 147 192 143 202 177 205 200 225 223 205 257 202 253 192 296 165 283 163Q310 145 316 111L303 117 314 79 299 85 304 61 288 69Q259 17 200 28" fill="#803d23"/>
  {[1,-1].map(side=><g key={side} transform={side===1?undefined:'translate(400) scale(-1 1)'}>
   <path d="M201 40Q134 16 112 104L126 91Q111 121 132 154L110 140Q132 185 166 181L157 170 201 212" fill="#aa5526"/>
   <path d="M194 41Q153 40 144 72L162 61 154 76 194 64M107 109Q104 142 139 157L126 143 138 148M146 167L192 196 178 177" fill="#d78032"/>
   <circle cx="147" cy="81" r="21" fill="#e7a745"/><circle cx="147" cy="81" r="12" fill="#83432c"/>
  </g>)}
  <path d="M200 61C136 58 111 125 162 155L180 177H220L238 155C289 125 264 58 200 61" fill="#e5a444"/>
  <path d="M149 105Q167 83 187 102L176 104M251 105Q233 83 213 102L224 104" fill="#ffdb8a"/>
  <Eye x={170} y={109} r={6.5}/><Eye x={230} y={109} r={6.5}/>
  <path d="M187 100L181 136H219L213 100" fill="#f4bb64"/>
  <ellipse cx="200" cy="157" rx="26" ry="23" fill="#f5d697"/>
  <ellipse cx="181" cy="145" rx="24" ry="18" fill="#fff1cd"/>
  <ellipse cx="219" cy="145" rx="24" ry="18" fill="#fff1cd"/>
  <path d="M184 130Q200 124 216 130L200 143Z" fill="#50362a"/>
  <path d="M200 142V150Q191 160 180 151M200 150Q209 160 220 151" stroke="#51372c" strokeWidth="3" fill="none"/>
  <path d="M152 114Q164 127 180 118L174 124 185 122 181 128M248 114Q236 127 220 118L226 124 215 122 219 128" fill="#c37f31"/>
  <path d="M191 131Q200 129 207 131" stroke="#ba8460" strokeWidth="2.6" fill="none"/>
  {[182,218].map(x=><g key={x} transform={`translate(${x} 140)`} fill="#a47450">
   <circle r="1.8"/><circle cx="-4" cy="5" r="1.5"/><circle cx="4" cy="5" r="1.5"/>
  </g>)}
  <path d="M173 140L139 136M174 147L143 152M227 140L261 136M226 147L257 152" stroke="#976341" strokeWidth="1.6"/>
 </g>
}
