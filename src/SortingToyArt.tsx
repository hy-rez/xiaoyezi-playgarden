export function SortingToyArt({kind}:{kind:string}){
 if(kind==='ball')return <g>
  <circle r="30" fill="#439cc2" stroke="#336b8e" strokeWidth="1.2"/>
  <path d="M-29-7Q-23 15 5 12Q25 9 29-6A30 30 0 0 1-29-7" fill="#2d77a4"/>
  <path d="M-28-9Q-3 10 26-14M-7-29Q-28-1 9 28" stroke="#fff0c2" strokeWidth="4.6" fill="none"/>
  <path d="M-3-22Q9-26 17-16" stroke="#bceaf4" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
  <circle cx="2" cy="-15" r="2" fill="#dff7ff"/>
 </g>;
 if(kind==='blocks')return <g strokeLinejoin="round">
  {[-1,1].map(side=><g key={side} transform={`translate(${side*17} 0)`}>
   <path d="M-16 1-8-5H16L8 1Z" fill={side<0?'#a0d9af':'#ffb18c'}/>
   <path d="M8 1L16-5V23L8 30Z" fill={side<0?'#337c70':'#b34f37'}/>
   <rect x="-16" y="1" width="24" height="29" rx="1" fill={side<0?'#59ab8c':'#e67b53'}/>
   <path d="M-13 26V4H5" stroke="white" opacity=".32" strokeWidth="1.6" fill="none"/>
  </g>)}
  <path d="M-24 0 0-34 23 0Z" fill="#f1b439"/>
  <path d="M0-34 7-38 30-5 23 0Z" fill="#c98329"/>
  <path d="M-18-3-1-27" stroke="#ffe699" strokeWidth="2.2"/>
 </g>;
 if(kind==='teddy')return <g stroke="#985d38" strokeWidth="1.2" strokeLinecap="round">
  {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
   <circle cx="19" cy="-26" r="11" fill="#c8854f"/>
   <circle cx="19" cy="-26" r="6.5" fill="#f2bf92"/>
   <path d="M17 1Q31-1 35 17C37 31 20 32 13 15" fill="#b77442"/>
  </g>)}
  <ellipse cy="18" rx="22" ry="23" fill="#d19155"/>
  <ellipse cy="22" rx="14" ry="15" fill="#ffe1b8" stroke="none"/>
  <path d="M0 12V35" strokeDasharray="2 3" stroke="#c18b5c"/>
  {[-1,1].map(side=><g key={side} transform={`translate(${side*17} 32) rotate(${side*22})`}>
   <ellipse rx="12" ry="13" fill="#d39760"/>
   <ellipse cy="3" rx="7" ry="6" fill="#935432" stroke="none"/>
   <path d="M-5-4v-1M0-6v-1M5-4v-1" stroke="#935432" strokeWidth="3"/>
  </g>)}
  <path d="M-24-17Q-22-37 0-37T24-17Q28 7 0 8T-24-17" fill="#df9f61"/>
  <path d="M-16-27Q-12-33-4-33M0-35V-24" fill="none" stroke="#ffcc8c" strokeDasharray="3 3"/>
  {[-10,10].map(x=><g key={x} stroke="none">
   <circle cx={x} cy="-17" r="3.4" fill="#39261e"/>
   <circle cx={x-1} cy="-18" r="1.1" fill="#fff"/>
  </g>)}
  <ellipse cy="-6" rx="12" ry="9" fill="#ffe1b8" stroke="none"/>
  <path d="M-5-10Q0-13 5-10Q4-5 0-5Q-4-5-5-10" fill="#51362a" stroke="none"/>
  <path d="M0-6V-3Q-3 0-5-3M0-3Q3 0 5-3" stroke="#573823" fill="none"/>
  <path d="M0 10Q-16-2-13 15Q-10 19 0 12Q14 21 13 10Q13 1 0 10" fill="#be493a" stroke="#9f3f32"/>
  <circle cy="11" r="3.5" fill="#ed7352" stroke="#a94431"/>
 </g>;
 if(kind==='puzzle')return <g stroke="#8c9e85" strokeWidth="1.2" strokeLinejoin="round"><rect x="-32" y="-29" width="64" height="58" rx="5" fill="#f1cb72"/><path d="M0-29v13q-10-4-10 4t10 4V0h13q-4-10 4-10t4 10h11V-25q0-4-5-4Z" fill="#4ba89a"/><path d="M-32 0h12q-4 10 4 10t4-10H0v12q10-4 10 4t-10 4v9h-27q-5 0-5-5Z" fill="#e6815a"/><path d="M0 0h13q-4-10 4-10t4 10h11v24q0 5-5 5H0v-9q10 4 10-4t-10-4Z" fill="#6c9bbe"/>
 <path d="M-29-26h16M18 25h10" stroke="#f3e6c9" strokeWidth="2"/></g>;
 if(kind==='top')return <g strokeLinejoin="round"><path d="M-3-29H3v16H-3Z" fill="#9c8263" stroke="#826c52"/><path d="M-30-1Q0-29 30-1Q21 18 0 32Q-21 18-30-1Z" fill="#cc9c79" stroke="#af825f" strokeWidth="1.2"/><path d="M-30-1Q0 10 30-1Q27 6 22 11Q0 19-22 11Z" fill="#e4c078"/><path d="M-21 13Q0 20 21 13L11 24Q0 27-11 24Z" fill="#91a88b"/><path d="m-3 30 3 9 3-9" fill="#846d52"/><path d="M-15-6Q0-14 16-6" fill="none" stroke="#ead0a5" strokeWidth="2"/></g>;
 return <g strokeLinecap="round"><path d="M-5-2H5L8 31Q0 40-8 31Z" fill="#d2aa7f" stroke="#b78f67" strokeWidth="1.2"/><path d="M-7 20H7M-7 27H7" stroke="#edcf9e" strokeWidth="2"/><circle cy="-17" r="23" fill="#a3b8a0" stroke="#839d80" strokeWidth="1.2"/><path d="M-22-13Q0-5 22-13" fill="none" stroke="#e8d9a9" strokeWidth="5"/><circle cx="-8" cy="-24" r="3" fill="#d5c17d"/><circle cx="9" cy="-24" r="3" fill="#d5c17d"/><path d="M-28-28q-7 9-4 17M28-28q7 9 4 17" fill="none" stroke="#aab597" strokeWidth="2"/></g>;
}
