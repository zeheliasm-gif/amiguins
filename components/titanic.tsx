import {assetUrl} from '@/lib/asset-url';
import {MovableMapElement} from './map-layout-editor';

// The sprite includes the waterline foam, with transparent gaps showing the
// existing sea texture. Keep its aspect ratio and move the ship/wake together.
export default function Titanic(){return <MovableMapElement id="titanic" selectionBounds={{x:1740,y:1395,width:170,height:170*1024/1536}}><g pointerEvents="none" role="img" aria-label="Titanic navegando no mar, com Jack e Rose de braços abertos na proa e Roberto Carlos cantando no convés da popa">
  <image href={assetUrl('/images/modular/titanic-navegando-v01.webp')} x="1740" y="1395" width="170" height={170*1024/1536} preserveAspectRatio="xMidYMid meet"/>
  <MovableMapElement id="titanic-jack-rose">
    <image href={assetUrl('/images/modular/titanic-jack-rose-v01.webp')} x="1888" y="1470" width="9.375" height="10"/>
  </MovableMapElement>
  <MovableMapElement id="titanic-roberto-carlos">
    <image href={assetUrl('/images/modular/titanic-roberto-carlos-v01.webp')} x="1763" y="1422" width="6" height="9"/>
  </MovableMapElement>
</g></MovableMapElement>;}
