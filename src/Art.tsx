import {Basket,Bookshelf,StorageBox} from './illustrations/Furniture';
import {Balloon} from './illustrations/Balloon';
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
import {colorArtLabel,colorPalette} from './colorContent';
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
{name==='box'&&<StorageBox><g transform="translate(200 109) scale(1.93)"><SortingToyArt kind="blocks"/></g></StorageBox>}
{name==='ball'&&<g transform="translate(200 158) scale(3.4)"><SortingToyArt kind="ball"/></g>}
{name==='basket'&&<Basket><g transform="translate(200 127) scale(2.55)"><SortingToyArt kind="ball"/></g></Basket>}
{name==='book'&&<HouseholdSoundDrawing id="pages"/>}
{name==='shelf'&&<Bookshelf/>}
{name==='color-balloons'&&<g className="character">
 <path d="M126 184Q129 235 200 266Q267 238 274 184M200 266Q176 193 200 148" fill="none" stroke="#99876b" strokeWidth="3"/>
 <g transform="translate(111 121) rotate(-14) scale(.69)"><Balloon fill={colorPalette.red.fill}/></g>
 <g transform="translate(289 121) rotate(14) scale(.69)"><Balloon fill={colorPalette.blue.fill}/></g>
 <g transform="translate(200 84) scale(.71)"><Balloon fill={colorPalette.yellow.fill}/></g>
</g>}
</>}</Modeling>
</>}
</svg>}
