import {Night} from './illustrations/Night';
import {SortingToyArt} from './SortingToyArt';
import {HouseholdSoundDrawing} from './illustrations/life/Household';
import {Modeling} from './illustrations/Modeling';
import {LifeSoundArt} from './LifeSoundArt';
import {DailyPhotoArt} from './DailyPhotoArt';
import {EverydayArt} from './EverydayArt';
import {ThinkingArt} from './ThinkingArt';
import {BodyCover} from './BodyCover';
import {BodyPhotoArt} from './BodyPhotoArt';
import {FoundationArt} from './FoundationArt';
import {EncyclopediaCover} from './EncyclopediaCover';
import {PhotoArt} from './PhotoArt';
import {encyclopediaPhoto} from './courses/encyclopedia/catalog';
import {SingleColorArt} from './SingleColorArt';
import {ColorArt} from './ColorArt';
import {colorArtLabel} from './colorContent';
import {extraAnimalLabels} from './ExtraAnimalArt';
import {AnimalArt,animalNames,type AnimalName} from './AnimalArt';
import type {Art as ArtName} from './types';
export function Art({name,className='',loading='eager'}:{name:ArtName;className?:string;loading?:'eager'|'lazy'}) {
if(name.startsWith('life-'))return <LifeSoundArt name={name as import('./lifeSoundContent').LifeSoundArtName} className={className}/>;
if(/^daily-\d+$/.test(name))return <DailyPhotoArt key={name} name={name} className={className} loading={loading}/>;
if(/^(daily|emotion|season|weather|gear)-/.test(name))return <EverydayArt name={name as import('./everydayContent').EverydayArtName} className={className}/>;
if(/^(compare|position|sorting)-/.test(name))return <ThinkingArt name={name as import('./thinkingContent').ThinkingArtName} className={className}/>;
if(name==='body-cover')return <BodyCover className={className}/>;
if(name.startsWith('body-'))return <BodyPhotoArt key={name} name={name} className={className} loading={loading}/>;
if(/^(shapes|shape|object|body|numbers|digit|count)-/.test(name))return <FoundationArt name={name as import('./types').FoundationArt} className={className}/>;
if(encyclopediaPhoto(name))return <PhotoArt key={name} name={name} className={className} loading={loading}/>;
const animal=animalNames.includes(name as AnimalName),water=['single-navy','single-teal','dolphin','whale','seal','penguin','turtle','frog','alligator','duck','goose','swan','crane'].includes(name),openWater=['single-navy','single-teal','dolphin','whale','seal','penguin','alligator','swan'].includes(name),night=['moon','pond','hill','home'].includes(name);
return <svg className={'art '+className} viewBox="0 0 400 300" role="img" aria-label={colorArtLabel(name)||{...extraAnimalLabels,'encyclopedia-cover':'打开的百科绘本、地球和小苗',sheep:'绵羊',pig:'小猪',horse:'小马',duck:'小鸭',chicken:'公鸡',goose:'大白鹅',panda:'熊猫',bear:'小熊',elephant:'大象',giraffe:'长颈鹿',lion:'狮子',tiger:'老虎',monkey:'猴子',zebra:'斑马',penguin:'企鹅',turtle:'乌龟','red-balloon':'红色气球','yellow-balloon':'黄色气球','blue-balloon':'蓝色气球','color-balloons':'红黄蓝气球',cat:'小猫',dog:'小狗',cow:'奶牛',rabbit:'小兔',blocks:'彩色积木',ball:'小球',book:'图书',box:'积木盒',shelf:'书架',basket:'小球篮子',moon:'月亮与星星',pond:'月光池塘',hill:'月下山坡',home:'温暖的小屋'}[name as Exclude<ArtName,import('./lifeSoundContent').LifeSoundArtName|import('./everydayContent').EverydayArtName|import('./thinkingContent').ThinkingArtName|import('./types').FoundationArt|import('./courses/encyclopedia/catalog').EncyclopediaArt|import('./colorContent').BalloonArt|import('./colorContent').ColorObjectArt|import('./colorContent').SingleColorArtName>]}>
{night?<Night scene={name}/>:<>
{water?<g>
 <ellipse cx="200" cy="264" rx="152" ry="15" fill="#a7cfcf" opacity=".68"/>
 <path d="M47 254q17 6 34 0t34 0M290 254q15 6 30 0t30 0M156 275q12 4 24 0t24 0" fill="none" stroke="#629fa7" strokeWidth="3" strokeLinecap="round"/>
 {openWater&&<path d="M302 74Q292 58 311 57Q323 32 343 52Q364 54 360 74Z" fill="#fff" opacity=".68"/>}
</g>:<>
 <ellipse cx="200" cy="264" rx={animal?126:105} ry="12" fill="#7a904d" opacity=".2"/>
 {animal&&['cat','rabbit','panda','pig','cow','elephant','penguin','deer','chicken','goat'].includes(name)&&<g fill="#84a563">
  <path d="M72 259Q55 259 49 243Q63 243 70 253Q59 231 72 217Q81 229 74 251Q82 237 96 237Q92 253 72 259"/>
  <path d="M328 259Q308 254 306 240Q319 239 326 253Q317 234 332 225Q340 237 331 253Q343 238 353 244Q345 257 328 259"/>
 </g>}
</>}
<Modeling>
{animal?<AnimalArt name={name as AnimalName}/>:<>
{name==='encyclopedia-cover'&&<EncyclopediaCover/>}
<ColorArt name={name}/>
<SingleColorArt name={name}/>

{name==='blocks'&&<g transform="translate(200 160) scale(3.2)"><SortingToyArt kind="blocks"/></g>}
{name==='box'&&<><path d="M90 178 113 140H287L310 178Z" fill="#84573d"/><rect x="90" y="170" width="220" height="90" rx="15" fill="#c5a47c"/><path d="M100 196 H300" stroke="#ad8e68" strokeWidth="4"/><rect x="122" y="110" width="67" height="67" rx="7" fill="#d49179" transform="rotate(-8 150 145)"/><rect x="205" y="122" width="65" height="55" rx="7" fill="#92aa90"/><path d="M185 117 L222 56 259 117Z" fill="#e4c67c"/><rect x="84" y="170" width="232" height="24" rx="7" fill="#d39558"/><rect x="164" y="210" width="72" height="18" rx="9" fill="#805438"/></>}
{['ball','basket'].includes(name)&&<><g transform={name==='basket'?'translate(200 150) scale(2.2)':'translate(200 154) scale(3.4)'}><SortingToyArt kind="ball"/></g>{name==='basket'&&<><path d="M105 188 H295 L272 263 H128Z" fill="#a9b99b"/>{[145,175,205,235,265].map(x=><path key={x} d={`M${x} 193 L${200+(x-200)*.78} 257`} stroke="#7e9979" strokeWidth="6"/>) }<path d="M119 218H281M125 239H275" stroke="#d6dda8" strokeWidth="7"/><path d="M104 190H296" stroke="#628166" strokeWidth="15" strokeLinecap="round"/></>}</>}
{name==='book'&&<HouseholdSoundDrawing id="pages"/>}
{name==='shelf'&&<><rect x="99" y="107" width="202" height="157" rx="8" fill="#bf9c73"/><rect x="115" y="123" width="170" height="121" fill="#f1e5cb"/>{['#94ac95','#d4977e','#e4c47d','#9baeb6'].map((c,i)=><rect key={c} x={128+i*35} y={145-i%2*17} width="28" height={94+i%2*17} rx="4" fill={c}/>)}<path d="M130 172H154M165 157H189M200 172H224M235 157H259M130 223H154M165 223H189M200 223H224M235 223H259" stroke="#fff2cd" strokeWidth="6"/><path d="M110 243 H290" stroke="#ad8962" strokeWidth="9"/></>}
{name==='color-balloons'&&<g className="character">
{(name==='color-balloons'?['red-balloon','yellow-balloon','blue-balloon']:[name]).map((balloon,i)=>{
 const fill=balloon==='red-balloon'?'#df443d':balloon==='yellow-balloon'?'#f2ce37':'#3889d6';
 const x=name==='color-balloons'?120+i*80:200,y=name==='color-balloons'?110+(i===1?-25:10):118;
 return <g key={balloon}><path d={`M${x} ${y+64} Q${x-20} 220 200 265`} fill="none" stroke="#a59c83" strokeWidth="3"/><ellipse cx={x} cy={y} rx={name==='color-balloons'?43:68} ry={name==='color-balloons'?54:83} fill={fill}/><path d={`M${x} ${y+(name==='color-balloons'?51:80)} l-8 13 h16 Z`} fill={fill}/><ellipse cx={x-18} cy={y-20} rx="8" ry="16" fill="#fff" opacity=".35" transform={`rotate(25 ${x-18} ${y-20})`}/></g>
})}</g>}
</>}</Modeling>
</>}
</svg>}
