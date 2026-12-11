import {assetUrl} from '@/lib/asset-url';
import {useContext} from 'react';
import {MovableMapElement,MapElementScope} from './map-layout-editor';
import { civicRenderedAssets } from '@/lib/civic-rendered-assets';
import { uprightProjection } from '@/lib/map-projection';
const prefeituraLights = [
  [209,487], [266,517], [328,552], [495,584], [563,565], [626,546],
  [674,530], [742,512], [810,494], [870,478], [928,462], [988,444],
  [1053,423], [1129,401], [1201,378], [1260,357],
  [205,745], [260,775], [328,814], [384,846], [490,854], [553,836],
  [618,817], [994,702], [1078,692], [1142,674], [1204,654], [1259,636],
];

export default function CivicRenderedProp({kind,x=0,y=0,locked=false}:{kind:string;x?:number;y?:number;locked?:boolean}){
  const scope=useContext(MapElementScope);
  const art=civicRenderedAssets[kind];
  if(!art)return null;
  const projection=art.risingSlope!==undefined?uprightProjection(art.risingSlope,art.fallingSlope!).transform:undefined;
  return <MovableMapElement id={`${scope}/${kind}/${x}/${y}`} locked={locked}><g data-civic-art={kind} transform={`translate(${(x-y)*.5196152423} ${(x+y)*.3})`}><g transform={projection}><g transform={`scale(${art.mirror?-art.scale:art.scale} ${art.scale})`}><image href={assetUrl(`/images/modular/${art.file}`)} x={-art.anchorX} y={-art.anchorY} width={art.width} height={art.height} pointerEvents="none"/>
    {kind === 'prefeitura' && <svg x={-art.anchorX} y={-art.anchorY} width={art.width} height={art.height} viewBox="0 0 1417 1110" className="christmas-lights" aria-hidden="true" pointerEvents="none">
      {prefeituraLights.map(([cx, cy], index) => <circle key={`${cx}-${cy}`} className="prefeitura-light" cx={cx} cy={cy} r="12" fill="#fff6c8" style={{animationDelay: `-${(index % 3) * .6}s`}}/>)}
    </svg>}
    {kind === 'tavernPodcast' && <g pointerEvents="none" aria-label="Fala TavernIN — mesa de podcast sem pessoas">
      <circle cx={797-art.anchorX} cy={437-art.anchorY} r="10" fill="#ff2828">
        <animate attributeName="opacity" values="1;.2;1" dur="1.6s" repeatCount="indefinite"/>
      </circle>
    </g>}
  </g></g></g></MovableMapElement>;
}
