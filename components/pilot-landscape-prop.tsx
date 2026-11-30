'use client';

import {useContext,useEffect,useRef,useState} from 'react';
import {MapEditorContext} from './map-layout-editor';
import {assetUrl} from '@/lib/asset-url';
import { projectGround } from '@/lib/map-projection';
import { mapPalette as p } from '@/lib/modular-map';
import { pilotAssetPath } from '@/lib/map-pilot-assets';
import type { LandscapeProp } from '@/lib/pilot-landscape';

// Individual illustrated props, with source-pixel contact anchors and uniform scale.
// Preserve the existing ground positions and depth sorting; no duplicate SVG shadow.
const illustratedProps = {
  clock: { file: 'relogio-detalhado-v01.webp', width: 1024, height: 1536, anchorX: 512, anchorY: 1470, scale: .057 },
  bollard: { file: 'balizador-detalhado-v01.webp', width: 1024, height: 1536, anchorX: 512, anchorY: 1450, scale: .023 },
  table: { file: 'cafeteria-mesa-tenda-v01.webp', width: 1415, height: 1111, anchorX: 735, anchorY: 940, scale: .06 },
  notice: { file: 'mural-detalhado-v01.webp', width: 1415, height: 1111, anchorX: 700, anchorY: 965, scale: .052 },
  lamp: { file: 'poste-detalhado-v01.webp', width: 1024, height: 1536, anchorX: 392, anchorY: 1440, scale: .072 },
  popcorn: { file: 'pipoca-detalhada-v01.webp', width: 1415, height: 1111, anchorX: 710, anchorY: 1000, scale: .062 },
  planter: { file: 'floreira-detalhada-v01.webp', width: 1536, height: 1024, anchorX: 800, anchorY: 930, scale: .04 },
};

export default function PilotLandscapeProp({ item }: { item: LandscapeProp }) {
  const editor=useContext(MapEditorContext);
  const [desktop,setDesktop]=useState(false);
  const linkPress=useRef<{x:number;y:number}|null>(null);
  useEffect(()=>{
    if(item.id!=='civic-city-notice')return;
    const media=window.matchMedia('(min-width: 701px) and (hover: hover) and (pointer: fine)');
    const update=()=>setDesktop(media.matches);
    update();
    media.addEventListener('change',update);
    return()=>media.removeEventListener('change',update);
  },[item.id]);
  const at = projectGround(item.x,item.y);
  const treeWidth = item.size ?? 105;
  const illustration = item.kind === 'clock' || item.kind === 'lamp' || item.kind === 'popcorn' || item.kind === 'planter' || item.kind === 'table' || item.kind === 'notice' || item.kind === 'bollard' ? illustratedProps[item.kind] : null;
  if (illustration) return <g data-landscape={item.id} transform={`translate(${at.x} ${at.y})`} pointerEvents="none" aria-hidden={item.id==='civic-city-notice'?undefined:true}>
    <image href={assetUrl(`${pilotAssetPath}${item.id==='civic-city-notice'?'mural-workshop-capcut-v01.webp':illustration.file}`)} x={-illustration.anchorX*illustration.scale} y={-illustration.anchorY*illustration.scale} width={illustration.width*illustration.scale} height={illustration.height*illustration.scale} preserveAspectRatio="xMidYMid meet"/>
    {item.id==='civic-city-notice'&&<g transform="scale(.052) translate(-700 -965)">
      <g transform="matrix(1 .342 0 1 430 330)">
        <text x="265" y="44" textAnchor="middle" fill="#1C1C1C" fontFamily="var(--font-gasoek), sans-serif" fontSize="36">
          {['Preencha seu','perfil no','novíssimo','ÍNDICE DOS','AMIGUINS'].map((line,i)=><tspan key={line} x="265" dy={i===0?0:42}>{line}</tspan>)}
        </text>
      </g>
    </g>}
    {item.id==='civic-city-notice'&&desktop&&!editor.enabled&&<a
      href="https://indice.amiguins.com" target="_blank" rel="noopener noreferrer"
      aria-label="Preencha seu perfil no Índice dos Amiguins (abre em nova aba)"
      style={{cursor:'pointer',pointerEvents:'all'}}
      onPointerDown={event=>{linkPress.current={x:event.clientX,y:event.clientY};}}
      onClick={event=>{
        const start=linkPress.current;
        if(start&&Math.abs(event.clientX-start.x)+Math.abs(event.clientY-start.y)>5)event.preventDefault();
        linkPress.current=null;
        event.stopPropagation();
      }}>
      <rect x={-illustration.anchorX*illustration.scale} y={-illustration.anchorY*illustration.scale}
        width={illustration.width*illustration.scale} height={illustration.height*illustration.scale} fill="transparent"/>
    </a>}
  </g>;
  return <g data-landscape={item.id} transform={`translate(${at.x} ${at.y})`} pointerEvents="none" aria-hidden="true" stroke={p.ink} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="7" cy="3" rx={item.kind==='tree'?22:19} ry="8" fill={p.ink} opacity=".12" stroke="none"/>
    {item.kind==='tree' && <image href={assetUrl(`${pilotAssetPath}rosa-arvore-isometrica-v01.webp`)} x={-treeWidth*.525} y={-treeWidth*.7} width={treeWidth} height={treeWidth*.75} preserveAspectRatio="xMidYMid meet"/>}
  </g>;
}


