import * as THREE from 'three';
import './style.css';

document.querySelector('#app').innerHTML = `
<header><div><div class="brand">BCN<span>FLIGHT</span> LAB</div><div class="sub">A320 · PROFESSIONAL TRAINING CONCEPT</div></div><div class="status" id="status">● PARKED · LEBL</div></header>
<main>
<section>
 <div class="panel"><div class="panel-title"><span>EXTERIOR VIEW · BARCELONA EL PRAT</span><span>LEBL / RWY 24L · SCENARIO</span></div><div id="scene"><div class="scene-tag" id="viewtag">CAM 01 · TOWER VIEW</div></div></div>
 <div class="panel" style="margin-top:14px"><div class="panel-title"><span>FLIGHT DECK · PRIMARY FLIGHT DISPLAYS</span><span>SIM DATA</span></div>
  <div class="instruments">
   <div class="instrument"><h3>INDICATED AIRSPEED</h3><div class="readout"><span class="big" id="ias">0</span><span class="unit">KTS</span></div><div class="scale"><i id="iasbar"></i></div><div class="unit" style="margin-top:9px">TARGET / VLS / VAPP · TRAINING DISPLAY</div></div>
   <div class="instrument"><h3>ALTITUDE</h3><div class="readout"><span class="big" id="alt">0</span><span class="unit">FT</span></div><div class="scale"><i id="altbar"></i></div><div class="unit" style="margin-top:9px">BARO 1013 HPA · QNH SETTING DEMO</div></div>
   <div class="instrument"><h3>VERTICAL SPEED</h3><div class="readout"><span class="big" id="vs">0</span><span class="unit">FT/MIN</span></div><div class="unit" style="margin-top:12px">PITCH ATTITUDE / FLIGHT PATH</div></div>
   <div class="instrument"><h3>HEADING</h3><div class="readout"><span class="big" id="hdg">240</span><span class="unit">DEG</span></div><div class="unit" style="margin-top:12px">MAGNETIC HEADING · TRACK</div></div>
  </div>
  <div class="smallgrid"><div class="metric"><label>FLIGHT PHASE</label><strong id="phase">PARKED</strong></div><div class="metric"><label>THRUST</label><strong id="thrust">0%</strong></div><div class="metric"><label>FLAPS</label><strong id="flapread">0</strong></div></div>
 </div>
</section>
<aside>
 <div class="panel"><div class="panel-title"><span>FLIGHT CONTROLS</span><span>MANUAL</span></div><div class="controls">
  <div class="row"><label for="throttle">THRUST LEVERS</label><span class="value" id="throttleval">0%</span></div><input id="throttle" type="range" min="0" max="100" value="0">
  <div class="row"><label for="pitch">PITCH / ELEVATOR</label><span class="value" id="pitchval">0°</span></div><input id="pitch" type="range" min="-10" max="15" value="0">
  <div class="row"><label for="bank">BANK / AILERON</label><span class="value" id="bankval">0°</span></div><input id="bank" type="range" min="-30" max="30" value="0">
  <div class="row"><label for="rudder">RUDDER / YAW</label><span class="value" id="rudderval">0°</span></div><input id="rudder" type="range" min="-15" max="15" value="0">
  <div class="row"><label for="flaps">FLAPS</label><span class="value" id="flapsval">0</span></div><select id="flaps" style="width:100%"><option value="0">0 · RETRACTED</option><option value="1">1 · CONFIG 1</option><option value="2">2 · CONFIG 2</option><option value="3">3 · CONFIG 3</option><option value="4">FULL</option></select>
  <div class="toggles"><div class="toggle">Landing gear <button id="gear">DOWN</button></div><div class="toggle">Parking brake <button id="brake">SET</button></div></div>
  <div class="actions"><button class="primary" id="start">START FLIGHT</button><button id="pause">PAUSE</button><button id="reset" class="danger">RESET SCENARIO</button><button id="camera">CHANGE CAMERA</button></div>
 </div></div>
 <div class="panel"><div class="panel-title"><span>PRE-FLIGHT FLOW</span><span>DEMO</span></div><div class="checklist" id="checks">
  <div class="check"><i class="lamp ok"></i> Aircraft cold & dark state loaded</div><div class="check"><i class="lamp"></i> External power / batteries</div><div class="check"><i class="lamp"></i> Fuel pumps / APU</div><div class="check"><i class="lamp"></i> Engine start sequence</div><div class="check"><i class="lamp"></i> Flight controls check</div><div class="check"><i class="lamp"></i> Taxi clearance / take-off config</div>
 </div><div class="note">Procedimientos simplificados para demostración. No representa una checklist oficial Airbus ni datos operacionales reales.</div></div>

 <div class="panel"><div class="panel-title"><span>MCDU · FLIGHT PLAN</span><span>TRAINING MODE</span></div>
  <div class="controls">
   <div class="row"><label>FROM / TO</label><span class="value">LEBL → LEPA</span></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
    <label class="unit">ORIGIN<input id="origin" value="LEBL" maxlength="4" style="display:block;width:100%;margin-top:5px;text-transform:uppercase;background:#07111b;color:#b9f4e9;border:1px solid #355165;border-radius:6px;padding:9px;font:14px 'DM Mono'"></label>
    <label class="unit">DESTINATION<input id="destination" value="LEPA" maxlength="4" style="display:block;width:100%;margin-top:5px;text-transform:uppercase;background:#07111b;color:#b9f4e9;border:1px solid #355165;border-radius:6px;padding:9px;font:14px 'DM Mono'"></label>
   </div>
   <div class="row"><label>FLIGHT LEVEL</label><span class="value" id="flval">FL120</span></div><input id="flightlevel" type="range" min="50" max="390" step="10" value="120">
   <div class="row"><label>INITIAL HEADING</label><span class="value" id="routehdg">240°</span></div>
   <button id="loadroute" class="primary" style="width:100%;margin-top:10px">INSERT FLIGHT PLAN</button>
   <div id="routefeedback" class="unit" style="margin-top:10px;line-height:1.6">NO ACTIVE FLIGHT PLAN · ENTER ICAO CODES</div>
  </div>
 </div>
</aside>
</main>
<footer>Prototipo educativo no certificado. Modelo físico simplificado y escenario 3D conceptual; no usar para entrenamiento real, navegación ni decisiones operacionales. Aeropuerto LEBL representado de forma esquemática.</footer>
`;

const mount = document.getElementById('scene');
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x9bc5d6); scene.fog = new THREE.Fog(0x9bc5d6, 500, 3000);
const camera = new THREE.PerspectiveCamera(55, mount.clientWidth/mount.clientHeight, .1, 5000);
camera.position.set(0,95,210);
const renderer = new THREE.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(mount.clientWidth,mount.clientHeight); renderer.shadowMap.enabled=true; mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xffffff,0x596b75,2));
const sun = new THREE.DirectionalLight(0xffffff,2.1); sun.position.set(-100,250,100); sun.castShadow=true; scene.add(sun);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(3000,3000),new THREE.MeshStandardMaterial({color:0x66865a})); ground.rotation.x=-Math.PI/2; ground.position.y=-1; ground.receiveShadow=true; scene.add(ground);
const runway = new THREE.Mesh(new THREE.BoxGeometry(90,1,1250),new THREE.MeshStandardMaterial({color:0x343b40})); runway.position.set(0,0,-300); runway.receiveShadow=true; scene.add(runway);
const lineMat=new THREE.MeshBasicMaterial({color:0xffffff});
for(let z=-900;z<300;z+=90){const mark=new THREE.Mesh(new THREE.BoxGeometry(2,.3,42),lineMat);mark.position.set(0,.7,z);scene.add(mark)}
for(const x of [-43,43]){const edge=new THREE.Mesh(new THREE.BoxGeometry(1,.3,1250),lineMat);edge.position.set(x,.7,-300);scene.add(edge)}
// Taxiways and simplified terminal
const taxi=new THREE.Mesh(new THREE.BoxGeometry(35,.5,700),new THREE.MeshStandardMaterial({color:0x555d61}));taxi.position.set(100,-.2,-350);scene.add(taxi);
const terminal=new THREE.Mesh(new THREE.BoxGeometry(260,24,65),new THREE.MeshStandardMaterial({color:0xb6c1c4}));terminal.position.set(245,12,100);scene.add(terminal);
for(let x=145;x<350;x+=35){const glass=new THREE.Mesh(new THREE.BoxGeometry(22,9,1),new THREE.MeshStandardMaterial({color:0x3e8294,metalness:.3,roughness:.2}));glass.position.set(x,12,66);scene.add(glass)}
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
plane.position.set(0,8,250); plane.rotation.y=Math.PI;
let active=false, paused=false, gearDown=true, brake=true, cam=0, speed=0, altitude=0, heading=240, vertical=0, phase='PARKED', elapsed=0;
const exteriorParts=[fus,nose,tail,wing,htail,fin,...plane.children.filter(o=>![fus,nose,tail,wing,htail,fin].includes(o))];
const cockpit=new THREE.Group();plane.add(cockpit);
const darkCockpit=new THREE.MeshStandardMaterial({color:0x101c25,roughness:.7});
const dash=new THREE.Mesh(new THREE.BoxGeometry(15,2.1,2.4),darkCockpit);dash.position.set(0,1.2,-11);cockpit.add(dash);
const glare=new THREE.Mesh(new THREE.BoxGeometry(16,.45,2.8),new THREE.MeshStandardMaterial({color:0x263b49}));glare.position.set(0,2.45,-11.2);cockpit.add(glare);
const windscreen=new THREE.Mesh(new THREE.PlaneGeometry(15,6),new THREE.MeshBasicMaterial({color:0x8bc9df,transparent:true,opacity:.13,side:THREE.DoubleSide}));windscreen.position.set(0,5,-18);cockpit.add(windscreen);
for(const x of [-7.6,7.6]){const post=new THREE.Mesh(new THREE.BoxGeometry(.35,6,.45),darkCockpit);post.position.set(x,5,-17.8);cockpit.add(post)}
const cockpitPanel=new THREE.Mesh(new THREE.BoxGeometry(12,.25,1.3),new THREE.MeshStandardMaterial({color:0x0b1219}));cockpitPanel.position.set(0,2.45,-10.1);cockpit.add(cockpitPanel);
const $=id=>document.getElementById(id);
function updateUI(){
 $('ias').textContent=Math.round(speed);$('iasbar').style.width=Math.min(speed/180*100,100)+'%';
 $('alt').textContent=Math.round(altitude).toLocaleString('en-US');$('altbar').style.width=Math.min(altitude/12000*100,100)+'%';
 $('vs').textContent=Math.round(vertical);$('hdg').textContent=Math.round((heading+360)%360).toString().padStart(3,'0');
 $('phase').textContent=phase;$('thrust').textContent=$('throttle').value+'%';$('flapread').textContent=$('flaps').value;
 $('status').textContent=active?'● SIM ACTIVE · LEBL':'● '+phase+' · LEBL';
}
for(const id of ['throttle','pitch','bank','rudder','flaps'])$(id).addEventListener('input',()=>{$(id+'val')&&($(id+'val').textContent=$(id).value+(id==='throttle'?'%':id==='pitch'||id==='bank'||id==='rudder'?'°':''));});
$('gear').onclick=()=>{gearDown=!gearDown;$('gear').textContent=gearDown?'DOWN':'UP'};
$('brake').onclick=()=>{brake=!brake;$('brake').textContent=brake?'SET':'RELEASED'};
$('start').onclick=()=>{active=true;paused=false;phase='TAXI';brake=false;$('brake').textContent='RELEASED';updateUI()};
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?'RESUME':'PAUSE'};
$('reset').onclick=()=>{active=false;paused=false;speed=0;altitude=0;vertical=0;heading=240;phase='PARKED';brake=true;gearDown=true;plane.position.set(0,8,250);$('throttle').value=0;$('pitch').value=0;$('bank').value=0;$('rudder').value=0;$('gear').textContent='DOWN';$('brake').textContent='SET';updateUI()};
$('camera').onclick=()=>{cam=(cam+1)%3;$('viewtag').textContent=['CAM 01 · COCKPIT','CAM 02 · TOWER VIEW','CAM 03 · CHASE VIEW'][cam];cockpit.visible=cam===0;exteriorParts.forEach(o=>o.visible=cam!==0)};
$('camera').textContent='CHANGE VIEW · COCKPIT';
const keyState={};window.addEventListener('keydown',e=>{keyState[e.key.toLowerCase()]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault()});window.addEventListener('keyup',e=>{keyState[e.key.toLowerCase()]=false});
function keyboardControls(){const pairs=[['w','pitch',1],['s','pitch',-1],['a','bank',-1],['d','bank',1],['q','rudder',-1],['e','rudder',1]];for(const [k,id,dir] of pairs){if(keyState[k])$(id).value=THREE.MathUtils.clamp(Number($(id).value)+dir*(id==='pitch'?.45:.8),Number($(id).min),Number($(id).max));}if(keyState['arrowup'])$('throttle').value=Math.min(100,Number($('throttle').value)+.5);if(keyState['arrowdown'])$('throttle').value=Math.max(0,Number($('throttle').value)-.5);if(keyState[' ']){keyState[' ']=false;$('pause').click()}['throttle','pitch','bank','rudder'].forEach(id=>$(id).dispatchEvent(new Event('input')))}

$('flightlevel').addEventListener('input',()=>{$('flval').textContent='FL'+String($('flightlevel').value).padStart(3,'0')});
$('loadroute').onclick=()=>{
 const from=$('origin').value.trim().toUpperCase(), to=$('destination').value.trim().toUpperCase();
 if(!/^[A-Z]{4}$/.test(from)||!/^[A-Z]{4}$/.test(to)||from===to){$('routefeedback').textContent='INVALID ENTRY · USE TWO DIFFERENT 4-LETTER ICAO CODES';return}
 $('origin').value=from;$('destination').value=to;
 $('routefeedback').textContent=`F-PLN INSERTED · ${from} → ${to} · CRZ FL${String($('flightlevel').value).padStart(3,'0')} · DEMO ROUTE ONLY`;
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
  if(altitude>50)phase='AIRBORNE';else if(speed>35)phase='TAKEOFF ROLL';else phase='TAXI';
 }
 keyboardControls();
 if(cam===0){const cp=plane.localToWorld(new THREE.Vector3(0,5.3,-7));const ct=plane.localToWorld(new THREE.Vector3(0,4.7,-110));camera.position.lerp(cp,.16);camera.up.set(0,1,0);camera.lookAt(ct)}else{const target=cam===1?new THREE.Vector3(0,75,-220):new THREE.Vector3(plane.position.x+70,plane.position.y+35,plane.position.z+100);camera.position.lerp(target,.025);camera.lookAt(cam===1?new THREE.Vector3(0,0,-200):plane.position)}
 renderer.render(scene,camera);updateUI();
}
const clock=new THREE.Clock();
window.addEventListener('resize',()=>{camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight)});
cockpit.visible=true;exteriorParts.forEach(o=>o.visible=false);$('viewtag').textContent='CAM 01 · COCKPIT';updateUI();animate();
