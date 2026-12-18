import {useId,type ReactNode} from 'react';

/** Light from the upper left. Keep the centre of each colour swatch unchanged. */
export function Modeling({children}:{children:ReactNode}){
 const id='model-'+useId().replace(/:/g,'');
 return <>
  <defs>
   <filter id={id} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="soft"/>
    <feOffset in="soft" dx="-5" dy="-9" result="upper"/>
    <feComposite in="SourceAlpha" in2="upper" operator="out" result="lowerEdge"/>
    <feFlood floodColor="#403128" floodOpacity=".25"/>
    <feComposite in2="lowerEdge" operator="in" result="shade"/>
    <feOffset in="soft" dx="4" dy="6" result="lower"/>
    <feComposite in="SourceAlpha" in2="lower" operator="out" result="upperEdge"/>
    <feFlood floodColor="#fffdf2" floodOpacity=".26"/>
    <feComposite in2="upperEdge" operator="in" result="light"/>
    <feMorphology in="SourceAlpha" operator="dilate" radius="1.25" result="rim"/>
    <feFlood floodColor="#554534" floodOpacity=".45"/>
    <feComposite in2="rim" operator="in"/>
    <feMerge>
     <feMergeNode/><feMergeNode in="SourceGraphic"/><feMergeNode in="light"/><feMergeNode in="shade"/>
    </feMerge>
   </filter>
  </defs>
  <g filter={`url(#${id})`}>{children}</g>
 </>;
}
