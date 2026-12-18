export function SortingClothingArt({kind}:{kind:string}){
 if(kind==='hat')return <g strokeLinecap="round" transform="rotate(-11)">
  <ellipse cy="17" rx="40" ry="13" fill="#bd7938" stroke="#9d5b26" strokeWidth="1.5"/>
  <ellipse cy="14" rx="40" ry="12" fill="#f1bd62"/>
  <path d="M-25 13Q-26-28-12-27Q0-22 12-27Q26-28 25 13Q0 24-25 13" fill="#e6a546" stroke="#b97330" strokeWidth="1.4"/>
  <path d="M-25 2Q0 11 25 2V13Q0 23-25 13Z" fill="#95532d"/>
  <path d="M-19-6Q-19-20-14-21M-34 17Q-9 29 31 18" stroke="#ffe2a1" strokeWidth="2.4" fill="none"/>
  <rect x="5" y="5" width="11" height="10" rx="2" fill="none" stroke="#ffdd79" strokeWidth="2"/>
 </g>;
 if(kind==='sock')return <g strokeLinejoin="round"><path d="M-9-36H19V8Q13 19-8 34Q-22 41-31 29Q-40 15-14 6Z" fill="#6aa6c2" stroke="#8499a5" strokeWidth="1.2"/><path d="M-9-30H19V-20H-9" fill="#fff3d2"/><path d="M-28 11Q-16 18-16 37Q-27 39-32 29Q-38 19-28 11M7 17Q2 4 17 2V8Z" fill="#396a8b"/><path d="M-5-14V5Q-4 11-14 18" fill="none" stroke="#c5d3d3" strokeWidth="2" strokeLinecap="round"/></g>;
 if(kind==='shirt')return <g strokeLinejoin="round">
  <path d="M-11-32-24-28-40-8-26 2-20-5-22 33Q0 37 22 33L20-5 26 2 40-8 24-28 11-32Z" fill="#519988" stroke="#346655" strokeWidth="1.6"/>
  <path d="M-12-32Q0-28 12-32Q0-10-12-32" fill="#296453"/>
  <path d="M-13-32Q0-10 13-32M-36-12-23-3M36-12 23-3M-21 28Q0 31 21 28" stroke="#f4d99d" strokeWidth="4" fill="none"/>
  <path d="M3-12H16V-1L10 3 3-1Z" fill="#387665" stroke="#9ad3b3"/>
  <path d="M3-9H16" stroke="#e9c88a" strokeWidth="2"/>
 </g>;
 if(kind==='trousers')return <g strokeLinejoin="round"><path d="M-25-34H25L29 35H7L0-8-7 35H-29Z" fill="#6488a8" stroke="#718e9b" strokeWidth="1.2"/><path d="M-25-28H25M0-26V-8M-28 28h21M7 28H28" fill="none" stroke="#c3d0d1" strokeWidth="2"/><path d="M-22-24Q-21-14-12-13M22-24Q21-14 12-13" stroke="#6f8c97" strokeWidth="1.3" fill="none"/><circle cy="-30" r="1.6" fill="#d8c493"/></g>;
 if(kind==='shoes')return <g strokeLinejoin="round" strokeLinecap="round"><path d="M-31-11Q-14-11-9-22L5-17 8 4Q20 9 30 12Q36 17 32 26H-31Z" fill="#c59277" stroke="#a9775f" strokeWidth="1.2"/><path d="M-31 20Q0 24 33 19V28H-31Z" fill="#e6d7b9" stroke="#baa68c"/><path d="M-8-18 3-14 1-6-9-10Z" fill="#849a90"/><path d="M-8-6 6-3M-9 1 8 3M-10 8 12 10" stroke="#f2e5c8" strokeWidth="2.5"/><path d="M18 9Q24 15 23 21M-25-8V14" fill="none" stroke="#dcaf92" strokeWidth="2"/><path d="M-22 26h44" stroke="#c7b69b" strokeWidth="1"/></g>;
 return <g strokeLinejoin="round" stroke="#883d32" strokeWidth="1.3">
  <path d="M-9-19 12-21 26 26 8 31Z" fill="#ad4939"/>
  <path d="M-16-18 5-12-11 36-31 30Z" fill="#d46144"/>
  <path d="M-29-25Q-3-45 26-28L22-9Q-2 1-27-9Z" fill="#ea7651"/>
  <path d="M-26-17Q-8-28 24-21M-25 16-7 22M-27 23-9 29M5 19 22 14M7 25 24 20" stroke="#ffce7c" strokeWidth="4" fill="none"/>
  {[-28,-23,-18,-13].map((x,i)=><path key={x} d={`M${x} ${31+i*1.4}l-2 6M${x+38} ${31-i*1.5}l2 6`} strokeWidth="2"/>)}
 </g>;
}
