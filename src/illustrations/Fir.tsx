export function Fir({x=200,height=220}:{x?:number;height?:number}){
 return <g transform={`translate(${x} 0) scale(${Math.sqrt(height/220)} ${height/220})`}>
  <path d="M-21 0Q-11-7-12-36L-10-138H10L12-35Q12-7 21 0" fill="#94653d"/>
  <path d="M-5-5V-67M5-25V-91" fill="none" stroke="#69452e" strokeWidth="3"/>
  {[0,1,2].map(i=><g key={i} transform={`translate(0 ${-47-i*44}) scale(${1-i*.16})`}>
   <path d="M0-125Q-25-63-82-14L-57-17-69-3Q-32-1-18-10L-23 0Q17 6 48-11L43-3 83-8Q21-64 0-125" fill={['#43795b','#619363','#84aa66'][i]}/>
   <path d="M-44-28Q-23-41-11-69M15-35Q31-23 44-24" stroke="#d0df93" strokeWidth="4" fill="none" opacity=".55"/>
  </g>)}
 </g>
}
