import {Eye} from './Details';

export function Panda(){
 const black='#313c42', white='#fff9e9';
 return <g>
  <path d="M139 158C92 198 112 266 200 266S308 198 261 158Z" fill={black}/>
  <ellipse cx="200" cy="220" rx="57" ry="43" fill={white}/>
  {[1,-1].map(side=><g key={side} transform={side===1?undefined:'translate(400) scale(-1 1)'}>
   <path d="M145 160C96 182 103 224 143 229Q189 236 172 209L150 192 167 181" fill={black}/>
   <g transform="translate(139 236) rotate(-32)">
    <ellipse rx="30" ry="35" fill={black}/>
    <path d="M-15 13C-23 3-7-6 2-5Q20-3 16 11Q14 19 2 16Q-9 24-15 13" fill="#656366"/>
    {[-20,-10,0,10,20].map(x=><ellipse key={x} cx={x} cy={-21+x*x*.03} rx="4.2" ry="5.6" transform={`rotate(${x*1.8} ${x} ${-21+x*x*.03})`} fill="#898183"/>)}
   </g>
   <circle cx="129" cy="75" r="33" fill={black}/>
   <circle cx="129" cy="75" r="19" fill="#606164"/>
  </g>)}
  <path d="M200 47C151 47 124 73 113 122C102 161 144 194 200 194S298 161 287 122C276 73 249 47 200 47" fill={white}/>
  {[1,-1].map(side=><g key={side} transform={side===1?undefined:'translate(400) scale(-1 1)'}>
   <path d="M138 129C142 105 174 84 182 108C186 119 172 145 154 148Q136 151 138 129" fill={black}/>
   <circle cx="165" cy="119" r="11" fill={white}/>
   <Eye x={167} y={119} r={8.8} mirrored={side===-1}/>
   <ellipse cx="148" cy="155" rx="11" ry="5" fill="#f3c9b4"/>
  </g>)}
  <path d="M164 152Q178 128 200 135Q223 127 236 152Q229 180 200 174Q172 181 164 152" fill="#f0e2c8"/>
  <path d="M186 142Q200 134 214 142Q214 151 200 155Q186 151 186 142" fill={black}/>
  <path d="M194 143Q198 141 204 142" stroke="#929b98" strokeWidth="2.4" fill="none"/>
  <path d="M200 153V160Q192 172 181 161M200 160Q208 172 219 161" fill="none" stroke={black} strokeWidth="3.5"/>
 </g>
}
