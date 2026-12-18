export function Balloon({fill}:{fill:string}){
 return <g>
  <path d="M0 83C-23 72-68 36-68-14A68 68 0 0 1 68-14C68 36 23 72 0 83L9 96Q0 99-9 96Z" fill={fill} stroke="#66513f" strokeOpacity=".35" strokeWidth="2"/>
  <path d="M46-61Q88 5 0 83C39 60 100-4 46-61" fill="#461e36" opacity=".17"/>
  <path d="M-49-23Q-45-48-22-58" stroke="white" opacity=".52" strokeWidth="11" fill="none" strokeLinecap="round"/>
  <circle cx="-48" cy="-5" r="5" fill="white" opacity=".42"/>
  <path d="M-4 84H4" stroke="#492836" opacity=".42" strokeWidth="5" strokeLinecap="round"/>
 </g>;
}
