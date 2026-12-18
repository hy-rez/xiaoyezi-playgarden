import {Eye} from './Details';
const coat='#cba770',shade='#ae8755',light='#ead0a2';
function Foot({x,y}:{x:number;y:number}){return <g><path d={`M${x-8} ${y-7} Q${x} ${y-12} ${x+9} ${y-6} L${x+13} ${y} Q${x+7} ${y+5} ${x} ${y+2} Q${x-8} ${y+5} ${x-13} ${y}Z`} fill={shade}/><path d={`M${x} ${y-4} v6`} stroke={light} strokeWidth="1.5"/></g>}
export function Camel(){return <g>
 <g transform="translate(0 -36)">
 <path d="M110 200 Q86 207 91 238" stroke={shade} strokeWidth="4" fill="none"/><path d="M91 234 Q83 242 90 251 Q98 248 95 239Z" fill="#8e714e"/>
 <path d="M142 206L158 259 157 287 169 287 172 254 165 208M224 209L248 251 264 286H277L262 249 252 200" fill={shade}/>
 <Foot x={163} y={293}/><Foot x={270} y={293}/>
 <path d="M103 204 C101 185 116 178 130 174 C143 169 140 140 156 139 C171 137 178 170 190 169 C203 168 204 135 220 137 C236 138 232 170 245 174 C263 180 261 151 252 129 C243 108 247 91 263 91 C275 90 283 98 289 108 L306 116 C321 121 319 137 305 141 L290 141 C281 155 291 179 280 204 C275 222 256 235 231 234 L143 236 Q109 232 103 204Z" fill={coat}/>
 <path d="M247 105 Q230 99 233 87 Q248 86 257 99 M274 99 Q282 86 290 93 Q292 105 283 110" fill={coat}/><path d="M241 94 L249 100 M280 99 L285 96" stroke="#ac865f" strokeWidth="2.5"/>
 <path d="M279 119 C292 111 311 115 315 124 Q321 138 303 142 Q284 145 276 132Z" fill={light}/>
 <path d="M295 129 Q305 135 314 128 M296 132 Q304 141 310 136" stroke="#926e4c" strokeWidth="1.8" fill="none"/>
 <path d="M307 120 Q312 120 312 124" stroke="#8b6b4a" strokeWidth="2.2" fill="none"/>
 <Eye x={271} y={111} r={4.2}/><path d="M265 105 Q271 101 277 105 M267 106 l-2 -3 M273 105 v-3" stroke="#886c4e" strokeWidth="1.3" fill="none"/>
 <path d="M259 144 Q274 161 273 185" stroke="#dbbb88" strokeWidth="2" fill="none"/>
 <path d="M116 195Q102 209 118 236L108 258 113 291H126L122 259 151 224 154 201M217 193Q204 209 215 242L210 289H224L231 253 229 241 244 213" fill={coat}/>
 <Foot x={119} y={299}/><Foot x={217} y={299}/>
 <path d="M115 199Q127 186 138 174L143 178 149 167 154 173 160 151 168 163 170 158 183 176 195 174 199 185 206 164 210 168 219 143 225 152 226 149 236 174 247 180Q243 193 223 198L228 190 206 197 209 190 191 199 187 192 167 199 170 193 155 204 142 194" fill="#b7864e"/>
 <path d="M260 142L267 152 270 147 279 168 276 194 264 218 263 207 252 215 255 205 243 208Q270 189 260 142" fill={light}/>
 <path d="M111 257h9M217 248h9M148 153l7-8 9 10M212 151l7-8 7 8" stroke="#906337" strokeWidth="2" fill="none"/>
 </g>
 </g>}
