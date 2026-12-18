import {Turkey} from './Turkey';
import {Swan,Crane} from './LongNeckBirds';
import {Pigeon} from './Pigeon';
import {Parrot} from './Parrot';
import {Eye} from './Details';
export const birdNames=['duck','goose','chicken','owl','crow','pigeon','eagle','parrot','peacock','turkey','swan','crane','penguin'] as const;
export type BirdName=typeof birdNames[number];
const cream='#fff4dc';
function Feet({web=false,raptor=false}:{web?:boolean;raptor?:boolean}){return <g strokeLinecap="round" strokeLinejoin="round">
 <path d="M179 236 L177 258 M221 236 L223 258" stroke="#b18a52" strokeWidth="4" fill="none"/>
 {web?<><path d="M177 254 Q169 263 157 267 Q166 270 176 268 Q185 272 195 268 Q184 260 177 254Z M223 254 Q215 263 205 268 Q215 272 224 268 Q234 270 243 267 Q231 263 223 254Z" fill="#d5a254"/><path d="M176 259 L168 266 M178 259 L184 267 M222 259 L216 267 M224 259 L232 266" stroke="#ad8044" strokeWidth="1.3" fill="none"/></>:<><path d="M177 257 L164 266 M177 257 L177 269 M177 257 L190 266 M223 257 L210 266 M223 257 L223 269 M223 257 L236 266" stroke="#b18a52" strokeWidth={raptor?4:2.8} fill="none"/>{raptor&&<path d="M164 265 q-5 0 -5 5 M177 268 q-4 0 -4 5 M190 265 q-3 0 -3 5 M210 265 q-5 0 -5 5 M223 268 q-4 0 -4 5 M236 265 q-3 0 -3 5" stroke="#4c5145" strokeWidth="2.2" fill="none"/>}</>}
 </g>}
const wingColors={
 duck:['#dda12c','#ffdb61','#fff2ac'],
 goose:['#cfc7b0','#efe8d4','#fffdf0'],
 chicken:['#663328','#aa4828','#ec9852'],
 crow:['#202534','#313e51','#637c88'],
 eagle:['#412f2c','#70422c','#c1874e'],
};
type SideBird=keyof typeof wingColors;

function Wing({name}:{name:SideBird}){
 const [shadow,cover,edge]=wingColors[name];
 const long=name==='eagle'||name==='crow';
 return <g transform={name==='goose'?'translate(-10 43) scale(1 .83)':long?'translate(-47 0) scale(1.19 1)':undefined}>
  <path d="M211 180Q175 171 120 218L139 217 125 225Q178 233 208 211Z" fill={shadow}/>
  <path d="M205 194Q184 215 139 220M198 182Q160 196 135 211" stroke={edge} opacity=".6" strokeWidth="2" fill="none"/>
  <path d="M218 182C200 150 164 174 141 203L160 200 149 211 175 207 169 216Q232 219 218 182" fill={cover}/>
  <path d="M162 194Q180 174 200 177M171 200Q189 199 198 190M187 208Q203 207 210 195" stroke={edge} strokeWidth="3" opacity=".8" fill="none"/>
  {long&&<path d="M178 185q12 4 18-4l-4 7 12-3q-6 15-26 0" fill={edge} opacity=".7"/>}
 </g>
}
export function Bird({name}:{name:BirdName}){return name==='swan'?<Swan/>:name==='crane'?<Crane/>:name==='pigeon'?<Pigeon/>:name==='parrot'?<Parrot/>:<GenericBird name={name}/>;}
function GenericBird({name}:{name:Exclude<BirdName,'swan'|'crane'|'pigeon'|'parrot'>}){
 if(name==='penguin')return <g>
 <Feet web/><path d="M151 169 C120 186 116 217 130 236 Q139 223 159 205 M249 169 C280 186 284 217 270 236 Q261 223 241 205" fill="#424e49"/>
 <path d="M142 180 C141 151 149 144 153 123 C154 94 173 74 200 74 C227 74 246 94 247 123 C251 144 259 151 258 180 Q266 259 200 263 Q134 259 142 180Z" fill="#4c5550"/>
 <path d="M200 112 C172 90 155 126 168 151 C144 184 151 247 200 251 C249 247 256 184 232 151 C245 126 228 90 200 112Z" fill={cream}/>
 <Eye x={180} y={130}/><Eye x={220} y={130}/><path d="M185 147 Q200 138 215 147 L200 160Z" fill="#d5a052"/><path d="M189 148 H211" stroke="#b18743" strokeWidth="1.5"/>
 <path d="M126 217 Q128 226 130 229 M274 217 Q272 226 270 229" stroke="#718174" strokeWidth="2" fill="none"/>
 </g>;
 if(name==='owl')return <g>
  <path d="M82 261Q197 268 326 243M272 251 302 222" fill="none" stroke="#805433" strokeWidth="13"/>
  <path d="M294 230Q289 197 323 198Q319 221 294 230M309 244Q325 211 349 228Q337 247 309 244" fill="#789352"/>
  <path d="M132 127C84 280 307 302 268 127" fill="#ac6739"/>
  <ellipse cx="200" cy="188" rx="54" ry="62" fill="#f7d6a0"/>
  {[0,1,2].map(i=><g key={i} transform={`translate(${i*7} ${i*19})`}>
   {Array.from({length:4-i},(_,j)=><path key={j} transform={`translate(${163+j*19} 184)`} d="M0 0 8 5 16 0Q9 21 0 0" fill="#ae7447"/>)}
  </g>)}
  {[1,-1].map(side=><g key={side} transform={`translate(${side===1?0:400} 0) scale(${side} 1)`}>
   <path d="M146 144Q102 171 132 243Q165 226 156 162" fill="#704332"/>
   <path d="M128 181Q126 207 136 224M140 185Q137 205 144 211" stroke="#bc8755" strokeWidth="4" fill="none"/>
   <path d="M162 264q-1-21 8-13l2 11q-1-19 9-11l2 10" stroke="#e49a32" strokeWidth="7" fill="none"/>
  </g>)}
  <path d="M111 56Q142 60 159 74Q200 57 241 74Q258 60 289 56L278 107C302 202 98 202 122 107Z" fill="#93552f"/>
  <path d="M200 112Q152 56 132 112Q119 171 181 170L200 179 219 170Q281 171 268 112Q248 56 200 112" fill="#fff2cf"/>
  {[163,237].map(x=><g key={x}>
   <circle cx={x} cy="128" r="27" fill="#633c29"/>
   <circle cx={x} cy="128" r="23" fill="#efad33"/>
   <Eye x={x} y={128} r={16}/>
  </g>)}
  <path d="M188 150Q200 140 212 150L200 172Z" fill="#d9831a"/>
 </g>;
 if(name==='turkey')return <Turkey/>;
 if(name==='peacock')return <g>
 {Array.from({length:11},(_,i)=><g key={i} transform={`rotate(${(i-5)*15} 200 226)`}>
 <path d="M191 225 C182 191 176 105 183 68 Q200 35 217 68 C224 105 218 191 209 225Z" fill={i%2?'#43a383':'#308673'}/>
 <path d="M200 211 V86 M200 132 L189 120 M200 152 L212 140 M200 175 L189 163" stroke="#226954" strokeWidth="1.3" fill="none" opacity=".7"/>
 <ellipse cx="200" cy="83" rx="13" ry="20" fill="#d8c580"/><ellipse cx="200" cy="82" rx="8" ry="13" fill="#527d84"/><ellipse cx="200" cy="80" rx="4.5" ry="8" fill="#334e5c"/><path d="M194 76 Q200 68 206 77" stroke="#acbb91" strokeWidth="1.5" fill="none"/>
 </g>)}
 <Feet/><ellipse cx="200" cy="220" rx="40" ry="33" fill="#126b9b"/>
 <path d="M168 218 Q180 199 195 224 M205 224 Q220 199 232 218" stroke="#0e547a" strokeWidth="3" fill="none"/>
 <path d="M207 225 C195 199 194 172 210 145 Q220 132 215 120" stroke="#126b9b" strokeWidth="24" fill="none"/>
 <circle cx="217" cy="124" r="21" fill="#126b9b"/>
 <path d="M214 108 L205 88 M220 105 V84 M226 108 L233 89" stroke="#547d8b" strokeWidth="2.5"/><g fill="#416b78"><circle cx="205" cy="88" r="4"/><circle cx="220" cy="84" r="4"/><circle cx="233" cy="89" r="4"/></g><path d="M220 119 Q230 114 232 120 M220 129 Q229 134 232 128" stroke={cream} strokeWidth="2.2" fill="none"/>
 <path d="M235 123 L254 133 235 137Z" fill="#c8a15e"/><Eye x={225} y={123} r={4.5}/>
 </g>
 const goose=name==='goose',chicken=name==='chicken',duck=name==='duck';
 const crow=name==='crow',eagle=name==='eagle';
 const color=crow?'#36424a':eagle?'#845638':duck?'#f2c642':chicken?'#dc993e':cream;
 return <g>
 <Feet web={duck||goose} raptor={eagle}/>
 {crow&&<path d="M168 190 76 221 89 226 82 233 165 226" fill="#303d43"/>}
 {eagle&&<path d="M167 208 93 233 128 254 187 235" fill={cream}/>}
 {chicken&&<g>
  <path d="M168 192Q108 62 65 161Q92 134 118 161Q65 130 55 202Q80 176 118 182Q79 183 84 226Q100 202 158 213" fill="#274f48"/>
  <path d="M82 140Q121 110 157 188M74 178Q95 155 140 184" fill="none" stroke="#548576" strokeWidth="5"/>
 </g>}
 {chicken?<><path d="M155 201 C126 177 108 144 121 132 Q143 143 155 173 C143 139 140 117 153 119 Q176 143 169 189Z" fill="#4e6c5a"/><path d="M145 189 Q118 162 115 150 M155 182 Q143 148 152 135" stroke="#82917a" strokeWidth="2" fill="none"/></>:
 <path d={goose?'M151 208Q132 201 116 201Q129 223 156 231Z':duck?'M156 188L101 179Q114 209 162 223Z':'M154 207L120 224Q141 231 170 234Z'} fill={color}/>}
 {duck?<path d="M119 194Q139 151 205 165L230 151Q286 208 226 242Q145 268 119 194" fill={color}/>:
  <ellipse cx="196" cy={goose?216:202} rx={goose?63:59} ry={goose?32:48} fill={color}/>}
 {goose?<path d="M232 213C216 186 218 150 230 112Q236 97 243 95" stroke={color} strokeWidth="26" fill="none"/>:
  <path d={duck?"M207 153Q207 165 193 165L229 195 255 190Q253 171 260 158Z":"M211 153Q210 181 206 194L247 199Q248 169 253 158Z"} fill={color}/>}
 {duck&&<path d="M148 230Q219 244 253 195Q242 239 199 244Q172 247 148 230" fill="#ffdf7b"/>}
 {eagle&&<path d="M203 127Q199 156 180 174L201 170 198 183 217 176 229 193 238 179 255 187 263 151" fill={cream}/>}
 {crow&&<path d="M200 127Q200 154 170 165L221 190 253 165" fill={color}/>}
 {chicken&&<path d="M202 119Q201 149 171 163L196 161 191 179 210 174 218 195 229 178 243 199 256 163" fill="#c57c37"/>}
 <Wing name={name}/>
 <circle cx={goose?242:236} cy={goose?98:135} r={goose?27:36} fill={eagle?cream:color}/>
 {chicken&&<><path d="M213 103 C202 85 213 80 221 85 C220 62 234 62 238 84 C252 66 264 77 255 96 Q267 91 264 106Z" fill="#c85e51"/><path d="M257 155 Q276 168 260 184 Q249 175 252 159Z" fill="#c85e51"/></>}
 {eagle&&<path d="M208 124L198 144 212 137 203 156 226 140 216 154 240 147 231 162 253 152" fill="#efe4c8"/>}
 <path d={eagle?'M259 128Q305 120 286 163Q284 144 262 147Z':goose?'M266 96L304 108Q292 120 264 113Z':duck?'M265 135Q278 139 298 136Q316 146 299 154Q279 163 263 156Z':chicken?'M269 133L293 145 268 151Z':'M265 126Q289 128 303 145L267 149Z'} fill={crow?'#222633':duck||goose?'#ea852a':'#e0a13a'}/>
 <path d={goose?'M270 109L293 109':duck?'M269 149Q288 152 305 145':eagle?'M264 141Q279 136 287 147':chicken?'M271 144L285 145':'M269 141L296 143'} stroke={crow?'#718493':'#995821'} strokeWidth="2" fill="none"/>
 {(duck||eagle||goose)&&<ellipse cx={goose?275:274} cy={goose?103:duck?142:134} rx="3" ry="1.6" fill="#885627"/>}
 {crow&&<circle cx="247" cy="131" r="8" fill="#a0b8bd"/>}
 {duck&&<path d="M221 106Q230 94 219 87Q234 87 238 102L245 95 243 107" fill={color}/>}
 <Eye x={goose?249:247} y={goose?94:131} r={goose?4.8:duck?6.7:5.6} iris={eagle?'#edb443':'#875a31'}/>
 {eagle&&<path d="M231 117Q245 119 260 126L249 127 239 124" fill="#805637"/>}
 </g>
}
