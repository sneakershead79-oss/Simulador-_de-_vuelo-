import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import './style.css';

document.querySelector('#app').innerHTML = `
<header><div><div class="brand">BCN<span>FLIGHT</span> LAB</div><div class="sub">A320 · SIMULADOR EDUCATIVO</div></div><div class="airport-select"><label for="airportSelect">AEROPUERTO</label><select id="airportSelect" aria-label="Seleccionar aeropuerto"><option value="lebl">Barcelona-El Prat · LEBL</option><option value="northbay">Northbay International · ficticio</option></select></div><div class="status" id="status">● ESTACIONADO · LEBL</div></header>
<main>
<section>
 <div class="panel"><div class="panel-title"><span>VISTA 3D · CABINA AIRBUS A320</span><span>LEBL · BARCELONA-EL PRAT</span></div><div id="scene"><div class="scene-tag" id="viewtag">PUESTO DE PILOTAJE · CAPITÁN</div><div class="camera-picker"><label for="cameraSelect">CÁMARA</label><select id="cameraSelect" aria-label="Seleccionar cámara"><optgroup label="CABINA"><option value="0">Comandante</option><option value="1">Panel principal</option><option value="2">Overhead</option><option value="3">Pedestal</option><option value="4">MCDU</option><option value="5">Copiloto</option></optgroup><optgroup label="EXTERIOR · VIDEOJUEGO"><option value="6">Seguimiento trasero</option><option value="7">Órbita libre 360°</option><option value="8">Frontal del avión</option><option value="9">Vista lateral</option><option value="10">Vista superior</option><option value="11">Cinemática diagonal</option></optgroup></select><div class="camera-tip" id="cameraTip">Selecciona una perspectiva</div></div><div class="scene-loading" id="modelstatus">PREPARANDO CABINA 3D A320…</div></div></div>
 <div class="panel" style="margin-top:14px"><div class="panel-title"><span>CABINA DE VUELO · INSTRUMENTOS PRINCIPALES</span><span>DATOS DEL SIMULADOR</span></div>
  <div class="instruments">
   <div class="instrument"><h3>VELOCIDAD INDICADA</h3><div class="readout"><span class="big" id="ias">0</span><span class="unit">NUDOS</span></div><div class="scale"><i id="iasbar"></i></div><div class="unit" style="margin-top:9px">OBJETIVO / VLS / VAPP · INDICACIÓN DE PRÁCTICA</div></div>
   <div class="instrument"><h3>ALTITUD</h3><div class="readout"><span class="big" id="alt">0</span><span class="unit">FT</span></div><div class="scale"><i id="altbar"></i></div><div class="unit" style="margin-top:9px">BARO 1013 HPA · AJUSTE QNH DE PRÁCTICA</div></div>
   <div class="instrument"><h3>VELOCIDAD VERTICAL</h3><div class="readout"><span class="big" id="vs">0</span><span class="unit">PIES/MIN</span></div><div class="unit" style="margin-top:12px">ACTITUD DE CABECEO / TRAYECTORIA</div></div>
   <div class="instrument"><h3>RUMBO</h3><div class="readout"><span class="big" id="hdg">240</span><span class="unit">°</span></div><div class="unit" style="margin-top:12px">RUMBO MAGNÉTICO · DERROTA</div></div>
  </div>
  <div class="smallgrid"><div class="metric"><label>FASE DE VUELO</label><strong id="phase">ESTACIONADO</strong></div><div class="metric"><label>EMPUJE</label><strong id="thrust">0%</strong></div><div class="metric"><label>FLAPS</label><strong id="flapread">0</strong></div></div>
 </div>
</section>
<aside>
 <div class="panel"><div class="panel-title"><span>CONTROLES DE VUELO</span><span>MANUAL</span></div><div class="controls">
  <div class="row"><label for="throttle">PALANCAS DE EMPUJE</label><span class="value" id="throttleval">0%</span></div><input id="throttle" type="range" min="0" max="100" value="0">
  <div class="row"><label for="pitch">CABECEO / ELEVADOR</label><span class="value" id="pitchval">0°</span></div><input id="pitch" type="range" min="-10" max="15" value="0">
  <div class="row"><label for="bank">ALABEO / ALERÓN</label><span class="value" id="bankval">0°</span></div><input id="bank" type="range" min="-30" max="30" value="0">
  <div class="row"><label for="rudder">TIMÓN DE DIRECCIÓN / GUIÑADA</label><span class="value" id="rudderval">0°</span></div><input id="rudder" type="range" min="-15" max="15" value="0">
  <div class="row"><label for="flaps">FLAPS</label><span class="value" id="flapsval">0</span></div><select id="flaps" style="width:100%"><option value="0">0 · REPLEGADOS</option><option value="1">1 · CONFIGURACIÓN 1</option><option value="2">2 · CONFIGURACIÓN 2</option><option value="3">3 · CONFIGURACIÓN 3</option><option value="4">LLENO</option></select>
  <div class="toggles"><div class="toggle">Tren de aterrizaje <button id="gear">ABAJO</button></div><div class="toggle">Freno de estacionamiento <button id="brake">ACTIVADO</button></div></div>
  <div class="actions"><button class="primary" id="start">INICIAR VUELO</button><button id="pause">PAUSAR</button><button id="reset" class="danger">REINICIAR ESCENARIO</button><button id="camera">CAMBIAR CÁMARA</button></div>
  <div class="easy-mode">
   <div class="easy-heading"><strong>VUELO FÁCIL · CONTROLA CON EL MÓVIL</strong><span id="motionstatus">Control por movimiento desactivado</span></div>
   <p>Inclina el móvil hacia delante o atrás para subir o bajar el morro. Inclínalo a izquierda o derecha para girar.</p>
   <div class="easy-actions"><button id="motiontoggle" class="primary">ACTIVAR CONTROL POR MOVIMIENTO</button><button id="motioncalibrate">CENTRAR MÓVIL</button></div>
   <div class="easy-hint">Sujeta el móvil en posición cómoda y pulsa activar. En iPhone, acepta el permiso de movimiento cuando aparezca.</div>
  </div>
  <div class="keyboard-help"><strong>ATAJOS DE TECLADO</strong><span>W / S · Cabeceo</span><span>A / D · Alabeo</span><span>Q / E · Guiñada</span><span>↑ / ↓ · Aumentar o reducir empuje</span><span>ESPACIO · Pausar / reanudar</span></div>
 </div></div>
 <div class="panel"><div class="panel-title"><span>SECUENCIA PREVIA AL VUELO</span><span>DEMOSTRACIÓN</span></div><div class="checklist" id="checks">
  <div class="check"><i class="lamp ok"></i> Aeronave en estado inicial (apagada)</div><div class="check"><i class="lamp"></i> Energía externa / baterías</div><div class="check"><i class="lamp"></i> Bombas de combustible / APU</div><div class="check"><i class="lamp"></i> Secuencia de arranque de motores</div><div class="check"><i class="lamp"></i> Comprobación de controles de vuelo</div><div class="check"><i class="lamp"></i> Autorización de rodaje / configuración de despegue</div>
 </div><div class="note">Procedimientos simplificados de demostración. No es una lista oficial de Airbus ni contiene datos operacionales reales.</div></div>

 <div class="panel"><div class="panel-title"><span>MCDU · PLAN DE VUELO</span><span>MODO PRÁCTICA</span></div>
  <div class="controls">
   <div class="row"><label>ORIGEN / DESTINO</label><span class="value">LEBL → LEPA</span></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
    <label class="unit">ORIGEN<input id="origin" value="LEBL" maxlength="4" style="display:block;width:100%;margin-top:5px;text-transform:uppercase;background:#07111b;color:#b9f4e9;border:1px solid #355165;border-radius:6px;padding:9px;font:14px 'DM Mono'"></label>
    <label class="unit">DESTINO<input id="destination" value="LEPA" maxlength="4" style="display:block;width:100%;margin-top:5px;text-transform:uppercase;background:#07111b;color:#b9f4e9;border:1px solid #355165;border-radius:6px;padding:9px;font:14px 'DM Mono'"></label>
   </div>
   <div class="row"><label>NIVEL DE VUELO</label><span class="value" id="flval">FL120</span></div><input id="flightlevel" type="range" min="50" max="390" step="10" value="120">
   <div class="row"><label>RUMBO INICIAL</label><span class="value" id="routehdg">240°</span></div>
   <button id="loadroute" class="primary" style="width:100%;margin-top:10px">CARGAR PLAN DE VUELO</button>
   <div id="routefeedback" class="unit" style="margin-top:10px;line-height:1.6">SIN PLAN DE VUELO · INTRODUCE CÓDIGOS OACI</div>
  </div>
 </div>
</aside>
</main>
<footer>Prototipo educativo no certificado. No usar para entrenamiento real, navegación ni decisiones operacionales. Ortofoto oficial ICGC/IGN · cartografía AMB. Modelo de cabina: FlightGear A320-family, GPL-2.0; conversión 3D de radebit/flight-simulator. Sin afiliación ni respaldo de Airbus.</footer>
`;

const mount = document.getElementById('scene');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bc6dc);
scene.fog = new THREE.Fog(0x9bc6dc, 1800, 6500);
const camera = new THREE.PerspectiveCamera(62, mount.clientWidth/mount.clientHeight, .1, 12000);
camera.position.set(0,12,0);
const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(mount.clientWidth,mount.clientHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xd8edff,0x59644b,2.1));
const sun = new THREE.DirectionalLight(0xffedcf,2.7);
sun.position.set(-900,1300,-400);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);
sun.shadow.camera.left=-1400;sun.shadow.camera.right=1400;sun.shadow.camera.top=1400;sun.shadow.camera.bottom=-1400;
scene.add(sun);
const groundCanvas=document.createElement('canvas');groundCanvas.width=512;groundCanvas.height=512;
const gctx=groundCanvas.getContext('2d');gctx.fillStyle='#667b52';gctx.fillRect(0,0,512,512);
for(let i=0;i<18000;i++){const c=75+Math.floor(Math.random()*42);gctx.fillStyle='rgba('+c+','+(c+18)+','+(c-28)+',0.28)';gctx.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*3,1+Math.random()*3)}
const grassTex=new THREE.CanvasTexture(groundCanvas);grassTex.wrapS=grassTex.wrapT=THREE.RepeatWrapping;grassTex.repeat.set(28,28);grassTex.colorSpace=THREE.SRGBColorSpace;
const ground=new THREE.Mesh(new THREE.PlaneGeometry(9000,9000),new THREE.MeshStandardMaterial({map:grassTex,roughness:1}));
ground.rotation.x=-Math.PI/2;ground.position.y=-2;ground.receiveShadow=true;scene.add(ground);
const sea=new THREE.Mesh(new THREE.PlaneGeometry(9000,3000),new THREE.MeshStandardMaterial({color:0x3b91ad,roughness:.35,metalness:.12}));
sea.rotation.x=-Math.PI/2;sea.position.set(0,-1.7,-3900);scene.add(sea);
const airport=new THREE.Group();scene.add(airport);
const asphaltCanvas=document.createElement('canvas');asphaltCanvas.width=512;asphaltCanvas.height=512;
const actx=asphaltCanvas.getContext('2d');actx.fillStyle='#30373b';actx.fillRect(0,0,512,512);
for(let i=0;i<24000;i++){const n=35+Math.floor(Math.random()*28);actx.fillStyle='rgba('+n+','+(n+3)+','+(n+5)+',0.22)';actx.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,1+Math.random()*2)}
const asphaltTex=new THREE.CanvasTexture(asphaltCanvas);asphaltTex.wrapS=asphaltTex.wrapT=THREE.RepeatWrapping;asphaltTex.repeat.set(3,22);asphaltTex.colorSpace=THREE.SRGBColorSpace;
const asphaltMat=new THREE.MeshStandardMaterial({map:asphaltTex,color:0xffffff,roughness:.96});
const shoulderMat=new THREE.MeshStandardMaterial({color:0x777b78,roughness:1});
const markingMat=new THREE.MeshBasicMaterial({color:0xf2f1e8});
const yellowMat=new THREE.MeshBasicMaterial({color:0xf0c94c});
const lightMat=new THREE.MeshStandardMaterial({color:0xbfe9ff,emissive:0x7bcfff,emissiveIntensity:1.7});
function flatMark(parent,w,l,x,z,mat=markingMat,y=.48){const m=new THREE.Mesh(new THREE.BoxGeometry(w,.035,l),mat);m.position.set(x,y,z);parent.add(m);return m}
function runwayLabel(parent,text,x,z,rot=0){
 const c=document.createElement('canvas');c.width=256;c.height=128;const q=c.getContext('2d');q.clearRect(0,0,256,128);q.fillStyle='#f7f7ee';q.font='bold 92px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText(text,128,66);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(24,12),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide}));
 m.rotation.x=-Math.PI/2;m.rotation.z=rot;m.position.set(x,.53,z);parent.add(m);
}
function makeRunway(x,z,length,width,yaw,labelA,labelB){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yaw;airport.add(g);
 const shoulder=new THREE.Mesh(new THREE.BoxGeometry(width+14,.5,length+24),shoulderMat);shoulder.position.y=-.45;g.add(shoulder);
 const r=new THREE.Mesh(new THREE.BoxGeometry(width,.55,length),asphaltMat);r.position.y=-.12;r.receiveShadow=true;g.add(r);
 // Runway edge lines and broken centreline.
  flatMark(g,1.35,length-30,-width/2+3,0,markingMat,.2);flatMark(g,1.35,length-30,width/2-3,0,markingMat,.2);
  for(let zz=-length/2+75;zz<length/2-65;zz+=30)flatMark(g,.9,18,0,zz,markingMat,.22);
  for(const sign of [-1,1]){
   const endZ=sign*(length/2-48);
   for(let n=0;n<Math.max(8,Math.floor(width/3.2));n++)flatMark(g,1.65,18,-width/2+5+n*3.15,endZ,markingMat,.23);
   for(const off of [-13,13])flatMark(g,7,48,off,sign*(length/2-310),markingMat,.23);
   for(let row=0;row<5;row++){const distance=length/2-430-row*150;if(distance>80)for(const side of [-1,1])for(let bar=0;bar<Math.max(1,Math.floor((width-18)/13));bar++)flatMark(g,1.6,18,side*(14+bar*3.2),sign*distance,markingMat,.23)}
   flatMark(g,width-12,1.8,-width/2+6,sign*(length/2-20),markingMat,.23);
   runwayLabel(g,sign>0?labelB:labelA,0,sign*(length/2-32),sign>0?Math.PI:0);
  }
  for(let zz=-length/2+24;zz<=length/2-24;zz+=30)for(const xx of [-width/2-3,width/2+3]){
   const l=new THREE.Mesh(new THREE.BoxGeometry(1.15,.55,1.15),lightMat);l.position.set(xx,.12,zz);g.add(l);
  }
  const thresholdGreen=new THREE.MeshStandardMaterial({color:0x61e7a5,emissive:0x27bd7a,emissiveIntensity:1.8});
  const runwayRed=new THREE.MeshStandardMaterial({color:0xff5d56,emissive:0xc92520,emissiveIntensity:1.5});
  for(const sign of [-1,1])for(let i=0;i<8;i++){
   const green=new THREE.Mesh(new THREE.BoxGeometry(1.2,.65,1.2),thresholdGreen);green.position.set(-width/2+5+i*(width-10)/7,.16,sign*(length/2-8));g.add(green);
   const red=new THREE.Mesh(new THREE.BoxGeometry(1.2,.65,1.2),runwayRed);red.position.set(-width/2+5+i*(width-10)/7,.16,-sign*(length/2-8));g.add(red);
  }
  return g;
}
// LEBL: pistas colocadas con coordenadas WGS84 y dimensiones publicadas por ENAIRE AIP AD 2-LEBL.
// Sistema local ENU: X=Este, Z=Norte. Referencia del escenario: ARP 41°17'49"N 002°04'42"E.
const airportReference={lat:41+17/60+49/3600,lon:2+4/60+42/3600};
function geoToLocal(lat,lon){
 const lat0=airportReference.lat*Math.PI/180;
 return {
  x:(lon-airportReference.lon)*111319.490793*Math.cos(lat0),
  z:(lat-airportReference.lat)*111319.490793
 };
}
function runwayFromCoordinates(labelA,labelB,a,b,length,width){
 const A=geoToLocal(a.lat,a.lon),B=geoToLocal(b.lat,b.lon);
 const dx=B.x-A.x,dz=B.z-A.z;
 const measured=Math.hypot(dx,dz);
 const centerX=(A.x+B.x)/2,centerZ=(A.z+B.z)/2;
 const yaw=Math.atan2(dx,dz);
 const runway=makeRunway(centerX,centerZ,length,width,yaw,labelA,labelB);
 runway.userData={source:'ENAIRE AIP AD 2-LEBL',publishedLengthM:length,coordinateDistanceM:Math.round(measured),widthM:width,thresholdA:A,thresholdB:B};
 return runway;
}
// 06L/24R: 3.352 m. El umbral 06L está desplazado 430 m; se usa el extremo físico publicado.
runwayFromCoordinates('06L','24R',
 {lat:41+17/60+35.680/3600,lon:2+4/60+2.190/3600},
 {lat:41+18/60+20.614/3600,lon:2+6/60+13.432/3600},3352,60);
// 06R/24L: 2.660 m.
runwayFromCoordinates('06R','24L',
 {lat:41+16/60+56.324/3600,lon:2+4/60+27.663/3600},
 {lat:41+17/60+31.999/3600,lon:2+6/60+11.811/3600},2660,60);
// 02/20: 2.528 m. El extremo 20 se mantiene como pista física, aunque no esté disponible para aterrizajes.
runwayFromCoordinates('02','20',
 {lat:41+17/60+15.93/3600,lon:2+5/60+5.38/3600},
 {lat:41+18/60+33.46/3600,lon:2+5/60+40.75/3600},2528,45);
function taxiway(x,z,w,l,yaw=0){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yaw;airport.add(g);
 const t=new THREE.Mesh(new THREE.BoxGeometry(w,.35,l),new THREE.MeshStandardMaterial({color:0x555d5d,roughness:1}));t.position.y=-.45;g.add(t);
 for(let zz=-l/2+25;zz<l/2-15;zz+=28)flatMark(g,.35,18,0,zz,yellowMat,-.24);
 return g;
}
// Parallel taxiway spines aligned with the runway axes.
taxiway(505,190,25,2900,THREE.MathUtils.degToRad(65.5));
taxiway(785,-1050,24,2350,THREE.MathUtils.degToRad(65.5));
taxiway(1090,160,22,2250,THREE.MathUtils.degToRad(18.9));
// Curved high-speed exits and connectors, with continuous yellow guidance lines.
function taxiwayCurve(points,width=22){
 const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(p[0],-.19,p[1])));
 const samples=curve.getPoints(Math.max(24,points.length*12)),verts=[],indices=[];
 for(let i=0;i<samples.length;i++){
  const tangent=curve.getTangent(i/(samples.length-1)).normalize(),normal=new THREE.Vector3(-tangent.z,0,tangent.x).normalize();
  const left=samples[i].clone().addScaledVector(normal,width/2),right=samples[i].clone().addScaledVector(normal,-width/2);
  verts.push(left.x,left.y,left.z,right.x,right.y,right.z);
  if(i<samples.length-1){const n=i*2;indices.push(n,n+1,n+2,n+1,n+3,n+2)}
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
 const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0x555d5d,roughness:.98,side:THREE.DoubleSide}));mesh.receiveShadow=true;airport.add(mesh);
 const lineGeo=new THREE.BufferGeometry().setFromPoints(samples.map(p=>new THREE.Vector3(p.x,.02,p.z)));
 airport.add(new THREE.Line(lineGeo,new THREE.LineBasicMaterial({color:0xf0c94c})));
}
taxiwayCurve([[-340,-1620],[-250,-1450],[-90,-1260],[120,-1030],[310,-780],[430,-520],[500,-260],[520,-40],[610,160]],24);
taxiwayCurve([[2100,950],[1930,780],[1750,620],[1530,460],[1310,320],[1080,180],[820,30],[600,-120]],24);
taxiwayCurve([[1360,1360],[1300,1120],[1200,850],[1080,600],[1010,370],[960,150]],20);
taxiwayCurve([[520,-120],[450,-340],[380,-580],[280,-800],[120,-1030]],18);
function building(x,z,w,h,d,color=0xb9c2c2){
 const b=new THREE.Group();b.position.set(x,0,z);airport.add(b);
 const shell=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,roughness:.78}));shell.position.y=h/2-1;shell.castShadow=true;shell.receiveShadow=true;b.add(shell);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(w+3,1.2,d+3),new THREE.MeshStandardMaterial({color:0x737d80,roughness:.8}));roof.position.y=h;b.add(roof);
 for(let xx=-w/2+12;xx<w/2-8;xx+=18){const win=new THREE.Mesh(new THREE.BoxGeometry(11,Math.max(3,h*.38),.35),new THREE.MeshStandardMaterial({color:0x356b7b,metalness:.25,roughness:.24,emissive:0x10232b}));win.position.set(xx,h*.53,d/2+.22);b.add(win)}
 return b;
}
building(470,-1830,440,35,110,0xb6c1c3);
building(540,-1610,260,22,70,0x9faeb0);
building(360,-1230,180,18,90,0xaab4b4);
building(-570,-1500,230,24,90,0x9da8a9);
building(-480,-2070,190,20,80,0xaab3b1);
// Apron, stands, gate markings and jet bridges
const apron=new THREE.Mesh(new THREE.BoxGeometry(650,.45,560),new THREE.MeshStandardMaterial({color:0x777e7e,roughness:1}));apron.position.set(470,-.55,-1530);airport.add(apron);
for(let i=0;i<9;i++){
 const z=-110+i*58;
 flatMark(airport,2,38,190,z,yellowMat,.0);
 flatMark(airport,60,2,245,z,markingMat,.0);
 const bridge=new THREE.Mesh(new THREE.BoxGeometry(42,5,7),new THREE.MeshStandardMaterial({color:0xbfc8c7,metalness:.25,roughness:.6}));bridge.position.set(300,8,z);airport.add(bridge);
 const support=new THREE.Mesh(new THREE.BoxGeometry(5,8,5),new THREE.MeshStandardMaterial({color:0x899394}));support.position.set(318,4,z);airport.add(support);
}
// Terminal T1-inspired airside frontage: glass curtain wall, roof canopy, structural ribs and gate piers.
const terminalDetail=new THREE.Group();airport.add(terminalDetail);
const terminalGlass=new THREE.MeshPhysicalMaterial({color:0x8db8c1,metalness:.28,roughness:.2,transparent:true,opacity:.72,clearcoat:.8});
const terminalFrame=new THREE.MeshStandardMaterial({color:0x657579,metalness:.48,roughness:.42});
const terminalRoof=new THREE.MeshStandardMaterial({color:0xc5c9c4,metalness:.22,roughness:.62});
const terminalInterior=new THREE.MeshStandardMaterial({color:0x34434a,roughness:.85});
const terminalWall=new THREE.Mesh(new THREE.BoxGeometry(1.2,22,510),terminalGlass);terminalWall.position.set(249,12,-1530);terminalDetail.add(terminalWall);
const terminalBack=new THREE.Mesh(new THREE.BoxGeometry(1.4,22,510),terminalInterior);terminalBack.position.set(251.1,12,-1530);terminalDetail.add(terminalBack);
const canopy=new THREE.Mesh(new THREE.BoxGeometry(455,3.2,132),terminalRoof);canopy.position.set(470,25,-1828);terminalDetail.add(canopy);
const canopyUnderside=new THREE.Mesh(new THREE.BoxGeometry(450,.45,128),new THREE.MeshStandardMaterial({color:0x45545a,roughness:.8}));canopyUnderside.position.set(470,23.25,-1828);terminalDetail.add(canopyUnderside);
for(let z=-1780;z<=-1280;z+=18){
 const mullion=new THREE.Mesh(new THREE.BoxGeometry(.32,21,.42),terminalFrame);mullion.position.set(248.25,12,z);terminalDetail.add(mullion);
}
for(let z=-1760;z<=-1300;z+=58){
 const pier=new THREE.Mesh(new THREE.BoxGeometry(2.2,22,2.2),terminalFrame);pier.position.set(247,12,z);terminalDetail.add(pier);
 const gateSign=document.createElement('canvas');gateSign.width=256;gateSign.height=96;
 const gs=gateSign.getContext('2d');gs.fillStyle='#102b3c';gs.fillRect(0,0,256,96);gs.fillStyle='#eaf4ef';gs.font='bold 54px Arial';gs.textAlign='center';gs.fillText('G'+String(Math.round((z+110)/58+1)).padStart(2,'0'),128,66);
 const gateTex=new THREE.CanvasTexture(gateSign);gateTex.colorSpace=THREE.SRGBColorSpace;
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(10,3.8),new THREE.MeshBasicMaterial({map:gateTex}));
 sign.position.set(246,18,z);sign.rotation.y=Math.PI/2;terminalDetail.add(sign);
 // Telescopic passenger boarding bridge with glazed corridor, articulated head and support tower.
 const bridgeBase=new THREE.Mesh(new THREE.BoxGeometry(34,4.2,5.2),terminalGlass);bridgeBase.position.set(287,9,z);terminalDetail.add(bridgeBase);
 const bridgeRoof=new THREE.Mesh(new THREE.BoxGeometry(35,1,6),terminalFrame);bridgeRoof.position.set(287,11.5,z);terminalDetail.add(bridgeRoof);
 const bridgeHead=new THREE.Mesh(new THREE.BoxGeometry(7,5.2,7.2),terminalGlass);bridgeHead.position.set(306,8.5,z);terminalDetail.add(bridgeHead);
 const bridgeWheel=new THREE.Mesh(new THREE.CylinderGeometry(.75,.75,1,12),terminalFrame);bridgeWheel.rotation.z=Math.PI/2;bridgeWheel.position.set(303,3.8,z);terminalDetail.add(bridgeWheel);
}
for(let x=270;x<690;x+=35){
 const roofRib=new THREE.Mesh(new THREE.BoxGeometry(.45,2.4,126),terminalFrame);roofRib.position.set(x,26.8,-1828);terminalDetail.add(roofRib);
}
for(let z=-2040;z<=-1020;z+=90){
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.42,.55,13,8),terminalFrame);pole.position.set(220,6.5,z);terminalDetail.add(pole);
 const lamp=new THREE.Mesh(new THREE.BoxGeometry(2.2,.35,.8),lightMat);lamp.position.set(220,13,z);terminalDetail.add(lamp);
}
// Apron stand markings, lead-in lines, stop bars and illuminated stand identifiers.
const greenTaxiLight=new THREE.MeshStandardMaterial({color:0x68d8a4,emissive:0x1b8c5a,emissiveIntensity:1.6});
for(let gate=0;gate<9;gate++){
 const z=-1760+gate*58;
 flatMark(airport,1.1,58,214,z,yellowMat,.08);
 flatMark(airport,44,1.2,272,z,markingMat,.08);
 for(let d=-18;d<=18;d+=9){
  const stop=new THREE.Mesh(new THREE.BoxGeometry(.7,.12,.7),greenTaxiLight);stop.position.set(238,.15,z+d);airport.add(stop);
 }
 const standBox=new THREE.Mesh(new THREE.BoxGeometry(22,.08,18),new THREE.MeshBasicMaterial({color:0x3e9b86,wireframe:true}));standBox.position.set(350,.12,z);airport.add(standBox);
}
// Parked narrow-body aircraft, ground-service vehicles and stand equipment.
function parkedAircraft(x,z,yaw= Math.PI/2){
 const g=new THREE.Group();g.position.set(x,1.5,z);g.rotation.y=yaw;airport.add(g);
 const fusMat=new THREE.MeshStandardMaterial({color:0xe9ecec,metalness:.12,roughness:.55});
 const navy=new THREE.MeshStandardMaterial({color:0x173b58,roughness:.6});
 const body=new THREE.Mesh(new THREE.CylinderGeometry(1.65,1.65,36,18),fusMat);body.rotation.x=Math.PI/2;g.add(body);
 const nose=new THREE.Mesh(new THREE.SphereGeometry(1.62,16,10),fusMat);nose.scale.set(1,1,1.2);nose.position.z=-18;g.add(nose);
 const wings=new THREE.Mesh(new THREE.BoxGeometry(42,.65,7),fusMat);wings.position.set(0,-.35,1);g.add(wings);
 const tail=new THREE.Mesh(new THREE.BoxGeometry(15,.5,4),fusMat);tail.position.set(0,2,15);g.add(tail);
 const fin=new THREE.Mesh(new THREE.BoxGeometry(.8,7,5),navy);fin.position.set(0,5,15);g.add(fin);
 for(const ex of [-11,11]){const eng=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,6,14),navy);eng.rotation.x=Math.PI/2;eng.position.set(ex,-2,1);g.add(eng)}
 for(const wz of [-13,12])for(const wx of [-1.6,1.6]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.3,10),new THREE.MeshStandardMaterial({color:0x171a1c}));wheel.rotation.z=Math.PI/2;wheel.position.set(wx,-2,wz);g.add(wheel)}
 return g;
}
const parkedAircraftGroups=[];
for(let i=0;i<6;i++)parkedAircraftGroups.push(parkedAircraft(405,-1765+i*54,Math.PI/2));
// Detailed airside ground-service fleet: pushback tractors, baggage trains, fuel and catering trucks.
const serviceWhite=new THREE.MeshStandardMaterial({color:0xe3e6e3,roughness:.78});
const serviceBlue=new THREE.MeshStandardMaterial({color:0x24516b,roughness:.72});
const serviceYellow=new THREE.MeshStandardMaterial({color:0xe6b83f,roughness:.75});
const serviceGlass=new THREE.MeshStandardMaterial({color:0x315e6c,metalness:.2,roughness:.2});
const rubber=new THREE.MeshStandardMaterial({color:0x171b1d,roughness:1});
function serviceVehicle(x,z,type=0){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=-Math.PI/2;airport.add(g);
 const chassis=new THREE.Mesh(new THREE.BoxGeometry(3.2,1.05,7.2),type===2?serviceYellow:serviceWhite);chassis.position.y=1.35;g.add(chassis);
 const cab=new THREE.Mesh(new THREE.BoxGeometry(2.9,2.1,2.5),serviceWhite);cab.position.set(0,2.55,-1.7);g.add(cab);
 const wind=new THREE.Mesh(new THREE.BoxGeometry(2.55,1.15,.12),serviceGlass);wind.position.set(0,2.75,-2.98);g.add(wind);
 for(const xx of [-1.25,1.25])for(const zz of [-2.4,2.35]){
  const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.58,.58,.34,12),rubber);wheel.rotation.z=Math.PI/2;wheel.position.set(xx,.72,zz);g.add(wheel);
 }
 if(type===0){
  const tank=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,4.8,16),new THREE.MeshStandardMaterial({color:0xd9dfe0,metalness:.35,roughness:.4}));tank.rotation.x=Math.PI/2;tank.position.set(0,2.25,1.5);g.add(tank);
  const stripe=new THREE.Mesh(new THREE.BoxGeometry(3.25,.25,4.5),serviceYellow);stripe.position.set(0,2.3,1.5);g.add(stripe);
 }else if(type===1){
  const box=new THREE.Mesh(new THREE.BoxGeometry(3.1,3.3,3.7),serviceWhite);box.position.set(0,3.15,1.55);g.add(box);
  const lift=new THREE.Mesh(new THREE.BoxGeometry(3.3,.22,4.5),serviceYellow);lift.position.set(0,4.9,1.6);g.add(lift);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(.18,2.2,.18),serviceBlue);arm.position.set(1.2,3.9,2.8);arm.rotation.x=-.3;g.add(arm);
 }else if(type===2){
  const tug=new THREE.Mesh(new THREE.BoxGeometry(2.8,1.5,3.6),serviceYellow);tug.position.set(0,1.9,1.7);g.add(tug);
  for(let n=0;n<3;n++){const cart=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.1,2.8),serviceWhite);cart.position.set(0,1.2,5+n*3.1);g.add(cart);for(const xx of [-.9,.9]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.2,10),rubber);w.rotation.z=Math.PI/2;w.position.set(xx,.55,5+n*3.1);g.add(w)}}
 }else{
  const stairs=new THREE.Group();
  for(let n=0;n<7;n++){const step=new THREE.Mesh(new THREE.BoxGeometry(2.4,.22,1.15),serviceBlue);step.position.set(0,1.4+n*.45,1+n*.48);stairs.add(step)}
  const rail=new THREE.Mesh(new THREE.BoxGeometry(.12,3.1,.12),serviceYellow);rail.position.set(-1.25,2.8,2.5);stairs.add(rail);g.add(stairs);
 }
 const beacon=new THREE.Mesh(new THREE.SphereGeometry(.22,8,6),new THREE.MeshStandardMaterial({color:0xff9b37,emissive:0xd65c12,emissiveIntensity:1.8}));beacon.position.set(0,3.8,-1.4);g.add(beacon);
 return g;
}
for(let i=0;i<8;i++)serviceVehicle(275+(i%3)*20,-1780+i*48,i%4);
// T2 terminal complex: separate main hall, satellite piers and remote stand apron.
// Footprint and massing are reconstructed from the ENAIRE LEBL ground-movement chart;
// architectural details are visual approximations pending a licensed AMB GLB tile import.
const t2=new THREE.Group();t2.name='Terminal T2 · LEBL';airport.add(t2);
const t2Concrete=new THREE.MeshStandardMaterial({color:0xb8b8b0,roughness:.82});
const t2Glass=new THREE.MeshPhysicalMaterial({color:0x7fa7b4,metalness:.22,roughness:.24,transparent:true,opacity:.78});
const t2Roof=new THREE.MeshStandardMaterial({color:0x727d7e,metalness:.16,roughness:.72});
function t2Block(x,z,w,h,d){
 const shell=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),t2Concrete);shell.position.set(x,h/2,z);shell.castShadow=true;shell.receiveShadow=true;t2.add(shell);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(w+3,1.4,d+3),t2Roof);roof.position.set(x,h+.5,z);t2.add(roof);
 const glass=new THREE.Mesh(new THREE.BoxGeometry(w*.9,h*.48,.6),t2Glass);glass.position.set(x,h*.48,z+d/2+.4);t2.add(glass);
 for(let xx=x-w*.44;xx<x+w*.44;xx+=16){const mull=new THREE.Mesh(new THREE.BoxGeometry(.32,h*.5,.55),terminalFrame);mull.position.set(xx,h*.48,z+d/2+.75);t2.add(mull)}
}
t2Block(-620,980,520,27,105);
t2Block(-920,1010,190,20,78);
t2Block(-330,1030,170,23,84);
t2Block(-660,820,310,16,42);
for(let n=0;n<6;n++){
 const x=-860+n*95,z=850;
 const pier=new THREE.Mesh(new THREE.BoxGeometry(12,9,92),t2Glass);pier.position.set(x,8,z);t2.add(pier);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(15,1.2,96),t2Roof);roof.position.set(x,13,z);t2.add(roof);
 const head=new THREE.Mesh(new THREE.BoxGeometry(18,8,12),t2Glass);head.position.set(x,7,z-48);t2.add(head);
 const gateCanvas=document.createElement('canvas');gateCanvas.width=192;gateCanvas.height=72;
 const gc=gateCanvas.getContext('2d');gc.fillStyle='#15364b';gc.fillRect(0,0,192,72);gc.fillStyle='#fff';gc.font='bold 42px Arial';gc.textAlign='center';gc.fillText('T2-'+(n+1),96,50);
 const gateTex=new THREE.CanvasTexture(gateCanvas);gateTex.colorSpace=THREE.SRGBColorSpace;
 const gateSign=new THREE.Mesh(new THREE.PlaneGeometry(8,3),new THREE.MeshBasicMaterial({map:gateTex}));gateSign.position.set(x,16,z-54);t2.add(gateSign);
}
const t2Apron=new THREE.Mesh(new THREE.BoxGeometry(700,.4,250),new THREE.MeshStandardMaterial({color:0x777e7e,roughness:1}));t2Apron.position.set(-620,-.55,650);airport.add(t2Apron);
for(let n=0;n<8;n++){
 const x=-930+n*88,z=540;
 flatMark(airport,1.1,100,x,z,yellowMat,.05);
 flatMark(airport,56,1.2,x,z+45,markingMat,.05);
 parkedAircraft(x,z+95,Math.PI);
}
for(let n=0;n<8;n++){
 const x=-970+n*105;
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.35,.5,25,8),terminalFrame);pole.position.set(x,12,510);airport.add(pole);
 const lamp=new THREE.Mesh(new THREE.BoxGeometry(7,.5,3),lightMat);lamp.position.set(x,25,510);airport.add(lamp);
}
// Cargo terminal, logistics warehouses and freight apron.
const cargo=new THREE.Group();cargo.name='Terminal de carga · LEBL';airport.add(cargo);
for(let n=0;n<5;n++){
 const x=-1570+n*150,z=1150+(n%2)*75;
 const wh=new THREE.Mesh(new THREE.BoxGeometry(132,22,82),new THREE.MeshStandardMaterial({color:n%2?0xa9b0ad:0xc0c2ba,roughness:.86}));wh.position.set(x,11,z);wh.castShadow=true;wh.receiveShadow=true;cargo.add(wh);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(136,2,86),t2Roof);roof.position.set(x,23,z);cargo.add(roof);
 for(let k=0;k<5;k++){const door=new THREE.Mesh(new THREE.BoxGeometry(13,10,.5),t2Glass);door.position.set(x-48+k*24,7,z+41.5);cargo.add(door)}
}
const cargoApron=new THREE.Mesh(new THREE.BoxGeometry(620,.35,230),new THREE.MeshStandardMaterial({color:0x737b7c,roughness:1}));cargoApron.position.set(-1260,-.6,900);airport.add(cargoApron);
// Air traffic control towers, with glazed cabs, antennae and service bases.
function controlTower(x,z,height,label){
 const tower=new THREE.Group();tower.position.set(x,0,z);airport.add(tower);
 const base=new THREE.Mesh(new THREE.BoxGeometry(26,12,24),t2Concrete);base.position.y=6;tower.add(base);
 const shaft=new THREE.Mesh(new THREE.BoxGeometry(9,height-12,9),new THREE.MeshStandardMaterial({color:0xc6c8c3,roughness:.72}));shaft.position.y=(height+12)/2;tower.add(shaft);
 const cab=new THREE.Mesh(new THREE.BoxGeometry(27,10,27),new THREE.MeshPhysicalMaterial({color:0x4c7887,metalness:.25,roughness:.18,transparent:true,opacity:.88}));cab.position.y=height;tower.add(cab);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(30,2,30),t2Roof);roof.position.y=height+6;tower.add(roof);
 const mast=new THREE.Mesh(new THREE.CylinderGeometry(.25,.4,14,8),terminalFrame);mast.position.y=height+14;tower.add(mast);
}
controlTower(1690,-1180,72,'TWR SUR');
controlTower(1460,640,58,'TWR ESTE');
// Perimeter service roads and airport access road, kept visually distinct from taxiways.
const accessRoadMat=new THREE.MeshStandardMaterial({color:0x343b3e,roughness:1});
for(const [x,z,w,d] of [[-900,-2250,2200,20],[-1100,1500,1800,20],[1850,-300,20,1900],[-1850,800,20,1300]]){
 const road=new THREE.Mesh(new THREE.BoxGeometry(w,.28,d),accessRoadMat);road.position.set(x,-.78,z);airport.add(road);
 for(let n=-Math.floor(w/2)+25;n<w/2-10;n+=48)if(w>d)flatMark(airport,1.1,20,x+n,z,markingMat,-.62);
}
// Apron floodlight masts
for(const x of [180,360,560,740])for(const z of [-260,430]){
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.7,.9,34,8),new THREE.MeshStandardMaterial({color:0x737d7e}));pole.position.set(x,17,z);airport.add(pole);
 const lamp=new THREE.Mesh(new THREE.BoxGeometry(10,1,4),lightMat);lamp.position.set(x,34,z);airport.add(lamp);
}
// Airport perimeter road and distant industrial blocks
const roadMat=new THREE.MeshStandardMaterial({color:0x41494b,roughness:1});
for(const [x,z,w,d] of [[-900,850,1800,18],[900,-850,1800,18],[1100,0,18,1700]]){
 const road=new THREE.Mesh(new THREE.BoxGeometry(w,.25,d),roadMat);road.position.set(x,-.8,z);airport.add(road);
}
for(let i=0;i<26;i++){
 const x=-1300+(i%13)*210,z=1050+Math.floor(i/13)*180;
 building(x,z,100+Math.random()*70,18+Math.random()*24,80+Math.random()*55,0x9b9e99);
}
// Airfield wayfinding: bilingual mandatory/information signs, hold-short bars and taxiway centreline lighting.
const signBlack=new THREE.MeshStandardMaterial({color:0x101719,roughness:.8});
const signYellow=new THREE.MeshStandardMaterial({color:0xf0c94b,roughness:.8});
const signGreen=new THREE.MeshStandardMaterial({color:0x16864e,emissive:0x07351e,emissiveIntensity:.3});
const taxiGreen=new THREE.MeshStandardMaterial({color:0x50c88b,emissive:0x248b58,emissiveIntensity:1.35});
const taxiBlue=new THREE.MeshStandardMaterial({color:0x5ca7ed,emissive:0x235c9d,emissiveIntensity:1.1});
function airfieldSign(x,z,text,kind='yellow',yaw=0){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yaw;airport.add(g);
 const post=new THREE.Mesh(new THREE.BoxGeometry(.22,2.4,.22),terminalFrame);post.position.y=1.2;g.add(post);
 const board=new THREE.Mesh(new THREE.BoxGeometry(5.8,1.8,.22),kind==='green'?signGreen:kind==='black'?signBlack:signYellow);board.position.y=2.6;g.add(board);
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=160;
 const ctx=canvas.getContext('2d');ctx.fillStyle=kind==='green'?'#f4f4e9':kind==='black'?'#f4f4e9':'#111719';
 ctx.font='bold 76px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,82);
 const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
 const face=new THREE.Mesh(new THREE.PlaneGeometry(5.4,1.5),new THREE.MeshBasicMaterial({map:tex,transparent:true}));face.position.set(0,2.6,.13);g.add(face);
 return g;
}
for(let n=0;n<8;n++){
 const x=280+n*54,z=-2010;
 airfieldSign(x,z,'T1 · '+String(n+1).padStart(2,'0'),'green',0);
}
for(const [x,z,label] of [[-1250,520,'T2'],[-1480,1000,'CARGO'],[1600,-1420,'SOUTH TWR'],[1390,520,'EAST TWR']])airfieldSign(x,z,label,'yellow',0);
// Stop bars at runway holding points and taxiway edge-light rows.
for(const [cx,cz,angle] of [[-180,-1510,.0],[430,-650,THREE.MathUtils.degToRad(65.5)],[1120,180,THREE.MathUtils.degToRad(65.5)],[1500,-520,THREE.MathUtils.degToRad(18.9)]]){
 const bar=new THREE.Mesh(new THREE.BoxGeometry(24,.08,1.1),new THREE.MeshStandardMaterial({color:0xfff4df,emissive:0x55452d,emissiveIntensity:.4}));
 bar.position.set(cx,.06,cz);bar.rotation.y=angle;airport.add(bar);
 for(let k=-5;k<=5;k++){
  const lamp=new THREE.Mesh(new THREE.BoxGeometry(.75,.55,.75),taxiGreen);lamp.position.set(cx+k*2.1,.22,cz+Math.sin(angle)*k*2.1);airport.add(lamp);
 }
}
for(const [x,z] of [[-1600,360],[-1300,360],[-1000,360],[-700,360],[-400,360],[0,-700],[300,-900],[700,-1100],[1050,-1300],[1350,-1550]]){
 for(const side of [-1,1]){
  const lamp=new THREE.Mesh(new THREE.BoxGeometry(.8,.45,.8),taxiBlue);lamp.position.set(x+side*15,.15,z);airport.add(lamp);
 }
}
// Barcelona metropolitan landscape: a dense, layered city rather than isolated skyline blocks.
const city=new THREE.Group();scene.add(city);
const cityGround=new THREE.Mesh(new THREE.PlaneGeometry(7600,6200),new THREE.MeshStandardMaterial({color:0x9b9c89,roughness:1}));
cityGround.rotation.x=-Math.PI/2;cityGround.position.set(0,-1.45,3900);city.add(cityGround);
const cityRoadMat=new THREE.MeshStandardMaterial({color:0x343b3e,roughness:.96});
const avenueMat=new THREE.MeshStandardMaterial({color:0x42484a,roughness:.95});
const pavementMat=new THREE.MeshStandardMaterial({color:0xb5b3a9,roughness:1});
const parkMat=new THREE.MeshStandardMaterial({color:0x597c55,roughness:1});
const blockRoofMat=new THREE.MeshStandardMaterial({color:0x9b8876,roughness:.92});
const facadeMats=[
 new THREE.MeshStandardMaterial({color:0xc9b9a2,roughness:.88}),
 new THREE.MeshStandardMaterial({color:0xb9b5aa,roughness:.9}),
 new THREE.MeshStandardMaterial({color:0xd0c8b7,roughness:.9}),
 new THREE.MeshStandardMaterial({color:0xa99f91,roughness:.9}),
 new THREE.MeshStandardMaterial({color:0xd8d0bf,roughness:.88}),
 new THREE.MeshStandardMaterial({color:0xb8c1bd,roughness:.85})
];
const windowCanvas=document.createElement('canvas');windowCanvas.width=512;windowCanvas.height=512;
const wctx=windowCanvas.getContext('2d');
const facadeGradient=wctx.createLinearGradient(0,0,512,512);facadeGradient.addColorStop(0,'#d1c2ad');facadeGradient.addColorStop(.55,'#b9ad9c');facadeGradient.addColorStop(1,'#d7cbb8');
wctx.fillStyle=facadeGradient;wctx.fillRect(0,0,512,512);
// Rejilla de ventanas, dinteles y balcones de edificios residenciales mediterráneos.
for(let yy=8;yy<512;yy+=25){
 for(let xx=7;xx<512;xx+=25){
  wctx.fillStyle='rgba(65,57,48,.28)';wctx.fillRect(xx-2,yy-2,17,20);
  wctx.fillStyle='#526c75';wctx.fillRect(xx,yy,13,16);
  wctx.fillStyle='rgba(222,231,222,.55)';wctx.fillRect(xx+1,yy+1,3,14);
  wctx.fillStyle='#9b8e7d';wctx.fillRect(xx-2,yy+17,17,2);
  if((Math.floor(xx/25)+Math.floor(yy/25))%3===0){
   wctx.fillStyle='#8c8a7f';wctx.fillRect(xx-3,yy+20,19,2);
   wctx.fillStyle='rgba(45,55,53,.45)';wctx.fillRect(xx-2,yy+22,17,2);
  }
 }
}
const facadeTexture=new THREE.CanvasTexture(windowCanvas);facadeTexture.colorSpace=THREE.SRGBColorSpace;facadeTexture.wrapS=facadeTexture.wrapT=THREE.RepeatWrapping;
const windowFacade=new THREE.MeshStandardMaterial({map:facadeTexture,roughness:.86});
const cityBlocks=new THREE.Group();city.add(cityBlocks);
let seed=314159;
function cityRand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
function cityBox(parent,w,h,d,x,y,z,mat){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
// Instanced architecture keeps the dense city smooth on phones.
const buildingGeo=new THREE.BoxGeometry(1,1,1), roofGeo=new THREE.BoxGeometry(1,1,1), serviceGeo=new THREE.BoxGeometry(1,1,1);
const buildingInstances=facadeMats.map(mat=>{const m=new THREE.InstancedMesh(buildingGeo,windowFacade.clone(),900);m.castShadow=true;m.receiveShadow=true;cityBlocks.add(m);return {mesh:m,material:mat,count:0}});
const roofInstances=new THREE.InstancedMesh(roofGeo,blockRoofMat,900);cityBlocks.add(roofInstances);
const serviceInstances=new THREE.InstancedMesh(serviceGeo,blockRoofMat,1800);cityBlocks.add(serviceInstances);
const parkInstances=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),parkMat,120);cityBlocks.add(parkInstances);
const treeInstances=new THREE.InstancedMesh(new THREE.SphereGeometry(1,7,6),new THREE.MeshStandardMaterial({color:0x47754c,roughness:1}),1200);cityBlocks.add(treeInstances);
const dummy=new THREE.Object3D();
let roofCount=0,serviceCount=0,parkCount=0,treeCount=0;
for(let gx=-3000;gx<=3000;gx+=190){
 for(let gz=1850;gz<=5550;gz+=175){
  const r=cityRand();
  if(r<.13){
   dummy.position.set(gx,-.85,gz);dummy.scale.set(150,.8,132);dummy.updateMatrix();parkInstances.setMatrixAt(parkCount++,dummy.matrix);
   for(let t=0;t<10;t++){const tx=gx+(cityRand()-.5)*118,tz=gz+(cityRand()-.5)*100;dummy.position.set(tx,6,tz);dummy.scale.setScalar(4+cityRand()*2);dummy.updateMatrix();treeInstances.setMatrixAt(treeCount++,dummy.matrix)}
   continue;
  }
  const floors=3+Math.floor(cityRand()*9),height=floors*3.1+2,w=112+cityRand()*18,d=96+cityRand()*20;
  const type=Math.floor(cityRand()*buildingInstances.length),entry=buildingInstances[type],idx=entry.count++;
  dummy.position.set(gx,height/2-1,gz);dummy.scale.set(w,height,d);dummy.updateMatrix();entry.mesh.setMatrixAt(idx,dummy.matrix);
  entry.mesh.setColorAt(idx,entry.material.color);
  dummy.position.set(gx,height-.5,gz);dummy.scale.set(w+2,1.2,d+2);dummy.updateMatrix();roofInstances.setMatrixAt(roofCount++,dummy.matrix);
  for(let k=0;k<2;k++){
   const rx=gx+(cityRand()-.5)*65,rz=gz+(cityRand()-.5)*55;
   dummy.position.set(rx,height+1.5,rz);dummy.scale.set(10+cityRand()*8,2+cityRand()*3,9);dummy.updateMatrix();serviceInstances.setMatrixAt(serviceCount++,dummy.matrix);
  }
 }
}
for(const entry of buildingInstances)entry.mesh.count=entry.count;
roofInstances.count=roofCount;serviceInstances.count=serviceCount;parkInstances.count=parkCount;treeInstances.count=treeCount;
for(const mesh of [roofInstances,serviceInstances,parkInstances,treeInstances,...buildingInstances.map(e=>e.mesh)])mesh.instanceMatrix.needsUpdate=true;
// Streets, sidewalks and broad avenues form a legible urban plan.
for(let x=-3100;x<=3100;x+=190){
 cityBox(cityBlocks,12,.18,3800,x,-.92,3700,cityRoadMat);
 cityBox(cityBlocks,3,.22,3800,x-8,-.78,3700,pavementMat);
 cityBox(cityBlocks,3,.22,3800,x+8,-.78,3700,pavementMat);
}
for(let z=1750;z<=5600;z+=175)cityBox(cityBlocks,6400,.18,10,0,-.92,z,cityRoadMat);
for(const [x,z,w,d] of [[-900,3450,90,3900],[1050,3650,125,3900],[2300,3800,110,3500]]){
 cityBox(cityBlocks,w,.24,d,x,-.8,z,avenueMat);
 for(let side of [-1,1])for(let n=-1700;n<1700;n+=90){
  const tree=new THREE.Mesh(new THREE.SphereGeometry(5,7,6),new THREE.MeshStandardMaterial({color:0x47754c,roughness:1}));
  tree.position.set(x+side*(w/2+13),5,z+n);cityBlocks.add(tree);
 }
}
// Barcelona coastline, beaches, marina and port cranes on the eastern edge of the city.
const beachMat=new THREE.MeshStandardMaterial({color:0xd2c29a,roughness:1});
cityBox(city,6400,.8,190,0,-.9,5740,beachMat);
const seaCity=new THREE.Mesh(new THREE.PlaneGeometry(7600,1500),new THREE.MeshStandardMaterial({color:0x367f9c,roughness:.32,metalness:.08}));
seaCity.rotation.x=-Math.PI/2;seaCity.position.set(0,-1.1,6600);city.add(seaCity);
const portMat=new THREE.MeshStandardMaterial({color:0x66777a,roughness:.8});
for(let i=0;i<8;i++){
 const px=2300+i*125,pz=4850+(i%3)*95;
 cityBox(city,105,14,55,px,6,pz,portMat);
 const craneMat=new THREE.MeshStandardMaterial({color:0xc2a36e,metalness:.35,roughness:.6});
 cityBox(city,4,85,4,px,42,pz,craneMat);cityBox(city,75,3,4,px+32,83,pz,craneMat);cityBox(city,3,40,3,px+65,62,pz,craneMat);
}
// Torre Glòries: cylindrical glass tower with a rounded crown.
const towerMat=new THREE.MeshPhysicalMaterial({color:0x82aeb6,metalness:.42,roughness:.22,clearcoat:.8});
const torre=new THREE.Mesh(new THREE.CylinderGeometry(48,57,210,32,1),towerMat);torre.position.set(650,104,4330);city.add(torre);
const torreTip=new THREE.Mesh(new THREE.SphereGeometry(48,24,12,0,Math.PI*2,0,Math.PI/2),towerMat);torreTip.position.set(650,209,4330);city.add(torreTip);
for(let y=35;y<190;y+=18){const ring=new THREE.Mesh(new THREE.TorusGeometry(50-y*.025,1.2,6,40),new THREE.MeshStandardMaterial({color:0xb4d0d0,metalness:.5,roughness:.3}));ring.rotation.x=Math.PI/2;ring.position.set(650,y,4330);city.add(ring)}
// Sagrada Família silhouette: central towers, smaller bell towers and detailed spires.
const stoneMat=new THREE.MeshStandardMaterial({color:0xc7b99b,roughness:.92});
cityBox(city,112,78,78,250,38,4750,stoneMat);
for(let i=0;i<8;i++){
 const angle=i*Math.PI/4,x=250+Math.cos(angle)*50,z=4750+Math.sin(angle)*34;
 const h=i<4?105:78;
 const tower=new THREE.Mesh(new THREE.CylinderGeometry(7,11,h,10),stoneMat);tower.position.set(x,75+h/2,z);city.add(tower);
 const spire=new THREE.Mesh(new THREE.ConeGeometry(10,25,8),stoneMat);spire.position.set(x,75+h+12,z);city.add(spire);
}
const centralTower=new THREE.Mesh(new THREE.CylinderGeometry(13,20,145,12),stoneMat);centralTower.position.set(250,110,4750);city.add(centralTower);
const centralSpire=new THREE.Mesh(new THREE.ConeGeometry(17,35,10),stoneMat);centralSpire.position.set(250,200,4750);city.add(centralSpire);
// Montjuïc ridge and castle-like silhouette overlooking the harbour.
const hillMat=new THREE.MeshStandardMaterial({color:0x718a79,roughness:1});
for(let i=0;i<22;i++){const h=100+cityRand()*190;const hill=new THREE.Mesh(new THREE.ConeGeometry(180+cityRand()*180,h,8),hillMat);hill.position.set(-3000+i*115,h/2-5,2800-cityRand()*260);city.add(hill)}
const castle=cityBox(city,190,22,120,-2100,115,2830,new THREE.MeshStandardMaterial({color:0x9d927d,roughness:1}));
for(const x of [-2180,-2100,-2020])cityBox(city,18,18,18,x,134,2830,stoneMat);
// Layered distant residential skyline and haze-facing apartment towers.
for(let i=0;i<180;i++){
 const x=-3300+cityRand()*6600,z=5350+cityRand()*650,h=35+cityRand()*110;
 const b=cityBox(city,35+cityRand()*30,h,35+cityRand()*30,x,h/2-1,z,facadeMats[Math.floor(cityRand()*facadeMats.length)]);
 b.material=windowFacade.clone();
}
// Keep a low, distant ridge behind the Barcelona skyline.
for(let i=0;i<18;i++){const h=140+cityRand()*190;const hill=new THREE.Mesh(new THREE.ConeGeometry(260+cityRand()*180,h,8),hillMat);hill.position.set(-3900+i*450,h/2-8,6250+cityRand()*250);city.add(hill)}
// CARTOGRAFÍA OFICIAL AMB: Mapa Topográfico Metropolitano 1:1.000.
// Servicio ArcGIS cacheado EPSG:3857; cubre Barcelona, El Prat y el entorno metropolitano.
ground.visible=false;
sea.visible=false;
cityGround.visible=false;
city.visible=false;
airport.visible=true;
const officialMapGroup=new THREE.Group();
scene.add(officialMapGroup);
const mapZoom=16;
const mapTileSize=40075016.68557849/Math.pow(2,mapZoom)*Math.cos(41.2971*Math.PI/180);
const airportTileX=(2.0785+180)/360*Math.pow(2,mapZoom);
const airportLatRad=41.2971*Math.PI/180;
const airportTileY=(1-Math.asinh(Math.tan(airportLatRad))/Math.PI)/2*Math.pow(2,mapZoom);
const mapMinX=Math.floor(airportTileX)-7,mapMaxX=mapMinX+14;
const mapMinY=Math.floor(airportTileY)-5,mapMaxY=mapMinY+10;
const mapCanvas=document.createElement('canvas');
mapCanvas.width=(mapMaxX-mapMinX+1)*256;
mapCanvas.height=(mapMaxY-mapMinY+1)*256;
const mapCtx=mapCanvas.getContext('2d');
mapCtx.fillStyle='#d9ddd5';mapCtx.fillRect(0,0,mapCanvas.width,mapCanvas.height);
let mapTilesLoaded=0,mapTilesFailed=0;
const mapTileCount=(mapMaxX-mapMinX+1)*(mapMaxY-mapMinY+1);
const mapTexture=new THREE.CanvasTexture(mapCanvas);
mapTexture.colorSpace=THREE.SRGBColorSpace;
mapTexture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
const officialMapMaterial=new THREE.MeshBasicMaterial({map:mapTexture,side:THREE.DoubleSide});
const officialMapMesh=new THREE.Mesh(new THREE.PlaneGeometry((mapMaxX-mapMinX+1)*mapTileSize,(mapMaxY-mapMinY+1)*mapTileSize),officialMapMaterial);
officialMapMesh.rotation.x=-Math.PI/2;
officialMapMesh.position.set(((mapMinX+mapMaxX+1)/2-airportTileX)*mapTileSize,-1.45,(airportTileY-(mapMinY+mapMaxY+1)/2)*mapTileSize);
officialMapGroup.add(officialMapMesh);
function loadOfficialMapTiles(){
 for(let tx=mapMinX;tx<=mapMaxX;tx++)for(let ty=mapMinY;ty<=mapMaxY;ty++){
  const tileImage=new Image();
  tileImage.crossOrigin='anonymous';
  tileImage.onload=()=>{
   mapCtx.drawImage(tileImage,(tx-mapMinX)*256,(ty-mapMinY)*256,256,256);
   mapTilesLoaded++;mapTexture.needsUpdate=true;
   const status=$('status');
   if(status&&mapTilesLoaded===mapTileCount)status.textContent='● CARTOGRAFÍA AMB 1:1.000 CARGADA';
  };
  tileImage.onerror=()=>{
   mapTilesFailed++;
   if(mapTilesLoaded+mapTilesFailed===mapTileCount){
    const status=$('status');
    if(status)status.textContent='● CARTOGRAFÍA METROPOLITANA PARCIAL';
   }
  };
  tileImage.src='https://ide.amb.cat/geoserveis/rest/services/topografia_1000_3857/MapServer/tile/'+mapZoom+'/'+ty+'/'+tx;
 }
}
loadOfficialMapTiles();

// ORTOFOTO OFICIAL ICGC: prioriza el mosaico local RGB (mayor resolución)
// y usa la ortofoto territorial vigente como respaldo.
const airportPhotoCanvas=document.createElement('canvas');
airportPhotoCanvas.width=mapCanvas.width;airportPhotoCanvas.height=mapCanvas.height;
const airportPhotoCtx=airportPhotoCanvas.getContext('2d');
airportPhotoCtx.fillStyle='#777b70';airportPhotoCtx.fillRect(0,0,airportPhotoCanvas.width,airportPhotoCanvas.height);
const airportPhotoTexture=new THREE.CanvasTexture(airportPhotoCanvas);
airportPhotoTexture.colorSpace=THREE.SRGBColorSpace;
airportPhotoTexture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
const airportPhotoMesh=new THREE.Mesh(
 new THREE.PlaneGeometry((mapMaxX-mapMinX+1)*mapTileSize,(mapMaxY-mapMinY+1)*mapTileSize),
 new THREE.MeshBasicMaterial({map:airportPhotoTexture,side:THREE.DoubleSide})
);
airportPhotoMesh.rotation.x=-Math.PI/2;
airportPhotoMesh.position.copy(officialMapMesh.position);
airportPhotoMesh.position.y=-1.405;
officialMapGroup.add(airportPhotoMesh);
let photoLoaded=0,photoFailed=0;
const webMercatorWorld=20037508.342789244;
const webMercatorTile=40075016.68557849/Math.pow(2,mapZoom);
function requestOrthoTile(tx,ty,layer,endpoint,onError){
 const left=tx*webMercatorTile-webMercatorWorld,right=left+webMercatorTile;
 const top=webMercatorWorld-ty*webMercatorTile,bottom=top-webMercatorTile;
 const params=new URLSearchParams({
  SERVICE:'WMS',VERSION:'1.1.1',REQUEST:'GetMap',LAYERS:layer,STYLES:'',
  SRS:'EPSG:3857',BBOX:[left,bottom,right,top].join(','),
  WIDTH:'256',HEIGHT:'256',FORMAT:'image/jpeg',TRANSPARENT:'FALSE'
 });
 const img=new Image();img.crossOrigin='anonymous';
 img.onload=()=>{
  airportPhotoCtx.drawImage(img,(tx-mapMinX)*256,(ty-mapMinY)*256,256,256);
  photoLoaded++;airportPhotoTexture.needsUpdate=true;
  const st=$('status');
  if(st&&photoLoaded===mapTileCount)st.textContent='● ORTOFOTO OFICIAL ICGC · LEBL';
 };
 img.onerror=onError;
 img.src=endpoint+'?'+params.toString();
}
for(let tx=mapMinX;tx<=mapMaxX;tx++)for(let ty=mapMinY;ty<=mapMaxY;ty++){
 let fallbackStarted=false;
 const fallback=()=>{
  if(fallbackStarted)return;fallbackStarted=true;
  requestOrthoTile(tx,ty,'ortofoto_color_vigent','https://geoserveis.icgc.cat/servei/catalunya/orto-territorial/wms',()=>{
   photoFailed++;
   if(photoLoaded+photoFailed===mapTileCount&&photoLoaded===0){
    airportPhotoMesh.visible=false;
    const st=$('status');if(st)st.textContent='● ORTOFOTO NO DISPONIBLE · CARTOGRAFÍA AMB';
   }
  });
 };
 requestOrthoTile(tx,ty,'orto-local-rgb-vigents','https://geoserveis.icgc.cat/servei/catalunya/orto-local/wms',fallback);
}

// Fuentes: ICGC WMS Ortofoto local y Ortofoto Territorial. Respetar atribución y condiciones del servicio.
// Soft volumetric-looking cloud banks
const cloudMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:.88});
for(let i=0;i<34;i++){const cloud=new THREE.Group();const cx=-1800+Math.random()*3600,cz=-2600+Math.random()*1800,cy=430+Math.random()*260;for(let j=0;j<5;j++){const puff=new THREE.Mesh(new THREE.SphereGeometry(45+Math.random()*38,12,8),cloudMat);puff.scale.set(1.7,.55,1);puff.position.set((j-2)*52,Math.random()*16,Math.random()*24);cloud.add(puff)}cloud.position.set(cx,cy,cz);scene.add(cloud)}


// Northbay International: escenario ficticio alternativo integrado en el mismo simulador.
const northbayAirport = new THREE.Group();
northbayAirport.name = 'Northbay International';
scene.add(northbayAirport);
northbayAirport.visible = false;
function nbBox(parent,w,h,d,x,y,z,material){
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
 mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function buildNorthbayAirport(){
 const asphalt=new THREE.MeshStandardMaterial({color:0x343b3e,roughness:.96});
 const concrete=new THREE.MeshStandardMaterial({color:0x858b8a,roughness:1});
 const glass=new THREE.MeshStandardMaterial({color:0x39788a,metalness:.25,roughness:.22,emissive:0x102b35});
 const terminalMat=new THREE.MeshStandardMaterial({color:0xc4cbca,roughness:.72});
 const yellow=new THREE.MeshBasicMaterial({color:0xf2c84b});
 const whiteMark=new THREE.MeshBasicMaterial({color:0xf4f3e9});
 const runway=nbBox(northbayAirport,45,.55,2650,0,-.2,0,asphalt);
 nbBox(northbayAirport,59,.35,2674,0,-.52,0,concrete);
 for(let z=-1290;z<=1290;z+=30) nbBox(northbayAirport,1,.04,17,0,.1,z,whiteMark);
 for(const side of [-1,1]){
  nbBox(northbayAirport,1.2,.04,2580,side*20,.1,0,whiteMark);
  for(let i=0;i<8;i++)nbBox(northbayAirport,1.5,.04,20,-18+i*5.1,.11,side*1275,whiteMark);
 }
 // Parallel taxiway and three runway connectors.
 nbBox(northbayAirport,22,.35,2570,88,-.43,0,asphalt);
 for(let z=-1240;z<=1240;z+=32)nbBox(northbayAirport,.45,.04,18,88,.0,z,yellow);
 for(const z of [-850,0,850]){
  const connector=nbBox(northbayAirport,19,.34,155,48,-.43,z,asphalt);
  connector.rotation.y=Math.PI/2;
  nbBox(northbayAirport,1,.04,125,48,.0,z,yellow);
 }
 // Apron, six stands and terminal concourse.
 nbBox(northbayAirport,440,.42,520,340,-.55,-900,concrete);
 for(let i=0;i<6;i++){
  const z=-1110+i*84;
  nbBox(northbayAirport,3,.04,48,230,.0,z,yellow);
  nbBox(northbayAirport,72,.04,2,270,.02,z+25,whiteMark);
  // Jet bridge and gate head.
  nbBox(northbayAirport,58,5,7,305,7,z,terminalMat);
  nbBox(northbayAirport,12,8,12,276,12,z,glass);
 }
 nbBox(northbayAirport,390,30,78,455,15,-900,terminalMat);
 nbBox(northbayAirport,394,13,5,455,19,-859,glass);
 nbBox(northbayAirport,394,13,5,455,19,-941,glass);
 nbBox(northbayAirport,400,2,84,455,31,-900,new THREE.MeshStandardMaterial({color:0x59666a}));
 // Control tower and hangars.
 nbBox(northbayAirport,18,55,18,690,27,-720,terminalMat);
 nbBox(northbayAirport,30,8,30,690,59,-720,glass);
 nbBox(northbayAirport,120,18,90,620,9,-1190,terminalMat);
 nbBox(northbayAirport,100,16,75,780,8,-1220,terminalMat);
 // Edge lighting along runway and apron floodlights.
 const edgeLight=new THREE.MeshStandardMaterial({color:0xbfe9ff,emissive:0x72cfff,emissiveIntensity:1.6});
 for(let z=-1260;z<=1260;z+=90)for(const x of [-25,25])nbBox(northbayAirport,1,.65,1,x,.15,z,edgeLight);
 for(let i=0;i<4;i++){
  const z=-1080+i*120;
  nbBox(northbayAirport,2,28,2,190,14,z,new THREE.MeshStandardMaterial({color:0x667277}));
  const lamp=nbBox(northbayAirport,13,1,5,190,29,z,edgeLight);
  const light=new THREE.PointLight(0xffe6b5,35,180);light.position.set(190,29,z);northbayAirport.add(light);
 }
 // Service road on the terminal side.
 nbBox(northbayAirport,18,.18,780,690,-.8,-900,new THREE.MeshStandardMaterial({color:0x252b30}));
}
buildNorthbayAirport();
let activeAirport='lebl';
function setAirport(code){
 activeAirport=code==='northbay'?'northbay':'lebl';
 airport.visible=activeAirport==='lebl';
 northbayAirport.visible=activeAirport==='northbay';
 $('airportSelect').value=activeAirport;
 $('status').textContent=activeAirport==='lebl'?'● ESTACIONADO · LEBL':'● ESTACIONADO · NORTHBAY';
 if(activeAirport==='northbay'){
  plane.position.set(0,8,1120);plane.rotation.set(0,0,0);heading=360;
 }else{
  plane.position.set(360,8,120);plane.rotation.set(0,-Math.PI/2,0);heading=240;
 }
 speed=0;altitude=0;vertical=0;active=false;paused=false;brake=true;gearDown=true;phase='ESTACIONADO';
 $('throttle').value=0;$('pitch').value=0;$('bank').value=0;$('rudder').value=0;
 $('brake').textContent='ACTIVADO';$('gear').textContent='ABAJO';
 updateUI();
 // Al elegir un aeropuerto, mostrar inmediatamente el exterior para que el usuario vea el escenario.
 if(typeof selectCamera==='function')selectCamera(6);
}
$('airportSelect').addEventListener('change',e=>setAirport(e.target.value));

// Stylized A320 airframe
const plane=new THREE.Group(); scene.add(plane);
const white=new THREE.MeshStandardMaterial({color:0xe9edf0,metalness:.25,roughness:.38});
const dark=new THREE.MeshStandardMaterial({color:0x273b4d,metalness:.3,roughness:.4});
const fus=new THREE.Mesh(new THREE.CylinderGeometry(3.2,3.2,48,20),white);fus.rotation.x=Math.PI/2;plane.add(fus);
const nose=new THREE.Mesh(new THREE.SphereGeometry(3.15,20,12),white);nose.scale.set(1,1,1.25);nose.position.z=-25;plane.add(nose);
const tail=new THREE.Mesh(new THREE.ConeGeometry(3.2,10,20),white);tail.rotation.x=-Math.PI/2;tail.position.z=27;plane.add(tail);
const wing=new THREE.Mesh(new THREE.BoxGeometry(82,1.4,13),white);wing.position.set(0,-.5,0);plane.add(wing);
const htail=new THREE.Mesh(new THREE.BoxGeometry(30,1,7),white);htail.position.set(0,3,23);plane.add(htail);
const fin=new THREE.Mesh(new THREE.BoxGeometry(1.3,13,9),white);fin.position.set(0,8,22);plane.add(fin);
for(const x of [-19,19]){const eng=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,11,16),dark);eng.rotation.x=Math.PI/2;eng.position.set(x,-3,1);plane.add(eng)}
// Spawn at a T1 apron stand, not hundreds of metres away from the airport scene.
plane.position.set(360,8,-1530); plane.rotation.y=-Math.PI/2;
let active=false, paused=false, gearDown=true, brake=true, cam=0, speed=0, altitude=0, heading=240, vertical=0, phase='ESTACIONADO', elapsed=0;
let motionEnabled=false, motionBaseline=null, latestOrientation=null, motionPermission=false;
const exteriorParts=[fus,nose,tail,wing,htail,fin,...plane.children.filter(o=>![fus,nose,tail,wing,htail,fin].includes(o))];
// Exterior A320 model: lightweight GLB (CC BY 4.0), normalized to a 37.6 m class airframe.
// The procedural aircraft remains as a fallback if the remote asset is unavailable.
const aircraftModelGroup=new THREE.Group();
aircraftModelGroup.name='A320 exterior high-detail model';
aircraftModelGroup.visible=false;
plane.add(aircraftModelGroup);
let aircraftModelReady=false;
const aircraftLoader=new GLTFLoader();
const aircraftAssetUrl='https://raw.githubusercontent.com/amvlab/aircraft-models/main/models/A320_nologo.glb';
aircraftLoader.load(aircraftAssetUrl,(gltf)=>{
 const aircraft=gltf.scene;
 aircraft.name='A320 external airframe · CC BY 4.0';
 aircraft.traverse(o=>{
  if(o.isMesh){o.castShadow=true;o.receiveShadow=true;
   const mats=Array.isArray(o.material)?o.material:[o.material];
   for(const mat of mats)if(mat){mat.envMapIntensity=1.05;mat.needsUpdate=true}
  }
 });
 aircraft.updateMatrixWorld(true);
 let bounds=new THREE.Box3().setFromObject(aircraft);
 let dimensions=bounds.getSize(new THREE.Vector3());
 // Align the longest horizontal model axis with the simulator longitudinal Z axis.
 if(dimensions.x>dimensions.z){aircraft.rotation.y=Math.PI/2;aircraft.updateMatrixWorld(true);bounds=new THREE.Box3().setFromObject(aircraft);dimensions=bounds.getSize(new THREE.Vector3())}
 const scale=37.6/Math.max(dimensions.x,dimensions.z);
 aircraft.scale.setScalar(scale);
 aircraft.updateMatrixWorld(true);
 bounds=new THREE.Box3().setFromObject(aircraft);
 aircraft.position.x-=(bounds.min.x+bounds.max.x)/2;
 aircraft.position.z-=(bounds.min.z+bounds.max.z)/2;
 aircraft.position.y-=bounds.min.y;
 aircraftModelGroup.add(aircraft);
 aircraftModelReady=true;
 exteriorParts.forEach(o=>o.visible=false);
 aircraftModelGroup.visible=cam>=6;
 // Replace schematic parked traffic with copies of the same properly proportioned A320 model.
 for(const old of parkedAircraftGroups){
  const parked=aircraft.clone(true);
  parked.position.copy(old.position);
  parked.rotation.copy(old.rotation);
  parked.scale.copy(old.scale);
  airport.add(parked);
  old.visible=false;
 }
 console.info('Modelo exterior A320 cargado y normalizado',dimensions);
},undefined,error=>{
 console.warn('Modelo exterior A320 no disponible; se conserva el avión alternativo.',error);
});
const cockpit=new THREE.Group();plane.add(cockpit);
// Modelo detallado de cabina A320 procedente de FlightGear A320-family.
// Ejes originales: X longitudinal (nariz hacia -X), Y vertical, Z transversal.
// Se rota -90° para adaptarlo al eje longitudinal Z del avión de este simulador.
const cockpitModelGroup=new THREE.Group();
cockpitModelGroup.position.set(0,0,-15.5);
cockpitModelGroup.rotation.y=-Math.PI/2;
cockpitModelGroup.visible=false;
plane.add(cockpitModelGroup);
let cockpitModelReady=false;
const modelStatus=document.getElementById('modelstatus');
const cockpitLoader=new GLTFLoader();
const cockpitAssetUrl='https://raw.githubusercontent.com/radebit/flight-simulator/main/public/models/a320/cockpit.glb';
cockpitLoader.load(cockpitAssetUrl,(gltf)=>{
 const realCockpit=gltf.scene;
 realCockpit.name='FlightGear A320 Flight Deck';
 realCockpit.traverse((object)=>{
  if(object.isMesh){
   object.castShadow=false;
   object.receiveShadow=true;
   const mats=Array.isArray(object.material)?object.material:[object.material];
   for(const mat of mats){if(mat.isMeshStandardMaterial){mat.envMapIntensity=.8;mat.needsUpdate=true}}
  }
 });
 cockpitModelGroup.add(realCockpit);
 cockpitModelReady=true;
 cockpit.visible=false;
 cockpitModelGroup.visible=cam<6;
 if(modelStatus){modelStatus.textContent='CABINA A320 DE ALTA FIDELIDAD · CARGADA';modelStatus.classList.add('loaded');}
},(event)=>{
 if(modelStatus){
  const percent=event.total?Math.round(event.loaded/event.total*100):null;
  modelStatus.textContent=percent===null?'DESCARGANDO MODELO 3D A320…':'DESCARGANDO CABINA A320 · '+percent+'%';
 }
},(error)=>{
 console.error('No se pudo cargar el modelo A320:',error);
 if(modelStatus){modelStatus.textContent='NO SE PUDO CARGAR EL MODELO 3D · VISTA ALTERNATIVA';modelStatus.classList.add('error');}
 cockpit.visible=cam<6;
 cockpitModelGroup.visible=false;
});
const cockpitDark=new THREE.MeshStandardMaterial({color:0x111a21,roughness:.72});
const cockpitMid=new THREE.MeshStandardMaterial({color:0x26343b,roughness:.68});
const cockpitTrim=new THREE.MeshStandardMaterial({color:0x58656a,metalness:.35,roughness:.5});
const glassMat=new THREE.MeshPhysicalMaterial({color:0x7eb8ce,transparent:true,opacity:.12,roughness:.08,metalness:.05,side:THREE.DoubleSide});
function cockpitBox(w,h,d,x,y,z,mat=cockpitDark){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);cockpit.add(m);return m}
function displayTexture(kind){
 const c=document.createElement('canvas');c.width=512;c.height=320;const q=c.getContext('2d');
 q.fillStyle='#05090d';q.fillRect(0,0,512,320);
 q.fillStyle='#b9c9b8';q.font='15px monospace';q.fillText('09:41:26',20,24);q.fillText('UTC',445,24);
 q.strokeStyle='#31464b';q.lineWidth=2;q.strokeRect(8,8,496,304);
 const txt=(t,x,y,color='#bde4d0',font='17px monospace')=>{q.fillStyle=color;q.font=font;q.fillText(t,x,y)};
 if(kind==='PFD'){
  q.fillStyle='#16436a';q.fillRect(16,34,480,132);q.fillStyle='#765c3b';q.fillRect(16,166,480,137);
  q.strokeStyle='#e6d76b';q.lineWidth=3;q.beginPath();q.moveTo(16,166);q.lineTo(496,166);q.stroke();
  q.strokeStyle='#e5e9d8';q.lineWidth=2;
  for(let y=55;y<155;y+=22){q.beginPath();q.moveTo(238,y);q.lineTo(250,y);q.moveTo(262,y);q.lineTo(274,y);q.stroke()}
  q.strokeStyle='#f2d85f';q.lineWidth=4;q.beginPath();q.moveTo(200,166);q.lineTo(238,166);q.lineTo(256,180);q.lineTo(274,166);q.lineTo(312,166);q.stroke();
  q.strokeStyle='#f0d95e';q.lineWidth=3;q.beginPath();q.moveTo(256,80);q.lineTo(256,150);q.stroke();
  txt('SPD',25,55,'#f4f0dc','14px monospace');txt('ALT',420,55,'#f4f0dc','14px monospace');
  txt('145',26,82,'#e6e8df','21px monospace');txt('2500',416,82,'#e6e8df','21px monospace');
  txt('HDG',24,288,'#d7e2d4','14px monospace');txt('240',75,288,'#f1d65b','19px monospace');
  txt('V/S',390,288,'#d7e2d4','14px monospace');txt('+000',435,288,'#f1d65b','17px monospace');
  q.strokeStyle='#d7e1d4';q.strokeRect(220,130,72,48);
 }else if(kind==='ND'){
  q.fillStyle='#071a1d';q.fillRect(16,34,480,268);
  q.strokeStyle='#55bda3';q.lineWidth=2;
  for(const r of [45,88,132]){q.beginPath();q.arc(256,180,r,0,Math.PI*2);q.stroke()}
  q.beginPath();q.moveTo(256,38);q.lineTo(256,300);q.moveTo(114,180);q.lineTo(398,180);q.stroke();
  q.strokeStyle='#e5d35c';q.lineWidth=4;q.beginPath();q.moveTo(256,180);q.lineTo(256,112);q.lineTo(294,77);q.lineTo(320,56);q.stroke();
  q.fillStyle='#d8d85e';q.beginPath();q.moveTo(256,155);q.lineTo(246,180);q.lineTo(266,180);q.fill();
  txt('TRK 240',24,55,'#e4d65d','16px monospace');txt('MAP',430,55,'#9bd8c2','15px monospace');
  txt('GS 145',24,288,'#e8e8d8','15px monospace');txt('WX',440,288,'#e8e8d8','15px monospace');
 }else if(kind==='MCDU'){
  q.fillStyle='#06110c';q.fillRect(12,12,488,296);
  txt('MCDU 1',24,34,'#c7e5b7','18px monospace');
  txt('   F-PLN',185,34,'#c7e5b7','18px monospace');
  txt('LEBL/24L',24,68,'#e2e8c5','20px monospace');txt('----',390,68,'#e2e8c5','18px monospace');
  const rows=[' BCN   240°  12.4',' T O C  FL120  ----',' DCT   145KT  ----',' LEPA  ----  ----'];
  rows.forEach((v,i)=>txt(v,24,105+i*38,i===0?'#e6d85b':'#b8d7ae','17px monospace'));
  txt('INSERT*',24,285,'#e5e4bd','15px monospace');txt('6L  6R',402,285,'#e5e4bd','14px monospace');
 }else{
  txt('ENG',22,48,'#d9d8b8','18px monospace');txt('1',165,48,'#d9d8b8','18px monospace');txt('2',355,48,'#d9d8b8','18px monospace');
  const rows=['N1      0.0       0.0','EGT     18        18','FF      0.0       0.0','OIL     OK        OK','FUEL    0.0       0.0'];
  rows.forEach((v,i)=>txt(v,28,92+i*38,i===0?'#e1d75d':'#b9d8c6','18px monospace'));
 }
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex;
}
function cockpitScreen(x,y,z,w,h,kind){
 const frame=cockpitBox(w+.45,h+.45,.45,x,y,z,cockpitTrim);
 const screen=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:displayTexture(kind)}));
 screen.position.set(x,y,z-.24);cockpit.add(screen);return frame;
}
// Cockpit sidewalls and forward windscreen structure
cockpitBox(17,.6,34,0,1.2,2,cockpitMid);
cockpitBox(.6,8,28,-8.2,5,-4,cockpitMid);cockpitBox(.6,8,28,8.2,5,-4,cockpitMid);
cockpitBox(17,.5,2.4,0,10.5,-5,cockpitDark);
for(const x of [-7.8,-2.65,2.65,7.8]){
 const pane=new THREE.Mesh(new THREE.PlaneGeometry(4.7,6.6),glassMat);pane.position.set(x,7.1,-16.2);cockpit.add(pane);
 const pillar=cockpitBox(.28,7,.38,x,7.1,-16.25,cockpitTrim);
}
cockpitBox(16,.35,.5,0,3.8,-17,cockpitTrim);
// Main instrument glareshield and six Airbus-style display units
cockpitBox(16,2.4,2.4,0,3.5,-10.7,cockpitDark);
cockpitBox(16,.35,2.7,0,4.85,-10.6,cockpitMid);
cockpitScreen(-5.1,3.7,-12.05,3.5,2.25,'PFD');
cockpitScreen(-1.65,3.7,-12.05,3.5,2.25,'ND');
cockpitScreen(1.65,3.7,-12.05,3.5,2.25,'ND');
cockpitScreen(5.1,3.7,-12.05,3.5,2.25,'PFD');
cockpitScreen(-2.2,1.9,-11.6,3.1,1.45,'ECAM');
cockpitScreen(2.2,1.9,-11.6,3.1,1.45,'ECAM');
// Center pedestal with thrust levers and MCDU screens
cockpitBox(5.5,1.3,10,0,2.15,-1.5,cockpitMid);
cockpitBox(4.5,.18,7,0,2.9,-1.8,cockpitDark);
for(const x of [-.65,.65]){
 const lever=new THREE.Mesh(new THREE.BoxGeometry(.22,1.25,.25),cockpitTrim);lever.position.set(x,3.5,-1.1);cockpit.add(lever);
 const knob=new THREE.Mesh(new THREE.BoxGeometry(.65,.22,.55),new THREE.MeshStandardMaterial({color:0xd3a74d}));knob.position.set(x,4.15,-1.1);cockpit.add(knob);
}
for(const x of [-1.25,1.25])cockpitScreen(x,3.1,-5.7,1.35,1.2,'MCDU');
// Overhead panel and rows of switches
cockpitBox(10,.6,5,0,10.1,-1.5,cockpitMid);
for(let row=0;row<3;row++)for(let col=0;col<9;col++){
 const sw=cockpitBox(.5,.18,.45,-4+col*1,row*0.0+10.55,-3.1+row*1.35,cockpitTrim);
}
for(const x of [-2.7,2.7]){
 // Pilot seats and seat backs
 const seatBack=cockpitBox(2.5,4.8,1,x,4.1,4.1,cockpitDark);
 const cushion=cockpitBox(2.5,.7,2.6,x,1.8,2.8,cockpitMid);
 const headrest=new THREE.Mesh(new THREE.BoxGeometry(1.35,1.35,.8),cockpitDark);headrest.position.set(x,6.9,4.15);cockpit.add(headrest);
 // Sidestick and armrest
 cockpitBox(.65,1.2,.65,x+(x<0?1.8:-1.8),2.9,-2.2,cockpitDark);
 const stick=new THREE.Mesh(new THREE.CylinderGeometry(.09,.12,1.25,10),cockpitTrim);stick.position.set(x+(x<0?1.8:-1.8),3.7,-2.2);cockpit.add(stick);
 const grip=new THREE.Mesh(new THREE.BoxGeometry(.7,.25,.5),new THREE.MeshStandardMaterial({color:0x171c20}));grip.position.set(x+(x<0?1.8:-1.8),4.3,-2.2);cockpit.add(grip);
}
// Pilot seen from behind: shoulders, torso, head and headset
const pilot=new THREE.Group();cockpit.add(pilot);pilot.position.set(-2.7,0,2.25);
const uniform=new THREE.MeshStandardMaterial({color:0x182b3c,roughness:.85});
const skin=new THREE.MeshStandardMaterial({color:0xb88769,roughness:.9});
const hair=new THREE.MeshStandardMaterial({color:0x24201e,roughness:1});
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(1.05,2.1,5,10),uniform);torso.position.set(0,3.7,0);pilot.add(torso);
const neck=new THREE.Mesh(new THREE.CylinderGeometry(.35,.4,.55,12),skin);neck.position.set(0,5.15,-.02);pilot.add(neck);
const head=new THREE.Mesh(new THREE.SphereGeometry(.78,18,14),skin);head.scale.set(1,1.12,.95);head.position.set(0,6.05,-.08);pilot.add(head);
const haircap=new THREE.Mesh(new THREE.SphereGeometry(.8,18,10,0,Math.PI*2,0,Math.PI*.52),hair);haircap.position.set(0,6.25,-.08);pilot.add(haircap);
const headset=new THREE.Mesh(new THREE.TorusGeometry(.86,.12,8,24,Math.PI),cockpitDark);headset.position.set(0,6.12,-.1);headset.rotation.z=Math.PI;pilot.add(headset);
for(const x of [-.82,.82]){const ear=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.42,12),cockpitDark);ear.rotation.z=Math.PI/2;ear.position.set(x,6.1,-.05);pilot.add(ear)}
const shoulderBar=new THREE.Mesh(new THREE.BoxGeometry(2.2,.22,.28),new THREE.MeshStandardMaterial({color:0x9c9b8c}));shoulderBar.position.set(0,4.85,.85);pilot.add(shoulderBar);
// Uniforme de comandante: cuello, hombreras, galones y brazos apoyados hacia los mandos.
const shirt=new THREE.MeshStandardMaterial({color:0xe7e5dc,roughness:.9});
const gold=new THREE.MeshStandardMaterial({color:0xc9a34e,metalness:.45,roughness:.4});
const sleeveGeo=new THREE.CapsuleGeometry(.43,1.05,5,10);
for(const side of [-1,1]){
 const sleeve=new THREE.Mesh(sleeveGeo,uniform);sleeve.position.set(side*1.03,4.35,-.65);sleeve.rotation.z=side*.62;pilot.add(sleeve);
 const forearm=new THREE.Mesh(new THREE.CapsuleGeometry(.25,1.05,5,10),shirt);forearm.position.set(side*1.34,3.8,-1.55);forearm.rotation.x=-.25;forearm.rotation.z=side*.18;pilot.add(forearm);
 const hand=new THREE.Mesh(new THREE.SphereGeometry(.25,14,10),skin);hand.scale.set(1,.72,1.25);hand.position.set(side*1.38,3.45,-2.05);pilot.add(hand);
 const epaulette=new THREE.Mesh(new THREE.BoxGeometry(.52,.12,.72),cockpitDark);epaulette.position.set(side*.78,4.82,.35);pilot.add(epaulette);
 for(let stripe=0;stripe<3;stripe++){const band=new THREE.Mesh(new THREE.BoxGeometry(.48,.045,.12),gold);band.position.set(side*.78,4.91,.12+stripe*.17);pilot.add(band)}
}
const collar=new THREE.Mesh(new THREE.ConeGeometry(.42,.55,4),shirt);collar.position.set(0,5.12,-.12);collar.rotation.y=Math.PI/4;pilot.add(collar);
const tie=new THREE.Mesh(new THREE.ConeGeometry(.18,.8,4),new THREE.MeshStandardMaterial({color:0x9d2935,roughness:.7}));tie.position.set(0,4.85,-.54);pilot.add(tie);
const cap=new THREE.Mesh(new THREE.CylinderGeometry(.72,.76,.35,18),uniform);cap.position.set(0,6.83,-.08);pilot.add(cap);
const brim=new THREE.Mesh(new THREE.BoxGeometry(1.25,.1,.58),cockpitDark);brim.position.set(0,6.72,-.55);pilot.add(brim);

// Airbus A320 flight deck detailing: FCU, EFIS panels, keypad, annunciators and cockpit trim.
const panelFace=new THREE.MeshStandardMaterial({color:0x20292d,roughness:.72,metalness:.12});
const panelEdge=new THREE.MeshStandardMaterial({color:0x788184,metalness:.55,roughness:.38});
const buttonBlack=new THREE.MeshStandardMaterial({color:0x101619,roughness:.55});
const buttonGreen=new THREE.MeshStandardMaterial({color:0x83a878,emissive:0x142014,roughness:.5});
const buttonAmber=new THREE.MeshStandardMaterial({color:0xd6a84d,emissive:0x241300,roughness:.5});
const buttonRed=new THREE.MeshStandardMaterial({color:0xa94a40,roughness:.5});
const screenGlow=new THREE.MeshBasicMaterial({color:0x9bd8c8});
function cockpitKnob(x,y,z,r=.22,h=.22,mat=buttonBlack){
 const k=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,16),mat);k.rotation.x=Math.PI/2;k.position.set(x,y,z);cockpit.add(k);
 const cap=new THREE.Mesh(new THREE.CylinderGeometry(r*.55,r*.55,h+.025,12),panelEdge);cap.rotation.x=Math.PI/2;cap.position.set(x,y,z-.12);cockpit.add(cap);return k;
}
function cockpitPush(x,y,z,w=.24,h=.18,mat=buttonBlack){
 const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,.16),mat);b.position.set(x,y,z);cockpit.add(b);return b;
}
function cockpitLabel(text,x,y,z,width=1.1){
 const c=document.createElement('canvas');c.width=256;c.height=64;const q=c.getContext('2d');
 q.clearRect(0,0,256,64);q.fillStyle='#d3d8c8';q.font='bold 28px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText(text,128,32);
 const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
 const m=new THREE.Mesh(new THREE.PlaneGeometry(width,.24),new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide}));
 m.position.set(x,y,z);cockpit.add(m);return m;
}
// FCU / glareshield with speed, heading, altitude and vertical-speed windows.
cockpitBox(15.4,.85,1.05,0,5.55,-9.75,panelFace);
for(let i=0;i<4;i++){
 const x=[-5.25,-1.85,1.85,5.25][i];
 const win=cockpitBox(1.5,.4,.06,x,5.68,-10.32,buttonBlack);
 cockpitLabel(['SPD','HDG','ALT','V/S'][i],x,5.94,-10.36,.8);
 cockpitKnob(x+(i%2===0?-.92:.92),5.48,-10.38,.25,.22);
 for(let j=0;j<3;j++)cockpitPush(x-.32+j*.32,5.38,-10.38,.18,.13,j===1?buttonGreen:buttonBlack);
}
for(const x of [-7,-3.6,0,3.6,7]){cockpitKnob(x,5.5,-10.36,.18,.16);cockpitPush(x,5.12,-10.32,.42,.16,buttonAmber)}
cockpitLabel('AP1  FD  A/THR',0,6.03,-10.36,3.2);
// Display bezel screws, brightness controls and lower ECAM buttons.
for(const x of [-5.1,-1.65,1.65,5.1]){
 for(const side of [-1,1])cockpitKnob(x+side*1.72,3.7,-11.78,.11,.12);
 cockpitKnob(x-1.42,2.52,-11.75,.13,.12);
 cockpitKnob(x+1.42,2.52,-11.75,.13,.12);
}
for(let i=0;i<12;i++){
 const x=-5.4+i*.98;
 cockpitPush(x,1.05,-11.28,.48,.22,i%4===0?buttonAmber:buttonBlack);
}
cockpitLabel('ENG  BLEED  PRESS  ELEC',0,.76,-11.32,5.8);
// MCDU keypads beneath the two control display units.
for(const x of [-1.25,1.25]){
 cockpitBox(2.35,1.75,.32,x,2.2,-5.35,panelFace);
 for(let row=0;row<6;row++)for(let col=0;col<4;col++){
  const bx=x-0.82+col*.54,by=2.78-row*.24;
  cockpitPush(bx,by,-5.57,.42,.17,(row===0&&col===0)?buttonAmber:buttonBlack);
 }
 cockpitLabel('DIR  PROG  PERF',x,3.92,-5.55,1.8);
}
// Thrust quadrant: dual levers, detent slots, speed-brake and flap controls.
cockpitBox(4.5,.25,5.8,0,2.45,-.4,panelFace);
for(const x of [-.68,.68]){
 const slot=cockpitBox(.32,.08,3.8,x,2.62,-.5,buttonBlack);
 const rail=new THREE.Mesh(new THREE.BoxGeometry(.08,.14,3.5),panelEdge);rail.position.set(x,2.75,-.5);cockpit.add(rail);
 const lever=new THREE.Mesh(new THREE.BoxGeometry(.2,1.05,.25),panelEdge);lever.position.set(x,3.2,-.25);lever.rotation.x=-.14;cockpit.add(lever);
 const grip=new THREE.Mesh(new THREE.BoxGeometry(.62,.28,.7),buttonBlack);grip.position.set(x,3.72,-.28);cockpit.add(grip);
 cockpitPush(x,2.78,-2.25,.25,.18,buttonAmber);
}
for(const x of [-1.75,1.75]){
 const lever=new THREE.Mesh(new THREE.BoxGeometry(.16,.8,.18),panelEdge);lever.position.set(x,3.05,-2.35);cockpit.add(lever);
 cockpitKnob(x,3.48,-2.5,.24,.18,x<0?buttonAmber:buttonBlack);
}
cockpitLabel('THRUST  SPEED BRK  FLAPS',0,2.95,1.05,4.2);
// Radio / audio control panels on the pedestal side shoulders.
for(const x of [-2.2,2.2]){
 cockpitBox(1.05,.5,2.2,x,2.5,-3.9,panelFace);
 for(let i=0;i<4;i++){cockpitKnob(x-.32+(i%2)*.62,2.68,-4.55+Math.floor(i/2)*.75,.13,.13)}
}
// Overhead: segmented panels, guarded switches, rotary selectors and status lamps.
for(let panel=0;panel<5;panel++){
 const x=-4+panel*2;
 cockpitBox(1.72,.1,3.9,x,9.73,-1.5,panelFace);
 cockpitLabel(['ELEC','ENG','BLEED','HYD','FUEL'][panel],x,9.62,-3.15,1.2);
 for(let row=0;row<3;row++)for(let col=0;col<3;col++){
  const bx=x-.52+col*.52,bz=-2.65+row*1.08;
  cockpitPush(bx,9.68,bz,.25,.11,(row+col+panel)%7===0?buttonAmber:buttonBlack);
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.065,8,6),(row+col)%3===0?buttonGreen:screenGlow);lamp.position.set(bx,9.79,bz-.15);cockpit.add(lamp);
 }
 cockpitKnob(x+.58,9.65,-1.2,.19,.12);
}
// Windscreen structure, seals, central mullions and twin wiper arms.
for(const x of [-7.95,-5.25,-.12,.12,5.25,7.95]){
 const post=cockpitBox(.12,7.1,.22,x,7.1,-16.05,panelEdge);
 post.rotation.z=x===-.12?-.02:0;
}
for(const x of [-6.4,-3.8,3.8,6.4]){
 const seal=cockpitBox(.08,6.8,.12,x,7.1,-16.18,cockpitDark);
}
for(const x of [-4.6,4.6]){
 const arm=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,4.2,8),panelEdge);
 arm.position.set(x,4.1,-15.65);arm.rotation.z=x<0?-.32:.32;cockpit.add(arm);
 const blade=new THREE.Mesh(new THREE.BoxGeometry(2.8,.08,.08),buttonBlack);blade.position.set(x,2.25,-15.65);blade.rotation.y=x<0?-.08:.08;cockpit.add(blade);
}
// Side consoles with circuit-breaker rows, ventilation slots and grab handles.
for(const side of [-1,1]){
 cockpitBox(1.3,1.6,12,side*7.35,2.4,-2.2,panelFace);
 for(let row=0;row<5;row++)for(let col=0;col<5;col++){
  cockpitPush(side*7.35+(col-2)*.2,3.0-row*.23,-6+row*.05,.1,.1,(row+col)%6===0?buttonAmber:buttonBlack);
 }
 for(let i=0;i<5;i++){
  const vent=cockpitBox(.7,.06,.12,side*7.35,1.8,-5+i*.45,panelEdge);
 }
 const handle=new THREE.Mesh(new THREE.TorusGeometry(.36,.055,8,18),panelEdge);handle.position.set(side*7.2,4.4,1.8);handle.rotation.x=Math.PI/2;cockpit.add(handle);
}
// Rudder pedal assemblies and floor rails in front of both seats.
for(const x of [-2.7,2.7]){
 cockpitBox(1.8,.12,3.4,x,.9,-8.1,cockpitMid);
 for(const side of [-1,1]){
  const rail=cockpitBox(.08,.08,2.6,x+side*.55,1.05,-8.2,panelEdge);
  const pedal=cockpitBox(.62,.22,.35,x+side*.55,1.32,-9.1,panelFace);pedal.rotation.x=-.2;
  for(let n=0;n<4;n++)cockpitBox(.08,.04,.06,x+side*.55-.2+n*.13,1.45,-9.3,buttonBlack);
 }
}
// Seat cushions, headrests, armrests and harness details.
for(const x of [-2.7,2.7]){
 cockpitBox(2.7,.32,2.8,x,1.55,3.0,new THREE.MeshStandardMaterial({color:0x273b45,roughness:1}));
 cockpitBox(2.65,.3,1.15,x,3.95,4.55,new THREE.MeshStandardMaterial({color:0x31434b,roughness:1}));
 for(const side of [-1,1]){
  cockpitBox(.16,2.8,.2,x+side*1.05,3.2,3.25,panelEdge);
  const belt=cockpitBox(.09,2.5,.08,x+side*.72,3.5,3.15,new THREE.MeshStandardMaterial({color:0x9a9b91,roughness:1}));
  belt.rotation.z=side*.28;
 }
}
// Cabin lighting strips and dim red instrument hood edge.
for(const x of [-6.8,-3.4,0,3.4,6.8]){
 const light=new THREE.Mesh(new THREE.BoxGeometry(1.6,.06,.12),new THREE.MeshBasicMaterial({color:0x9db7ad}));
 light.position.set(x,10.22,-2.2);cockpit.add(light);
}
cockpitLabel('A320 FLIGHT DECK',0,10.28,-2.5,2.8);

const $=id=>document.getElementById(id);
function updateUI(){
 $('ias').textContent=Math.round(speed);$('iasbar').style.width=Math.min(speed/180*100,100)+'%';
 $('alt').textContent=Math.round(altitude).toLocaleString('es-ES');$('altbar').style.width=Math.min(altitude/12000*100,100)+'%';
 $('vs').textContent=Math.round(vertical);$('hdg').textContent=Math.round((heading+360)%360).toString().padStart(3,'0');
 $('phase').textContent=phase;$('thrust').textContent=$('throttle').value+'%';$('flapread').textContent=$('flaps').value;
 $('status').textContent=active?'● SIMULADOR ACTIVO · LEBL':'● '+phase+' · LEBL';
}
for(const id of ['throttle','pitch','bank','rudder','flaps'])$(id).addEventListener('input',()=>{$(id+'val')&&($(id+'val').textContent=$(id).value+(id==='throttle'?'%':id==='pitch'||id==='bank'||id==='rudder'?'°':''));});
$('gear').onclick=()=>{gearDown=!gearDown;$('gear').textContent=gearDown?'ABAJO':'ARRIBA'};
$('brake').onclick=()=>{brake=!brake;$('brake').textContent=brake?'ACTIVADO':'LIBERADO'};
$('start').onclick=()=>{active=true;paused=false;phase='RODAJE';brake=false;if(motionEnabled&&Number($('throttle').value)<5){$('throttle').value=62;$('throttle').dispatchEvent(new Event('input'))}$('brake').textContent='LIBERADO';updateUI()};
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'REANUDAR':'PAUSAR'};
$('reset').onclick=()=>{setAirport(activeAirport);};
const cameraLabels=['CABINA · COMANDANTE','PANEL PRINCIPAL · PFD / ND','OVERHEAD · SISTEMAS','PEDESTAL · PALANCAS','MCDU · PLAN DE VUELO','CABINA · COPILOTO','AEROPUERTO · VISTA GENERAL','EXTERIOR · SEGUIMIENTO'];
const cameraNames=['CABINA · COMANDANTE','PANEL PRINCIPAL · PFD / ND','OVERHEAD · SISTEMAS','PEDESTAL · PALANCAS','MCDU · PLAN DE VUELO','CABINA · COPILOTO','EXTERIOR · SEGUIMIENTO TRASERO','EXTERIOR · ÓRBITA LIBRE 360°','EXTERIOR · FRONTAL','EXTERIOR · LATERAL','EXTERIOR · SUPERIOR','EXTERIOR · CINEMÁTICA'];
const cameraTips=['Puesto del comandante','Instrumentos principales','Panel superior de sistemas','Palancas y consola central','Unidad MCDU','Puesto del copiloto','Cámara detrás del avión: mantiene el avión completo en pantalla','Arrastra para girar 360° · Pellizca o usa la rueda para zoom','Frente del avión mirando hacia la cabina','Perfil lateral del avión','Vista desde arriba','Ángulo diagonal cinematográfico'];
let orbitYaw=.7,orbitPitch=.28,orbitDistance=105,orbitPointers=new Map(),orbitPinchStart=0;
function selectCamera(index){
 cam=THREE.MathUtils.clamp(Number(index),0,cameraNames.length-1);
 $('cameraSelect').value=String(cam);
 $('viewtag').textContent=cameraNames[cam];
 $('cameraTip').textContent=cameraTips[cam];
 const inCockpit=cam<6;
 cockpit.visible=inCockpit&&!cockpitModelReady;
 cockpitModelGroup.visible=inCockpit&&cockpitModelReady;
 exteriorParts.forEach(o=>o.visible=!inCockpit&&!aircraftModelReady);
 aircraftModelGroup.visible=!inCockpit&&aircraftModelReady;
 $('camera').textContent='CAMBIAR CÁMARA';
}
$('cameraSelect').addEventListener('change',e=>selectCamera(e.target.value));
$('camera').onclick=()=>selectCamera((cam+1)%cameraNames.length);
$('camera').textContent='CAMBIAR CÁMARA';
// Orbit controls for the free external camera: mouse drag, touch drag, pinch and wheel.
const canvas=renderer.domElement;
canvas.style.touchAction='none';
canvas.addEventListener('pointerdown',e=>{
 if(cam!==7)return;
 canvas.setPointerCapture(e.pointerId);orbitPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(orbitPointers.size===2){const p=[...orbitPointers.values()];orbitPinchStart=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}
});
canvas.addEventListener('pointermove',e=>{
 if(cam!==7||!orbitPointers.has(e.pointerId))return;
 const prev=orbitPointers.get(e.pointerId),dx=e.clientX-prev.x,dy=e.clientY-prev.y;
 orbitPointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(orbitPointers.size===1){orbitYaw-=dx*.006;orbitPitch=THREE.MathUtils.clamp(orbitPitch+dy*.005,-.12,1.25)}
 else if(orbitPointers.size===2){const p=[...orbitPointers.values()],d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);if(orbitPinchStart>0)orbitDistance=THREE.MathUtils.clamp(orbitDistance*orbitPinchStart/d,48,260);orbitPinchStart=d}
});
function releaseOrbitPointer(e){orbitPointers.delete(e.pointerId);if(orbitPointers.size<2)orbitPinchStart=0}
canvas.addEventListener('pointerup',releaseOrbitPointer);canvas.addEventListener('pointercancel',releaseOrbitPointer);
canvas.addEventListener('wheel',e=>{if(cam!==7)return;e.preventDefault();orbitDistance=THREE.MathUtils.clamp(orbitDistance+e.deltaY*.09,48,260)},{passive:false});

async function enableMotion(){
 if(!('DeviceOrientationEvent' in window)){ $('motionstatus').textContent='Este dispositivo no ofrece sensor de inclinación'; return; }
 try{
  if(typeof DeviceOrientationEvent.requestPermission==='function'){
   const permission=await DeviceOrientationEvent.requestPermission();
   if(permission!=='granted'){ $('motionstatus').textContent='Permiso de movimiento denegado'; return; }
  }
  window.addEventListener('deviceorientation',onDeviceOrientation,true);
  motionEnabled=true;motionBaseline=null;
  $('motiontoggle').textContent='DESACTIVAR CONTROL POR MOVIMIENTO';
  $('motionstatus').textContent='Mueve suavemente el móvil para controlar el avión';
 }catch(error){$('motionstatus').textContent='No se pudo activar el sensor. Comprueba los permisos del navegador.'}
}
function onDeviceOrientation(event){
 if(event.beta===null||event.gamma===null)return;
 latestOrientation={beta:event.beta,gamma:event.gamma};
 if(!motionBaseline){motionBaseline={...latestOrientation};}
 if(!motionEnabled||!motionBaseline)return;
 const pitch=THREE.MathUtils.clamp((latestOrientation.beta-motionBaseline.beta)*.32,-8,12);
 const bank=THREE.MathUtils.clamp((latestOrientation.gamma-motionBaseline.gamma)*.58,-25,25);
 $('pitch').value=pitch.toFixed(1);$('bank').value=bank.toFixed(1);
 $('pitch').dispatchEvent(new Event('input'));$('bank').dispatchEvent(new Event('input'));
}
$('motiontoggle').addEventListener('click',()=>{
 if(motionEnabled){
  motionEnabled=false;window.removeEventListener('deviceorientation',onDeviceOrientation,true);
  $('motiontoggle').textContent='ACTIVAR CONTROL POR MOVIMIENTO';
  $('motionstatus').textContent='Control por movimiento desactivado';
 }else enableMotion();
});
$('motioncalibrate').addEventListener('click',()=>{
 if(latestOrientation){motionBaseline={...latestOrientation};$('pitch').value=0;$('bank').value=0;$('pitch').dispatchEvent(new Event('input'));$('bank').dispatchEvent(new Event('input'));$('motionstatus').textContent='Móvil centrado. Ya puedes pilotar.'}
 else $('motionstatus').textContent='Activa el control y mueve el móvil para calibrarlo';
});

const keyState={};window.addEventListener('keydown',e=>{keyState[e.key.toLowerCase()]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault()});window.addEventListener('keyup',e=>{keyState[e.key.toLowerCase()]=false});
function keyboardControls(){const pairs=[['w','pitch',1],['s','pitch',-1],['a','bank',-1],['d','bank',1],['q','rudder',-1],['e','rudder',1]];for(const [k,id,dir] of pairs){if(keyState[k])$(id).value=THREE.MathUtils.clamp(Number($(id).value)+dir*(id==='pitch'?.45:.8),Number($(id).min),Number($(id).max));}if(keyState['arrowup'])$('throttle').value=Math.min(100,Number($('throttle').value)+.5);if(keyState['arrowdown'])$('throttle').value=Math.max(0,Number($('throttle').value)-.5);if(keyState[' ']){keyState[' ']=false;$('pause').click()}['throttle','pitch','bank','rudder'].forEach(id=>$(id).dispatchEvent(new Event('input')))}

$('flightlevel').addEventListener('input',()=>{$('flval').textContent='FL'+String($('flightlevel').value).padStart(3,'0')});
$('loadroute').onclick=()=>{
 const from=$('origin').value.trim().toUpperCase(), to=$('destination').value.trim().toUpperCase();
 if(!/^[A-Z]{4}$/.test(from)||!/^[A-Z]{4}$/.test(to)||from===to){$('routefeedback').textContent='ENTRADA NO VÁLIDA · USA DOS CÓDIGOS OACI DISTINTOS DE 4 LETRAS';return}
 $('origin').value=from;$('destination').value=to;
 $('routefeedback').textContent=`PLAN DE VUELO CARGADO · ${from} → ${to} · CRUCERO FL${String($('flightlevel').value).padStart(3,'0')} · RUTA SIMULADA`;
 $('routehdg').textContent=String(Math.round(heading)).padStart(3,'0')+'°';
};
function animate(){
 requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);
 if(active&&!paused){
  const thrust=Number($('throttle').value), pitch=Number($('pitch').value), bank=Number($('bank').value);
  if(!brake){speed+=((thrust/100)*22-speed*.08)*dt;if(gearDown)speed-=speed*.0015;speed=THREE.MathUtils.clamp(speed,0,220)}
  if(speed>125&&pitch>1){vertical+=(pitch*90-vertical)*dt*.6;altitude+=vertical*dt/60}
  else if(altitude>0){vertical+=(pitch*70-vertical)*dt*.4;altitude=Math.max(0,altitude+vertical*dt/60)}
  heading+=bank*.16*dt+Number($('rudder').value)*.04*dt;
  plane.position.z-=speed*.08*dt;plane.position.y=8+altitude*.012;
  plane.rotation.z=THREE.MathUtils.damp(plane.rotation.z,-bank*.009,2,dt);
  plane.rotation.x=THREE.MathUtils.damp(plane.rotation.x,pitch*.012,2,dt);
  if(altitude>50)phase='EN VUELO';else if(speed>35)phase='CARRERA DE DESPEGUE';else phase='RODAJE';
 }
 keyboardControls();
 if(cam<6){
  // Vistas basadas en los puestos y paneles del modelo A320 original.
  const views=[
   {p:[.24,.62,.52],t:[-.55,.30,.35],f:76},
   {p:[.35,.38,.02],t:[-.53,.22,0],f:74},
   {p:[.82,.10,0],t:[.35,1.07,0],f:76},
   {p:[.36,.51,.11],t:[-.14,-.10,0],f:64},
   {p:[-.08,.30,.185],t:[-.36,-.071,.185],f:42},
   {p:[.24,.62,-.52],t:[-.55,.30,-.35],f:76}
  ];
  const v=views[cam];
  const cp=cockpitModelReady
   ? cockpitModelGroup.localToWorld(new THREE.Vector3(...v.p))
   : plane.localToWorld(new THREE.Vector3(-2.7,6.05,.72));
  const ct=cockpitModelReady
   ? cockpitModelGroup.localToWorld(new THREE.Vector3(...v.t))
   : plane.localToWorld(new THREE.Vector3(-1.65,4.55,-14.8));
  camera.fov=cockpitModelReady?v.f:72;camera.updateProjectionMatrix();camera.position.lerp(cp,.16);
  const up=plane.localToWorld(new THREE.Vector3(0,1,0)).sub(plane.position).normalize();camera.up.lerp(up,.16);camera.lookAt(ct);
 }else{
  // Exterior game cameras are attached to the aircraft, so they follow every turn and manoeuvre.
  const target=plane.localToWorld(new THREE.Vector3(0,2,0));
  const presets={
   6:{p:[0,18,58],f:54},       // apron-level rear chase: aircraft and terminal environment
   8:{p:[0,12,-62],f:54},      // nose-on
   9:{p:[62,12,0],f:54},       // side profile
   10:{p:[0,105,5],f:52},      // top-down
   11:{p:[-46,27,56],f:52}     // cinematic quarter
  };
  let desired;
  if(cam===7){
   const horizontal=Math.cos(orbitPitch)*orbitDistance;
   desired=plane.localToWorld(new THREE.Vector3(Math.sin(orbitYaw)*horizontal,Math.sin(orbitPitch)*orbitDistance,Math.cos(orbitYaw)*horizontal));
   camera.fov=48;
  }else{
   const preset=presets[cam]||presets[6];
   desired=plane.localToWorld(new THREE.Vector3(...preset.p));
   camera.fov=preset.f;
  }
  camera.updateProjectionMatrix();
  camera.position.lerp(desired,cam===7?.22:.09);
  camera.up.set(0,1,0);
  camera.lookAt(target);
 }
 renderer.render(scene,camera);updateUI();
}
const clock=new THREE.Clock();
window.addEventListener('resize',()=>{camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight)});
cockpit.visible=true;cockpitModelGroup.visible=false;exteriorParts.forEach(o=>o.visible=false);aircraftModelGroup.visible=false;selectCamera(0);camera.fov=76;camera.updateProjectionMatrix();updateUI();animate();
