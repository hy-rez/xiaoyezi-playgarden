export function SortingTransportArt({kind}:{kind:string}){
 const wheel=(x:number,y:number,r=7)=><g key={x}><circle cx={x} cy={y} r={r} fill="#657367"/><circle cx={x} cy={y} r={r*.43} fill="#c9c6ad"/></g>;
 if(kind==='car')return <g strokeLinejoin="round"><path d="M-36 1-24-3-15-22H12L26-3 35 2V21H-36Z" fill="#c48b72" stroke="#a6705b" strokeWidth="1.2"/><path d="m-12-18-7 15H20L10-18Z" fill="#c7dbd9" stroke="#afc8c6"/><path d="M0-17V-3M-12 1v14M23 1v14" stroke="#9f6e59" fill="none"/><path d="M-32 4h6M28 5h5" stroke="#ecdaaa" strokeWidth="3" strokeLinecap="round"/><path d="M-5 4h5" stroke="#e2b39a" strokeWidth="2"/>{wheel(-23,21)}{wheel(23,21)}</g>;
 if(kind==='bus')return <g strokeLinejoin="round"><rect x="-37" y="-28" width="74" height="53" rx="7" fill="#d0b279" stroke="#af955f" strokeWidth="1.2"/><path d="M-31-19h47V-2H-31Z" fill="#c9dad3"/><path d="M-16-19v17M0-19v17" stroke="#af955f" strokeWidth="2"/><path d="M22-19H31V20H22Z" fill="#b0c2b9" stroke="#af955f"/><path d="M-35 9h52M-28-24H20" stroke="#ead6aa" strokeWidth="2"/><path d="M24 18h5M-33 18h5" stroke="#eae0b8" strokeWidth="2"/>{wheel(-24,25)}{wheel(24,25)}</g>;
 if(kind==='bicycle')return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="-24" cy="20" r="14" stroke="#7c8776" strokeWidth="2.3"/><circle cx="24" cy="20" r="14" stroke="#7c8776" strokeWidth="2.3"/><path d="M-24 20-11-7 3 20H-24L13-7 24 20M-11-7H13M13-7 9-20H21M-11-7-14-16" stroke="#b28b6c" strokeWidth="2.8"/><path d="M-20-17H-9M3 20 7 27H14" stroke="#687b70" strokeWidth="3"/><path d="M-24 6v28M-38 20h28M24 6v28M10 20h28" stroke="#c8cbb5" strokeWidth=".7"/><circle cx="3" cy="20" r="3" fill="#a1ac96" stroke="#7c8776"/></g>;
 if(kind==='train')return <g strokeLinejoin="round"><path d="M-36-25H-7V17H-36Z" fill="#92a999" stroke="#718e80"/><path d="M-9-13H25Q35-13 35-3V17H-9Z" fill="#c79a7d" stroke="#a97e64"/><path d="M-32-20h18V-6H-32Z" fill="#d4e0d7"/><path d="M11-13 8-29H24L21-13Z" fill="#616764"/>
 <path d="M6-29H26M-38-28H-5" stroke="#89573c" strokeWidth="4"/>
 <path d="M-4-12V15M22-12V15" stroke="#a3644b" strokeWidth="3"/>
 <circle cx="32" cy="-2" r="4" fill="#ffe3a2"/>
 <path d="M-38-28h34M-36 7H32" stroke="#e2c693" strokeWidth="3"/><path d="M-34 17H36" stroke="#728579" strokeWidth="4"/>{wheel(-24,20,11)}{wheel(1,23,7)}{wheel(23,23,7)}<path d="M-24 20 1 23H23" stroke="#b7b7a9" strokeWidth="2.5" fill="none"/><path d="M-38 33H39M-32 31v6M-12 31v6M8 31v6M28 31v6" stroke="#a29d84" strokeWidth="1.7"/></g>;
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
 return <g strokeLinejoin="round" strokeLinecap="round"><path d="M-38 9H38L25 31H-22Z" fill="#9aaead" stroke="#7f9697" strokeWidth="1.2"/><path d="M-27-4H25V9H-27ZM-18-18H18V-4H-18Z" fill="#e1d5b4" stroke="#b4aa8e"/><path d="M-8-18V-30H3V-18" fill="#c3947c" stroke="#a67962"/><path d="M-24 2h7M-10 2h7M4 2h7M18 2h5" stroke="#8ea6ab" strokeWidth="3"/>{[-17,-3,11].map(x=><circle key={x} cx={x} cy="18" r="3" fill="#e5e2c7"/>)}<path d="M-39 35q10 6 20 0t20 0t20 0t20 0" fill="none" stroke="#b2c8c0" strokeWidth="2"/></g>;
}
