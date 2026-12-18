import {Umbrella} from './illustrations/Umbrella';
import {Balloon} from './illustrations/Balloon';
import {SortingProduceArt} from './SortingProduceArt';
import {SortingTransportArt} from './SortingTransportArt';
import {SortingTablewareArt} from './SortingTablewareArt';
import {SortingToyArt} from './SortingToyArt';
import {numberItems} from './numberContent';
/** Each instance draws exactly one countable object centred around the local origin. */
export function NumberObjectArt({itemIndex}:{itemIndex:number}){
 const id=numberItems[itemIndex-1].id;
 switch(id){
 case 'banana':return <g strokeLinejoin="round">
  <path d="M-22-18C-19 3 9 13 27-6C24 23-16 32-27-13Z" fill="#f4c33e" stroke="#bc8924" strokeWidth="1.7"/>
  <path d="M-26-12L-29-23-23-25-21-16ZM23-3l6-6 2 3-6 6Z" fill="#806235"/>
  <path d="M-21-8Q-5 20 21 4" stroke="#ffe998" strokeWidth="3" fill="none"/>
 </g>;
 case 'lemon':return <g transform="rotate(-22)">
  <path d="M-26-5Q-13-24 9-18L24-7Q34-5 28 4L23 6Q11 24-11 17L-24 6Q-34 5-31-3Z" fill="#f5cd35" stroke="#bd921e" strokeWidth="2"/>
  <path d="M-17-5Q-8-15 4-12" fill="none" stroke="#fff1a9" strokeWidth="4" strokeLinecap="round"/>
  <path d="M17-12Q10-31-8-26Q-5-12 17-12" fill="#669545"/>
  <path d="M7 7h3M13 2h3M1 11h3" stroke="#c8941f" strokeWidth="2"/>
 </g>;
 case 'balloon':return <g>
  <path d="M0 16Q-8 22 1 29" stroke="#84664e" strokeWidth="1.8" fill="none"/>
  <g transform="translate(0 -7) scale(.26)"><Balloon fill="#3897bc"/></g>
 </g>;
 case 'star':return <g>
  <path d="m0-27 8 17 19 3-14 13 3 20L0 17-17 26l3-20-14-13 20-3Z" fill="#ffcb42" stroke="#d58926" strokeWidth="1.6" strokeLinejoin="round"/>
  <path d="M0-27V0L-8-10M0 0 27-7 13 6M0 0 0 17-17 26" fill="#e99a2b"/>
  <path d="M-19-5-6-7 0-18" stroke="#ffef9b" strokeWidth="3" fill="none"/>
 </g>;
 case 'flower':return <><path d="M0 0V30M0 23q-18-14-19-3q9 10 19 3" fill="#82a16b" stroke="#82a16b" strokeWidth="3"/>{[0,60,120,180,240,300].map(a=><ellipse key={a} cy="-15" rx="8" ry="13" transform={`rotate(${a})`} fill="#d69b9a"/>)}<circle r="8" fill="#e8c35b"/></>;
 case 'leaf':return <g>
  <path d="M-21 21Q-35-17 24-27Q35 15-21 21" fill="#7eb84b"/>
  <path d="M-21 21 24-27Q35 15-21 21" fill="#428457"/>
  <path d="M-26 27 18-20M-12 12-14-3M-3 2-4-12M5-6 6-17M-12 12 6 9M-3 2 14-1M5-6 18-10" fill="none" stroke="#cce893" strokeWidth="2.1" strokeLinecap="round"/>
 </g>;
 case 'fish':return <g>
  <path d="M-14 0Q-23-13-31-15Q-26 0-31 15Q-23 12-14 0M-10-11Q-5-25 12-21L15-11M0 12L-8 22 12 15" fill="#c66d3d"/>
  <path d="M-19 0Q-4-24 20-11L30-1 22 10Q1 25-19 0" fill="#eb9e52"/>
  <path d="M11-12Q2 0 11 12M-10-5Q-4 0-10 5" stroke="#ffe4ae" strokeWidth="3" fill="none"/>
  <path d="M-1 1Q-11 15 6 8L8 2M-29-9-20 0-29 9" fill="#dd6e36"/>
  <path d="M-3-6Q2-2 5-6M-8-1Q-5 3-2-1M23 4Q26 6 28 1" fill="none" stroke="#b45734" strokeWidth="1.5"/>
  <circle cx="19" cy="-4" r="4.1" fill="#273e43"/><circle cx="18" cy="-5" r="1.5" fill="white"/>
 </g>;
 case 'ball':return <g transform="scale(.83)"><SortingToyArt kind={id}/></g>;
 case 'car':return <g transform="scale(.78)"><SortingTransportArt kind={id}/></g>;
 case 'umbrella':return <g transform="scale(.78)"><Umbrella/></g>;
 case 'cup':return <g transform="scale(.75)"><SortingTablewareArt kind={id}/></g>;
 case 'book':return <><path d="M-21-24H24V26H-21Q-28 26-28 20V-17Q-28-24-21-24Z" fill="#a18caa"/><path d="M-21 15H22V23H-21Q-27 19-21 15" fill="#f0e4c9"/><path d="M-19-23V14M-10-11H16M-10-3H10" stroke="#f0e4c9" strokeWidth="3"/></>;
 case 'gift':return <><rect x="-24" y="-10" width="48" height="36" rx="2" fill="#c78d70"/><path d="M-28-15h56v12h-56Z" fill="#d6ab80"/><path d="M0-15v41" stroke="#eee0ac" strokeWidth="7"/><path d="M0-15Q-27-15-17-28Q-6-35 0-15Q8-37 20-27Q27-15 0-15" fill="none" stroke="#dfc981" strokeWidth="5"/></>;
 case 'apple':case 'pear':case 'orange':case 'strawberry':case 'watermelon':case 'carrot':return <g transform="scale(.72)"><SortingProduceArt kind={id}/></g>;
 case 'butterfly':return <><path d="M0-4C-40-49-36 20-6 9C-29 21-15 43 0 17C15 43 29 21 6 9C36 20 40-49 0-4" fill="#dd9346"/>{[-1,1].map(x=><g key={x}><ellipse cx={16*x} cy="-6" rx="7" ry="8" fill="#ffe09c"/><circle cx={10*x} cy="16" r="5" fill="#9a5c40"/></g>)}<path d="M0-11v34M0-10-7-22M0-10 7-22" stroke="#655e4e" strokeWidth="4" fill="none"/></>;
 }
}
