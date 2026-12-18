function wheel(x:number,y:number,r=7){
 return <g transform={`translate(${x} ${y}) scale(${r/8})`}>
  <circle r="8" fill="#32404a"/>
  <path d="M-6-2Q-4-7 2-6" fill="none" stroke="#647580" strokeWidth="1.4"/>
  <circle r="4.6" fill="#d1dcd9"/>
  <circle r="2.2" fill="#71848c"/>
 </g>;
}

export function SortingTransportArt({kind}:{kind:string}){
 if(kind==='car')return <g strokeLinejoin="round">
  <path d="M-37 4Q-37-1-28-4L-20-17Q-17-23-7-23H6Q12-23 16-18L26-5Q37-3 38 5V15Q38 20 33 20H-32Q-38 20-38 14Z" fill="#e66d47" stroke="#a94730" strokeWidth="1.3"/>
  <path d="M-37 13H38L36 19H-35Z" fill="#b44631"/>
  <path d="M-22-5L-16-16Q-14-19-9-19H-4V-5ZM0-19H6Q10-19 13-15L21-5H0Z" fill="#b9e3ed" stroke="#4c6268" strokeWidth="1.5"/>
  <path d="M-17-7L-10-17M4-8L10-16" stroke="#fff" opacity=".73" strokeWidth="2.5"/>
  <path d="M-3-3V13H11L15-2" fill="none" stroke="#ae462f"/>
  <path d="M-31 0H23M0 1H5" stroke="#ffb877" strokeWidth="1.8" strokeLinecap="round"/>
  <path d="M37 3H29Q29 10 37 9Z" fill="#ffea92"/>
  <path d="M-37 3H-31V9H-37Z" fill="#962e2d"/>
  <path d="M-39 15H-33M33 15H39" stroke="#e0d9c7" strokeWidth="3"/>
  {wheel(-23,19,9)}{wheel(23,19,9)}
 </g>;
 if(kind==='bus')return <g strokeLinejoin="round">
  <rect x="-37" y="-28" width="74" height="51" rx="7" fill="#f3b63e" stroke="#af7027" strokeWidth="1.3"/>
  <path d="M-32-24H28" stroke="#ffe298" strokeWidth="3" strokeLinecap="round"/>
  <rect x="-34" y="-20" width="51" height="20" rx="2" fill="#365664"/>
  {[-32,-16,0].map(x=><g key={x} transform={`translate(${x} -18)`}>
   <rect width="14" height="16" rx="1" fill="#addde4"/>
   <path d="M1 11L9 1H13L2 15H1Z" fill="#ebffff" opacity=".7"/>
  </g>)}
  <rect x="20" y="-20" width="14" height="36" rx="2" fill="#35596b"/>
  <path d="M22-18H32V8H22Z" fill="#96c2d0"/>
  <path d="M27-19V13" stroke="#35596b" strokeWidth="1.6"/>
  <path d="M-37 6H17" stroke="#fff4ce" strokeWidth="4"/>
  <path d="M-36 18H36" stroke="#ad6424" strokeWidth="3"/>
  <path d="M-37 11H-32" stroke="#b74130" strokeWidth="4"/>
  <path d="M32 12H37" stroke="#fff6bf" strokeWidth="4"/>
  {wheel(-23,22,8)}{wheel(23,22,8)}
 </g>;
 if(kind==='bicycle')return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
  {[-23,23].map(x=><g key={x} transform={`translate(${x} 16)`}>
   {[0,30,60,90,120,150].map(a=><path key={a} transform={`rotate(${a})`} d="M-15 0H15" stroke="#a0afb2" strokeWidth=".85"/>)}
   <circle r="15" stroke="#354b56" strokeWidth="2.7"/>
   <circle r="12.8" stroke="#bacacc" strokeWidth="1.1"/>
  </g>)}
  <path d="M-23 13L0 11A5 5 0 0 1 0 21L-23 19Q-29 16-23 13Z" stroke="#696f68" strokeWidth="1.6"/>
  <path d="M-23 16-10-9 0 16H-23L13-11M-10-9 13-11 23 16" stroke="#209083" strokeWidth="3.2"/>
  <path d="M13-11L9-22Q8-26 13-26H23M-10-9-13-18" stroke="#486674" strokeWidth="2.8"/>
  <path d="M-20-19H-8M19-26H24" stroke="#754833" strokeWidth="4.5"/>
  <circle cy="16" r="4.5" fill="#b7cbcb" stroke="#4e646b" strokeWidth="1.5"/>
  <path d="M-5 9L5 23M-9 9H-3M3 23H10" stroke="#435059" strokeWidth="2.3"/>
 </g>;
 if(kind==='train')return <g strokeLinejoin="round">
  <path d="M-36-25H-7V17H-36Z" fill="#418879" stroke="#34665b"/>
  <rect x="-32" y="-21" width="20" height="16" rx="2" fill="#bce3eb" stroke="#295964" strokeWidth="1.6"/>
  <path d="M-29-11L-22-19M-24-8L-15-18" stroke="#fff" strokeWidth="2.2" opacity=".7"/>
  <path d="M-9-13H25Q35-13 35-3V17H-9Z" fill="#cf573a" stroke="#9b402b"/>
  <path d="M11-13 8-29H24L21-13Z" fill="#405865"/>
  <path d="M6-29H26M-38-27H-5" stroke="#324552" strokeWidth="4"/>
  <path d="M-4-8H24" stroke="#fb966a" strokeWidth="3"/>
  <path d="M-4-12V15M22-12V15" stroke="#993c2e" strokeWidth="3"/>
  <circle cx="32" cy="-2" r="4" fill="#ffe3a2" stroke="#aa5631"/>
  <path d="M-36 7H32" stroke="#f4c364" strokeWidth="3"/>
  <path d="M-34 17H36" stroke="#404e54" strokeWidth="4"/>
  {wheel(-24,21,11)}{wheel(1,25,7)}{wheel(23,25,7)}
  <path d="M-24 21 1 25H23" stroke="#afbdc2" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  <path d="M-38 33H39M-32 33v4M-12 33v4M8 33v4M28 33v4" stroke="#857a68" strokeWidth="2"/>
 </g>;
 if(kind==='plane')return <g strokeLinejoin="round" transform="rotate(24)">
  <path d="M-4-13-39 8V15L-5 8H5L39 15V8L4-13Z" fill="#6195b1" stroke="#3d738e" strokeWidth="1.4"/>
  {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
   <rect x="13" y="-7" width="7" height="15" rx="3" fill="#415e74"/>
   <path d="M14-4H19M8 4 32 10" stroke="#d4edf5" strokeWidth="1.5"/>
   <path d="M33 5 39 8V15L33 14" fill="#ed8353"/>
  </g>)}
  <path d="M-5 24-17 33V38L0 34 17 38V33L5 24" fill="#e77545" stroke="#ae5935"/>
  <path d="M-7-26Q0-49 7-26Q10 4 3 34Q0 40-3 34Q-10 4-7-26" fill="#eef5f5" stroke="#578196" strokeWidth="1.5"/>
  <path d="M-5-24Q0-30 5-24L6-20Q0-23-6-20Z" fill="#355874"/>
  {[-13,-7,-1,5,11,17].map(y=><path key={y} d={`M-4 ${y}v2M4 ${y}v2`} stroke="#678ba0" strokeWidth="1.6"/>)}
  <path d="M0 20 2 35H-2Z" fill="#e77545"/>
 </g>;
 return <g strokeLinejoin="round" strokeLinecap="round">
  <path d="M-8-17V-32H3V-17" fill="#df6540" stroke="#a44534"/>
  <path d="M-9-31H4" stroke="#384e63" strokeWidth="4"/>
  <path d="M-28-5H26V10H-28ZM-19-18H18V-5H-19Z" fill="#fff2d4" stroke="#c8a67a"/>
  <path d="M-21-18H20M-30-5H28" stroke="#c55737" strokeWidth="2.4"/>
  {[-14,-4,6].map(x=><rect key={x} x={x} y="-15" width="7" height="6" rx="1" fill="#48758b"/>)}
  <path d="M-24 2h6M-11 2h6M2 2h6M15 2h6" stroke="#4b7890" strokeWidth="4"/>
  <path d="M-38 8Q0 13 38 6L24 31H-22Z" fill="#326584" stroke="#285373" strokeWidth="1.2"/>
  <path d="M-26 25H27L24 31H-22Z" fill="#df6241"/>
  {[-19,-6,7,20].map(x=><circle key={x} cx={x} cy="17" r="3.2" fill="#a5dfed" stroke="#ffefc7" strokeWidth="1.4"/>)}
  <path d="M-39 31q10 6 20 0t20 0t20 0t18 0" fill="none" stroke="#61afc5" strokeWidth="3"/>
 </g>;
}
