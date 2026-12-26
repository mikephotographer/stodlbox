// 3D-Pizza. Braucht three.js r128 und textures.js. make3D(byId) liefert {sync(pizza, sofort)}.
window.make3D=async function(byId,calm){
const canvas=document.getElementById('gl'),R=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
R.setPixelRatio(Math.min(devicePixelRatio||1,2));
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.74;
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,1,80);
const C=h=>new THREE.Color(h).convertSRGBToLinear(),rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),TAU=Math.PI*2;

/* Texturen laden */
const img={};await Promise.all(Object.entries(TEX).map(([k,u])=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{img[k]=i;ok()};i.onerror=no;i.src=u})));
const tx=(k,color=true,rep)=>{const t=new THREE.Texture(img[k]);if(color)t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep)}t.needsUpdate=true;return t};

/* Licht: Küche mit grossem Fenster, daraus Spiegelungen, dazu Sonne */
{const room=new THREE.Scene(),box=(w,h,d,x,y,z,r,g,b)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));m.material.color.setRGB(r,g,b);m.position.set(x,y,z);room.add(m)};
 box(30,16,30,0,3,0,.36,.27,.2);box(30,.2,30,0,-4,0,.4,.2,.16);
 for(const z of[-6.5,-.8,4.9])box(.2,5,4.6,-14,5,z,8.5,8.3,8);
 box(7,.2,3,2,10.6,-7,7,5.6,3.9);box(9,4,.2,6,4,14,1.5,1.2,.95);
 const pm=new THREE.PMREMGenerator(R);scene.environment=pm.fromScene(room,.02).texture;pm.dispose()}
scene.background=C('#d9a29b');
const sun=new THREE.DirectionalLight(0xffddb0,2.35);sun.position.set(-6.2,7.6,-4.2);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-4.6,right:4.6,top:4.6,bottom:-4.6,near:2,far:20});sun.shadow.bias=-.0006;sun.shadow.normalBias=.018;sun.shadow.radius=2.6;scene.add(sun);

const grain=tx('grain',false,2);
const P=(c,o={})=>new THREE.MeshPhysicalMaterial({color:C(c),roughness:.5,...o});
const mesh=(g,m,p=scene,cast=true)=>{const o=new THREE.Mesh(g,m);o.castShadow=cast;o.receiveShadow=true;p.add(o);return o};

/* Tisch */
{const g=new THREE.PlaneGeometry(40,40,110,110),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),r=Math.hypot(x,y),k=Math.min(1,Math.max(0,(r-3)/1.6));p.setZ(i,k*(.07*Math.sin(x*1.1+y*.5)+.05*Math.sin(y*1.9-x*.7+1)+.035*Math.sin(x*2.7+1.3*y))-.1*k)}g.computeVertexNormals();
 const t=tx('cloth',true,28),o=mesh(g,new THREE.MeshStandardMaterial({map:t,bumpMap:tx('cloth',false,28),bumpScale:.006,roughness:.95,envMapIntensity:.85}),scene,false);o.rotation.set(-Math.PI/2,0,.5);o.position.y=-.3;
 const s=new THREE.Shape(),r=3.02,hw=.42,a=Math.asin(.75/r);s.absarc(0,0,r,a,TAU-a,false);s.quadraticCurveTo(3.35,-hw,3.7,-hw);s.lineTo(6,-hw);s.quadraticCurveTo(6.45,0,6,hw);s.lineTo(3.7,hw);s.quadraticCurveTo(3.35,hw,r*Math.cos(a),r*Math.sin(a));
 const b=new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:true,bevelThickness:.045,bevelSize:.05,bevelSegments:4,curveSegments:70}),q=b.attributes.position,uv=b.attributes.uv;for(let i=0;i<q.count;i++)uv.setXY(i,q.getX(i)/8+.5,q.getY(i)/8+.5);
 const w=tx('wood');w.wrapS=THREE.MirroredRepeatWrapping;const wb=tx('wood',false);wb.wrapS=THREE.MirroredRepeatWrapping;
 const br=mesh(b,new THREE.MeshStandardMaterial({map:w,bumpMap:wb,bumpScale:.012,roughness:.62}));br.rotation.set(-Math.PI/2,0,Math.PI/4);br.position.y=-.235}

/* Hoehenfeld des Belags */
const E=2.95,HN=256,H0=new Float32Array(HN*HN);
{const c=document.createElement('canvas');c.width=c.height=HN;const x=c.getContext('2d');x.drawImage(img.hgt,0,0);const d=x.getImageData(0,0,HN,HN).data,t=new Float32Array(HN*HN);for(let i=0;i<t.length;i++)t[i]=d[i*4]/255*.75;
 for(let y=0;y<HN;y++)for(let i=0;i<HN;i++){let s=0,n=0;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=y+b;if(u>=0&&v>=0&&u<HN&&v<HN){s+=t[v*HN+u];n++}}H0[y*HN+i]=s/n}}
const at=(F,x,z)=>{const u=Math.min(HN-1.01,Math.max(0,(x+E)/(2*E)*HN-.5)),v=Math.min(HN-1.01,Math.max(0,(z+E)/(2*E)*HN-.5)),i=u|0,j=v|0,a=u-i,b=v-j,k=j*HN+i;return(F[k]*(1-a)+F[k+1]*a)*(1-b)+(F[k+HN]*(1-a)+F[k+HN+1]*a)*b};

/* Pizza */
const spin=new THREE.Group();scene.add(spin);
const aoC=document.createElement('canvas');aoC.width=aoC.height=256;const ax=aoC.getContext('2d');ax.fillStyle='#fff';ax.fillRect(0,0,256,256);const aoT=new THREE.CanvasTexture(aoC);
let crust;
{const NA=320,rings=[];for(let i=0;i<=48;i++)rings.push(i/48*.77);for(let i=1;i<=86;i++)rings.push(.77+.23*(1-(1-i/86)**1.7));
 const pos=[],uv=[],ix=[],nr=rings.length;
 for(let a=0;a<NA;a++){const t=a/NA*TAU,cx=Math.cos(t),cz=Math.sin(t);let ro=2.93;while(ro>2.2&&at(H0,cx*ro,cz*ro)<.035)ro-=.004;
  for(let i=0;i<nr;i++){const r=rings[i]*ro,x=cx*r,z=cz*r;pos.push(x,i===nr-1?-.03:at(H0,x,z),z);uv.push((x+E)/(2*E),1-(z+E)/(2*E))}}
 for(let a=0;a<NA;a++)for(let i=0;i<nr-1;i++){const p=a*nr+i,q=((a+1)%NA)*nr+i;ix.push(p,q,p+1,q,q+1,p+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setAttribute('uv2',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();
 const rt=tx('rough',false);
 crust=new THREE.MeshPhysicalMaterial({map:tx('col'),normalMap:tx('nor',false),normalMapType:THREE.ObjectSpaceNormalMap,roughnessMap:rt,roughness:1,aoMap:aoT,aoMapIntensity:1,clearcoatMap:rt,clearcoat:0,clearcoatRoughness:.16});
 mesh(g,crust,spin)}

/* Bausteine fuer Zutaten */
const paint=(g,f)=>{const p=g.attributes.position,c=[],k=new THREE.Color();for(let i=0;i<p.count;i++){f(k,p.getX(i),p.getY(i),p.getZ(i),i);c.push(k.r,k.g,k.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g};
const warp=(g,f)=>{const p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);f(v);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
const wob=(o,x,y,z,f)=>Math.sin(x*f+o)+Math.sin(z*f*1.27+o*2.1+y*f)+.5*Math.sin((x+z)*f*2.1+o*3.3);
// Gitterflaeche: fn(u 0..1, v -1..1) => [x,y,z]; bekommt eine Unterseite, damit sie Dicke hat
function sheet(nu,nv,fn,th){const pos=[],uv=[],ix=[];for(let s=0;s<2;s++)for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=i/nu,v=j/nv*2-1,p=fn(u,v),e=Math.min(1,Math.min(u,1-u)*nu/1.5,(1-Math.abs(v))*nv/3);pos.push(p[0],p[1]+(s?0:th*Math.sqrt(Math.max(0,e))),p[2]);uv.push(u,(v+1)/2)}
 const w=nv+1,n=(nu+1)*w;for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*w+j,b=a+w;ix.push(a,a+1,b,a+1,b+1,b);ix.push(n+a,n+b,n+a+1,n+a+1,n+b,n+b+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
const ring=(r,t,arc,h,f,seed)=>{const pts=[],closed=arc>6.2,n=26;for(let i=0;i<(closed?n:n+1);i++){const a=i/n*arc,k=r*(1+f*Math.cos(3*a+seed)+f*.4*Math.sin(5*a+seed));pts.push(new THREE.Vector3(Math.cos(a)*k,0,Math.sin(a)*k))}
 const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,closed),44,t,10,closed),p=g.attributes.position,nn=g.attributes.normal,inn=[];for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),l=Math.hypot(x,z)||1;inn.push(-(nn.getX(i)*x+nn.getZ(i)*z)/l);p.setY(i,p.getY(i)*h)}g.computeVertexNormals();return[g,inn]};
const vc=o=>P('#ffffff',{vertexColors:true,...o});
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i));

const KIND={
 schinken:()=>{const m=P('#fff',{map:tx('ham'),roughness:.42,clearcoat:.25,clearcoatRoughness:.35,bumpMap:grain,bumpScale:.004,emissive:C('#4a100c'),emissiveIntensity:.12});
  return many(5,()=>{const o=rnd(9),w=rnd(.38,.47),h=rnd(.3,.37);return{parts:[[sheet(20,16,(u,v)=>{const x=u*2-1,q=Math.max(Math.abs(x),Math.abs(v)),l=Math.hypot(x,v)||1,k=q/l*(1+.1*Math.sin(3*Math.atan2(v,x)+o)+.05*Math.sin(8*Math.atan2(v,x)+o*2)),d=q;return[x*k*w,.012+.075*d*d*(.6+Math.sin(4*Math.atan2(v,x)+o))+.022*Math.sin(x*4+v*2+o),v*k*h]},.022),m]],r:.36,h:.05,drape:1}})},
 prosciutto:()=>{const m=P('#fff',{map:tx('pros'),roughness:.36,clearcoat:.35,clearcoatRoughness:.3,emissive:C('#50100e'),emissiveIntensity:.16});
  return many(4,()=>{const o=rnd(9);return{parts:[[sheet(52,12,(u,v)=>{const x=(u-.5)*1.25,b=Math.sin(u*17+o)+.5*Math.sin(u*29+o*2),e=.24*(1+.12*Math.sin(u*9+o)+.06*Math.sin(u*31+o))*Math.min(1,.55+4*Math.min(u,1-u));return[x+.03*Math.sin(u*17+o+1.2),.035+.042*b*(.55+.45*v*v)+.03*v*v,v*e+.09*Math.sin(u*3.5+o)]},.012),m]],r:.42,h:.07,drape:1}})},
 kugeln:()=>{const m=vc({roughness:.3,clearcoat:.55,clearcoatRoughness:.22,bumpMap:grain,bumpScale:.003,emissive:C('#ffe9c4'),emissiveIntensity:.07});
  return many(4,()=>{const o=rnd(9);let g=warp(new THREE.SphereGeometry(.165,34,24),v=>{const l=1+.025*wob(o,v.x,v.y,v.z,9),k=v.y<0?1+.32*sm(0,-.16,v.y):1;v.x*=l*k;v.z*=l*k;v.y=v.y*.8*l+.1});g=paint(g,(c,x,y)=>c.copy(C('#fffaf0')).lerp(C('#f3d9ae'),.8*sm(.07,-.03,y)));return{parts:[[g,m]],r:.15,h:.2,sink:.035}})},
 parmesan:()=>{const m=P('#fff',{map:tx('parm'),roughness:.55,bumpMap:grain,bumpScale:.012,emissive:C('#6b4a12'),emissiveIntensity:.1});
  return many(6,()=>{const o=rnd(9),w=rnd(.17,.27),h=rnd(.07,.12);return{parts:[[sheet(16,8,(u,v)=>{const j=1+.14*Math.sin(u*11+o)+.09*Math.sin(u*23+o*2)+.05*Math.sin(u*41+o);return[(u-.5)*2*w*(1+.12*Math.sin(v*5+o)),.015+.075*(u-.5)**2*3+.02*Math.sin(u*5+o),v*h*j+.03*Math.sin(u*4+o)]},.018),m]],r:.17,h:.035,soft:1}})},
 tomaten:()=>{const cut=P('#fff',{map:tx('tom'),bumpMap:tx('tomb',false),bumpScale:.022,roughness:.2,clearcoat:.7,clearcoatRoughness:.12,emissive:C('#7a0f04'),emissiveIntensity:.14}),skin=P('#c81f10',{roughness:.22,clearcoat:.8,clearcoatRoughness:.12});
  return many(3,()=>{const o=rnd(9),r=rnd(.2,.235),f=v=>{const a=Math.atan2(v.z,v.x),k=1+.025*Math.sin(2*a+o)+.015*Math.sin(3*a+o);v.x*=k;v.z*=k},top=new THREE.CircleGeometry(r*.965,40);top.rotateX(-Math.PI/2);top.translate(0,.13,0);warp(top,f);
   const pr=[[.0,-.06],[.55,-.05],[.82,.0],[.96,.055],[1,.095],[.99,.122],[.965,.13]].map(q=>new THREE.Vector2(q[0]*r,q[1]));return{parts:[[top,cut],[warp(new THREE.LatheGeometry(pr,40),f),skin]],r:r*.85,h:.12,sink:.03}})},
 mais:()=>{const m=vc({roughness:.26,clearcoat:.6,clearcoatRoughness:.18,emissive:C('#8a5200'),emissiveIntensity:.14});
  return many(4,()=>{const o=rnd(9);let g=warp(new THREE.SphereGeometry(.078,18,14),v=>{const t=v.z/.078;v.x*=1.02-.36*t;v.z*=1.18;v.y=v.y*.74*(1-.2*t)+.045;if(t<-.75)v.z+=(-.75-t)*.05;v.x+=.004*Math.sin(o+v.z*40)});g=paint(g,(c,x,y,z)=>c.copy(C('#f5a800')).lerp(C('#ffcb2e'),sm(0,.1,y)*.5).lerp(C('#fbeec0'),sm(.05,.1,z)));return{parts:[[g,m]],r:.06,h:.07,sink:.02}})},
 paprika:()=>[['#c9150c','#e98d63'],['#eda60c','#f8dc8a'],['#c9150c','#e98d63'],['#2f7d1e','#bcd48a']].map(([a,b])=>{const[g,inn]=ring(rnd(.27,.33),.036,rnd(2.3,3.5),1.55,.07,rnd(9));paint(g,(c,x,y,z,i)=>c.copy(C(a)).lerp(C(b),sm(.25,.75,inn[i])));return{parts:[[g,vc({roughness:.24,clearcoat:.85,clearcoatRoughness:.12})]],r:.3,h:.05,hollow:1,sink:-.03}}),
 pfefferoni:()=>[['#a9bd2c','#e7edb0'],['#7fa524','#dbe6a0'],['#c3c63e','#f0f0bd']].map(([a,b])=>{const[g,inn]=ring(rnd(.115,.145),.025,TAU,1.7,.06,rnd(9));paint(g,(c,x,y,z,i)=>c.copy(C(a)).lerp(C(b),sm(.1,.7,inn[i])));const w=warp(new THREE.SphereGeometry(.02,8,6),v=>{v.y*=.5;v.x+=.05}),s=P('#f3e6b4',{roughness:.5});return{parts:[[g,vc({roughness:.26,clearcoat:.75,clearcoatRoughness:.14})],[w,s]],r:.13,h:.05,hollow:1,sink:-.03}}),
 basilikum:()=>{const m=P('#fff',{map:tx('bas'),bumpMap:tx('basb',false),bumpScale:.018,roughness:.4,clearcoat:.3,clearcoatRoughness:.32,emissive:C('#1c4a10'),emissiveIntensity:.16,side:THREE.DoubleSide});
  return many(4,()=>{const o=rnd(9),L=rnd(.4,.5),W=rnd(.19,.235),cv=rnd(.03,.09);return{parts:[[sheet(30,16,(u,v)=>{const w=W*Math.pow(Math.sin(Math.PI*Math.pow(u,.78)),.72)+.001,puff=.012*Math.cos((u-.24*Math.abs(v)**1.25)*7.5*TAU)*-Math.min(1,Math.abs(v)*4)*(1-v*v*.5);return[(u-.5)*2*L*.88,.02+cv*(1-(2*u-1)**2)+.07*v*v*(.6+.4*Math.sin(u*6+o))+puff+.012*Math.sin(u*15+o+v)*v*v,v*w]},.006),m]],r:.27,h:.04,drape:1}})},
 oregano:()=>['#5d6b2a','#46571f','#7a7f3f','#38481c'].map(c=>({parts:[[warp(new THREE.PlaneGeometry(rnd(.05,.09),rnd(.025,.05),3,2),v=>{const y=v.y;v.y=.012+rnd(-.006,.012);v.z=y+rnd(-.01,.01);v.x+=rnd(-.01,.01)}),P(c,{roughness:.85,side:THREE.DoubleSide})]],r:.03,h:.008,fine:1})),
 chili:()=>[...['#b3140a','#8f0f08','#d6330d','#b8200c'].map(c=>({parts:[[warp(new THREE.PlaneGeometry(rnd(.05,.085),rnd(.035,.055),3,2),v=>{const y=v.y;v.y=.014+rnd(-.008,.014);v.z=y+rnd(-.012,.012);v.x+=rnd(-.012,.012)}),P(c,{roughness:.35,clearcoat:.4,side:THREE.DoubleSide})]],r:.03,h:.008,fine:1})),{parts:[[warp(new THREE.SphereGeometry(.021,10,6),v=>{v.y=v.y*.35+.008}),P('#eebf5c',{roughness:.5})]],r:.02,h:.01,fine:1}],
 pinien:()=>{const m=vc({roughness:.42,clearcoat:.25,clearcoatRoughness:.4});return many(4,()=>{const tn=rnd(.25,1);let g=warp(new THREE.SphereGeometry(.056,18,12),v=>{const t=v.x/.056;v.x*=2.05;const k=1-.34*t-.1*t*t;v.y=v.y*k*.92+.04;v.z*=k});g=paint(g,(c,x,y,z)=>c.copy(C('#f2dcae')).lerp(C('#c98a3e'),tn*sm(-.02,.11,y*1.3+x*.25)).lerp(C('#8a5526'),.55*sm(.085,.115,x)));return{parts:[[g,m]],r:.07,h:.06,sink:.012}})},
 rand:()=>[...many(3,i=>{const o=rnd(9);let g=warp(new THREE.BoxGeometry(rnd(.06,.1),.035,rnd(.045,.07),4,3,4),v=>{const l=.9+.1*Math.sin(v.x*70+o)+.08*Math.sin(v.z*90+o);v.multiplyScalar(l);v.y+=.012});return{parts:[[g,P(i?'#e9c675':'#c98a34',{roughness:.35,clearcoat:.6,clearcoatRoughness:.2})]],r:.03,h:.02,fine:1}}),{parts:[[warp(new THREE.PlaneGeometry(.07,.045,3,2),v=>{const y=v.y;v.y=.014+rnd(-.006,.012);v.z=y}),P('#3c7a26',{roughness:.5,side:THREE.DoubleSide})]],r:.03,h:.01,fine:1}]
};

/* Legen, Stapeln, Anschmiegen */
const cache={},live={},moving=new Set(),order=[];
const G=new Float32Array(H0.length);
function build(id){const k=cache[id]||(cache[id]=KIND[id]()),cnt=byId[id][3],turn=rnd(TAU),L=[];
 for(let i=0;i<cnt;i++){const d=k[i%k.length],o=new THREE.Group(),rim=id==='rand',r=rim?rnd(2.33,2.52):(d.fine?2.08:d.r>.3?1.72:1.9)*Math.sqrt((i+.55)/cnt)*rnd(.92,1.04),a=turn+i*2.39996+rnd(-.22,.22),s=d.fine?rnd(.75,1.25):rnd(.9,1.1);
  for(const[g,m]of d.parts){const gg=d.drape?g.clone():g;if(d.drape)gg.userData.src=g.attributes.position;mesh(gg,m,o,!d.fine||rim)}
  o.scale.setScalar(s);o.position.set(Math.cos(a)*r,9,Math.sin(a)*r);o.rotation.order='YXZ';o.userData={d,s,yaw:rnd(TAU),y:0,rx:0,rz:0,v:0,hits:0,mode:'new',spin:[rnd(-4,4),rnd(-4,4)]};o.rotation.y=o.userData.yaw;L.push(o)}
 return L}
function layout(){G.set(H0);ax.globalAlpha=1;ax.fillStyle='#fff';ax.fillRect(0,0,256,256);
 for(const id of order)for(const o of live[id]){const u=o.userData,{d,s}=u,x=o.position.x,z=o.position.z,cy=Math.cos(u.yaw),sy=Math.sin(u.yaw),r=d.r*s,q=(lx,lz)=>at(G,x+lx*cy+lz*sy,z-lx*sy+lz*cy),old=u.y;
  if(d.drape){let c=0;for(let i=0;i<8;i++)c+=q(Math.cos(i*.785)*r*.6,Math.sin(i*.785)*r*.6)/8;u.y=c;
   for(const m of o.children){const p=m.geometry.attributes.position,b=m.geometry.userData.src;for(let i=0;i<p.count;i++){const lx=b.getX(i)*s,lz=b.getZ(i)*s;let h=0;for(const[a,e]of[[0,0],[.07,0],[-.07,0],[0,.07],[0,-.07]])h+=q(lx+a,lz+e)/5;p.setY(i,b.getY(i)+(Math.max(h,q(lx,lz)-.01)-c)/s)}p.needsUpdate=true;m.geometry.computeVertexNormals()}}
  else{const e=r*.8,a=q(e,0),b=q(-e,0),c=q(0,e),f=q(0,-e),m=q(0,0),mean=(a+b+c+f+m)/5;const mx=Math.max(a,b,c,f,m);u.y=(d.hollow?mean*.5+mx*.5:d.fine?m:mean*.7+mx*.3)-(d.sink||0)*s;const lim=v=>Math.max(-.6,Math.min(.6,v));u.rz=lim(Math.atan2(a-b,2*e));u.rx=lim(-Math.atan2(c-f,2*e))}
  if(!d.fine){const w=2*E/HN,n=Math.ceil(r/w),ci=Math.round((x+E)/w-.5),cj=Math.round((z+E)/w-.5);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const l=Math.hypot(i,j)*w/r;if(l>1||(d.hollow&&l<.7)||ci+i<0||cj+j<0||ci+i>=HN||cj+j>=HN)continue;const k=(cj+j)*HN+ci+i,t=d.h*s*Math.sqrt(1-l*l*.9);G[k]=d.drape?G[k]+t:Math.max(G[k],u.y+(d.sink||0)*s*.5+t)}}
  if(u.mode==='rest'&&Math.abs(old-u.y)>.003){u.mode='ease';moving.add(o)}else if(u.mode==='rest')o.rotation.set(u.rx,u.yaw,u.rz)}
 shade()}
function shade(){ax.fillStyle='#fff';ax.fillRect(0,0,256,256);for(const id of order)for(const o of live[id]){const u=o.userData,d=u.d;if(d.fine||(u.mode!=='rest'&&u.mode!=='ease'))continue;const k=256/(2*E),X=(o.position.x+E)*k,Z=(o.position.z+E)*k,r=d.r*u.s*k*1.45,g=ax.createRadialGradient(X,Z,r*(d.hollow?.45:.25),X,Z,r);g.addColorStop(0,d.hollow?'rgba(40,10,5,.25)':'rgba(40,10,5,.62)');g.addColorStop(1,'rgba(40,10,5,0)');ax.fillStyle=g;ax.fillRect(X-r,Z-r,2*r,2*r)}aoT.needsUpdate=true}
let oil=0;const dry=C('#ffffff'),wet=C('#f3dcae'),tint=()=>crust.color.copy(dry).lerp(wet,crust.clearcoat*.8);
function sync(p,quick){oil=p.tops.includes('rand')?1:0;if(quick){crust.clearcoat=oil;tint()}
 for(const id of[...order])if(!p.tops.includes(id)){order.splice(order.indexOf(id),1);for(const o of live[id]){if(quick){spin.remove(o);moving.delete(o)}else{o.visible=true;Object.assign(o.userData,{mode:'out',v:rnd(3,5)});moving.add(o)}}delete live[id]}
 for(const id of p.tops)if(!live[id]&&KIND[id]){live[id]=build(id);order.push(id)}
 layout();
 for(const id of order)live[id].forEach((o,i)=>{const u=o.userData;if(u.mode!=='new')return;spin.add(o);if(quick){u.mode='rest';o.position.y=u.y;o.rotation.set(u.rx,u.yaw,u.rz)}else{u.mode='fall';u.wait=Math.min(30,560/live[id].length)*i+rnd(50);o.position.y=rnd(5.5,7);o.visible=false;moving.add(o)}});
 if(quick)shade();kick()}

/* Kamera, Drehen, Zeichnen */
function size(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;const v=Math.tan(cam.fov*Math.PI/360),d=Math.max(3.08/(v*cam.aspect),2.72/v);cam.position.set(0,d*.8,d*.6);cam.lookAt(0,0,.2);cam.updateProjectionMatrix();kick()}
let vel=0,drag=null,last=0,raf=0,seen=true;
canvas.addEventListener('pointerdown',e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(drag===null)return;const d=(e.clientX-drag)*.009;drag=e.clientX;spin.rotation.y+=d;vel=d*50;kick()});
for(const t of['pointerup','pointercancel'])canvas.addEventListener(t,()=>{drag=null;kick()});
let slow=0,ratio=R.getPixelRatio();
function step(dt){let landed=false;
 if(drag===null){spin.rotation.y+=(vel+(calm?0:.09))*dt;vel*=Math.exp(-2.5*dt);if(Math.abs(vel)<.01)vel=0}
 crust.clearcoat+=(oil-crust.clearcoat)*(1-Math.exp(-3*dt));if(Math.abs(oil-crust.clearcoat)<.01)crust.clearcoat=oil;tint();
 for(const o of moving){const u=o.userData;
  if(u.mode==='out'){u.v+=9*dt;o.position.y+=u.v*dt;o.rotation.x+=u.spin[0]*dt;const s=o.scale.x-dt*1.6;if(s<=.02){spin.remove(o);moving.delete(o);if(u.d.drape)o.children.forEach(m=>m.geometry.dispose())}else o.scale.setScalar(s);continue}
  const q=1-Math.exp(-15*dt),turn=()=>{o.rotation.x+=(u.rx-o.rotation.x)*q;o.rotation.z+=(u.rz-o.rotation.z)*q};
  if(u.mode==='ease'){turn();o.position.y+=(u.y-o.position.y)*q;if(Math.abs(u.y-o.position.y)<.002){o.position.y=u.y;o.rotation.set(u.rx,u.yaw,u.rz);u.mode='rest';moving.delete(o);landed=true}continue}
  if((u.wait-=dt*1000)>0)continue;o.visible=true;u.v-=17*dt;o.position.y+=u.v*dt;
  if(!u.hits){const f=Math.min(1,Math.max(0,(o.position.y-u.y)/5));o.rotation.x=u.rx+u.spin[0]*f*(u.d.drape?.5:1);o.rotation.z=u.rz+u.spin[1]*f*(u.d.drape?.5:1)}else turn();
  if(o.position.y<=u.y){o.position.y=u.y;u.hits++;u.v=u.hits<(u.d.drape?2:3)?-u.v*(u.d.drape?.1:.2):0;if(!u.v){u.mode='ease'}}}
 if(landed)shade()}
function frame(t){raf=0;const raw=(t-last)/1000||.016;last=t;step(Math.min(.034,raw));
 // auf schwachen Handys die Aufloesung senken
 if(raw>.045&&raw<.5){if(++slow>25&&ratio>1){ratio=Math.max(1,ratio-.5);R.setPixelRatio(ratio);slow=0;size()}}else if(slow)slow--;
 R.render(scene,cam);if(!calm||moving.size||vel||crust.clearcoat!==oil)kick()}
function kick(){if(!raf&&seen&&!document.hidden&&!window.HOLD)raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',kick);
const io=new IntersectionObserver(x=>{seen=x[0].isIntersecting;kick()});io.observe(canvas);
const ro=new ResizeObserver(size);ro.observe(canvas);size();
return{sync,shot(n=0,dt=.03){for(let i=0;i<n;i++)step(dt);R.render(scene,cam)}};
};
