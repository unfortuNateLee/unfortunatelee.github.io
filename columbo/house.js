
const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(72,1,0.7,3000),r=new T.WebGLRenderer({antialias:true})
document.body.append(r.domElement)
function resize(){cam.fov=innerWidth<innerHeight?82:64;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(pointer: coarse)').matches?1.25:1.6,Math.sqrt(3000000/(innerWidth*innerHeight))));r.setSize(innerWidth,innerHeight)}
let dirty=true;onresize=()=>{resize();dirty=true};resize()
scene.background=new T.Color(0xd6e8ed);scene.add(new T.HemisphereLight(0xfff9ea,0xe4e4e4,2.1))
const sun=new T.DirectionalLight(0xfff6df,1.65);sun.position.set(5,8,3);scene.add(sun)
const unit=21,H=8*unit,U=H+16,F=126,G=-46,stone=0xf4f1eb,trim=0xfffaf3,wood=0x945f3b,carpet=0xc9b79d,glass=0xb1d3dc,blocks=[],cube=new T.BoxGeometry(),mats={}
function box(x,z,w,d,y,h,c,solid=false){
 const mesh=new T.Mesh(cube,mats[c]??=new T.MeshLambertMaterial({color:c}))
 mesh.scale.set(w,h,d);mesh.position.set(x,y+h/2,z);scene.add(mesh)
 if(solid)blocks.push([x-w/2,z-d/2,x+w/2,z+d/2,y,y+h])
 return mesh
}
function slab(a,b,c,d,y,col=carpet){box((a+c)/2,(b+d)/2,c-a,d-b,y-5,5,col)}
function wall([a,b,c,d],y,h=H,col=stone){
 const w=c-a+7,l=d-b+7,x=(a+c)/2,z=(b+d)/2
 box(x,z,w,l,y,h,col,true);box(x,z,w+2,l+2,y,8,trim)
}
const [ground,upper]=[[[228, 0, 940, 0], [0, 0, 0, 560], [940, 0, 940, 560], [0, 560, 295, 560], [365, 560, 660, 560], [228, 0, 228, 159], [228, 218, 228, 263], [0, 263, 39, 263], [189, 263, 228, 263], [289, 235, 489, 235], [603, 235, 660, 235], [660, 0, 660, 132], [660, 209, 660, 560], [660, 210, 666, 210], [736, 210, 770, 210], [832, 210, 940, 210], [853, 0, 853, 119], [853, 178, 853, 210], [660, 595, 940, 595], [660, 560, 660, 595], [940, 560, 940, 595]], [[0, 0, 0, 560], [0, 0, 660, 0], [660, 0, 660, 560], [0, 560, 660, 560], [138, 0, 138, 176], [292, 0, 292, 176], [0, 176, 34, 176], [101, 176, 143, 176], [190, 176, 197, 176], [247, 176, 337, 176], [387, 176, 394, 176], [441, 176, 446, 176], [446, 0, 446, 198], [446, 257, 446, 355], [292, 176, 292, 188], [292, 250, 292, 414], [368, 355, 377, 355], [438, 355, 446, 355], [368, 355, 368, 560], [292, 414, 368, 414], [292, 414, 292, 462], [292, 520, 292, 560]]]
ground.forEach(a=>{
 // The east and south garage returns are split around both openings below.
 if(a[0]===940&&a[1]===0||a[0]===660&&a[1]===595)return
 if(a[0]===0&&a[1]===560){
  wall([0,560,107,560],0);wall([185,560,295,560],0)
  box(146,560,72,7,0,42,stone,true);box(146,560,72,7,141,H-141,stone,true)
 }else if(a[0]===228&&a[1]===0&&a[2]===940){
  wall([228,0,305,0],0);wall([381,0,487,0],0);outsideWall([597,0,940,0],0,[[897,40,94.5]])
  box(343,0,76,7,0,69,stone,true);box(343,0,76,7,141,H-141,stone)
  box(542,0,109,7,144,H-144,stone)
  }else if(a[0]===365&&a[1]===560)outsideWall(a,0,[[514,70,45]])
 else wall(a,0)
})
// Replace wall spans at exterior windows with real sills, jambs and headers.
function outsideWall(a,floor,holes,side=false){
 const l=side?a[1]:a[0],r=side?a[3]:a[2],z=side?a[0]:a[1]
 let edge=l
 function span(start,end,y,h){
  if(end<=start)return
  const mid=(start+end)/2
  box(side?z:mid,side?mid:z,side?7:end-start,side?end-start:7,floor+y,h,stone,true)
 }
 for(const [center,width,base] of holes){
  const u=center-width/2,v=center+width/2
  span(edge,u,0,H);span(u,v,0,base);span(u,v,140,H-140);edge=v
 }
 span(edge,r,0,H)
 box(side?z:(l+r)/2,side?(l+r)/2:z,side?9:r-l,side?r-l:9,floor,8,trim)
}
upper.forEach(a=>{
 if(a[0]===0&&a[2]===660&&a[1]===560)outsideWall(a,U,[[146,70,53],[330,55,53],[514,70,53]])
 else if(a[0]===0&&a[2]===660&&a[1]===0)outsideWall(a,U,[[239,54,94.5],[345,54,94.5],[502.5,65,53]])
 else if(a[0]===0&&a[2]===0)outsideWall(a,U,[[236,70,53]],true)
 else wall(a,U)
})

// Full-height return immediately west of the front door (#28, #39, #41).
box(285,539.5,12,36,0,H,stone,true)
box(285,539,14,37,0,7,trim)
box(285,539,14.5,37.5,7,1,trim)
slab(0,0,660,560,0);slab(660,0,940,210,0)
slab(368,235,660,560,.4,0x987965)
// One sheet-linoleum pattern with a thin printed seam. Keep the grid continuous.
function lino(x0,z0,x1,z1,dx,dz,origin=x0){
 const grout=0x98958e
 slab(x0,z0,x1,z1,.55,0xf2efe5)
 for(let x=origin+dx;x<x1-.01;x+=dx)if(x>x0)box(x,(z0+z1)/2,.36,z1-z0,.55,.035,grout)
 for(let z=z0+dz;z<z1-.01;z+=dz)box((x0+x1)/2,z,x1-x0,dz===9?.29:.37,.55,.04,grout)
}
lino(228,0,660,235,40/3,44/3);lino(660,0,940,210,40/3,44/3,228)
lino(274,456,292,521,12,9);lino(292,456,364,556,12,9,274)
for(let a of [[0,0,660,251],[0,251,292,560],[368,251,660,560],[292,414,368,560]]){
 slab(...a,U);slab(...a,H+5,0xf5f2ed)
}
slab(0,0,660,560,U+H+5,0xf5f2ed);slab(660,0,940,210,H+5,0xf5f2ed)
slab(138,0,446,176,U+.4,0xd6d9cc)
function door(x,z,w,y,side=false,closed=false){
 const part=(a,b,l,t,h,k,c,solid=false)=>box(x+(side?b:a),z+(side?a:b),side?t:l,side?l:t,y+h,k,c,solid)
 if(x===330&&z===560){part(0,0,w,7,144,H-144,stone);return}
 for(let s of [-1,1]){part(s*w/2,0,5,11,0,143,trim);part(s*(w/2-3.6),0,2.6,9.5,0,139,trim)}
 part(0,0,w,10,139,5,trim);part(0,0,w,7,144,H-144,stone)
 if(closed)part(0,0,w,6,0,139,trim,true).visible=false
}
for(let a of [[330,560,70,0,false,true],[114,263,150,0],[260,235,58,0],[228,188,59,0,true],[546,235,114,0],[368,519,60,0,true],[660,170,77,0,true],[853,149,59,0,true],[701,210,70,0],[801,210,62,0],[292,219,62,U,true],[446,227,59,U,true],[407,355,61,U],[292,491,58,U,true],[67,176,67,U],[222,176,50,U],[362,176,50,U],[166,176,47,U,false,true],[417,176,47,U,false,true],[563,280,148,U,false,true],[563,355,148,U,false,true]])door(...a)
// Bathroom glazing starts above a seated head and ends at the normal window head.
const bathSill=54*unit/12
function windowAt(x,z,w,y,side=false,tall=false,base=tall?3:53){
 const h=140-base
 const piece=(a,l,t,b,k,c)=>box(x+(side?0:a),z+(side?a:0),side?t:l,side?l:t,y+base+b,k,c)
 for(const sign of [-1,1])piece(sign*(w+5)/2,5,11,-5,h+10,trim)
 piece(0,w+10,11,h,5,trim);piece(0,w,.8,0,h,glass)
 if(base!==bathSill){if(!(x===940&&z===402&&y===F))piece(0,3,13,0,h,trim);piece(0,w,13,h/2,3,trim)}piece(0,w+15,18,-6,4,trim)
}
// Photo #50: stack front windows over the centers of the two downstairs rooms.
for(const [west,east] of [[0,292],[368,660]])
 for(const y of [0,U])if(west||y)windowAt((west+east)/2,560,70,y)
for(let a of [[330,560,55,U],[0,236,70,U,true],[502.5,0,65,U]])windowAt(...a)
for(const [center,width,floor] of [[897,40,0],[239,54,U],[345,54,U]])
 windowAt(center,0,width,floor,false,false,bathSill)
// Dining bay: paired central sashes and a single sash in each angled return.
const bay=[[0,0],[50,-60],[178,-60],[228,0]]
function bayShell(bottom,top,color){
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute([...bottom,...top].flat(),3))
 geom.setIndex([0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0])
 geom.computeVertexNormals()
 scene.add(new T.Mesh(geom,new T.MeshLambertMaterial({color,side:T.DoubleSide,flatShading:true})))
}
const footprint=h=>bay.map(([a,b])=>[a,h,b])
bayShell(footprint(-5),footprint(0),carpet)
bayShell(footprint(H),footprint(H+5),0xf5f2ed)
bayShell(footprint(H+5),[[49,H+44,0],[50,H+44,-1],[178,H+44,-1],[179,H+44,0]],0x8a5548)
for(let side=0;side<3;side++){
 const [x0,z0]=bay[side],[x1,z1]=bay[side+1],len=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/len,dz=(z1-z0)/len
 const count=side===1?2:1,w=count===2?54:48
 function part(offset,inset,width,depth,y,h,col){
  const mesh=box((x0+x1)/2+dx*offset-dz*inset,(z0+z1)/2+dz*offset+dx*inset,width,depth,y,h,col)
  mesh.rotation.y=-Math.atan2(dz,dx)
  return mesh
 }
 const edge=(len-w*count)/2
 part(0,0,len+3,7,0,51,stone);part(0,0,len+3,7,141,H-141,stone)
 for(const sign of [-1,1])part(sign*(len-edge)/2,0,edge+2,7,51,90,stone)
 part(0,3.8,len,2,0,8,trim);part(0,4,len,2,44,3,trim)
 part(0,0,w*count+9,15,48,3,trim)
 for(let j=0;j<count;j++){
  const mid=(j-(count-1)/2)*w
  part(mid,0,w,1,51,90,0xc4d4d2)
  for(const sign of [-1,1])part(mid+sign*w/2,0,4,10,51,90,trim)
  for(const h of [51,95,139])part(mid,0,w,9,h,3,trim)
 }
}
for(let s of [-1,1]){
 wall([292+96*s,108,292+96*s,176],U);wall([Math.min(292+96*s,292+154*s),108,Math.max(292+96*s,292+154*s),108],U)
}
wall([446,317,660,317],U)
for(let z of [280,355])for(let [a,b] of [[446,489],[637,660]])wall([a,z,b,z],U)
// East wall fireplace. Three courses remembered, projection estimated at 18 inches.
{
 const course=4.6,depth=31.5,base=.5,top=base+3*course,face=625
 const bricks=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),500)
 const shades=[0x673d32,0x884c38,0x704235,0x513831,0x805042,0x674238]
 let i=0
 function brick(a,b,c,d,e,f){
  bricks.setMatrixAt(i,new T.Matrix4().makeScale(d,e,f).setPosition(a,b,c))
  bricks.setColorAt(i,new T.Color(shades[(i*17+Math.floor(i/7)*3)%shades.length]));i++
 }
 const mortar=0xaf9b83,center=445,width=76,left=center-width/2,right=center+width/2
 box(642,center,34,width,0,H,mortar,true)
 box(face-depth/2,center,depth-.8,width,base,top-base-.5,mortar,true)
 for(let j=0;j<36;j++){
  const y=base+course*(j+.5)
  for(let n=left-(j%2)*7;n<right;n+=14){
   const l=Math.max(n,left),r=Math.min(n+14,right)
   brick(face,y,(l+r)/2,1.6,course-.55,r-l-.65)
  }
  if(j<3)for(let k=0;k<4;k++){
   for(let n=left-((j+k)%2)*7;n<right;n+=14){
    const l=Math.max(n,left),r=Math.min(n+14,right)
    brick(face-depth+(k+.5)*depth/4,y,(l+r)/2,depth/4-.45,course-.5,r-l-.65)
   }
  }
 }
 bricks.count=i;scene.add(bricks)
 box(623,445,3,54,top,44,0x25211f)
 box(621,445,13,85,69,6,wood);box(622,445,9,80,64,5,0x805234)
}
function steps(x,z,w,len,n,base,dy){
 for(let i=0;i<n;i++){let y=base+dy*(i+1)/n;box(x,z+len*(i+.5)/n,w,Math.abs(len)/n+.1,y-Math.abs(dy/n),Math.abs(dy/n),trim);box(x,z+len*(i+.5)/n,w,Math.abs(len)/n,y,1,carpet)}
}
const stairFoot=456,stairRun=stairFoot-251

// Photo 28: west wall stops at the fourth riser.
const tread=stairRun/14,rise=U/14,cut=stairFoot-3*tread
// Narrow under-stair opening. Stop both wall runs at the door jambs.
wall([292,235,292,255.5],0)
wall([292,302.5,292,cut-3.5],0)
box(292,(251+cut)/2,7,cut-251,H,U-H,stone)
{

 for(let i=0;i<3;i++)box(326,stairFoot-(i+.5)*tread,76,tread,0,(i+1)*rise,carpet)
 blocks.push([288,cut,297,stairFoot-1,0,114])
}
wall([368,235,368,489],0);wall([368,549,368,560],0)
door(292,279,40,0,true,true)
blocks.push([364,251,372,351.5,U,U+74])
box(330,414,76,6,H,16,trim)
slab(660,210,940,595,G,0x9b9a95);steps(801,210,64,72,4,0,G);steps(701,210,70,178,10,0,F)
wall([660,210,660,595],G,46);
blocks.push([936,-4,944,252,-48,168],[936,305,944,595,-48,168],
 [936,252,944,305,96,168],[660,591,708,599,-48,168],[892,591,940,599,-48,168],
 [708,591,892,599,102,168])
wall([740,210,740,388],G,F-G);box(700,388,80,6,G,F-G,stone);blocks.push([660,385,740,391,G,65])
// Raised closet over the four garage steps. One solid serves as both
// the garage stair ceiling and the closet base. Keep the laundry header clear.
const closet={left:744,right:858,front:282,top:F+36}
{
 const {left:L,right:R,front:Z,top:B}=closet
 const mid=(L+R)/2,w=R-L,d=Z-210
 function garageLid(a,b,c,d){
  slab(a,b,c,d,F)
  box((a+c)/2,(b+d)/2,c-a,d-b,F-6,1,trim)
 }
 garageLid(740,Z,940,595);garageLid(660,388,740,595)
 garageLid(740,210,L,Z);garageLid(R,210,940,Z)
 box(mid,210+d/2,w,d,B-10,10,trim,true)
 // Returns close off the change of height on the sides and at the last riser.
 for(const edge of [L,R]){
  box(edge,210+d/2,6,d,F-6,B-F+6,stone,true)
  wall([edge,210,edge,Z],B,F+H-B)
 }
 box(mid,Z,w,6,F-6,B-F+6,stone,true)
 box(mid,Z+3,w,3,F,8,trim)
 box(mid,Z,w+6,10,B-4,5,wood)
 // Open face for layout review. Door style and shelf layout are unknown.
 for(const edge of [L,R])box(edge,Z,6,10,B,F+H-B,trim)
 box(mid,Z,w,10,F+H-13,13,trim)
 box(mid,210+d/2,w-6,d-4,B,1,carpet)
 box(mid,215,w-6,3,B,H+F-B,0xc0afa0)
 wall([736,210,L,210],F,42);wall([R,210,940,210],F,42)
}
box(840,210,200,6,G,-G,stone)

box(800,210,287,7,168,94,stone,true)
box(800,595,287,7,168,28,stone,true)
wall([740,210,740,388],F,65)
windowAt(940,402,64,F,true)
blocks.push([936,210,944,595,168,294])
box(936,402,3,76,266,35,stone)
box(937,402,3,76,168,11,stone)
slab(660,260,940,405,299,0xf5f2ed)
// The undersides and the headroom check share these two sections in plan
// coordinates. Both meet the 294-unit flat at a seam, with no open wedge.
const pitches=[[210,260,260,294],[405,595,294,190]]
function frogLid(b){
 for(const [a,c,lo,hi] of pitches){
  const edge=b+Math.sign(lo-hi)*7
  if(edge>=a&&edge<=c||edge<a&&a===210||edge>c&&c===595)
   return lo+(edge-a)*(hi-lo)/(c-a)
 }
 return 294
}
for(const [a,c,lo,hi] of pitches){
 const slope=Math.atan2(lo-hi,c-a),t=4
 // Shift along the local normal so that the bottom face hits both endpoints.
 const mesh=box(800,(a+c)/2+Math.sin(slope)*t/2,279,Math.hypot(c-a,hi-lo)+.4,(lo+hi)/2+(Math.cos(slope)-1)*t/2,t,0xf5f2ed)
 mesh.rotation.x=slope
 mesh.name='June29 fixed roof'
}
// Each gable is a single sheet of combed plaster. Follow the two ceiling
// pitches with one unit of overlap above the underside to close the seams.
{
 const [north,south]=pitches
 // Centre the local profile on the window, within the garage plan scale.
 // A quarter turn sends the extrusion east and the profile along the wall.
 const point=(z,h)=>new T.Vector2(402-z,h)
 const outline=[
  point(north[0],F),point(south[1],F),
  point(south[1],south[3]+1),point(south[0],south[2]+1),
  point(north[1],north[3]+1),point(north[0],north[2]+1)
 ]
 for(const x of [665.5,932.5]){
  const profile=new T.Shape(outline)
  if(x===932.5){
   // Return into the smooth side casings, sill and head, clear of the
   // opening at z 370–434 and the projecting air conditioner.
   profile.holes.push(new T.Path([
    point(366,175),point(438,175),point(438,266),point(366,266)
   ]))
  }
  const geometry=new T.ExtrudeGeometry(profile,{depth:3,bevelEnabled:false})
  const wallMesh=new T.Mesh(geometry,mats[stone])
  wallMesh.name='R36 fixed frog drywall'
  wallMesh.rotation.y=Math.PI/2
  wallMesh.position.set(x,0,402)
  scene.add(wallMesh)
 }
}

// Dining room, looking north from #38. Plan units match the original survey sketch.
const cherry=0x663b27,edgeWood=0x49291e,oak=0x875334,porcelain=0xf4f0dd,cobalt=0x264674,steel=0x999999
function disc(x,z,y,r,h,c,rz=r){
 const m=custom(new T.CylinderGeometry(r,r,h,r<3?12:32),x,z,y+h/2,c)
 m.geometry.scale(1,1,rz/r);return m
}
function rod(a,b,r,c){
 const v=new T.Vector3(...a),u=new T.Vector3(...b),mid=v.clone().lerp(u,.5)
 const m=custom(new T.CylinderGeometry(r,r,u.distanceTo(v),10),mid.x,mid.z,mid.y,c)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.sub(v).normalize());return m
}
function wire(points,r,c){
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),points.length*3,r,7,false)
 const z=points[0][2]
 g.translate(0,0,-z)
 return custom(g,0,z,0,c)
}
function orient(x,z,angle,fn){
 const start=scene.children.length;fn()
 for(const o of scene.children.slice(start)){
  o.position.applyAxisAngle(new T.Vector3(0,1,0),angle).add(new T.Vector3(x,0,z));o.rotateOnWorldAxis(new T.Vector3(0,1,0),angle)
 }
}
function diningFinish(){
 category='Dining trim'
 const paper=0xefe8d9
 for(const [x,z,w,d] of [[4,129,0.65,259],[224,79,.65,158],[224,239,.65,41],[19,259,36,.65],[209,259,38,.65]]){
  B(x,z,w,d,57,107,paper)
  for(const [y,h,t] of [[53,5,2],[57,1,3],[54,1,3],[160,3,2],[163,3,4],[166,2,7]])
   B(x,z,w<1?t*2:w,d<1?t*2:d,y,h,trim)
 }
 B(224,188,1,62,143,20,paper);B(114,259,155,1,143,20,paper)
 B(114,258,155,2,142,2,trim);B(223,188,2,62,142,2,trim)
 for(const x of [36,192])B(x,258,2,2,0,143,trim)
 for(const [x,z,w,d] of [[114,259,155,5],[224,188,5,62]])B(x,z,w,d,162,6,trim)
 for(let j=0;j<3;j++){
  const [a,b]=bay[j],[u,v]=bay[j+1]
  orient((a+u)/2,(b+v)/2,-Math.atan2(v-b,u-a),()=>{
   const len=Math.hypot(u-a,v-b)
   B(0,5,len-2,5,162,6,trim);B(0,4,len-2,3,146,16,paper)

  })
 }
}
// Kitchen and breakfast nook. Back wall is north, toward decreasing z.
const pine=0x824727,heart=0x66361e,honey=0x99552c,almond=0xeadbbd,knob=0xf9f5d7,
 nickel=0xa9adac,chrome=0xc5c6bd,jet=0x242323,kitchenPaper=0xf6f6f3,opal=0xfffbed,blueJug=0x709cbd
function kitchenShell(){
 raisedDeck()
 category='Kitchen finishes'
 // Small off-white repeat above the baseboards. Keep the old wall behind the paper.
 const paper=(x,z,w,d,y=8,h=160)=>B(x,z,w,d,y,h,kitchenPaper)
 for(const [a,b] of [[232,304],[382,485],[599,656]])paper((a+b)/2,4,b-a,.65)
 for(const [a,b] of [[304,382],[485,599]])paper((a+b)/2,4,b-a,.65,142,26)
 paper(232,80,.65,155);paper(232,188,.65,62,144,24);paper(232,225,.65,13)
 paper(656,67,.65,128);paper(656,170,.65,78,144,24);paper(656,219,.65,23)
 paper(389,231,198,.65);paper(630,231,52,.65);paper(546,231,115,.65,144,24);paper(260,231,60,.65,144,24)
 // Boxed-in ducts in #43 and #44. The south run continues over the family doorway.
 category='Wallpapered duct soffits'
 for(const [x,z,w,d] of [[355.5,18,249,30],[246,94.5,30,123],[473.5,216,367,32]]){
  B(x,z,w,d,150,18,kitchenPaper)
  B(x,z,w,d,149.35,.65,trim)
 }
 category='Kitchen finishes'
 for(const x of [305,381])B(x,4,6,11,68,76,trim)
 for(const y of [68,104,141])B(343,4,76,9,y,3,trim)
 B(343,4,71,1,70,71,0xc4d4d2);B(343,8,85,17,67,3,honey)
 {
  category='R36 fixed kitchen'
  // Photo 63. Pierced crest with a pair of notches and a waved lower edge.
  const edge=new T.Shape()
  edge.moveTo(-44,0);edge.lineTo(-44,-8)
  edge.bezierCurveTo(-29,-8,-28,-5,-23,-7)
  edge.lineTo(-21.8,-8.6);edge.lineTo(-20.5,-7.3)
  edge.bezierCurveTo(-15,-3,-14,-12,-8,-8.5)
  edge.lineTo(-7,-7.8);edge.lineTo(-5.8,-9.5);edge.lineTo(-4.6,-8.1)
  edge.quadraticCurveTo(-2,-9.6,-.8,-9)
  edge.bezierCurveTo(-3,-5.7,3,-5.7,.8,-9)
  edge.quadraticCurveTo(2,-9.6,4.6,-8.1)
  edge.lineTo(5.8,-9.5);edge.lineTo(7,-7.8);edge.lineTo(8,-8.5)
  edge.bezierCurveTo(14,-12,15,-3,20.5,-7.3)
  edge.lineTo(21.8,-8.6);edge.lineTo(23,-7)
  edge.bezierCurveTo(28,-5,29,-8,44,-8)
  edge.lineTo(44,0);edge.closePath()
  const g=new T.ExtrudeGeometry(edge,{depth:1.91,bevelThickness:.19,bevelSize:.16,curveSegments:8,bevelSegments:2})
  const uv=g.attributes.uv,p=g.attributes.position
  for(let i=0;i<uv.count;i++)uv.setXY(i,(p.getY(i)+66)/80,(p.getX(i)+44)/88)
  g.setIndex(Array.from({length:p.count},(_,i)=>i))
  custom(g,343,26.88,149.4,0x36b301)
  category='Kitchen finishes'
 }

 for(const x of [487,597])B(x,4,6,11,0,144,trim)
 B(542,4,115,11,140,5,trim);B(542,4,111,11,0,1,brass)
 // In #75 the lock is at the west edge. Both sets of blinds are pulled up.
 for(const x of [568,516]){
  category=x===516?'West deck door':'Fixed deck panel'
  for(const s of [-1,1])B(x+s*23,4,6,5,1,138,trim)
  for(const [y,h] of [[1,13],[132,7]])B(x,4,41,5,y,h,trim)
  B(x,4,41,1,14,118,0xc4d4d2)
  for(let i=0;i<10;i++)B(x,8,40,3.4,124+i*.58,.39,0xeeeada)
  for(const a of [-14,14])B(x+a,9,.42,.45,124,7,trim)
  B(x,8,42,5,130,4,trim)
  if(x===516){
   for(const y of [63,73]){B(493,7,4,2,y-2,4,brass);bead(493,9,y,y===63?4.7:3.2,brass)}
   for(const y of [13,66,122])B(541,7,2,2,y,6,brass)
  }
 }
 category='Fluorescent fixture'
 B(356,114,111,37,164,4,trim)
 for(const z of [102,110,118,126]){
  rod([306,161,z],[406,161,z],1.55,opal)
  for(const x of [305,407])B(x,z,3,4,159,6,chrome)
 }
 for(const z of [96,132])B(356,z,111,1.6,158,7,trim)
 for(const x of [301,411])B(x,114,2,36,158,7,trim)
 B(356,114,108,35,157.8,.6,0xf2f6fc)
 B(534,39,28,19,167,1,trim)
 for(let j=0;j<9;j++)B(534,32+j*1.7,23,.6,166.8,.25,0x948878)
}
 function pineFront(x,z,w,y,h,sign,kind='base'){
  const drawer=kind==='drawer'
  B(x,z,w,2,y,h,pine)
  B(x,z+1,w-4,.7,y+2,h-4,heart)
  B(x,z+1.4,w-6,.8,y+3,h-6,honey)
  if(h>18)B(x,z+2,w-9,.9,y+4.5,h-9,pine)
  if(!drawer&&w>19&&sign===1)soft(x-2,z+2.5,y+h*.53,2.6,.5,4.4,heart,.95)
  const k=drawer?x:x+sign*(w/2-4),v=drawer?y+h/2:y+(kind==='upper'?6:h-6)
  bead(k,z+3.5,v,3.2,knob)
  if(!drawer)for(const a of [y+7,y+h-7])B(x-sign*(w/2-.5),z+1.4,1.1,1,a,4,heart)
 }
function shell36(x,z,w,d,y,h,r,c){
   const g=new T.BoxGeometry(1,1,1,5,5,5)
   const {position:p,normal:n,uv}=g.attributes
   const half=new T.Vector3(w/2-r,h/2-r,d/2-r)
   function edge(q,m){return Math.sign(q)*(m+r*(Math.abs(q)-.1)*2.5)}
   const point=new T.Vector3(),offset=new T.Vector3(),normal=new T.Vector3()
   for(let i=0;i<p.count;i++){
    point.set(edge(p.getX(i),half.x),edge(p.getY(i),half.y),edge(p.getZ(i),half.z))
    offset.copy(point).clamp(half.clone().negate(),half)
    normal.copy(point).sub(offset).normalize()
    point.copy(offset).addScaledVector(normal,r)
    const a=n.getX(i)?point.z*.8:point.x*.891,b=n.getY(i)?point.z*.8:point.y
    uv.setXY(i,a/18+.5,b/18+.5)
    p.setXYZ(i,point.x/w,point.y/h,point.z/d)
    n.setXYZ(i,normal.x*w,normal.y*h,normal.z*d)
   }
   const o=custom(g,x,z,y+h/2,c)
   o.scale.set(w,h,d)
   return o
  }
// All new fronts face +z before orient(). Work in the original plan units.
function legend36(tile,x,z,y,w,h,circle=false){
 const g=circle?new T.CircleGeometry(w/2,40):new T.PlaneGeometry(w,h)
 const uv=g.attributes.uv
 for(let i=0;i<uv.count;i++){
  uv.setXY(i,(tile%4+.008+.984*uv.getX(i))/4,(3-Math.floor(tile/4)+.008+.984*uv.getY(i))/4)
 }
 return custom(g,x,z,y,0x36b306)
}
function dial36(x,z,y,r,tile){
 const dark=0x111114
 rod([x,y,z-.21],[x,y,z+.12],r*1.04,0x36b303)
 legend36(tile,x,z+.15,y,r*2,r*2,true)
 rod([x,y,z+.12],[x,y,z+.42],r*.56,0x36b303)
 rod([x,y,z+.39],[x,y,z+.81],r*.47,dark)
 shell36(x,z+1,r*.39,.82,y-r*.54,r*1.08,.18,dark)
 B(x,z+1.44,.21,.1,y+r*.24,r*.26,knob)
}

function range36(){
 const steel=0x36b303,enamel=0x36b304,black=0x161617
 // Folded metal canopy. The switches and timer stand proud of the same plane.
 B(0,13,63,25,111,10,enamel)
 B(0,29,63,10,111,3.14,enamel)
 B(0,32,63,11,117.2,3.8,enamel)
 B(0,35.34,62.9,11.25,114.84,3.21,enamel).rotation.x=-.48
 shell36(0,39.8,63,3.3,117.3,3.7,.26,enamel)
 B(0,23,32,10,110,1,opal)
 B(13,41.46,14.9,.22,117.57,3.12,steel)
 legend36(10,13,41.6,119.13,14.65,2.96)
 for(let i=0;i<3;i++)B(7.43+i*2.43,41.9,1.62,.73,118.92,1.27,jet).rotation.x=.17
 shell36(-13,42.01,7.14,1.84,115.92,5.95,.27,ivory)
 legend36(6,-13,42.96,118.92,6.93,5.64)
 for(const x of [-15,-13,-11])rod([x,116.94,42.91],[x,116.94,43.31],.43,0x9a382c)
 rod([0,91,0],[0,91,5.09],7.51,brass)
 disc(0,5,91,6,1,0x733528).rotation.x=Math.PI/2

 B(0,24,62,46,1,60,enamel)
 shell36(0,27,63,49,60,3,.51,enamel)
 shell36(0,4.7,62,7.8,62,13,.8,enamel)
 // Left oven thermostat and four surface selectors. Fluted metal behind
 // them and a separate analog timer, as seen from opposite sides of the aisle.
 const start=scene.children.length
 B(0,8.68,61,.92,64.65,9.22,black)
 for(let i=0;i<20;i++)B(-6,9.17,48,.12,65.35+.411*i,.084,0x696560)
 for(const s of [-1,1])shell36(s*30.55,8.5,1.01,2.51,63.59,11,.25,steel)
 for(const x of [-25,-16,-7,2,11])dial36(x,9.36,69.34,3.61,x===-25?13:3)
 rod([22,69.34,9.1],[22,69.34,9.45],3.86,steel)
 legend36(2,22,9.49,69.34,7.35,7.35,true)
 rod([22,69.34,9.58],[22,70.61,9.58],.14,jet)
 rod([22,69.34,9.66],[24.1,71.9,9.66],.11,0xbf3c2e)
 rod([22,69.34,9.48],[22,69.34,9.86],.5,steel)
 const axis=new T.Vector3(1,0,0),pivot=new T.Vector3(0,69,9)
 for(const o of scene.children.slice(start)){
  o.position.sub(pivot).applyAxisAngle(axis,-.146).add(pivot)
  o.rotateOnWorldAxis(axis,-.146)
 }
 shell36(0,9,61,3.12,62.9,2.15,.86,enamel)
 for(const x of [-15,15])for(const z of [20.65,40]){
  const r=(x>0)===(z>30)?8.77:7.02
  disc(x,z,62.93,r+.77,.54,0x151312)
  custom(new T.TorusGeometry(r+.59,.26,7,44),x,z,63.34,0x413c39).rotation.x=Math.PI/2
  const points=[]
  for(let i=0;i<=106;i++){
   const a=23*i/106,b=1.53+(r-1.53)*i/106
   points.push(new T.Vector3(x+b*Math.cos(a),63.94,z+b*Math.sin(a)))
  }
  rod([x,63.89,z],[x+1.86,63.89,z],.48,jet)
  custom(new T.TubeGeometry(new T.CatmullRomCurve3(points),123,.55,7,false),0,0,0,0x2a2827)
 }
 // Shadow gaps at the drawer and hinge. Smoked glass on the printed rack view.
 B(0,48,60.6,2,10.2,49.6,black)
 shell36(0,49.1,58.1,1.14,13.32,43.49,.4,0x111111)
 B(0,49.65,42.25,.32,20.51,26.23,0x322e29)
 legend36(12,0,49.84,33.63,41.68,25.71)
 shell36(0,48,61,3,2,9.41,.42,enamel)
 B(0,49.48,54,.62,8.57,1.39,0x372b22)
 shell36(0,49.88,54.6,1.65,9.27,1.12,.36,steel)
 for(const s of [-1,1]){
  shell36(29.68*s,49.33,1.08,1.1,13.02,44.1,.29,steel)
  shell36(24*s,51.05,3.91,3.7,52.37,3.21,.52,steel)
  rod([s*31,63,9],[s*31,63,51.35],.41,enamel)
 }
 for(const y of [57.5,11.88])B(0,48.03,60,3.19,y,.57,steel)
 shell36(0,53.58,57,2.17,53.07,2.51,.85,steel)
 rod([-30.7,62.92,51.3],[30.7,62.92,51.3],.41,enamel)
}

function kitchenCasework(){
 category='R36 loose kitchen'
 {
  const stain=0x36b301,lam=0x36b302,inox=0x36b303,shade=0x482811
  let cutNo=0
  function board(x,z,w,d,y,h,c=stain){
   const g=new T.BoxGeometry(w,h,d),p=g.attributes.position,uv=g.attributes.uv
   const n=g.attributes.normal
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),t=p.getZ(i)
    const u=n.getX(i)?t:a,v=n.getY(i)?t:b
    const horiz=!n.getX(i)&&h<w
    uv.setXY(i,(horiz?v:u)/80+.5,(horiz?u:v)/80+.5)
   }
   // The phone counter crosses the plan scale break at z=210. Supply
   // its full depth to scaleAt so the corners retain the measured aisle.
   g.scale(1/w,1/h,1/d)
   const o=custom(g,x,z,y+h/2,c);o.scale.set(w,h,d);return o
  }
  function door(x,z,w,y,h,s,upper,drawer=false){
   const seed=++cutNo,verts=[],idx=[],uv=[]
   const corners=i=>[[-w/2+i,-h/2+i],[w/2-i,-h/2+i],[w/2-i,h/2-i],[-w/2+i,h/2-i]]
   const profile=drawer?[[0,-.16],[0,.73],[.29,1.02],[1.95,2.24],[2.12,2.31]]:
    [[0,-.22],[0,1.41],[.15,1.65],[.41,1.78],[3.03,1.78],[3.23,1.64],[3.33,1.24],[3.48,.92],[3.66,.92],[3.86,1.03],[5.5,2.1],[5.69,2.14]]
   // Individual stiles and rails meet at hard mitres. Use a continuous cut
   // for the bevel and field. Cut 19 is the knotted board next to the stove.
   function point(a,z,k){
    const horizontal=drawer||k===0||k===2
    const u=horizontal?a[1]:a[0],v=horizontal?a[0]:a[1]
    const offset=seed===19&&k===4?11:21+((seed*17+k*13)%36)
    verts.push(...a,z);uv.push((u+offset)/80,(v+39+seed%8)/80)
   }
   for(let j=1;j<profile.length;j++){
    const [a,d]=profile[j-1],[b,e]=profile[j],p=corners(a),q=corners(b)
    for(let k=0;k<4;k++){
     const l=(k+1)%4,i=verts.length/3,r=j>=8?4:k
     point(p[k],d,r);point(p[l],d,r);point(q[l],e,r);point(q[k],e,r)
     idx.push(i,i+1,i+2,i,i+2,i+3)
    }
   }
   const [end,depth]=profile[profile.length-1],i=verts.length/3
   for(const p of corners(end))point(p,depth,4)
   idx.push(i,i+1,i+2,i,i+2,i+3)
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   g.setIndex(idx);g.computeVertexNormals();custom(g,x,z,y+h/2,stain)
   const k=x+(drawer?0:s*(w/2-1.82)),v=y+(drawer?h/2:upper?6.5:h-5)
   rod([k,v,z+1.65],[k,v,z+3.17],.85,0x79532b)
   turnedLeg(k,z+2.61,v,[[0,0],[.92,0],[1.55,.58],[1.65,1.28],[1.43,1.67],[.91,1.88],[0,1.97]],0xf6f0da).rotation.x=Math.PI/2
   if(!drawer)for(const b of [y+5,y+h-5]){
    const u=x-s*(w/2+.42)
    B(u,z+.61,1.13,1.4,b-2.39,4.78,shade)
    rod([u,b-2.2,z+1.43],[u,b+2.2,z+1.43],.46,0x625338)
    for(const sign of [-1,1])rod([u,b+sign*1.6,z+1.43],[u,b+sign*1.86,z+1.43],.52,0xb38a53)
   }
  }
  function crown(w,z){
   for(const [dx,dep,h,t] of [[.2,1,146.8,.49],[.6,1.6,147.29,.65],[1,2,147.94,.69],[1.8,2.5,148.63,.93]])
    board(0,z+dep/2,w+dx,dep,h,t)
  }
  for(const [x,z,w,n,a,base,top,cut] of [
   [266.5,4,69,2,0,true,true,0],[343,4,84,2,0,true,false,0],
   [409,4,48,2,0,false,true,0],[456,4,46,2,0,true,true,0],
   [232,72,38,2,Math.PI/2,true,false,0],[232,59,62,2,Math.PI/2,false,true,0],
   [348,231,76,3,Math.PI,true,true,14]]){
   orient(x,z,a,()=>{
    if(base){
     B(0,22-cut/2,w,39-cut,.4,8,shade)
     board(0,24-cut/2,w,43-cut,8,x===343?40:52)
     if(x===343)board(0,44,w,3,48,12)
     if(x!==343)board(0,25-cut/2,w,49-cut,60,3,lam)
     board(0,2,w,3,63,6,lam)
    }
    if(top){board(0,12,w,24,96,53);crown(w,24)}
    for(let i=0;i<n;i++){
     const u=w*((i+.5)/n-.5),s=i%2?-1:1,r=w/n-2.82
     if(base&&!(x===266.5&&!i)){
      door(u,45.6-cut,r,9.6,34.1,s,false)
      if(x!==232)door(u,45.6-cut,r,46.4,11.9,s,false,true)
     }
     if(top&&!(x===266.5&&!i))door(u,24,r,98.6,47.24,s,true)
    }
    if(x===232&&base)door(0,45.6,34.1,46.4,11.9,1,false,true)
   })
  }
  board(422,218,68,25,123,27)
  orient(422,206,Math.PI,()=>{for(const s of [-1,1])door(16*s,-.5,29.2,124,22,-s,true);crown(68,0)})
  board(409,29,48,49,63,.026,lam)
  for(const [x,z,w,d] of [[343,12,84,16],[343,50.5,84,6],[305,33.75,8,27.5],[381,33.75,8,27.5]])board(x,z,w,d,60,3,lam)
  for(const [x,z,w,a] of [[380,53.5,198,0],[281.5,72,38,Math.PI/2],[348,195.5,76,Math.PI]]){
   orient(x,z,a,()=>{
    B(0,.061,w,.16,62.73,.125,0x7f664c)
    B(0,.04,w,.17,59.87,.145,0x64422b)
   })
  }
  orient(232,124,Math.PI/2,()=>{
   board(0,14,63,26,121,28)
   for(const s of [-1,1])door(15.5*s,27,28,123.89,22,-s,true)
   crown(63,27)
   // Sloped canopy and range faces in 31 and 42.
   range36()
  })
 }

 {
  const steelSink=0x36b303
  // Continuous pressed radius from rim into the drain. Corners taper toward
  // the floor of each bowl and the rack rests inside the eastern one.
  for(const cx of [326,360]){
   const g=new T.BufferGeometry(),v=[],uv=[],ix=[],n=24
   const profile=[[17,15,3.2,63.07],[16.74,14.8,3,63.47],[14.8,12,3,63.49],[14.3,11.6,3,63.33],[14,11.31,3,62.88],[13,10.45,3.6,52.47],[12.61,10.16,3.86,51.42],[11.83,9.27,4.23,50.82],[10.92,8.45,4.25,50.56],[3.1,3.1,3.01,50.19]]
   for(const [w,d,r,y] of profile){
    for(let i=0;i<=n;i++){
     const a=Math.floor(i%24/6)*Math.PI/2,b=a+i%6*Math.PI/10
     const x=(w-r)*Math.sign(Math.cos(a+.7))+r*Math.cos(b),z=(d-r)*Math.sign(Math.sin(a+.7))+r*Math.sin(b)
     const k=v.length/3
     v.push(x,y,z);uv.push(i/24+.05*z+.02*y,.08*y)
     if(k>=n+1&&i)ix.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
    }
   }
   g.setAttribute('position',new T.Float32BufferAttribute(v,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
   custom(g,cx,34,0,steelSink)
   disc(cx,34,49.67,3.42,.58,jet);disc(cx,34,50.25,2.9,.28,steelSink)
   for(let i=0;i<9;i++){
    const a=i*Math.PI*2/9
    rod([cx+.8*Math.cos(a),50.55,34+.8*Math.sin(a)],[cx+2.36*Math.cos(a),50.55,34+2.36*Math.sin(a)],.21,jet)
   }
  }
  B(343,18.35,69,3.74,62.98,.38,steelSink)
  for(const x of [337,349,369])disc(x,19.5,63.26,2.16,1.13,steelSink)
  B(343,19.5,17,4,63.44,1.18,steelSink)
  turnedLeg(343,19.5,64.39,[[2.6,0],[2.58,1.6],[2,3.4],[2,7],[1.33,8],[0,8]],steelSink)
  wire([[343,68,19.5],[342,70,23],[336,73.3,28],[331,74,31],[330,73.64,32]],.94,steelSink)
  disc(330,32,72.39,1,1.61,steelSink);disc(330,32,72.27,.91,.17,jet)
  // Aerator collar, outlet and the low single mixer lever.
  disc(330,32,72.58,1.18,.27,steelSink)
  turnedLeg(343,19.5,71.42,[[0,0],[2.23,0],[2.21,.66],[1.61,1.14],[0,1.14]],steelSink)
  rod([343,71.95,19.5],[349.72,73.41,19.5],.72,steelSink)
  shell36(348.2,19.5,5.34,1.72,72.38,1.14,.49,steelSink).rotation.z=.19
  for(const x of [337,349,369]){
   custom(new T.TorusGeometry(1.93,.21,6,28),x,19.5,64.32,steelSink).rotation.x=Math.PI/2
  }
  disc(369,19,63.67,1.18,6.28,jet)
  for(let i=0;i<8;i++){
   const z=25+i*2.6
   wire([[349,65,z],[349.66,54,z],[350.75,52.59,z],[369.25,52.59,z],[370.34,54,z],[371,65,z]],.158,knob)
  }
  for(const x of [349,371])rod([x,65,25],[x,65,43.2],.18,knob)
  // Rubber feet carry the raised lattice above the pressed bowl floor.
  for(const x of [352,367.9])for(const z of [27.6,40.6])
   turnedLeg(x,z,50.29,[[0,0],[.61,0],[.65,.37],[.39,1.13],[.38,2.31],[0,2.31]],knob)
  for(const [x,z,col] of [[354,38,0x418681],[354,29,0xe1b340],[367,31,0xb44236]])
   turnedLeg(x,z,52.71,[[0,0],[2.28,0],[3,5.84],[3,6.28],[2.76,6.28],[2.53,.42],[0,.42]],col)
  rod([358,63.58,48.2],[369,63.29,50.3],.37,steelSink)
  const spoon=new T.SphereGeometry(1,16,10);spoon.scale(2.65,.61,1.42)
  custom(spoon,357,48,64.03,steelSink).rotation.y=-.18
 }

 const southCut=14
 for(const [x,z,w,d] of [[355,29,246,50],[257,103,50,105],[348,231-(49.5-southCut)/2,76,49.5-southCut],[421,201,67,61],[473,216,26,31]])fence(x,z,w,d)
 {
  const steel=0x36b303,dark=0x151517
  B(409,29,48,49,60,3,0x36b302)
  B(409,27.4,47,45,.55,59.45,dark)
  // Return the lower kick behind the enamel door and recess the latch under
  // the control strip. Separate pushbuttons and rotary timer in photo 43.
  B(409,50.8,46.87,2.51,7,41.3,steel)
  shell36(409,51.74,45.46,1.67,7.68,39.93,.32,0x36b304)
  shell36(409,51.76,47,3.99,48,11.6,.44,dark)
  for(const y of [7.08,47.75,58.99])B(409,52.71,46.49,2.41,y,.49,steel)
  for(const x of [385.97,432.03])B(x,52.14,.61,1.22,7.31,40.49,steel)
  legend36(5,397,53.82,53.27,18.98,6.6)
  for(const [i,x] of [389.79,392.63,395.43,401.12,403.95].entries()){
   shell36(x,i===1?54.04:54.36,2.12,i===1?.97:1.81,52.04,1.89,.23,steel)
  }
  dial36(424,53.97,53.44,4.47,4)
  B(409,52.87,12.62,1.33,46.11,1.71,dark)
  rod([408,46.77,53.33],[414,47.01,54.24],.48,steel)
  shell36(414,54.27,2.2,1.42,46.24,1.46,.37,jet)
 }

}
function kitchenObjects(){
 // Photo 43 looks along the west (phone) side. The east panel in 44
 // reflects the water jug. The two front handles and decor are estimates.
 category='R36 loose kitchen'
 {
  const enamel=0x36b304,prints=0x36b305,steelTrim=0x36b303,woodPull=0x36b301
  const aged=0xd0bf9f,dark=0x433931,paper=0xf5edda,liner=0xab9980
  // Roll each edge into the broad, flat door face. Supply the dimensions to
  // scaleAt as the case straddles the break in the floor plan at z=210.
  function rolled(x,z,w,d,y,h,r,c){
   const g=new T.BoxGeometry(1,1,1,5,5,5)
   const {position:p,normal:n,uv}=g.attributes
   const half=new T.Vector3(w/2-r,h/2-r,d/2-r)
   function edge(q,m){return Math.sign(q)*(m+r*(Math.abs(q)-.1)*2.5)}
   const point=new T.Vector3(),offset=new T.Vector3(),normal=new T.Vector3()
   for(let i=0;i<p.count;i++){
    point.set(edge(p.getX(i),half.x),edge(p.getY(i),half.y),edge(p.getZ(i),half.z))
    offset.copy(point).clamp(half.clone().negate(),half)
    normal.copy(point).sub(offset).normalize()
    point.copy(offset).addScaledVector(normal,r)
    const a=n.getX(i)?point.z*.8:point.x*.891,b=n.getY(i)?point.z*.8:point.y
    uv.setXY(i,a/18+.5,b/18+.5)
    p.setXYZ(i,point.x/w,point.y/h,point.z/d)
    n.setXYZ(i,normal.x*w,normal.y*h,normal.z*d)
   }
   const o=custom(g,x,z,y+h/2,c)
   o.scale.set(w,h,d)
   return o
  }
  rolled(421,203,65,54,6.9,113.1,.88,enamel)
  // The dark plinth sits behind an inset removable louvered grille.
  B(421,203,62,48,1.98,4.98,dark)
  for(const x of [393,449])for(const z of [180,223]){
   disc(x,z,.55,2.28,.72,jet)
   disc(x,z,1.24,1.65,1.02,steelTrim)
  }
  B(421,176.47,62.6,5.3,1.51,5.52,0x282219)
  for(let i=0;i<6;i++)B(421,173.32,60.7,1.69,1.74+i*.88,.32,aged).rotation.x=.22
  for(const x of [397,412,430,445])B(x,173.56,.57,.83,1.6,5.34,liner)
  for(const x of [389.86,452.14])B(x,173.79,1.9,3.5,1.43,5.49,aged)
  // Compressible seals, narrow rolled edge returns and independent doors.
  B(421,175.62,63.54,.97,7,112.08,dark)
  for(const [y,h] of [[7.31,72.82],[81.36,38.33]]){
   B(421,174.96,63.67,1.78,y+.16,h-.32,liner)
   B(421,175.45,64.21,.45,y+.1,h-.2,aged)
   B(421,174.25,64.37,.48,y+.06,h-.12,aged)
   rolled(421,171.86,64.7,4.72,y,h,.67,enamel)
   for(const side of [-1,1]){
    const x=421+side*32.21
    B(x,173.92,.37,.29,y+.49,h-.98,aged)
   }
  }
  // The center pin can be seen between the doors in photo 43.
  for(const y of [6.92,80.74]){
   B(391.1,174.04,5.11,5.52,y-.24,.48,steelTrim)
   disc(391,172.69,y-.65,.83,1.39,dark)
   B(390.8,175.23,4.7,1.77,y-.67,1.34,dark)
  }
  B(396,177.46,12.82,8.6,120,.43,steelTrim)
  rolled(394.11,176.1,9.94,10.6,119.85,1.29,.54,aged)
  for(const x of [397.58,400.84])disc(x,179.62,120.43,.51,.16,steelTrim)
  // Bowed grips with a finger gap, flared attachment pads, a woodgrain
  // strip and narrow chrome rails. All strips follow the same curve.
  function grip(base,height){
   const x=447.3
   for(const y of [base+1.88,base+height-1.88]){
    rolled(x,168.65,4.41,1.92,y-2.01,4.02,.55,aged)
    rolled(x,166.88,3.98,3.32,y-1.78,3.56,.55,steelTrim)
   }
   function strip(dx,width,dz,depth,c){
    const g=new T.BoxGeometry(width,height,depth,1,22,1),{position:p,uv}=g.attributes
    for(let i=0;i<p.count;i++){
     const t=p.getY(i)/height+.5
     const end=Math.max(0,1-Math.min(t,1-t)*height/8)
     p.setZ(i,p.getZ(i)+2.15*end*end-.42*Math.sin(t*Math.PI))
     uv.setXY(i,uv.getX(i)*width/33+.24,t*height/72)
    }
    g.computeVertexNormals()
    custom(g,x+dx,164.95+dz,base+height/2,c)
   }
   strip(0,3.01,.22,2.44,0x63452d)
   strip(0,2.44,-1.04,.22,woodPull)
   for(const s of [-1,1])strip(s*1.47,.41,-.27,1.88,steelTrim)
   for(const y of [base,base+height-1.55]){
    rolled(x,166.92,3.91,4.41,y,1.55,.46,steelTrim)
    B(x,164.68,2.69,.17,y+.58,.32,dark)
   }
  }
  grip(30,48)
  grip(83.62,30.55)

  // Print the artwork right-side up on the outward surface of each paper.
  function printFace(index,x,z,y,w,h,circle=false){
   const g=circle?new T.CircleGeometry(w*.5,36):new T.PlaneGeometry(w,h)
   const uv=g.attributes.uv
   for(let i=0;i<uv.count;i++){
    uv.setXY(i,(index%3+.013+uv.getX(i)*.974)/3,
       (2-Math.floor(index/3)+.013+uv.getY(i)*.974)/3)
   }
   return custom(g,x,z,y,prints)
  }
  function card(index,x,y,w,h,angle,button,depth=.17){
   const start=scene.children.length
   B(0,depth/2,w,depth,-h/2,h,index===2?0xe9d798:paper)
   printFace(index,0,depth+.024,0,w-.41,h-.41)
   if(button){
    const u=-w*.22,v=h*.5-.27
    rod([u,v,depth],[u,v,depth+.28],1.35,dark)
    const ring=turnedLeg(u,depth+.24,v,[[0,0],[1.43,0],[1.46,.4],[1.36,.65],[1.12,.78],[.73,.86],[0,.9]],button)
    ring.rotation.x=Math.PI/2
   }
   for(const o of scene.children.slice(start)){
    o.position.applyAxisAngle(new T.Vector3(0,0,1),angle).add(new T.Vector3(x,y,0))
    o.rotateOnWorldAxis(new T.Vector3(0,0,1),angle)
   }
  }
  orient(421,169.5,Math.PI,()=>{
   B(23.85,.16,10.31,.37,114.81,2.59,steelTrim)
   printFace(8,23.85,.38,116.1,9.89,2.25)
   card(1,11.83,95.05,16.89,16.64,-.031,null,.46)
   card(2,-10.08,62.49,10.53,17.96,-.084,0x2c6768,.63)
   card(4,18.18,50.07,8.86,10.48,-.115,null,.5)
   // A second sheet and binding at the top edge of the calendar.
   B(12.07,.59,16.94,.54,103.13,.68,0x732f33).rotation.z=-.031
   for(let i=-4;i<=4;i++)rod([12+i*1.75,103.31-i*.053,.28],[12+i*1.75,103.31-i*.053,.94],.145,steelTrim)
  })
  orient(388.5,192,-Math.PI/2,()=>{
   card(4,9.19,101.33,8.82,10.04,.105,0x973936)
   card(6,-12.42,105.16,4.75,4.29,-.09,null,.48)
   card(5,9.38,70.15,11.26,6.68,.23,0xf3efe4)
   // Rounded timer on the side with its printed dial and turn key.
   const x=-8.1,y=95.34
   turnedLeg(x,0,y,[[0,0],[2.57,0],[3.17,.48],[3.21,1.48],[3,2.12],[2.7,2.33],[0,2.33]],aged).rotation.x=Math.PI/2
   printFace(7,x,2.36,y,5.49,5.49,true)
   rod([x,y,2.36],[x,y,2.75],1.34,ivory)
   B(x,3.04,3.6,.93,y-.36,.72,porcelain).rotation.z=-.112
  })
  {
   const cells=[[0.013346354166666666, 0.7340494791666667, 0.306640625, 0.20052083333333334], [0.3466796875, 0.7281901041666667, 0.306640625, 0.21158854166666666], [0.6865234375, 0.7164713541666667, 0.29296875, 0.23502604166666666], [0.013346354166666666, 0.39876302083333337, 0.306640625, 0.20638020833333334], [0.3466796875, 0.39615885416666663, 0.306640625, 0.21158854166666666], [0.6826171875, 0.38444010416666663, 0.3014322916666667, 0.23502604166666666], [0.11555989583333333, 0.01334635416666663, 0.1015625, 0.3131510416666667]], saved=category, stock=.048
   category='R36 loose magnets'
   // The local +Z axis points out of each face. Model the paper and the
   // turned buttons in physical units, undoing the later plan stretch.
   function snapshot(id,x,y,w,angle,offset,color,r,west=false){
    const [u,v,du,dv]=cells[id],h=w*dv/du
    const sx=west ? .8 : 588/660, sz=west ? 588/660 : .8
    function add(g,finish){
     g.rotateZ(angle).scale(1/sx,1,1/sz)
     custom(g,x,0,y,finish)
    }
    const print=new T.BoxGeometry(w,h,stock)
    const {uv,normal}=print.attributes
    for(let i=0;i<uv.count;i++){
     if(normal.getZ(i)>.99)uv.setXY(i,u+du*uv.getX(i),v+dv*uv.getY(i))
     else uv.setXY(i,u,v)
    }
    add(print.translate(0,0,stock/2),0x36ce02)
    // Small ferrite disk against the paper and a low rounded plastic cap.
    const mx=offset*w,my=h/2-.28
    const disk=new T.CylinderGeometry(.84*r,.84*r,.15,20)
    add(disk.rotateX(Math.PI/2).translate(mx,my,stock+.075),0x383330)
    const rim=[[0,0],[.89,0],[.97,.028],[1,.09],[1,.23],[.95,.32],[.81,.38],[.5,.414],[0,.43]]
    const cap=new T.LatheGeometry(rim.map(([a,b])=>new T.Vector2(a*r,b*r)),24)
    add(cap.rotateX(Math.PI/2).translate(mx,my,stock+.15),color)
   }
   orient(421,169.5,Math.PI,()=>{
    snapshot(0,-10.67,106.32,11.33,.069,-.29,0xd1a03b,.79)
    snapshot(1,-7.29,91.14,10.57,-.109,.27,0x326f70,.68)
    snapshot(2,10.44,67.90,10.13,.048,-.17,0x913b32,.74)
   })
   // Photo 43. A wide print at the top of the phone side and a smaller
   // snapshot below the timer. The cooler side in 44 remains clear.
   orient(388.5,192,-Math.PI/2,()=>{
    snapshot(3,-3.79,113.17,11.50,.019,.24,0x953f33,.67,true)
    snapshot(4,-8.65,83.43,9.26,-.057,.26,0xd2a13d,.71,true)
   })
   // The long clipping fits between the list and the formal portrait.
   orient(421,169.5,Math.PI,()=>{
    snapshot(5,-8.32,45.43,10.78,-.064,-.28,0x913b32,.71)
    snapshot(6,.57,61.28,4.86,-.029,.29,0x326f70,.55)
   })
   category=saved
  }

  // Pull the lidded ceramic crock clear of the overhead cabinet doors.
  const cx=423,cz=187
  turnedLeg(cx,cz,120,[[0,0],[7.4,0],[7.5,.52],[7.18,1.17],[8.7,3.51],[10.33,7.81],
    [10.59,10.78],[10.27,13.45],[9.33,15.74],[8.69,16.75],[8.98,17.57],[9.37,18.08],[9.31,18.74],[0,18.74]],0xedd5a6)
  turnedLeg(cx,cz,138.67,[[0,0],[9.49,0],[9.82,.7],[9.72,1.23],[8.75,1.71],[6.36,2.19],[3.17,2.48],[0,2.55]],0x974837)
  turnedLeg(cx,cz,141.14,[[0,0],[1.65,0],[1.37,.8],[1.99,1.55],[1.82,2.37],[1.1,2.82],[0,2.92]],0x6f3221)
  for(const [a,b,c] of [[128,10.36,0x636633],[136.08,9.2,0x7a482e],[138.43,9.38,0xb6782d]]){
   custom(new T.TorusGeometry(b,.22,6,36),cx,cz,a,c).rotation.x=Math.PI/2
  }
  for(let i=0;i<7;i++){
   orient(cx,cz,i*Math.PI*2/7,()=>{
    const fruit=new T.SphereGeometry(1,12,8)
    fruit.scale(2.33,2.62,.68)
    custom(fruit,0,10.31,131.63,i%2?0xae4129:0xd58d39)
    rod([0,133.07,10.43],[.51,135.14,9.82],.19,heart)
    for(const s of [-1,1]){
     const leaf=new T.SphereGeometry(1,12,6)
     leaf.scale(1.6,.68,.39)
     custom(leaf,1.49*s,9.68,134.55,0x56693a).rotation.z=s*.48
    }
   })
  }
 }

 {
  const white=0xf3efe4,edge=0xd9d4c6,red=0xb42b23
  // The taps sit within a real recess. Keep the front edge outside the
  // z=210 scale break and give the deep panels their full size for scaling.
  shell36(473,218,26,22,.55,63.45,.57,white)
  shell36(473,204,26,7,.56,24.83,.54,white)
  shell36(473,204,26,7,51.14,12.84,.54,white)
  for(const x of [461.16,484.84])shell36(x,204,2.32,7,24.47,27.43,.48,white)
  B(473,206.94,21.67,.56,25.21,26.16,edge)
  shell36(473,202.12,21.76,9.46,24.83,3.61,.39,0xc1cbd0)
  B(473,202,20.6,7.31,28.37,.13,0x677985)
  for(let i=0;i<16;i++)B(463.34+1.29*i,202,.76,7.46,28.46,.36,0xabbeca)
  for(const x of [469,477]){
   rod([x,45,206.9],[x,45,206.11],2.16,white)
   rod([x,45,206.26],[x,45,201.42],1.33,white)
   disc(x,201.56,42.1,.79,3.19,white)
   disc(x,201.56,42.02,.51,.17,jet)
   rod([x,45,201.86],[x,45,200.39],1.17,red)
   shell36(x,199.13,1.62,4.13,44.88,1.6,.41,red).rotation.x=-.53
   shell36(x,197.22,2.21,.82,44.03,1.71,.26,red).rotation.x=-.53
  }
  for(const [r,y,h,c] of [[12,63.97,.65,edge],[10.4,64.57,.7,white],[9.6,65.22,.49,edge]])disc(473,215,y,r,h,c,r*.76)
  // Photo 44 shows a low neck, two ribs, half full, and a heavy rolled top.
  const form=[[0,0],[8.91,0],[10.79,.88],[11.18,1.91],[12.02,2.42],[12.23,3.31],[12.1,4.65],[11.16,5.16],[11.16,10.28],[12.15,10.91],[12.33,11.78],[12.27,13.32],[11.26,13.84],[11.26,25.86],[12.22,26.37],[12.32,28.13],[11.72,29.73],[10.58,30.21],[8.44,30.24],[7.81,29.87],[0,29.87]]
  function bottle(profile,c){
   const g=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),48)
   g.scale(1,1,.77)
   custom(g,473,215,65.64,c)
  }
  const core=form.map(([r,h])=>[r*.982,h*.998])
  bottle(core.slice(0,11).concat([[11.75,13.28],[0,13.28]]),0x85b3cc)
  bottle([[0,13.28],[11.75,13.28],...core.slice(11)],0x739ab5)
  bottle(form,0xf0efce)
  for(const [h,r,t,c] of [[2.11,11.65,.22,0x719eb8],[4.09,12.19,.17,0xafcfdd],[12.1,12.28,.27,0xaecbd8],[13.37,12.04,.19,0x52778c],[27.14,12.27,.21,0x89a9bb]]){
   const g=new T.TorusGeometry(r,t,6,48)
   g.scale(1,.77,1);custom(g,473,215,65.64+h,c).rotation.x=Math.PI/2
  }
 }

 {
  const metal=0x36b303,black=0x141516,white=0xf3efe4
  // Black microwave in 43, side grilles and bright trim around the door.
  for(const x of [436,472])for(const z of [13,39])disc(x,z,63.02,1.47,1.32,black)
  shell36(454,25,44,34,64.28,27.72,.47,0x201f1f)
  shell36(449,42.8,33.5,2,64.71,26.6,.42,metal)
  B(449,43.88,32.3,.29,65.31,25.41,black)
  legend36(1,448.3,44.08,78.25,27,19.56)
  for(const y of [67.71,88.21])B(464.1,45.61,1.49,3.54,y,1.68,metal)
  shell36(464.1,47.23,1.55,1.82,67.17,23.21,.52,metal)
  shell36(471,42.69,9.54,1.39,64.71,26.59,.25,black)
  legend36(0,471,43.43,79.82,8.45,20.99)
  for(let i=0;i<5;i++)B(471,43.44,7.89,.26,65.19+i*.71,.36,0x393736)
  for(let i=0;i<12;i++)B(431.91,13.64+i*1.05,.23,.58,81.68,7.81,0x0e0d0d)
  // Shallow plate above the microwave, sparing the underside of the cabinet.
  turnedLeg(454,27,92,[[0,0],[6,0],[6.1,.42],[9.61,1.21],[9.69,1.52],[9.22,1.53],[5.51,.71],[0,.71]],0x213c40)
  // Oval slow cooker with a fitted smoke-colored lid, knob and dial.
  const pot=(y,pts,c)=>turnedLeg(406,28,y,pts,c).geometry.scale(1,1,.79)
  pot(63.02,[[0,0],[10.7,0],[12.1,.69],[13.62,1.93],[0,2.33]],black)
  pot(64.89,[[0,0],[13.2,0],[13.46,.22],[14.31,11.26],[14.46,11.79],[14.46,12.31],[0,12.31]],metal)
  pot(77.12,[[0,0],[14.48,0],[14.59,.67],[13.67,1.34],[0,1.41]],black)
  pot(78.46,[[0,0],[13.7,0],[12.22,.82],[8.2,1.49],[2.8,1.94],[0,2.01]],0x514337)
  pot(80.41,[[0,0],[2.17,0],[1.5,.8],[2.36,1.62],[2.18,2.17],[0,2.17]],black)
  for(const x of [390.71,421.29])shell36(x,28,5.86,7.32,73.16,2.34,.81,black)
  shell36(406,38.73,7.23,1.48,66.99,7.71,.43,black)
  dial36(406,39.56,70.86,3.49,11)
  // Drip coffee maker. A single continuous head reaches over the carafe.
  shell36(275,24.4,20,15.34,63,18.23,1.61,white)
  shell36(275,29.65,20,25.3,77.29,5.54,1.32,white)
  B(275,30,19.86,22.72,81.44,.23,0xc7bdac)
  shell36(275,36.85,18.9,12.41,63,1.35,.66,white)
  disc(275,38.3,64.19,6.07,.37,black,4.94)
  // Rear column curves away from the decanter. Graduated dark glass and collar.
  turnedLeg(275,38.3,64.54,[[0,0],[4.29,0],[5.38,1.7],[5.6,6.7],[4.3,9.1],[4.37,10.1],[0,10.1]],0x493832)
  disc(275,38.3,74.61,4.83,.96,black)
  custom(new T.TorusGeometry(4.92,.38,7,32),275,38.3,72.69,metal).rotation.x=Math.PI/2
  wire([[279.06,75.01,39.53],[282.5,74.01,39.7],[282.6,70.83,40.5],[279.87,67.42,40.13]],.76,black)
  for(let i=0;i<4;i++)B(275,43.68+i*.053,.93,.24,66.37+i*1.39,.13,knob)
  disc(275,38,76.51,3.28,1.09,0xc9c5b8)
  B(282.25,42.24,1.95,.44,78.96,2.47,0x363332)
  B(282.25,42.51,1.12,.54,79.26,1.64,0xb13d25).rotation.x=.24
 }

 {
  // Slotted turners, solid spoons and the short knife block behind the hood.
  turnedLeg(253,43,63,[[0,0],[4.2,0],[4.43,.52],[4.8,11.4],[5,11.7],[5,12.33],[4.48,12.33],[4.12,.93],[0,.93]],0x93472b)
  for(let i=0;i<6;i++){
   const a=246+i*2.84,z=42+i%2*3,h=83+i%3*2
   rod([253,68,43],[a,h,z],.51,0x131214)
   if(i%3===0){
    B(a,z,4,.82,h-.4,.87,jet)
    for(let j=-1;j<=1;j++)B(a+j*1.62,z,.68,.85,h,5.74,0x11100f)
    B(a,z,4,.82,h+5.43,.73,jet)
   }else{
    const g=new T.SphereGeometry(1,10,8);g.scale(1.99,.47,3.61)
    custom(g,a,z,h+1.5,0x131213).rotation.x=1.43
   }
  }
  B(244,57,12,11,63,10,0xb47c4b)
  for(let i=0;i<5;i++)rod([244,71,53+i*2],[243,83-i*.8,53+i*2],.87,jet)
  for(let i=0;i<2;i++){
   disc(247,67+i*5,63,2.32,4.27,0xe2b555)
   disc(247,67+i*5,67.27,2.43,.62,0x933928)
  }
 }

 // The phone wall and the family paperwork spot in #42.
 // #42: outlet on the backsplash, east of the phone (left when facing south).
 category='R36 loose kitchen'
 B(329,229.6,6.5,1.4,72,10,ivory)
 B(329,227.5,4.4,3,73,4.5,jet)
 for(const u of [-1,1])B(329+u,228.8,.52,.45,79,1.7,edgeWood)
 {
  // The camera looks south. East is left, with the roll by the jamb.
  const dark=0x131617
  soft(302.3,228.61,106,14.8,4.62,18.14,jet,.45)
  soft(305.5,225.82,106,5.66,4.4,16.9,dark,.46)
  rod([304,113,226],[304,119,226],.27,jet)
  rod([295.9,111,227],[295.9,123.43,227],.24,jet)
  // North-facing handset. Dial legends are on the exposed key surfaces.
  orient(305.5,223.59,Math.PI,()=>{
   const e=new T.SphereGeometry(1,20,12);e.scale(1.86,1.34,.61)
   custom(e,0,-.12,111.75,0x25282a)
   shell36(0,-.18,4.56,.57,100.22,9.66,.23,dark)
   legend36(14,0,.14,108.75,3.98,1.61)
   legend36(9,0,.14,103.24,4.38,5.57)
   for(const s of [-1,0,1])rod([s*1.35,106.88,0],[s*1.35,106.88,.35],.41,s?jet:0x50676a)
   rod([0,98.56,-.05],[0,98.56,.23],.37,0xb53929)
  })
  orient(299,226.24,Math.PI,()=>{
   shell36(0,-.27,6.63,.7,99.34,13.99,.21,0x212324)
   legend36(8,0,.11,106.39,6.51,13.81)
   for(let i=-1;i<2;i++)rod([i*1.88,100.46,0],[i*1.88,100.46,.61],.58,steel)
   for(let i=0;i<7;i++){
    const a=i*Math.PI/6
    rod([2.36*Math.cos(a),103.85+2.14*Math.sin(a),.03],[2.36*Math.cos(a),103.85+2.14*Math.sin(a),.46],.31,0x121213)
   }
   rod([0,104,0],[0,104,.46],1.29,0x111112)
   rod([0,104,.43],[0,104,.57],.44,0x843537)
  })
  B(292.29,229.39,5.79,1.51,97.52,29.42,oak)
  B(292.29,228.53,4.71,.54,97.73,26.33,ivory)
  rod([289.92,112.83,227.76],[294.66,112.83,227.76],1.31,ivory)
  for(const x of [289.72,294.86])B(x,228,.62,3.22,111,3.44,edgeWood)
  wire([[298,98,227],[299,94,226],[298,88,225],[300,80,225],[299,74,225],[300,67,224],[306,65,223],[316,64,223],[324,64,223],[329,75,226]],.157,dark)
 }

 for(let i=0;i<5;i++)B(338+i,210,22,15,63+i*.8,.78,[ivory,0xcbbb87,0x899794][i%3]).rotation.y=.11*i
 disc(319,216,63,4,9,teal)
 for(let i=0;i<6;i++)rod([319,65,216],[315+i*1.6,78+i%3,216+Math.sin(i)*3],.45,[jet,cobalt,0xad4636][i%3])
 B(368,212,15,11,63,4,0x704231);B(368,212,67,13,9,1,linen)
 for(const x of [355,359,364])disc(x,201,63,1.5,.4,brass)
 // White bread machine on the small stand beside the family room.
 category='R36 loose kitchen'
 // Entire stand stays south of the laundry casing (z=211.5).
 for(const x of [625,647])for(const z of [215.5,226.5])leg(x,z,44,walnut)
 B(636,221,28,15,40,5,walnut);B(636,221,32,18,45,2,oakBrown)
 {
  const white=0xf3efe4
  for(const x of [628,644])for(const z of [216,226])disc(x,z,47,1.22,1.41,jet)
  shell36(636,221,24,15.68,48.22,18.7,1.42,white)
  shell36(636,221,23.68,15.37,66.82,.54,.2,0x91897f)
  shell36(636,221,24.16,15.83,67.25,3.44,1.52,white)
  shell36(636,221,12.74,8.77,70.62,.35,.17,0x443e36)
  shell36(636,221,11.91,7.99,70.94,.21,.1,0x656159)
  for(let i=0;i<5;i++)B(643.66+i*.65,221,.27,6.21,70.55,.24,0x818580)
  orient(624,221,-Math.PI/2,()=>{
   const start=scene.children.length
   shell36(0,.31,14,2.04,59.15,7.61,.78,0xb8bab8)
   legend36(7,0,1.38,62.99,12.62,7.19)
   for(const y of [62.83,61.02])rod([4.34,y,1.32],[4.34,y,1.92],.62,y>62?0x275675:0xac4035)
   const axis=new T.Vector3(1,0,0),pivot=new T.Vector3(0,62.98,0)
   for(const o of scene.children.slice(start)){
    o.position.sub(pivot).applyAxisAngle(axis,-.12).add(pivot)
    o.rotateOnWorldAxis(axis,-.12)
   }
   for(let i=0;i<6;i++)B(-2.5+i,.081,.41,.22,50.88,2.42,0xaca597)
  })
 }

 fence(636,221,32,18)
 category='Kitchen wall prints'
 // Clear the casings at z=220 and z=229.5 on this narrow return.
 for(const y of [109,120]){
  B(233,224.75,1,6,y,4.8,0x7195a4)
  B(233.65,224.75,.32,4.8,y+.6,3.6,ivory)
 }
 category='R36 loose kitchen'
 const leaf=0x436039
 {
  turnedLeg(325,10,70,[[0,0],[5.6,0],[6.32,1.5],[7.28,7.78],[7.33,8.51],[6.86,8.63],[6.38,7.65],[0,7.65]],ivory)
  disc(325,10,77.81,6.58,.21,0x49362a)
  for(let i=0;i<21;i++){
   const a=2.4*i,h=80+3*Math.sin(i*2.2),r=i<10?13:9
   const g=new T.SphereGeometry(1,18,9),p=g.attributes.position
   for(let j=0;j<p.count;j++){
    const x=p.getX(j),z=p.getZ(j)
    p.setXYZ(j,x*5.42,.27*p.getY(j)-2.61*x*x-1.12*z*z-.82*x,z*(3.68+.15*Math.sin(x*22)))
   }
   g.computeVertexNormals()
   const x=325+r*Math.cos(a),z=10+Math.max(-5,r*Math.sin(a))
   rod([325,77,10],[x,h,z],.19,0x527040)
   custom(g,x,z,h,[0x385727,0x4e7535,0x305533,0x385938][i%4]).rotation.y=-a
  }
  for(let i=0;i<13;i++){
   const a=i*2.4,x=325+6*Math.cos(a),z=10+5*Math.sin(a),h=84.55+1.78*Math.cos(i*7.5)
   rod([325,77,10],[x,h,z],.18,leaf)
   for(let j=0;j<5;j++){
    const b=j*1.257+a,g=new T.SphereGeometry(1,8,5)
    g.scale(1.19,.91,.44)
    custom(g,x+.87*Math.cos(b),z,h+.87*Math.sin(b),i%2?0x66378c:0x7c58ac).rotation.z=b
   }
   rod([x,h,z],[x,h,z+.69],.34,0xe6ce63)
  }
 }

 custom(new T.TorusGeometry(13,1,8,48),344,11,119,oak)
 rod([344,132,11],[344,142,11],.3,edgeWood)
 custom(new T.CylinderGeometry(6,4,7,20),344,11,114,0xb34929)
 for(let i=-2;i<=2;i++){rod([344,117,11],[344+i*3,122,11],.7,leaf);bead(344+i*3,11,123+Math.cos(i),3,0x9652a0)}
 for(const x of [299,402,453]){disc(x,34,159,6.6,.8,porcelain).rotation.x=1.57;custom(new T.TorusGeometry(5,.6,6,24),x,35,159.5,cobalt)}
 for(const y of [94,115,136]){disc(654,63,y,9,1,0x99633c).rotation.z=1.57;bead(653,63,y,7,heart)}
}
function breakfast(){
 railBoxes();dogBowls()
 category='Farm table'
 const x=565,z=120
 for(const a of [-26,26])for(const b of [-39,39])leg(x+a,z+b,49,ivory)
 for(const s of [-1,1]){
  B(x+s*26,z,4,78,40,10,ivory);B(x,z+s*39,52,4,40,10,ivory)
 }
 soft(x,z,51,66,94,5,0xb47c4b,.085);fence(x,z,66,94)
 category='Breakfast chairs'
 function chair(a,b,t){
  orient(a,b,t,()=>{
   for(const s of [-1,1])for(const v of [-1,1])leg(13*s,13*v,30,ivory)
   for(const s of [-1,1]){B(s*13,0,2,27,12,2,ivory);B(0,s*13,27,2,15,2,ivory)}
   soft(0,0,31,33,33,4,0xb47c4b,.29)
   const hoop=[]
   for(let k=-3;k<=3;k++){
    const y=69-1.2*k*k
    rod([k*5,31,14],[k*5,y,17],1.1,ivory);hoop.push([k*5,y,17])
   }
   wire([[ -15,30,14],...hoop,[15,30,14]],1.8,ivory)
  })
  fence(a,b,33,33)
 }
 for(const s of [-1,1]){
  chair(x+39*s,z,s*Math.PI/2);chair(x,z+52*s,s===1?0:Math.PI)
 }
 category='Breakfast dishes'
 for(const [a,b] of [[546,120],[584,120],[565,89],[565,151]]){
  disc(a,b,53.5,9.5,1,porcelain);disc(a,b,54.5,8,.25,linen)
  custom(new T.TorusGeometry(8.7,.36,6,32),a,b,54.6,0x854235).rotation.x=Math.PI/2
  const u=a===565?a+14:a,v=a===565?b:b-17
  turnedLeg(u,v,53.5,[[0,0],[4,0],[4,.6],[1,1],[1,5],[4,7],[4.4,14],[3.8,14],[3,8],[0,7]],0x224236)
 }
 for(const a of [562,568]){disc(a,120,53.5,2.5,7,porcelain);disc(a,120,60.5,2.6,2,chrome)}
 // #75: wicker ribs, woven skirt and scalloped lower edge.
 category='Woven shade'
 const cane=0xb17a43
 disc(x,z,165,6,3,brass);rod([x,167,z],[x,128,z],.85,heart)
 const shade=new T.CylinderGeometry(13,25,22,72,10,true),p=shade.attributes.position
 for(let i=0;i<p.count;i++){
  const a=Math.atan2(p.getZ(i),p.getX(i))
  if(p.getY(i)<-8)p.setY(i,p.getY(i)-2.3*Math.cos(a*9))
 }
 custom(shade,x,z,119,0xf4c984).material.side=T.DoubleSide
 for(const h of [0,6,18,22])custom(new T.TorusGeometry(13+h*.55,1,6,56),x,z,130-h,cane).rotation.x=Math.PI/2
 for(const s of [-1,1])for(let i=0;i<36;i++){
  const pts=[]
  for(let j=0;j<=6;j++){
   const a=i*Math.PI/18+s*j*.049,r=14+j*1.96
   pts.push([x+r*Math.cos(a),130-j*3.65,z+r*Math.sin(a)])
  }
  wire(pts,.34,cane)
 }
 const skirt=[]
 for(let j=0;j<=108;j++){
  const a=j*Math.PI/54
  skirt.push([x+25*Math.cos(a),108-2.3*Math.cos(a*9),z+25*Math.sin(a)])
 }
 wire(skirt,.9,cane);bead(x,z,116,13,silk)
}

function raisedDeck(){
 category='R36 fixed plinth'
 B(584,2,712,10,-48,43,0x867365)
}
function railBoxes(){
 category='Rail planters'
 for(const x of [455,513,571,629]){
  B(x,-175,43,16,58.5,10,0x963e31)
  B(x,-175,46,18,68.5,2,0xb55744)
  B(x,-175,42,15,70.5,.4,0x483623)
  for(let i=0;i<13;i++){
   const dx=Math.sin(i*4+x),dz=Math.cos(i*7+x)
   rod([x+dx*12,71,-175+dz*4],[x+dx*18,74+(i*7+x)%12,-175+dz*9],.53,i%3?0x637338:0x939751)
  }
 }
}
function dogBowls(){
 category='Dog bowls'
 // Two 6-inch bowls, with just a slim border of rug showing.
 soft(647,108,1,15,30,.8,0x425e70,.16)
 soft(647,108,1.4,13.8,28.8,.18,0x8199a3,.14)
 for(const z of [101,115]){
  turnedLeg(647,z,1.5,[[0,0],[6,0],[6,1],[5.5,3.5],[5.8,4],[5,4],[4,1],[0,1]],chrome)
  disc(647,z,2.5,4.45,1.35,z===101?0x99bfca:0x7b4929)
  if(z===115)for(let i=0;i<27;i++)bead(647+Math.sqrt(i)*.75*Math.cos(i*2.4),z+Math.sqrt(i)*.75*Math.sin(i*2.4),4,1.35,i%2?0x85522c:0x603819)
 }
}

// Shallow four-door display on the east wall of the upstairs passage.
const plushShape=new T.SphereGeometry(1,10,8)
function hallDisplay(){
// Each side is a single smooth board with vertical grain.
// The section is swept along the grain. Split vertices at the quirks and mitres.
;(()=>{
 const wood=0x36bc01,shadow=0x36bc02
 let p=[],idx=[],uv=[],seed=0
 function finish(color){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  custom(g,430,306,U,color)
  p=[];idx=[];uv=[]
 }
 function board(x,z,w,d,y,h,axis,r=.14,section=null){
  const scale=[588/660,1,1.2],dims=[w,h,d],a=(axis+1)%3,b=(axis+2)%3
  const m=dims[a]/2,n=dims[b]/2,t=dims[axis]/2
  const profile=section||[[-m+r,-n],[m-r,-n],[m,-n+r],[m,n-r],[m-r,n],[-m+r,n],[-m,n-r],[-m,-n+r]]
  const u=.71*seed,v=.317*seed++
  function vertex(l,j,k,f){
   const c=[x-430,y+h/2,z-306]
   c[axis]+=l;c[a]+=j;c[b]+=k
   p.push(...c);uv.push(u+l*scale[axis]/106,v+f/47)
  }
  let f=0
  for(let i=0;i<profile.length;i++){
   const [j,k]=profile[i],[l,o]=profile[(i+1)%profile.length]
   const q=p.length/3
   vertex(-t,j,k,f);vertex(t,j,k,f)
   f+=Math.hypot((l-j)*scale[a],(o-k)*scale[b])
   vertex(t,l,o,f);vertex(-t,l,o,f)
   idx.push(q,q+2,q+1,q,q+3,q+2)
  }
  for(const side of [-1,1]){
   const q=p.length/3
   for(const [j,k] of profile){
    vertex(side*t,j,k,k)
    uv[uv.length-2]=u+j/106
   }
   for(let i=2;i<profile.length;i++)idx.push(q,q+i-(side>0?1:0),q+i-(side>0?0:1))
  }
 }
 category='R36 loose landing'
 board(442,306,2,73,8,99,1)
 for(const z of [268,344])board(430,z,24,3,8,99,1)
 board(431.5,306,26,80,1,5,2)
 board(431.5,306,27,79,107,2,2)
 for(const h of [31,56,81])board(429.5,306,23,73,h,2,2)
 finish(shadow)
 board(431.5,306,27,79,6,2,2)
 board(431.5,306,27,81,109,3,2,.25)
 finish(wood)
 seed+=20 // Preserve the front grain offsets after removing ten pieces per side.
 // Keep the old seven-member order, including the original glass at index four.
 for(let row=0;row<4;row++){
  const y=8+25*row,name='Lift door '+(row+1)
  category='R36 loose '+name
  for(const z of [271,341]){
   board(419,z,1.8,3,y+2.6,17.2,1,.19)
   board(418.09,z,.33,1.96,y+2.65,17.1,1,.13)
   finish(wood)
  }
  for(const h of [.2,19.8]){
   board(419,306,1.8,73,y+h,2.4,2,.17)
   board(418.08,306,.31,72.6,y+h+.34,1.72,2,.12)
   finish(wood)
  }
  category=name
  B(419,306,.46,67,U+y+2.6,17.2,0xabc8cd)
  category='R36 loose '+name
  board(417.93,306,.22,6.5,y+.71,1.42,2,.09)
  finish(shadow)
  // Low brass arch clears the underside of the upper shelf at full travel.
  const path=new T.CatmullRomCurve3([[-.01,-2.19],[-.21,-2.06],[-.25,-1.52],[-.25,1.52],[-.21,2.06],[-.01,2.19]]
    .map(([x,z])=>new T.Vector3(x,0,z)))
  custom(new T.TubeGeometry(path,22,.13,10,false),417.90,306,U+y+1.44,0xb98c48)
 }
})()

 obstacles.push([418,265,442,347,U,U+112])
 const toys=[
  ['bear','panda','bunny','frog','puppy','cat'],
  ['penguin','tiger','pup','bear','duck','bunny'],
  ['frog','cat','bear','penguin','panda','puppy'],
  ['bunny','puppy','duck','tiger','frog','bear']
 ]
 const colors=[0x995128,0xf3eedc,0xc7a7db,0x66a631,0xe5ac66,0x95989c,
  0x29304a,0xe18739,0xc0a58b,0xc23853,0xffdb51,0xf4bbbe,
  0x25978a,0xf9e0bb,0x5069a9,0x443857,0xfff3e9,0x82523e,
  0x94cbd1,0xe1d4ba,0xf4a33a,0xeeb571,0x9ab84b,0xa178bd]
 // Three staggered rows and a second layer nestled into the gaps.
 for(let row=0;row<4;row++)for(let depth=0;depth<3;depth++)for(let tier=0;tier<2;tier++)for(let col=0;col<12-tier;col++){
  if(tier&&depth===0&&(col+row*3)%5===1)continue
  const seed=row*71+depth*23+tier*37+col
  const i=(seed*7+row+depth)%24,kind=toys[Math.floor(i/6)][i%6],tone=colors[i]
  category='Beanie Babies · shelf '+(row+1)
  const black=0x201b21,white=0xfff0d6,red=0xbb1428
  const bunny=kind==='bunny',panda=kind==='panda',bird=kind==='duck'||kind==='penguin',frog=kind==='frog'
  const limb=panda?black:bird?0xe58024:tone
  const x=424.6+6.6*depth+.27*Math.cos(seed)
  const z=306+(col-5.5+tier*.5)*5.78+.23*Math.sin(seed*7)
  const y=U+8+25*row+(tier?8.6+.55*Math.cos(seed):0)
  const scale=.49+.025*Math.sin(19*seed)
  const sideways=tier&&(seed%5===0||seed%7===2)
  const tilt=sideways?1.22*Math.sign(Math.cos(seed)):.24*Math.sin(2*seed)
  const turn=new T.Quaternion().setFromEuler(new T.Euler(tilt,.24*Math.cos(seed*3),.06*Math.sin(seed)))
  function puff(dx,dz,h,w,d,t,c,lean=0){
   const m=custom(plushShape,dx,dz,0,c)
   m.position.set(dx,h*.91-9,dz).multiplyScalar(scale).applyQuaternion(turn)
   m.position.add(new T.Vector3(x,y+(sideways?3.3:9*scale),z))
   m.scale.set(w*.5,t*.455,d*.5).multiplyScalar(scale)
   m.rotation.x=lean;m.quaternion.premultiply(turn)
  }
  const face=bunny?11.6:13+(i%4)*.65
  puff(0,0,6,10,8,11,tone)
  puff(-3,0,6,5,6,8,white)
  puff(-1,0,face,10,9,8.4,tone)
  for(const s of [-1,1]){
   puff(-3,s*2.7,2.1,7,3.8,4.2,limb)
   puff(-1,s*4.1,7,4,2.6,7.5,panda?black:tone,-s*.3)
   if(bunny){
    puff(0,s*2.3,17,3,2.5,9,tone,-s*.18)
    puff(-1.3,s*2.3,17,1,1.4,6,0xe19598,-s*.18)
   }else if(frog){
    puff(-2,s*2.6,face+3,4,3.4,4,tone)
    puff(-4,s*2.6,face+3,2,2.6,3,white)
   }else if(kind==='puppy'||kind==='pup'){
    puff(-.4,s*4,face-.5,5,2.9,8,0x533224,s*.15)
   }else if(!bird){
    puff(0,s*3,face+3.1,3.5,3.1,kind==='cat'?5:3.5,limb,-s*.38)
    puff(-1.5,s*3,face+3,1,1.8,2,panda?black:0xe1a486)
   }
   if(panda)puff(-5,s*2,face+.4,1.8,2.6,3,black,s*.4)
   if(kind==='tiger')for(let j=0;j<2;j++)puff(-4.8,s*3,face-1+2*j,1,2,.48,black)
   puff(frog?-5:-5.55,s*(frog?2.6:1.8),face+(frog?3:.7),1.4,1.1,1.35,black)
  }
  if(bird)puff(-6,0,face-.9,3,3,1.6,0xe4831b)
  else if(!frog){
   puff(-5.8,0,face-1.2,3.5,4.7,3,white)
   puff(-7.4,0,face-.6,1.3,1.6,1.1,kind==='cat'?0xc98477:black)
  }
  // Red heart-shaped ear tags.
  for(const s of [-1,1])puff(-4,4.1+s*.4,face-2.4,.75,1.35,2.3,red,s*.65)
 }
}

// Finished room over garage. Elevations start at the raised floor.
const magicPrint=0x9127ae
function frogFixtures(){
 category='FROG closet doors'
 for(const s of [-1,1]){
  const a=801+26*s
  B(a,283,51.5,4,162,114,trim)
  for(const y of [170,222]){
   B(a,285,41,1,y,45,0xd3cdbf);B(a,286,37,1,y+2,41,ivory)
  }
  bead(801+s*6,289,210,5,brass)
 }
 category='R36 fixed period'
 // Keep the outdoor case, side grilles, sill and seals located by photo 7.
 B(949,402,21,60,180,32,0xe7dec7)
 B(959.58,402,.38,55,181.9,28,0x515456)
 for(let j=0;j<18;j++)B(959.97,402,.52,55,182.72+1.51*j,.39,0x767b7d)
 for(const z of [375,389,402,415,429])B(960.31,z,.35,.55,181.9,28,0x898d91)
 B(937.4,402,2.8,59.5,180.21,31.3,0xded6c3)
 B(935.98,397,.32,44.36,182.01,16.5,0x69675f)
 for(let j=0;j<12;j++)B(935.37,397,1.52,44.36,182.42+1.34*j,.67,ivory).rotation.z=-.19
 for(const z of [382,397,412])B(935.81,z,.31,.45,182.01,16.5,0xb1a996)
 B(935.91,402,.37,55.48,200.17,9.09,0x2c2c28)
 for(let j=0;j<5;j++)B(935.11,402,1.9,55.48,201+1.74*j,.39,0x7e796f).rotation.z=-.29
 for(const z of [381,395,409,423]){
  B(934.54,z,1.23,.61,200.14,9.06,0xbab1a0)
  B(933.83,z,.68,1.71,203.51,1.66,0xe4ddce)
 }
 B(935.89,425,.43,8.68,182.01,16.5,0xbab5a9)
 for(const h of [187,195]){
  const angle=h===195?.48:-.48
  for(const [x,r,d,c] of [[935.57,2.87,.42,0x615b50],[934.58,2.43,1.78,0xe7dfcb],[933.65,2.23,.43,ivory]])
   custom(new T.CylinderGeometry(r,r,d,28).rotateZ(Math.PI/2).scale(1,1,1/1.2),x,425,h,c)
  for(let j=-5;j<=5;j++){
   const a=j*.42
   B(935.64,425+2.72*Math.sin(a),.22,.157,h+3.27*Math.cos(a)-.23,.48,0x484337).rotation.x=a
  }
  B(933.08,425+Math.sin(angle)*.54,.91,.63,h+.63*Math.cos(angle)-1.18,2.36,0x938467).rotation.x=angle
 }


}
function frogFurniture(){
 const burnt=0xb75021,light=0xd36b34,dark=0x8a391b
;(()=>{
 category='R36 loose frog sleeper'
 // One uninterrupted orange back cushion with a gentle crown.
 function pad(x,z,y,w,d,h,power,shade=false,back=false){
  const n=back?24:10,g=new T.BoxGeometry(2,2,2,n,n,n)
  const a=g.attributes.position,uv=g.attributes.uv,normal=g.attributes.normal
  for(let i=0;i<a.count;i++){
   const l=2/power
   const v=[a.getX(i),a.getY(i),a.getZ(i)]
   const k=Math.pow(v.reduce((s,b)=>s+Math.abs(b)**l,0),-1/l)
   let [X,Y,Z]=v.map((b,j)=>b*k*[w,h,d][j]/2)
   const face=[normal.getX(i),normal.getY(i),normal.getZ(i)].findIndex(b=>b!==0)
   if(y===28&&Y>0)Y-=.64*Math.exp(-((X+2)**2+Z*Z)/125)
   a.setXYZ(i,X,Y,Z)
   uv.setXY(i,((face===2?X:Z)+z*.38)/23,((face===1?X:Y)+z*.22)/23)
  }
  g.computeVertexNormals()
  const o=custom(g,x,z,F+y,shade?0x36bd03:0x36bd02)
  if(back)o.rotation.z=-.18
 }
 for(const z of [343,461])for(const x of [875,922])B(x,z,6,6,F,8,walnut)
 pad(900,402,14,66,139,21,.24,true)
 pad(924,402,37,17,134,47,.38,true)
 for(const z of [340,464]){
  pad(894,z,27,60,17,34,.45,true)
  pad(893,z,43,62,19,10,.58)
 }
 for(const z of [366,402,438])pad(890,z,28,47,35.7,14,.39)
 pad(912,402,47,18,109,36,.39,true,true)
})()

 obstacles.push([864,332,933,473,F,F+68])
 category='FROG table'
 for(const x of [803,835])for(const z of [375,429])turnedLeg(x,z,F,[[3,0],[2,9],[3,21],[3,28]],cherry)
 B(819,402,41,65,F+9,2,cherry);soft(819,402,F+30,47,71,5,edgeWood,.2)
 obstacles.push([795,366,843,438,F,F+34])
;(()=>{
 category='R36 loose frog desk'
 const grain=0x36bd01,metal=0xb98c48
 // Edge-banded walnut veneer. Map the core longitudinally, band each
 // crosscut end independently. The six patches share the bevel tangent.
 let piece=0
 function board(x,z,w,d,h,t,axis=2,r=.24){
  const g=new T.BoxGeometry(1,1,1,3,3,3),a=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv
  const size=[w,t,d],phase=.193*piece++
  r=Math.min(r,.38*Math.min(...size))
  for(let i=0;i<a.count;i++){
   const side=[n.getX(i),n.getY(i),n.getZ(i)].findIndex(v=>v!==0)
   const u=axis===side?size.indexOf(Math.max(...size.map((v,j)=>j===side?0:v))):axis
   const v=3-u-side
   const p=[a.getX(i),a.getY(i),a.getZ(i)]
   const len=Math.sqrt(p.filter(v=>Math.abs(v)>.4).length)
   const q=p.map((b,j)=>Math.sign(b)*(size[j]/2-r+(Math.abs(b)>.4?r/len:0)))
   a.setXYZ(i,...q)
   uv.setXY(i,phase+q[u]/74,phase*.73+q[v]/37)
  }
  g.computeVertexNormals()
  custom(g,x,z,F+h+t/2,grain)
 }
 for(const z of [482,550])board(909,z,44.8,3.6,0,52,1)
 board(929.6,516,2.5,64.4,9,43)
 board(909,530.4,44.8,2.2,4,48,1)
 board(909,539.85,43,16.7,4,2,0)
 // Working surface at 182. Keep clear of the wall at 932.5 and pitch at 546.
 board(908.35,516,47.7,74,52,4,2,.6)
 board(885.65,516,1.4,73.4,51,1.12)
 for(const z of [484,543.5]){
  board(925.4,z,12.8,2.9,56,31,1)
  for(const h of [58.7,84.5])rod([920.8,F+h,z-1.54],[920.8,F+h,z+1.54],.45,metal)
 }
 board(925.1,514,14.2,64,87,3,2,.48)
 board(930.2,513.75,1.6,56.6,82.75,4.25)
 board(887,505.55,33,42,44,2,2,.41)
 for(const z of [484.1,526.95]){
  const k=z<500?1:-1
  board(906,z,28,1.65,46.8,5.2,0)
  B(901,z,36,1.4,F+43,3.8,0x5f5850)
  B(889,z+k*.66,33,1.2,F+44.1,1.68,0xb4ada1)
 }
 // Stepped drawer fronts, backplates, bent brass bails and inset fronts.
 B(891,539.85,3,16.64,F+6,46,0x321f18)
 for(const h of [6.4,21.6,36.8]){
  board(887.9,539.85,3.2,16.22,h,14.7)
  board(886,539.85,.84,14.6,h+.78,13.14)
  const y=F+h+8.7
  for(const z of [536.3,543.4]){
   rod([886.32,y,z],[885.19,y,z],1.26,metal)
   rod([885.45,y,z],[884.06,y,z],.57,metal)
  }
  // wire() anchors x at zero. Place the local curve at the studs so the
  // plan transform uses the garage wing scale for both ends of the pull.
  const pull=wire([[0,y,536.3],[-1.08,y-.52,536.55],[-1.5,y-1.72,537.32],
       [-1.5,y-1.72,542.38],[-1.08,y-.52,543.15],[0,y,543.4]],.43,metal)
  pull.position.x=884.51
 }
})()

 obstacles.push([870,479,936,554,F,F+90])
 category='Beige files'
 B(906,303,52,37,F,100,0xb2a287)
 for(let i=0;i<4;i++){
  B(879,303,3,35,F+2+24*i,22,0xd7c9ac)
  B(876,303,2,13,F+16+24*i,5,nickel);B(875,303,1,10,F+17+24*i,3,trim)
  B(875,303,4,16,F+9+24*i,2,steel)
 }
 obstacles.push([874,285,933,322,F,F+100])
 category='Stereogram'
 B(670,436,2,93,F+30,65,ivory);B(671.5,436,1,88,F+32,60,magicPrint)
}

// Upstairs southeast bedroom. The play kitchen faces north, toward the hall.
const berryPrint=0xa12871,ponyPrint=0x8291be,petal=0xf6b3cb,peony=0xd95188
const toyColors=[0xd99459,0x97cde2,0xf8dda2,0xc0a1dc,0x83cbb8,petal,0xb58065,0xfaf7ef]
function kristenShell(){
 category='Kristen window'
 for(let i=0;i<29;i++)B(514,550,69,3,54+i*2.94,.65,ivory).rotation.x=-.55
 for(const x of [488,540])B(x,548,.7,.7,54,85,ivory)
 B(514,550,70,4,52,2,trim)
 bedFabric(514,544,0,112,10,(u,t)=>{
  const r=Math.sin(34*Math.PI*u)
  return [83*(.5-u),149-t*(25+21*Math.abs(2*u-1)**4+4*Math.cos(u*Math.PI*4))+.6*r,-(1.5+t)*r]
 },petal)
 B(514,542,83,2,142,5,0xe993ad)
 category='Kristen ceiling fan'
 bedroomFan(514,457)
 orient(378,360,-Math.PI/2,()=>utilityDoor('Kristen entry door',19,0,38,1))
 blocks.push([374,360,383,398,U,U+138])
}
function puffToy(x,z,y,w,d,h,c){
 const m=custom(plushShape,x,z,y,c)
 m.scale.set(w/2,h/2,d/2)
 return m
}
// Bears, floppy rabbits and bonneted baby dolls, facing local +Z.
function cuddle(x,z,y,i,angle,size=1){
 const c=toyColors[i%8],baby=i%4===1,rabbit=i%4===2,skin=i%3?0xf1bd95:0xbe815d
 orient(x,z,angle,()=>{
  const ball=(a,b,h,w,d,t,col)=>puffToy(a*size,b*size,y+h*size,w*size,d*size,t*size,col)
  ball(0,0,8,12,10,14,c)
  ball(0,4,8,9,4,10,ivory)
  ball(0,0,17,15,12,13,c)
  if(baby)ball(0,3,17,12,9,11,skin)
  for(const s of [-1,1]){
   ball(s*5,4,3,6,9,6,c)
   ball(s*6,2,10,5,7,6,baby?skin:c)
   if(!baby){
    ball(s*5,0,22,5,4,rabbit?14:5,c).rotation.z=-s*.28
    ball(s*5,1.7,22,3,1,rabbit?10:3,petal).rotation.z=-s*.28
   }
   ball(s*2.6,baby?7:5.6,18,1.5,1.2,1.8,jet)
   ball(s*1.5,6,12,3.6,1.6,3,i%2?peony:navySeat)
  }
  if(!baby)ball(0,5.7,15,7,4,5,ivory)
  ball(0,7.6,baby?15:16,2.4,1.4,1.6,baby?peony:jet)
 })
}
function daybed(){
 category='White daybed'
 const end=[401,514],metal=0xf7eee2
 for(const x of [575,651])for(const z of end){
  disc(x,z,0,1.65,x===651?82:63,metal)
  bead(x,z,x===651?83:64,5,brass)
 }
 for(const z of end){
  wire([[575,59,z],[589,70,z],[620,71,z],[651,80,z]],1.5,metal)
  for(let i=1;i<8;i++)disc(575+9.5*i,z,30,.78,35+1.35*i,metal)
  B(613,z,76,2,29,4,metal)
 }
 const arch=t=>77+19*Math.sin(t*Math.PI)
 wire(Array.from({length:17},(_,i)=>[651,arch(i/16),401+i*113/16]),1.6,metal)
 for(let i=1;i<16;i++){
  const z=401+i*113/16
  disc(651,z,35,.8,arch(i/16)-35,metal);bead(651,z,arch(i/16)-7,2.8,brass)
 }
 B(613,457.5,76,112,26,5,metal)
 for(const z of [411,504])for(const x of [581,642])bead(x,z,3,6,jet)
 soft(613,457,15,71,108,17,ivory,.22)
 B(578,457,3,108,5,4,metal);B(577,457,3,108,21,3,metal)
 for(const z of [422,492])wire([[577,21,z-5],[574,17,z],[577,21,z+5]],.7,brass)
 soft(613,457.5,40,77,112,20,trim,.29)
 kidsCottons(false)
 for(const [i,z] of [416,437,458,480].entries())cuddle(625,z,50,4+i,-1.7,.91)
 cuddle(587,496,51,1,-2,.74)
 bedObstacle(613,457,80,116)
}
function toyNet(){
 category='Corner toy hammock'
 // Two families of crossing cords follow the same sagging triangular surface.
 function point(t,r){
  return [374+97*t*r,139-r*(22+32*Math.sin(Math.PI*t)),554-76*(1-t)*r]
 }
 for(const s of [-1,1])for(let j=-5;j<=20;j++){
  const path=[]
  for(let k=0;k<=20;k++){
   const r=.08+.92*k/20,t=j/15+s*r*.34
   if(t>=0&&t<=1)path.push(point(t,r))
  }
  if(path.length>2)wire(path,.34,ivory)
 }
 for(const r of [.98,1])wire(Array.from({length:25},(_,j)=>point(j/24,r)),.92,trim)
 for(const t of [0,1])rod(point(t,1),point(0,0),1,trim)
 for(let row=0;row<4;row++){
  const count=8-row,r=.94-.22*row
  for(let j=0;j<count;j++){
   const t=(j+.5)/count,[x,y,z]=point(t,r)
   cuddle(x,z,y-3+row*2,j+row*5,2.12+.25*Math.sin(j),.76+.13*Math.sin(j*3+row))
  }
 }
}
function partyKitchen(){
 category='Party kitchen playset'
 const gold=0xf9bd36,grass=0x78b937,red=0xc73627,cream=0xf4eacb
 orient(405,535,Math.PI,()=>{
  soft(0,0,16,49,31,32,cream,.15)
  soft(0,0,34,51,33,6,cream,.32)
  soft(0,16,16,45,3,26,trim,.2)
  soft(0,18,16,32,1,17,jet,.2)
  B(-19,18,2,2,10,12,0x63442c)
  B(-4,3,33,26,36.9,2.1,gold)
  B(-4,16.5,33,1.5,34,4,jet)
  for(const x of [-12,-2])for(const z of [2,10]){
   disc(x,z,39,4.1,.36,ivory)
   for(const r of [1.5,3.4])custom(new T.TorusGeometry(r,.28,5,24),x,z,39.44,jet).rotation.x=Math.PI/2
   disc(x,z,39.4,1.2,.3,red)
  }
  for(const z of [0,4,8,12])disc(8,z,39,1.65,1.6,trim)
  for(const x of [-6,2])puffToy(x,16,36,3,2,3,cream)
  B(-5,-6,17,7,39,.35,0xc68d33)
  wire([[4,39,-7],[4,44,-7],[1,44,-6],[1,43,-5]],.8,ivory)
  for(let i=0;i<6;i++)wire([[-22+i*2,44,-10],[-22+i*2,40,-6],[-22+i*2,44,-2]],.38,red)
  for(const z of [-10,-2])B(-17,z,11,1,43,1,red)
  B(18,-4,11,17,37,34,cream);disc(-22,-10,37,1,34,cream)
  soft(0,-2,72,56,30,6,grass,.45)
  B(0,13,55,1,70,1.7,trim)
  for(let i=-6;i<=6;i++){
   puffToy(i*4,12,69,5,2,3,grass)
   bead(i*4,13.6,71,1,peony)
  }
  soft(18,6,54,13,6,21,gold,.3)
  puffToy(19,9,54,8,1,8,trim)
  for(let i=0;i<10;i++)bead(19+2.85*Math.sin(i*.628),9.55,54+2.85*Math.cos(i*.628),1,0x73803a)
  wire([[14,57,10],[12,55,11],[12,49,11],[14,48,10]],1.65,gold)
  wire([[14,48,10],[11,39,11],[17,39,9],[18,44,8]],.25,oak)
  B(-29,0,3,20,0,32,cream)
  B(-36,0,24,27,31,3,cream);disc(-48,0,31.1,14,3,cream,13.5)
  for(const x of [-30,-34]){
   disc(x,3,34,1.7,5,x===-30?red:gold);disc(x,3,39,.73,2,red)
  }
  disc(-46,-2,34,6,.7,trim)
  puffToy(-46,-2,36,6,4,3,0x83bb44)
  for(const x of [-55,-52])rod([x,35,-4],[x,35,5],.55,red)
 })
 bedObstacle(405,535,52,35);bedObstacle(450,535,36,27)
 for(const [x,z,a] of [[450,506,0],[481,533,-1.5]])orient(x,z,a,()=>{
  for(const s of [-8,8])for(const t of [-6,6])disc(s,t,0,2.3,15,gold)
  soft(0,0,15,22,18,5,gold,.4)
  soft(0,-8,22,22,4,16,gold,.41)
 })
}
function playroom(){
 category='Dollhouse'
 const wall=0xffdb9b
 for(const y of [2,28,54,80])B(394,442,38,74,y,2,petal)
 for(const z of [406,443,478])B(394,z,37.5,1.8,4,76,wall)
 B(376,442,1.8,73.5,3,77,0xffe3e3)
 for(const s of [-1,1])B(394,442+s*20,43,44,88,3,peony).rotation.x=s*.42
 const teal=0x55b4b0,lilac=0xb299db,melon=0xff966e,lemon=0xffce53
 const wallpaper=(y,z,c)=>B(377.2,z,.5,33,y,24,c)
 function windowPane(y,z){
  B(378,z,1,16,y,11,0x94d8fa)
  for(const a of [-8,0,8])B(378.6,z+a,.6,.7,y,11,trim)
  for(const h of [0,6,11])B(378.6,z,.6,17,y+h,.7,trim)
 }
 // Kitchen with fridge, hob, oven and overhead cabinets.
 wallpaper(4,460,0xbde9e2)
 B(383,470,11,10,4,21,trim)
 B(388.6,470,.5,10,17,.6,teal)
 B(389,467,1,1,10,5,nickel)
 B(383,455,11,19,4,9,teal)
 B(383,455,12,20,13,1,trim)
 B(389,451,1,8,5,6,jet);B(390,451,.8,7,11,1,ivory)
 for(const x of [381,386])for(const z of [449,453])disc(x,z,14,1.65,.5,jet)
 for(const z of [450,460]){
  B(380,z,6,9.7,19,7,lemon);bead(383.3,z,20,1,brass)
 }
 disc(384,460,14,3,3,peony);disc(384,460,17,3.3,.6,nickel)
 // Round dining set with a bowl of fruit.
 wallpaper(4,424,0xffe0ae);windowPane(14,425)
 disc(396,424,4,11,.35,melon);disc(396,424,4,2,8,trim);disc(396,424,12,9,1,trim)
 for(const s of [-1,1]){
  B(396,424+s*11,8,6,4,5,peony);B(396,424+s*14,8,1.5,9,7,peony)
  disc(396,424+s*6,13,2.2,.4,teal)
  bead(396,424+s,14.5,3,s>0?lemon:melon)
 }
 // Living room.
 wallpaper(30,460,0xffe5eb)
 B(378,461,1,15,43,9,brass);B(379,461,1,13,44,7,teal);bead(379.5,464,48,4,lemon)
 soft(385,461,34,12,23,7,peony)
 soft(380,461,37,4,23,11,petal)
 for(const s of [-1,1]){
  soft(385,461+s*11,35,13,4,9,peony)
  soft(384,461+s*6,39,4,6,6,lemon)
 }
 disc(399,461,30,10,.5,lilac,13)
 disc(399,461,30,1.6,5,brass);disc(399,461,35,5,1,trim,8)
 disc(387,447,30,.55,15,brass);disc(387,447,45,3,4,lemon)
 // Music room with an upright piano and matching bench.
 wallpaper(30,424,0xe6dcff)
 B(381,424,7,25,30,16,walnut);B(386,424,6,25,38,2,walnut)
 B(387,424,5,23,40,.6,ivory)
 for(let i=0;i<14;i++)if(i%7!==2&&i%7!==6)B(386,414+i*1.5,3,.7,40.6,.7,jet)
 B(385,424,1,10,41,5,trim)
 for(const h of [42,43,44])B(385.6,424,.3,9,h,.3,jet)
 for(const z of [419,429])B(397,z,4,1,30,5,walnut)
 soft(397,424,36,7,14,3,lilac)
 // Bedroom with a quilt and two pillows.
 wallpaper(56,460,0xffc9db);windowPane(66,461)
 B(392,461,25,20,56,5,ivory)
 soft(392,461,62,26,20,4,lilac)
 for(const z of [456,466])soft(383,z,65,7,9,3,trim)
 for(const x of [392,396,400])B(x,461,1,20,64,.25,petal)
 for(let j=0;j<6;j++)disc(413,448+5*j,56,.48,7,trim)
 B(413,461,1,29,63,1,trim)
 // Bathroom with tub, tap, sink and oval mirror.
 wallpaper(56,424,0xb9e4f5)
 soft(389,416,60,21,12,8,trim)
 puffToy(389,416,64,17,9,2,0x6bd2ec)
 wire([[380,64,416],[380,68,416],[383,67,416]],.65,nickel)
 B(382,435,9,10,56,9,teal);disc(383,435,65,6,1,ivory)
 puffToy(378,435,72,1,10,12,brass);puffToy(378.6,435,72,1,9,11,0xb4cddd)
 bedObstacle(394,442,39,76)
 category='Dolls and dress up'
 const doll=(x,z,a,i)=>orient(x,z,a,()=>{
  const hair=[0xf4c547,0x8c4426,0x392524,0xffe58a][i%4],skin=i%4===2?0xaf704b:0xf1b58c,c=i%5?toyColors[(i+3)%8]:peony
  puffToy(0,-7,3,6,8,5,hair)
  puffToy(0,-7,4,4.6,4.8,4,skin)
  if(i%5===0)puffToy(0,-3,2,7,12,3,hair)
  puffToy(0,0,3,5,9,4,c)
  for(const s of [-1,1]){
   bead(s,-7,5.85,.55,jet)
   rod([s*2,3,-2],[s*5,2,5],.78,skin)
   rod([s,2,3],[s*2,1.4,13],1,skin)
   puffToy(s*2,13,2,2,3,3,c)
  }
  if(i%3!==1)puffToy(0,5,3,8,7,4,c)
 })
 ;[[427,413,.8],[432,434,1.6],[432,459,.5],[476,484,1.1],[499,506,.6],[550,389,2],[556,491,-.6],[526,408,1],[544,405,-.3],[531,492,-1],[430,481,2],[565,523,2]].forEach((p,i)=>doll(...p,i))
 for(const [x,z,c] of [[512,397,petal],[508,409,0x9995cd],[542,499,peony]]){
  soft(x,z,2,21,16,4,c,.6).rotation.y=.5
  for(let i=-3;i<=3;i++)puffToy(x+i*4,z+8,2,5,17,4,c).rotation.y=i*.15
 }
 category='Pink convertible'
 orient(513,473,-.61,()=>{
  soft(0,0,5,17,34,7,peony,.43)
  B(0,1,14,13,8,1,jet)
  for(const s of [-1,1]){
   soft(s*3.4,5,10,6,3,7,ivory)
   bead(s*5,-16,6,3,trim)
   for(const z of [-10,10]){
    puffToy(s*8,z,4,4,8,8,jet)
    puffToy(s*9.7,z,4,1,4,4,nickel)
   }
  }
  B(0,-6,15,1,8,6,glass).rotation.x=.45
 })
 category='Play ponies'
 for(let i=0;i<5;i++)orient([539,553,561,536,556][i],[518,534,471,432,426][i],i*2,()=>{
  const c=toyColors[i+1],mane=i%2?peony:0x9b6ccd
  puffToy(0,0,6,7,11,7,c);puffToy(0,5,10,7,7,8,c);puffToy(0,8,9,6,5,4,c)
  for(const s of [-1,1]){
   for(const z of [-3,3])puffToy(s*2,z,3,3.4,3.4,7,c)
   bead(s*3,6,11,1.35,jet);puffToy(s*2,4,14,2,2,4,c)
  }
  puffToy(0,2,11,5,5,10,mane);puffToy(0,-6,5,4,6,10,mane).rotation.x=.55
 })
 for(let i=0;i<8;i++){
  const x=415+i*8,z=488+Math.sin(i*5)*5
  disc(x,z,0,3.7,1,toyColors[i]);puffToy(x,z,2,4,4,3,i%2?0xc83426:0xf59527)
 }
 cuddle(589,536,0,2,-2.8);cuddle(503,534,0,5,2.8)
}
function kristenRoom(){
 daybed();partyKitchen();toyNet();playroom()
 category='Kristen posters'
 B(372.2,441,.45,31,106,57,berryPrint)
 const poster=B(655.8,458,.45,52,103,53,ponyPrint)
 poster.geometry=cube.clone()
 const uv=poster.geometry.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,.14+.74*uv.getX(i),.105+.53*uv.getY(i))
}

// Nate's room, ca. 2003. Local heights start at the upstairs carpet.
const natePine=0xc48a4e,boardEdge=0x996034,slats=[0xd69e5c,0xcd9351,0xdca963],
 navySeat=0x223e67,quiltBlue=0x426d9d,trekPrint=0x471706,globeMap=0x2079af
function nateShell(){
 category='Nate window'
 for(let i=0;i<29;i++)B(502.5,10,64,3,54+i*2.94,.65,ivory).rotation.x=.55
 for(const x of [478,527])B(x,12,.7,.7,54,85,ivory)
 B(502.5,10,65,4,52,2,trim)
 bedFabric(502.5,16,0,112,10,(u,t)=>{
  const ripple=Math.sin(34*Math.PI*u)
  return [78*(u-.5),149-t*(25+21*Math.abs(2*u-1)**4+4*Math.cos(u*Math.PI*4))+.6*ripple,(1.5+t)*ripple]
 },0x335887)
 B(502.5,18,78,2,142,5,0x31517c)
 // The leaf rests against the short south return, clear of the folding doors.
 utilityDoor('Nate entry door',482,251,67,1)
 blocks.push([448,248,516,254,U,U+138])
 category='Nate ceiling fan'
 bedroomFan(553,143)
 category='Nate wall shelves'
 for(const y of [42,71,100,129]){
  B(596,17,103,25,y,2,trim)
  for(const x of [553,638]){
   B(x,6,2,2,y-16,16,ivory);B(x,15,2,20,y-2,2,ivory)
   rod([x,y-15,7],[x,y-2,23],.94,trim)
  }
 }
 blocks.push([544,4,648,30,U+42,U+131])
}
// Continuous backing behind the tongue-and-groove boards keeps the ends opaque.
function cratePanel(x,z,w,h,bottom=0){
 const thick=5.7,n=Math.round((w-12)/8),pitch=(w-12)/n
 for(const sign of [-1,1])B(x+sign*(w/2-3),z,6,thick,bottom,h,natePine)
 for(const y of [bottom+3.5,bottom+h-3.5])B(x,z,w-12,thick,y-3.5,7,natePine)
 B(x,z,w-12,2.2,bottom+7,h-14,boardEdge)
 for(let i=0;i<n;i++)B(x-w/2+6+(i+.5)*pitch,z,pitch-.38,3.65,bottom+7,h-14,slats[i%3])
 for(const side of [-1,1])for(const sign of [-1,1])for(const y of [bottom+3.5,bottom+h-3.5])
  B(x+sign*(w/2-3),z+side*2.88,1.2,.16,y-.6,1.2,boardEdge)
}
function kidsCottons(kidsNorth){
 const previous=category
// Cottons, rolled edges and gathered drops. Each surface is local to the
// appropriate half of the house so it inherits the right depth scale.
;(()=>{
 const {abs,PI,sin,cos,max,min,exp,tanh}=Math
 const sheet=(x,z,n,m,point,c)=>{
  const g=bedFabric(x,z,0,n,m,(u,t)=>point(u,t).slice(0,3),c).geometry
  const uv=g.attributes.uv
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const p=point(i/n,j/m)
   uv.setXY(j*(n+1)+i,p[3],1-p[4])
  }
 }
 const bind=(x,z,n,point,r,c)=>{
  const path=Array.from({length:n+1},(_,i)=>{
   const [a,y,b]=point(i/n)
   return [x+a,y,z+b]
  })
  wire(path,r,c)
 }
 function pillow(x,z,y,w,d,h,angle,c,thread){
  const puff=v=>Math.sign(v)*abs(v)**.57
  const form=(u,t)=>{
   const a=(u-.5)*2*PI,b=(t-.5)*PI
   const dx=puff(cos(a)*cos(b)),dz=puff(sin(a)*cos(b)),dy=puff(sin(b))
   const dent=exp(-5*(dx*dx+.7*dz*dz))
   const gathers=sin(22*a+2*dy)*(.22+.13*sin(7*a))+.14*cos(15*a-dy)
   const seam=1-.021*exp(-100*dy*dy)+.019*sin(4*a)*cos(b)
   const yy=dy*h*.5*(1-.2*dent)+gathers*cos(b)**2+.32*dx
   const zz=dz*d*.5*seam
   return [dx*w*.5*seam,y+yy*cos(angle)-zz*sin(angle),zz*cos(angle)+yy*sin(angle),u*3,t*1.1]
  }
  sheet(x,z,80,32,form,c)
  const path=Array.from({length:80},(_,i)=>new T.Vector3(...form(i/80,.5).slice(0,3)))
  custom(new T.TubeGeometry(new T.CatmullRomCurve3(path,true),112,.29,6,true),x,z,0,thread)
 }
 category='R36 loose kids'
 if(kidsNorth){
  pillow(493,45.6,52.3,59,38,13,.09,0x36b804,0x9fb6c8)
  // One sewn cover wraps down over both rails. The rolled back cuff
  // uses the same cross-section as the cover all the way down each side.
  const cover=(u,t)=>{
   const a=100*(u-.5),r=abs(a),d=max(0,r-33),f=tanh(d/5.5),s=Math.sign(a)
   const ripple=.55*sin(t*33+.4*a)+.33*cos(45*t+.15*a)+.16*sin(72*t)
   const tuft=(abs(sin(8*PI*u)*sin(10*PI*t)))**.63
   const loft=.97*tuft+.29*sin(17*t+u*5)+.19*cos(27*u-12*t)+.21*ripple
   const dx=s*(min(33,r)+6.6*f+f*(loft+.73*ripple))
   const y=50.1+loft*(1-.76*f)-d*.91*f+.44*sin(20*t)*f
   return [dx,y,122*(t-.5)+.54*sin(11*u)+.33*sin(25*u+4*t),4*u,t*5]
  }
  sheet(493,125,80,100,cover,0x36b801)
  for(const u of [0,1])bind(493,125,100,t=>cover(u,t),.4,0x27486d)
  for(const [t,r,c] of [[1,.41,0x2e4c6b],[.955,.45,0x88abca],[.914,.23,0xadc0cd],[.9,.51,0x24486d]])
   bind(493,125,80,u=>cover(u,t),r,c)
  // Turn the foot edge into the end panel, above the mattress.
  sheet(493,125,80,6,(u,t)=>{
   const [x,y,z]=cover(u,1)
   return [x*(1-.04*t),y-5*t,z+.76*sin(PI*t),4*u,5+.22*t]
  },0x36b801)
  const cuff=(u,t)=>{
   const [x,y,z]=cover(u,t*.099)
   const h=1.2+1.5*sin(t*PI)+.27*cos(21*u)
   return [x+1.22*tanh((u-.5)*4)*abs(u-.5)**.6,y+h,z-.84*sin(t*PI),u*3,t*.58]
  }
  sheet(493,125,80,14,cuff,0x36b804)
  for(const t of [0,1])bind(493,125,80,u=>cuff(u,t),.68,0x52769c)
  for(const side of [0,1,2,3])sheet(493,125,80,3,(u,t)=>{
   const a=side>1?side-2:u,b=side>1?u:side
   const [x,y,z]=cuff(a,b),p=cover(a,b*.099)
   return [x,y-t*(y-p[1]+(side===0?4:.1)),z,u*3,.45*t]
  },0x36b804)
 }else{
  // The skirt starts beyond the mattress face. The top overlaps the
  // gathered section under one continuous welt.
  const cover=(u,t)=>{
   const a=76*u,b=110*t,r=max(0,4-a,a-72)
   const puff=abs(sin(PI*(a-5)/15)*sin(PI*(b-3.5)/16))**.61
   const crease=.11*cos(a*.45+b*.35)+.12*sin(b*.54-a*.11)
   return [a-39.5,50.36+.78*puff+crease-r*r*.14,b-55,(b-3.5)/32,(a-5)/30]
  }
  sheet(613,457.5,80,120,cover,0x36b802)
  const skirt=(u,t)=>{
   const [x,y,z]=cover(0,u)
   const fold=sin(PI*22*u+.66*cos(25*u)+.32*t)
   const scallop=cos(PI*18*u+.26*sin(18*u))
   return [x-tanh(4*t)*(2.15+1.35*fold+.22*cos(144*u)),y-t*(16.4+1.86*scallop+.4*fold),z,5*u,t]
  }
  sheet(613,457.5,176,18,skirt,0x36b803)
  for(const t of [0,1])bind(613,457.5,176,u=>skirt(u,t),.42,t?0xb34d73:0xd97892)
  for(const u of [0,1])bind(613,457.5,18,t=>skirt(u,t),.32,0xc3607b)
  pillow(608,499,56.4,52,23,13,-.25,0x36b802,0xcb6981)
  for(const z of [423,454,487]){
   const p=soft(640,z,61,15,30,27,z===454?0x36b802:0x36b803,.55)
   p.rotation.z=.4
   p.geometry.attributes.uv.array.forEach((v,k,a)=>{a[k]=v*(k%2?1:2)})
  }
 }
})()
 category=previous
}
function nateBed(){
 category='Nate twin bed'
 for(const z of [19,190])cratePanel(493,z,81,84)
 for(const x of [456,530])B(x,104.5,5,165.5,21,13,natePine)
 B(493,104.5,70,165,27,4,boardEdge)
 soft(493,104,38,74,165,18,ivory,.16)
 kidsCottons(true)
 bedObstacle(493,104.5,81,177)
 category='Star Trek VI poster'
 B(655.84,110.5,.65,61,81,72,trekPrint)
 category='Trombone case'
 soft(523,110,9.5,27,93,17,0x292728,.16)
 B(536.5,110,.4,91,10,.7,steel)
 for(const z of [79,141])B(537,z,1.3,4,8,5,brass)
 wire([[537,11,100],[541,11,102],[541,11,118],[537,11,120]],1.4,jet)
}
function nateDesk(){
 category='Nate desk'
 for(const z of [168,259])cratePanel(630,z,51,52)
 B(630,213.5,53,99,52,4,natePine)
 B(630,213.5,51,98,56,.5,slats[1])
 for(const z of [168,259])B(646,z,17,4,56,58,natePine)
 B(646,213.5,19,96,114,3,natePine)
 B(654,213.5,2,87,57,57,boardEdge)
 B(652.7,213.5,.9,81,60,51,0xae794a)
 B(642,213.5,7,78,109,5,trim)
 category='R36 loose kids'
 // The cylinder center is south of the plan scale change at z=210.
 // Express its north end (178) in the same scale to fit both sockets.
 const tubeStartZ=210-(210-178)*.8/1.2
 rod([642,108.06,tubeStartZ],[642,108.06,249],1.23,0xfff1cf)
 for(const z of [177,250]){
  B(642,z,4.88,1.87,106.8,2.36,0xe5e3d9)
  rod([642,108,z-1.61],[642,108,z+1.61],1.28,nickel)
 }
 for(const x of [639.14,644.86])B(x,213.5,.27,74,107.7,1.48,ivory)
 category='Nate desk'
 for(const [z,y,w,h,c] of [[184,82,15,19,ivory],[204,88,13,10,0xffdf97],[236,78,19,17,ivory]]){
  B(652,z,.26,w,y-h/2,h,c)
  for(let k=0;k<4;k++)B(651.8,z,.1,w*.7,y+1-1.1*k,.25,0x878889)
  bead(651.4,z,y+h/2-1,1.45,0xaa2821)
 }
 for(let i=0;i<4;i++)B(620,213+i*.6,24,20,57.28+.23*i,.2,i===3?ivory:0xbcc6cb).rotation.y=.045*i
 for(let j=0;j<7;j++)B(620,207+j*2,18,.16,58.25,.08,0x7591ad)
 rod([611,58.93,218],[627,58.93,224],.65,navySeat)
 disc(638,249,57.56,4.4,10,navySeat)
 for(let j=0;j<7;j++)rod([638,61,249],[634+j,71+j%3*2,248+3*Math.sin(j)],.61,[0xd19432,jet,0xa13029][j%3])
 for(let j=0;j<3;j++)B(619+j*4,239,4,10,57.28,1.3,[0xc14334,0x3d764b,0xf0bd4b][j])
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)B(638,179+j*3,9,2.8,57.56+i*3,2.8,[0x29558b,0xd14d29,0xeacb42][(i+j)%3])
 bedObstacle(630,213,53,99)
 writingPad()
 category='Nate desk chair'
 for(const z of [198,229])for(const x of [596,628])B(x,z,4,4,0,x===596?74:31,natePine)
 B(613,213.5,36,34,28,4,natePine)
 soft(613,213.5,34,35,32,6,navySeat,.29)
// Nate remembers a single navy cushion filling the space between the
// uprights, with the same fabric visible from the room and the desk.
;(()=>{
 const previous=category
 category='R36 loose kids'
 // The stiles straddle the plan scale change at z=210. Their inner faces
 // are at 160 and 188.4 after scaling. Tuck each end 0.07 into the wood.
 const centerZ=210+(174.2-168)/1.2,halfWidth=14.27,halfHeight=15.5
 // Weld the six faces of a subdivided box before rolling the edges.
 const grid=new T.BoxGeometry(2,2,2,8,16,16),p=grid.attributes.position
 const points=[],uv=[],ids=[],corners=new Map()
 const clamp=v=>Math.max(-1,Math.min(1,2*v))
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),key=[x,y,z].join(',')
  if(!corners.has(key)){
   corners.set(key,points.length/3)
   const a=clamp(x),b=clamp(y),c=clamp(z)
   const n=new T.Vector3(2*x-a,2*y-b,2*z-c).normalize(),r=.9
   const h=b*(halfHeight-r)+r*n.y,w=c*(halfWidth-r)+r*n.z
   // A little more loft toward the sitter. Both faces turn continuously
   // over the top and under the bottom, with no crossbar or center split.
   const loft=(x>0?1.35:.9)*(1-(h/halfHeight)**2)*(1-(w/halfWidth)**2)
   points.push(a*(2.85-r)+(r+loft)*n.x,h,w/1.2)
   uv.push(.5+.5*w/halfWidth,.5+.5*h/halfHeight)
  }
  ids.push(corners.get(key))
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(Array.from(grid.index.array,i=>ids[i]))
 g.computeVertexNormals()
 custom(g,597.3,centerZ,58.5,navySeat)
 category=previous
})()
 for(const z of [198,229])B(612,z,32,3,11,3,natePine)
 bedObstacle(613,213.5,39,35)
 category='Nate dresser'
 for(const z of [70,151])cratePanel(636,z,38,62)
 B(636,110.5,40,89,62,4,natePine);B(638,110.5,34,76,6,55,boardEdge)
 for(let j=0;j<4;j++){
  B(619,110.5,4,74,7+j*13.5,12.6,slats[j%3])
  for(const z of [88,133])bead(616,z,13+j*13.5,4.4,boardEdge)
 }
 bedObstacle(635,110,42,89)
 category='R36 loose period'
 // Keep the existing top keys from June29. Face west toward Nate's bed.
 soft(630,107,72.4,18,36,11.2,0x303032,.2)
 B(630,107,15.52,32,66,.9,0x171719)
 B(620.98,107,.57,33.6,67.3,10.2,0x141315)
 B(620.65,104.3,.25,26.82,67.94,8.85,0x260f14)
 for(let j=0;j<9;j++)B(632.1+j*.694,106,.37,25,77.94,.11,0x151516)
 B(629.37,106,2.34,28,77.94,.12,0x111214)
 for(let j=0;j<30;j++)B(629.88-j%5*.036,94+j*.82,j%5?.54:1.03,.104,78.04,.07,0xd6c2a5)
 B(629.37,110.07,2.09,.24,78.12,.08,0x9d421e)
 for(let i=0;i<11;i++)B(620.68,121,.31,3.62,68.61+i*.69,.27,0x403e3f)
 for(const [z,digit] of [[95,'abc'],[104.6,'abged'],[111.7,'afgcd']]){
  for(const key of 'abcdefg'){
   const [a,y,w,h]=({a:[0,3,4,.55],b:[2,1.5,.64,2.52],c:[2,-1.5,.64,2.52],d:[0,-3,4,.55],e:[-2,-1.5,.64,2.52],f:[-2,1.5,.64,2.52],g:[0,0,4,.55]})[key]
   B(620.45,z+a,.22,w,72.37+y-h/2,h,digit.includes(key)?0xfe3321:0x40181a)
  }
 }
 for(const y of [70.81,73.39])B(620.45,99.98,.24,.68,y,.55,0xfe3321)
 for(const x of [627,634])disc(x,124.51,70.75,2.18,1.14,0x141418)


}
// Painted display miniatures. Forward is local -X; the Galaxy class has
// a wider oval saucer and much shorter nacelles than the refit.
// Longitudinal stations run from 0 (bow) to 100 (stern), Y up, +Z port.
// Keep radii physical. The common plan scales X and Z independently later.
function enterpriseModel(x,z,y,D){
 const saved=category
 category='R36 loose Enterprise '+(D?'D':'A')
 const {sin,cos,PI,pow,abs,hypot}=Math,tau=2*PI
 const hull=D?0xb3c5cd:0xe4e4dc,panel=D?0xa3b8c2:0xd1d7d5,pearl=D?0xc6d4d8:0xf3f2eb
 const steel=D?0x7b98a4:0x889da2,slate=0x485966,ink=0x202f3a,red=0xb72522,blue=0x0f689e,
  cyan=0x53b3d6,gold=0xc39352,alloy=0xbbc2c3,base=0x172128,cream=0xe8d8ac
 const k=D?.189:.386,yaw=D?-1.36:.022,stand=D?49:50,parts=new Map()
 function part(c){
  if(!parts.has(c))parts.set(c,{v:[],f:[]})
  return parts.get(c)
 }
 function vertex(p,[a,b,d]){
  a-=stand
  return p.v.push((a*cos(yaw)+d*sin(yaw))*k*660/588,b*k,(d*cos(yaw)-a*sin(yaw))*k/.8)/3-1
 }
 function patch(c,points,back=false){
  const p=part(c),ids=points.map(q=>vertex(p,q))
  for(let i=2;i<ids.length;i++)p.f.push(ids[0],ids[back?i:i-1],ids[back?i-1:i])
 }
 // A section with a zero radius collapses to one pole. No duplicate seam.
 function skin(c,rows,n,point,back=false){
  const p=part(c)
  let prev
  for(const row of rows){
   const ring=[]
   for(let i=0;i<n;i++){
    const q=point(row,i*tau/n)
    if(i===1&&q.every((v,j)=>v===p.first[j]))break
    if(!i)p.first=q
    ring.push(vertex(p,q))
   }
   if(prev)for(let i=0;i<n;i++){
    const j=(i+1)%n,a=prev[i%prev.length],b=prev[j%prev.length],d=ring[i%ring.length],e=ring[j%ring.length]
    if(a!==b)p.f.push(a,back?d:b,back?b:d)
    if(d!==e)p.f.push(d,back?e:b,back?b:e)
   }
   prev=ring
  }
 }
 function oval(c,a,d,rows,n=32){
  skin(c,rows,n,([r,h,w=r],t)=>[a-r*cos(t),h,d+w*sin(t)])
 }
 const power=(v,n)=>Math.sign(v)*pow(abs(v)<1e-7?0:abs(v),n)
 function body(c,d,rows,ex=1,n=24){
  skin(c,rows,n,([a,b,h,w=h],t)=>[a,b+h*power(cos(t),ex),d+w*power(sin(t),ex)])
 }
 function bead(c,a,b,d,l,h,w,n=12){
  body(c,d,[-1,-.86,-.5,0,.5,.86,1].map(t=>[a+l*t,b,h*Math.sqrt(1-t*t),w*Math.sqrt(1-t*t)]),1,n)
 }
 // Swept spars, necks and engine fittings with rolled leading edges.
 function wing(c,rows){
  skin(c,rows,16,([a,b,d,l,w],t)=>[a+l*power(cos(t),.62),b,d+w*power(sin(t),.62)],true)
 }
 // Eight-sided curves and square terminals keep the pad printing legible
 // at oblique angles. A glyph is a set of pen paths on a 4 by 6 grid.
 const font={
  A:'0611243106 1545',C:'4110304105',D:'06003041453606',E:'40000646 0333',I:'0040 2026 0646',
  N:'06004640',P:'06003041423303',R:'06003041423303 2346',S:'4010011223344546360615',
  T:'0040 2026',U:'000516364540','0':'103041453616050110','1':'022026 0646','7':'004016',
  '-':'0333','.':'2526'
 }
 font.A='0611203146 1434'
 font.C='4130100105163645'
 font.S='413010010213334445361605'
 function inscription(str,w,h,at,c=ink){
  const advance=w/(str.length*K-1.8)
  function stroke(i,j,a,b,off){
   const q=hypot(b-j,a-i),u=.44*(b-j)/q,v=-.44*(a-i)/q
   const f=(r,t)=>at((off+r)*advance-w/2,(3-t)*h/6)
   patch(c,[f(i+u+.52*v,j+v-.52*u),f(a+u-.52*v,b+v+.52*u),f(a-u-.52*v,b-v+.52*u),f(i-u+.52*v,j-v-.52*u)],true)
  }
  ;[...str].forEach((g,i)=>{
   if(g===' ')return
   for(const path of font[g].split(' '))for(let j=2;j<path.length;j+=2)
    stroke(+path[j-2],+path[j-1],+path[j],+path[j+1],i*K)
  })
 }
 const K=5.8
 const mark=D?'NCC-1701-D':'NCC-1701-A'
 // Black oval plinth, bright inlay and a turned metal support with ferrules.
 const foot=D?14.8:15.8
 oval(base,stand,0,[[0,0],[foot-.65,0,9],[foot,.4,9.5],[foot,1.7,9.5],[foot-.42,2.1,9.15],[foot-1.9,2.53,8.25],[0,2.55]],48)
 oval(gold,stand,0,[[foot+.04,1.22,9.54],[foot+.04,1.47,9.54]],48)
 const seat=D?15.66:10.15
 oval(alloy,stand,0,[[1.5,2.47],[1.7,2.8],[1.63,3.52],[.9,4.17],[.89,seat-1.5],[1.6,seat-.95],[1.8,seat],[0,seat]],20)
 oval(base,stand,0,[[3,2.48],[2.95,2.87],[2.2,3.4],[1.4,3.69]],24)
 oval(gold,stand,0,[[1.07,4.35],[1.07,4.97]],20)
 // Primary hull. Explicit cambers above and below the belt of windows.
 const X=D?28.3:23.08,Z=D?36.37:X,H=D?29.85:24.65,N=96
 const crown=D?[[0,4.39],[.16,4.26],[.31,3.76],[.45,3.01],[.6,2.02],[.7,1.43],[.81,1.04],[.94,.83],[.99,.72]]:
  [[0,2.36],[.16,2.32],[.22,1.91],[.28,1.66],[.52,1.34],[.78,1],[.97,.73],[.993,.6]]
 const belly=D?[[0,-5.7],[.15,-5.56],[.32,-4.8],[.52,-3.35],[.71,-1.75],[.83,-1.14],[.99,-.76]]:
  [[0,-3.92],[.14,-3.76],[.29,-3.13],[.41,-2.66],[.65,-1.68],[.84,-.94],[.99,-.61]]
 const surface=(r,t,height)=>[X-X*r*cos(t),H+height,Z*r*sin(t)]
 function height(r,rows){
  for(let j=1;j<rows.length;j++){
   const [s,h]=rows[j-1],[e,g]=rows[j]
   if(r<=e)return h+(r-s)/(e-s)*(g-h)
  }
  return rows[rows.length-1][1]
 }
 const deck=(r,t,l=.045,lower=false)=>surface(r,t,height(r,lower?belly:crown)+(lower?-l:l))
 skin(hull,[...belly,[1,-.51],[1,.48],...crown.slice().reverse()],N,([r,h],t)=>surface(r,t,h))
 function band(c,r,s,l=.055,start=0,end=tau,n=N,lower=false){
  for(let j=0;j<n;j++){
   const a=start+(end-start)*j/n,b=start+(end-start)*(j+1)/n
   patch(c,[deck(s,a,l,lower),deck(s,b,l,lower),deck(r,b,l,lower),deck(r,a,l,lower)],lower)
  }
 }
 // Accents follow the radial seams of the molds, including the reverse side.
 const divisions=D?[.18,.26,.36,.46,.55,.65,.75,.84,.91,.976]:[.235,.31,.43,.55,.69,.82,.925,.975]
 for(let i=1;i<divisions.length;i++){
  const s=divisions[i],r=divisions[i-1]
  band(panel,s-.006,s,.065)
  const n=i<=3?48:96
  for(let j=0;j<n;j++){
   const a=j*tau/n,b=(j+1)*tau/n
   if((j*7+i*31)%11<5){
    const middle=r+.46*(s-r)
    const col=(i+j)%3?panel:pearl
    band(col,middle,s-.009,.038,a+.001,b-.001,96/n)
    band(col,r+.004,middle,.038,a+.002,(a+b)/2,1)
   }
   if(!(j%4))band(panel,r,s,.042,a,a+.004,1)
  }
 }
 const arc=(c,r,s,l,a,b,n)=>band(c,r,s,l,a,b,n)
 // Phaser strip on the Galaxy's leading arc, red pinstripe on the refit.
 if(D){
  arc(slate,.767,.806,.107,-2.52,2.52,82)
  arc(steel,.775,.798,.158,-2.52,2.52,82)
  band(slate,.668,.697,.077,-2.38,2.38,72,true)
  band(steel,.899,.905,.067)
 }else{
  band(red,.945,.951,.079)
  band(steel,.959,.967,.082)
  band(steel,.294,.31,.081)
  band(steel,.42,.439,.078,0,tau,N,true)
 }
 // Windows are transfers on the rim, with lit and unlit panes on both sides.
 for(let i=0;i<N;i++){
  const a=tau*i/N
  for(let j=0;j<2;j++)if((i+j*5)%7!==2&&i%12){
   const u=a+(j*.38+.105)*tau/N,v=u+(D?.011:.015)
   const h=D?.204:.26
   patch((2*i+j)%9?ink:cream,[surface(1.002,u,-h),surface(1.002,v,-h),surface(1.002,v,h),surface(1.002,u,h)])
  }
 }
 for(const r of (D?[.339,.428,.499,.56,.686,.857,.931]:[.372,.88])){
  for(let i=0;i<N;i++){
   const a=i*tau/N
   if(!i||i%6===3||((a<.61||a>tau-.61)&&r<.77)||Math.abs(a-PI)<.34)continue
   if(D&&i%6===1)band(cream,r-.014,r+.019,.091,a-.018,a+.018,1)
   else if(D||r<.4||i%4===0)for(const q of [-.012,.012])
    band((i*3+Math.round(100*r))%11?slate:ink,r-.014,r+.012,.097,a+q-.006,a+q+.006,1)
  }
 }
 const registry=(name,r,w,h)=>inscription(name,w,h,(u,v)=>deck(r-v/X,u/(r*Z),.143))
 registry(mark,D?.651:.705,D?24:21,D?2.37:2.09)
 registry('U.S.S. ENTERPRISE',D?.526:.573,D?16:14,D?.92:.84)
 for(const s of [-1,1]){
  bead(s===1?red:0x338a72,X,H+.75,Z*.991*s,.46,.26,.34)
  for(const a of [.76,1.85,2.42]){
   const t=a*s,r=D?.88:.845
   if(!D)band(steel,r-.04,r+.009,.105,t-.052,t+.052,2)
   bead(gold,...deck(r,t,.13),.33,.22,.32,8)
  }
 }
 // Axial dishes, domed windows and their concentric bezels.
 function port(a,b,d,r,w,c,depth=.14){
  body(c,d,[[a-depth,b,0],[a-depth*.75,b,.78*r,.78*w],[a,b,r,w],[a+depth,b,r,w],[a+depth,b,0]],1,32)
 }
 function flank(c,s,d,a,b,l,h){
  patch(c,[[a,b,d],[a+l,b,d],[a+l,b+h,d],[a,b+h,d]],s<0)
 }
 if(D){
  // Saucer spine steps back to the number one shuttlebay.
  body(panel,0,[[21,33.87,0],[24,33.8,.86,4],[28,33.82,.99,4.75],[33,33.65,1,4.88],
   [40,32.77,1.28,4.58],[45,31.97,1.32,3.66],[46,31.79,1.14,3.24],[46,31.79,0]],.72)
  body(hull,0,[[28,34.2,0],[32,34.2,.82,2.51],[37,33.7,.94,3.04],[41,33.4,.57,2.94],
   [45.92,32.74,.46,2.88],[46.21,32.54,.41,2.7],[46.21,32.54,0]],.5)
  body(slate,0,[[46.16,32.39,.48,2.5],[46.28,32.39,.48,2.5],[46.28,32.39,0]],.4)
  oval(steel,27,0,[[4.64,34.15,3.52],[4.15,34.89,3.09],[2.91,35.12,2.17],[0,35.15]])
  oval(pearl,27,0,[[3.32,34.91,2.39],[2.89,35.45,1.97],[1.4,35.57,1.17],[0,35.66]])
  bead(alloy,26.88,35.61,0,1.39,.65,1.22)
  oval(steel,X,0,[[0,23.77],[2.97,23.95],[3.93,24.48]])
  oval(pearl,X,0,[[0,23.28],[1.53,23.64],[1.95,23.91]])
  // The broad curved neck flares into both hulls behind the deflector.
  wing(panel,[[51,19,0,10.8,3.71],[53,21,0,10.59,4.11],[53.44,23,0,8.53,4.46],[51.9,25,0,7.63,4.21],
   [49,26.52,0,8.31,4.02],[45,28.35,0,10.2,5.96],[43,30,0,10.42,7.63]])
  body(hull,0,[[35.4,19.9,0],[35.8,19.9,2.62,4.45],[37,19.88,3.75,5.36],[41,19.72,4.31,6.4],
   [47,19.59,4.58,6.74],[54,19.45,4.35,6.46],[60,19.68,3.83,5.81],[67,20.05,3.16,4.85],
   [74,20.2,2.37,3.37],[80,20,1.26,1.53],[81.51,20,0]],1,32)
  for(const [a,r,w,c] of [[35.82,3.14,4.8,steel],[35.59,2.75,4.37,gold],[35.33,2.24,3.94,ink],[35.13,1.78,3.5,blue],
    [34.96,1.1,2.37,cyan],[34.72,.62,1.47,blue]])port(a,19.86,0,r,w,c,.225)
  // Forward photon tube and center impulse deck, just aft of the saucer.
  port(44.7,24.59,0,.7,1.88,ink)
  body(steel,0,[[53.11,29.96,0],[54,29.65,1.4,3.4],[57.8,29.01,1.04,2.83],[57.8,29.01,0]],.57)
  body(red,0,[[57.69,29.01,.63,2.17],[58.15,29.01,.65,2.28],[58.15,29.01,0]],.55)
  for(const s of [-1,1]){
   const d=s*19.27
   // Shoulder impulse grilles on the rear edge of the saucer.
   body(slate,16*s,[[50.33,30.13,0],[51.5,30.04,1.16,3.14],[53.65,29.99,.99,2.91],[53.65,29.99,0]],.51)
   body(red,16*s,[[53.55,30,.61,2.24],[53.96,30,.61,2.24],[53.96,30,0]],.4)
   // Paired gull-wing struts sweep outward below the blue grilles.
   wing(hull,[[66.17,19.25,2.6*s,6.95,2.02],[67.1,18.91,6.64*s,6.13,2.15],[68.72,18.72,10.3*s,5.23,2],
    [71.08,19.15,14.23*s,4.74,1.73],[73,20.03,16.94*s,4.2,1.4],[74.26,21.17,18.37*s,4.07,1.41],[75,22.22,d,3.66,1.33]])
   // Lower support plate, blue field coils and a separate dorsal fairing.
   body(panel,d,[[57.91,23.26,0],[59.07,23.07,1.49,2.67],[62.45,22.76,1.98,3.3],[69,22.45,1.93,3.48],
    [77,22.46,1.8,3.34],[88,22.65,1.51,2.68],[96,22.96,1.04,1.64],[99.5,23.34,.65,.81],[100,23.43,0]],.68)
   body(blue,d,[[61,23.68,0],[63,23.62,1.04,3.6],[70,23.61,1.11,3.62],[81,23.62,.97,3.24],
    [90,23.64,.81,2.61],[97,23.71,.59,1.54],[99.35,23.84,.17,.52],[99.4,23.84,0]],.5)
   body(hull,d,[[58.4,24.22,0],[60.1,24.82,1.66,3.1],[63,25.06,1.69,3.72],[67.8,25.15,1.46,3.89],
    [76.1,25,1.04,3.64],[87,24.89,.77,2.97],[96,24.59,.55,1.93],[99.77,23.87,.35,.72],[100,23.58,0]],.62)
   body(steel,d,[[58.7,23.99,2.47,3.31],[60,24,2.76,3.62],[61.6,24.07,2.71,3.73],[63,24.16,2.3,3.75]],.79)
   body(red,d,[[55.8,24,0],[56.08,24,1.11,1.63],[56.85,24,1.95,2.59],[58.46,24,2.32,3.1],[60.27,24,2.27,3.11],
    [61.22,24,0]],.9)
   for(const [u,v,w] of [[63,70,3.62],[70,81,3.63],[81,90,3.26],[90,97,2.63]]){
    const tip=({70:3.63,81:3.26,90:2.63,97:1.56})[v]
    for(const side of [-1,1]){
     const a=d+side*(w+.04),b=d+side*(tip+.04)
     patch(cyan,[[u,23.63,a],[v,23.63,b],[v,23.9,b],[u,23.9,a]],side<0)
    }
   }
   body(steel,d,[[61.26,26.48,0],[63.71,26.39,.62,1.34],[67.06,26.39,.48,1.39],[69.38,26.21,0]],.68,12)
   for(let j=0;j<5;j++)bead(ink,63.68+j*.68,26.98-j*.033,d,.17,.129,1.17,8)
   body(red,d,[[71,26.08,0],[73,26.05,.48,.8],[76,26,.22,.73],[78,25.93,0]],.6,12)
   for(const [a,h,r] of [[42,20,6.51],[48,19.8,6.74],[54,19.9,6.47],[61,20.2,5.7]]){
    for(let j=0;j<4;j++)flank(ink,s,s*(r+.085),a+j*.82,h,.4,.29)
   }
  }
 }else{
  // Refit bridge, translucent dome, sensor platform and lower planetary sensor.
  oval(steel,X,0,[[5.43,26.35],[5.32,26.77],[4.99,27.01],[0,27.02]])
  oval(hull,23.53,0,[[4.63,26.95,4.17],[4.44,27.51,3.92],[3.44,27.86,2.87],[0,28.04]])
  oval(slate,23,0,[[2.45,27.85,1.93],[2.37,28.23,1.8],[0,28.3]])
  oval(pearl,23,0,[[2.15,28.13,1.81],[1.92,28.71,1.57],[.89,28.92],[0,29]])
  bead(alloy,23,28.87,0,1,.45,1)
  oval(steel,X,0,[[0,20.02],[2,20.16],[3.5,20.42],[4,20.96]])
  bead(pearl,X,20.37,0,2.33,1.14,2.33)
  // Impulse crystal and the two shutters at the trailing edge.
  body(panel,0,[[36.64,25.6,0],[38.4,25.86,1.04,3.26],[42.06,25.58,1.55,4.72],[46.67,25.14,1.37,4.61],[46.67,25.14,0]],.48)
  oval(slate,41.5,0,[[2.17,26.95],[1.94,27.3],[0,27.3]])
  bead(blue,41.5,27.24,0,1.65,.69,1.65)
  // Raked dorsal interconnect and torpedo room.
  wing(panel,[[48,16.8,0,6.35,1.56],[46.2,19.9,0,6.25,1.55],[42.42,22.5,0,6.05,1.61],[39.41,24.42,0,6.59,2.29]])
  body(steel,0,[[38.8,19.62,0],[39.1,19.62,1.02,1.69],[48.41,19.66,1.23,2.56],[54,19.12,.8,1.92],[54.67,18.93,0]],.54)
  body(hull,0,[[35.66,14.46,0],[35.7,14.46,3.85,4.07],[36.49,14.42,4.59,4.81],[41,14.33,5.25,5.49],
   [47,14.26,5.38,5.61],[54,14.25,5.04,5.02],[61,14.77,4.05,4.11],[67,15.92,3.06,3.6],[71,16.54,2.51,3.39],
   [73.2,16.64,1.86,3.17],[73.2,16.64,0]],1,32)
  // Dish and recess with layered rings, a central emitter and six ribs.
  for(const [a,r,c] of [[35.91,4.3,panel],[35.55,3.92,steel],[35.27,3.5,ink],[35.03,3.26,blue],[34.77,2.89,cyan],
   [34.48,2.58,blue],[34.23,1.71,cyan],[34,.91,pearl]])port(a,14.46,0,r,r,c,.29)
  for(const a of [36.81,37.77,38.67,39.51]){
   const r=4.71+.15*(a-36.49)
   body(steel,0,[[a,14.41,r,r+.2],[a+.24,14.41,r+.036,r+.24]],1,32)
  }
  // Stern hangar doors.
  body(slate,0,[[73.08,16.41,1.77,2.91],[73.41,16.41,1.73,2.79],[73.41,16.41,0]],.5)
  for(const s of [-1,1]){
   port(38.89,19.61,s*.78,.53,.6,ink)
   body(red,s*2.27,[[46.62,25.2,.74,1.92],[46.91,25.2,.74,1.86],[46.91,25.2,0]],.4,12)
   for(let j=0;j<4;j++)flank(slate,s,s*1.74,41.39+1.14*j,21.5,.43,.42)
   const d=s*14.98
   wing(hull,[[54.61,15.17,2.53*s,4.69,1.24],[56.29,16.81,4.14*s,4.24,.83],[61.46,21.77,9.23*s,3.37,.68],
    [66.52,27.68,14.69*s,2.89,.82],[67,28.44,d,3.31,1.38]])
   wing(steel,[[54.36,16.84,5.18*s,1.35,.24],[59.8,21.96,10.06*s,1.04,.23],[64.94,27.83,15.49*s,.73,.24]])
   // Flattened refit nacelles, with a stepped black intake, dorsal fins,
   // dark louvers over blue inboard grilles and a narrow red pennant.
   body(hull,d,[[49.17,30.58,0],[49.26,30.58,2.73,2.05],[50.8,30.68,3.14,2.43],[55.8,30.69,3.14,2.43],
    [57.42,30.65,2.94,2.3],[64.2,30.65,2.84,2.25],[75,30.67,2.8,2.17],[91.7,30.75,2.42,1.87],
    [96.86,31,2.14,1.73],[99.97,31.35,1.14,1.51],[100,31.35,0]],.49)
   body(steel,d,[[48.91,30.61,2.61,2],[49.26,30.61,2.81,2.19],[50.68,30.7,3.21,2.46]],.49)
   body(ink,d,[[48.56,30.57,0],[48.61,30.57,2.35,1.81],[49.01,30.57,2.61,2.06],[49.01,30.57,0]],.47)
   for(let j=0;j<5;j++)bead(alloy,48.55,29+j*.77,d,.2,.17,1.59,8)
   body(steel,d,[[50.4,33.45,0],[51.34,33.58,.56,1.73],[55.5,33.63,.45,1.64],[57.93,33.31,0]],.48,16)
   for(let j=0;j<6;j++)bead(ink,51.73+j*.71,34.06,d,.193,.145,1.48,8)
   wing(panel,[[90,32.32,d,8.8,1.42],[91.51,33.54,d,6.95,1.17],[95.05,34.85,d,3.21,.73],[95.05,34.95,d,0,0]])
   for(const side of [-1,1]){
    const inside=s!==side
    const edge=a=>d+side*(2.315-.0118*(a-59))
    function stripe(c,a,b,h,w,off=0){
     const point=(x,v)=>[x,v,edge(x)+side*off]
     patch(c,[point(a,h),point(b,h),point(b,h+w),point(a,h+w)],side<0)
    }
    stripe(inside?blue:slate,58,94,30.74,inside?1.73:1.24,.05)
    stripe(inside?cyan:ink,58.18,93.87,31.04,inside?.67:.53,.105)
    for(let j=0;j<28;j++)stripe(steel,58.31+j*1.28,58.49+j*1.28,30.75,1.18,.151)
    stripe(red,60.6,90.46,29.84,.37,.084)
    stripe(gold,60.6,90.46,29.54,.137,.084)
    stripe(slate,54.66,56.59,29.16,2.96,.157)
    stripe(red,54.82,56.4,29.35,1.2,.197)
   }
   // Symmetric red hull pennants, portholes and small ship registries.
   for(let j=0;j<12;j++)flank(j===3?cream:ink,s,s*(5.47+.07*Math.min(j,4)-.09*Math.max(j-6,0)),40.55+j*1.12,15.55,.48,.39)
   for(let j=0;j<18;j++){
    const a=43+j*.87,b=5.76-.022*abs(a-46)-.089*Math.max(a-50,0)
    flank(red,s,s*b,a,13.55,.878,.43)
   }
   inscription(mark,8.41,.84,(u,v)=>[46.67+u*s,14.79+v,s*5.73])
  }
 }
 for(const [c,p] of parts){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p.v,3))
  g.setIndex(p.f)
  g.computeVertexNormals()
  custom(g,x,z,y,c)
 }
 category=saved
}

function nateCollection(){
 category='Hutch books'
 const covers=[0x8b3641,0x25536a,0xb39554,0x395574,0x61795d,0xccc09b]
 for(let i=0;i<16;i++){
  const z=170+i*3.55,h=15+i*7%10,c=covers[i%6]
  B(646,z,14,3.4,117,h,c)
  B(646,z,13,2.8,117+h-.15,.22,0xeee0bc)
  for(const y of [120,114+h])B(638.9,z,.25,2.7,y,.55,brass)
 }
 for(let i=0;i<4;i++){
  B(646,242,15,21,117+i*3,2.9,covers[4-i]).rotation.y=Math.sin(i)*.08
  B(646,242,14,21.2,117.4+i*3,2.1,ivory).rotation.y=Math.sin(i)*.08
 }
 category='Nate books'
 const jackets=[0x8b3641,0x25536a,0xb39554,0x395574,0x61795d,0xccc09b]
 B(580,14,61,16,44,21,navySeat)
 for(let i=0;i<19;i++){
  const a=552+i*3.1
  B(a,16,2.9,14,45,19,0xe7d5ac)
  B(a,23,2.9,.65,47,15,0x474d61)
  for(const y of [48,55,59])B(a,23.45,2,.32,y,.4,0xd6ad61)
 }
 for(let i=0;i<9;i++){
  const h=13+(7*i)%11,a=614+i*3.25
  B(a,16,3.05,15,44,h,jackets[i%6])
  B(a,23.7,2.2,.46,44+h-4,2,ivory)
 }
 for(let i=0;i<5;i++)B(623,16,23,16,102+2.8*i,2.6,jackets[i])
 category='Shelf toys'
 for(const [x,y,c] of [[562,73,0xa96e45],[582,73,0xe4c89d],[609,131,0xc59c76]]){
  function fur(a,b,h,w,d,t,color){
   const m=custom(plushShape,x+a,16+b,y+h,color);m.scale.set(w,d,t)
  }
  fur(0,0,7,5.8,7,5,c);fur(0,0,16,6.3,5.8,5.6,c)
  for(const sign of [-1,1]){
   fur(sign*4,0,21,2.5,2.4,2,c);fur(sign*6,1,9,2.5,4,2.5,c)
   fur(sign*3.6,4,3,3,3,3.6,c);fur(sign*2.4,5,17,.68,.81,.7,jet)
  }
  fur(0,5,14.5,3.5,2.6,2,ivory);fur(0,7,15.4,1,.85,.85,jet)
 }
 category='RC car'
 soft(610,17,79,26,11,5,0xbc3026,.25)
 soft(611,17,83,14,10,6,0x2e3944,.4)
 B(611,17,10,9,85,1.4,0xda4023)
 B(621,17,2,13,83,1,jet)
 for(const a of [601,619])for(const b of [11,23]){
  rod([a,77,b-2],[a,77,b+2],4,jet)
  rod([a,77,b-2.15],[a,77,b+2.15],2,steel)
 }
 B(632,17,10,5,73,11,jet)
 for(const a of [629,635])bead(a,20,80,2.7,steel)
 rod([632,84,17],[629,96,17],.38,chrome)
 category='World globe'
 disc(567,17,131,9,1.8,walnut,10)
 disc(567,17,132,1.4,4,brass)
 custom(new T.TorusGeometry(13.6,.54,7,40),567,17,147,brass)
 const globe=custom(new T.SphereGeometry(11.8,36,24),567,17,147,globeMap)
 globe.scale.set(1.12,1,1.25);globe.rotation.set(0,-1.08,.36)
 for(const a of [627,633,639])B(a,14,5,14,131,15,jackets[(a-627)/6])
 enterpriseModel(579,17,102,false)
 enterpriseModel(620,186,57.26,true)
}
const souvenirPack=0x194981
function writingPad(){
 category='Desk blotter'
 // Leatherette edging with a replaceable writing pad under both end pockets.
 B(624,213.5,39,80,56.55,.45,0x213751)
 B(624,213.5,36,73,57,.26,0xe4e2d3)
 for(const z of [178,249]){
  B(624,z,38,8,57,.56,0x263f62)
  for(const a of [-1,1])B(624,z+a*3,36,.18,57.56,.06,0xb5a47d)
 }
 category='Souvenir pens'
 // Preserve the photographed label, barrel graphics and dates on the angled case.
 const g=new T.BufferGeometry()
 const w=6.6,h=11.8
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,-w,0,0,w,0,h,w,0,h,-w],3))
 g.setAttribute('uv',new T.Float32BufferAttribute([.057,.05,.956,.077,.932,.884,.026,.863],2))
 g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals()
 const front=custom(g,647,216,56.65,souvenirPack)
 front.rotation.z=-.255
 const backing=B(649.49,216,1.95,13.35,56.2,11.86,0xb6c1c0)
 backing.rotation.z=-.255
 for(const z of [209.33,222.67])B(648.6,z,.43,.2,56.46,11.84,0xe4e8df).rotation.z=-.255
 B(650.6,216,.42,6.3,67.91,1.5,0xcbd4cd).rotation.z=-.255
 B(650.2,216,.23,3.5,68.53,.45,0x92765a)
}

function bedroomFan(a,b){
 disc(a,b,161,8,7,trim);disc(a,b,149,2,12,nickel)
 disc(a,b,139,13,11,trim);disc(a,b,138,13.5,1.3,ivory)
 for(let i=0;i<5;i++)orient(a,b,i*Math.PI*.4+.08,()=>{
  B(14,0,16,4,140,2,trim)
  soft(34,0,141,35,11,1.4,trim,.32)
 })
 disc(a,b,133,7,6,ivory)
 for(let i=0;i<3;i++)orient(a,b,i*2*Math.PI/3,()=>{
  rod([0,136,0],[8,132,0],1.6,trim)
// Shared fitting on each of the three arms. Fluted shade has a return
// wall, rolled lip and open lower end. Keep the fan motor and arms.
;(()=>{
 const previous=category
 category='R36 fixed kids'
 const rim=[[2.45,8.88],[2.92,8.69],[3.22,8.4],[3.23,7.94],[3.02,7.62],[3.02,6.89],[3.4,5.36],[4.5,3.65],[5.17,2.07],[5.42,1.12],[5.87,.67],[5.96,.39],[5.82,.11],[5.56,.1],[5.31,.3],[5.08,1.12],[4.88,2],[4.17,3.55],[3.06,5.27],[2.64,6.78],[2.6,7.51],[2.45,8.88]]
 const shade=bedFabric(10.75,0,122.17,72,rim.length-1,(u,t)=>{
  const a=u*2*Math.PI,[r,y]=rim[Math.round(t*(rim.length-1))]
  const wave=Math.cos(12*a),q=r+wave*(.11+.11*Math.exp(-y))
  return [q*Math.sin(a),y+.31*wave*Math.exp(-y),q*Math.cos(a)]
 },0x36b805)
 shade.rotation.z=.32
 const ring=(h,r,k,c)=>disc(10.75-(h+k*.5)*Math.sin(.32),0,122.17+(h+k*.5)*Math.cos(.32)-k/2,r,k,c).rotation.z=.32
 ring(8.16,3.32,1.51,ivory)
 ring(8.29,3.44,.31,brass)
 ring(9.41,2.57,1.87,trim)
 ring(9.81,2.71,.51,brass)
 ring(6,1.42,2.59,nickel)
 turnedLeg(10.75,0,122.17,[[0,-2.25],[1,-2.09],[2.01,-1.42],[2.49,-.37],[2.51,.92],[2,2.47],[1.21,3.9],[1.14,6.22],[0,6.22]],0xfff1cf).rotation.z=.32
 category=previous
})()
 })
 B(a,b,.42,.42,109,25,brass);bead(a,b,108,2,oak)
}

// Photo 46 looks southwest. Keep bedroom elevations relative to its own floor.
const quiltCloth=0xd2a9ac,skirtRose=0xb75875,rockerOrange=0xb75021,mahogany=0x55291e
function bedroomLevel(fn){
 const first=scene.children.length
 fn()
 for(const o of scene.children.slice(first))o.position.y+=U
}
function bedObstacle(x,z,w,d,h=85){
 obstacles.push([x-w/2,z-d/2,x+w/2,z+d/2,U,U+h])
}
function bedFabric(x,z,y,cols,rows,fn,color){
 const v=[],uv=[],idx=[]
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const u=i/cols,t=j/rows,k=v.length/3
  v.push(...fn(u,t));uv.push(u,1-t)
  if(i*j)idx.push(k-cols-2,k-1,k,k-cols-2,k,k-cols-1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 const m=custom(g,x,z,y,color);m.material.side=T.DoubleSide
 return m
}
function bedroomShell(){
 category='R36 fixed primary'
 for(const [x,z,angle] of [[146,560,0],[0,236,-Math.PI/2]]){
  orient(x,z,angle,()=>{
   for(let i=0;i<42;i++)B(0,-10,69,2.7,45+i*2.22,.37,ivory).rotation.x=.72
   for(const a of [-28,28])B(a,-11.5,.6,.7,45,94,ivory)
   B(0,-10,71,4,43,2,trim)
   bedFabric(0,-14,0,130,10,(u,t)=>{
    const end=Math.pow(Math.max(0,Math.abs(2*u-1)-.44)/.56,1.1)
    const wave=Math.sin(40*Math.PI*u)
    return [(u-.5)*88,149-t*(28+39*end)+wave*.7,wave*(1.2+t)+.42*(1-t)*Math.sin(u*268+t*.53)]
   },0x36b205)
   bedFabric(0,-16.9,0,224,10,(u,t)=>{
    const wave=Math.sin(u*81*Math.PI+.8*Math.sin(43*u))
    return [87*(u-.5),151-11*t+.59*wave*(1-t),t>.51?-.61*Math.sin(6*t-3)+.18*wave:wave*(1.36-t)]
   },0x36b205)
  })
 }
 // Bedroom leaf rests north. Closet leaves open out toward the adjacent windows.
 utilityDoor('Bedroom entry door',264,191,52,-1)
 // Large walk-in. Use a rigid open leaf in physical units. Its hinge and
// knob straddle the change in north/south plan scale at plan z = 210.
{
 const start=scene.children.length
 category='Large closet door'
 const east=a=>a*588/660, south=b=>b<=210?.8*b:168+1.2*(b-210)
 const opening=east(67-2*4.9), width=opening-1
 const cx=east(38.4)+1.3, hinge=south(181.5)+.65, end=hinge+width
 const half=1.24, edge=6.5, centre=4.4, mid=hinge+width/2, latch=end-4.35
 const handle=62, low=1, high=138
 const wood=(a,b,y,h)=>B(cx,(a+b)/2,2*half,b-a,y,h,trim)
 // Continuous stiles, the lock rail and six raised panels on both faces.
 wood(hinge,hinge+edge,low,high-low)
 wood(end-edge,end,low,high-low)
 for(const [a,b] of [[low,11],[54,66],[106,115],[131,high]])wood(hinge+edge,end-edge,a,b-a)
 for(const [y,top] of [[11,54],[66,106],[115,131]]){
  wood(mid-centre/2,mid+centre/2,y,top-y)
  for(const [left,right] of [[hinge+edge,mid-centre/2],[mid+centre/2,end-edge]]){
   const w=right-left,h=top-y
   for(const sign of [-1,1]){
    const v=[],idx=[]
    const add=(a,b,c)=>sign>0?idx.push(a,c,b):idx.push(a,b,c)
    for(const [inset,reveal] of [[0,half],[.38,half],[.65,1.05],[.83,1.05],[1.15,.66],[1.51,.66],[2.36,1.16]]){
     const k=v.length/3,d=sign*reveal,t=inset
     v.push(d,t,t,d,t,w-t,d,h-t,w-t,d,h-t,t)
     if(k)for(let j=0;j<4;j++){
      const l=k+j,r=k+(j+1)%4
      add(l-4,r-4,r);add(l-4,r,l)
     }
    }
    add(24,25,26);add(24,26,27)
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx)
    g.computeVertexNormals();custom(g,cx,left,y,ivory)
   }
  }
 }
 // Round brass escutcheons, necks and knobs. Local axis is normal to the face.
 for(const sign of [-1,1]){
  const axis=(d0,d1,radius)=>rod([cx+sign*d0,handle,latch],[cx+sign*d1,handle,latch],radius,brass)
  axis(half-.025,1.53,2.32);axis(1.53,1.74,2.1);axis(1.74,3.95,.91)
  axis(2.12,2.44,1.16)
  soft(cx+sign*4.51,latch,handle,3.67,4.14,4.14,brass,.9)
 }
 // Strike edge and hinge knuckles. The wall casing ends at south(181.5).
 B(cx,end+.04,1.74,.12,handle-1.98,3.96,brass)
 soft(cx,end+.16,handle,1.14,.58,1.54,brass,.68)
 for(const y of [16,70,124]){
  B(cx-1.28,hinge+.99,.18,2.54,y-2.92,5.84,brass)
  B(cx-2.45,hinge-.58,2.35,.18,y-2.92,5.84,brass)
  rod([cx-1.48,y-3.1,hinge-.16],[cx-1.48,y+3.1,hinge-.16],.47,brass)
  for(const t of [-2.88,-.96,.96,2.88])disc(cx-1.48,hinge-.16,y+t-.07,.5,.14,brass)
 }
 for(const m of scene.children.slice(start))m.userData.physicalLeaf=true
 // move() consumes plan bounds. Convert both ends back independently.
 blocks.push([(cx-half)*660/588,hinge/.8,(cx+half)*660/588,210+(end-168)/1.2,U+low,U+high])
}

 utilityDoor('Small closet door',257,515,62,-1)
 for(const [x,z,w,d] of [[264,191,52,5],[257,515,62,5]])
  blocks.push([x-w/2,z-d/2,x+w/2,z+d/2,U,U+138])
 category='Closet rails'
 for(const [x,z,w] of [[69,30,128],[330,438,65]]){
  B(x,z,w,36,119,2,ivory)
  B(x,z,w,2,109,2,nickel)
  blocks.push([x-w/2,z-17,x+w/2,z+17,U,U+121])
 }
 // Return along both side walls, leaving the aisle open to the doorway.
 for(const x of [22,116]){
  B(x,107.5,34,119,119,2,ivory);B(x,107.5,2,119,109,2,nickel)
  blocks.push([x-17,48,x+17,167,U,U+121])
 }
 // Photo 46. Round enamel can, five pitched blades and four deep shades.
 category='R36 fixed period'
 ;(()=>{
 const white=0xf3efe4,lip=0xd8d5cc,stem=0x423a35
 const spin=points=>new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),28)
 function put(g,c,a=0){
  custom(g.rotateY(a).scale(660/588,1,1/1.2),146,369,0,c)
 }
 put(spin([[0,150],[1.1,150],[1.1,162],[3.8,162],[5.2,164],[6.2,166.6],[6.2,168],[0,168]]),white)
 for(const y of [151,161])put(new T.CylinderGeometry(1.74,1.74,1.8,20).translate(0,y,0),stem)
 put(spin([[0,132],[4.1,132],[4.6,132.4],[4.6,137],[4.1,137.3],[5,139],[9,139.5],
  [10.6,140.1],[11.2,141.3],[11.3,146.8],[10.9,148],[9,149],[3,150],[0,150]]),white)
 for(let i=0;i<42;i++)put(new T.BoxGeometry(2,.29,.36).rotateZ(.17).translate(8,139.4,0),0x807e74,i*Math.PI/21)
 for(let i=0;i<5;i++){
  const a=.32+i*2*Math.PI/5
  const g=soft(146,369,0,35,10.3,.87,white,.28).geometry
  g.rotateX(.14).translate(33.5,137.98,0).rotateY(a).scale(660/588,1,1/1.2)
  for(const s of [-1,1]){
   const path=new T.CatmullRomCurve3([[4.5,139.4,0],[8.8,137.4,s],[14,137.1,s*1.55],[19,137.25-s*.31,s*2.3]].map(v=>new T.Vector3(...v)))
   put(new T.TubeGeometry(path,10,.57,7),white,a)
   put(new T.CylinderGeometry(.79,.88,.47,12).translate(19,137.32-s*.31,s*2.3),lip,a)
  }
 }
 for(let i=0;i<4;i++){
  const a=.41+i*Math.PI/2
  put(new T.CylinderGeometry(.76,.76,4.2,12).rotateZ(1.53).translate(5.44,133.7,0),white,a)
  const fit=(g,c)=>put(g.rotateZ(.43).translate(7,133.7,0),c,a)
  fit(spin([[0,-4],[2.63,-4],[2.99,-9.2],[3.53,-10.2],[3.56,-10.35],[3.95,-10.35],
   [3.98,-10],[3.86,-8.3],[3.48,-8],[3.23,-2.7],[3,-1.61],[2.2,-.55],[1,.15],[0,.19]]),white)
  fit(new T.CylinderGeometry(3.56,3.56,.18,28).translate(0,-8.1,0),lip)
  fit(new T.SphereGeometry(2.6,18,12).translate(0,-8.55,0),ivory)
 }
 for(const [x,y] of [[2,105],[-2,118]]){
  put(new T.CylinderGeometry(.106,.106,133-y,8).translate(x,(133+y)/2,0),x<0?brass:lip)
  put(spin([[0,-1],[.72,-.75],[.86,0],[.38,2],[0,2]]).translate(x,y,0),x<0?oak:brass)
 }
 })()


}
function queenBed(){
 category='R36 loose primary'
 // 140 x 105 scene units after the two plan scale factors (80 x 60 inches).
 const z=393
 const cherryPolish=0x36b204
 for(const x of [10,174])for(const s of [-1,1]){
  const a=z+s*45.7
  turnedLeg(x,a,0,[[0,0],[2.3,0],[3,2],[2.7,5],[2,7],[3.6,10],[4,14],[3,17],[3,44],[3.7,46],[3,48],[2.2,50],[3.6,54],[3.9,60],[2,71],[1.35,82],[2.6,84],[1.55,86],[1.4,108],[2.2,109],[2.3,110],[1.35,111],[1.35,112],[2.3,113],[2.6,114],[2.4,115],[1.1,116],[1.25,117],[.6,118],[0,118.5]],cherryPolish).geometry.scale(.89,1,.69)
  B(x,a,7,5.6,18,26,cherryPolish)
  if(x>100)bead(x+3.6,a,28,1.7,brass)
 }
 for(const s of [-1,1])B(92,z+s*40,163,3,16,12,mahogany)
 B(174,z,5,91,13,12,cherryPolish);B(10,z,5,91,17,47,mahogany)
 soft(91,z,36,157,87,21,ivory,.17)
 // Full-width cover with a bound drop, pieced cases and gathered dust ruffle.
 const {sin,cos,PI,tanh,abs,max}=Math
 const roseFabric=0x36b205
 mats[quiltCloth]??=new T.MeshLambertMaterial({color:quiltCloth})
 mats[silk]??=new T.MeshLambertMaterial({color:silk})
 function hem(n,fn,c,r=.26){
  wire(Array.from({length:n+1},(_,i)=>fn(i/n)),r,c)
 }
 for(const side of [-1,0,1]){
  const cycles=side?35:26
  bedFabric(side?92:168,z,0,cycles*7,13,(u,t)=>{
   const phase=u*cycles*2*PI+.62*sin(73*u+t)+.52*t*sin(83*u)+.22*cos(u*47)
   const fold=(1.32*sin(phase)+.34*sin(2*phase)+.75*cos(32*u+.6*t))*(1.12-.73*t)
   const h=.94+30.8*t+.48*fold+.35*cos(24*u)
   return side?[(u-.5)*158,h,side*(44.7+fold)]:[fold,h,86*(u-.5)]
  },roseFabric)
 }
 soft(91,z,47,157,84,5,0xe8c373,.18)
 function cover(u,t){
  const a=u*175-79,b=(t-.5)*120
  const dx=max(0,a-77),dz=max(0,abs(b)-41)
  const fold=.34*sin(a*.32+b*.14)+.22*cos(b*.49)+.16*sin(a*.66+b*.26)
  const ripple=.54*sin(a*1.26+b*.18)+.25*sin(a*2.05)+.37*cos(a*.41)
  return [91+a-dx+3.2*tanh(dx/4)+.035*dx*sin(.91*b),
   51.4-Math.hypot(dx*.89,dz*1.13)+fold,
   z+b+Math.sign(b)*(5.9*tanh(dz/4)-dz+ripple*dz*.043)]
 }
 bedFabric(0,z,0,156,100,(u,t)=>{const [x,y,q]=cover(u,t);return [x,y,q-z]},0x36b201)
 for(const t of [0,1])hem(156,u=>cover(u,t),0x838365)
 hem(100,t=>cover(1,t),0x838365)
 for(const s of [-1,1]){
  const p=z+s*21.35
  soft(24,p,62,17,43,30,0xa5b9b3,.49).rotation.z=.45
  soft(33,p,63,12,41,29,0xe0cfba,.5).rotation.z=.4
  function sham(u,t){
   const full=sin(PI*u)*sin(PI*t)
   return [40+(t-.5)*15+4.5*full+.49*cos(13*u+7*t),
    63+(.5-t)*28+.63*sin(u*9+s)-.75*cos(u*7)-.37*cos(t*15),
    p+42.5*(u-.5)+.4*sin(t*11+s)]
  }
  bedFabric(0,p,0,34,25,(u,t)=>{const [x,y,q]=sham(u,t);return [x,y,q-p]},0x36b202)
  for(const q of [0,1]){
   hem(34,v=>sham(v,q),0xb8897e)
   hem(25,v=>sham(q,v),0xb8897e)
  }
 }
 bedObstacle(92,z,173,95)
 category='R36 loose primary'
 for(const s of [-1,1]){
  const p=z+65*s
  for(const x of [12,44])for(const q of [p-12,p+12])
   turnedLeg(x,q,0,[[0,0],[2.1,0],[1.2,4],[1.9,21],[3,29],[2.5,33]],mahogany)
  B(28,p,39,29,31,11,mahogany);B(28,p,42,32,42,2.5,edgeWood)
  B(48,p,1,26,32,9,cherryPolish)
  // The brass candlesticks in 46 have a wide stepped foot and a concave shade.
  {
   const sx=588/660,sz=1.2,metal=0xb88543,dark=0x6a4628,gold=0xd2a05a
   function spin(c,profile,n=32){
    const g=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),n)
    g.scale(1/sx,1,1/sz)
    const m=custom(g,22,p,0,c)
    m.material.side=T.DoubleSide
   }
   spin(dark,[[0,44.5],[6.6,44.5],[6.73,44.7],[6.7,45.2],[0,45.2]])
   spin(metal,[[0,45],[6.37,45],[6.64,45.46],[6.5,45.92],[5.9,46.13],[5.6,46.64],[5.3,47.12],[3.6,47.45],[2.9,47.9],[2,48.8],[1.65,49.5],[1.52,50.8],[2.73,51.1],[2.9,51.5],[2.2,51.88],[1.38,52.5],[1.01,61],[.84,65.5],[1.07,67.12],[1.73,67.85],[1.85,68.27],[1.2,68.72],[.8,69.6],[.69,75.4],[0,75.4]])
   spin(gold,[[1,68.3],[2.63,68.62],[2.75,69.02],[1.01,69.42]])
   spin(dark,[[.7,74],[1.34,74.5],[1.57,78.3],[0,78.3]])
   spin(0xfff1cf,[[1.5,78.15],[1.6,79.64],[2.58,81.42],[2.63,82.38],[2.19,83.86],[1.24,84.55],[0,84.95]])
   const bell=t=>6.5+3.1*(1-t)+4.15*(1-t)**3
   spin(0x36b203,Array.from({length:17},(_,j)=>[bell(j/16),72+19*j/16]),56)
   for(const t of [0,1]){
    const r=bell(t),h=72+19*t
    spin(0xd3a26a,[[r-.3,h-.2],[r+.13,h-.22],[r+.18,h+.07],[r+.04,h+.36],[r-.27,h+.3]],56)
   }
   for(let i=0;i<6;i++){
    const a=i*PI/3+.28
    const point=t=>[22+(bell(t)+.02)*cos(a)/sx,72+19*t,p+(bell(t)+.02)*sin(a)/sz]
    hem(8,point,0xd6ac75,.129)
    if(i%2===0)rod(point(1),[22,89.24,p],.125,metal)
   }
   spin(metal,[[0,88.88],[.83,89],[.6,89.5],[.51,90.8],[0,91]])
   wire([[19,45,p],[10,44.8,p],[6,44,p],[5.6,33,p+1],[5.4,13,p+3],[5,10,p+5]],.21,0x553e2f)
  }

  bedObstacle(28,p,42,32)
  if(s<0){
   // Facing west, the left edge of this table is beside the bed.
   const phoneZ=p+7.5
   // Narrow cordless handset in its charger, with a telescoping base aerial.
   soft(39,phoneZ,46.21,15.1,8.5,3.48,0xeee9dc,.23)
   soft(39,phoneZ,46.45,15.14,8.54,.13,0xcac2b2,.23)
   soft(39,phoneZ,47.86,14.82,8.32,1.47,0xf3efe4,.24)
   soft(39,phoneZ,48.45,13.7,6.45,.91,0xc9c3b4,.34)
   for(const x of [33.7,44.3])soft(x,phoneZ,49.3,3.56,5.97,2.34,ivory,.42)
   soft(39,phoneZ,50.43,14.6,5.82,2.76,0xf3efe4,.34).rotation.z=-.078
   soft(39,phoneZ,50.12,14.69,5.89,.22,0xd4cbba,.34).rotation.z=-.078
   soft(40,phoneZ,51.64,7.1,4.29,.42,0xe2dccf,.24).rotation.z=-.078
   for(let j=-2;j<=2;j++)B(34.9+j*.49,phoneZ,.174,2.25,52.04-j*.036,.12,0xbcb6ac)
   rod([32.96,47.5,338.93],[32.96,49.9,338.93],.62,ivory)
   rod([32.96,49.8,338.93],[32.32,72,338.93],.153,nickel)
   rod([32.34,71.67,338.93],[32.32,72.18,338.93],.29,0x937e6b)
   B(46.51,335.5,.22,4.22,45.98,.49,0x938e86)
   B(46.51,338.02,.2,.48,45.97,.46,0x9c4828)

   wire([[33,46,phoneZ],[30,45,p+10],[22,45,p+12],[12,45,p+11],
         [7,45,p+10],[5.6,43,p+10],[5.4,30,p+9],[5,13,p+8]],.45,ivory)
  }else{
   // North-facing display toward the pillows on the queen bed.
   soft(40,p,47.5,16,13.6,6,0x393533,.16)
   B(40,p-6.82,14.78,.48,45.06,4.91,0x1a191a)
   B(40,p-7.09,13.28,.35,45.5,4,0x260f14)
   for(let k=0;k<9;k++)B(40,p+.4+k*.6,11.8,.29,50.43,.11,0x191818)
   B(40,p-3.49,6.4,2.12,50.33,.68,0x77716a)
   for(const x of [34,35.6,44.4,46])B(x,p-3.49,1.24,1.74,50.32,.56,steel)
   for(const x of [33.7,46.3])B(x,p-4.95,1.67,.21,50.39,.12,0xbab5ab)

   const red=0xfe3321
   for(const [j,segments] of ['bc','abdeg','abcdg','bc'].entries()){
    const x=44.5-j*3
    for(const [key,u,v] of [['a',0,1.4],['b',1,.7],['c',1,-.7],['d',0,-1.4],['e',-1,-.7],['f',-1,.7],['g',0,0]])
     if(segments.includes(key))B(x-u,p-7.4,u?.26:1.95,.22,47.5+v-(u?.65:.13),u?1.3:.26,red)
   }
   for(const h of [46.8,48])B(40,p-7.4,.35,.22,h,.35,red)
  }
 }
 category='R36 loose primary'
 for(const [v,h] of [[0,91],[0,126],[19,109],[-19,109], [60,110],[76,110]]){
  const w=v>50?13:10
  B(5,z+v,2,w,h-7.5,15,gilt);B(6.2,z+v,.5,w-1.5,h-6.5,13,ivory)
  B(6.65,z+v,.52,w-2.7,h-5.5,11,0xb69357)
  if(v<50)B(7,z+v,.24,w-3.4,h-4.92,9.84,0x36b206)
  else B(7,z+v,.24,w-3.4,h-4.92,9.84,v===60?0x451015:0x451012)
 }
 custom(new T.TorusGeometry(5,.85,8,32),6,z,109,gilt).rotation.y=Math.PI/2
 for(let i=0;i<7;i++)bead(7,z+3+2*Math.sin(i),106+2*Math.cos(i),2,i%2?skirtRose:0x708062)
}
function bedroomCases(){
 // Local front faces +z. Face the two south chests north, and the long dresser west.
 function dresser(x,z,angle,w,d,rows,cols,mirror){
  const h=9+rows*14
  category=mirror?(cols===2?'Long mirrored dresser':'Small mirrored dresser'):'R36 loose primary'
  orient(x,z,angle,()=>{
   for(const s of [-1,1])for(const t of [-1,1])disc(s*(w/2-5),t*(d/2-3),0,3.4,8,edgeWood)
   B(0,0,w,d,7,h-7,edgeWood)
   for(const y of [6,h-2,h])B(0,0,w+3,d+3,y,2,y===h?mahogany:edgeWood)
   for(let i=0;i<rows;i++){
    const count=!mirror&&i===rows-1?2:cols
    for(let j=0;j<count;j++){
    const a=(j-(count-1)/2)*(w-4)/count,m=(w-4)/count,y=8+i*14
    B(a,d/2,m-1,2,y,13,mahogany)
    B(a,d/2+1,m-3,.9,y+1,11,mirror?cherry:0x36b204)
    for(const s of count===2&&!mirror?[0]:[-1,1]){
     const pos=a+s*m*.27
     soft(pos,d/2+2,y+7,5.4,1,3.4,brass,.61)
     wire([[pos-2.5,y+7,d/2+2],[pos-2,y+5,d/2+3],[pos+2,y+5,d/2+3],[pos+2.5,y+7,d/2+2]],.49,gilt)
    }
   }}
   if(mirror){
    const mw=w*.78
    B(0,3-d/2,mw+5,3,h+2,61,mahogany)
    B(0,5-d/2,mw+1,1,h+4,57,gilt)
    B(0,6-d/2,mw,.75,h+5,55,bathGlass)
    B(0,3-d/2,mw+8,5,h+62,3,edgeWood)
   }else{
    for(const [a,w,t,c] of [[-16,12,17,0x451012],[0,13,11,0x451015],[17,10,15,0x451011]]){
     B(a,1,w,2,h+2,t,walnut);B(a,2.2,w-2,.5,h+3,t-2,c)
    }
   }
  })
  bedObstacle(x,z,mirror&&cols===2?d+4:w+4,mirror&&cols===2?w+4:d+4)
 }
 dresser(61,538,Math.PI,72,30,6,1,false)
 dresser(236,538,Math.PI,72,28,3,1,true)
 dresser(267,325,-Math.PI/2,113,37,3,2,true)
 category='R36 loose period'
 // Existing cart with foot pads, shelf edge and eased rails.
 for(const x of [250,281])for(const z of [407,443]){
  B(x,z,3,3,1,37,0x36b204)
  disc(x,z,0,1.36,1,0x241b16)
  for(const y of [4.8,35.4])B(x,z,3.3,3.3,y,.66,mahogany)
 }
 for(const y of [6,38]){
  B(266,425,40,42,y,3,0x36b204)
  B(266,425,40.4,42.4,y+.54,.83,cherry)
 }
 ;(()=>{
 const seam=0x0f1012,body=0x252629,edge=0x3d3e40,holes=0x36b406,lens=0x36b403
 function emit(c,g){custom(g.scale(660/588,1,1/1.2),266,425,0,c)}
  function mesh(c,p,f,uv){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3))
  if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2))
  g.setIndex(f);g.computeVertexNormals()
  emit(c,g)
 }
 function block(c,x,z,y,d,w,h){
  emit(c,new T.BoxGeometry(d,h,w).translate(x,y,z))
 }
 function disc(c,x,z,y,r,d){
  emit(c,new T.CylinderGeometry(r,r,d,16).rotateZ(Math.PI/2).translate(x,y,z))
 }
 function wire(c,r,points){
  const crv=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  emit(c,new T.TubeGeometry(crv,21,r,6))
 }
 // Viewed from the front, +Z runs right and +Y up. Contours run CCW,
 // starting on the right, and use equal sample counts across each moulding.
 function contour(x,z,y,w,h,r,n=3,segments=1){
  const pts=[]
  for(let i=0;i<4;i++){
   const a=i*Math.PI/2,u=(i===0||i===3)?1:-1,v=i<2?1:-1
   const cz=z+u*(w/2-r),cy=y+v*(h/2-r)
   for(let j=0;j<=n;j++){
    const t=a+j*Math.PI/(2*n)
    pts.push([x,cy+r*Math.sin(t),cz+r*Math.cos(t)])
   }
   const [_,b,d]=pts.at(-1)
   for(let j=1;j<segments;j++){
    const s=1-2*j/segments
    pts.push([x,i%2?y+(b-y)*s:b,i%2?d:z+(d-z)*s])
   }
  }
  return pts
 }
 function band(c,rings,cap=0,uv){
  const n=rings[0].length,f=[],p=rings.flat()
  for(let i=n;i<p.length;i++){
   const j=i%n===n-1?i-n+1:i+1
   f.push(i-n,i,j,i-n,j,j-n)
  }
  for(const e of [-1,1])if(cap===2||cap===e){
   // Separate the end face to preserve a crisp line at the chamfer.
   const last=p.length
   p.push(...(e<0?rings[0]:[...rings.at(-1)].reverse()))
   for(let k=1;k<n-1;k++)f.push(last,last+k,last+k+1)
  }
  mesh(c,p,f,uv)
 }
 // Small injection-moulded front parts. One edge bevel on each button.
 function pad(c,x,z,y,w,h,r,d,b=Math.min(.075,r*.55)){
  band(c,[contour(x,z,y,w-2*b,h-2*b,r-b,2),contour(x+b,z,y,w,h,r,2),
          contour(x+d,z,y,w,h,r,2)],-1)
 }
 function panel(x,z,y,w,h,row){
  const a=1-(row+.995)/4,b=1-(row+.005)/4
  mesh(labels,[[x,y-h/2,z-w/2],[x,y-h/2,z+w/2],[x,y+h/2,z+w/2],[x,y+h/2,z-w/2]],
       [0,1,2,0,2,3],[[.001,a],[.999,a],[.999,b],[.001,b]])
 }
 function grille(p,w,h){
  mesh(holes,p,[0,1,2,0,2,3],[[0,0],[w,0],[w,h],[0,h]])
 }

 // 4:3 picture tube. Rear hood is narrower than the front cabinet.
 const cy=61.25,W=35.2,H=W*.75
 const lip=(e,dx)=>contour(0,0,0,W+2*e,H+2*e,2.7+e,5,10).map(([x,y,z])=>{
  z*=1-.022*(y/13.2)**2
  y*=1-.021*(z/17.6)**2
  return [-21.28+.0038*(y*y+z*z)+dx,cy+y,z]
 })
 const ring=lip(0,0),n=ring.length,p=[[-21.28,cy,0]],f=[]
 for(let j=1;j<=10;j++){
  const s=j/10,start=p.length
  ring.forEach(([x,y,z],i)=>{
   p.push([-21.28+(x+21.28)*s*s,cy+(y-cy)*s,z*s])
   const a=start+i,b=start+(i+1)%n
   if(j===1)f.push(0,a,b)
   else f.push(a-n,a,b,a-n,b,b-n)
  })
 }
 mesh(lens,p,f,p.map(([x,y,z])=>[.5+z/W,.5+(y-cy)/H]))
 const bezel=(x,w,h,r,y=59.5)=>contour(x,0,y,w,h,r,5,10)
 band(seam,[ring,lip(.15,-.17),lip(.43,-.28)])
 const rail=bezel(-20.8,37.7,28.9,3.68,cy)
 band(edge,[lip(.43,-.28),rail])
 const face=bezel(-20.51,43.7,33.6,1.48)
 band(0x303033,[rail,bezel(-20.8,38,29.2,3.74,cy),face])
 const caseRing=(x,w,h,r,y=59.5)=>contour(x,0,y,w,h,r,5)
 band(body,[caseRing(-20.51,43.7,33.6,1.48),caseRing(-20.25,44.6,34.3,1.65),
   caseRing(-19.78,45.2,34.8,1.8),caseRing(-13,45.2,34.8,1.8)])
 band(seam,[caseRing(-13,45.2,34.8,1.8),caseRing(-12.9,44.9,34.5,1.7),
   caseRing(-12.73,44.9,34.5,1.7),caseRing(-12.63,45.2,34.8,1.8)])
 band(0x202124,[caseRing(-12.63,45.2,34.8,1.8),caseRing(-6,45.2,34.8,1.8),
   caseRing(-5.3,44.9,34.6,1.8),caseRing(-4.5,44.2,34.1,1.8),
   caseRing(3,30,26,1.64,55.8),caseRing(4,29,25,1.5,55.6),
   caseRing(15.4,29,25,1.5,55.6),caseRing(16,28.5,24.5,1.44,55.6)],1)
 for(const s of [-1,1]){
  block(seam,-13,s*14,41.6,7,5,1.2)
  block(seam,10,s*10,41.6,7,5,1.2)
  for(let j=0;j<13;j++){
   block(seam,5+j*.76,s*14.5,62.6,.38,.08,6.1)
   block(seam,9.55,s*(.5+j*.91),68.1,9.5,.48,.075)
   block(seam,-12.05,s*(.75+j*1.39),76.99,8.7,.56,.09)
  }
  const z=s*14.3
  grille([[-20.73,43.47,z-5.9],[-20.73,43.47,z+5.9],[-20.73,46.2,z+5.9],[-20.73,46.2,z-5.9]],7,1.6)
 }
 pad(seam,-20.78,0,44.9,15.3,2.89,.39,.41)
 for(const z of [-5.9,-4.3,-2.1,-.5]){
  pad(0x57585b,-21.02,z,44.95,1.32,.97,.23,.29)
  block(0xb7b5b1,-21.04,z,44.95,.078,.53,.1)
  if(z===-.5||z===-4.3)block(0xb7b5b1,-21.04,z,44.95,.078,.1,.53)
 }
 pad(0x291b20,-20.92,1.81,44.9,2.17,1.4,.29,.29)
 disc(0xa52f1f,-21,3.66,44.9,.2,.34)
 disc(0x65666a,-21,5.93,44.9,.87,.57)
 disc(0x38393b,-21.26,5.93,44.9,.69,.21)
 block(0x191b1c,16.04,-4,48.5,.29,11,5)
 for(const z of [-7,-4,-1])disc(0x8a8784,16.4,z,48.5,.64,.72)
 })()

 bedObstacle(266,425,43,43)
 category='Writing desk and chair'
 B(146,536,79,31,51,2,oak)
 B(146,536,74,27,53,.5,0x997352)
 for(const x of [110,182]){
  for(const z of [524,548])turnedLeg(x,z,0,[[0,0],[2,0],[1.35,7],[2,36],[2.5,45],[2.5,52]],oak)
  B(x,536,3,25,17,3,oak)
 }
 B(146,545,72,3,18,3,oak);B(146,523,74,3,45,6,oak)
 bedObstacle(146,536,78,31)
 // Cane chair tucked into the writing table.
 orient(146,506,-.19,()=>{
  for(const x of [-15,15])for(const z of [-10,10])rod([x,1,z],[.87*x,32,z],1.25,oak)
  soft(0,0,32,33,25,5,cane,.31)
  for(const z of [-9,-7]){
   wire([[-14,24,z],[-14,58,z],[-10,67,z],[0,70,z],[10,67,z],[14,58,z],[14,24,z]],1.2,oak)
  }
  soft(0,-8,51,25,2,34,cane,.36)
  soft(0,0,47,30,9,29,ivory,.53).rotation.x=-.18
 })
 bedObstacle(146,506,34,24)
}
function clothesAndRocker(){
 category='Orange upholstery'
 orient(56,272,.89,()=>{
  for(const x of [-23,23]){
   wire([[x,9,-28],[x,3,-14],[x,1,3],[x,4,20],[x,10,31]],2,oak)
   for(const [z,y] of [[-28,9],[31,10]])bead(x,z,y,4.1,oak)
   for(const z of [-13,14])rod([x,4,z],[x,22,z],2.4,mahogany)
   soft(x,0,37,12,43,27,rockerOrange,.29)
   soft(x,1,50,14,46,9,rockerOrange,.55)
  }
  soft(0,0,23,54,43,13,rockerOrange,.26)
  soft(0,3,33,41,40,13,0xc85a28,.4)
  soft(0,-20,58,53,16,66,rockerOrange,.36).rotation.x=-.16
  for(const x of [-14,0,14])for(const y of [57,73])bead(x,-12-(y-58)*.16,y,3.6,0x963719)
  for(let j=0;j<5;j++){
   soft(4*Math.sin(j*1.8),5+j,40+3.5*j,33-j,28,5.7,[0x535d73,ivory,0x8f9d85,0xd7b5b3,0xf2e5cd][j],.37).rotation.y= .31*Math.sin(j*5)
  }
  // Folded shirt with collar, placket and cuffs.
  orient(4,9,.28,()=>{
   for(const side of [-1,1]){
    soft(6*side,-8,60,11,7,2.7,ivory,.38).rotation.y=-side*.4
    soft(11*side,4,58.6,5,16,1.6,0xe9d8bb,.42).rotation.y=-side*.1
   }
   B(0,2,2,19,59,1,0xe7d8be)
   for(const z of [-3,3,9])disc(0,z,60,.7,.35,trim)
  })
  // A shirt folded over the rounded back and a sleeve hanging off the arm.
  bedFabric(-7,0,0,24,36,(u,t)=>{
   const a=t*Math.PI,crease=1.4*Math.cos(18*u)
   return [(u-.5)*24,53+42*Math.pow(Math.sin(a),.68)+crease,-24+19*Math.cos(a)+crease]
  },0x8191a3)
  bedFabric(0,4,0,18,26,(u,t)=>[14+20*Math.sin(Math.min(1,t*1.6)*1.57)+.7*Math.sin(u*15),58-39*Math.pow(t,5)+.95*Math.sin(u*19),(u-.5)*20],ivory)
 })
 bedObstacle(56,272,73,65)

}

// The shared plumbing wall is x=292. Distances below run away from it.
function exhaust(x,z,y){
 category='Bathroom exhausts'
 B(x,z,26,27,y+H-1.1,1,trim)
 B(x,z,21,22,y+H-1.3,.3,0x817c72)
 for(let i=-6;i<=6;i++)B(x,z+i*1.65,22,.94,y+H-1.8,.6,ivory)
}
// Rear wall finish and blind use the same opening as the glass and casing.
function bathroomWindow(x,width,floor,left,right){
 const lo=x-width/2,hi=x+width/2,head=140
 function paper(l,r,b,t){
  B((l+r)/2,4,r-l,.65,floor+b,t-b,kitchenPaper)
 }
 paper(left,lo,8,H);paper(hi,right,8,H)
 paper(lo,hi,8,bathSill);paper(lo,hi,head,H)
 // Extend the sill just beyond the tapes, with a plain white apron.
 B(x,9,width+13,8,floor+bathSill-2,2,trim)
 B(x,5.5,width+6,3,floor+bathSill-6,4,trim)
 B(x,9,width+1,5,floor+head-3,3,trim)
 B(x,9,width,4,floor+bathSill,1.5,ivory)
 const count=15,step=(head-3-bathSill-1.5)/count
 for(let i=0;i<count;i++)
  B(x,9,width-.6,3.8,floor+bathSill+1.5+(i+.5)*step-.23,.46,ivory).rotation.x=.25
 for(const sign of [-1,1])B(x+sign*width*.34,11.1,.85,.45,floor+bathSill+1.5,head-bathSill-4.5,trim)
}
function upperBaths(){
 exhaust(910,38,0)
 for(const side of [1,-1]){
  const X=n=>292+side*n,room=side>0?'Hall bath':'Primary bath'
  const b=(n,z,w,d,y,h,c)=>B(X(n),z,w,d,U+y,h,c)
  function solid(a,z1,r,z2,h){
   blocks.push([Math.min(X(a),X(r)),z1,Math.max(X(a),X(r)),z2,U,U+h])
  }
  exhaust(X(30),38,U)
  category=room+' finishes'
  for(const [x,z,w,d,h=8] of [[4,88,.65,168],[150,54,.65,100],
    [123,104,54,.65],[92,138,.65,68],[24,172,41,.65],[70,172,51,.65,144]]){
   b(x,z,w,d,h,168-h,kitchenPaper)
  }
  hexFloor(X(48))
  bathroomWindow(X(53),54,U,Math.min(X(4),X(150)),Math.max(X(4),X(150)))
  // Rails below the window and along the side of the linen closet.
  for(const s of [-1,1]){
   b(59+22*s,7,3,7,74,4,trim);b(89,137+21*s,7,3,74,4,trim)
  }
  b(59,10,44,1.6,75,1.6,nickel);b(86,137,1.6,42,75,1.6,nickel)
  // Six-panel leaves open inward from the outside jambs, shy of the rails.
  const first=scene.children.length
  orient(X(90),171,Math.PI/2+.215*side,()=>utilityDoor(room+' door',20,0,40,1))
  for(const part of scene.children.slice(first))part.position.y+=U
  solid(81,131,92,171,138)
  category=room+' fixtures'
  solid(4,18,55,58,56)
  // White cupboard with an open cubby, as in photo 48.
  b(5,38,1,49,81,54,ivory)
  for(const z of [14,62])b(14,z,19,2,80,55,trim)
  for(const y of [80,95,134])b(14,38,21,50,y,2,trim)
  b(14,38,22,52,136,2,ivory)
  for(const z of [26.5,49.5]){
   b(24,z,2,22.6,97,36,ivory);b(25,z,1,18,100,30,0xd9d4c9)
   b(25.6,z,1,16,101,28,trim)
  }
  // Pine doors and a drawer stack below the long counter.
  category=room+' vanity'
  b(21,122.5,32,99,1,7,heart);b(22,122.5,35,99,8,38,pine)
  // Leave the full bowl cavity open between the front rail and the wall.
  b(38.5,122.5,2,99,46,12,pine)
  for(const z of [74,171])b(22,z,35,2,46,12,pine)
  orient(X(40),122.5,side*Math.PI/2,()=>{
   for(let j=0;j<3;j++)pineFront(32*side,0,32,U+9+16*j,15,1,'drawer')
   for(const t of [-1,1])pineFront(-16*side+t*16,0,31,U+9,36,-t)
   B(-16*side,1,63,2,U+46,10,honey);B(-16*side,2,60,1,U+47,8,pine)
  })
  solid(4,73,44,172,62)
  const cream=0xe9d3a3
  b(24,99,40,52,58,3,cream);b(24,170,40,4,58,3,cream)
  for(const n of [7.75,40.25])b(n,146.5,7.5,43,58,3,cream)
  b(5.5,122.5,2,99,61,6,cream)
  disc(X(24),146.5,U+50,1.8,.5,chrome)
  b(9,146.5,5,23,61,2,chrome)
  wire([[X(9),U+62,146.5],[X(10),U+70,146.5],[X(18),U+70,146.5],[X(19),U+67,146.5]],1.55,chrome)
  for(const z of [138,155])disc(X(9),z,U+62,2.5,4,nickel)
  b(5,122.5,1.3,99,69,58,bathGlass)
  b(7,122.5,3,97,130.5,9,nickel)
  for(let i=0;i<6;i++){
   const z=82.5+16*i
   b(11,z,6,5,132.5,5,chrome)
   soft(X(16),z,U+135,9.6,10.7,8.2,0xffedc6,1)
  }
  category=room+' shower'
  solid(96,4,150,104,35)
  const shell=0xe4c88e
  b(148,54,4,100,1,141,shell)
  for(const z of [6,102])b(122,z,52,4,1,141,shell)
  b(122,54,52,92,1,6,shell)
  soft(X(99),54,U+18,6,95,34,shell,.13)
  for(const z of [11,97])soft(X(123),z,U+18,48,8,34,shell,.22)
  for(const n of [100,145])soft(X(n),54,U+34,8,96,3,shell,.34)
  for(const z of [11,97])soft(X(123),z,U+34,47,9,3,shell,.32)
  for(const [h,z,len] of [[60,24,32],[88,25,34],[58,88,24]]){
   soft(X(141),z,U+h,12,len,3.5,shell,.26)
  }
  disc(X(123),85,U+7,3.6,.45,chrome)
  for(const n of [114,132]){
   b(n,98,6,6,46,6,chrome);bead(X(n),94,U+49,5,ivory)
  }
  b(123,93,4.5,15,40,4,chrome)
  rod([X(123),U+134,101],[X(123),U+134,88],1.3,chrome)
  rod([X(123),U+134,88],[X(123),U+129,83],1.5,chrome)
  rod([X(123),U+130,84],[X(123),U+127,81],4.6,nickel)
  rod([X(96),U+137,4],[X(96),U+137,104],1.25,chrome)
 }
}
// Small hex mosaics share one indexed surface per color; the slab shows through as grout.
function hexFloor(x){
 B(x,90,90,172,U+.41,.26,0xb5a58c)
 const pitch=4.1,r=pitch/Math.sqrt(3)
 {
  const v=[],idx=[]
  for(let i=-11;i<=11;i++)for(let j=-17;j<=17;j++){
   const a=1.5*i*r/.891,b=(j+.5*(i&1))*pitch/.8
   if(Math.abs(b)>88.5)continue
   const start=v.length/3
   for(let t=0;t<6;t++){
    const angle=t*Math.PI/3
    v.push(T.MathUtils.clamp(a+.94*r*Math.cos(angle)/.891,-45,45),0,T.MathUtils.clamp(b+.94*r*Math.sin(angle)/.8,-86,86))
   }
   for(let t=1;t<5;t++)idx.push(start,start+t+1,start+t)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals()
  custom(g,x,90,U+.72,0xf6e7a6).name='R36 fixed hex tiles'
 }
}
function bathAccessories(){
 for(const side of [1,-1]){
  const X=n=>292+n*side
  category='R36 loose baths'
  function bottle(n,z,y,i){
   const colors=[0xfdf7dc,0x699284,0xd09475,0x789bbc,0xefe8d0,0xb5c69b]
   const h=10+i%4*1.7,c=colors[(i+(side<0?2:0))%6],x=X(n)
   const neck=i%3?1.28:1.97
   turnedLeg(x,z,U+y,[[0,0],[1.93,0],[2.38,.35],[2.4,h*.39],[2.31,h-2.7],[2.08,h-1],[neck,h-.42],[neck,h],[0,h]],c)
   turnedLeg(x,z,U+y+h,[[0,0],[neck+.11,0],[neck+.11,1.55],[neck,1.8],[0,1.84]],i%2?ivory:0x345e5a)
   turnedLeg(x,z,U+y,[[2.395,2],[2.43,2.12],[2.41,h*.64],[2.33,h*.65]],i%2?0xfff7db:0xd8d8b9)
   for(const q of [0,1,2])B(X(n-2.41),z,.11,q?2:2.7,U+y+3+.61*q,q?.23:.46,q?0x77756a:c)
  }
  for(let j=0;j<4;j++){
   bottle(140,13+j*7,61.8,j);bottle(140,14+j*7,89.8,j+4)
  }
  for(let j=0;j<3;j++)bottle(140,81+7*j,59.8,j+8)
  for(const z of [23,30,50])bottle(18,z,82,0)
  disc(X(15),40,U+138,7,8,ivory)
  // Pleats and narrow woven stripes along the lower hem.
  for(let i=0;i<8;i++){
   const ring=custom(new T.TorusGeometry(2.7,.45,6,14),X(96),8+i*3.8,U+135,ivory)
   ring.scale.z=1.2
  }

 }
}

// Local +Z faces the room. Each leaf has a recessed field, profiled panels
// and a narrow reveal along its perimeter. Dimensions exclude the casing.
function closedLeaf(x,y,width,columns,knob){
 const margin=columns===1?4.8:3.65
 const openings=[[11,54],[65,106],[115,131]]
 const pitch=(width-2*margin+4.6)/columns
 const panelWidth=pitch-4.6
 B(x,0,width,2.4,y+1.4,136.8,0xe2ded4)
 const field=(a,w,b,h)=>B(a,1.85,w,1.3,y+b,h,trim)
 for(const sign of [-1,1])field(x+sign*(width-margin)/2,margin,1.4,136.8)
 for(const [bottom,top] of [[1.4,11],[54,65],[106,115],[131,138.2]])
  field(x,width-2*margin,bottom,top-bottom)
 for(const [bottom,top] of openings){
  if(columns===2)field(x,4.6,bottom,top-bottom)
  for(let i=0;i<columns;i++){
   const a=x+(i-(columns-1)/2)*pitch
   const v=[],idx=[]
   // Profile the molding so it catches light from either side.
   for(const [inset,depth] of [[0,2.5],[.7,2.1],[1.05,1.44],[1.5,1.44],[2.5,2.26]]){
    const w=panelWidth/2-inset,k=v.length/3
    v.push(-w,bottom+inset,depth,w,bottom+inset,depth,w,top-inset,depth,-w,top-inset,depth)
    if(k)for(let j=0;j<4;j++){
     const l=k+j,r=k+(j+1)%4
     idx.push(l-4,r-4,r,l-4,r,l)
    }
   }
   idx.push(16,17,18,16,18,19)
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(idx)
   g.computeVertexNormals()
   custom(g,a,0,y,0xf6f3eb)
  }
 }
 if(knob){
  const a=x+knob*(width/2-(columns===1?6:3.7))
  const h=y+62
  rod([a,h,2.5],[a,h,3.25],columns===1?1.9:2.95,brass)
  rod([a,h,3.2],[a,h,5.5],1.1,gilt)
  bead(a,5.7,h,columns===1?3.5:4.6,brass)
 }
}
function closetFront(name,x,z,y,angle,width,knob,folding=false){
 category=name
 orient(x,z,angle,()=>{
  B(0,-1.55,width,.6,y+.6,138.4,0x776e61)
  if(folding){
   const pitch=width/4
   for(const k of [-1,0,1])B(k*pitch,1.72,.65,1.32,y+1.4,136.5,0x948d82)
   // A pair of hinged leaves stacks to each side. Pulls sit on the inner leaves.
   for(let i=0;i<4;i++)closedLeaf((i-1.5)*pitch,y,pitch-.68,1,[0,-1,1,0][i])
   B(0,2.8,width,1,y+137.9,1.1,ivory)
  }else{
   closedLeaf(0,y,width-1.1,2,knob)
   for(const h of [14,68,120])B(-knob*(width/2-.18),2.6,.87,1.2,y+h,5.6,brass)
  }
 })
}
function storageDoors(){
 closetFront('Coat closet door',292,279,0,-Math.PI/2,30.2,-1)
 closetFront('Bedroom linen door',166,176,U,0,37.2,1)
 closetFront('Hall linen door',417,176,U,0,37.2,-1)
 closetFront('Nate bifolds',563,280,U,Math.PI,138.2,0,true)
 closetFront('Kristen bifolds',563,355,U,0,138.2,0,true)
}

// Laundry and powder room. The garage wing uses 1.05 units across, .8 deep.
const enamel=0xf8f7f3,bathGlass=0xaac3c8,china=0xf5f3e9
const bathHinge={x:858,z:173.25,angle:-10*Math.PI/180}
function utilityRooms(){
 category='Utility finishes'
 const paper=(x,z,w,d,y=8,h=160)=>B(x,z,w,d,y,h,kitchenPaper)
 paper(756,4,186,.65);paper(664,67.5,.65,128);paper(664,170,.65,77,144,24)
 for(const x of [849,857]){
  paper(x,61,.65,116);paper(x,192,.65,27);paper(x,148.75,.65,59.5,144,24)
 }
 paper(936,105,.65,203);paper(896.5,206,79,.65)
 bathroomWindow(897,40,0,857,936)
 paper(701,206,70,.65,144,24);paper(801,206,62,.65,144,24)
 for(const [x,w] of [[665,2],[753,34],[840,18]])paper(x,206,w,.65)
 // Full-height pantry and the papered duct above the pine wall cabinets.
 B(691,33,54,58,1,167,kitchenPaper)
 B(691,63,54,2,144,24,kitchenPaper)
 for(const x of [666.5,715.5])B(x,63,5,2,1,143,kitchenPaper)
 for(const x of [667,715])B(x,65,5,5,1,142,trim)
 B(691,65,53,5,139,5,trim)
 closetFront('Pantry door',691,64,0,0,43,1)
 blocks.push([664,3,718,68,0,168])
 category='Laundry cabinets'
 B(783.5,19,131,32,149,19,kitchenPaper)
 B(783.5,19,131,33,148,1,trim)
 B(783.5,17,130,26,96,52,pine)
 B(783.5,18,130,30,146,2,heart)
 for(let i=0;i<4;i++)pineFront(735.5+32*i,30,31,97,50,i%2?-1:1,'upper')
 category='Laundry light'
 disc(762,109,164,15,4,brass,19.7)
 soft(762,109,163,28,36,10,0xf7eed6,.74);bead(762,109,158,2,brass)
 // The laundry leaf rests in front of the FROG door.
 utilityDoor('Laundry entry',690,199,55,1)
 utilityDoor('FROG door',701,210,65,-1)
 utilityDoor('Garage door',801,210,57,-1)
 // Hinge at the south jamb. Pose the leaf after the unequal plan scales.
 utilityDoor('Half bath door',bathHinge.x+18.4,bathHinge.z,36.8,1)
 powderRoom()
}
function utilityDoor(group,x,z,w,side){
 category=group
 B(x,z,w,3.8,1,137,trim)
 for(const s of [-1,1]){
  for(const t of [-1,1])for(const [y,h] of [[11,43],[65,40],[114,16]]){
   const a=x+t*w*.218,d=w*.334
   B(a,z+s*1.98,d,.4,y,h,0xc8c3b8)
   B(a,z+s*2.22,d-1.5,.5,y+1,h-2,ivory)
   B(a,z+s*2.52,d-4,.6,y+2.5,h-5,trim)
  }
  const k=x+side*(w/2-5)
  soft(k,z+s*2.45,62,6,1.4,6,brass,.8);bead(k,z+s*5.5,62,4.8,brass)
 }
 for(const h of [16,70,124])B(x-side*w/2,z,1.5,5,h,6,brass)
}
function laundryPair(){
 ;(()=>{
 category='R36 loose utility'
 const skin=0x36b905,silver=0xb3b7b8,black=0x252524,rubber=0x615f58
 // Form the front and lid from successive concentric rings of stamped metal.
 function press(x,y,z,w,h,r,layers,c,top=false){
  const pos=[],uv=[],idx=[],N=20
  // Finish the bevel with a coplanar strip so its normals cannot reach
  // across the enamel panel. Keep the rounded rim smoothly connected.
  const [end,depth]=layers[layers.length-1]
  for(const [inset,d] of [...layers,[end+.12,depth]]){
   for(let j=0;j<N;j++){
    const a=Math.floor(j/5),t=(a+j%5/4)*Math.PI/2
    const u=(a===1||a===2?-1:1)*(w/2-r)+(r-inset)*Math.cos(t)
    const v=(a>=2?-1:1)*(h/2-r)+(r-inset)*Math.sin(t)
    const i=pos.length/3,k=(j+1)%N+i-j
    if(i>=N)idx.push(i-N,k-N,k,k,i,i-N)
    pos.push(u,v,d);uv.push(u/w+.5,v/h+.5)
   }
  }
  const center=pos.length/3,m=center-N
  pos.push(0,0,depth);uv.push(.5,.5)
  for(let j=0;j<N;j++)idx.push(center,m+j,m+(j+1)%N)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  if(top)g.rotateX(-Math.PI/2)
  custom(g,x,z,y,c)
 }
 for(const x of [756,812]){
  const washer=x===756
  fence(x,39,47,61)
  B(x,38,44,51,1,4,black)
  for(const dx of [-18,18])for(const z of [16,60])rod([x+dx,.54,z],[x+dx,1.65,z],1.82,black)
  soft(x,38,31.4,46,57,56.8,skin,.043)
  B(x,38,46.1,57.1,59.46,.36,rubber)
  press(x,59.75,38,46.6,58,1.62,[[0,0],[0,2.49],[.14,2.94],[.52,3.21],[.98,3.25]],skin,true)
  // Back panel, foil trim and silkscreen. Both share the same top line.
  soft(x,15.65,69.15,46,13,13.4,skin,.09)
  press(x,69.4,22,45.4,12.1,.85,[[0,0],[0,.45],[.32,.77]],walnut)
  press(x,69.4,22.7,44.5,11.4,.68,[[0,0],[.16,.39],[.27,.44]],silver)
  custom(new T.PlaneGeometry(43.45,10.58),x,23.17,69.4,washer?0x36b901:0x36b902)
  for(const dx of (washer?[-15.04,-6,12.34]:[-12.34,10.37])){
   const r=dx>0?3.17:1.81,u=x+dx
   function dial(c,points){
    const g=new T.LatheGeometry(points.map(([a,d])=>new T.Vector2(r*a,d)),32)
    g.rotateX(Math.PI/2);custom(g,u,23.16,69.66,c)
   }
   dial(silver,[[0,0],[1.12,0],[1.1,.52],[.9,.71],[0,.73]])
   dial(black,[[0,.6],[.94,.6],[.91,1.88],[.83,2.1],[0,2.1]])
   dial(silver,[[0,2.08],[.76,2.08],[.7,2.31],[.58,2.47],[0,2.49]])
   const a=dx>0?(washer?-.5:.38):dx< -10?.72:0
   B(u,26.04,.78,1.12,69.66-r*.84,r*1.68,black).rotation.z=a
   B(u-.5*r*Math.sin(a),26.63,.24,.09,69.66+.5*r*Math.cos(a)-.29,.58,ivory).rotation.z=a
  }
  if(washer){
   press(x,62.95,44,37.9,40,2.9,[[0,0],[.36,.24]],rubber,true)
   press(x,63.12,44,36.96,39.12,2.5,[[0,0],[.12,.39],[.58,.7],[1.5,.75],[1.97,.62]],skin,true)
   for(const dx of [-12,12])rod([x+dx-2.2,63.67,24.8],[x+dx+2.2,63.67,24.8],.58,silver)
   press(x,63.7,60.7,11.6,3,1.2,[[0,0],[.14,.29]],rubber,true)
   soft(x,61.93,64.3,12.2,1.64,1.14,skin,.3)
  }else{
   press(x,33,66.34,36.4,40,4.65,[[0,0],[.1,.67]],rubber)
   press(x,33,66.97,35.43,39.1,4.24,[[0,0],[0,.84],[.39,1.32],[1,1.59],[2,1.65],[2.5,1.48],[2.9,1.45]],skin)
   for(const dx of [-11,11])rod([x+dx-2.32,13.6,67.3],[x+dx+2.32,13.6,67.3],.66,silver)
   B(x,68.6,12.74,.34,46.48,2.57,rubber)
   for(const dx of [-6,6])rod([x+dx,48.76,68.42],[x+dx,48.76,71],.67,silver)
   rod([x-6.3,48.76,71],[x+6.3,48.76,71],.74,silver)
   B(x,66.47,42,.17,11.28,.28,0xa7a59f)
   press(x+13,62.95,31,12,7,1.1,[[0,0],[.24,.35]],silver,true)
   press(x+13,63.24,31,11.45,6.45,1.08,[[0,0],[.33,.42]],skin,true)
   B(x+13,32,9,1.64,63.62,.13,rubber)
   soft(x+13,33.1,64.09,9.4,1.47,.96,skin,.26)
  }
  B(x-15,66.69,8,.55,55,2.08,silver)
  B(x-15,67,7.69,.16,55.16,1.76,black)
  for(const [dx,c] of [[-18,0x729eaa],[-17,0xb95431]])B(x+dx,67.13,.74,.14,55.44,1.2,c)
  B(x-13.72,67.13,4.64,.14,55.84,.4,ivory)
 }
 })()

}
function powderRoom(){
 category='Half bath fixtures'
 // The counter runs flush to the south wall.
 const marble=0xebe4d5
 B(916,123,39,52,58,3,marble)
 B(916,199,39,14,58,3,marble)
 B(900,170.5,7,43,58,3,marble);B(932,170.5,7,43,58,3,marble)
 B(934.5,151.5,2,109,61,6,marble)
 ovalBasin(916,170.5,0,marble)
 // Match the kitchen joinery. Drawers under the worktop, doors below the bowl.
 category='Half bath vanity'
 B(919,151.5,31,105,.6,7.4,heart)
 B(918,151.5,35,106,8,38,pine)
 B(901.5,151.5,2,106,46,12,pine)
 for(const z of [99.5,203.5])B(918,z,35,2,46,12,pine)
 orient(900,151.5,-Math.PI/2,()=>{
  for(let i=0;i<3;i++)pineFront(-34,0,34,9+16*i,15,1,'drawer')
  for(const side of [-1,1])pineFront(18+side*17,0,32.5,9,36,-side)
  B(18,1,66,2,46,10,honey);B(18,2,63,1,47,8,pine)
 })
 category='Half bath fixtures'
 // Anchor curved pipes inside the east wing before applying its plan scale.
 function pipe(points,r,c){
  orient(916,0,0,()=>wire(points.map(([a,h,b])=>[a-916,h,b]),r,c))
 }
 B(931,170,5,23,61,2,chrome)
 pipe([[931,62,170],[930,70,170],[922,70,170],[921,67,170]],1.6,chrome)
 for(const z of [162,178])disc(931,z,62,2.5,4,nickel)
 B(934.8,151.5,1.3,109,69,58,bathGlass)
 B(933,151.5,3,102,130.5,9,nickel)
 for(let i=0;i<6;i++){
  const z=109+17*i
  rod([933,135,z],[928,135,z],2.4,chrome)
  soft(924.8,z,135,8.2,10.7,8.2,0xffedc6,1)
 }
 blocks.push([896,97,936,206,0,67])
 // Tank along the east wall below the rear window.
 blocks.push([890,18,937,58,0,55])
}

function ovalBasin(x,z,y,marble){
 // Integrated oval basin with a rectangular outer edge and sloped ceramic bowl.
 const ring=[],idx=[]
 for(const [rx,rz,h,square] of [[12.5,21.5,61,true],[11.8,18.5,61,false],[10,16,55,false],[4,6,50,false],[0,0,50,false],[4,6,48,false],[11,17,53,false],[12.5,21.5,58,true]]){
  for(let i=0;i<64;i++){
   const a=i*Math.PI/32,c=Math.cos(a),s=Math.sin(a),q=square?Math.max(Math.abs(c),Math.abs(s)):1
   const k=ring.length/3
   ring.push(rx*c/q,h,rz*s/q)
   if(k>=64){const j=i===63?k-63:k+1;idx.push(k-64,j-64,k,j-64,j,k)}
  }
 }
 const bowl=new T.BufferGeometry();bowl.setAttribute('position',new T.Float32BufferAttribute(ring,3));bowl.setIndex(idx);bowl.computeVertexNormals()
 custom(bowl,x,z,y,marble).material.side=T.DoubleSide
 disc(x,z,y+50,1.8,.5,chrome)
}

// Maggie seated by the breakfast table (#20, #32). Buffy standing by the piano (#52, #68).
// Build in physical units around each dog's feet. The final plan transform is anisotropic.
function familyDog(name,x,z,heading){
 category=name
 const cairn=name==='Maggie',V=T.Vector3,fur=new Map(),base=cairn?.65:.15
 let seed=cairn?32:68
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const coat=cairn?[0x675d55,0x9b9182,0x534c48,0x847b6e,0x3e3a38]:[0xeadfc8,0xf8f1e2,0xeee6d4,0xded2bb,0xfff9ed]
 const mask=cairn?[0x322c29,0x554943,0x241f1c,0x70645c]:coat
 const ears=cairn?[0x423d39,0x766659,0x312d28]:[0xd9c6aa,0xe7d6bd,0xefe2cf]
 const world=new T.Quaternion().setFromAxisAngle(new V(0,1,0),heading)
 const look=new T.Quaternion().setFromEuler(new T.Euler(cairn?-.21:-.28,cairn?.46:.68,cairn?-.11:.09,'YXZ'))
 const head=new V(0,cairn?24:29,cairn?6:15)
 let face=false
 function vertex(c,p){
  if(!fur.has(c))fur.set(c,{v:[],tri:[]})
  const {v}=fur.get(c),q=p.clone()
  if(face)q.applyQuaternion(look).add(head)
  q.applyQuaternion(world)
  v.push(q.x*660/588,base+Math.max(0,q.y),q.z/(cairn?.8:1.2))
  return v.length/3-1
 }
 // A pointed lock with a curved tip. Corkscrew tips for Buffy, straighter guard hair for Maggie.
 function tuft(c,p,n,len,r){
  const d=new V(random()-.5,-.85,random()-.6).addScaledVector(n,1.3).normalize()
  const u=new V(0,0,1).cross(d).normalize(),v=d.clone().cross(u)
  const a=random()*6.28,turn=cairn?.42:1.9
  const ring=(center,radius,phase)=>{
   for(let k=0;k<3;k++){
    const t=a+phase+k*2.094395
    vertex(c,center.clone().addScaledVector(u,radius*Math.cos(t)).addScaledVector(v,radius*Math.sin(t)))
   }
  }
  ring(p.clone().addScaledVector(n,-r*.55),r,0)
  const mid=p.clone().addScaledVector(d,len*.48).addScaledVector(u,r*.48)
  ring(mid,r*.73,.42)
  const i=vertex(c,p.clone().addScaledVector(d,len).addScaledVector(u,r*Math.cos(turn)).addScaledVector(v,r*Math.sin(turn)))-6
  const f=fur.get(c).tri
  for(let j=0;j<3;j++){
   const l=i+j,k=i+(j+1)%3
   f.push(l,k,l+3,k,k+3,l+3,l+3,k+3,i+6)
  }
  f.push(i,i+2,i+1)
 }
 function form(a,h,b,w,t,d,palette,N=0,length=1,rx=0,rz=0,taper=0){
  const center=new V(a,h,b),rotation=new T.Quaternion().setFromEuler(new T.Euler(rx,0,rz))
  const color=N?palette[0]:palette
  const point=(u,y,v)=>new V(w*u*(1-taper*y),t*y,d*v*(1-taper*y)).applyQuaternion(rotation).add(center)
  const sides=N?16:12,rows=N?12:9
  for(let j=0;j<=rows;j++)for(let k=0;k<sides;k++){
   const theta=Math.PI*j/rows,phi=k*2*Math.PI/sides,r=Math.sin(theta)
   const i=vertex(color,point(r*Math.cos(phi),Math.cos(theta),r*Math.sin(phi)))
   if(!j)continue
   const e=k===sides-1?i+1-sides:i+1
   const f=fur.get(color).tri
   if(j>1)f.push(i-sides,e-sides,i)
   if(j<rows)f.push(i,e-sides,e)
  }
  for(let k=0;k<N;k++){
   const y=(k+.5)/N*2-1,r=Math.sqrt(1-y*y),a=k*2.39996+random()*.21
   const u=r*Math.cos(a),v=r*Math.sin(a),p=point(u,y,v)
   if(!face&&p.y<.5)continue
   const n=new V(u/w,y/t,v/d).normalize().applyQuaternion(rotation)
   const c=palette[Math.floor(random()*palette.length)]
   tuft(c,p,n,length*(.5+random()*.67),length*(cairn?.18:.38))
  }
 }
 const black=0x161419
 // Torso, haunches and planted paws.
 if(cairn){
  form(0,12,0,7,10,10,coat,640,2.9,.52)
  form(0,16,5,6.3,8,6.7,coat,280,2.8,.18)
  form(-6,3,-9,2.4,2.4,8,coat,108,1.9,0,.6)
 }else{
  form(0,17,0,7.1,7.9,15.6,coat,940,1.75)
  form(0,21,11,6.6,10,6.4,coat,460,1.8,.38)
  form(0,21,-15,2.1,4.5,2.3,coat,123,1.6,-.7)
 }
 for(const s of [-1,1]){
  const front=cairn?7:11,back=cairn?-4:-11
  form(4.3*s,cairn?9:10,front,2.25,cairn?8:9,2.2,coat,180,cairn?2:1.6,-.12,s*.08)
  form(4.8*s,1.8,front+1.8,2.55,1.8,3.4,cairn?mask:coat,90,1.2)
  form(5*s,cairn?6:13,back,3.6,cairn?5.5:7,5.2,coat,230,2,.25)
  if(!cairn)form(5*s,6,-12,2.4,5.8,2.5,coat,124,1.35,-.18)
  form(5*s,1.7,back+(cairn?2:0),2.6,1.7,4,coat,90,1.15)
 }
 form(0,head.y-6,head.z-1,6.8,1.1,6.5,cairn?0x673732:0x6b4131)
 form(0,head.y-8,head.z+6,1.38,1.65,.52,cairn?0xb84046:0xbb8745)
 face=true
 form(0,0,0,6.9,6.8,6.3,coat,500,cairn?1.95:1.65)
 for(const s of [-1,1]){
  if(cairn){
   form(5.1*s,5.7,-1,2.5,5.2,1.7,ears,134,1.5,-.16,-s*.34,.82)
   form(5.15*s,6.2,.1,1.8,3.9,.66,0x593e3b,0,1,-.15,-s*.34,.85)
   form(4*s,-1,2.8,2.8,4.1,2.4,mask,180,2.3)
  }else{
   form(6.75*s,-2.2,-.4,2.4,7.2,4,ears,335,1.95,-.15,s*.17,-.12)
  }
  form(2.85*s,.7,5.53,1.53,1.64,1.22,cairn?0x332821:0x967a5f)
  form(2.85*s,.68,5.96,1.15,1.22,1.19,0x281810)
  form(2.85*s,.75,6.52,.91,1,.83,black)
  form(2.85*s-.27,1.18,7.24,.28,.28,.17,0xfff9ee)
  form(3*s,2.72,4.85,2.5,1,1.55,coat,65,1.2,0,-s*.22)
 }
 form(0,-3.85,5.8,3.05,1.8,2.7,mask,138,cairn?2.15:1.27)
 form(0,-3.06,6.65,3.12,.86,2.31,black)
 if(!cairn)form(0,-3.86,8.43,1.2,1.51,.61,0xc96d73,0,1,-.28)
 for(const s of [-1,1])form(1.36*s,-1.93,6.15,2.16,1.65,2.75,mask,118,cairn?1.7:1.18)
 form(0,-.8,8.47,1.98,1.32,1.22,black,0,1,0,0,-.22)
 for(const s of [-1,1])form(s*.95,-.91,9.45,.42,.28,.2,0x060607)
 form(-.43,-.23,9.48,.53,.13,.08,0x686267)
 for(const [color,{v,tri}] of fur){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(tri);g.computeVertexNormals()
  custom(g,x,z,0,color)
 }
}

// North is breakfast. The brickwork and hearth are part of the scale model.
const plaid=0x26354d,cane=0xbd8142,portrait=0x364f72
function familyShell(){
 category='Family finishes'
 // Only the top shows above the sofa in #57 and #74. The grille runs to the baseboard.
 const bottom=8.5,top=87,opening=top-bottom-4,slats=Math.round(opening/2.15)
 B(373,335,2,45,bottom,top-bottom,trim)
 B(374.2,335,.6,41,bottom+2,opening,0x726b60)
 for(let i=0;i<slats;i++)B(375,335,1,41,bottom+2+i*opening/slats,1.45,trim)
 B(375,335,1,2,bottom+2,opening,trim)
 for(const z of [407,483])for(let j=0;j<3;j++)for(let k=0;k<3;k++)
  B(599+k*10.3,z,9.8,.6,.5+j*4.6,4.05,[0x673d32,0x884c38,0x704235][(k+j)%3])
 // The view through the centered window faces the street.
 B(514,552,68,1,45,94,0xcadce1)
 for(const x of [481,514,547])B(x,550,3,3,44,96,trim)
 B(514,550,68,3,91,3,trim)
 for(let i=0;i<12;i++)B(514,548,67,4,137-i*1.2,.86,ivory)
 // Three shaded lights on the brass fan.
// #44. Keep the centerline of the pull chain. Model the motor, blades and
// fluted glass at physical scale before applying the two plan factors.
;(()=>{
 category='R36 fixed hearth'
 const enamel=0xe6dac4,brass=0xb47d40,tau=2*Math.PI
 function mount(g,c,angle=0){
  g.rotateY(angle).scale(660/588,1,1/1.2)
  custom(g,515,400,0,c)
 }
 function spin(profile,c,n=32){
  const g=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n)
  if(c)mount(g,c)
  return g
 }
 spin([[0,152],[1.5,152],[1.5,160],[3.3,160],[4,161],[6,165],[7.1,166],[7.1,168],[0,168]],enamel)
 spin([[0,135],[5,135],[6.1,136],[6.1,141],[10,141],[12,143],[12,148],[11,150],[8,151.5],[3,152],[0,152]],enamel)
 for(const [r,h] of [[1.8,158.9],[12.15,144.6],[12.13,145.6],[6.3,136.5],[6.3,139.9],[7.2,166.4]])spin([[r-.5,h],[r,h],[r,h+.49],[r-.5,h+.49]],brass)
 for(let i=0;i<26;i++)mount(new T.BoxGeometry(.4,1.62,.84).rotateX(.35).translate(12,147.5,0),0x584336,i*tau/26)
 for(let i=0;i<4;i++){
  const a=.54+tau*i/4
  const blade=soft(515,400,143,37,10.1,1.12,0xc9af86,.26)
  blade.geometry.rotateX(.17).translate(34,0,0).rotateY(a).scale(660/588,1,1/1.2)
  for(const s of [-1,1]){
   const curve=new T.CatmullRomCurve3([[9,143,0],[14,142.1,s*1.2],[17,142.1,s*2.32],[21,142.1+s*.35,s*2]].map(p=>new T.Vector3(...p)))
   mount(new T.TubeGeometry(curve,8,.68,6),brass,a)
   mount(new T.CylinderGeometry(.9,.9,.48,10).translate(20,142.12-s*.35,s*2),brass,a)
  }
 }
 for(let i=0;i<3;i++){
  const angle=.2+tau*i/3
  const arm=new T.CatmullRomCurve3([[3,136,0],[6,135,0],[8,136,0],[10,134,0]].map(p=>new T.Vector3(...p)))
  mount(new T.TubeGeometry(arm,12,.95,8),brass,angle)
  function fit(g,c){mount(g.rotateZ(.48).translate(10,134,0),c,angle)}
  fit(spin([[0,-3],[3,-3],[3.5,-2],[3.1,-1],[2.4,.5],[0,.5]]),brass)
  const g=spin([[2.6,-2.8],[3.9,-3.2],[4.85,-5.4],[4.95,-8],[5.6,-10],[6.4,-11.4],[6.3,-11.9],[5.82,-11.84],[4.65,-9],[4.4,-6],[2.2,-3]],null,48)
  const p=g.attributes.position
  for(let k=0;k<p.count;k++){
   const h=p.getY(k),wave=Math.cos(tau*Math.floor(k/11)/6),f=1+wave*.036
   p.setXYZ(k,p.getX(k)*f,h+Math.max(0,-h-8)*.155*wave,p.getZ(k)*f)
  }
  g.computeVertexNormals();fit(g,0xffedc6)
  fit(new T.SphereGeometry(3.18,16,12).translate(0,-9.9,0),0xfff1cf)
 }
 rod([515,136,400],[515,111,400],.17,brass)
 for(let i=0;i<29;i++)custom(new T.SphereGeometry(.29,6,4),515,400,135-i*.83,brass)
 turnedLeg(515,400,108,[[0,0],[1,0],[1.38,1.2],[.63,3.4],[0,3.4]],walnut)

 // Preserve the family-approved brick projections and mortar joints. Add
 // offset UV faces on the west, the three-course cap and both returns.
 const v=[],uv=[],ix=[]
 let n=0
 function face(a,b,c,d){
  const i=v.length/3,u=((n*11)%6+.03)/6,w=((n*7+Math.floor(n/6))%10+.03)/10
  for(const [x,y,z] of [a,b,c,d])v.push(x-625,y,z-445)
  uv.push(u,w,u+.155,w,u+.155,w+.094,u,w+.094)
  ix.push(i,i+1,i+2,i,i+2,i+3);n++
 }
 for(let j=0;j<36;j++){
  const h=.775+j*4.6
  for(let k=0;k<(j<3?5:1);k++){
   const x=k?593.67:624.13
   for(let l=407-((j+Math.max(0,k-1))%2)*7;l<483;l+=14){
    const a=Math.max(407,l)+.34,b=Math.min(483,l+14)-.34
    if(k<=1)face([x,h,a],[x,h,b],[x,h+4,b],[x,h+4,a])
    if(k&&j===2){
     const p=593.73+(k-1)*7.875,q=p+7.41
     face([p,14.105,a],[p,14.105,b],[q,14.105,b],[q,14.105,a])
    }
   }
  }
  for(const side of [-1,1]){
   const z=445+side*38.43
   for(let x=625.9-(j%2)*8.4;x<656.4;x+=16.8){
    const l=Math.max(625.9,x)+.38,r=Math.min(656.4,x+16.8)-.38
    if(r<=l)continue
    const a=side>0?l:r,b=side>0?r:l
    face([a,h,z],[b,h,z],[b,h+4,z],[a,h+4,z])
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ix);g.computeVertexNormals();custom(g,625,445,0,0x36b404)
})()


}
function familyRoom(){
 {
// Study 36, family sofa and its wide chair. Dimensions are physical scene
// units (1.75/inch) BEFORE the plan's different east and south scale factors.
category='R36 loose upholstery'
const cloth=0x36ac01,blanket=0x36ac02,cord=0x132135,rail=0x44241c,foot=0x301815
const repeat=8.4, tau=Math.PI*2
const {sin,cos,abs,sqrt,exp,PI,pow,max,min}=Math
const mix=(a,b,u)=>a+(b-a)*u
const pulse=(a,b,w)=>exp(-((a-b)**2)/(w*w))
const ease=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
const range=n=>Array.from({length:n+1},(_,i)=>i/n)
// Cubic interpolation of section coordinates. Keep knots at the full edges
// of each roll and in the little return fold between lumbar and head pads.
function section(knots,t,loop=false){
 const k=Math.floor(t),f=t-k
 const row=i=>knots[loop?(i+knots.length)%knots.length:max(0,min(i,knots.length-1))]
 return row(k).map((b,j)=>{
  const a=row(k-1)[j],c=row(k+1)[j],d=row(k+2)[j]
  return b+.5*f*((c-a)+f*((2*a-5*b+4*c-d)+f*(3*(b-c)+d-a)))
 })
}
const norm=a=>{const h=Math.hypot(...a)||1;return a.map(x=>x/h)}
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u]
const sub=(p,q)=>p.map((v,i)=>v-q[i])
const add=(p,q,r=1)=>p.map((v,i)=>v+q[i]*r)
function lengthMap(points){
 let lengths=[0]
 for(let j=1;j<points.length;j++)lengths.push(lengths[j-1]+Math.hypot(...sub(points[j],points[j-1])))
 return lengths
}
// Every pad is cut into its actual panels. Keeping the panels in a single
// buffer per finish avoids a draw call per hem, tassel or piece of boxing.
function seating(cx,cz,yaw,chair){
 const layers=new Map(),c=cos(yaw),s=sin(yaw)
 function layer(key){
  if(!layers.has(key))layers.set(key,{p:[],uv:[],f:[]})
  return layers.get(key)
 }
 function vertex(m,[x,y,z,u=0,v=0]){
  m.p.push((x*c+z*s)/(588/660),y,(z*c-x*s)/1.2)
  m.uv.push(u,v)
 }
 function patch(key,us,vs,sample,reverse=false){
  const m=layer(key),base=m.p.length/3,n=us.length
  for(let j=0;j<vs.length;j++)for(let i=0;i<n;i++){
   const a=base+j*n+i
   vertex(m,sample(us[i],vs[j],i,j))
   if(i&&j){
    if(reverse)m.f.push(a-n-1,a,a-n,a-n-1,a-1,a)
    else m.f.push(a-n-1,a-n,a,a-n-1,a,a-1)
   }
  }
 }
 // Sweep a cord through actual sampled vertices. The transported normal
 // prevents a twist where a nearly straight welt rounds a corner.
 function piping(line,r,key,loop=true,sides=6){
  const m=layer(key),base=m.p.length/3,n=line.length
  function tangent(j){
   const A=line[j?j-1:loop?n-1:0],B=line[j<n-1?j+1:loop?0:n-1]
   return norm(sub(B,A))
  }
  function basis(D,N){
   if(abs(D[0]*N[0]+D[1]*N[1]+D[2]*N[2])>.98)N=abs(D[2])<.78?[0,0,1]:[1,0,0]
   const Q=norm(cross(D,N))
   return [cross(Q,D),Q]
  }
  const frames=[]
  let twist=0,N=[0,1,0]
  for(let j=0;j<n;j++){
   const frame=basis(tangent(j),N)
   frames.push(frame)
   N=frame[0]
  }
  if(loop){
   // Compensate for the small rotation accumulated around a curved hem.
   const [P,Q]=basis(tangent(0),N),[first]=frames[0]
   const dot=v=>v[0]*first[0]+v[1]*first[1]+v[2]*first[2]
   twist=Math.atan2(dot(Q),dot(P))
  }
  for(let j=0;j<n;j++){
   const [N,Q]=frames[j]
   const radius=typeof r==='function'?r(j/(n-1)):r
   for(let i=0;i<sides;i++){
    const a=tau*i/sides+twist*j/n
    vertex(m,add(add(line[j],N,radius*cos(a)),Q,radius*sin(a)))
    if(j||loop){
     const u=base+j*sides,v=base+((j+n-1)%n)*sides,k=(i+1)%sides
     m.f.push(v+i,v+k,u+k,v+i,u+k,u+i)
    }
   }
  }
 }
 const count=chair?1:3,seatWidth=chair?38.4:42,inside=seatWidth*count/2
 const armScale=chair?.879:1,half=inside+armScale*16.2
 const shifts=chair?[2]:[0,1,3]
 // Front and back edges live on the same sample grid as the side panels.
 const across=range(32).map(u=>-cos(u*PI)),depth=range(24).map(u=>-cos(u*PI))
 const high=[-1,-.96,-.86,-.65,-.38,0,.38,.65,.86,.96,1]
 function around(a,b,pt){
  return a.slice(1).map(u=>pt(u,-1)).concat(b.slice(1).map(v=>pt(1,v)),
   a.slice(1).map(u=>pt(-u,1)),b.slice(1).map(v=>pt(-1,-v)))
 }
 for(let i=0;i<count;i++){
  const mid=(i-(count-1)/2)*seatWidth,k=shifts[i]
  function pos(u,v,h){
   // A slightly flattened sitting area inside the seam, compressed at the
   // rear, with a small crown left along the front. Round all four corners.
   const sx=abs(u),sz=abs(v)
   const X=u*(seatWidth/2-.024-1.38*pow(sz,13)-.56*pow(h,6))+.17*sin(3*v+k)*v
   const wrinkle=pow(sx,7)*(.24*cos(14*h+k)+.11*sin(31*u-3*h+1.7*k))
   const Z=6.24+v*(22.41-1.59*pow(sx,13)-.72*pow(h,6)+.39*(1-h*h))
     +.13*k+.27*sin(4*u+k)+wrinkle*pow(sz,5)+.51*(1-u*u)*v
   const lip=.74*pulse(v,.73,.41)
   const wear=(1.81+.34*sin(k*2))*pulse(u,.034*cos(k),.63)*pulse(v,-.08,.61)
   const pinch=.31*pow(sx,8)*sin(v*17+k)+.16*pow(sz,8)*sin(u*15-v*2+k)
   const trough=(.49+.25*sin(k*2))*pulse(u,.22*sin(k+1),.48)*pow(sz,3)
   const top=31.04+.53*v+lip-wear+pinch-.72*pow(sx,6)-.97*pow(sz,6)-trough
   const bottom=18.3+.44*pow(sx,4)+.86*pow(sz,6)-.23*v+.45*pinch-.21*trough
   return [mid+X,mix(bottom,top,(h+1)/2),Z]
  }
  // Matched stripes over the front and beneath the raised welt.
  const mapX=x=>(x+.16*sin(k*3))/repeat+.48
  for(const sign of [-1,1]){
   patch(cloth,across,depth,(u,v)=>{
    const [x,y,z]=pos(u,v,sign)
    return [x,y,z,mapX(x),(28.5-z)*sign/repeat+.59]
   },sign===1)
   patch(cloth,across,high,(u,h)=>{
    const [x,y,z]=pos(u,sign,h)
    return [x,y,z,mapX(x),(y-30.1)/repeat+.67]
   },sign===-1)
   patch(cloth,depth,high,(v,h)=>{
    const [x,y,z]=pos(sign,v,h)
    return [x,y,z,(z-28)/repeat+.06,(y-30.1)/repeat+.67]
   },sign===1)
   piping(around(across,depth,(u,v)=>pos(u,v,sign)),.232,cord)
  }
 }
 // Trimmed, softly domed cover panel inside a sewn outline.
 // rim runs clockwise as seen from outside unless reverse is set.
 function inset(key,rim,center,bulge,map,reverse=false){
  const m=layer(key),n=rim.length,base=m.p.length/3
  for(const f of [1,.94,.77,.51,.23]){
   const first=m.p.length/3
   for(let i=0;i<n;i++){
    const q=add(add(center,sub(rim[i],center),f),bulge,sqrt(1-f*f))
    vertex(m,[...q,...map(...q)])
    if(first!==base){
     const a=first+i,b=first+(i+1)%n
     if(reverse)m.f.push(a-n,b-n,b,a-n,b,a)
     else m.f.push(a-n,b,b-n,a-n,a,b)
    }
   }
  }
  const end=m.p.length/3,mid=add(center,bulge)
  vertex(m,[...mid,...map(...mid)])
  for(let i=0;i<n;i++){
   const a=end-n+i,b=end-n+(i+1)%n
   if(reverse)m.f.push(a,b,end)
   else m.f.push(a,end,b)
  }
 }
 // Profile along the width of the padded front rail and the lower back.
 // The latter tucks underneath each overhanging shoulder.
 function railSection(key,width,knots,center,r){
  const n=knots.length*2,rows=range(n).map(v=>section(knots,v*knots.length,true))
  const lengths=lengthMap(rows)
  const shape=(u,[a,b])=>[width*u,
   mix(a,center[0],pow(u,32)*r*.041),mix(b,center[1],pow(u,32)*r*.033)]
  patch(key,across,rows,(u,row,i,j)=>{
   const [x,y,z]=shape(u,row)
   return [x,y,z,x/repeat+.50,lengths[j]/repeat-.16]
  })
  for(const side of [-1,1]){
   const rim=rows.slice(0,-1).map(row=>shape(side,row))
   inset(key,rim,[side*width,...center],[side*r,0,0],
    (x,y,z)=>[z/repeat+.36,y/repeat+.2],side<0)
  }
 }
 railSection(cloth,inside+1.22,[
  [6,25.4],[6.9,26.8],[9,27.42],[13,27.72],[16.9,27.14],[18.67,25.7],
  [18.95,22.9],[18.88,16],[18.7,-2],[18.6,-19],[17.6,-26.7],[12,-27],
  [7,-26.5],[6,-24],[5.92,-17],[5.92,2],[5.92,18],[5.94,22.4]],[12,0],1.4)
 railSection(cloth,half-7.76,[
  [14,-16.8],[28,-17.8],[40,-18],[45,-18.6],[47.2,-20],[48.5,-23],
  [48.53,-25.8],[47.8,-27.5],[44,-28.3],[28,-28.6],[9,-28.1],[6.25,-27],
  [6.25,-22],[8,-18.5]],[32,-23],1.25)
 // Photo 57 shows a continuous dark base, with a small glint on each
 // recessed foot. Use the same stepped trim under the companion chair.
 railSection(rail,half-4.5,[
  [2.3,25.25],[2.55,25.79],[4,25.8],[5.32,25.8],[5.65,26.09],[6.15,26.09],
  [6.39,25.54],[6.46,24.5],[6.47,19],[6.47,7],[6.47,-6],[6.47,-16],[6.47,-23],[6.46,-25.6],[6.4,-26.65],[5.8,-26.86],
  [2.6,-26.84],[2.21,-26.1],[2.18,-24.75],[2.18,-21],[2.18,-12],[2.18,0],[2.18,12],[2.18,20],[2.2,23.7],[2.2,24.6]],[4,0],.41)
 for(const i of chair?[-1,1]:[-1,0,1]){
  for(const j of [-1,1]){
   const x=i*(half-9.9),z=j*22.14
   const turned=[[2.9,.4],[3.12,.68],[3.15,.96],[3.6,1.26],[3.78,1.72],
     [3.71,2.33],[3.46,2.83],[3.64,3.1],[3.68,3.64],[3.3,3.95]]
   patch(foot,range(16),turned,(u,[r,y])=>[x+sin(tau*u)*r,y,z+cos(tau*u)*r])
   if(j>0){
    patch(0x94643d,range(10),range(5),(u,v)=>{
     const a=tau*u,b=v*PI*.92-PI*.46
     return [x+.51*sin(a)*cos(b),4.1+.51*sin(b),25.76+.29*cos(a)*cos(b)]
    })
   }
  }
 }
 // An outward roll above a narrow upright. The rim itself and the face
 // inset follow the same bent scroll all the way down to the seat.
 const scroll=[[.02,17.5],[-.19,25.6],[-.44,32.1],[.38,36.95],[2.26,40.24],
  [4.59,42.96],[7.85,44.44],[11.64,44.19],[14.68,42.94],[16.34,40.08],
  [16.26,37.42],[14.69,35.18],[12.28,34.42],[10.42,34.46],[9.34,34.14],
  [9.07,32.93],[9.65,29.5],[10.94,22.3],[11.62,16.4],[11.94,10.9],
  [11.62,7.27],[10.23,6.32],[7.42,6.04],[2.41,6.02],[.33,6.59],[.02,8.8]]
 const arc=range(scroll.length*3).map(v=>section(scroll,v*scroll.length,true))
 const run=lengthMap(arc)
 for(const side of [-1,1]){
  function roll(t,[x,y]){
   const lift=ease((y-17)/24)
   const rise=4.3*(1-ease(t*1.36))-.86*pulse(t,.58,.23)
   const pinch=(.1*sin(26*t+side)+.079*sin(1.19*x-17*t))*(.32+.68*lift)
   const a=x+(lift*.57+pinch)*sin(t*PI)-.55*pow(2*t-1,10)*(x-6)/10
   const b=y+lift*(rise+pinch-.78*pow(2*t-1,10))
   const d=-25.94+53.31*t-.41*lift+.14*side*sin(t*8)+.53*(1-lift)
   return [side*(inside+a*armScale),b,d]
  }
  patch(cloth,depth,arc,(u,row,i,j)=>{
   const p=roll((u+1)/2,row)
   return [...p,p[2]/repeat+.16,run[j]/repeat+.28]
  },side===-1)
  for(const end of [0,1]){
   const normal=end?1:-1
   const rim=arc.slice(0,-1).map(p=>roll(end,p))
   const center=roll(end,[5.69,38.15])
   inset(cloth,rim,center,[0,0,normal*(end?.96:.42)],
    (x,y,z)=>[(side*x-inside)*.994/repeat-.04,y/repeat+.13],side!==normal)
   if(end){
    piping(rim,.28,cord)
    // The smaller welt wraps inside the roll on the front face in 66.
    const inner=rim.slice(1,45).map(q=>add(add(center,sub(q,center),.879),[0,0,.462]))
    piping(inner,.165,0x203945,false)
   }
  }
 }
 // Two horizontal lobes, with a deep crease where they meet. The shoulders
 // flare out over the scrolls, while each lumbar pad fits between the arms.
 const profiles=[
  [[28.5,-8.25],[29.45,-5.21],[31.76,-3.54],[35.16,-3.17],[38.24,-3.91],
   [40.42,-5.63],[42.33,-8.54],[43.04,-11.46],[43.1,-15.82],[42.4,-19.21],
   [39.09,-20.2],[31.52,-20.24],[28.21,-18.29],[27.5,-12.7]],
  [[42.08,-10.4],[42.84,-7.82],[44.86,-6.12],[48.26,-5.41],[52.33,-5.87],
   [56.51,-6.91],[60.44,-8.35],[63.76,-10.47],[65.86,-13.12],
   [66.76,-16.42],[66.83,-19.5],[65.93,-22.66],[64.34,-24.78],
   [61.98,-26.26],[58.68,-26.91],[53.36,-26.78],[47.98,-25.48],
   [43.04,-23.68],[41.4,-20.25],[41.13,-15.15]]
 ]
 function pad(i,u,[y,z],upper){
  const phase=shifts[i],a=abs(u),U=pow(a,7),V=pow(a,22)
  const far=(i===0&&u<0)||(i===count-1&&u>0)
  const centerY=upper?53.65:35.1,centerZ=upper?-16.42:-12.6
  const slope=ease((y-centerY)/14+.54)
  const fold=pulse(y,42.6,4.83)
  const shoulder=far&&upper
  const dip=(.41*sin(phase*6.81+u*3.74)-.39*cos(2*u)+.31*sin(u*6+phase*.9))
  const pressure=.32*sin(17*u+phase+y*.28)+.2*sin(y*1.45+phase+u*6)
  const b=shoulder?ease((a-.5)*2):0
  const shoulderH=shoulder?
    4.39*b*(1-ease((y-40.8)/17.8))-(3.21*b+2.44*V)*ease((y-52.2)/15.5):0
  const x=(i-(count-1)/2)*seatWidth+u*(seatWidth/2-.06+(shoulder?10.61:0))
   +u*(.23-.84*fold-.97*slope*slope)
  const Y=y+dip*(.65+.27*upper)+(.25+.07*upper)*U*pressure+shoulderH
    -(U*.037+V*.063)*(y-centerY)-.46*fold*(1-a*a)
  const tuck=.34*pulse(a,.92,.09)*sin(11*u+phase+.68*y)+.205*U*sin(.94*y+7*u)
  const Z=z+((.113*U+.158*V)*(centerZ-z))+.36*dip+.29*U*pressure+tuck
   +.33*sin(.38*y+phase+.65*u)+.25*sin(1.87*u+phase)
  return [x,Y,Z]
 }
 for(let i=0;i<count;i++)for(const upper of [0,1]){
  const knots=profiles[upper],n=knots.length
  const rows=range(n*2).map(t=>section(knots,n*t,true)),arcs=lengthMap(rows)
  patch(cloth,across,rows,(u,row,r,t)=>{
   const [x,y,z]=pad(i,u,row,upper)
   const shoulder=upper&&((i===0&&u<0)||(i===count-1&&u>0))
   const drift=shoulder?1.56*pow(u,7):.46*pow(u,5)
   return [x,y,z,(x+drift)/repeat+.49+.052*sin(u*2+i),arcs[t]/repeat+.33]
  })
  for(const side of [-1,1]){
   const rim=rows.slice(0,-1).map(row=>pad(i,side,row,upper))
   const sum=rim.reduce((a,p)=>add(a,p),[0,0,0])
   const center=sum.map(x=>x/rim.length)
   const edge=(side>0?i===count-1:i===0)
   inset(cloth,rim,center,[side*(edge?2.37:1.21),0,0],
    (x,y,z)=>[edge?z/repeat+.23:(x-center[0])*.055+.078,y/repeat],side<0)
  }
 }
 if(!chair){
  // Drape the woven throw over the actual upper section. Bridge the small
  // valleys between pads and ruffle each edge. v=0 is the front binding.
  const upper=profiles[1],us=range(74),vs=range(38)
  const arc=lengthMap(vs.map(v=>section(upper,5.99+v*9.65)))
  function wrap(u,v){
   const t=5.99+9.65*v+.24*sin(u*tau*1.3+.9)+.147*cos(u*tau*2.8)
    -.4*pow(2*u-1,6)*(1-v)
   const [y,z]=section(upper,t)
   const [dy,dz]=norm(sub(section(upper,t+.01),section(upper,t-.01)))
   const x=-1.7+71.6*(u-.5)+.75*sin(v*5.3+u*1.7)+.34*sin(v*7.2+u*5.4)
   const lean=(1+pow(2*u-1,10))*sin(7*v+u*tau*6)
   const seam=pulse(abs(x),seatWidth/2,3.53)
   const show=1.11+.17*sin(1.48*x+v*3)+.31*sin(.48*x+v*2)
    +.18*lean+.42*pow(2*u-1,12)-.38*seam+.18*sin(x*.22)
   const drop=-.40*seam-.38*cos(.14*x)-.08
   return [x,y-dz*show+drop,z+dy*show+.23*sin(.21*x),u,v]
  }
  patch(blanket,us,vs,(u,v,i,j)=>{
   const [x,y,z]=wrap(u,v)
   return [x,y,z,.003+u*.994,.004+.992*arc[j]/arc.at(-1)]
  })
  // Keep the back of the free edge finished at the ends of the folds.
  patch(blanket,us,vs,(u,v,i,j)=>{
   const [x,y,z]=wrap(u,v),[a,b,d]=sub(wrap(u,v+.001),wrap(u,v-.001))
   const m=.25/Math.hypot(b,d)
   return [x,y+d*m,z-b*m,.003+u*.994,.004+.992*arc[j]/arc.at(-1)]
  },true)
  piping(around(us.map(x=>2*x-1),vs.map(x=>2*x-1),
   (a,b)=>wrap((a+1)/2,(b+1)/2).slice(0,3)),.224,0x1b3031)
  // A free bundle contains three twisted strands in varied combinations.
  // Start at the exact mesh edge and let the strands settle along the back.
  let state=570066
  const rand=()=>((state=(state*1664525+1013904223)>>>0)/4294967296)
  const threads=[0x8d382d,0xdbcaad,0x192a30,0xb55a40,0xb89277]
  for(let i=0;i<141;i++){
   const u=(i+.5)/141,twist=rand()*tau,q=(rand()-.5)*.73
   const fall=6.1+.36*sin(i*.27)+1.24*rand()
   for(let j=0;j<3;j++){
    const d=tau*j/3+twist,n=rand()*.37
    const line=range(6).map(v=>{
     const [x,y,z]=wrap(u,-v*fall/39.6)
     const a=d+v*6.92
     return [x+q*v+.227*cos(a)+v*v*q+.255*sin(11*v+twist),y-v*(.45+n),z+.194*sin(a)+v*n]
    })
    piping(line,v=>.174*(1-.28*v*v),threads[(i+j+Math.floor(rand()*2))%5],false,4)
   }
  }
 }
 for(const [key,{p,uv,f}] of layers){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(f)
  g.computeVertexNormals()
  custom(g,cx,cz,0,key)
 }
}
seating(409,397,PI/2,false)
// The old plan yaw was .23 rad before the anisotropic stretch.
seating(555,514,PI+.158,true)

 }
 fence(409,397,68,134);fence(555,514,84,69)
 category='Family portrait'
 // 3000 by 2112, untrimmed, above the west sofa.
 for(const [x,w,h,c] of [[373.5,70,64,walnut],[374.7,69,62,gilt],[375.6,66,59,edgeWood],[376.2,65,57,gilt],[377,63,54,ivory],[377.7,60,50.688,portrait]])
  B(x,397,x===373.5?3:1,w,113-h/2,h,c)
// Photo 44 at the window and 57, 64 and 72 at the sofa. Work in physical
// scene units so both lamps stay round after the house's plan correction.
;(()=>{
 category='R36 loose lamps'
 const sx=588/660,sz=1.2,{sin,cos,PI}=Math,tau=PI*2
 const walnut=0x36ad03,scroll=0x36ad01,linen=0x36ad02,lit=0x36ad04,
       trim=0x923b24,aged=0xb88543,patina=0x6a4628,gilt=0xd2a05a,
       honey=0xb77c3b,ink=0x302322,rope=0xd5c1a0
 for(const [cx,cz,drum] of [[403,305,true],[481,531,false]]){
  fence(cx,cz,42,33)
  const X=x=>cx+x/sx,Z=z=>cz+z/sz
  const point=(x,y,z)=>[X(x),y,Z(z)]
  function put(g,key,x=0,z=0,h=0){
   g.scale(1/sx,1,1/sz)
   return custom(g,X(x),Z(z),h,key)
  }
  function spin(key,profile,x=0,z=0,repeat=1,phase=0,n=48){
   const g=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),n)
   const uv=g.attributes.uv
   for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*repeat+phase,profile[i%profile.length][2]??uv.getY(i))
   put(g,key,x,z)
  }
  function path(key,r,points,n=18){
   const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
   put(new T.TubeGeometry(curve,n,r,6,false),key)
  }
  // The top in 44 has six straight edges. The glass spans a shallow rebate,
  // above six square posts, a skirt and a second, lower platform.
  const wood=[],uv=[],ix=[]
  function quad(a,b,c,d,uvs){
   const i=wood.length/3
   wood.push(...a,...b,...c,...d);uv.push(...uvs)
   ix.push(i,i+1,i+2,i,i+2,i+3)
  }
  const R=23.85
  for(let i=0;i<6;i++){
   const a=(i+.5)*tau/6,b=a+tau/6
   function rim(profile){
    for(let j=1;j<profile.length;j++){
     const [r,y]=profile[j-1],[s,h]=profile[j]
     const p=(t,r,y)=>[sin(t)*r,y,cos(t)*r]
     const v=.19*i+y/29+r/37,w=.19*i+h/29+s/37
     quad(p(a,r,y),p(b,r,y),p(b,s,h),p(a,s,h),[0,v,.76,v,.76,w,0,w])
    }
   }
   rim([[19.9,34.1],[22.75,34.1],[23,34.4],[23,38.6],[19.9,38.6],[19.9,34.1]])
   rim([[19.1,38.4],[R-.27,38.4],[R,38.65],[R,39.69],[R-.31,40],[20,40],[20,39.28],[19.1,39.28],[19.1,38.4]])
   rim([[.01,6.2],[21,6.2],[21.6,6.45],[21.6,8.95],[21.38,9.18],[.01,9.18]])
   const post=(t,h)=>[21*sin(a)+2.23*sin(t),h,21*cos(a)+2.23*cos(t)]
   for(let k=0;k<4;k++){
    const t=a+(k+.5)*PI/2,u=t+PI/2,p=i*.31+k*.166
    quad(post(t,.32),post(u,.32),post(u,38.4),post(t,38.4),[0,p,0,p+.14,1,p+.14,1,p])
   }
  }
  const frame=new T.BufferGeometry()
  frame.setAttribute('position',new T.Float32BufferAttribute(wood,3))
  frame.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  frame.setIndex(ix);frame.computeVertexNormals();put(frame,walnut)
  put(new T.CylinderGeometry(19.96,19.96,.72,6,1,false,PI/6),0xf0efce,0,0,39.64)
  // Polished base and two independently turned lobes with the scrolling
  // decoration wrapped around the circumference, as visible in 57 and 72.
  spin(ink,[[0,40],[6.1,40],[6.5,40.18],[6.58,41.2],[6.4,41.65],[0,41.65]])
  spin(aged,[[6.38,41.1],[6.62,41.24],[6.62,41.5],[6.2,41.82],[5.4,42.1],[0,42.1]])
  spin(honey,[[0,41.91],[5.6,41.91],[5.88,42.36],[5.7,42.97],[4.53,43.73],[3.97,44.51],[3.68,45.5],[3.95,46.55],[4.93,47.62],[0,47.62]])
  for(const [y,offset] of [[47.3,.38],[58.27,.04]]){
   spin(scroll,[[4.22,y,0],[4.99,y+.42,.06],[5.76,y+.98,.14],[6.38,y+1.84,.25],
    [6.72,y+2.76,.37],[6.8,y+3.62,.5],[6.63,y+4.56,.62],[6.2,y+5.38,.73],
    [5.48,y+6.27,.86],[4.7,y+6.96,.96],[4.56,y+7.26,1]],0,0,6,offset+(drum?.21:0),72)
  }
  spin(honey,[[4.43,54.4],[4.73,54.65],[4.64,55],[4.55,56.34],[4.62,57.81],[4.73,58.22],[4.34,58.65]])
  for(const y of [54.78,55.2,57.66,58.08])spin(aged,[[4.56,y-.11],[4.745,y],[4.6,y+.12]])
  spin(honey,[[4.48,65.32],[4.61,66],[4.78,67.15],[4.69,67.69],[3.46,68.29],[1.54,68.95],[1.26,69.25],[0,69.25]])
  spin(trim,[[4.63,66.34],[4.9,66.51],[4.94,66.87],[4.78,67.1]])
  spin(gilt,[[1,69],[1.32,69.36],[1.4,69.98],[1.1,70.52],[.66,70.93],[.61,71.05],[0,71.05]])
  // Socket, rotary switch, incandescent bulb, harp and inset spider.
  spin(patina,[[.65,70.94],[.65,74.5],[1.7,75.31],[1.7,79.91],[0,79.91]])
  for(const y of [74.72,75.64,78.71,79.44])spin(aged,[[1.51,y-.2],[1.86,y],[1.56,y+.23]],0,0,1,0,24)
  rod(point(1.5,77,0),point(2.84,77,0),.26,aged)
  rod(point(2.71,77,0),point(3.66,77,0),.68,ink)
  spin(drum?0xfff1cf:0xece5d7,[[1.45,79.71],[1.55,80.87],[1.95,82.39],[3.05,84.56],[3.18,85.84],[2.97,86.88],[2.31,87.96],[1.21,88.66],[0,88.9]],0,0,1,0,28)
  const low=drum?72.62:72.33,high=drum?102.9:95.25,bottom=drum?14.12:18.25,top=drum?13.37:5.64
  const hub=high-(drum?3.6:1.33)
  for(const sign of [-1,1])path(aged,.182,[[0,74.26,0],[sign*3.3,75.11,0],[sign*4.8,78,0],[sign*4.96,hub-5.1,0],[sign*3.36,hub-1.1,0],[0,hub,0]])
  for(let i=0;i<3;i++){
   const a=tau*i/3+.53
   rod(point(0,hub,0),point((top-.07)*sin(a),high-.22,(top-.07)*cos(a)),.143,patina)
  }
  spin(aged,[[0,hub-.43],[.94,hub-.43],[1.07,hub],[.61,hub+.41],[.43,hub+1.2],[0,hub+1.51]],0,0,1,0,20)
  // Smooth woven shades with bound hems. A russet stripe on the tall
  // drum is especially clear against the dark wall in photo 57.
  const r=h=>bottom+(h-low)*(top-bottom)/(high-low)
  spin(drum?lit:linen,[[bottom,low,.002],[r(low+1),low+1,.034],[r(high-1),high-1,.967],[top,high,.998]],0,0,2,0,64)
  for(const d of [1,-1]){
   const y=d===1?low:high,h=y+d*.68
   const hem=[[r(y)-.23,y],[r(y)+.05,y],[r(y)+.14,y+.16*d],[r(h)+.1,h],[r(h)-.18,h],[r(y)-.23,y]]
   const stripe=[[r(h)+.066,h],[r(h+.34*d)+.066,h+.34*d]]
   spin(rope,d===1?hem:hem.reverse())
   if(drum)spin(trim,d===1?stripe:stripe.reverse())
  }
  if(drum){
   // Periodicals tucked alongside the sofa in 57 and 74.
   for(let i=0;i<3;i++){
    const x=12.23+i*.21,y=40+i*.49
    B(X(x),Z(1),9.74/sx,14.42/sz,y,.455,0xe1d5bd)
    B(X(x),Z(1),9.85/sx,14.56/sz,y+.44,.06,[0x913f2a,0x335959,0x374655][i])
   }
   B(X(12.65),Z(.14),7.8/sx,7.82/sz,41.5,.03,0x9b7854)
   for(let i=0;i<3;i++)B(X(11.67),Z(-5.24+i*.49),5.86/sx,.21,41.51,.05,rope)
   path(ink,.218,[[-5,40.84,0],[-8,40.25,-.87],[-20,40.25,-2],[-23.56,39.85,-2],[-24,37,-2],[-23,11.1,-6],[-25.97,15,-9]])
   B(373.1,Z(-9),1.73,4.4,11,8,rope)
  }else{
   for(const [x,z,h,c] of [[6,1,15,0x284342],[-6,-3,9,0x30453e],[.8,-7.2,6.44,0x825132]]){
    spin(c,[[0,9.18],[2.54,9.18],[3.29,10],[3.96,9.18+h*.47],[3.2,9.18+h*.65],[2,9.18+h*.8],[2.24,9.18+h],[1.84,9.18+h],[1.66,9.18+h*.78],[0,9.18+h*.64]],x,z,1,0,24)
   }
   path(ink,.218,[[0,40.84,5],[0,40.27,8],[1,40.27,19.9],[.85,39.4,21.48],[-1,26,23.8],[-5,9.8,25],[-9,10,26],[-13.34,19.2,26.35]],28)
   B(466,553.85,3.95,1.56,14.56,8,rope)
   B(466,552.99,2.2,1.4,18.3,2.1,patina)
  }
 }
})()

 category='R36 loose hearth'
 
 B(498,397,42,68,2,28,cane)
 for(const [w,d,h,y] of [[43,69,27,15.5],[44.4,70.4,5.7,32.15]]){
  const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
   const face=Math.floor(i/8)
   uv.setXY(i,uv.getX(i)*(face===0?d*1.2:w*.891)/21,uv.getY(i)*(face===1?d*1.2:h)/21)
  }
  custom(g,498,397,y,0x36b402)
 }
 for(const y of [2,28])B(498,397,44,70,y,1.2,0x84512b)
 for(const z of [371,423])B(498,z,45,2,2,33,0x975b30)
 for(const z of [362,432])B(498,z,15,2,18,4,edgeWood)
 for(const z of [375,419])B(520.5,z,1,5,24,7,brass)
 // #57. Folded newsprint and a black remote next to the woven caddy.
 // The page uses the utility area's existing illustrative June edition.
 orient(495,406,.072,()=>{
  for(let i=0;i<4;i++){
   B(i*.12,0,26.9,26,35+.16*i,.16,i%2?0xd9d5c7:0xede9d9).rotation.y=(i-3)*.008
  }
  const page=new T.PlaneGeometry(26.9,26,24,6).rotateX(-Math.PI/2)
  const p=page.attributes.position
  for(let j=0;j<p.count;j++){
   const x=p.getX(j),z=p.getZ(j)
   p.setY(j,.04+.28*Math.exp(-(.12*x*x))+.18*Math.pow(Math.abs(x/13.45),4)*(.5+z/26))
  }
  page.computeVertexNormals()
  custom(page,.36,0,35.64,0x36b904)
 })
 orient(502,381,-.16,()=>{
  soft(0,0,36.22,5.62,14.87,2.44,jet,.19)
  soft(0,0,36.27,5.64,14.89,.24,0x353437,.16)
  soft(0,-7.28,36.32,3.1,.44,.91,0x382129,.39)
  for(let row=0;row<10;row++){
   for(let k=-1;k<=1;k++){
    const rocker=(row===2||row===3)&&k!==0
    const c=row===0&&k===1?0xab352c:rocker?0x648eab:row>7?0x668087:0xabaeac
    const button=new T.CylinderGeometry(.438,.5,.41,12)
    button.scale(rocker?1.34:1,1,.78)
    custom(button,1.46*k,-5.88+row*1.28+(row>3?.42:0),37.54,c)
   }
  }
 })

 fence(498,397,45,71)
 northBookcase();familyEast()
}
function familyEast(){
 category='R36 loose hearth'
 const colors=[0x38534c,0x9e543a,0xd4b889,0x334056,0x70352c,0xb69867]
 for(const z of [370,520]){
  bookcaseFrame(640,z,false)
  for(let i=0;i<6;i++){
   const y=4.5+23*i
   if(i===4&&z===520)continue
   if(i<2||i===4){
    for(let k=0;k<12;k++){
     const h=13+(k*5+i+z)%7,a=z-26+4.7*k
     B(638,a,17,4.3,y,h,colors[(k*5+i+z)%6]);B(629.3,a,.6,4,y+h-4,.8,gilt)
    }
   }else{
    for(const d of [-19,0,19]){
     const row=z===370?0:1
     if(d!==[-19,0,19][(i+row)%3]){
      const r=3+(i+row+Math.abs(d))%3
      const az=z+(z===520&&i===3?Math.sign(d)*24:d)
      turnedLeg(636,az,y,[[0,0],[r*.8,0],[r,4],[r,7],[r*.55,10],[r*.55,13],[r*.75,14],[0,14]],colors[(i+row+(d+19))%6])
      disc(636,az,y+6,r+.2,.8,gilt)
      continue
     }

    }
   }
  }
  fence(640,z,29,65)
 }
 category='R36 loose hearth'

 B(620,445,8,25,75,12,walnut);disc(615,445,81,5,1,ivory).rotation.z=Math.PI/2
 rod([614,81,445],[614,84,446],.46,jet);rod([614,81,445],[614,82,442],.38,jet)
 category='R36 loose hearth'
 orient(615,286,.22,()=>{
  for(const x of [-17,17])for(const z of [-25,25]){
   bead(x,z,4,7,jet);B(x,z,4,4,6,39,walnut)
  }
  for(const y of [7,29,44])B(0,0,46,61,y,3,cherry)
// The television sits on the existing cart at (615,286), top 47. Preserve
// its height of 98 below the four frames. Use physical 21/ft dimensions and
// undo the plan stretch before orient() so circles stay round and the tube 4:3.
;(()=>{
 const old=category,syaw=Math.sin(.22),cyaw=Math.cos(.22),sx=588/660,sz=1.2
 const yaw=Math.atan2(sx*syaw,sz*cyaw)
 const charcoal=0x26272a,edge=0x343539,body=0x222326,jet=0x111215,
       seam=0x0c0d10,boot=0x202124,key=0x46474b,ink=0xbababa,
       holes=0x36b406,labels=0x36b405,lens=0x36b407
 category='R36 loose television'
 function emit(c,g){
  g.rotateY(yaw).scale(1/sx,1,1/sz).rotateY(-.22)
  custom(g,0,0,0,c)
 }
 function mesh(c,p,f,uv){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3))
  if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2))
  g.setIndex(f);g.computeVertexNormals()
  emit(c,g)
 }
 function block(c,x,z,y,d,w,h){
  emit(c,new T.BoxGeometry(d,h,w).translate(x,y,z))
 }
 function disc(c,x,z,y,r,d){
  emit(c,new T.CylinderGeometry(r,r,d,16).rotateZ(Math.PI/2).translate(x,y,z))
 }
 function wire(c,r,points){
  const crv=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  emit(c,new T.TubeGeometry(crv,21,r,6))
 }
 // Viewed from the front, +Z runs right and +Y up. Contours run CCW,
 // starting on the right, and use equal sample counts across each moulding.
 function contour(x,z,y,w,h,r,n=3,segments=1){
  const pts=[]
  for(let i=0;i<4;i++){
   const a=i*Math.PI/2,u=(i===0||i===3)?1:-1,v=i<2?1:-1
   const cz=z+u*(w/2-r),cy=y+v*(h/2-r)
   for(let j=0;j<=n;j++){
    const t=a+j*Math.PI/(2*n)
    pts.push([x,cy+r*Math.sin(t),cz+r*Math.cos(t)])
   }
   const [_,b,d]=pts.at(-1)
   for(let j=1;j<segments;j++){
    const s=1-2*j/segments
    pts.push([x,i%2?y+(b-y)*s:b,i%2?d:z+(d-z)*s])
   }
  }
  return pts
 }
 function band(c,rings,cap=0,uv){
  const n=rings[0].length,f=[],p=rings.flat()
  for(let i=n;i<p.length;i++){
   const j=i%n===n-1?i-n+1:i+1
   f.push(i-n,i,j,i-n,j,j-n)
  }
  for(const e of [-1,1])if(cap===2||cap===e){
   // Separate the end face to preserve a crisp line at the chamfer.
   const last=p.length
   p.push(...(e<0?rings[0]:[...rings.at(-1)].reverse()))
   for(let k=1;k<n-1;k++)f.push(last,last+k,last+k+1)
  }
  mesh(c,p,f,uv)
 }
 // Small injection-moulded front parts. One edge bevel on each button.
 function pad(c,x,z,y,w,h,r,d,b=Math.min(.075,r*.55)){
  band(c,[contour(x,z,y,w-2*b,h-2*b,r-b,2),contour(x+b,z,y,w,h,r,2),
          contour(x+d,z,y,w,h,r,2)],-1)
 }
 function panel(x,z,y,w,h,row){
  const a=1-(row+.995)/4,b=1-(row+.005)/4
  mesh(labels,[[x,y-h/2,z-w/2],[x,y-h/2,z+w/2],[x,y+h/2,z+w/2],[x,y+h/2,z-w/2]],
       [0,1,2,0,2,3],[[.001,a],[.999,a],[.999,b],[.001,b]])
 }
 function grille(p,w,h){
  mesh(holes,p,[0,1,2,0,2,3],[[0,0],[w,0],[w,h],[0,h]])
 }
 // A shallow tube, with double curvature continuous right up to the
 // aperture. A concentric mesh gives the gasket the identical outline.
 const mid=74.32,W=49.6,H=37.2
 function tube(i,dx){
  return contour(0,0,0,W+2*i,H+2*i,2.48+i,6,13).map(([_,y,z])=>{
   z*=1-.018*(y/18.6)**2
   y*=1-.021*(z/24.8)**2
   return [-22.55+.00259*(z*z+y*y)+dx,mid+y,z]
  })
 }
 const rim=tube(0,0),N=rim.length,pts=[[-22.55,mid,0]],idx=[]
 for(let j=1;j<=13;j++){
  const k=pts.length,s=j/13
  rim.forEach(([x,y,z],i)=>{
   pts.push([-22.55+(x+22.55)*s*s,mid+(y-mid)*s,z*s])
   const a=k+i,b=k+(i+1)%N
   if(j===1)idx.push(0,a,b)
   else idx.push(a-N,a,b,a-N,b,b-N)
  })
 }
 mesh(lens,pts,idx,pts.map(([x,y,z])=>[.5+z/W,.5+(y-mid)/H]))
 band(seam,[rim,tube(.11,-.28),tube(.32,-.42)])
 band(0x36373a,[tube(.32,-.42),tube(.44,-.53),tube(.56,-.55)])
 const front=(x,w,h,r,y=73.15)=>contour(x,0,y,w,h,r,6,13)
 const surround=front(-21.64,52.9,40.37,3.87,mid)
 band(0x1a1b1e,[tube(.56,-.55),surround])
 const outline=front(-21.50,66.28,48.20,1.38)
 band(edge,[surround,front(-21.70,53.25,40.72,3.98,mid)])
 band(charcoal,[front(-21.70,53.25,40.72,3.98,mid),outline])
 // Front barrel, recessed joining line, rolled shoulder, tapered tube cap.
 const shell=(x,w,h,r,y=73.15)=>contour(x,0,y,w,h,r,6)
 band(charcoal,[shell(-21.50,66.28,48.20,1.38),shell(-21.45,66.71,48.62,1.59),
    shell(-21.21,67.29,49.22,1.88),shell(-20.92,67.53,49.54,2.02),
    shell(-20.33,67.66,49.70,2.1),shell(-12.15,67.66,49.70,2.1),
    shell(-11.9,67.49,49.50,2.01)])
 band(seam,[shell(-11.9,67.49,49.50,2.01),shell(-11.84,67.1,49.20,1.8),
    shell(-11.59,67.1,49.2,1.8),shell(-11.53,67.48,49.5,2.01)])
 band(body,[shell(-11.53,67.48,49.5,2.01),shell(-11.36,67.66,49.70,2.1),
    shell(-1.28,67.66,49.70,2.1),shell(-.47,67.44,49.48,2.09),
    shell(.33,66.65,48.83,2.06),shell(.87,65.66,48.11,2)])
 band(boot,[shell(.87,65.66,48.11,2),shell(6.82,51.5,40.1,1.46,69.05),
    shell(7.66,49.3,39.08,1.39,68.55),shell(8.58,48.8,38.8,1.26,68.39),
    shell(20.19,48.8,38.8,1.26,68.39),shell(20.83,48.45,38.4,1.18,68.39),
    shell(21.3,47.42,37.4,1.08,68.39)],1)
 // Six small feet on the deck and the continuous black plinth just above.
 for(const z of [-23,0,23])for(const x of [-17,13])block(jet,x,z,47.33,4,5,.66)
 band(jet,[contour(-20.45,0,48.36,61.24,1.10,.23),
           contour(-20.1,0,48.36,62.0,1.42,.39),
           contour(-2,0,48.36,61.94,1.42,.39),contour(8,0,48.36,48.8,1.42,.39),
           contour(20.21,0,48.36,47.6,1.42,.39)],2)
 // #44: punched vents in the falling upper wall of the tube housing.
 for(const s of [-1,1]){
  const z=29.85*s
  pad(seam,-21.70,z,73.3,5.01,42.24,.67,.32)
  pad(edge,-21.79,z,73.3,4.78,41.98,.57,.20)
  pad(jet,-21.85,z,73.3,4.46,41.69,.46,.16)
  grille([[-21.91,52.72,z-2.13],[-21.91,52.72,z+2.13],
          [-21.91,93.88,z+2.13],[-21.91,93.88,z-2.13]],2.5,24)
  for(const y of [52.57,93.99])block(0x3c3e42,-21.90,z,y,.13,3.92,.12)
  // Staggered slots around the high-voltage shroud, and a smaller low bank.
  for(let k=0;k<14;k++){
   const x=9.56+.744*k
   for(const [y,h] of [[80.91,8.76],[54.81,5.28]]){
    block(seam,x,24.432*s,y,.37,.091,h)
    block(0x37383d,x+.199,24.447*s,y,.061,.097,h)
   }
  }
  for(let k=0;k<20;k++){
   const z=(1.16+k*1.13)*s
   block(seam,14.23,z,87.827,8.72,.51,.099)
  }
 }
 const slopeY=x=>97.205-(x-.87)*(97.205-89.1)/5.95+.07
 for(const z of [-16.8,0,16.8]){
  const a=1.41,b=6.35
  grille([[a,slopeY(a),z-7.76],[a,slopeY(a),z+7.76],
          [b,slopeY(b),z+7.76],[b,slopeY(b),z-7.76]],5.3,2.85)
 }
 // Thin horizontal reveal under the crown and a long inset control rail.
 for(const [y,h,c] of [[96.53,.29,seam],[96.72,.095,edge],[49.72,.26,seam]])
  block(c,-21.58,0,y,.21,63.4,h)
 pad(seam,-21.74,0,52.43,52.24,4.99,.51,.37)
 pad(body,-21.81,0,52.43,51.78,4.75,.46,.21)
 panel(-21.87,0,52.43,51,4.4,0)
 for(const [z,w] of [[-7.9,2.93],[-3.7,2.93],[1,3.02],[4.2,3.02],[8.6,3.02],[11.8,3.02]]){
  pad(seam,-21.98,z,51.94,w+.17,1.59,.35,.23)
  pad(key,-22.27,z,51.98,w,1.34,.29,.4,.155)
  block(0x5d5e60,-22.29,z,51.59,.10,w-.63,.095)
 }
 for(const z of [-16.6,-9.91])block(seam,-21.94,z,52.38,.16,.135,3.39)
 for(const y of [50.72,54.01])block(seam,-21.94,-13.255,y,.16,6.65,.13)
 block(jet,-21.97,-13.255,53.85,.19,2.37,.29)
 pad(seam,-21.98,16.3,52.45,4.38,2.11,.53,.22)
 pad(0x1a1417,-22.05,16.3,52.45,4.06,1.81,.47,.17)
 block(0x473638,-22.10,16.3,53.05,.13,3.23,.084)
 disc(0x421916,-22.01,19.37,52.18,.203,.43)
 disc(seam,-21.97,22,52.07,1.11,.34)
 disc(0x525356,-22.17,22,52.07,.94,.41)
 disc(0x393a3d,-22.37,22,52.07,.80,.10)
 // Signal plate and recessed sockets on the lower rear face.
 block(jet,21.37,-9.75,57.59,.32,19.4,9.9)
 block(0x303035,21.56,-9.75,57.59,.17,18.7,9.2)
 for(const z of [-21,21])for(const y of [52,84]){
  disc(seam,21.35,z,y,.53,.17);disc(edge,21.49,z,y,.32,.14)
 }
 const jacks=[0xd4a62a,0xd9d7ce,0x922c20]
 for(let j=0;j<3;j++){
  const z=-15.3+3.3*j
  for(const y of [55.52,59.6]){
   disc(jet,21.67,z,y,1.14,.23);disc(jacks[j],22,z,y,.85,.63)
   disc(ink,22.34,z,y,.62,.13);disc(seam,22.44,z,y,.42,.09)
  }
 }
 disc(0x66666a,22.07,-3.82,57.71,1.13,1.25)
 disc(jet,22.74,-3.82,57.71,.64,.15)
 block(jet,21.46,10.78,62.85,.41,11,5.5)
 for(let k=0;k<8;k++)block(0x8c8b89,21.70,9.95,64.57-k*.46,.10,8-.73*(k%3),.15)
 // The mains lead runs down the back, not through the top of the cart.
 wire(jet,.22,[[21,52.4,9.2],[23.9,51.4,9.2],[24.9,47.2,9.6],[24.06,24.5,9.3],
               [24.76,9.84,9.14],[24.9,1.13,9.58],[22.4,.54,10.23],[18,.39,10.13]])
 // The period VCR on the short shelf is appreciably narrower than the TV.
 // It has 17-inch-class proportions and room for a standard VHS cassette.
 category='R36 loose video deck'
 const cy=36.38
 for(const x of [-17,1])for(const z of [-12.75,12.75])block(jet,x,z,32.395,2.38,2.35,.79)
 band(0x242529,[contour(-19.36,0,cy,31.21,6.81,.31),contour(-18.96,0,cy,31.88,7.53,.63),
    contour(-16.35,0,cy,31.88,7.53,.63)],-1)
 band(jet,[contour(-16.35,0,cy,31.88,7.53,.63),contour(-16.13,0,cy,31.53,7.21,.39)])
 band(0x333439,[contour(-16.13,0,cy,31.53,7.21,.39),contour(3.03,0,cy,31.53,7.21,.39)],1)
 panel(-19.43,0,cy,30.8,6.24,1)
 pad(seam,-19.55,-5.03,37.64,14.92,2.94,.19,.31)
 pad(edge,-19.71,-5.03,37.63,14.34,2.56,.113,.24)
 panel(-19.77,-5.03,37.63,14.1,2.31,2)
 block(0x525357,-19.79,-5.03,36.52,.09,13.7,.092)
 pad(seam,-19.58,8.72,37.36,8.78,3.24,.36,.31)
 panel(-19.65,8.72,37.36,8.4,2.56,3)
 // Thin strokes of the fluorescent display. Preserve 12:00 from Study 22.
 const glow=0x79bdac
 for(let n=0;n<4;n++){
  const z=6.18+n*1.17+(n>=2?.41:0),y=37.15
  const segments=['bc','abged','abcdef','abcdef'][n]
  for(const [seg,v] of [['a',.733],['g',0],['d',-.733]])
   if(segments.includes(seg))block(glow,-19.711,z,y+v,.076,.72,.117)
  for(const [seg,u,v] of [['b',1,1],['c',1,-1],['f',-1,1],['e',-1,-1]])
   if(segments.includes(seg))block(glow,-19.711,z+u*.416,y+v*.368,.076,.116,.627)
 }
 for(const y of [36.85,37.52])disc(glow,-19.711,8.139,y,.091,.091)
 for(let j=0;j<3;j++){
  const z=-11.62+1.615*j
  disc(seam,-19.57,z,34.24,.618,.306)
  disc(jacks[j],-19.75,z,34.24,.481,.146)
  disc(ink,-19.86,z,34.24,.357,.115)
  disc(seam,-19.94,z,34.24,.274,.079)
 }
 for(const [z,y,w,c] of [[-13.74,38.2,1.94,key],[3.37,37.77,1.55,key],
    [14.1,38.62,1.49,key],[14.1,37.34,1.49,key],[3.06,34.12,2.13,key],
    [5.53,34.12,2.13,0x737476],[8,34.12,2.13,key],[10.47,34.12,2.13,key],
    [13.1,34.12,1.82,0x722323]]){
  pad(seam,-19.55,z,y,w+.17,1.24,.22,.22)
  pad(c,-19.86,z,y,w,1.01,.18,.40,.115)
 }
 for(let k=0;k<14;k++)for(const z of [-8.4,8.4])block(jet,-12.9+k*.93,z,40.025,.47,10.69,.098)
 disc(0x858485,3.6,-8.38,35.72,.67,1.24)
 disc(0x858485,22.92,-3.82,57.71,.53,.52)
 wire(jet,.213,[[23.18,57.71,-3.82],[25.06,57.23,-3.97],[25.55,48.64,-4.55],
    [24.18,39.86,-5.3],[20.14,34.13,-5.91],[10.58,33.13,-7.29],[4.23,35.72,-8.38]])
 category=old
})()

  // A shallow VCR bay above the enclosed lower cabinet.
  for(const z of [-29,29])B(0,z,44,2,10,34,walnut)
  B(21,0,2,56,10,19,walnut)

  category='TV cart doors'
  for(const side of [-1,1]){
   B(-21,side*14.75,2.8,29,10.2,18.6,cherry)
   B(-22.6,side*14.75,.6,25,12,15,edgeWood)
   B(-23,side*14.75,.6,23.5,13,13,cherry)
   bead(-24,side*4,22,2.4,brass)
  }
  category='SNES'
  soft(-6,0,13,22,18,6,0xb5b4c0,.16);B(-5,0,16,14,16,2,0x888893)
  B(-4,0,2,11,18,1,jet)
  for(const z of [-6,6])B(-13,z,4,3,16,1,0x654490)
  for(const z of [-5,5])B(-17,z,1,5,12,2,jet)
 })
 fence(615,286,58,72)
}

// Components in the east cases' local units. Swap the plan scales when
// turning the case onto the north wall so its physical dimensions stay equal.
function bookcaseFrame(x,z,north){
 const ratio=1.2/(588/660)
 function part(across,front,width,depth,y,h,c){
  if(north)return B(x+across*ratio,z+front/ratio,width*ratio,depth/ratio,y,h,c)
  return B(x-front,z+across,depth,width,y,h,c)
 }
 part(0,-13,64,3,1,137,cherry)
 for(const d of [-31,31])part(d,0,3,28,1,137,walnut)
 for(const y of [2,25,48,71,94,117,137])part(0,0,64,29,y,2.5,cherry)
 part(0,1,66,31,139,3,walnut)
 return part
}
function northBookcase(){
 category='R36 loose hearth'
 const x=440,part=bookcaseFrame(x,251,true)
 // Two full-height leaves below and a single bottom-hinged panel above.
 for(const sign of [-1,1]){
  part(sign*15.75,15.8,31,2.4,4.5,43.5,cherry)
  part(sign*15.75,17.2,27,.6,7,38.5,wood)
  bead(x+sign*5,265.2,40,2.5,brass)
 }
 part(0,15.8,62.5,2.4,50.5,43.5,cherry)
 part(0,17.2,58.5,.6,53,38.5,wood)
 for(const sign of [-1,1])rod([x+sign*23-4,51,264],[x+sign*23+4,51,264],.75,brass)
 B(x,264.3,3,1,85,4,brass);bead(x,265.4,87,2.5,edgeWood)
 // Clock, china and small keepsakes on the open shelves.
 for(const [a,y,r,c] of [[-23,96.5,4,ivory],[0,96.5,5,porcelain],[19,96.5,4,0x486558],[-17,119.5,6,0x654432],[17,119.5,5,ivory]]){
  turnedLeg(x+a,251,y,[[0,0],[r*.7,0],[r,3],[r,6],[r*.54,9],[r*.5,11],[r*.7,12],[0,12]],c)
  disc(x+a,251,y+5,r+.15,.55,gilt)
 }
 B(x-12,252,11,6,96.5,12,walnut)
 disc(x-12,255.5,103,4.5,1,ivory).rotation.x=Math.PI/2
 for(const [dx,dy] of [[0,3],[2,-1]])rod([x-12,103,256.6],[x-12+dx,103+dy,256.6],.32,jet)
 for(let i=0;i<4;i++)B(x-5+i*3,250,2.8,10,119.5,14+i%3,[walnut,teal,linen,cherry][i])
 fence(x,252,88,27)
}

// Plan coords x east, z south. y is elevation. Furniture grouped independently.
const roomStart=scene.children.length,obstacles=[],ivory=0xfaf7ef,oakBrown=0x633d29,walnut=0x4a291e,gilt=0xb68744,brass=0xb08b55,
 silk=0xffdea2,rose=0xd7bdb5,velvet=0x72948b,teal=0x226764,pink=0xd59890,linen=0xe7d8c5,ebony=0x211719
let category='Entry details'
function labelMesh(m){m.name=category;return m}
function B(x,z,w,d,y,h,c){return labelMesh(box(x,z,w,d,y,h,c))}
function custom(g,x,z,y,c){
 const m=new T.Mesh(g,mats[c]??=new T.MeshLambertMaterial({color:c}));m.position.set(x,y,z);scene.add(m);return labelMesh(m)
}
function turnedLeg(x,z,y,points,c){
 const g=new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),20)
 return custom(g,x,z,y,c)
}
function soft(x,z,y,w,d,h,c,n=.32){
 const g=(Math.max(w,h,d)<10?new T.SphereGeometry(1,12,8):new T.SphereGeometry(1,24,16)),p=g.attributes.position,pow=v=>Math.sign(v)*Math.pow(Math.abs(v)<1e-6?0:Math.abs(v),n)
 for(let i=0;i<p.count;i++)p.setXYZ(i,pow(p.getX(i))*w/2,pow(p.getY(i))*h/2,pow(p.getZ(i))*d/2)
 g.computeVertexNormals()
 return custom(g,x,z,y,c)
}
function bead(x,z,y,w,c){return soft(x,z,y,w,w,w,c,1)}
function leg(x,z,h,c){turnedLeg(x,z,0,[[0,0],[2,0],[2.6,2],[1.5,4],[1.2,h*.4],[1.9,h*.56],[2,h*.65],[1.5,h*.69],[3,h*.78],[1.8,h*.88],[2.7,h],[0,h]],c)}
function fence(x,z,w,d){obstacles.push([x-w/2,z-d/2,x+w/2,z+d/2,0,84])}
// Photos 28, 50 and 71 for the leaf, June 4–7 for the porch side.
// Work in 21 physical units per foot. Invert the plan's unequal axes only
// when emitting meshes, so turned parts retain circular cross sections.
;(function buildFrontEntry(){
 const leaf='R36 door',fixed='R36 fixed entry'
 const milk=0xf5f3eb,pearl=0xedeae1,wine=0x543638,berry=0x4b3032,
       bone=0xe6d3a8,shell=0xccba96,glassLite=0xf0efce,
       brass=0xb28a4e,polish=0xd7b574,aged=0x79613e,slot=0x372c21,
       rubber=0x51473c,edge=0x8e8778,metal=0xb5ae9b
 const west=267.82,east=323.76,mid=(west+east)/2,foot=1.63,top=139.04,
       inside=589.91,outside=592.97,core=(inside+outside)/2
 const piles=new Map()
 let pivoting=true
 function layer(c){
  const group=pivoting?leaf:fixed,key=group+c
  if(!piles.has(key))piles.set(key,{group,c,p:[],indices:[]})
  return piles.get(key)
 }
 function face(c,pts,side=1){
  const {p,indices}=layer(c),n=p.length/3
  for(const pt of pts)p.push(...pt)
  for(let j=1;j<pts.length-1;j++)
   if(side===1)indices.push(n,n+j,n+j+1)
   else indices.push(n,n+j+1,n+j)
 }
 function corners([x0,x1,y0,y1],z){
  return [[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]]
 }
 function inset([l,r,b,t],u,v=u){return [l+u,r-u,b+v,t-v]}
 function connect(c,a,b,side=1,base=true){
  for(let j=base?0:1;j<4;j++){
   const k=(j+1)%4
   face(c,[a[j],a[k],b[k],b[j]],side)
  }
 }
 function block(c,l,r,b,t,z0,z1){
  const a=corners([l,r,b,t],z0),d=corners([l,r,b,t],z1)
  face(c,a,-1);connect(c,a,d);face(c,d)
 }
 // Profiles are successive offsets inward and outward from the skin.
 // Every mitre shares exactly the same corner between rail and stile.
 function profile(bounds,base,side,steps){
  let old
  for(const [u,h,c,v=u] of steps){
   const now=corners(inset(bounds,u,v),base+side*h)
   if(old)connect(c,old,now,side)
   old=now
  }
  return old
 }
 function field(c,[l,r,b,t],z,side,holes=[]){
  const rows=[...new Set([b,t,...holes.flatMap(rect=>rect.slice(2))])].sort((a,b)=>a-b)
  for(let j=1;j<rows.length;j++){
   const y=rows[j-1],h=rows[j]
   let x=l
   for(const [a,e,lo,hi] of holes){
    if(y<lo||h>hi)continue
    if(a>x)face(c,corners([x,a,y,h],z),side)
    x=e
   }
   if(x<r)face(c,corners([x,r,y,h],z),side)
  }
 }
 // Indexed surface of revolution. Each pole has only one vertex.
 function spin(c,x,y,z,axis,shape,n=20){
  const {p,indices}=layer(c),v=new T.Vector3(...axis).normalize()
  const a=new T.Vector3(...(Math.abs(v.y)>.95?[0,0,1]:[0,1,0])).cross(v).normalize()
  const b=new T.Vector3().crossVectors(v,a),rim=[]
  for(let i=0;i<n;i++){
   const u=i*2*Math.PI/n
   rim.push(a.clone().multiplyScalar(Math.cos(u)).addScaledVector(b,Math.sin(u)))
  }
  let prior
  for(const [r,h] of shape){
   const now=[]
   for(let i=0;i<(r?n:1);i++){
    const f=rim[i]
    now.push(p.length/3)
    p.push(x+v.x*h+r*f.x,y+v.y*h+r*f.y,z+v.z*h+r*f.z)
   }
   if(prior)for(let i=0;i<n;i++){
    const j=(i+1)%n,aa=prior[i%prior.length],bb=prior[j%prior.length],
          cc=now[j%now.length],dd=now[i%now.length]
    if(aa!==bb)indices.push(aa,bb,cc)
    if(cc!==dd)indices.push(aa,cc,dd)
   }
   prior=now
  }
 }
 function wire(c,p,q,r,n=10){
  const v=q.map((u,i)=>u-p[i]),d=Math.hypot(...v)
  spin(c,...p,v,[[0,0],[r*.89,0],[r,.018],[r,d-.018],[r*.89,d],[0,d]],n)
 }
 function screw(x,y,z,axis,r,angle=0,c=polish){
  spin(c,x,y,z,axis,[[r,-.035],[r,0],[.93*r,.032],[.64*r,.058],[0,.071]],14)
  const [a,,b]=axis,s=Math.sin(angle),k=Math.cos(angle)
  const line=(u,w)=>[x+r*b*(u*k-w*s)+a*.072,y+r*(u*s+w*k),z-r*a*(u*k-w*s)+b*.072]
  face(slot,[line(-.72,-.09),line(.72,-.09),line(.72,.09),line(-.72,.09)])
 }

 // The face is continuous around the four recesses. The sunken quirks
 // and shallow raised fields fit within a nominal 1¾-inch slab.
 const slab=[west,east,foot,top],panels=[]
 for(const [b,t] of [[17.03,54.32],[66.01,110.03]])
  for(const d of [-1,1])panels.push([mid+11.38*d-7.23,mid+11.38*d+7.23,b,t])
 const lights=[mid-19.45,mid+19.45,116.65,130.06]
 const panes=Array.from({length:4},(_,j)=>{
  const x=mid+(j-1.5)*9.03
  return [x-4.22,x+4.22,117.82,128.89]
 })
 for(const s of [-1,1]){
  const interior=s<0,skin=interior?milk:wine,shade=interior?pearl:berry,
        z=interior?inside:outside
  profile(slab,z,s,[[0,-1.53],[0,-.143,shade],[.012,-.078,skin],
          [.049,-.035,skin],[.093,-.01,skin],[.15,0,skin]])
  field(skin,inset(slab,.15),z,s,[...panels,lights])
  for(const panel of panels){
   const centre=profile(panel,z,s,[
    [0,0],[.11,-.014,skin],[.18,-.055,skin],[.25,-.137,skin],
    [.305,-.255,skin],[.36,-.34,skin],[.44,-.379,skin],[.531,-.399,shade],
    [.557,-.489,shade],[.60,-.68,shade],[.694,-.823,shade],
    [.787,-.88,shade],[.91,-.918,shade],[1.028,-.916,shade],
    [1.117,-.881,skin],[1.175,-.808,skin],[1.24,-.742,skin],
    [2.528,-.219,skin],[2.60,-.15,skin],[2.68,-.121,skin],
    [2.78,-.11,skin]])
   face(skin,centre,s)
  }

  // Aged cream glazing insert. The stepped glazing stops wrap each
  // individual opening all the way to the glass on both sides.
  profile(lights,z,s,[[0,0],[.03,.09,shade],[.12,.146,shell],[.21,.184,bone],
    [.29,.282,bone],[.357,.437,bone],[.448,.5,bone],[.54,.514,bone]])
  field(bone,inset(lights,.54),z+s*.514,s,panes)
  for(const pane of panes)profile(pane,z,s,[
    [0,.514],[.085,.496,bone],[.15,.448,bone],[.199,.33,bone],[.219,.209,bone],
    [.29,.16,shell],[.343,.097,bone],[.372,-.09,bone],[.465,-1.30,bone],
    [.484,-1.358,shell],[.52,-1.404,shell],[.55,-1.428,aged]])
  if(interior)for(const y of [117.47,129.26])for(let j=-2;j<=2;j++)
   spin(bone,mid+j*9.02,y,z,[0,0,s],[[.219,.50],[.219,.517],[.187,.555],[0,.557]],12)
 }
 for(const [l,r,b,t] of panes)block(glassLite,l+.465,r-.465,b+.465,t-.465,core-.104,core+.104)

 // Brass lockset, #28 and #50. Stepped, spun roses, a cast ball knob
 // and thumbturn on the white face. Both porch cylinders have a keyway.
 const lockX=west+4.08,knobY=60.12,boltY=69.94
 for(const s of [-1,1]){
  const z=s<0?inside:outside
  for(const y of [knobY,boltY]){
   const revolve=(c,points,n=36)=>spin(c,lockX,y,z,[0,0,s],points,n)
   const knob=y===knobY,r=knob?2.36:2.17
   revolve(aged,[[r+.087,-.013],[r+.093,.045],[r+.04,.118],[r-.06,.14]])
   revolve(brass,[[r-.06,.09],[r,.13],[r+.016,.19],[r-.003,.242],
     [r-.061,.29],[r-.225,.32],[r-.309,.389],[r-.39,.50],[r-.54,.625],
     [r-.665,.677],[r-.84,.71],[.87,.73],[.86,.736],[.81,.77]])
   revolve(polish,[[r-.245,.302],[r-.241,.346],[r-.273,.363],[r-.302,.344]])
   if(knob){
    revolve(aged,[[.837,.72],[.863,.754],[.857,.808],[.723,.82]])
    revolve(brass,[[.744,.792],[.79,.83],[.769,.898],[.666,1.01],
      [.636,1.14],[.636,1.49],[.685,1.618],[.87,1.748],[.93,1.8]])
    revolve(polish,[[.68,1.555],[.752,1.574],[.765,1.623],[.71,1.68]])
    const ball=[]
    for(let i=0;i<=20;i++){
     const a=-1.139+(1.139+(s<0?Math.PI/2:1.125))*i/20
     ball.push([i===20&&s<0?0:1.782*Math.cos(a),3.19+1.604*Math.sin(a)])
    }
    if(s>0)ball.push([.722,4.66],[.681,4.65])
    revolve(brass,ball,44)
    if(s<0){
     revolve(aged,[[.448,4.712],[.43,4.81],[.406,4.831],[.359,4.829]])
     revolve(polish,[[.364,4.81],[.355,4.872],[.293,4.903],[0,4.916]],24)
     face(aged,corners([lockX-.24,lockX+.24,y-.04,y+.04],z-4.92),-1)
    }
   }else{
    revolve(aged,[[.888,.724],[.895,.79],[.86,.837],[.801,.85]])
    if(s<0){
     revolve(brass,[[.813,.815],[.856,.882],[.819,.986],[.712,1.117],[0,1.14]])
     // Oval paddle with an eased rim, oriented across the bolt.
     const ax=.22,ca=Math.cos(ax),sa=Math.sin(ax)
     let prev
     for(const [h,q] of [[1.032,.76],[1.184,.973],[1.386,1],[1.553,.96],[1.61,.835]]){
      const rim=[]
      for(let i=0;i<28;i++){
       const a=2*Math.PI*i/28,u=1.22*q*Math.cos(a),v=.373*q*Math.sin(a)
       rim.push([lockX+u*ca-v*sa,y+u*sa+v*ca,z-h])
      }
      if(prev)for(let i=0;i<28;i++){
       const j=(i+1)%28
       face(brass,[prev[i],prev[j],rim[j],rim[i]],-1)
      }
      prev=rim
     }
     face(brass,prev,-1)
    }else revolve(brass,[[.819,.834],[.832,.872],[.777,1.041],[.728,1.178],[.683,1.211]])
   }
   if(s<0)for(const k of [-1,1])
    screw(lockX+(knob?1.3*k:0),y+(knob?0:1.22*k),z-.68,[0,0,-1],.156,1.2*k)
   if(s>0){
    const h=knob?4.641:1.198
    revolve(aged,[[.69,h],[.694,h+.046],[.663,h+.055],[.596,h+.052]])
    revolve(polish,[[.603,h+.037],[.595,h+.076],[.565,h+.119],[0,h+.12]])
    const pts=[[-.117,-.396],[.094,-.396],[.094,-.108],[.035,-.033],[.111,.054],
               [.111,.361],[-.067,.361],[-.067,.096],[-.152,-.023],[-.082,-.127]]
    for(let j=0;j<pts.length;j++)face(slot,[[lockX,y,z+h+.127],
     ...[pts[j],pts[(j+1)%pts.length]].map(([u,v])=>[lockX+u,y+v,z+h+.127])])
   }
  }
 }

 // Recessed edge plates and the corresponding catches in the west jamb.
 const left=267.32,right=324.25,head=139.34
 for(const y of [knobY,boltY]){
  pivoting=true
  block(aged,west-.074,west+.018,y-1.996,y+1.996,core-.864,core+.864)
  block(brass,west-.093,west-.067,y-1.96,y+1.96,core-.826,core+.826)
  for(const j of [-1,1])screw(west-.096,y+j*1.476,core,[-1,0,0],.162,j*.7)
  block(slot,west-.112,west-.087,y-.728,y+.728,core-.538,core+.538)
  if(y===knobY){
   const a=[[west-.206,core-.442],[west-.105,core-.442],
            [west-.105,core+.442],[west-.196,core+.131]]
   const bottom=a.map(([x,z])=>[x,y-.576,z]),lid=a.map(([x,z])=>[x,y+.576,z])
   connect(polish,bottom,lid,-1);face(polish,bottom);face(polish,lid,-1)
  }else block(edge,west-.139,west-.096,y-.633,y+.633,core-.452,core+.452)
  pivoting=false
  block(aged,left-.019,left+.085,y-2.094,y+2.094,core-1.128,core+.91)
  block(brass,left+.077,left+.104,y-2.04,y+2.04,core-1.082,core+.875)
  block(slot,left+.103,left+.112,y-.792,y+.792,core-.674,core+.673)
  for(const j of [-1,1])screw(left+.099,y+j*1.549,core,[1,0,0],.162,j*.42)
  if(y===knobY){
   block(brass,left-.015,left+.105,y-.976,y+.976,inside-.2,core-1)
   face(polish,[[left+.105,y-.976,inside-.2],[left+.105,y+.976,inside-.2],
    [left-.03,y+.976,inside-.607],[left-.03,y-.976,inside-.607]],-1)
  }
 }
 // Hinge knuckles alternate between the frame and moving leaf. Their
 // centres are the exact axis used by the walkthrough, not the slab centre.
 const px=324,pz=588,pins=[18.34,70.10,123.13]
 for(const cy of pins){
  for(const s of [-1,1]){
   pivoting=s<0
   const x=s<0?east+.118:right-.13
   block(brass,x-.132,x+.132,cy-3.04,cy+3.04,pz+.64,pz+4.57)
   for(let i=-1;i<=1;i++)screw(x-.128*s,cy+2.156*i,pz+(i?3.47:1.696),[-s,0,0],.169,.85+i*.53)
  }
  pivoting=false
  spin(aged,px,cy,pz,[0,1,0],[[.382,-3.134],[.382,3.134]])
  for(let j=0;j<5;j++){
   const h=cy+(j-2)*1.22
   pivoting=!!(j%2)
   spin(brass,px,h,pz,[0,1,0],[[.376,-.61],[.468,-.609],[.49,-.555],
    [.49,.55],[.469,.597],[.375,.604]])
   const x=pivoting?px-.166:px+.166
   block(brass,x-.09,x+.09,h-.547,h+.547,pz+.31,pz+.69)
  }
  pivoting=false
  for(const j of [-1,1])spin(polish,px,cy,pz,[0,j,0],[
    [.352,3.074],[.5,3.139],[.551,3.165],[.559,3.323],[.496,3.395],[.19,3.431],[0,3.438]])
 }
 // Adjustable bumper on the top pin, as glimpsed to the left in #28.
 pivoting=true
 wire(aged,[px,126.48,pz],[px-2.43,126.79,pz+.179],.154)
 wire(brass,[px-2.384,126.79,pz-.054],[px-2.384,126.79,inside-.3],.126)
 spin(rubber,px-2.384,126.79,inside,[0,0,1],[[0,-.6],[.389,-.6],[.412,-.49],
  [.527,-.214],[.531,-.021],[.499,0],[0,0]])
 block(rubber,west+.24,east-.24,1.21,foot+.02,inside+.47,outside-.25)

 // Keep the burgundy panels and upper rail clear.
 // Head, lining, kerfed stop and compressible weather strip.
 pivoting=false
 const back=596.96
 block(pearl,265.608,left,.49,head,583.32,back)
 // Mortise the east jamb around the three hinge barrels.
 block(pearl,right,325.61,.49,head,583.32,pz-.59)
 block(pearl,right,325.61,.49,head,pz+.59,back)
 let bottom=.49
 for(const cy of pins){
  block(pearl,right,325.61,bottom,cy-3.47,pz-.59,pz+.59)
  block(pearl,px+.58,325.61,cy-3.47,cy+3.47,pz-.59,pz+.59)
  bottom=cy+3.47
 }
 block(pearl,right,325.61,bottom,head,pz-.59,pz+.59)
 block(pearl,265.608,325.61,head,144.116,583.32,back)
 const stops=(col,r,z0,z1)=>{
  block(col,left-.046,left+r,.74,head,z0,z1)
  block(col,right-r,right+.046,.74,head,z0,z1)
  block(col,left+r,right-r,head-r,head,z0,z1)
 }
 stops(rubber,1.049,outside+.02,outside+.251)
 stops(milk,1.193,outside+.236,back+.219)
 stops(pearl,1.257,back-.341,back+.088)
 // Inward-facing casing terminates between the living-room return and
 // the shallow family-room partition. The outer brickmould spans the
 // slight offset between the interior and street openings.
 function casing(s,base,l,r,h,lo,widthL,widthR,height,steps){
  let prev
  for(const [f,d,c] of steps){
   const ring=corners([l-widthL*f,r+widthR*f,lo,h+height*f],base+s*d)
   if(prev)connect(c,prev,ring,-s,false)
   prev=ring
  }
 }
 casing(-1,583.32,left-.322,right+.345,head+.341,.392,5.989,3.165,5.632,[
  [0,-.16],[0,.56,milk],[.014,.705,milk],[.042,.839,milk],[.11,.85,milk],
  [.145,.82,milk],[.171,.70,milk],[.18,.58,pearl],[.214,.561,pearl],
  [.25,.584,milk],[.41,.759,milk],[.52,1.067,milk],[.66,1.247,milk],
  [.68,1.233,milk],[.70,1.179,pearl],[.705,1.099,pearl],[.74,1.114,milk],
  [.777,1.315,milk],[.822,1.526,milk],[.883,1.624,milk],
  [.965,1.624,milk],[.989,1.566,milk],[1,1.456,milk],[1,-.56,milk]])
 casing(1,back,left-.29,right+.21,head+.084,-.926,6.557,4.745,5.246,[
  [0,-.17],[0,.38,pearl],[.033,.469,milk],[.052,.527,milk],[.122,.557,milk],
  [.146,.501,milk],[.161,.422,pearl],[.244,.437,milk],[.291,.594,milk],
  [.396,1.339,milk],[.422,1.44,milk],[.48,1.463,milk],
  [.922,1.463,milk],[.974,1.38,milk],[1,1.264,milk],[1,-3.706,milk]])
 // Rectangular illuminated button beside the lock stile (50, 51).
 block(aged,261.47,263.64,71.95,76.53,back+1.325,back+1.622)
 block(brass,261.562,263.55,72.017,76.463,back+1.613,back+1.77)
 for(const y of [72.39,76.09])screw(262.55,y,back+1.773,[0,0,1],.133,.6*y)
 spin(aged,262.55,74.24,back+1.77,[0,0,1],[[.767,0],[.78,.126],[.698,.252],[.59,.27]])
 spin(bone,262.55,74.24,back+1.77,[0,0,1],[[.631,.216],[.625,.491],[.575,.573],[0,.608]])

 // Ridged aluminium weather sill, narrow interior saddle and rubber sweep.
 function sill(c,path){
  for(let j=1;j<path.length;j++){
   const [z0,h0]=path[j-1],[z1,h1]=path[j]
   face(c,[[left,h0,z0],[left,h1,z1],[right,h1,z1],[right,h0,z0]])
  }
 }
 sill(edge,[[582.409,.393],[582.409,.57],[583.221,.791],[584.23,.826],[586.989,1.066],
            [587.187,1.11],[593.116,1.11],[593.391,.931],[598.04,.314],[599.183,.05],[599.275,-1.76]])
 const ridge=(z,y,w)=>sill(metal,[[z,y-.038],[z+.032,y+.021],[z+w*.36,y+.082],[z+w*.64,y+.084],[z+w,y-.01]])
 for(let i=0;i<5;i++)ridge(584.28+i*.49,.839+i*.042,.316)
 for(let i=0;i<7;i++)ridge(593.519+i*.592,.926-i*.079,.373)
 block(metal,left,right,1.079,1.191,587.30,592.95)
 block(rubber,left,right,1.187,1.214,589.72,592.92)
 for(let j=0;j<5;j++)spin(edge,mid+(j-2)*12.21,1.182,588.49,[0,1,0],
  [[.307,-.011],[.315,.012],[.253,.033],[0,.038]],14)
 block(edge,left,right,-1.16,.50,587.44,595.82)

 // Group by finish separately on the fixed and moving assemblies. Soft
 // highlights in the browser use one small room-reflection approximation
 // for the spun brass and sill instead of an additional cube-map pass.
 const finishes=new Map()
 function finish(c){
  if(finishes.has(c))return finishes.get(c)
  if(c===glassLite){
   const m=mats[c]=new T.MeshPhongMaterial({color:c,specular:0xb7cace,
     shininess:88,transparent:true,opacity:.13,depthWrite:false})
   finishes.set(c,m)
   return m
  }
  const shiny=[brass,polish,aged,edge,metal].includes(c)
  const m=new T.MeshPhongMaterial({color:c,shininess:shiny?68:19,
   specular:shiny?(c===aged?0x5a492e:0xdac79a):0x1a1917})
  if(shiny){
   m.customProgramCacheKey=()=> 'R36-polish'
   m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
     vec3 rv36=viewMatrix[0].xyz;
     vec3 rr36=reflect(-normalize(vViewPosition),normal);
     float altitude36=dot(rr36,viewMatrix[1].xyz);
     float facing36=dot(rr36,viewMatrix[2].xyz);
     float window36=pow(max(0.,dot(rr36,normalize(.39*rv36+.23*viewMatrix[1].xyz+.89*viewMatrix[2].xyz))),24.);
     float crest36=exp(-42.*abs(altitude36-.21))+.48*exp(-59.*abs(altitude36+.44));
     vec3 tint36=diffuseColor.rgb;
     outgoingLight=outgoingLight*.46+tint36*(.063+.42*smoothstep(-.18,.26,altitude36)+.63*crest36+window36*1.8)
                   +vec3(1.,.82,.58)*pow(max(0.,facing36),59.)*.18;
     #include <opaque_fragment>`)
   }
  }
  finishes.set(c,m)
  return m
 }
 for(const {group,c,p,indices} of piles.values()){
  const g=new T.BufferGeometry()
  for(let i=0;i<p.length;i+=3){
   p[i]=(p[i]-294)*660/588
   p[i+1]-=70
   p[i+2]=(p[i+2]-588)/1.2
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(indices);g.computeVertexNormals()
  category=group
  const mesh=custom(g,330,560,70,c)
  mesh.material=finish(c)
  mesh.receiveShadow=true
 }
})()

// Double hung front window. Blinds are individual thin slats.
category='Front window'
for(const x of [110,182])B(x,557,5,9,42,99,trim)
for(const y of [42,90,138])B(146,557,72,9,y,4,trim)
B(146,554,82,16,40,3,trim);B(146,555,76,7,35,5,ivory)
B(146,561,69,.3,46,92,0xcadce1)
for(const x of [18,273]){B(x,555,5,1,18,8,0xe0d2b7);for(const y of [20,23])B(x,554.3,2,1,y,1,0xb19b7d)}
B(252,555,5,1,76,8,0xe0d2b7);B(252,554,1,1,79,2,ivory)
for(let j=0;j<10;j++)B(264,528+j,26,.55,167,1,0x8f897e)
for(const [a,b] of [[4,36],[192,228]])B((a+b)/2,267.7,b-a,1.4,7.5,1.7,trim)
B(4.5,412,1.7,288,7.6,1.65,trim);B(148,555,287,1.4,7.6,1.6,trim);B(287,356,1.8,111,7.6,1.65,trim)
for(const x of [36,192,228,292])B(x,x<220?269:241,2,1,0,145,trim)
for(const [x,w] of [[114,157],[260,65]])B(x,x<220?269:241,w,1,144,2,trim)
diningFinish();kitchenShell();familyShell();utilityRooms();storageDoors();upperBaths();bedroomLevel(bedroomShell);bedroomLevel(nateShell);bedroomLevel(kristenShell)
frogFixtures()
{
// Study 20 • x east, z south, y up. All dimensions in the original plan.
// Keep this pass independent of the order in which the base cabinets are built.
category='June20 fixed'
const bronze=0x896036,aged=0x544435,ink=0x242930,cream=0xe5d7ba,blue=0x49617c,
      forest=0x385941,sage=0x829667,sienna=0xac482f,oxblood=0x81382e,lead=0x3b3431
const dot=(x,z,y,w,d,h,c)=>{
 const g=new T.SphereGeometry(1,12,8)
 g.scale(w/2,h/2,d/2)
 return custom(g,x,z,y,c)
}
function ring(x,z,y,r,t,c,flat=false){
 const o=custom(new T.TorusGeometry(r,t,6,28),x,z,y,c)
 if(flat)o.rotation.x=Math.PI/2
 return o
}
function button(x,z,y,r,c){
 return rod([x,y,z-.15],[x,y,z+.15],r,c)
}

// Kitchen-side stepped jambs in 42 and 44. Match the existing inner stops,
// including the thin strip between the dining casing and the two blue frames.
for(const [x,z,width,angle] of [[260,235,58,Math.PI],[228,188,59,Math.PI/2],[546,235,114,Math.PI]]){
 orient(x,z,angle,()=>{
  for(const [offset,w,depth,top] of [[1.9,1.1,5.66,143.6],[-.64,1.7,5.62,141.5],[-2.08,.6,5.58,139.85]]){
   const half=width/2+offset
   for(const s of [-1,1]) B(s*half,depth,w,.68,.61,top-.61,ivory)
   B(0,depth,half*2+w,.68,top,w,ivory)
  }
 })
}
// Recessed lip of the long ceiling diffuser. Keep the luminous center clear.
for(const s of [-1,1]){
 B(356,114+s*17.46,109.6,1.5,157.42,.82,ivory)
 B(356+s*54,114,1.5,33.45,157.42,.82,ivory)
 for(const u of [-1,1])B(356+u*35,114+s*17.5,4,1.9,157.25,.24,nickel)
}
// Sash moldings and a thumb lock on the meeting rail.
for(const s of [-1,1]){
 B(343+s*35.5,9.48,1.48,1.36,70,70,ivory)
 B(343+s*38,9.58,.86,.7,70,71,cream)
}
B(343,8.65,69,1,104.3,1.25,ivory)
B(343,6.65,5.5,3,107,.55,nickel)
rod([343,107.45,7],[343,108.7,7],.85,chrome)
rod([343,108.45,7],[340.8,108.65,7.5],.5,nickel)

// In 31 the little wall switches are to the left of the sill. There are
// appliance outlets on both sides of the window and to the right of the hood.
function wallPlate(x,z,a,rocker=false){
 orient(x,z,a,()=>{
  B(0,.44,rocker?7.6:5.8,1,74,9.25,cream)
  if(rocker){
   for(const dx of [-1.78,1.78]){
    B(dx,1.02,1.72,.45,76,5,0xbba88a)
    B(dx,1.38,1.4,1,77,2.5,ivory).rotation.x=.32
   }
  }else{
   for(const y of [76.4,80.85]){
    button(0,1,y,1.82,0xd3c4a8)
    for(const s of [-1,1])B(s*.65,1.17,.27,.16,y,.85,aged)
    button(0,1.18,y-.88,.34,aged)
   }
  }
 })
}
wallPlate(296.5,4.29,0,true)
wallPlate(285,4.29,0)
wallPlate(407,4.29,0)
wallPlate(232.29,66,Math.PI/2)
wallPlate(300,230.71,Math.PI,true)

// The original walkthrough groups cabinetry, plumbing, appliances and artwork
// with Everyday. Keep attached details with the same visibility as their hosts.
category='R36 loose kitchen'

// Range seen from 31 and 42. Leave the southern approach clear.
orient(232,124,Math.PI/2,()=>{
 // Recessed lip and slots beside the light.
 for(const s of [-1,1])for(let i=0;i<6;i++)B(23*s,24+i*2,10,.72,110.7,.47,aged)
 // Enamel floral trivet beneath the hood. Motif interpreted from 31.
 ring(0,5.74,91,6.2,.42,forest)
 ring(0,5.91,91,4.8,.26,gilt)
 button(0,5.86,91,4.37,lead)
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4
  dot(2.26*Math.cos(a),6.12,91+2.26*Math.sin(a),2.31,.53,1.19,i%2?cream:sienna).rotation.z=a
 }
 button(0,6.27,91,1.37,gilt)
})

// Front and rear lips, cross-wires and a run of shorter, inward plate tines.
for(const z of [25,43.2])rod([349,65,z],[371,65,z],.18,knob)
for(let i=0;i<7;i++){
 const u=352+i*2.65
 for(const v of [25,43.2])rod([u,64.86,v],[u,52.5,v+(v<34?.25:-.25)],.155,knob)
 rod([u,52.5,25.25],[u,52.5,42.95],.155,knob)
}
for(let j=0;j<5;j++){
 const v=27.6+j*2.6
 wire([[358,52.5,v],[358,58.8,v+.7],[359,60,v+.76],[364,60,v+.76],[365,58.8,v+.7],[365,52.5,v]],.17,knob)
}
wire([[369,69.56,19],[368.91,72,18.66],[367.41,73.06,19.42],[365.13,73.13,21.51]],1.16,ink)
rod([365.42,73.16,21.27],[364.32,73.16,22.32],1.05,nickel)
rod([369.42,68.71,20.33],[369.59,71.97,20.07],.47,lead)

// At the left end of the sink, a coffee pot, two outlets and a pump bottle.
rod([285,76.4,5.5],[285,76.4,8.38],1.31,ivory)
wire([[285,76.4,8.38],[286.7,74,9.4],[287.27,65.44,12.57],[281,64.78,16.47]],.4,ivory)
for(const x of [291,298]){
 disc(x,16,63,3.16,10.63,x===291?cream:0xc2cfc3)
 disc(x,16,73.63,3.27,1.47,x===291?lead:teal)
}
turnedLeg(305,24,63,[[0,0],[2.7,0],[2.9,9.75],[1.24,11.38],[1.22,12.21],[0,12.21]],0xabc8b3)
disc(305,24,75.1,1.66,1.43,ivory)
rod([305,76.47,24],[305,78.65,24],.65,nickel)
rod([304.14,78.72,24],[307.6,78.72,25.57],.77,ivory)
dot(305,26.89,68.61,3.62,.42,5.66,ivory)
dot(305,27.08,68.72,2.13,.51,2.63,teal)

// The December photo shows the flowerpot in the upper sash. Use that
// position, with the leading and green leaves visible in both 31 and 63.
for(const [r,c] of [[11.94,lead],[14.08,bronze]])ring(344,11.67,119,r,.28,c)
for(let i=0;i<12;i++){
 const a=i*Math.PI/6,v=Math.cos(a),w=Math.sin(a)
 rod([344+6.31*v,119+6.31*w,11.81],[344+11.94*v,119+11.94*w,11.81],.133,lead)
}
for(const s of [-1,1])rod([344+s*4,110.47,12.26],[344+s*6,117.63,12.26],.23,lead)
rod([340,110.47,12.26],[348,110.47,12.26],.23,lead)
for(let i=-3;i<=3;i++){
 const x=344+i*1.9,y=119.49-.18*i*i
 dot(x,13.04,y,2.81,1.21,5.32,forest).rotation.z=-i*.28
 dot(x,13.42,y,2.31,.93,4.84,i%2?0x478554:0x639946).rotation.z=-i*.28
}
for(let i=-2;i<=2;i++){
 const x=344+i*3,y=123+Math.cos(i)
 for(let j=0;j<5;j++){
  const a=j*1.25664
  dot(x+Math.cos(a),12.27,y+Math.sin(a),1.32,.65,1.32,j%2?0x9471bc:0x74498c)
 }
 button(x,12.71,y,.43,0xf2ca76)
}
// Two little round pieces on the sash shelf and the violet's saucer.
for(const [x,r,c] of [[318,3.15,0x699f9a],[326,3.82,0x336da1]]){
 button(x,6.35,107+r,r,c)
 ring(x,6.64,107+r,r*.85,.24,blue)
}
disc(325,10,70,7.98,.73,ivory)
ring(325,10,71.42,7.51,.46,cream,true)
ring(325,10,76.28,7.07,.38,blue,true)
// A few ruled sheets and the edge of a curled envelope in the paper stack.
orient(342,210,.44,()=>{
 for(let i=0;i<6;i++)B(0,-4.14+i*1.73,17,.17,66.985,.046,0xada894)
 B(-6.89,0,.19,13,67.038,.04,0xbc8477)
 rod([-6.3,67.46,-2.82],[4.33,67.46,2.59],.48,blue)
 rod([4.33,67.46,2.59],[6.52,67.46,3.72],.5,nickel)
})
ring(319,216,71.83,4.03,.35,0x365557,true)
// Two tiny cross-stitch frames in the narrow return in 42.
orient(233.78,224.75,Math.PI/2,()=>{
 for(const y of [109,120]){
  for(let j=0;j<3;j++)B(0,.08,2.86-j*.59,.15,y+1.28+j*.63,.18,0x96856e)
  for(const s of [-1,1])B(1.94*s,.11,.25,.29,y+.71,3.4,blue)
  for(let i=-1;i<2;i++)B(i*.83,.15,.38,.31,y+3.19,.64,y===109?oxblood:forest).rotation.z=.34
 }
})

for(let i=0;i<2;i++){
 rod([407,76.41+i*4.44,5.43],[407,76.41+i*4.44,8.13],1.15,ink)
 wire([[407,76.41+i*4.44,7.94],[412+i*1.7,74,9.31],[415+i*2,64.1,10.45],[i?435:410,64.13,16.5]],.36,ink)
}
orient(472,231.16,Math.PI,()=>{
 button(0,.59,114,6.49,ivory)
 ring(0,.87,114,5.74,.34,blue)
 ring(0,.92,114,4.24,.18,blue)
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3
  dot(1.91*Math.cos(a),1.04,114+1.91*Math.sin(a),2.55,.58,1.51,blue).rotation.z=a
 }
 button(0,1.08,114,.79,cobalt)
})

}
{
// Study 21. Plan coordinates are east, south for B/soft, and east, up, south for paths.
// The two door leaves, bread stand, mat and bowls already exist in the June base.
category='June21 fixed'
const TAU=Math.PI*2, V=T.Vector3, xScale=588/660, zScale=.8
const paintWhite=0xf2efe6, lip=0xe4ded2, silver=0xc5c6bd, pewter=0xa9adac
const milk=0xfaf7ef, maple=0x36b601, woodRim=0x9e6539
const tableX=565,tableZ=120
function mesh21(x,z,y,color,verts,tris){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 g.setIndex(tris);g.computeVertexNormals()
 return custom(g,x,z,y,color)
}
// Join horizontal rings, bottom to top, returning down the inside of open forms.
function shell(x,z,y,color,rings,sides,point){
 const v=[],tri=[]
// Duplicate the seam for continuous UVs on the sloped skirt and the faceted glassware.
if([0x36b602,0x36b603,0x36b605,0x36b606].includes(color)){
 const uv=[],stride=sides+1
 for(let j=0;j<rings.length;j++)for(let i=0;i<=sides;i++){
  const [a,b,c]=point(rings[j],i*TAU/sides,i)
  const wrap=color===0x36b603
  const u=i/sides,texV=wrap?(b-105)/12.4:b/Math.max(...rings.map(q=>q[1]))
  uv.push(wrap?u*6:u-.25,texV)
  const k=v.length/3
  v.push(a,b,c)
  if(i&&j)tri.push(k-stride-1,k-stride,k-1,k-stride,k,k-1)
 }
 const o=mesh21(x,z,y,color,v,tri)
 o.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 return o
}


 for(let k=0;k<rings.length;k++)for(let i=0;i<sides;i++){
  v.push(...point(rings[k],i*TAU/sides,i))
  if(k){
   const a=(k-1)*sides+i,b=(k-1)*sides+(i+1)%sides
   tri.push(a,b,a+sides,b,b+sides,a+sides)
  }
 }
 return mesh21(x,z,y,color,v,tri)
}
function turn(x,z,y,color,profile,n=16){
 return shell(x,z,y,color,profile,n,([r,h],a)=>[Math.sin(a)*r,h,Math.cos(a)*r])
}
function ring(x,z,h,r,t,color,n=32){
 const o=custom(new T.TorusGeometry(r,t,6,n),x,z,h,color)
 o.rotation.x=Math.PI/2
 return o
}
function sweep(points,r,c,n=points.length,closed=false,sides=6){
 const [x,y,z]=points[0],origin=new V(x,y,z)
 const curve=new T.CatmullRomCurve3(points.map(p=>new V(...p).sub(origin)),closed)
 return custom(new T.TubeGeometry(curve,n,r,sides,closed),x,z,y,c)
}
function roundTop(x,z,y,w,d,h,r,roll,c){
 // Plan radii and a separate edge roundover keep the corners smooth at chair height.
 const side=7, rows=[[0,r*.976],[0,roll],[.16*roll,.47*roll],[.43*roll,.18*roll],
  [roll,0],[h-roll,0],[h-.43*roll,.18*roll],[h-.16*roll,.47*roll],[h,roll],[h,r*.976]]
 const o=shell(x,z,y,c,rows,side*4,([dy,inset],_,i)=>{
  const q=Math.floor(i/side),a=Math.PI*.5*(q+(i%side)/(side-1))
  return [(q<2?1:-1)*(w/2-r)+(r-inset)*Math.sin(a),dy,
   (q===0||q===3?1:-1)*(d/2-r)+(r-inset)*Math.cos(a)]
 })
 const g=o.geometry,idx=Array.from(g.index.array),N=side*4,t=(rows.length-1)*N
 for(let i=1;i<N-1;i++)idx.push(0,i+1,i,t,t+i,t+i+1)
 g.setIndex(idx);g.computeVertexNormals()
// Long grain on the farm table and seat tops. Ensure the edge roll never collapses to one texel.
if(c===maple){
 const p=g.attributes.position,uv=[]
 for(let i=0;i<p.count;i++){
  const a=p.getX(i),b=p.getZ(i),h=p.getY(i)
  uv.push(.5+(a+.53*h*a/33)/74,.5+(b+.59*h*b/47)/106)
 }
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
}


 return o
}

// Profiles on the fixed casing. Keep the moving panel and the central hinge path clear.
for(const [s,x] of [[-1,487],[1,597]]){
 B(x+1.85*s,9.65,2.05,1.1,.75,144.1,paintWhite)
 B(x+2.82*s,9.62,.55,.76,.75,144.2,lip)
 B(x-.12*s,9.48,.72,.65,.75,140,0xfffaf3)
}
B(542,9.65,115.7,1.1,143.1,2,paintWhite)
B(542,9.63,115.1,.85,141.8,.67,lip)
for(const side of [-1,1]){
 // Glazing bead and raised blind ladder on the stationary east light.
 B(568+side*20.1,6.7,1.5,.9,13.1,111,paintWhite)
 B(568+side*19.3,6.38,.63,.65,14,110,lip)
 B(568+side*14,9.84,.37,.4,123.65,8.2,lip)
}
B(568,6.7,40,1.12,13.1,1.55,paintWhite)
B(568,9.98,40,1.2,123.5,.89,lip)
for(const x of [584,585]){
 const y=x===584?102.5:99
 rod([x,131,10.6],[x-.29,y,10.6],.125,0xc2b39b)
 turn(x-.29,10.6,y-2,lip,[[.04,0],[.68,0],[.73,.26],[.4,1.95],[.24,2.18],[.04,2.2]],10)
}
B(654.92,67,1.4,123.8,7.25,1.33,paintWhite)
B(654.98,67,.97,123.8,8.57,.53,lip)

category='R36 loose breakfast'
// Basket plates over the bowls, after the small visible portion at right in 75.
for(const y of [94,115,136]){
 for(const r of [4.4,7.8,8.6]){
  const o=custom(new T.TorusGeometry(r,.29,5,32),653.29,63,y+.5,r===7.8?0x542f1d:0xb47844)
  o.rotation.y=Math.PI/2
 }
 for(let i=0;i<14;i++){
  const a=i*TAU/14
  rod([653.28,y+.5+4.4*Math.sin(a),63+4.4*Math.cos(a)],
      [653.28,y+.5+7.6*Math.sin(a+.17),63+7.6*Math.cos(a+.17)],.24,0x794322)
 }
}
B(636,213.33,19.51,.75,40.32,4.58,0x37231c)
B(636,212.91,18.77,.55,40.72,3.86,0x633d29)
rod([636,42.62,212.82],[636,42.62,212.14],.64,0xb08b55)
bead(636,212.32,42.62,1.48,milk)
// Twin stainless bowls on the snug blue mat. Recessed groove, rolled lip, stitched edge.
for(const z of [101,115]){
 ring(647,z,2.22,6.03,.18,0x343c3e,24)
 ring(647,z,5.43,5.53,.35,silver,32)
}
ring(647,101,3.86,4.21,.08,0xd8e2de,24)
for(const s of [-1,1]){
 B(647+s*6.85,108,.38,26.6,1.46,.17,0xc5c8ba)
 B(647,108+s*14.19,12.18,.4,1.46,.17,0xc5c8ba)
}

// The shallow cutout in the apron and the rounded timber lip show at the foot of 75.
function apron(x,z,angle,half){
 orient(x,z,angle,()=>{
  const v=[],idx=[],N=40
  for(let i=0;i<=N;i++){
   const t=i/N,a=half*(t*2-1),b=40.6+2.35*Math.pow(Math.sin(Math.PI*t*2),4)
   const k=v.length/3
   v.push(a,b,-1.47,a,b,1.47,a,49.87,1.47,a,49.87,-1.47)
   if(i)for(let j=0;j<4;j++){
    const l=k+j,m=k+(j+1)%4
    idx.push(l-4,l,m,m,m-4,l-4)
   }
  }
  // Faces run along +X. The ends enter the square upper posts.
  mesh21(0,0,0,milk,v,idx)
 })
}
roundTop(tableX,tableZ,49.18,66,94,4.32,4.19,1.84,maple)
for(const s of [-1,1]){
 apron(565,120+39*s,0,25.24)
 apron(565+s*26,120,Math.PI/2,38.14)
 for(const t of [-1,1]){
  const x=565+s*26,z=120+t*39
  B(x,z,5.78,5.78,37.2,12.03,milk)
  turn(x,z,0,milk,[[.04,.57],[1.86,.57],[2.1,1.13],[2.14,2],[1.55,3.67],[1.42,5],
    [1.94,20.9],[2.27,22.6],[2.15,23.38],[1.8,23.66],[1.74,24.27],[2.09,25],
    [2.35,26.4],[2.93,29.86],[2.73,31.64],[2.27,33.12],[1.93,34.18],[2.68,35.27],
    [2.78,36.05],[2.44,36.47],[2.41,37.37],[.04,37.38]],16)
 }
}
// A fine bead set into the broad rolled edge. Warm wood left bare, no later cloth.
for(const s of [-1,1]){
 B(565+s*30.42,120,.14,86,53.48,.035,woodRim)
 B(565,120+s*44.59,61,.14,53.48,.035,woodRim)
}
fence(tableX,tableZ,66,94)
function bowChair(x,z,angle){
 orient(x,z,angle,()=>{
  roundTop(0,0,29.58,33,33,3.51,6.19,1.21,maple)
  // The bent hoop returns behind the seat. Seven sticks follow the same rake.
  const rim=[[-14.2,31,13.3],[-15.28,47,15.09],[-14.12,56.5,16.16],
   [-10.95,63,16.86],[-5.67,67.11,17.32],[0,68.09,17.41],
   [5.67,67.11,17.32],[10.95,63,16.86],[14.12,56.5,16.16],[15.28,47,15.09],[14.2,31,13.3]]
  sweep(rim,1.28,milk,32,false,10)
  for(let i=-3;i<=3;i++){
   const h=[68.09,67.72,65.79,61.29][Math.abs(i)]
   rod([i*3.61,32.24,13.33],[i*4.01,h,13.46+(h-32)*.11],.68,milk)
  }
  for(const s of [-1,1]){
   rod([12.15*s,12.1,-12.1],[12.15*s,12.1,12.1],1.12,paintWhite)
   rod([-11.82,15.46,11.87*s],[11.82,15.46,11.87*s],.89,paintWhite)
   for(const t of [-1,1]){
    const o=turn(13.16*s,13.16*t,.56,milk,[[.04,0],[1.49,0],[1.65,.51],[1.34,2.43],
     [1.42,9.55],[1.83,10.28],[1.74,11.08],[1.83,14.64],[1.7,16.21],[1.5,17.24],
     [1.76,19.78],[2.09,22.18],[1.55,25.54],[1.96,26.33],[1.83,27.09],[2.13,30.12],[.04,30.12]],12)
    o.geometry.applyMatrix4(new T.Matrix4().makeShear(0,0,-.085*s,-.085*t,0,0))
   }
  }
 })
 fence(x,z,33,33)
}
for(const s of [-1,1]){
 bowChair(565+s*39,120,s*Math.PI/2)
 bowChair(565,120+s*52,s===1?0:Math.PI)
}

// Dark stemware, fine blue rings and flatware. Keep place centres from the family layout.
function place(x,z,angle){
 orient(x,z,angle,()=>{
  turn(0,0,53.5,0xf4f0dd,[[.04,.05],[5.6,.05],[6,.1],[6.9,.36],[9.39,1.22],
   [9.69,1.47],[9.58,1.71],[9.19,1.74],[6.27,.79],[5.61,.65],[.04,.65]],32)
  ring(0,0,55.22,9.18,.17,0x2a4457)
  const stem=[[.04,0],[3.72,.02],[3.97,.24],[3.91,.52],[1.94,.78],[1.02,1.21],
   [.7,1.77],[.67,2.8],[1,3.23],[1.04,3.71],[.78,4.03],[.9,4.6],[2.42,5.6],
   [3.21,6.33],[3.64,7.74],[3.98,13.15],[4.21,14.05],[4.15,14.47],[3.81,14.49],
   [3.52,13.28],[3.15,7.9],[2.43,6.7],[1.24,5.74],[.04,5.67]]
  shell(12.32,-7.25,53.5,0x36b602,stem,48,([r,h],a,i)=>{
   const q=r+(h>6.25&&h<14?.146*Math.cos(12*a):0)
   return [q*Math.sin(a),h,q*Math.cos(a)]
  })
  ring(12.32,-7.25,67.89,4.05,.14,0x23425b,24)
  roundTop(-12.24,.73,53.5,4.25,13.5,.33,.61,.14,paintWhite)
  B(-12.12,6.84,3.96,.12,53.83,.06,0x8397a0)
  roundTop(-12.18,3.3,53.84,1.27,7.85,.43,.55,.19,silver)
  B(-12.18,-1.1,.71,3.16,54.02,.25,pewter)
  B(-12.18,-2.72,1.69,1.71,54.07,.25,silver)
  for(let k=0;k<4;k++)B(-12.84+k*.44,-4.65,.25,2.41,54.08,.21,silver)
  roundTop(11.68,4.21,53.5,1.31,7.09,.64,.61,.28,silver)
  roundTop(11.48,-.79,53.67,1.42,3.72,.23,.61,.1,pewter)
 })
}
// The condiment bottle, blue bent straw, loose napkin and single split rolls in 75.
;(()=>{
 const brass=0x36b606
 for(const s of [-1,1]){
  place(565+19*s,120,s*Math.PI/2+.047*s)
  place(565,120+32*s,s===1?-.041:Math.PI+.032)
 }
 for(const [x,z,yaw] of [[565,105,.16],[564,136,-.38],[542,141,.51],[588,99,.23]]){
  orient(x,z,yaw,()=>{
   turn(0,0,53.51,0xf4f0dd,[[.04,0],[3,.02],[5.65,.82],[5.66,1.16],[5.3,1.16],[3,.46],[.04,.43]],32)
   ring(0,0,54.62,5.33,.11,0x213951,32)
   const g=new T.SphereGeometry(1,30,16),p=g.attributes.position
   for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i),c=p.getZ(i)
    const cut=Math.exp(-((a+.085*Math.sin(c*4))**2)*80)*Math.max(0,b)
    p.setXYZ(i,3.29*a+.17*Math.sin(2*b),Math.max(-1.17,2.24*b+.11*Math.sin(6*c+4*a)-.34*cut),3.85*c)
   }
   g.computeVertexNormals()
   custom(g,0,0,55.13,0x36b604)
  })
 }
 const bx=540,bz=82
 turn(bx,bz,53.5,0x36b605,[[.04,0],[2.87,0],[3.19,.33],[3.24,1],[3.21,8.87],[3.08,10.26],
   [2.61,11.29],[1.54,13.15],[1.38,14.64],[1.37,16.04],[1.64,16.11],[1.67,16.58],[.04,16.58]],48)
 turn(bx,bz,70,milk,[[.03,0],[1.51,0],[1.55,.21],[1.54,1.56],[1.42,1.71],[.04,1.71]],32)
 sweep([[576.4,61.2,144.8],[578,67,144],[579.6,71.7,143],[580.6,72.65,142.7],[585.6,73.1,141.6]],.212,0x484290,18)
 // Fluted paper folded loosely at the edge, several tucked return folds.
 const v=[],idx=[],N=26
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){
  const t=i/N,u=j/N,k=v.length/3
  const w=Math.sin(t*17+Math.sin(6*u))+Math.cos(u*23+t*4)*.44
  v.push(584+11*t+u*1.1+w*.24,53.92+.22*w+Math.sin(Math.PI*t)*(.96+.49*w),150+13*u-2.6*t+.29*w)
  if(i&&j)idx.push(k-N-2,k-1,k,k-N-2,k,k-N-1)
 }
 mesh21(0,0,0,0xf6f3e9,v,idx)
 // Chrome dessert cup beyond the pepper grinder.
 turn(570,129,53.5,brass,[[.04,0],[2.25,.02],[2.24,.27],[1.3,.61],[.65,1.29],[.63,1.69],[2.32,2.03],
  [3.04,2.69],[3.44,3.91],[3.49,4.63],[3.32,4.64],[3.15,3.79],[2.63,3.01],[.04,2.33]],32)
})()

for(const s of [-1,1]){
 const x=565+2.98*s
 turn(x,120,53.51,s===1?0xeae4d1:0x6a5441,[[.04,0],[2.46,0],[2.58,.56],[2.28,4.21],
  [1.91,6.23],[1.55,6.77],[1.54,7.64],[.04,7.64]],12)
 turn(x,120,60.64,0x36b606,[[.04,0],[1.74,0],[1.93,.42],[1.77,1.31],[1.51,1.74],[.04,1.76]],16)
 for(let k=0;k<5;k++)disc(x+.96*Math.cos(k*TAU/5),120+.96*Math.sin(k*TAU/5),62.36,.19,.07,0x444242)
}

// 75 shows a glowing inner bowl through an open diamond band. The lower section
// is closely woven, with separate bound scallops. Keep a circular section after scaling.
category='R36 loose breakfast'
{
 const x=tableX,z=tableZ,dark=0x805331,honey=0xb47b42,straw=0xd4a565,reed=0xe1bb82
 const at=(a,r,h)=>[x+Math.sin(a)*r/xScale,h,z+Math.cos(a)*r/zScale]
 const lower=a=>110.5-5*Math.pow(.5-.5*Math.cos(a*8),.78)
 const hoop=(r,h,w,c,n=72)=>sweep(Array.from({length:n},(_,i)=>{
  const a=i*TAU/n
  return at(a,r,typeof h==='number'?h:h(a))
 }),w,c,n,true)
 const bowl=(profile,c,n=56)=>{
  const o=turn(x,z,0,c,profile,n)
  o.scale.set(1/xScale,1,1/zScale)
 }
 bowl([[.05,164],[2.06,164],[3.16,165.56],[5.3,166.31],[5.67,167.94],[.05,167.94]],0xb08b55,24)
 rod([x,129,z],[x,164.56,z],.48,dark)
 for(let i=0;i<12;i++){
  const o=custom(new T.TorusGeometry(1.27,.24,5,14),x,z,131+i*2.74,0xb08b55)
  o.scale.y=1.53
  if(i%2)o.rotation.y=Math.PI/2
 }
 bowl([[.06,111.65],[4.22,111.91],[7.85,113.4],[9.71,116],[10.55,120.6],[10,124.8],
  [7.18,127.12],[3.24,128.87],[.06,128.87]],0xf4c984,40)
 bowl([[16.21,124.44],[16.26,125.2],[14.48,126.64],[6.27,129.23],[2.67,129.89],
  [2.32,131.74],[.13,131.74]],straw)
 for(const [r,h] of [[16.22,124.69],[15.44,125.97],[11.52,127.82],[7.43,129.12],
   [3.48,130.24],[18.47,117.33]])hoop(r,h,.43,honey,56)
 for(let i=0;i<48;i++){
  for(const dir of [-1,1]){
   const pts=[]
   for(let k=0;k<=5;k++){
    const u=k/5
    pts.push(at((i+dir*1.65*u)*TAU/48,16.09+2.4*u+dir*.14,124.7-7.31*u))
   }
   sweep(pts,.18,dir===1?straw:honey,5,false,4)
  }
 }
 // Thin folded edge on the inside of the skirt gives it thickness from below.
 shell(x,z,0,0x36b603,[[19.86,1],[18.44,0],[18.08,0],[19.48,1],[19.86,1]],112,
  ([r,t],a)=>[r*Math.sin(a)/xScale,117.38+(lower(a)-117.38)*t,r*Math.cos(a)/zScale])
 for(let i=1;i<=17;i++){
  const t=i/18
  hoop(18.52+1.42*t,a=>117.36+(lower(a)-117.36)*t,.081,i%2?reed:0xcca060,96)
 }
 for(let i=0;i<96;i++){
  const a=i*TAU/96
  rod(at(a,18.56,117.4),at(a,19.97,lower(a)),.087,i%2?straw:reed)
 }
 for(const d of [0,.53,1.06])hoop(19.87-d*.11,a=>lower(a)+d,.28,reed,128)
 hoop(18.64,a=>117.34+.27*Math.sin(a*32),.31,dark,144)
}

// Maggie, seated as in 20 and 32. Work in physical units around the chest,
// then undo the plan's two horizontal scales before handing the mesh to the house.
category='R36 loose Maggie'
{
 // Photo 20, June 22. Coordinates in physical scene units, y up, +z towards
 // the nose. Bake the original nonuniform floor stretch out of the geometry.
 const coat=0x36d061, pieces=new Map(), {sin,cos,abs,exp,PI,sqrt}=Math
 const pose=new T.Quaternion().setFromAxisAngle(new V(0,1,0),-1.052)
 const tilt=new T.Quaternion().setFromEuler(new T.Euler(-.157,-.373,-.306,'YXZ'))
 const poll=new V(-.26,24.31,6.67)
 let seed=20030622,head=false
 const rng=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const vary=()=>rng()-.5,choose=arr=>arr[Math.floor(rng()*arr.length)]
 function piece(color){
  if(!pieces.has(color))pieces.set(color,{v:[],f:[],uv:[]})
  return pieces.get(color)
 }
 function point(m,p,uv){
  const q=p.clone()
  if(head)q.applyQuaternion(tilt).add(poll)
  q.applyQuaternion(pose)
  m.v.push(q.x/xScale,.565+Math.max(.006,q.y),q.z/zScale)
  if(uv)m.uv.push((uv[0]-760)/600,(1300-uv[1])/840)
  return m.v.length/3-1
 }
 // Cross sections sampled by height and azimuth. Profiles run from the
 // floor towards the crown. Each may also carry its own texture landmarks.
 function sample(rows,y,a){
  let i=1
  while(i<rows.length-1&&rows[i][0]<y)i++
  const r=rows[i-1],t=T.MathUtils.clamp((y-r[0])/(rows[i][0]-r[0]),0,1)
  const [h,x,z,w,d,...rest]=r.map((v,k)=>v+(rows[i][k]-v)*t)
  return [new V(x+w*sin(a),h,z+d*cos(a)),...rest]
 }
 function field(rows,relief,uv){
  return (y,a)=>{
   const [p,...data]=sample(rows,y,a)
   if(relief)relief(p,a)
   return [p,uv?.(p,a,...data)]
  }
 }
 function loft(rows,fn,n=28,steps=1,c=coat){
  const m=piece(c)
  for(let j=0;j<=(rows.length-1)*steps;j++){
   const i=Math.min(rows.length-2,Math.floor(j/steps))
   const y=rows[i][0]+(rows[i+1][0]-rows[i][0])*(j/steps-i)
   for(let k=0;k<n;k++){
    const v=point(m,...fn(y,k*TAU/n))
    if(!j)continue
    const l=v+(k===n-1?1-n:1)
    m.f.push(v-n,l-n,v,v,l-n,l)
   }
  }
 }
 function oval(c,x,y,z,w,h,d,n=16,uv){
  const rows=Array.from({length:13},(_,i)=>{
   const a=(i/12-.5)*PI,r=Math.max(.001,cos(a))
   return [y+h*sin(a),x,z,w*r,d*r]
  })
  loft(rows,field(rows,null,uv),n,1,c)
 }
 // Tapered ribbons follow the actual surface, then fall away under gravity.
 // Width runs across the tangent so the flyaways read as hair at room scale.
 function strand(c,path,n,width,uv){
  const m=piece(c)
  for(let j=0;j<path.length;j++){
   const t=j/(path.length-1)
   const tangent=path[Math.min(j+1,path.length-1)].clone().sub(path[Math.max(0,j-1)])
   const side=tangent.cross(n).normalize().multiplyScalar(width*(.035+1-t*t))
   const p=path[j],tex=uv?.[j]
   const i=point(m,p.clone().add(side),tex)
   point(m,p.clone().sub(side),tex)
   if(j)m.f.push(i-2,i,i-1,i,i+1,i-1)
  }
 }
 // Group long guard hairs into tufts with separate fine tips. The broad
 // base and the individual highlights sample the same pixels as the skin.
 function groom(rows,fn,count,flow,opts={}){
  const {lo=rows[0][0],hi=rows[rows.length-1][0],width=.042,span=TAU,start=0}=opts
  for(let k=0;k<count;k++){
   const y=lo+rng()*(hi-lo),a=start+span*((k*.618034+rng()*.008)%1)
   const s=sin(a),c=cos(a),[root]=fn(y,a)
   const guide=flow(root,a)
   if(!guide)continue
   const [drop,arc,lift,bend=0]=guide,n=new V(s,0,c)
   const path=[],uv=[],wave=vary()*.29,L=.72+rng()*.55
   const lock=opts.locks&&rng()<.72
   const texX=859+11*vary()+46*rng(),texY=880+rng()*107,twist=12*vary()
   for(let j=0;j<=4;j++){
    const t=j/4,h=y-L*drop*t
    const [p,tex]=fn(h,a+L*t*arc+wave*sin(4*t)*.17)
    p.addScaledVector(n,-.028+lift*(sin(t*2.35)+.39*t*t))
    p.y+=Math.min(0,h-rows[0][0])+bend*sin(t*PI)
    p.x+=wave*t*t*2
    if(lock){
     p.x+=sin(4*t+.35)*.14*c
     p.z-=sin(4*t+.35)*.14*s
    }
    path.push(p);uv.push(lock?[texX+twist*t,texY+49*t]:tex)
   }
   if(lock){
    const m=piece(coat),k=m.uv.length
    strand(coat,path,n,width*(1.5+2.73*rng()),uv)
    for(let j=k;j<m.uv.length;j+=4){
     m.uv[j]-=.006;m.uv[j+2]+=.006
    }
   }else strand(coat,path,n,width*(.44+rng()),uv)
  }
 }
 const flank=(p,a)=>[890+32*sin(3*a+.08*p.y)+7*sin(3*a+p.y*.55),1057-7.6*p.y+8*cos(7*a)]
 const bib=(p,a)=>[1001+38*sin(3*a)+4*sin(.8*p.y),1091-7.67*p.y+7*sin(7*a)]
 const body=[
  [.04,0,-5.4,3.1,4.4],[.8,0,-4.8,6.6,7.9],[3.5,0,-3.9,7.83,9.55],
  [6.6,0,-1.8,8.03,11.4],[9.3,0,.14,8.1,11.94],[12.2,0,1.1,7.93,11.04],
  [15.8,0,2.9,7.03,9.19],[18.3,0,4.7,6.28,6.9],[21.6,0,6,5.2,4.94],[24,0,6,3.84,3.7]]
 const trunk=field(body,null,(p,a)=>{
  const f=Math.max(0,cos(a))**3
  return flank(p,a).map((v,i)=>v+(bib(p,a)[i]-v)*f)
 })
 loft(body,trunk,48,3)
 groom(body,trunk,2130,(p,a)=>[3.12+rng()*2.63,.22*sin(a)+vary()*.23,.31+.73*rng()],{lo:2.7,hi:22,locks:true,width:.062})
 // Tail tucked right, the end resting on the floor beyond the haunch.
 const tail=(p,a)=>[884+28*sin(a*3),1011+(p.y-1.7)*21]
 oval(coat,7.18,1.65,-10.01,8.52,1.62,2.14,28,tail)
 for(let i=0;i<473;i++){
  const a=i*2.4,x=3+rng()*10
  const path=[],uv=[]
  for(let j=0;j<=4;j++){
   const t=j/4,b=x+t*4.65,r=sqrt(Math.max(.002,1-((b-7.18)/9.34)**2))
   path.push(new V(b,1.25+2*r*cos(a)-.55*t*t,-10+2.35*r*sin(a)+.3*sin(a+t*6)))
   uv.push([890+29*cos(a),991+54*t])
  }
  strand(coat,path,new V(0,cos(a),sin(a)),.096,uv)
 }
 for(const s of [-1,1]){
  const haunch=[[.05,s*5.63,-5,2.12,3.3],[.93,s*5.86,-4.8,3.72,5.2],
   [3.43,s*6.01,-4.4,3.79,5.95],[6.78,s*5.93,-4.21,3.44,5.2],
   [9.24,s*5.48,-3.6,3.2,4.51],[12.38,s*4.58,-3.2,1.52,2.11]]
  const thigh=field(haunch,null,flank)
  loft(haunch,thigh)
  groom(haunch,thigh,487,(p,a)=>[2.95,.29*sin(a)+.12*vary(),.22+rng()*.65],{lo:2.3,locks:true,width:.057})
  const foot=(p,a)=>[922+17*sin(2*a)+6*cos(a),1233-18*(p.y-1)+8*cos(3*a)]
  oval(coat,s*6.32,1.11,-1.35,2.31,1.13,4.48,20,foot)
  const z=8.81-s*.94
  const leg=[[.43,4.45*s,z+.44,1.13,1.44],[2.2,4.42*s,z+.18,1.46,1.48],
   [4.64,4.37*s,z,1.54,1.85],[7.9,4.36*s,z-.17,2.17,2.11],
   [10.3,4.32*s,z-.68,2.78,2.74],[13.67,3.98*s,z-1.75,2.84,2.69],
   [15.49,3.65*s,z-2.66,2.13,2.49]]
  const fore=field(leg,null,(p,a)=>[936+23*sin(a),1210-12.67*p.y+6*cos(a)])
  loft(leg,fore,24,2)
  groom(leg,fore,444,(p,a)=>[2.67+rng(),-.27*s+vary()*.25,.21+.6*rng()],{lo:4.12,locks:true,width:.046})
  const pad=[[.02,s*4.92,z+1.63,1.47,2.6],[.67,s*4.88,z+1.61,1.89,2.78],
   [1.42,s*4.78,z+1.37,1.87,2.43],[2.31,s*4.52,z+.51,1.43,1.85],[2.81,s*4.4,z+.23,.57,.64]]
  const paw=field(pad,null,foot)
  loft(pad,paw)
  groom(pad,paw,134,(p,a)=>[1.75,.21*sin(a),.26+rng()*.39],{lo:1.56})
  for(const i of [-1.5,-.5,.5,1.5]){
   const x=5.2*s+.82*i,toe=z+3.66-.53*abs(i)
   oval(coat,x,.74,toe,.58,.75,1.34,12,foot)
   oval(0x231f22,x,.32,toe+1.19,.177,.188,.36,9)
  }
 }
 // Dark collar, nickel split rings, heart and smaller overlapping disc.
 oval(0x342b30,0,17.83,5.43,6.36,.81,6.73)
 function ringAt(x,y,z,r,t,angle){
  const g=new T.TorusGeometry(r,t,8,32),m=piece(0xaaa8a0),k=m.v.length/3
  g.rotateY(angle)
  for(let i=0;i<g.attributes.position.count;i++)point(m,new V().fromBufferAttribute(g.attributes.position,i).add(new V(x,y,z)))
  for(const i of g.index.array)m.f.push(k+i)
 }
 ringAt(-1.42,16.33,12.67,.78,.095,1.03)
 ringAt(-1.39,14.9,13.05,.96,.089,-.27)
 ringAt(-1.42,14.87,13.16,.96,.065,-.27)
 const tag=piece(0xc96672),mid=point(tag,new V(-.97,13.06,13.26))
 for(let i=0;i<=44;i++){
  const a=i*TAU/44,x=1.04*sin(a)**3
  const y=.073*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))
  const k=point(tag,new V(-.97+x+.21*y,13.07+y-.21*x,13.24+x*.27))
  if(i)tag.f.push(mid,k,k-1)
 }
 oval(0xb29d85,-1.74,13.03,13.59,.72,.97,.13)
 oval(0x757473,-1.61,13.76,13.72,.11,.122,.062)

 head=true
 // The projected eye line in #20 rises 6 source pixels per 19 horizontal
 // pixels in the head's own frame. Wrap a second region over the nape.
 const faceUV=(x,y)=>[1082+19*x+6*y,728+6*x-19*y]
 const skull=[
  [-8.23,.4,5.26,.6,.81],[-7.85,.49,4.39,2.84,2.44],[-7.32,.57,3.24,4.13,3.77],
  [-6.28,.23,1.95,5.31,5.05],[-5.04,.05,.71,6.01,5.87],[-3.38,-.09,.17,6.38,6.13],
  [-1.63,-.15,.01,6.48,5.76],[.13,-.1,-.09,6.43,5.52],[1.64,-.12,-.36,6.21,5.49],
  [2.92,-.23,-.53,5.47,5.04],[3.84,-.31,-.76,4.34,4.12],
  [4.43,-.57,-.87,3.17,3.25],[4.83,-.51,-1.02,1.66,2.11],[5.01,-.63,-1.17,.07,.08]]
 const bell=(x,r)=>exp(-(x*x)/(r*r))
 function relief(p,a){
  const x=p.x-.16,y=p.y,r=abs(p.x)
  // Broad cheeks, tapering nasal bridge, brow ridge and recessed sockets.
  p.z+=Math.max(0,cos(a))*(3.16*bell(x,2.76)*bell(y+3.43,2.61)
   +1.37*bell(x,1.15)*bell(y+1.68,2.06)+.79*bell(r-2.42,1.95)*bell(y-1.42,1.27)
   -.31*bell(r-2.54,1.09)*bell(y,.69)+.62*bell(r-3.66,1.98)*bell(y+4.58,2.12))
 }
 const skullUV=(p,a)=>{
  if(cos(a)<.23){
   const side=faceUV(p.x,p.y)
   const t=Math.min(1,(.23-cos(a))/.82)
   const nape=[898+31*sin(5*a+p.y*.14),942-11*p.y+7*sin(a*6)]
   return side.map((v,i)=>v+t*(nape[i]-v))
  }
  return faceUV(p.x,p.y)
 }
 const face=field(skull,relief,skullUV)
 loft(skull,face,96,5)
 groom(skull,face,1543,(p,a)=>{
  if(cos(a)>.58&&p.y<2.24)return
  return [2.33+rng()*1.63,.36*sin(a)+vary()*.36,.21+rng()*.55,.12]
 },{lo:-6.14,width:.042})
 groom(skull,face,1320,(p,a)=>{
  if(cos(a)>.21)return
  return [2.81+rng()*1.32,.28*sin(a)+vary()*.31,.23+rng()*.59,.15]
 },{lo:-5.73,width:.051,start:1.36,span:3.56,locks:true})
 // Lift a separate part over the skull, with curved tufts breaking the
 // change in flow between Maggie's face and nape when seen from above.
 for(let i=0;i<543;i++){
  const s=i%2?1:-1,z=-4.3+rng()*6.69,x=vary()*.72,L=2.52+rng()*2.43
  const path=[],uv=[],rise=.27+rng()*.61
  for(let j=0;j<=5;j++){
   const t=j/5,dx=x+s*t*L,dz=z-.58*t
   const h=4.98-.099*(dx+.39)**2-.093*(dz+1.04)**2
   path.push(new V(dx,h-.09+rise*sin(2.79*t),dz))
   uv.push(faceUV(s*(.81+3.32*t),3.75-.47*t+z*.23))
  }
  strand(coat,path,new V(0,1,0),.021+rng()*.052,uv)
 }
 for(const s of [-1,1]){
  // Concha and the two folded pinnas. The right ear tips farther out.
  const ear=s<0?[
   [2.23,-4.31,-1.61,1.96,1.42],[4.19,-4.16,-1.67,2.02,1.12],
   [5.76,-4.06,-1.97,1.95,.78],[7.44,-4.43,-2.12,1.34,.64],
   [9.08,-4.93,-2.46,.61,.42],[10.32,-5.18,-2.64,.06,.052]]:[
   [2.46,4.36,-1.77,1.86,1.43],[4.39,4.22,-1.83,1.93,1.18],
   [5.93,4.17,-2.12,1.73,.86],[7.33,4.65,-2.36,1.1,.67],
   [8.58,5.22,-2.76,.57,.42],[9.35,5.79,-2.94,.05,.056]]
  const pinna=field(ear,(p,a)=>{
   p.z-=.95*bell(p.y-5.8,2.37)*Math.max(0,cos(a))**3
  },(p,a)=>faceUV(p.x*.942,p.y*.95))
  loft(ear,pinna,30,3)
  groom(ear,pinna,339,(p,a)=>[-1.48-rng(),-.21*s+.32*vary(),.075+.36*rng()],{lo:3.56,hi:8.53,width:.029})
  // Stray flyaways at the tufted tips and along the outer margins.
  for(let i=0;i<123;i++){
   const y=3.43+rng()*(ear.at(-1)[0]-3.65),a=(i%3?1:-1)*s*1.45+vary()*.65
   const [p,uv]=pinna(y,a),n=new V(sin(a),0,cos(a))
   const h=.21+rng()*1.45,w=.16+rng()*.63
   strand(coat,[p,p.clone().add(new V(n.x*w*.47,h*.68,.02)),
    p.clone().add(new V(n.x*w+.25*s,h,vary()*.4))],new V(0,0,1),.014+rng()*.013,[uv,uv,uv])
  }
  // Sculpt the two sides of the part in separate curved banks. Guide hairs
  // run above both eyes, and thin to individual ends around the temples.
  for(let i=0;i<306;i++){
   const x=s*(.15+rng()*1.77),y=1.41+rng()*2.75,L=2.88+rng()*2.86
   const path=[],uv=[],w=.19+rng()*.63
   for(let j=0;j<=6;j++){
    const t=j/6,b=y+.64*sin(PI*t)-t*t*2.06
    const [p,tex]=face(b,s*(abs(x)/5+L*t*.201))
    p.z+=w*sin(t*2.8)-.047
    p.x+=s*.63*t*t
    path.push(p);uv.push(tex)
   }
   strand(coat,path,new V(.34*s,.38,1),.014+rng()*.035,uv)
  }
  for(let i=0;i<305;i++){
   const a=s*(.25+rng()*.94),y=-.61-rng()*3.49
   const path=[],uv=[],L=2.55+rng()*3.52,lift=.16+rng()*.78
   for(let j=0;j<=5;j++){
    const t=j/5,[p,tex]=face(Math.max(-7.26,y-L*t),a+s*.23*sin(t*3))
    p.z+=lift*sin(t*2.55)-.02
    p.y+=Math.min(0,y-L*t+7.26)
    p.x+=s*.3*sin(t*4.3)
    path.push(p);uv.push(tex)
   }
   strand(coat,path,new V(s*.44,0,1),.011+rng()*.029,uv)
  }
  // Dark, almond-shaped lids surround a low corneal dome. Preserve the
  // asymmetric, very small window reflections in the outdoor portrait.
  const x=s===-1?-2.47:2.57,y=s===-1?.015:-.049
  const [eye]=face(y,Math.asin((x+.1)/6.43)),z=eye.z
  oval(0x1b161b,x,y,z-.065,.749,.529,.38,24)
  oval(0x281f1c,x,y-.022,z+.20,.506,.397,.251,24)
  oval(0x0d0e13,x-.035,y+.012,z+.295,.403,.36,.23,24)
  const lit=s<0
  oval(lit?0xe1e9f6:0x9da0a9,x-.107,y+.119,z+.523,lit?.102:.061,lit?.068:.045,.046,12)
  oval(0x89878a,x+.083,y+.017,z+.528,.031,.033,.02,10)
  // Silvery whiskers emerge from the black upper lip.
  for(let i=0;i<16;i++){
   const y=-2.2-rng()*2.35,a=s*(.19+rng()*.26)
   const [p]=face(y,a),L=1.8+2.75*rng(),d=.47+2.31*rng()
   const path=[]
   for(let j=0;j<=5;j++){
    const t=j/5
    path.push(p.clone().add(new V(s*t*L,.48*sin(3*t)-d*t*t,.6*sin(3*t)-.64*t*t)))
   }
   strand(choose([0x5d5350,0x363338,0x28252a,0x64574c]),path,new V(0,0,1),.009+rng()*.012)
  }
 }
 // Fitted nose leather with two recessed nostrils and separated lower lobes.
 const bridge=[
  [-4.49,.21,9.71,.12,.16],[-4.36,.22,9.76,.49,.41],[-4.09,.23,9.78,.81,.58],
  [-3.77,.22,9.77,.98,.61],[-3.48,.22,9.73,.92,.59],[-3.28,.21,9.65,.65,.44],
  [-3.19,.21,9.59,.17,.17]]
 loft(bridge,field(bridge,(p,a)=>{
  const x=abs(p.x-.22)
  p.z-=Math.max(0,cos(a))*(.19*bell(x-.5,.29)*bell(p.y+3.98,.19)+.055*bell(x,.072))
 },(p,a)=>faceUV(p.x,p.y)),42,3)
 for(const s of [-1,1]){
  oval(0x090b11,.22+s*.5,-3.96,10.16,.211,.134,.107,20)
 }
 for(let i=0;i<143;i++){
  const x=.74*vary(),y=-4.68-rng()*2.27,[p,tex]=face(y,x)
  const d=.97+rng()*1.78
  strand(coat,[p,p.clone().add(new V(1.7*x+.31*vary(),-.49*d,.22)),p.clone().add(new V(1.48*x+.34*vary(),-d,-.53))],
   new V(0,0,1),.018+rng()*.032,[tex,tex,tex])
 }
 for(const [color,{v,f,uv}] of pieces){
  const o=mesh21(451,102,0,color,v,f)
  if(uv.length)o.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 }
}


}
{
// Study 22. Additive to living/family.js and the three courses in planning/walk.html.
// Mesh positions use plan x,z and height y. Curve points follow Three's x,y,z.
category='June22 fixed'
const cream=0xe7ddc8, gold=0xb68744, amber=0xc99456, oakEdge=0x875334,
      darkOak=0x49291e, bronze=0x73512f, iron=0x302b28, blueBlack=0x172435,
      russet=0x903f2c, loop=Math.PI*2, aspect=1.2/(588/660)

// Keep each origin near its surface so the walkthrough's piecewise plan
// conversion uses the family-room scale. Use the same indexed mesh in Blender.
function cord(p,r,c,closed=false,n=Math.max(6,Math.ceil(p.length*1.6))){
 const [x,y,z]=p[0]
 const spline=new T.CatmullRomCurve3(p.map(([a,b,d])=>new T.Vector3(a-x,b-y,d-z)),closed)
 return custom(new T.TubeGeometry(spline,n,r,r<.55?4:5,closed),x,z,y,c)
}
function ring(x,y,z,u,v,r,c,plane='xy',n=20){
 const p=[]
 for(let i=0;i<n;i++){
  const a=i*loop/n,h=u*Math.cos(a),k=v*Math.sin(a)
  p.push(plane==='xy'?[x+h,y+k,z]:plane==='yz'?[x,y+k,z+h]:[x+h,y,z+k])
 }
 return cord(p,r,c,true,n)
}
function spun(x,z,y,profile,c,segments=24){
 return custom(new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),segments),x,z,y,c)
}
function peg(x,z,y,r,h,c,n=14){
 return custom(new T.CylinderGeometry(r,r,h,n),x,z,y+h/2,c)
}

// Thin turned edges across the mantel and a shorter, clipped apron (#53).
// Keep the existing shelf top at 75 and leave the remembered hearth unchanged.
for(const [x,w,d,y,h,c] of [
 [614.1,1.2,84.9,73.6,1.3,oakEdge],[613.7,1.8,85,71.8,1.8,wood],
 [614.3,1.2,84.8,70.8,1,darkOak],[614.5,1.1,84,69.6,1.2,wood],
 [616.3,1.1,79.8,67.8,1.2,oakEdge],[616.4,.7,79.3,64.2,.8,bronze]]){
 B(x,445,w,d,y,h,c)
}
rod([612.9,72.7,402.5],[612.9,72.7,487.5],.62,wood)
{
 const a=[[-39,64],[-32,59.5],[32,59.5],[39,64]]
 const v=[-1.6,1.6].flatMap(x=>a.flatMap(([z,y])=>[x,y,z]))
 const f=[0,2,1,0,3,2,4,5,6,4,6,7]
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  f.push(i,j,j+4,i,j+4,i+4)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(f.reverse());g.computeVertexNormals()
 custom(g,620.5,445,0,wood)
}
for(const z of [416,474]){
 B(613,z,1.3,5.7,65.6,3.4,oakEdge)
 B(612.6,z,1.3,6,67.8,1.2,wood)
 rod([612.9,65.7,z-2.8],[612.9,65.7,z+2.8],.58,wood)
}
// The two returns of the chimney were smooth mortar in the earlier entry
// and breakfast views. Turn the running bond around the corners.
const clay=[0x683d32,0x874c38,0x704236,0x533831,0x805041,0x674237]
for(const side of [-1,1]){
 for(let j=0;j<36;j++){
  for(let x=625.9-(j%2)*8.4;x<656.4;x+=16.8){
   const l=Math.max(x,625.9),u=Math.min(x+16.8,656.4)
   if(u-l<1)continue
   B((l+u)/2,445+side*38.12,u-l-.72,.49,.775+4.6*j,4.05,clay[(j*5+Math.round(l*3))%6])
  }
 }
}
B(623.9,445,3,77,162.9,1.2,trim)
B(623.3,445,4.3,78,164.1,1.4,cream)
B(623.5,445,6.5,79,165.5,2.4,trim)
for(const s of [-1,1])B(641.5,445+s*38.4,29.8,2.2,165.5,2.4,trim)

// Layered trim around the family side of the breakfast opening and front window.
for(const x of [489,603]){
 B(x,240.8,4.4,1,1,142.7,trim)
 B(x+Math.sign(x-546)*1.7,241.3,1.25,.6,1,142.7,trim)
}
B(546,240.65,117.4,1.3,139.2,4.6,trim)
B(546,241.35,118.5,.7,142.6,1.35,trim)
for(const x of [477,551]){
 B(x,552.5,4.2,5,43,100,trim)
 B(x,549.9,2.7,.95,43,99.5,trim)
}
B(514,552.4,78,5,139,4,trim)
B(514,550.7,82,2,41.7,1.9,trim)
B(514,554.2,76,3.5,36.9,3,trim)
// Thin, almost horizontal slats let the view through. Split at the sash.
for(const s of [-1,1]){
 for(let i=0;i<26;i++){
  const y=46.5+2.99*i
  if(y>90.4&&y<94.5)continue
  B(514+s*16.5,550.1,29.8,1.8,y,.29,0xece6d7).rotation.x=.19
 }
 B(514+s*26.8,549,.29,.36,46,78,cream)
}
B(514,550.3,64,2,45,1.2,cream)
B(466,555.9,5.2,1.45,17,8.8,0xe3ceb0)
for(const y of [19.1,23.5]){
 B(466,555.1,3.1,.39,y-1.5,3,cream)
 for(const x of [465.4,466.6])B(x,554.85,.29,.2,y,.93,bronze)
}

category='June22 everyday'
// Curtain from #44. A real openwork pair of panels, scalloped around the
// centre opening. Keep holes open in both outputs, with no opaque insert.
rod([475.8,140.6,545],[552.2,140.6,545],.73,cream)
for(const x of [476,552])rod([x,140.6,545],[x,140.6,550],.64,gold)
for(const s of [-1,1]){
 const lace=(u,v)=>[514+s*u,140-v,544.2-.55*Math.sin(u*1.4)]
 const height=u=>8+34*Math.pow(u/37,1.6)
 for(let j=0;j<12;j++){
  const u=j*3.08,l=u+1.54,t=u+3.08
  cord([lace(u,1),lace(l,-1.8),lace(t,1),lace(t,height(t)-1),
   lace(l,height(l)+1.65),lace(u,height(u)-1)],.35,cream)
 }
 for(let k=0;k<2;k++){
  const p=[]
  for(let j=0;j<=24;j++)p.push(lace(j*1.54,k?height(j*1.54)-1:3))
  cord(p,.33,cream)
 }
 // Thread the eyelets and radiating petals along the climbing hem.
 for(let j=0;j<6;j++){
  const a=3.08+j*6.16,b=height(a)-4.5
  cord([lace(a-2.5,b-1.6),lace(a,b-3.4),lace(a+2.5,b),lace(a,b+2.1)],.31,cream,true,12)
  if(j>0)cord([lace(a-3,2),lace(a,b-3.4),lace(a+3,2)],.25,cream)
 }
}
for(const [x,w,h,photo] of [[429,33,26,0x451016],[592,30,23,0x451015]]){
 B(x,555.25,w,2.7,105-h/2,h,darkOak)
 B(x,553.8,w-.65,.7,105.4-h/2,h-.8,gold)
 B(x,553.3,w-2,.4,106-h/2,h-2,cream)
 B(x,553,w-6,.3,108-h/2,h-6,photo)
}
// Warm rounded reveal around the unaltered full supplied portrait (#66).
for(const s of [-1,1]){
 rod([375.6,113+s*30.5,363],[375.6,113+s*30.5,431],.65,gold)
 rod([375.6,82.5,397+s*34],[375.6,143.5,397+s*34],.64,gold)
 rod([377.6,113+s*26.5,365.5],[377.6,113+s*26.5,428.5],.32,amber)
 rod([377.6,86.5,397+s*31.5],[377.6,139.5,397+s*31.5],.32,amber)
}



function expSigned(q,n){return Math.abs(q)<1e-7?0:Math.sign(q)*Math.abs(q)**n}

// #44 and #72. Bound cane over the lid and straps, wrapped end grips, brass
// clasps, magazine cover and a handled remote caddy beside the original remote.
for(const x of [476.65,519.35]){
 rod([x,34.7,363.2],[x,34.7,430.8],.73,0x9b6332)
 rod([x,29.6,362.4],[x,29.6,431.6],.61,0xd6a663)
 for(const z of [371,423]){
  rod([x,2,z],[x,34.6,z],.72,0xa6703d)
  for(const y of [7,24,31])rod([x, y,z-.93],[x,y,z+.93],.4,0xe2b570)
 }
}
for(const s of [-1,1]){
 const z=397+s*34.5
 rod([477,34.65,z],[519,34.65,z],.74,0x9b6332)
 cord([[491,20,z],[491,18,z+s*2.3],[494,16.6,z+s*3.1],
  [502,16.6,z+s*3.1],[505,18,z+s*2.3],[505,20,z]],.87,oakEdge)
 for(const x of [491,505])rod([x,20,z+s*1.5],[x,20,z+s*2.4],.81,gold)
 for(const h of [25,29])B(521.2,397+s*22,1.2,2.65,h,1.6,bronze)
}
for(const z of [371,423]){
 for(let j=0;j<12;j++)rod([478+j*3.6,35,z-1.1],[478.33+j*3.6,35,z+1.1],.28,amber)
}

{
 const x=488,z=382
 spun(x,z,35,[[0,0],[6.55,0],[7,8.6],[6.4,8.6],[5.9,1],[0,1]],0xac7644)
 for(const y of [35.9,41.9,43.5])ring(x,y,z,6.95,6.95,.41,amber,'xz')
 for(let i=0;i<16;i++){
  const a=loop*i/16
  rod([x+6.6*Math.cos(a),35.9,z+6.6*Math.sin(a)],[x+7*Math.cos(a),43.3,z+7*Math.sin(a)],.27,0xe2b570)
 }
 cord([[x-6.8,43,z],[x-5.7,49.8,z],[x,53,z],[x+5.7,49.8,z],[x+6.8,43,z]],.67,amber,false,16)
 for(const s of [-1,1]){
  B(x+s*1.4,z+s*2.8,3.8,2.2,36,11,s===1?blueBlack:iron).rotation.z=-s*.19
  B(x+s*2.3,z+s*2.8,2.6,1.7,46.75,.51,0x686969)
 }
}

// A leaning print with a narrow mat and fold-out support. Reuse the six
// already cropped prints in living/web.js. Each print keeps its own box UVs.
function printFrame(x,z,y,w,h,c,photo){
 const tilt=.14,dx=Math.sin(tilt),dy=Math.cos(tilt)
 function part(d,t,a,b,color){
  B(x+h/2*dx+d*dy,z,t,a,y+(h*dy-b)/2+.07-d*dx,b,color).rotation.z=-tilt
 }
 part(0,1,w,h,c)
 part(-.59,.22,w-1.1,h-1.1,cream)
 part(-.77,.18,w-2.2,h-2.2,photo)
 rod([x+h*.08,y+h*.55,z],[x+h*.38,y+.25,z],.32,darkOak)
}
for(const [z,y,d,w,h,c,p] of [
 [370,50.5,-11,9,11,gold,0x451013],[370,50.5,11,7,9,darkOak,0x451011],
 [370,73.5,-11,6.6,9,cherry,0x451012],[370,119.5,9,8,8,oakEdge,0x451014],
 [520,50.5,9,10,12,oakEdge,0x451013],
 [520,73.5,1,8,10,cream,0x451011],
 [520,119.5,-10,8,9,darkOak,0x451012]
])printFrame(626.5,z+d,y,w,h,c,p)

// Matched cases. Rounded shelf edges and small, varied tooling on book spines.
for(const z of [370,520]){
 for(const y of [25,48,71,94,117,137])B(625.3,z,.75,59,y+.49,1.2,oakEdge)
 B(623.6,z,1,65.9,139.9,1.4,cherry)
 B(625.4,z,1.6,64,137.1,1.8,darkOak)
 for(const i of z===520?[0,1]:[0,1,4]){
  const y=4.5+i*23
  for(let k=0;k<12;k++){
   const a=z-26+4.7*k,h=13+(k*5+i+z)%7
   if(k%3!==1)B(629.21,a,.82,3.75,y+1.6+k%2,.46,k%3?bronze:amber)
   if((k+i)%3===0){
    B(629.25,a,.84,3.5,y+h-8,2.9,k%4?darkOak:0x642d23)
    B(628.77,a,.23,2.25,y+h-6.81,.42,amber)
   }
  }
 }
}
// #72 has knotty raised centres with dark inner edges on the secretary.
// Follow the original single fall-front and two full-height lower doors.
function panel(x,y,w,h){
 for(const s of [-1,1]){
  B(x+s*w/2,264.2,1.32,.96,y-h/2-.6,h+1.2,darkOak)
  B(x,264.2,w-.68,.96,y+s*h/2-.61,1.22,darkOak)
  B(x+s*(w/2-1.15),264.05,1.2,.6,y-h/2+1,h-2,oakEdge)
  B(x,264.05,w-1.95,.6,y+s*(h/2-1.03)-.52,1.04,oakEdge)
 }
}
panel(440,72.25,78,38.5)
for(const s of [-1,1])panel(440+s*15.75*aspect,26.25,35.7,38.5)
ring(440,85.9,265.8,1.8,1.8,.35,bronze)
for(const y of [96.5,119.5]){
 const x=y===96.5?469:414
 peg(x,258,y,3.75,.75,gold)
 peg(x,258,y+.75,1.2,2.9,bronze)
 const plate=peg(x,258,y+3.65,5.1,.85,0x426083,20)
 plate.position.y=y+5.8;plate.scale.x=1.12;plate.rotation.x=Math.PI/2
 ring(x,y+5.8,258.5,5.65,4.95,.35,cream)
 ring(x,y+5.8,258.47,3.6,3.19,.25,gold)
}

// #53. Keep the display prints behind the short clock and on the south
// case. Their subjects are existing album crops, not identifications.
;(()=>{
 category='R36 loose hearth'
 for(const [z,h,w,col,p] of [[411,13,8,amber,1],[420,19,11,darkOak,3],[431,16,11,cream,2],[453,18,12,darkOak,4],[464,12,8,gold,6],[474,14,10,oakEdge,5]])
  if(z===431||z===453)printFrame(891,z===431?295:311,F+100.83,w,h,col,0x451010+p)
  else printFrame(619,z,75,w,h,col,0x451010+p)
 for(const [u,y,w,h,p] of [[-21,96.5,13,18,1],[-5,96.5,16,18,4],[18,96.5,14,17,2],[-13,96.5,7,9,3],[3,96.5,8,9,6],[11,96.5,6,8,1],[-9,73.5,18,14,3],[10,73.5,14,16,2],[-11,50.5,13,15,6]])
  printFrame(h<10?627:637,520+u,y,w,h,p%2?gold:darkOak,0x451010+p)
 // Shallow bow in the smoked screen. Brushed edge and fine black ribs.
 for(let i=-26;i<=26;i++){
  const h=51.5+5.7*(1-(i/26)**2)
  B(620.9,445+i,1.45,.99,15,h-15,0x211d1d)
  if(i%2===0)B(619.95,445+i,.48,.22,16,h-16,0x3c3530)
 }
 cord([[-26,51.5],[-14,55.5],[0,57.2],[14,55.5],[26,51.5]].map(([d,y])=>[619.7,y,445+d]),.74,bronze)
 for(const i of [-26,-.65,.65,26])B(619.58,445+i,1.14,.97,15,Math.abs(i)>5?37:42,iron)
 B(619.76,445,1.66,53,14.2,2.28,bronze)
 // One broad fall-front with a raised, knotty pine field and dropped ring.
 for(const [cx,y,w,h,u] of [[440,72.25,74,34.5,0],[418.79,26.25,31.8,34.4,.11],[461.21,26.25,31.8,34.4,.51]]){
  const g=new T.PlaneGeometry(w,h),uv=g.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setX(j,u+uv.getX(j)*w/74)
  custom(g,cx,264.15,y,0x36b401)
  for(const s of [-1,1]){
   B(cx+s*w/2,264.11,.87,.54,y-h/2,.01+h,oakEdge)
   B(cx,264.15,w+.36,.58,y+s*h/2-.46,.92,oakEdge)
  }
 }
 for(const y of [4.5,46.8,48.9,93,94.5,138.6,141])B(440,263.6,87,2.1,y,1.18,y%1?oakEdge:darkOak)
 // Wide lower plinth and brass corner clips under the lid. Preserve caddy,
 // bowed handles, remote and clasp positions from the earlier chest.
 for(const y of [2.2,26.7,29.85,33.7]){
  for(const s of [-1,1]){
   B(498+s*22.1,397,1.15,71,y,1.45,y<29?0xa56832:0x90552b)
   B(498,397+s*35,44.8,1.17,y,1.45,oakEdge)
  }
 }
 for(const s of [-1,1])for(const t of [-1,1]){
  const x=498+s*21.7,z=397+t*34.6
  peg(x,z,.5,1.02,34.7,0xad7639)
  for(const h of [2.1,26.7,32.1]){
   peg(x,z,h,1.32,2.5,gold)
   peg(x,z,h+.4,1.4,.35,bronze)
  }
 }
 for(const x of [477.4,518.6])for(let j=-12;j<=12;j++)rod([x,35,397+2.65*j],[x,35.1,398.36+2.65*j],.31,amber)
 category='June22 everyday'
})()

ring(614.44,81,445,4.84,4.84,.4,gold,'yz')
for(let i=0;i<12;i++){
 const a=loop*i/12
 B(614.42,445+3.98*Math.cos(a),.22,.66,80.84+3.98*Math.sin(a),.32,iron).rotation.x=-a
}
B(620,445,9,26.5,86.9,1,oakEdge)
B(620,445,8,24,87.85,1,darkOak)
for(const s of [-1,1]){
 const z=445+s*1.45
 cord([[619.6,44,z],[617.8,44,z],[617.8,38,z],[619.6,38,z]],.48,gold)
 for(const y of [21,48])peg(619,445+s*23.5,y,.63,3.1,bronze,8)
}
for(const y of [18.8,20.1])B(619.83,445,.62,48,y,.67,iron)
peg(607,476,14.04,5.6,1.34,iron)
peg(607,476,15.34,.68,28.1,iron)
rod([607,42,472],[607,42,480],.56,iron)
for(const z of [472.9,476,479.1]){
  const x=z===476?603.6:607
  if(z===476)rod([x,42,z],[607,42,z],.56,iron)
  rod([x,18,z],[x,43,z],.63,iron)
  peg(x,z,42.8,1.04,3.45,bronze,10)
  peg(x,z,46.2,1.21,.89,gold,10)
 B(x,z,z===476?1.7:3.6,1.62,15.3,4.4,iron)
}

// #44 shows the side of the ventilated case, #72 four prints from the front.
// Local axes and pivot are the ones in familyEast(), including the yaw.
orient(615,286,.22,()=>{
 for(const [x,z,w,h,c,p] of [
  [-10,-22,11,13,gold,0x451012],[-7,-8,14,10,oakEdge,0x451014],
  [-4,8,12,14,cream,0x451011],[-12,21,10,11,oakEdge,0x451013]
 ])printFrame(x,z,98,w,h,c,p)
 const rubber=0x17191c
 for(const y of [7,29,44])B(-23.11,0,.54,60.5,y+.4,1.34,oakEdge)

 for(const s of [-1,1]){
  B(-22.94,s*28.1,.57,.8,11.2,16.7,bronze)
  B(-24.02,s*4,.61,2.95,20.59,2.82,bronze)
 }
 // Slack cord beside the enclosed console.
 for(const y of [10.48,11.3])ring(-3,y,18.5,6.4,4,.4,rubber,'xz')
})

}
{
// Study 23. The laundry is remembered. Keep the original doorway widths,
// light pool and both south door sweeps. Dimensions use the unscaled plan.
category='June23 fixed'
const bronze=0x896036, rubbed=0x544435, cream=0xe5d7ba
// Step the existing flat casing on the pantry and the two stair doors.
for(const [x,z,width,angle] of [[691,67.5,48,0],[701,204.5,70,Math.PI],[801,204.5,62,Math.PI]]){
 orient(x,z,angle,()=>{
  for(const [edge,w,top,d] of [[1.68,1.37,142.45,.92],[-.18,.7,140.53,.58]]){
   const dx=width/2+edge
   for(const s of [-1,1])B(dx*s,.16,w,d,.57,top-.57,trim)
   B(0,-.08,2*dx+w,d+.62,top,w,trim)
  }
 })
}
// A small ivory switch on the wall between stair doors.
B(753,205.31,5.05,.88,79,8,cream)
B(753,204.82,1.5,.36,81.5,3,rubbed)
B(753,204.26,1.02,1.46,82.47,1.26,ivory).rotation.x=.33
for(const y of [80,86])rod([753,y,204.97],[753,y,204.76],.24,nickel)

// Four stained pine doors. Match the kitchen's round shoulders, paired
// brass hinge barrels and backplates. Leave the papered soffit exposed.
B(783.5,33.22,130.3,1.62,147.38,.71,honey)
rod([718.5,147.26,33.1],[848.5,147.26,33.1],.54,pine)
rod([718.5,96.44,30.11],[848.5,96.44,30.11],.48,heart)
for(let i=0;i<4;i++){
 const x=735.5+i*32,s=i%2?-1:1,k=x+s*11.5,hinge=x-s*15
 for(const t of [-1,1]){
  B(x+t*11.75,32.1,1.69,.24,101.03,41.94,pine).rotation.y=t*.41
  B(x,32.1,24.9,.24,122+t*21.25-.845,1.69,pine).rotation.x=-t*.41
 }
 for(const y of [104,140]){
  rod([hinge,y-.15,32],[hinge,y+2,32],.42,bronze)
  rod([hinge,y+2,32],[hinge,y+4.15,32],.47,rubbed)
 }
 rod([k,103,31.65],[k,103,32.83],1.41,bronze)
}



}
{
// Study 24. Keep the door, linoleum, high opening and reflecting panel in place.
category='June24 fixed'
const bronze=0x896036,shadow=0x605851,marble=0xebe4d5

// Ease the outside edge of the molded top and roll the lip down into the bowl.
// A continuous surface hides the joins between the four original counter blocks.
const verts=[],indices=[],steps=64
function contour(h,rx,north,south){
 const base=verts.length/3
 for(let i=0;i<steps;i++){
  const a=i*Math.PI*2/steps,x=Math.cos(a),z=Math.sin(a)
  const d=south?Math.max(Math.abs(x),Math.abs(z)):1
  verts.push(rx*x/d,h,(south&&z>0?south:north)*z/d)
  const k=base+i,j=base+(i+1)%steps
  if(base)indices.push(k-steps,k,j-steps,j-steps,k,j)
 }
}
contour(58.1,19.35,73.35,35.35)
contour(58.34,19.66,73.66,35.66)
contour(60.67,19.66,73.66,35.66)
contour(61.08,19.49,73.49,35.49)
contour(61.24,19.1,73.1,35.1)
contour(61.24,18.42,72.42,34.42)
for(const row of [[61.24,13.9,21],[61.24,12.85,19.72],[61.45,12.1,18.85],
 [61.33,11.65,18.3],[60.86,11.38,17.9],[56.28,10,16],[54.76,9.2,14.65],
 [51.81,5.81,9.05],[50.22,3.78,5.65],[50.22,1.63,2.14]])contour(...row)
const top=new T.BufferGeometry()
top.setAttribute('position',new T.Float32BufferAttribute(verts,3))
top.setIndex(indices)
top.computeVertexNormals()
custom(top,916,170.5,0,marble)
rod([933.58,61.53,97],[933.58,61.53,206],.48,marble)

// Pop-up stopper, aerator and two faceted handles. The spout faces west.
function cap(x,z,h,r,depth,color){
 const part=rod([x,h,z],[x,h+depth,z],r,color)
 part.scale.z=1.3
}
cap(916,170.5,50.13,2.15,.36,chrome)
cap(916,170.5,50.49,1.52,.31,shadow)
cap(916,170.5,50.79,1.26,.36,nickel)
cap(921,170,66.35,1.74,1.31,nickel)
cap(921,170,66.18,1.23,.18,shadow)
cap(931,170,62.9,2.22,.97,nickel)
for(const z of [162,178]){
 cap(931,z,62.88,2.67,.65,chrome)
 cap(931,z,64.23,2.79,2.4,0xd1dada)
 cap(931,z,66.61,2.26,.63,chrome)
 cap(931,z,67.22,1.21,.23,ivory)
 cap(931,z,67.43,.64,.12,z===162?0x973f35:0x375e91)
}

// Facing east, the drawer stack is left of the two doors. Match the step
// in the kitchen pine panels, turning the grain along the individual rails.
orient(900,151.5,-Math.PI/2,()=>{
 function trimPanel(x,y,w,h){
  for(const s of [-1,1]){
   B(x+s*(w/2-3.62),1.93,1.59,.56,y+3.6,h-7.2,pine)
   B(x,1.94,w-5.67,.59,y+h/2+s*(h/2-3.62)-.8,1.6,pine)
  }
 }
 function pull(x,y,z){
  rod([x,y,z],[x,y,2.79],1.4,bronze)
 }
 for(const s of [-1,1]){
  const x=18+s*17
  trimPanel(x,9,32.5,36)
  pull(x-s*12.25,39,1.6)
  for(const y of [16,38])rod([x+s*15.75,y,1.85],[x+s*15.75,y+4,1.85],.53,bronze)
 }
 for(let i=0;i<3;i++)pull(-34,16.5+i*16,1.62)
})

// Small clips retain the frameless mirror. Fit collars behind the six globes.
for(const z of [105,198])for(const y of [69,127])B(934.34,z,1.63,2.18,y-1.05,2.1,chrome)
for(let i=0;i<6;i++){
 const z=109+17*i
 rod([931.62,135,z],[930.63,135,z],3.8,chrome)
 rod([930.7,135,z],[928.03,135,z],2.8,steel)
}

// Tank trip lever, seat pivots and the flared floor flange.
rod([922.45,47,27.55],[919.57,47,27.55],2.07,nickel)
rod([919.7,47,27.55],[919.7,46.2,21.88],.85,chrome)
for(const z of [32,44])B(921,z,4.1,3.66,28.32,3.49,ivory)
// Window at the east end of the rear wall in #9. Leave the blind gaps open.
for(const s of [-1,1]){
 B(897+s*21.24,6,1.6,1.42,bathSill,46.5,ivory)
 B(897+s*18.4,11.54,2.67,1.11,136.86,3.31,ivory)
}
B(897,6.66,44,2.76,140.54,1.49,trim)
rod([871,bathSill-.85,12.97],[923,bathSill-.85,12.97],.54,ivory)
rod([878.66,137.46,11.68],[879.34,107.33,12.8],.45,ivory)
rod([879.34,107.41,12.8],[879.44,103.14,12.97],.77,trim)

}
{
// Hall side of the closed linen door and the two bedroom openings.
category='June25 fixed'
for(const [x,z,width,side] of [[417,176,47,1],[407,355,61,-1],[446,227,59,0]]){
 // Keep the head over Nate's door aligned across the change in plan scale.
 const casing=(a,d,w,t,h,k,c)=>side
  ?B(x+a,z+side*d,w,t,U+h,k,c):B(x-d,z+a,t,w,U+h,k,c)
 for(const s of [-1,1]){
  casing(s*width/2,5.61,4.9,.48,0,143.1,ivory)
  casing(s*(width/2+1.33),5.95,1.33,.82,0,143.35,trim)
  casing(s*(width/2-1.64),5.87,.61,.52,0,140,trim)
 }
 casing(0,5.38,width+4.9,.96,139.85,3.96,ivory)
 casing(0,5.95,width+4.9,.86,142.64,1.33,trim)
 casing(0,5.86,width-3.76,.56,139.65,.68,trim)
}
// The original knob, reveal and closed-door collision volume stay in place.
for(const h of [14,68,120]){
 const pin=(y,k,r,c)=>rod([435.63,U+h+y,179.22],[435.63,U+h+y+k,179.22],r,c)
 pin(-.22,6.04,.43,brass)
 for(const y of [-.17,1.82,3.72,5.53])pin(y,.23,.52,gilt)
}
rod([402.65,U+62,178.47],[402.65,U+62,178.77],3.32,gilt)
for(const s of [-1,1]){
 const y=U+62+s*2.26
 rod([402.65,y,179.2],[402.65,y,179.36],.34,gilt)
 B(402.65,179.36,.51,.085,y-.06,.12,0x6e5038).rotation.z=.42*s
}

// Closed linen closet. A narrow round-over follows the stamped fields.
;(()=>{
 category='R36 fixed landing'
 const w=(37.2-1.1-2*3.65+4.6)/2
 for(const s of [-1,1])for(const [a,b] of [[11,54],[65,106],[115,131]]){
  const x=417+s*w/2,r=(w-4.6)/2+.11
  const points=[[-r,a],[-r,b],[r,b],[r,a]].map(([dx,y])=>new T.Vector3(x+dx,U+y,178.48))
  for(let i=0;i<4;i++)rod(points[i].toArray(),points[(i+1)%4].toArray(),.165,0xf7f5ee)
 }
 // Turned outer rim and inner collar of the knob rose.
 for(const [z,r,t] of [[178.76,3.23,.18],[179.06,2.77,.11],[179.39,1.29,.24]]){
  const g=new T.TorusGeometry(r,t,8,36)
  g.scale(660/588,1,1.25)
  custom(g,402.65,z,U+62,0xb98c48)
 }
})()

category='June25 everyday'
const stain=0x875334,edge=0x633d29,light=0xb47c4b
// A recessed foot brings the existing plinth down onto the carpet.
B(431.5,306,22.5,77,U,1.28,edge)
for(const [h,x,w,t] of [[5.55,418.21,78.8,.41],[109.12,418,80.65,.52],[111.55,418,80.9,.47]]){
 rod([x,U+h,306-w/2],[x,U+h,306+w/2],t,stain)
}
for(const s of [-1,1]){
 const front=306+38*s
 B(417.91,front,.58,2.66,U+8,99,stain)
 for(const dz of [-.82,.82])rod([417.65,U+8,front+dz],[417.65,U+107,front+dz],.21,edge)
 for(const h of [9.4,32,57,82,105.5])
  rod([417.7,U+h,front],[417.41,U+h,front],.42,brass)
}
// Half-round lips on the fixed shelves only. Each lift door remains seven parts.
for(const h of [7,32,57,82,107]){
 rod([418,U+h,269.5],[418,U+h,342.5],.55,edge)
 rod([417.61,U+h+.25,269.5],[417.61,U+h+.25,342.5],.23,light)
}

// Match the front rank's pose and gaps in living/hall.js. These little
// stitches and folded ribbons follow the plush, even when lying sideways.
const stitch=new T.SphereGeometry(1,8,5)
for(let row=0;row<4;row++)for(let tier=0;tier<2;tier++)for(let col=0;col<12-tier;col++){
 if(tier&&(col+row*3)%5===1)continue
 const seed=row*71+tier*37+col,i=(seed*7+row)%24
 const sideways=tier&&(seed%5===0||seed%7===2),scale=.49+.025*Math.sin(19*seed)
 const tilt=sideways?1.22*Math.sign(Math.cos(seed)):.24*Math.sin(2*seed)
 const turn=new T.Quaternion().setFromEuler(new T.Euler(tilt,.24*Math.cos(seed*3),.06*Math.sin(seed)))
 const center=new T.Vector3(424.6+.27*Math.cos(seed),
  U+8+25*row+(tier?8.6+.55*Math.cos(seed):0)+(sideways?3.3:9*scale),
  306+(col-5.5+tier*.5)*5.78+.23*Math.sin(seed*7))
 const dot=(dx,dz,h,w,d,t,c,lean=0)=>{
  const m=custom(stitch,0,0,0,c)
  m.position.set(dx,h*.91-9,dz).multiplyScalar(scale).applyQuaternion(turn).add(center)
  m.scale.set(w*.5,t*.455,d*.5).multiplyScalar(scale)
  m.rotation.x=lean
  m.quaternion.premultiply(turn)
 }
 const frog=[3,12,22].includes(i),face=[2,11,18].includes(i)?11.6:13+(i%4)*.65
 for(const s of [-1,1])dot(frog?-5.58:-6.13,s*(frog?2.6:1.8)-.16,face+(frog?3.26:.96),.3,.31,.35,ivory)
 if(frog){
  for(let k=-2;k<=2;k++){
   // Sink the ends into the coarser 8 × 5 web head as the smile turns.
   const z=k*.88,h=-1.26+.15*z*z,inset=Math.abs(k)===2?.31:0
   dot(-1+inset-5*Math.sqrt(1-(z/4.5)**2-(h/4.2)**2),z,face+h,.32+2*inset,1.12,.31,0x233c37,-.25*z)
  }
 }
 if(![0,9,14,23,6,15].includes(i))continue
 const color=i===9?0x335887:i===23?0x668cb4:0xa5253d
 for(const s of [-1,1]){
  dot(-4.73,s*1.49,9.28,1.05,2.78,1.93,color,-.29*s)
  dot(-5.21,s*1.72,9.4,.3,1.57,.5,0x522139,-.29*s)
  dot(-5.21,s*.98,7.97,.55,1.25,2.95,color,-.53*s)
 }
 dot(-5.04,0,9.1,1.58,1.48,1.65,color)
}

}
{
// Study 26. Study 27 calls the same fittings with side=-1 after setting its own category.
// Keep the function in scope across the two blocks inserted by living/campaign.py.
var upstairsBathFittings = side => {
 const X=n=>292+side*n
 // Twin raised doors and the scalloped ends of the white cupboard in #48.
 B(X(14.5),38,22.5,51,U+134.96,1.36,trim)
 for(const z of [35.6,40.4]){
  rod([X(24.8),U+109,z],[X(26.5),U+109,z],.78,ivory)
  bead(X(27),z,U+109,2.6,trim)
 }
 for(const z of [14,62]){
  const end=new T.Shape()
  end.moveTo(X(4.5),80.3);end.lineTo(X(23.5),80.3);end.lineTo(X(23.5),78.8)
  end.bezierCurveTo(X(23.5),76,X(19),77.2,X(17),72.3)
  end.lineTo(X(4.5),72.3);end.closePath()
  const g=new T.ExtrudeGeometry(end,{depth:2,bevelEnabled:false,curveSegments:9})
  g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
  custom(g,0,z-1,U,trim)
 }
 rod([X(14),U+76,14],[X(14),U+76,62],1,ivory)
 // Raised oval lip, drain and indexed taps over the existing open sink.
 disc(X(24),146.5,U+50.44,1.55,.25,steel)
 disc(X(24),146.5,U+50.67,1.21,.47,nickel)
 disc(X(19),146.5,U+66.15,1.68,1.32,nickel)
 for(const z of [138,155]){
  disc(X(9),z,U+65.61,2.77,1.58,0xd1dada)
  disc(X(9),z,U+67.17,2.2,.5,chrome)
  disc(X(9),z,U+67.64,.76,.19,(z===155)===(side>0)?0x973f35:0x375e91)
 }
 for(const z of [77,168])for(const h of [69,127])B(X(5.75),z,1.5,2,U+h-1,2,chrome)
 for(let z=82.5;z<163;z+=16)rod([X(8.43),U+135,z],[X(12.45),U+135,z],3.1,chrome)
 // South-end tub controls, diverter, wall plates and perforated spray face.
 for(const n of [114,132]){
  rod([X(n),U+49,100],[X(n),U+49,98.69],5.3,nickel)
  rod([X(n),U+49,92.1],[X(n),U+49,91.35],1.6,chrome)
  rod([X(n),U+49,91.4],[X(n),U+49,91.15],.86,(n===114)===(side>0)?0x375e91:0x973f35)
 }
 disc(X(123),88,U+43.95,.6,1.76,nickel);disc(X(123),88,U+45.7,1.25,.79,chrome)
 disc(X(123),88,U+39.26,1.91,.88,nickel)
 rod([X(123),U+134,100],[X(123),U+134,98.75],3.35,nickel)
 rod([X(123),U+127.61,81.61],[X(123),U+126.78,80.78],4.85,chrome)
 rod([X(123),U+126.9,80.9],[X(123),U+126.51,80.51],4.08,steel)
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5,x=X(123+3.06*Math.cos(a)),k=2.16*Math.sin(a)
  rod([x,U+126.58+k,80.58-k],[x,U+126.36+k,80.36-k],.35,jet)
 }
 // Retain the high opening and angled blind. The register sits on the hex tiles.
 rod([X(32),U+137.46,11.68],[X(32.8),U+107.33,12.8],.45,ivory)
 rod([X(32.8),U+107.41,12.8],[X(32.9),U+103.14,12.97],.77,trim)
 B(X(62),19,20,8,U+.67,.47,0x8d795f)
 for(let i=-6;i<=6;i++)B(X(62+1.37*i),19,.93,5.75,U+1.12,.14,0x483f37)
}
category='June26 fixed'
upstairsBathFittings(1)
rod([313,U+47,27.55],[315.88,U+47,27.55],2.07,nickel)
rod([315.7,U+47,27.55],[315.7,U+46.2,21.88],.85,chrome)
rod([313,U+93.65,12.97],[377,U+93.65,12.97],.54,ivory)
B(345,6.66,56,2.76,U+140.54,1.49,trim)

category='June26 everyday'
// Counter and shelf silhouettes from #48. Labels and contents are estimates.
for(const [z,h,c,lid] of [[99,17,0xc9d58a,0x274331],[110,12,ivory,trim]]){
 turnedLeg(303,z,U+61,[[0,0],[2.71,0],[2.91,.8],[2.91,h-2.12],[2.5,h-1],[1.34,h],[0,h]],c)
 disc(303,z,U+61+h,1.31,1.61,lid)
 B(305.88,z,.26,2.25,U+65,5,z===99?0x758740:0x6575a3)
}
rod([303,U+74.74,110],[306.4,U+74.74,110],.56,trim)
for(const [x,c] of [[312,0x80b7be],[320,0xd99b8d]])
 turnedLeg(x,78,U+61,[[0,0],[2.74,0],[3.17,7.15],[2.86,7.15],[2.42,.59],[0,.59]],c)
soft(307,87,U+64.2,13,9,6.4,0x493932,.41)
soft(307,87,U+64,13.15,9.15,.49,brass,.32)
wire([[303,U+67,87],[305,U+69.8,87],[310,U+69.8,87],[311,U+67,87]],.74,0x493932)
disc(310,40,U+82,3.8,6.55,ivory);disc(310,40,U+88.55,3.85,1.8,0xc78076)
disc(310,56,U+81.99,2.68,1.55,jet)

}
{
// Study 27. The primary bath lies west of the shared plumbing wall.
category='June27 fixed'
upstairsBathFittings(-1) // Shared with the hall bath in Study 26.
const west=n=>292-n,bronze=0x896036,shell=0xe4c88e
const bar=(a,b,r,c)=>rod([west(a[0]),U+a[1],a[2]],[west(b[0]),U+b[1],b[2]],r,c)

// Carry the fiberglass lip around the two returns. The molded soap dish and
// its short rail fit between the bottle ledges on the west wall.
bar([146,141.3,7],[146,141.3,101],1.08,shell)
for(const z of [8,100]){
 bar([96,141.3,z],[146,141.3,z],1.08,shell)
 bar([146,35,z],[146,141.4,z],1.12,shell)
}
for(const h of [3,29.6])bar([96.2,h,9],[96.2,h,99],.69,shell)
soft(west(145.85),59,U+77,3.5,25,23,shell,.26)
soft(west(141),59,U+67,11.7,24,3.14,shell,.28)
for(let z=51;z<=67;z+=2)bar([136.6,68.53,z],[144.7,68.53,z],.31,0xefdaa8)
for(const z of [49.7,68.3]){
 bar([145,84,z],[141.9,84,z],2.17,shell)
 bar([142,84,z],[139.4,84,z],1.49,chrome)
}
bar([139.5,84,48.8],[139.5,84,69.2],1.08,nickel)

// Two raised pine fields under the bowl. The pulls keep their June positions.
for(const s of [-1,1]){
 const z=138.5+s*16
 for(const t of [-1,1]){
  B(west(41.92),z+t*11.84,.6,1.6,U+12.64,28.72,pine)
  B(west(41.93),z,.61,25.17,U+26.2+t*14.35,1.6,pine)
 }
 for(const h of [16,38])bar([41.88,h,z+15*s],[41.88,h+4,z+15*s],.52,bronze)
 bar([41.6,39,z-s*11.5],[42.8,39,z-s*11.5],1.39,bronze)
}
for(const h of [16.5,32.5,48.5])bar([41.6,h,90.5],[42.8,h,90.5],1.39,bronze)
bar([43.98,60.57,73.4],[43.98,60.57,171.5],.44,0xe9d3a3)
bar([20.4,47,25.6],[22.5,47,25.6],2.07,nickel)
bar([22.4,47,25.6],[22.4,46.3,20.6],.83,chrome)
for(const z of [32,44])B(west(20.5),z,4.1,3.68,U+28.32,3.5,ivory)
// Recessed side stops and rounded sill nose. Preserve the 54-inch sightline.
for(const s of [-1,1]){
 B(west(53+27.3*s),6,1.6,1.42,U+bathSill,46.5,ivory)
 B(west(53+18.36*s),11.54,2.67,1.11,U+136.86,3.31,ivory)
}
bar([19.52,bathSill-.85,12.97],[86.48,bathSill-.85,12.97],.54,ivory)
B(west(53),6.66,57.7,2.76,U+140.54,1.49,trim)

category='June27 everyday'
soft(west(140.1),58.6,U+69.95,6.35,10.26,2.27,0xffefd8,.63)
// A pump bottle and a pair of brushes stand on the flat run north of the sink.
soft(west(13),117,U+67,7.64,8.25,12,0x82a598,.48)
disc(west(13),117,U+72.61,2.12,2.1,ivory)
bar([13,74.6,117],[13,76.53,117],.78,nickel)
bar([11.9,76.48,117],[17.1,76.48,117],.76,ivory)
disc(west(15),103,U+61,4.58,9.4,china,5.13)
disc(west(15),103,U+70.38,3.86,.08,0x726861,4.35)
for(const s of [-1,1]){
 const c=s<0?0x296d76:0xb67a7a
 bar([15,69.8,103+s],[15+s,80,103+3*s],.62,c)
 bar([15+s,79.9,103+3*s],[15+s,83.6,103+3*s],.87,c)
 B(west(16+s),103+3*s,1.42,1.41,U+80.29,3.01,ivory)
}



}
{
// Study 28 · elevations from the bedroom carpet. All four rails keep the
// original shelf footprints, collision boxes and door clearances.
bedroomLevel(()=>{
 const {sin,cos,PI,tanh}=Math, sage=0x75856d, blush=0xe4bdba, wine=0x973e57
 const rows=[[68,30,16,0,128],[330,438,8,0,65],[116,108,14,PI/2,119],[22,108,15,-PI/2,119]]
 category='June28 fixed'
 for(const [x,z,n,a,w] of rows)orient(x,z,a,()=>{
  const front=a?-16.6:17.6
  B(a?.5*Math.sign(a):x===68?1:0,front,w-.6,1.3,117.75,3.2,ivory)
  for(const s of [-1,1]){
   const p=s*(w/2-4)
   B(p,0,1.25,5,108,11,trim)
   rod([p-1.5,110,0],[p+1.5,110,0],1.86,nickel)
   rod([p,110,0],[p,119,front*.86],.69,trim)
  }
 })
 // White stops, sill and sash catch on the little south-facing closet window.
 B(330,554,68,4,43,4,ivory)
 rod([295.5,49.1,550.9],[364.5,49.1,550.9],.58,trim)
 for(const s of [-1,1])B(330+s*27.3,554,1.8,1.58,51,89,ivory)
 B(330,552.5,6,2,97,1.4,brass)
 rod([330,98,552],[333,98.9,551.6],.61,gilt)

 // Match the 130 columns on each original valance so the lining follows
 // the gathered lower edge around both returns.
 for(const [x,z,a] of [[146,560,0],[0,236,-PI/2]])orient(x,z,a,()=>{
  const lip=[]
  bedFabric(0,-14,0,130,3,(u,t)=>{
   const wave=sin(40*PI*u),side=Math.max(0,(Math.abs(2*u-1)-.44)/.56)
   const h=121-39*side**1.1+wave*.7
   if(!t)lip.push([(u-.5)*88,h,-14+wave*2.2])
   return [(u-.5)*88,h-t*(.48+2.5*side),wave*2.2+t*.92]
  },0xe9c9bb)
  wire(lip,.32,wine)
  for(const h of [140.6,145.2])rod([-43.55,h,-17],[43.55,h,-17],.52,wine)
  for(const s of [-1,1]){
   const p=s*30
   rod([p,86,-13],[p,134,-13],.16,ivory)
   turnedLeg(p,-13,83.5,[[0,0],[.65,0],[.62,1],[.32,2.9],[0,3]],ivory)
  }
 })

 // Closed fabric sections along the rail. Each row is height, half-width,
 // half-depth, then optional shifts in depth and width.
 category='June28 everyday'
 function cloth(x,profile,color,seed=0){
  const v=[],idx=[],N=14,pow=t=>Math.sign(t)*Math.abs(t)**.68
  for(const [i,[h,w,d,z=0,dx=0]] of profile.entries()){
   for(let j=0;j<N;j++){
    const a=2*PI*j/N,k=i*N+j,l=i*N+(j+1)%N
    const fold=seed?sin(5*a+seed+h*.045)*.19:0
    v.push(dx+pow(cos(a))*(w+fold),h+fold*1.3,z+pow(sin(a))*d)
    if(i)idx.push(k-N,k,l,l,l-N,k-N)
   }
  }
  const top=v.length/3-N
  for(let j=1;j<N-1;j++)idx.push(0,j,j+1,top,top+j+1,top+j)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  g.setIndex(idx);g.computeVertexNormals()
  return custom(g,x,0,0,color)
 }
 const cotton=[0xf7eee2,0x9b6875,0x26354d,0xc8b99a,0x768786,0xb6c5d6,0x636474]
 for(const [x,z,n,a] of rows)orient(x,z,a,()=>{
  for(let i=0;i<n;i++){
   const p=(i-(n-1)/2)*6.6,k=i+1+(a<0?3:0),c=cotton[(k-1)%7]
   const hem=46+12*sin(i*3.8+a),swing=.44*cos(i*2.7),end=hem+5+(k%4)*4
   wire([[p,101,0],[p,106,0],[p,108,1.82],[p,111,1.64],[p,111.8,0],[p,111,-1.65],[p,109,-1.79]],.32,nickel)
   for(const s of [-1,1])rod([p,102.7,0],[p,94,12*s],.64,oak)
   cloth(p,[[hem,2.2,11.3,0,swing],[hem+1,2.64,12,0,swing],[hem+6,2.5,11.6],
    [68,2,10.2],[84,2.65,11.7],[93,2.74,12.3],[96,2.56,10.7],
    [99.5,2.18,5.4],[101,1.79,3.37]],c,k)
   cloth(p,[[98,2.27,5.73],[99.2,2.65,5.85],[102.2,2.08,3.96],[102.8,1.92,3.5]],c)
   for(const s of [-1,1]){
    const d=s*(12.85+.78*sin(k*5+s)),h=end+.8*s
    cloth(p,[[h,1.63,2.45,d,swing],[h+2.7,1.88,2.69,d,swing],
     [h+5.4,2.1,2.47,d],[84,2.54,3.25,s*12.97],
     [92,2.48,3.21,s*11.93],[96,2.18,2.72,s*10.77],[98,1.7,2,s*8]],c,k+s)
    if(k%3!==2)cloth(p,[[h-.5,1.91,2.65,d,swing],[h+2.6,2.09,2.85,d,swing]],
      k%4===0?0xf7eee2:c)
   }
  }
  // Soft folded layers on the shelves. Keep the aisle below clear.
  for(const p of [-16,15])for(let i=0;i<3;i++){
   const h=121+4.65*i,w=12+.74*sin(p+i)
   cloth(p+.5*i,[[h,w-1,9.8],[h+.9,w,10.55],[h+3.7,w,10.92],[h+4.8,w-1,9.4]],
     cotton[(3+i+(p<0?1:0))%7]).rotation.y=.05*sin(i+p)
  }
 })

 for(const s of [-1,1]){
  const z=393+s*65
  B(48.72,z,1.1,8,34,4.6,brass)
  wire([[49.7,36,z-3.4],[50.4,34,z-3.15],[50.6,33.6,z+3.15],[49.7,36,z+3.4]],.39,gilt)
 }

 orient(41,318,.26,()=>{
  soft(0,0,45.39,12,4.3,1.92,0x393533,.42)
  for(let j=-2;j<=2;j++)for(let s=-1;s<=1;s++)B(j*1.66,s,1.1,.7,46.19,.42,j===-2&&!s?wine:steel)
 })
 // A book beside the south lamp. Leave the radio's north-facing dial clear.
 orient(37,470,-.12,()=>{
  for(const h of [44.51,47.84])B(0,0,16,8.6,h,.39,walnut)
  B(0,0,15.5,8,44.89,2.98,linen)
  B(0,3.98,16,.75,44.83,3.23,walnut)
  for(const x of [-6,6])B(x,4.29,.5,.24,44.9,3,gilt)
 })

 // Rounded cane stretchers, rose-edged cushion and oak lip around the
 // writing surface. No objects on the desktop in photo 46.
 for(const x of [108,184])rod([x,52.9,521.6],[x,52.9,550.4],.93,oak)
 for(const z of [521.5,550.6])rod([107,52.93,z],[185,52.93,z],.91,oak)
 orient(146,506,-.19,()=>{
  for(const s of [-1,1]){
   rod([14*s,15,-10],[14*s,15,10],1.1,oak)
   wire([[14*s,31,-9],[16*s,31,0],[14*s,31,10],[0,31,12]],1.04,oak)
  }
  rod([-14,14,10],[14,14,10],1.1,oak)
  soft(0,1,49,40,8,29,0xf7eee2,.57).rotation.x=-.18
  for(const s of [-1,1]){
   wire([[17*s,36,-.1],[20*s,44,-.2],[19.4*s,53,-1.3],[17*s,61,-3]],.48,blush)
   for(const y of [44,50,56])bead(17*s,-2.1-(y-49)*.18,y,1.6,0xbd7f7a)
  }
 })
 // Rolled seams on the orange rocker, below the clothes on the right arm.
 orient(56,272,.89,()=>{
  for(const s of [-1,1]){
   wire([[-7,48.3,0],[-6,48.3,17],[0,48.3,23],[6,48.3,17],[7,48.3,0],[6,48.3,-16],[0,48.3,-21]]
    .map(([x,y,z])=>[23*s+x,y,z]),.49,0x8a391b)
  }
  wire([[-20,33,6],[-18,33,20],[0,33,23.2],[18,33,20],[20,33,6]],.56,0x8a391b)
 })
})

}
{
// Nate's room. Plan x east, z south, local heights above the carpet.
bedroomLevel(()=>{
 category='June29 fixed'
 const enamel=0xe7e5da,blue=0x335887,loop=Math.PI*2
 // The four leaves stay shut. The exposed knuckles belong to the two folds.
 for(const s of [-1,1]){
  const jamb=563+s*74,fold=563+s*34.55
  B(jamb,274.35,4.84,.46,0,143.5,ivory)
  B(jamb+s*1.35,274,1.37,.82,0,143.5,trim)
  B(jamb-s*1.68,274.09,.64,.54,0,140,trim)
  for(const h of [13,63,119]){
   rod([fold,h,277.64],[fold,h+5.5,277.64],.38,gilt)
   for(const k of [0,2.53,5.15])rod([fold,h+k,277.64],[fold,h+k+.4,277.64],.46,brass)
  }
  const knob=563+s*(34.55-6.34)
  rod([knob,62,277.53],[knob,62,277.08],2.4,gilt)
  rod([knob,62,277.16],[knob,62,276.41],1.57,brass)
 }
 B(563,274.59,153,.98,139.9,3.85,ivory)
 B(563,274,153,.84,142.58,1.37,trim)
 B(563,274.1,143,.55,139.72,.68,trim)
 B(563,276.68,138.25,.73,138.12,1.03,enamel)
 // Round the shelf noses. Bracket fasteners sit below the diagonal braces.
 for(const h of [42,71,100,129]){
  rod([544.5,h+1,29.23],[647.5,h+1,29.23],.99,ivory)
  for(const x of [553,638]){
   if(h===71&&x===553)continue // The boxed set is tight to this bracket.
   B(x,6,2.1,2.05,h-18,2.15,ivory)
   rod([x,h-17,6.97],[x,h-17,7.28],.54,nickel)
  }
 }
 // White enamel motor, vent slots and blade irons follow the original fan.
 for(const [h,r,k,c] of [[159.7,3.6,1.4,enamel],[149.8,5.7,1.3,ivory],
  [148,13.18,.55,enamel],[137.42,11.4,.76,enamel],[132.55,6.72,.55,gilt]])
  disc(553,143,h,r,k,c)
 for(let i=0;i<30;i++)orient(553,143,loop*i/30,()=>B(12.98,0,.18,.7,144,2.8,0x807e73))
 for(let i=0;i<5;i++)orient(553,143,loop*i/5+.08,()=>{
  for(const s of [-1,1]){
   rod([17,140,0],[23,140,s*3],.76,enamel)
   rod([23,139.74,s*3],[23,140.57,s*3],.94,ivory)
   rod([23,139.46,s*3],[23,139.8,s*3],.48,nickel)
  }
 })
 for(let i=0;i<21;i++)rod([553,109+i*1.1,143],[553,109.51+i*1.1,143],.36,brass)

 category='June29 everyday'
 // Pine end caps and dowelled corners. Leave the solid grooved fields visible.
 for(const z of [19,190]){
  B(493,z,81.32,6.46,83.94,1.42,natePine)
  for(const s of [-1,1]){
   rod([452.34,84.52,z+s*3.14],[533.66,84.52,z+s*3.14],.76,slats[1])
   for(const h of [7,77])rod([458.4,h,z+s*1.95],[527.6,h,z+s*1.95],.68,natePine)
  }
  for(const h of [24,31])rod([533.42,h,z],[533.76,h,z],1.03,boardEdge)
 }
 rod([532.25,33.62,21.85],[532.25,33.62,187.15],.68,slats[1])
 for(const z of [198,229]){
  for(const h of [30,47,69])rod([594.08,h,z],[593.66,h,z],.85,boardEdge)
 }
 // The seat uses the south scale across its full depth, crossing z = 210.
 for(const z of [191.38,229.42])rod([598.46,34.14,z],[627.54,34.14,z],.46,blue)
 B(626.7,213.5,2.61,30.6,11,2.79,natePine)
 // Hutch light and switch. Keep the corkboard and large blotter uncovered.
 B(638.38,213.5,.64,78.8,109.08,1.25,enamel)
 B(638.36,246,.56,4.82,110.71,2.31,steel)
 B(637.96,246,.54,3.5,111.03,1.65,jet).rotation.y=.09
 for(const z of [168,259]){
  rod([637.72,56.6,z],[637.72,113.9,z],.88,slats[1])
  for(const h of [60,110])rod([637.2,h,z],[636.64,h,z],.77,boardEdge)
 }
 for(let i=0;i<16;i++){
  const z=170+3.55*i,h=15+i*7%10
  for(let j=0;j<3;j++)B(638.95,z,.27,1.7+.52*Math.cos(i+j),111.6+h+j*.79,.34,0xe7d5ac)
 }
 // Raised blister rim on the photographed pen set. Match the case tilt.
 const rim=(h,z)=>[646.96+h*Math.sin(.255),56.65+h*Math.cos(.255),216+z]
 for(const s of [-1,1])rod(rim(.36,s*6.23),rim(11.33,s*6.23),.119,0xcbd4cd)
 for(const h of [.36,11.33])rod(rim(h,-6.23),rim(h,6.23),.119,0xe4e8df)
 // Dresser pulls and tactile buttons along the top of the alarm clock.
 for(const z of [88,133])for(let j=0;j<4;j++){
  const h=13+j*13.5
  rod([617.18,h,z],[616.53,h,z],2.64,natePine)
 }
 B(625.5,106,2.57,11.85,77.79,.99,0x534f4b)
 for(const z of [96,116,119])B(625.5,z,2.44,2.1,77.79,.68,0x77726c)

 // Gilt spine ornaments on the classics and page blocks in the stack above.
 for(let i=0;i<19;i++){
  const x=552+3.1*i
  B(x,23.37,1.19,.32,56.5,1.19,brass).rotation.z=Math.PI/4
  for(const h of [51,52.4])B(x,23.38,1.85,.34,h,.38,0xceb27a)
 }
 for(let i=0;i<5;i++)B(623,24,21.4,.45,102.44+i*2.8,1.72,0xe7d5ac)
 // Split windshield, sill, headlamps and the handheld controller.
 for(const s of [-1,1]){
  B(611,17+s*4.89,1.16,.54,81.35,3.83,0xbc3026)
  B(610,17+s*5.41,10.5,.54,78.13,.9,0xffcf66)
  B(597.15,17+s*3,1.06,2.68,78.92,1.58,ivory)
 }
 for(const x of [601,619])rod([x,77,25.11],[x,77,25.58],.91,jet)
 B(632,19.48,6.43,.41,74.72,1.6,0x9c2d26)
 for(const x of [629,635])rod([x,80,21],[x,80,22.18],.69,jet)
 // Sewn paw pads and ribbon loops on the three existing shelf bears.
 const oval=new T.SphereGeometry(1,10,7)
 for(const [x,h,c] of [[562,73,blue],[582,73,0x8b3641],[609,131,0x395e54]]){
  for(const s of [-1,1]){
   const paw=custom(oval,x+3.6*s,23.16,h+2.9,0xe8bea3)
   paw.scale.set(1.82,1.74,.59)
   const bow=custom(oval,x+1.26*s,20.42,h+10.26,c)
   bow.scale.set(1.84,1.04,.8)
   bow.rotation.z=.26*s
  }
  custom(oval,x,21,h+10.32,c).scale.set(1.05,1.02,.86)
 }
})

}
{
// Kristen's room. Keep the existing aisle, daybed, playset and dollhouse footprints.
bedroomLevel(()=>{
 const tau=2*Math.PI,blush=0xe887a5,berry=0xc95079,cream=0xfff2d3
 const sphere=new T.SphereGeometry(1,10,7)
 const oval=(x,y,z,w,h,d,c)=>custom(sphere,x,z,y,c).scale.set(w,h,d)
 category='June30 fixed'
 // Mirror the stepped casing and fold hardware across the shared closet.
 for(const s of [-1,1]){
  const jamb=563+s*74,fold=563+s*34.55,pull=563+s*28.21
  B(jamb,360.65,4.84,.46,0,143.5,ivory)
  B(jamb+s*1.35,361,1.37,.82,0,143.5,trim)
  B(jamb-s*1.68,360.91,.64,.54,0,140,trim)
  for(const y of [13,63,119]){
   rod([fold,y,357.36],[fold,y+5.5,357.36],.38,gilt)
   for(const k of [0,2.53,5.15])rod([fold,y+k,357.36],[fold,y+k+.4,357.36],.46,brass)
  }
  rod([pull,62,357.47],[pull,62,357.92],2.4,gilt)
  rod([pull,62,357.84],[pull,62,358.59],1.57,brass)
 }
 B(563,360.41,153,.98,139.9,3.85,ivory)
 B(563,361,153,.84,142.58,1.37,trim)
 B(563,360.9,143,.55,139.72,.68,trim)
 B(563,358.32,138.25,.73,138.12,1.03,0xe7e5da)
 // The turned hem follows the original 17 pleats and two scallops.
 const hem=[]
 for(let i=0;i<=112;i++){
  const u=i/112,r=Math.sin(17*tau*u)
  hem.push([514+83*(.5-u),124-21*(2*u-1)**4-4*Math.cos(2*tau*u)+.6*r,544-2.5*r])
 }
 wire(hem,.48,blush)
 for(let i=0;i<30;i++)orient(514,457,tau*i/30,()=>B(12.98,0,.18,.7,144,2.8,0x837d75))
 for(let i=0;i<5;i++)orient(514,457,tau*i/5+.08,()=>{
  for(const s of [-1,1]){
   rod([17,140,0],[23,140,s*3],.76,ivory)
   rod([23,139.65,s*3],[23,140.57,s*3],.94,ivory)
  }
 })

 category='June30 everyday'
 for(const z of [401,514])for(const x of [575,651]){
  const h=x===575?60:79
  for(const y of [2,27,h])rod([x,y,z],[x,y+1.2,z],2.03,y===h?brass:ivory)
 }
 for(const z of [411,504])rod([579,3,z],[577.78,3,z],1.35,brass)
 for(const z of [417,427,487,497])rod([576,21,z],[574.94,21,z],1.27,brass)

 // Corner net. Tie the sagging edge into two wall eyes and the back corner.
 for(const [x,y,z,dx,dz] of [[374,117,478,-2.55,0],[471,117,554,0,2.55],[374,139,554,-2.55,0]]){
  rod([x+dx,y,z+dz],[x+dx*.58,y,z+dz*.58],2.22,ivory)
  rod([x+dx*.6,y,z+dz*.6],[x,y,z],1.08,brass)
  oval(x,y,z,1.6,1.67,1.6,cream)
 }
 for(let i=1;i<24;i++){
  const t=i/24
  oval(374+97*t,117-32*Math.sin(Math.PI*t),478+76*t,1.21,1.33,1.21,i%3?cream:blush)
 }
 // Sewn pads on the front row of toys and the four seated on the bed.
 function paws(x,z,y,angle,size){
  orient(x,z,angle,()=>{
   for(const s of [-1,1])oval(s*5*size,y+3*size,8.17*size,1.66*size,1.52*size,.54*size,0xf0b6a7)
   oval(0,y+12*size,6.64*size,size,1.03*size,.7*size,cream)
  })
 }
 for(let j=0;j<8;j++){
  const t=(j+.5)/8
  paws(374+97*t*.94,554-76*(1-t)*.94,136-.94*(22+32*Math.sin(Math.PI*t)),2.12+.25*Math.sin(j),.76+.13*Math.sin(j*3))
 }
 for(const z of [416,437,458,480])paws(625,z,50,-1.7,.91)

 // Play kitchen. Keep the four burners, dial phone and two armless chairs.
 orient(405,535,Math.PI,()=>{
  for(const x of [-16,-10,-4,2]){
   rod([x,36,17.17],[x,36,17.75],1.72,ivory)
   rod([x,36,17.64],[x,36,18.38],1.4,0xd84829)
   B(x,18.46,.44,.24,36,1.06,trim)
  }
  for(const y of [11,14,17,20])B(0,18.53,26,.18,y,.33,0x684c40)
  for(const y of [48.4,56.7])oval(13.75,y,10.63,1.99,2.07,1.66,0xf9bd36)
  rod([19,54,9.25],[19,54,9.94],1.51,0xde6c3e)
  B(-17,-6,11.62,8.71,38.94,.64,0xd84829)
  for(const x of [-21,-19,-17])rod([x-.32,43.34,-6],[x+.32,43.34,-6],3.85,ivory)
  disc(-12,2,39.58,3.76,3.73,0xd84829)
  disc(-12,2,43.29,4,.48,ivory)
  rod([-12,43.7,2],[-12,44.9,2],1.23,0x86b442)
  rod([-15.2,42,2],[-21,42,2],.81,0xd84829)
 })
 // Small turned edges, curtains, knobs and fittings in the six toy rooms.
 for(const h of [3,29,55,81])rod([412.94,h,405],[412.94,h,479],.83,blush)
 for(const [z,y] of [[461,66],[425,14]]){
  rod([379.2,y+11.7,z-10],[379.2,y+11.7,z+10],.47,brass)
  for(const s of [-1,1]){
   const a=z+s*8
   wire([[379.5,y+11.6,a-s],[379.5,y+4.4,a+s],[379.5,y,a]],1.42,blush)
   oval(380.7,y+4.4,a+s,.63,.51,1.55,cream)
  }
 }
 for(const z of [432,438])rod([386.42,61,z],[387.21,61,z],.66,brass)
 for(const y of [33,45.9])B(384.76,424,.79,25.66,y,.84,oakBrown)
 for(const z of [416,432])rod([388.1,30,z],[388.1,38,z],.83,walnut)
 for(const z of [423,425])B(386,z,3.4,.78,30.55,.53,brass)
 rod([384,17.53,460],[384,18.5,460],.94,peony)
 rod([400,35.97,461],[400,39.14,461],1.45,0x55b4b0)
 for(const s of [-1,1])oval(400,39.7,461+s,.95,1.16,1.26,s>0?berry:blush)
})

}
{
// Study 32. Same plan, floor F and apertures as living/frog.js and wing.js.
category='June32 fixed'
const bronze=0x80603b,ash=0xded9ce,putty=0xd2c7ae,ink=0x46443e
// Cap the short wall. Return the separate rail into the wall at both ends.
B(740,337,8.8,109,191,1.6,ivory)
B(740,337.6,10,110,192.6,2.6,oak)
const rise=z=>68+F*(z-210)/178
rod([730.8,rise(223),223],[730.8,rise(382),382],1.81,oak)
for(const z of [223,382])rod([730.8,rise(z),z],[736.8,rise(z),z],1.8,oak)
for(const z of [236,298,363]){
 const h=rise(z)
 rod([736.8,h-7,z],[735.8,h-7,z],2.55,bronze)
 rod([736,h-7,z],[730.8,h-5,z],.76,brass)
 rod([730.8,h-5,z],[730.8,h,z],.75,bronze)
}
// Leave the laundry leaf clear at the first rise.
for(let j=1;j<10;j++){
 const z=210+17.8*j,h=F*(j+1)/10
 B(701,z-.15,69.94,.69,h-F/10+.86,F/10-.83,carpet)
 rod([666.04,h-.05,z-.24],[735.96,h-.05,z-.24],1.05,carpet)
}
B(669.1,490,1.5,203,F,7,trim)
rod([669.7,F+7,388.5],[669.7,F+7,591.5],.66,ivory)
// Raised closet. Fit a stop behind the doors and trim the existing reveals.
B(801,282,107.6,2.5,275,6.2,ash)
B(801,287.33,121,.94,281,9,ivory)
B(801,287.9,121.5,1.4,289.6,1.48,trim)
rod([741,160.4,286.9],[861,160.4,286.9],1.38,oak)
for(const s of [-1,1]){
 const x=801+26*s
 B(801+57*s,287.26,5.8,.95,163,118.4,ivory)
 B(801+59*s,287.79,1.7,1.12,163,126.7,trim)
 for(const h of [170,222]){
  for(const t of [-1,1]){
   B(x+19.46*t,285.58,1.92,1.09,h+.35,44.31,ash)
   B(x,285.61,37.05,1.08,h+21.5*t+21.59,1.83,ash)
  }
 }
 for(const h of [174,216,258])rod([801+s*51.98,h,285],[801+s*51.98,h+5.1,285],.69,brass)
 rod([801+6*s,210,284.92],[801+6*s,210,286],2.36,bronze)
 rod([801+6*s,210,286],[801+6*s,210,288],1.11,brass)
}
// #7 shows a projecting window unit. Model the side fins and seal the gaps
// beside the case. Keep the view above the lowered sash open.
for(const s of [-1,1]){
 B(933,402+s*35,4,5.45,175,92,ivory)
 B(936,402+s*31,6,2.2,178,34,ash)
 B(952,402+s*30,11,.45,184,24,ink)
 for(let i=0;i<7;i++)B(947.6+i*1.48,402+s*30.27,.58,.55,184,24,putty)
}
B(936,402,8,65,211.8,2.66,ivory)

category='June32 everyday'
// Follow sections of the existing powered spheres. Rotate the back welts
// about the cushion centers just as the backs tilt away from the sitter.
function welt(x,z,y,u,v,n,r,c,back=false){
 const points=[],pow=t=>Math.sign(t)*Math.pow(Math.abs(t)<1e-6?0:Math.abs(t),n)
 for(let j=0;j<48;j++){
  const a=j*Math.PI/24,p=u*pow(Math.cos(a)),q=v*pow(Math.sin(a))
  points.push(back?new T.Vector3(-7.7,p,q):new T.Vector3(p,0,q))
 }
 const g=new T.TubeGeometry(new T.CatmullRomCurve3(points,true),72,r,5,true)
 if(back)g.rotateZ(-.18)
 custom(g,x,z,y,c)
}
for(const z of [366,402,438]){
 const k=Math.pow(1-(5/7)**(2/.39),.39/2),t=18*(1-(7.7/9)**4)**.25
 for(const h of [23,33])welt(890,z,F+h,23.5*k,17.85*k,.39,.35,0xb75021)

}
for(const z of [340,464])welt(893,z,F+43,31,9.5,.58,.44,0xb75021)
// Small apron under the rounded coffee table and a bead on the lower shelf.
welt(819,402,F+30,23.5,35.5,.2,.69,cherry)
for(const x of [803,835])B(x,402,2.6,54,F+22.5,5.35,cherry)
for(const z of [375,429])B(819,z,32,2.6,F+22.5,5.35,cherry)
rod([798.38,F+10,369.5],[798.38,F+10,434.5],.92,oak)
{
category='R36 loose ps1'
for(let j=0;j<3;j++)orient(900+j,490,-.08+j*.064,()=>{
 const h=F+56+j*1.26
 B(0,0,20,18,h,1.27,[putty,0xb69863,0xd6b780][j])
 B(10,5-j*5,2,5,h+.94,.32,ivory)
})
// Model 2011. Work in mm right, up, toward the sitter. The shared transform
// stretches x and z differently in the wing, so precompensate about the desk.
;(()=>{
const layers=new Map(),mm=21/304.8
const ABS=0xd7d3c4,shade=0xbab5a6,rim=0xe5e1d2,ivory=0xe0ddcf,grey=0xbcb8aa,
 black=0x181918,slot=0x3d3b35,edge=0x847f71,blue=0x3784ac,ledger=0x36b102
const {sin,cos,PI,min,max}=Math
const line=n=>Array.from({length:n+1},(_,i)=>i/n)
let tx=(x,y,z)=>[x,y,z]
function mesh(c){
 if(!layers.has(c))layers.set(c,{p:[],uv:[],f:[]})
 return layers.get(c)
}
function vert(m,[x,y,z,u=0,v=0]){
 const i=m.p.length/3,[a,b,d]=tx(x,y,z)
 m.p.push(-d*mm/1.05,b*mm,a*mm/1.2);m.uv.push(u,v)
 return i
}
function grid(c,nu,nv,fn){
 const m=mesh(c)
 for(const v of line(nv))for(const u of line(nu)){
  const i=vert(m,fn(u,v))
  if(u&&v)m.f.push(i-nu-2,i-nu-1,i,i-nu-2,i,i-1)
 }
}
function rect(x,y,z,w,h,r,n=4){
 const pts=[]
 r=max(.015,min(w/2-.01,h/2-.01,r))
 for(let k=0;k<4;k++)for(const t of line(n)){
  const a=PI/2*(k+t)
  pts.push([x+(k===1||k===2?-1:1)*(w/2-r)+r*cos(a),
            y+(k<2?1:-1)*(h/2-r)+r*sin(a),z])
 }
 return pts
}
function loft(c,loops,cap=false){
 const m=mesh(c),n=loops[0].length
 let prev
 for(const loop of loops){
  const ids=loop.map(p=>vert(m,p))
  for(let i=0;prev&&i<n;i++){
   const j=(i+1)%n
   m.f.push(prev[i],prev[j],ids[j],prev[i],ids[j],ids[i])
  }
  prev=ids
 }
 if(cap){
  const loop=loops.at(-1),o=vert(m,[0,1,2].map(k=>loop.reduce((a,p)=>a+p[k],0)/n))
  for(let j=0;j<n;j++)m.f.push(o,prev[j],prev[(j+1)%n])
 }
}
function box(c,x,y,z,w,h,d,r=.7,n=3){
 const b=min(d*.32,r*.64,w*.16,h*.16)
 const ring=(l,e)=>rect(x,y,z+l,w-2*e,h-2*e,r-e,n)
 const back=ring(-d/2,0),front=ring(d/2,b)
 loft(c,[back,ring(d/2-b,0),ring(d/2-b*.29,b*.29),front])
 loft(c,[front],true);loft(c,[back.reverse()],true)
}
function label(x,y,z,w,h,X,Y,W,H){
 grid(ledger,1,1,(u,v)=>[x+w*(u-.5),y+h*(v-.5),z,(X+u*W)/1536,1-(Y+(1-v)*H)/1280])
}
function wire(c,r,pts,n=24){
 const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
 const g=new T.TubeGeometry(path,n,r,7),m=mesh(c),k=m.p.length/3
 const p=g.attributes.position
 for(let i=0;i<p.count;i++)vert(m,[p.getX(i),tx===flat?max(0,p.getY(i)):p.getY(i),p.getZ(i)])
 for(const i of g.index.array)m.f.push(i+k)
}
const flat=tx
// Two-piece CPU casing and cast intake channels. Dark combs are recessed
// behind the five apertures. Their webs are real tapered surfaces.
for(const x of [-134,134])for(const z of [-315,-25])box(slot,x,1.5,z,22,3,25,1)
box(ABS,0,39,-183,322,72,344,4,6)
box(shade,0,74.8,-174,318,3,340,1.3)
box(ABS,0,83,-178,322,14,355,2)
box(ABS,0,51,-5.4,322,48,11.3,2.6)
box(ABS,0,4.8,-5.4,322,3.6,11.3,1.2)
for(const [a,b] of [[-161,-144],[-87,40],[130,161]])box(ABS,(a+b)/2,16.8,-5.4,b-a,21.8,11.3,.7)
for(const [a,b,count] of [[-144,-87,2],[40,130,3]]){
 const pitch=(b-a)/count
 box(black,(a+b)/2,16.8,-10.8,b-a,21,.6)
 for(let i=0;i<count;i++){
  const x=a+pitch*(i+.5)
  for(let k=-4;k<5;k++)box(edge,x+k*3,16.8,-10,1.5,20.8,1.1,.2,1)
  loft(ABS,[rect(x,16.8,.18,pitch-.7,21.1,.5),rect(x,16.8,-10.3,pitch-7,19.6,.55)])
 }
}
box(edge,145,16.5,.53,27,22.2,.8,.5)
label(145,16.5,.97,26.5,21.7,655,1026,230,232)
for(const [x,y] of [[-126,42],[118,42]]){
 box(shade,x,y,1,8.8,4.9,2)
 box(0x343c35,x,y,2.1,7.5,3.4,.65)
}
// Floppy disk reader with a step in the mouth, raised thumb relief and eject.
box(ABS,-87,50,3,115,47,6,1)
box(black,-87,57,6,96,7,1)
box(slot,-87,61,6,36,7,1)
box(ABS,-87,69,8,115,10,5,.6)
for(const s of [-1,1]){
 box(ABS,-87+s*37.5,62.3,8,39,4.3,5,.5)
 box(ABS,-87+s*53,48,8,9,33,5,.5)
}
box(ABS,-87,29,8,115,5,5)
box(ABS,-119.5,42,8,31,23,5)
box(shade,-85,42,6.5,38,20,1)
box(ABS,-52,42,7,29,22,2)
box(slot,-53,44,8.4,17,9,1)
box(0x254662,-53,44,11,14,7,5.4)
label(-53,44,13.76,13.4,6.4,1300,1043,202,76)
box(slot,-125,42,10.6,6,4,1)
box(0x2d322d,-85,53.3,7.6,36,4.1,2.2)
grid(ABS,1,1,(u,v)=>[-104+38*u,31.5+17*v,10.5-4*v])
// Control row protected by three guides and a guard around the power switch.
box(ABS,0,95,-165,315,15,310,1.3)
for(const [x,dx] of [[-100,-5],[-53,9],[-5,4]]){
 box(shade,x,95,3,46,11,18,.8)
 box(slot,x,96,12,37,4.2,1)
 box(ABS,x,91,12,45,5,3,.6)
 box(blue,x+dx,93.2,15,8.5,13.5,7,2.8)
}
box(slot,-141,92,1,5.2,5.2,4,2.58)
box(black,-141,92,3,3.2,3.2,1,1.59)
box(ABS,110,95,10,35,14,25,2)
for(const x of [94,126])box(ABS,x,95,23,4,13,13,1)
box(slot,110,96,23,19,11,2)
box(ivory,110,96,26,16,9,8,1.2)
box(shade,110,96,30,4,4,.5,1.96)
// Tilt the entire face back by six degrees. The tube tapers behind the cowl.
const theta=.105
tx=(x,y,z)=>[x,241+y*cos(theta)+z*sin(theta),29+z*cos(theta)-y*sin(theta)]
loft(ABS,[rect(0,-24,-342,316,158,5,7),rect(0,-21,-215,318,178,5,7),
 rect(0,0,-123,326,257,6,7),rect(0,0,-60,333,266,7,7)])
loft(ABS,[rect(0,-24,-342,316,158,5,7).reverse()],true)
loft(ABS,[rect(0,0,-61,333,266,7,7),rect(0,0,-2,338,266,7,7),
 rect(0,0,-.5,337,265,6.5,7),rect(0,0,0,335,263,6,7)])
loft(ABS,[rect(0,0,0,335,263,6,7),rect(0,0,0,291,219,25,7)])
loft(ABS,[rect(0,0,0,291,219,25,7),rect(0,0,-.6,289,217,24,7),
 rect(0,0,-12,266,200,14,7)])
loft(black,[rect(0,0,-12,266,200,14,7),rect(0,0,-27,263,197,13,7)])
// Spherical phosphor face. Subdivide exactly at the date boundary and
// remap only the date cell. Crop out the emulator frame and PC housing.
const X=[115,216,275,775],Y=[620,205,191,124]
for(let a=0;a<3;a++)for(let b=0;b<3;b++){
 const date=a===1&&b===1
 grid(date?0x36b103:0x36b101,Math.ceil((X[a+1]-X[a])/15),Math.ceil((Y[b]-Y[b+1])/15),(u,v)=>{
  const U=X[a]+u*(X[a+1]-X[a]),V=Y[b]+v*(Y[b+1]-Y[b])
  const x=(U-445)*.407,y=(372-V)*.407
  return [x,y,-6-.00060*(x*x+y*y),date?u:U/890,date?v:1-V/704]
 })
}
box(edge,0,120.5,.01,34,12,.3,5.9,7)
box(0xc9c6ba,0,120.5,.16,33,11.6,.3,5.7,7)
label(0,120.5,.36,22,9,947,1060,281,107)
box(edge,98,-121,.12,7,3.2,.6,.4)
box(0x96f22e,98,-121,.5,6,2.5,.5,.4)
function arc(x,y,r,t=-PI,q=PI){
 wire(rim,.36,line(24).map(u=>[x+r*cos(t+u*(q-t)),y+r*sin(t+u*(q-t)),.18]))
}
for(const x of [-58,-4,112])arc(x,-121,x===-58?3.1:3.6)
for(const x of [-4,112])box(rim,x,-121,.17,.62,5.6,.6,.23)
for(const u of line(8).slice(1))wire(rim,.33,[4.4,5.6].map(r=>[-58+r*cos(u*2*PI),-121+r*sin(u*2*PI),.22]),2)
for(const r of [6,8.2,10.4])arc(-115,-121,r,-.50,.50)
wire(rim,.36,[[-116,-120,.2],[-112,-118,.2],[-112,-124,.2],[-116,-122,.2],[-116,-120,.2]])
tx=flat
// Raised, barrel-dished keycaps. Model a curved keyboard bed, a separate
// function row, a number pad, a cylindrical front lip and the feet.
const deck=(x,y,z)=>[x,16+z+.086*y,144-y]
tx=deck
const keymap=[[0.5, -1.55, "Esc", 1.0, 1.0, true], [2.5, -1.55, "F1", 1.0, 1.0, false], [3.5, -1.55, "F2", 1.0, 1.0, false], [4.5, -1.55, "F3", 1.0, 1.0, false], [5.5, -1.55, "F4", 1.0, 1.0, false], [7.0, -1.55, "F5", 1.0, 1.0, true], [8.0, -1.55, "F6", 1.0, 1.0, true], [9.0, -1.55, "F7", 1.0, 1.0, true], [10.0, -1.55, "F8", 1.0, 1.0, true], [11.5, -1.55, "F9", 1.0, 1.0, false], [12.5, -1.55, "F10", 1.0, 1.0, false], [13.5, -1.55, "F11", 1.0, 1.0, false], [14.5, -1.55, "F12", 1.0, 1.0, false], [16.0, -1.55, "Print Screen;SysRq", 1.0, 1.0, true], [17.0, -1.55, "Scroll;Lock", 1.0, 1.0, true], [18.0, -1.55, "Pause;Break", 1.0, 1.0, true], [0.5, 0.0, "\u223c;`", 1.0, 1.0, false], [1.5, 0.0, "!;1", 1.0, 1.0, false], [2.5, 0.0, "\uff20;2", 1.0, 1.0, false], [3.5, 0.0, "#;3", 1.0, 1.0, false], [4.5, 0.0, "$;4", 1.0, 1.0, false], [5.5, 0.0, "%;5", 1.0, 1.0, false], [6.5, 0.0, "^;6", 1.0, 1.0, false], [7.5, 0.0, "&;7", 1.0, 1.0, false], [8.5, 0.0, "*;8", 1.0, 1.0, false], [9.5, 0.0, "(;9", 1.0, 1.0, false], [10.5, 0.0, ");0", 1.0, 1.0, false], [11.5, 0.0, "_;-", 1.0, 1.0, false], [12.5, 0.0, "+;=", 1.0, 1.0, false], [14.0, 0.0, "\u2190  Backspace", 2.0, 1.0, true], [0.75, 1.0, "Tab \u21e5", 1.5, 1.0, true], [2.0, 1.0, "Q", 1.0, 1.0, false], [3.0, 1.0, "W", 1.0, 1.0, false], [4.0, 1.0, "E", 1.0, 1.0, false], [5.0, 1.0, "R", 1.0, 1.0, false], [6.0, 1.0, "T", 1.0, 1.0, false], [7.0, 1.0, "Y", 1.0, 1.0, false], [8.0, 1.0, "U", 1.0, 1.0, false], [9.0, 1.0, "I", 1.0, 1.0, false], [10.0, 1.0, "O", 1.0, 1.0, false], [11.0, 1.0, "P", 1.0, 1.0, false], [12.0, 1.0, "{;[", 1.0, 1.0, false], [13.0, 1.0, "};]", 1.0, 1.0, false], [14.25, 1.0, "|;\\", 1.5, 1.0, false], [0.875, 2.0, "Caps Lock", 1.75, 1.0, true], [2.25, 2.0, "A", 1.0, 1.0, false], [3.25, 2.0, "S", 1.0, 1.0, false], [4.25, 2.0, "D", 1.0, 1.0, false], [5.25, 2.0, "F", 1.0, 1.0, false], [6.25, 2.0, "G", 1.0, 1.0, false], [7.25, 2.0, "H", 1.0, 1.0, false], [8.25, 2.0, "J", 1.0, 1.0, false], [9.25, 2.0, "K", 1.0, 1.0, false], [10.25, 2.0, "L", 1.0, 1.0, false], [11.25, 2.0, ":;\ufe54", 1.0, 1.0, false], [12.25, 2.0, "\";'", 1.0, 1.0, false], [13.875, 2.0, "Enter  \u21b5", 2.25, 1.0, true], [1.125, 3.0, "\u21e7 Shift", 2.25, 1.0, true], [2.75, 3.0, "Z", 1.0, 1.0, false], [3.75, 3.0, "X", 1.0, 1.0, false], [4.75, 3.0, "C", 1.0, 1.0, false], [5.75, 3.0, "V", 1.0, 1.0, false], [6.75, 3.0, "B", 1.0, 1.0, false], [7.75, 3.0, "N", 1.0, 1.0, false], [8.75, 3.0, "M", 1.0, 1.0, false], [9.75, 3.0, "<;,", 1.0, 1.0, false], [10.75, 3.0, ">;.", 1.0, 1.0, false], [11.75, 3.0, "?;/", 1.0, 1.0, false], [13.625, 3.0, "\u21e7 Shift", 2.75, 1.0, true], [0.75, 4.0, "Ctrl", 1.5, 1.0, true], [3.25, 4.0, "Alt", 1.5, 1.0, true], [7.5, 4.0, " ", 7.0, 1.0, false], [11.75, 4.0, "Alt", 1.5, 1.0, true], [14.25, 4.0, "Ctrl", 1.5, 1.0, true], [16.0, 0.0, "Insert", 1.0, 1.0, true], [17.0, 0.0, "Home", 1.0, 1.0, true], [18.0, 0.0, "Page;Up", 1.0, 1.0, true], [16.0, 1.0, "Delete", 1.0, 1.0, true], [17.0, 1.0, "End", 1.0, 1.0, true], [18.0, 1.0, "Page;Down", 1.0, 1.0, true], [17.0, 3.0, "\u2191", 1.0, 1.0, true], [16.0, 4.0, "\u2190", 1.0, 1.0, true], [17.0, 4.0, "\u2193", 1.0, 1.0, true], [18.0, 4.0, "\u2192", 1.0, 1.0, true], [19.5, 0.0, "Num;Lock", 1.0, 1.0, true], [20.5, 0.0, "/", 1.0, 1.0, true], [21.5, 0.0, "*", 1.0, 1.0, true], [22.5, 0.0, "\u2212", 1.0, 1.0, true], [19.5, 1.0, "7;Home", 1.0, 1.0, false], [20.5, 1.0, "8;\u2191", 1.0, 1.0, false], [21.5, 1.0, "9;Pg Up", 1.0, 1.0, false], [22.5, 1.5, "+", 1.0, 2.0, true], [19.5, 2.0, "4;\u2190", 1.0, 1.0, false], [20.5, 2.0, "5", 1.0, 1.0, false], [21.5, 2.0, "6;\u2192", 1.0, 1.0, false], [19.5, 3.0, "1;End", 1.0, 1.0, false], [20.5, 3.0, "2;\u2193", 1.0, 1.0, false], [21.5, 3.0, "3;Pg Dn", 1.0, 1.0, false], [22.5, 3.5, "Enter", 1.0, 2.0, true], [20.0, 4.0, "0;Ins", 2.0, 1.0, false], [21.5, 4.0, ".;Del", 1.0, 1.0, false]]
loft(ABS,[rect(0,0,-9.56,447,147,4),rect(0,0,-7,456,153,4),rect(0,0,-3,456,153,4)])
loft(ABS,[rect(0,0,-9.56,447,147,4).reverse()],true)
box(ivory,0,0,-1.5,456,153,3.2,4)
for(const [x,y,w,h] of [[-76,-14,287,96],[104,14,58,39],[104,-43,58,39],[181,-14,77,96],
 [-209,53,19,19],[-142.875,53,77,19],[-57.15,53,77,19],[28.575,53,77,19],[104,53,58,19]]){
 box(edge,x,y,.32,w,h,.54,1)
}
for(const s of [-1,1]){
 box(ivory,225*s,0,.8,5,152,2,1.2)
 box(slot,197*s,62,-15.274,36,6,11.6,1)
}
wire(ivory,8.9,[[-224,-77,-.75],[0,-77,-.75],[224,-77,-.75]],4)
label(181,56,.33,69,7,10,1162,600,60)
for(const i of [-1,0,1]){
 box(shade,181+i*23,47,.55,8,3,.6,.5)
 box(i===-1?0x96f22e:slot,181+i*23,47,.92,6,2,.4,.42)
}
for(const [i,[unit,row,name,W,H,gray]] of keymap.entries()){
 const x=(unit-11.5)*19.05,y=24-row*19.05,
 w=W*19.05-6.5,h=H*19.05-6.5,mat=gray?grey:ivory
 const lift=11.8+.29*(row-2)**2
 const cap=(u,v)=>[x+w*(u-.5),y+h*(v-.5),lift+(.33-.115*row)*(v-.5)*4+
  (name===' '?1.1-3.8*(v-.5)**2:2.8*(u-.5)**2)]
 // Weld the dished front and back edges to the actual perimeter of each cap.
 const lip=line(6).slice(0,-1)
 const ring=lip.map(u=>cap(1-u,1)).concat([cap(0,1)],lip.map(u=>cap(u,0)),[cap(1,0)])
 const sides=ring.map(([a,b])=>[x+(a-x)*(1+1.1/w),y+(b-y)*(1+1.1/h),lift-1.15])
 const foot=ring.map(([a,b])=>[x+(a-x)*(1+5.1/w),y+(b-y)*(1+5.1/h),.38])
 loft(mat,[foot,sides,ring])
 grid(ledger,6,4,(u,v)=>[...cap(u,v),(i%12*128+4+120*u)/1536,1-(Math.floor(i/12)*128+124-120*v)/1280])
 if(['F','J'].includes(name))box(ABS,x,y-4.8,lift+.16,4,.48,1,.2)
}
// The mouse has a continuous domed heel, recessed parting line and two
// separate concave switches. Its cord rests to the right of the cabinet.
tx=(x,y,z)=>[292+x+.075*y,z,139-y+.075*x]
box(shade,0,0,2.2,62,103,4.4,20,8)
loft(ivory,[rect(0,0,3.6,63,104,18,8),rect(0,0,13,65,106,20,8),
 rect(0,-2,22,63,103,20,8),rect(0,-7,29,57,88,18,8),
 rect(0,-13,33,46,65,18,8),rect(0,-17,34.5,30,44,14,8)],true)
for(const s of [-1,1]){
 const shape=(x,y,z)=>[x,y,z-(y-28)*.26-.0035*x*x]
 tx=(x,y,z)=>{const [p,q,t]=shape(x,y,z);return [292+p+.075*q,t,139-q+.075*p]}
 box(grey,s*14.35,33,28,27.6,39,7,6,6)
}
tx=(x,y,z)=>[292+x+.075*y,34.56+z,139-y+.075*x]
label(0,-23,.1,14,5.6,947,1060,281,107)
tx=flat
wire(ABS,1.79,[[296,17,87],[297,13,70],[292,3,43],[284,2,26],[248,2,-66],
 [197,2,-208],[181,2,-334],[168,9,-365],[146,22,-377],[112,27,-352]],60)
wire(grey,2.2,[[-177,14,67],[-181,9,44],[-193,2.36,21],[-209,2.31,-28],
 [-188,2.35,-155],[-185,2.38,-333],[-175,5,-376],[-139,24,-393],[-113,31,-353]],56)
wire(slot,3.3,[[0,42,-353],[5,49,-389],[32,37,-406],[68,82,-389],[79,124,-329]],26)
for(const [c,m] of layers){
 const g=new T.BufferGeometry()
 g.setIndex(m.f)
 g.setAttribute('position',new T.Float32BufferAttribute(m.p,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(m.uv,2))
 g.computeVertexNormals()
 custom(g,900,515,F+56,c)
}
})()

}
category='June32 everyday'
;(()=>{
 category='R36 loose frog pencils'
 const x=906,z=538
 turnedLeg(x,z,F+56,[[0,0],[3.51,0],[3.91,.4],[4.08,9.76],[4,10.12],[3.67,10.12],[3.61,9.89],[3.36,.45],[0,.45]],teal)
 disc(x,z,F+61,3.52,.2,ink)
 for(const s of [-1,0,1]){
  const y=F+73.6+s
  // Fan out across the sightline from the IBM view, inside the cup rim.
  const p=h=>[x-s*(.82+.19*h)-h*.08,F+61+h,z+s*(.8+.1*h)+.02*h]
  const h=y-F-61
  rod(p(0),p(h),.53,s?0xca9636:0x345287)
  rod(p(h),p(h+1.5),.56,nickel)
  rod(p(h+1.5),p(h+2.35),.47,0xcf7861)
 }
 category='June32 everyday'
})()

// Rolled file edges, pull returns and lock. Keep the paper tabs blank.
B(906,303,52.72,37.72,F+99.5,1.33,putty)
for(let i=0;i<4;i++){
 const h=F+24*i
 for(const z of [296,310])rod([877.84,h+10,z],[872.58,h+10,z],1.04,nickel)
 rod([872.62,h+10,296],[872.62,h+10,310],1.02,nickel)
 rod([877.46,h+23.47,285.61],[877.46,h+23.47,320.39],.53,putty)
}
rod([877.6,F+92,315],[876.52,F+92,315],1.66,nickel)
B(876.46,315,.36,.3,F+91,2,ink)
// Keep the full five-point-star stereogram and the white mat visible.
for(const z of [388.6,483.4])B(670.67,z,4.45,2.09,F+28,69,walnut)
for(const h of [28,95])B(670.67,436,4.45,92.77,F+h,2.08,walnut)
for(const z of [389.9,482.1])rod([672,F+30,z],[672,F+95,z],.63,brass)
for(const h of [30.3,94.7])rod([672,F+h,390],[672,F+h,482],.63,brass)

}
{
// Exterior faces from 9 and 10. Use the existing hinge line and glass.
const paint=0x573436,grid=0xd5b888
for(const x of [516,568]){
 category=x===516?'June34 fixed door':'June34 fixed'
 for(const s of [-1,1]){
  B(x+s*22.9,1.2,5.6,.8,1,138,paint)
  B(x+s*19.9,1.45,1.6,1.4,13,120,grid)
  B(x+s*6.65,2.7,.95,1.7,14,118,grid)
 }
 for(const [y,h] of [[1,13],[132,7]])B(x,1.2,40.3,.8,y,h,paint)
 for(let i=0;i<=5;i++)B(x,2.3,39.5,2.2,13.4+23.6*i,1.25,grid)
 if(x===516)for(const y of [63,73]){
  soft(493.3,.3,y,4.6,1.7,4.6,brass,.74)
  bead(493.3,-1.7,y,y===63?4.3:3.2,brass)
 }
}
B(542,-4.5,111,7,0,.85,0xc7b59b)

}
// Shared vitreous china cross sections. x is the local fixture axis, z runs south.
;(()=>{
 const {PI,sin,cos,abs,pow}=Math,old=category
 function surface(x,z,y,c,N,M,fn,flip=false,loop=false){
  const p=[],uv=[],idx=[],g=new T.BufferGeometry()
  for(let j=0;j<=M;j++)for(let i=0;i<=(loop?N-1:N);i++){
   const [a,b,d,u=i/N,v=1-j/M]=fn(i/N,j/M,j)
   p.push(a,b,d);uv.push(u,v)
   if(j&&(i||loop)){
    const k=p.length/3-1,l=i?k-1:k+N-1,w=loop?N:N+1
    if(flip)idx.push(l-w,k-w,l,l,k-w,k)
    else idx.push(l-w,l,k-w,l,k,k-w)
   }
  }
  // The tiny terminal rings of the flared porcelain profiles must
  // actually close, even on the axis of the cap.
  if(loop)for(const a of [0,M*N]){
   const r=3*a,h=p[r+1]
   if(Math.hypot(p[r]-p[r+3*(N/2)],p[r+2]-p[r+3*(N/2)+2])>.08)continue
   for(let i=1;i<N-1;i++)idx.push(a,a+(a?i+1:i),a+(a?i:i+1))
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  custom(g,x,z,y,c).material.side=T.DoubleSide
 }
 category='R36 fixed baths'
 for(const side of [0,1,-1]){
  const up=!!side,y=up?U:0,s=side||-1,X=n=>up?292+s*n:929-(n-13)*.9
  function shape(rows,c=0xf3efe4){
   surface(X(30),38,y,c,40,rows.length-1,(u,v,j)=>{
    const [h,cx,rx,rz,e=1]=rows[j],q=a=>Math.sign(a)*pow(abs(a)<1e-7?0:abs(a),e)
    return [X(cx)-X(30)+rx*q(cos(PI*2*u))*(up?1:.9),h,rz*q(sin(PI*2*u))]
   },false,true)
  }
  // Flared foot, narrowing trap and undercut bowl. Keep the existing flush lever.
  shape([[.45,29,13,12,.54],[1.2,29,13,12,.54],[2,29,12.8,11.8,.54],
   [2.65,29,12,11.1,.54],[3.2,29,11.8,10.5,.54],[6,28,11,9,.62],
   [11,27,11,8.2,.67],[13,28,12.2,9,.73],[15.1,30,14.6,11,.84],
   [17,32,17.3,13.4,.9],[20,33.7,19.4,15,.93],[24.4,34,20,15.9,.92],
   [25.2,34,20.5,16.1,.94],[26.5,34,20.5,16.1,.94],[27,34,20,15.8,.94],
   [27,34,17,12.8],[23,34,15,11.5],[20,34,.01,.01]])
  shape([[19,13,6,15,.43],[20,13,7.1,17,.34],[24,13,7.6,18,.35],
   [48,13,8,19.6,.31],[52.1,13,8.1,19.6,.31],[52.45,13,7.9,19.3,.3],
   [52.8,13,7.9,19.3,.3],[52.9,13,8.6,20.3,.28],[53.5,13,8.8,20.5,.28],
   [55,13,8.6,20.4,.28],[55.5,13,8,19.8,.28],[55.65,13,6,17,.28],[55.68,13,.01,.01]])
  shape([[27.3,37,16,14],[27.45,37,17.25,15.8],[28.65,37,17.4,15.8],
   [29,37,16.8,15],[29,37,11,10],[27.35,37,11,10],[27.3,37,16,14]],0xe1dace)
  shape([[29.28,37,.01,.01],[29.28,37,17.3,15.73],[29.64,37,17.8,16.23],
   [30.32,37,17.82,16.28],[31,37,17.4,15.9],[31.32,37,16.2,14.6],[31.69,37,10,9],[31.77,37,.01,.01]],0xf8f6ed)
  for(const z of [32,44]){
   rod([X(21.5),y+30.5,z-1.9],[X(21.5),y+30.5,z+1.9],1.1,ivory)
   disc(X(26),z===32?28.7:47.3,y+2.2,1.6,.81,chrome)
  }
  if(!up)continue
  // Continuous oval lip and drain, on a rectangular insert in the existing vanity.
  const rings=[[12.5,21.5,58,1],[12.5,21.5,61,1],[14.2,21.16,61.03],[14,21,61.83],
   [13.6,20.55,62.27],[12.9,19.45,62.4],[11.74,18.12,62.18],[11,17.3,61.18],
   [10.2,16.15,57.4],[9,14.6,54.7],[7.3,11.5,52.4],[4.7,7.35,50.65],[2,3,50.13],[.05,.05,50.12]]
  surface(X(24),146.5,U,0xedd5a6,64,rings.length-1,(t,v,j)=>{
   const [r,d,h,square]=rings[j],a=cos(2*PI*t),b=sin(2*PI*t),q=square?Math.max(abs(a),abs(b)):1
   return [r*a/q,h,d*b/q]
  },false,true)
  // Stepped cornice and shallow raised fields of the white cupboard.
  for(const [n,h,w] of [[24.6,134,51],[25.15,135,51.8],[25.6,136.8,52.6]])B(X(n),38,1.64,w,U+h,.82,ivory)
  for(const z of [26.5,49.5]){
   for(const a of [-1,1]){
    B(X(26.1),z+7.4*a,.7,.97,U+101.25,27.5,ivory)
    B(X(26.1),z,.7,15.7,U+114.5+13.23*a,.97,ivory)
   }
  }
 }
 category='R36 loose baths'
 for(const side of [1,-1]){
  const X=n=>292+side*n
  // Variable fall and sag between the eight rings. Stripes follow the folds.
  for(const [lo,hi,stripe] of [[14,18],[18,20,1],[20,23],[23,24,1],[24,129],[129,133,1]]){
   surface(X(96),0,U,stripe?0x91a99d:0xf4ecd8,70,hi-lo>60?9:1,(u,v)=>{
    const h=lo+(hi-lo)*v,f=(133-h)/119,a=PI*14*u+.9*f*sin(17*u+f),wave=sin(a)
    return [side*((1.9+f)*wave-2*f+f*sin(16*u)),h+f*(.66*wave+1.21*cos(17*u))-.84*(1-cos(a))*(1-f),8+u*(26.6+13*f)-f*2]
   },side<0)
  }
  // Fold around the bar. Map the visible branch from selvage to hem.
  function towel(guest){
   const w=guest?23.8:29.7,L=guest?35.5:41,z=guest?15.8:12.85,top=guest?79:78
   surface(X(61),0,U,guest?0x36b705:side===1?0x36b701:0x36b703,36,28,(u,v,j)=>{
    const a=PI*Math.min(j,10)/10,f=Math.max(j-10,0)/18
    const wave=.56*sin(18*u+2*f)+.39*sin(32*u-f)+.16*cos(65*u+f*4)
    const d=j===0?6.8:10.8-(z-10.8)*cos(a)*.82
    return [(u-.5)*(w+.7*f)+.41*sin(f*4),j===0?50:top-3+3*sin(a)-L*f+f*(wave+.83*u),d+(.2+.64*f)*wave+f*1.1,u,1-f]
   },true)
  }
  towel(false)
  if(side===1)towel(true)
  // Keep the linen-side towel tight to the rail behind the opening door.
  surface(X(86),137,U,0x36b702,26,22,(u,t,j)=>{
   const a=Math.min(1,j/8)*PI,f=Math.max(0,j-8)/14
   return [side*(1.48*cos(a)+(.1+.32*f)*sin(19*u+2*f)),
    j===0?42:75.4+1.7*sin(a)-42*f+.48*f*sin(21*u),31*(u-.5)+.36*f*cos(18*u)]
  },side<0)
 }
 // #48. The underside rests on the vanity at 61. The narrow finished
 // edges follow the cloth over the lip at 44 and twist with the free end.
 const fold=[[19,61,0,1],[21,61,0,1],[24,61,0,1],[28,61,0,1],[32,61,0,1],
 [36,61,0,1],[39,61,0,1],[42,61,0,1],[43.65,61,0,1],[44,61,.38,.92],
 [44.23,60.89,.84,.54],[44.36,60.5,1,0],[44.45,59,1,0],[44.7,56,1,0],
 [44.92,52,1,0],[45.22,48,1,0],[45.51,44,1,0],[45.8,40,1,0],[45.71,38,1,0],[45.48,37,1,0]]
 const cloth=new T.BoxGeometry(1,1,1,fold.length-1,1,40)
 const {position:p,uv}=cloth.attributes
 for(let i=0;i<p.count;i++){
  const t=p.getX(i)+.5,u=p.getZ(i)+.5,top=p.getY(i)+.5
  const [x,h,n,k]=fold[Math.round(t*(fold.length-1))]
  const fall=Math.max(0,(60.5-h)/23.5),back=Math.max(0,(33-x)/14)
  const wave=.45*sin(21*u-3*t)+.27*cos(13*u+4*t)+.16*sin(31*u+t*7)
  const ridge=1.87*Math.exp(-115*(u-.2-.23*t)**2)+1.26*Math.exp(-130*(u-.73+.11*t)**2)
  const seam=Math.min(1,Math.min(u,1-u)*15)
  const rise=.01+seam*Math.max(0,ridge+wave-.15)+fall*(.95+.83*wave)
  const d=rise+top*(.46+.16*(1-seam))
  p.setXYZ(i,x+n*d+back*(1.18*cos(8*u)+1.4*u),h+k*d-fall*(2.5*u+wave),
   (18.6+1.3*sin(5*t))*(u-.5)+1.47*sin(t*6+u)+back*(u-.5)*2+.22*wave)
  uv.setXY(i,u,t)
 }
 cloth.computeVertexNormals()
 custom(cloth,292,111,U,0x36b704)
 category=old
})()

const fixedEnd=scene.children.length
function lamp(x,z,y,r,h,lit,slender=false){
 const metal=lit?gilt:brass
 turnedLeg(x,z,y,[[0,0],[r*.68,0],[r*.66,2],[r*.3,4],[2,6],[2,h*.37],[4,h*.43],[1,h*.53],[1,h-2],[0,h]],metal)
 if(lit&&!slender)soft(x,z,y+13,11,10,16,0xd2ae7e,.7)
 const g=new T.CylinderGeometry(r*.56,r,r*1.15,64,6,true),p=g.attributes.position
 for(let i=0;i<p.count;i++){let f=(i%65)%2?1.033:.976;p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f)}
 g.computeVertexNormals();custom(g,x,z,y+h-r*.57,lit?silk:0xefe4d5).material.side=T.DoubleSide
 bead(x,z,y+h+1,3,metal)
}
// Collision extents in the original floor plan, with shorter legs and rails
// included in the same obstacle as the piece they support.
fence(136,523,150,43)  // camelback
fence(27,413,46,89)    // piano, including keybed
fence(74,413,29,53)    // bench
fence(22,356,23,18)    // music table
fence(52,306,66,49)    // wing chair
fence(261,378,47,36)   // carved chair
fence(272,407,24,17)   // lamp stand
fence(36,521,47,43)
fence(247,536,23,18)
fence(208.5,282,35,23)
obstacles.push([296,412,318,426,41,62])
// The three prints over the settee and the graduate on the stair wall.
category='Framed prints'
function wallPicture(x,z,y,w,h,side,c){
 const piece=(a,b,off,t)=>B(x+(side?off:0),z-(side?0:off),side?1:a,side?a:1,y-b/2,b,t)
 piece(w,h,1,gilt);piece(w-2,h-2,2,walnut);piece(w-3,h-3,2.6,linen);piece(w-8,h-9,3.2,c)
}
wallPicture(239,556,104,28,46,false,0x354c3e)
wallPicture(77,556,105,22,23,false,0x6e8566)
wallPicture(51,556,97,21,25,false,0x99684d)
B(287,397,2,17,95,24,gilt);B(285.9,397,.5,15,97,20,linen);B(285.5,397,.4,13,98,18,0x805641)

// Footprints in sketch coordinates. The old and new dining rooms share the
// same aisles and kitchen approach. These include the projecting chair backs.
fence(117,102,82,135)
fence(117,180,34,32)
fence(118,24,34,32)
for(const z of [77,127]){fence(76,z,32,35);fence(159,z,36,35)}
fence(22.5,211,35,76)
fence(208,239.5,29,35)
fence(114,-33,90,34)
fence(182,-7,39,39)

kitchenCasework();kitchenObjects();dogBowls();familyRoom();laundryPair()
hallDisplay();bathAccessories()
bedroomLevel(()=>{queenBed();bedroomCases();clothesAndRocker()})
bedroomLevel(kristenRoom)
bedroomLevel(()=>{nateBed();nateDesk();nateCollection()})
frogFurniture()


const roomEnd=scene.children.length

// Provisional plan coordinates mapped to 21 units per foot. Vertical scale is unchanged.
const X=a=>a<=660?a*588/660:588+(a-660)*294/280
const Z=b=>b<=210?b*168/210:168+(b-210)*420/350
function scaleAt(a,b,w,d){
 const x1=X(a-w/2),x2=X(a+w/2),z1=Z(b-d/2),z2=Z(b+d/2)
 const mat=new T.Matrix4().makeScale((x2-x1)/w,1,(z2-z1)/d)
 return mat.setPosition((x1+x2)/2-a*(x2-x1)/w,0,(z1+z2)/2-b*(z2-z1)/d)
}
for(const o of scene.children){
 if(!o.isMesh)continue
 if(o.isInstancedMesh){
  // Each brick has its own position in the plan.
  const m=new T.Matrix4(),pos=new T.Vector3(),size=new T.Vector3()
  for(let i=0;i<o.count;i++){
   o.getMatrixAt(i,m)
   pos.setFromMatrixPosition(m);size.setFromMatrixScale(m)
   o.setMatrixAt(i,m.premultiply(scaleAt(pos.x,pos.z,size.x,size.z)))
  }
  o.instanceMatrix.needsUpdate=true
  o.computeBoundingSphere()
  continue
 }
 o.updateMatrix()
 if(!o.userData.physicalLeaf)o.matrix.premultiply(scaleAt(o.position.x,o.position.z,o.scale.x,o.scale.z))
 o.matrixAutoUpdate=false
}

function chairPivot(a,b,c,turn,k){
 return new T.Matrix4().makeTranslation(X(c),0,Z(b))
  .multiply(new T.Matrix4().makeRotationY(turn))
  .multiply(new T.Matrix4().makeScale(k,k,k))
  .multiply(new T.Matrix4().makeTranslation(-X(a),0,-Z(b)))
}
// Keep cabinet panels rigid where the bay and front room plan scales meet.
// Original Blender cabinet spanned 85.60 to 180.755 in scaled scene units.
const caseScale=(180.755-85.60)/114
const caseMatrix=new T.Matrix4().makeScale(588/660,1,caseScale).setPosition(0,0,Z(249)-249*caseScale)
const wingPivot=new T.Matrix4().makeTranslation(0,0,Z(302)-Z(284)).multiply(chairPivot(38,284,60,Math.PI/4,1))
const bathPose=chairPivot(bathHinge.x,bathHinge.z,bathHinge.x,bathHinge.angle,1)
const stairPivot=chairPivot(246,382,249,0,.88)
for(const o of scene.children){
 if(o.name==='West china cabinet'){o.updateMatrix();o.matrix.premultiply(caseMatrix)}
 if(o.name==='Wing chair')o.matrix.premultiply(wingPivot)
 if(o.name==='Half bath door')o.matrix.premultiply(bathPose)
 if(o.name==='Open armchair')o.matrix.premultiply(stairPivot)
}
// Both exports use one set of cards. Coordinates here are physical, after
// the asymmetric plan stretch. All positions in the prior placement file
// are kept deterministic and checked against the aperture aspect ratios.
;(()=>{
 const cells=[[0.00397727, 0.87294372, 0.11704545, 0.11125541], [0.12897727, 0.87554113, 0.11704545, 0.10606061], [0.25776515, 0.86168831, 0.10909091, 0.13376623], [0.38768939, 0.86168831, 0.09962121, 0.13376623], [0.51685606, 0.86168831, 0.09128788, 0.13376623], [0.62897727, 0.87337662, 0.11704545, 0.11082251], [0.75625, 0.86168831, 0.1125, 0.13376623], [0.88503788, 0.86168831, 0.10454545, 0.13376623], [0.00397727, 0.72099567, 0.11704545, 0.12987013], [0.14981061, 0.71883117, 0.07537879, 0.13376623], [0.27556818, 0.71883117, 0.07386364, 0.13376623], [0.39223485, 0.71883117, 0.09015152, 0.13376623], [0.51875, 0.71883117, 0.0875, 0.13376623], [0.64602273, 0.71883117, 0.08295455, 0.13376623], [0.76609848, 0.71883117, 0.09280303, 0.13376623], [0.88920455, 0.71883117, 0.09621212, 0.13376623], [0.00397727, 0.57900433, 0.11704545, 0.12770563], [0.13125, 0.57597403, 0.11212121, 0.13376623], [0.26268939, 0.57597403, 0.09962121, 0.13376623], [0.37897727, 0.57813853, 0.11704545, 0.12987013], [0.51609848, 0.57597403, 0.09242424, 0.13376623], [0.62897727, 0.60151515, 0.11704545, 0.08268398], [0.75397727, 0.57770563, 0.11704545, 0.13030303], [0.87897727, 0.57683983, 0.11704545, 0.13203463], [0.00549242, 0.43311688, 0.11363636, 0.13376623], [0.12897727, 0.46298701, 0.11704545, 0.07402597], [0.25435606, 0.43311688, 0.11590909, 0.13376623], [0.37897727, 0.43658009, 0.11704545, 0.12727273], [0.50397727, 0.44307359, 0.11704545, 0.11428571], [0.62897727, 0.44307359, 0.11704545, 0.11428571], [0.77784091, 0.43311688, 0.06931818, 0.13376623], [0.87897727, 0.43874459, 0.11704545, 0.12294372], [0.03049242, 0.29025974, 0.06401515, 0.13376623], [0.12897727, 0.30974026, 0.11704545, 0.0952381], [0.25397727, 0.30974026, 0.11704545, 0.0952381], [0.37897727, 0.30584416, 0.11704545, 0.1025974], [0.50397727, 0.30584416, 0.11704545, 0.1025974], [0.62897727, 0.31017316, 0.11704545, 0.09393939], [0.75397727, 0.31017316, 0.11704545, 0.09393939], [0.89640152, 0.29025974, 0.08181818, 0.13376623], [0.00397727, 0.16731602, 0.11704545, 0.09393939], [0.14981061, 0.1474026, 0.075, 0.13376623], [0.26950758, 0.1474026, 0.08598485, 0.13376623], [0.39450758, 0.1474026, 0.08598485, 0.13376623], [0.51950758, 0.1474026, 0.08598485, 0.13376623], [0.64450758, 0.1474026, 0.08598485, 0.13376623], [0.76950758, 0.1474026, 0.08598485, 0.13376623], [0.89450758, 0.1474026, 0.08598485, 0.13376623], [0.01950758, 0.00454545, 0.08598485, 0.13376623], [0.14450758, 0.00454545, 0.08598485, 0.13376623], [0.26950758, 0.00454545, 0.08598485, 0.13376623], [0.39450758, 0.00454545, 0.08598485, 0.13376623], [0.51950758, 0.00454545, 0.08598485, 0.13376623], [0.64450758, 0.00454545, 0.08598485, 0.13376623], [0.77140152, 0.00454545, 0.08181818, 0.13376623], [0.89640152, 0.00454545, 0.08181818, 0.13376623]], finish=0x36ce01, label='R36 loose photographs'
 const {PI,sin,cos}=Math, saved=category
 category=label
 let n=0
 function print(o){
  const [x,y,w,h]=cells[n++]
  o.name=label
  o.material=mats[finish]??=new T.MeshLambertMaterial({color:finish})
  if(o.geometry===cube)o.geometry=cube.clone()
  const {uv,normal}=o.geometry.attributes
  const extent=new T.Vector3().setFromMatrixScale(o.matrix)
  const aspect=Math.max(extent.x,extent.z)/extent.y
  // All the thin box edges use the same unprinted stock as the mount.
  const onX=extent.z>extent.x
  if(o.geometry.type==='BoxGeometry'&&Math.abs(aspect/(w*8/(h*7))-1)>.036)
   throw Error('Check aspect of frame '+n+' at '+o.position.toArray()+': '+aspect)
  for(let i=0;i<uv.count;i++){
   if(o.geometry.type==='BoxGeometry'&&Math.abs(onX?normal.getX(i):normal.getZ(i))<.5)uv.setXY(i,.001,.001)
   else uv.setXY(i,x+w*uv.getX(i),y+h*uv.getY(i))
  }
  o.userData.print=n
 }
 // The two wall frames, three cabinets, mantel, tall chest and bedside pair.
 for(const o of scene.children){
  const id=o.material?.color?.getHex()
  if(id>=0x451011&&id<=0x451016)print(o)
 }
 if(n!==33)throw Error('Check existing photo positions '+n)
 function panel(x,y,z,w,h,d,c,t){
  const o=B(x,z,w,d,y-h/2,h,c)
  o.rotation.y=t;o.updateMatrix();o.matrixAutoUpdate=false
  return o
 }
 function card(x,y,z,w,h,t){
  const o=custom(new T.PlaneGeometry(w,h),x,z,y,finish)
  o.rotation.y=t;o.updateMatrix();o.matrixAutoUpdate=false;print(o)
 }
 function framed(x,y,z,width,ar,t,stain,edge){
  const h=width/ar
  const slab=(at,w,h,d,c)=>panel(x+at*sin(t),y,z+at*cos(t),w,h,d,c,t)
  slab(.51,width+5,h+5,1.08,stain)
  slab(1.09,width+4.18,h+4.18,.22,edge)
  slab(1.23,width+3.54,h+3.54,.10,0xeee5d3)
  for(const s of [-1,1]){
   panel(x+1.33*sin(t),y+s*(h+4.32)/2,z+1.33*cos(t),width+4.88,.60,.66,stain,t)
   panel(x+1.33*sin(t)+s*(width+4.32)*.5*cos(t),y,z+1.33*cos(t)-s*(width+4.32)*.5*sin(t),.60,h+3.76,.66,stain,t)
  }
  card(x+1.335*sin(t),y,z+1.335*cos(t),width,h,t)
 }
 // Hang well clear of the existing headboards, valances and posters.
 for(const z of [83,132])framed(X(449.5),U+114,Z(z),24.5,1.40,PI/2,0x92552e,0xd6a566)
 for(const z of [408,507])framed(X(656.5),U+124,Z(z),22.6,1.30,-PI/2,0xeeeadb,0xc78d79)
 for(const z of [343,460])framed(X(932.5),F+99,Z(z),26.4,1.42,-PI/2,0x583221,0xb98b57)
 const k=21/.3048
 // The handwritten note remains above the other keepsakes. The portrait
 // sits high on its linen mount to clear the tiny print in front.
 for(const [x,y,h,t,w,ph,rise] of [[2.847,-3.640,.112,.24,.0336,.048,.011],[2.859,-3.684,.059,.21,.03266,.023,0]])
  card((x+.0198*sin(t))*k,(.654+h/2+rise)*k,(-y+.0198*cos(t))*k,w*k,ph*k,t)
 card(.51*k,.757*k,8.064*k,.092*k,.143*k,PI)
 // Photo 39. Retain the walnut house and roof. Twelve portraits sit in
 // the three rows of four on the face, just behind the gilt dividers.
 panel(2.6435*k,1.386*k,3.228*k,.17*k,.175*k,.002*k,0x835724,0)
 for(let i=-1;i<=1;i++)panel((2.6435+.04275*i)*k,1.386*k,3.225*k,.0033*k,.175*k,.004*k,0xa47b43,0)
 for(let row=0;row<3;row++)for(let col=0;col<4;col++)
  card((2.6435+.04275*(1.5-col))*k,(1.444-.058*row)*k,3.2265*k,.036*k,.049*k,PI)
 // Ted and Diane's east wall. Center the pair over the television stand.
 for(const z of [414,436])framed(X(288.5),U+111,Z(z),16.8,.70,-PI/2,0x633524,0xc69254)
 if(n!==cells.length)throw Error('Photo assignment count '+n)
 category=saved
})()

// Study 18 landing plate, in metres. Keep it plumb, centred on the short
// wall. Fit its face to the middle bead of the sloping lower banister.
;(()=>{
 const k=unit/.3048, depth=.023, radius=.004, slope=.19077/.25504
 const wall=Z(cut)/k, face=wall+depth
 const height=1.049+(6.621-face)*slope+.005*Math.hypot(1,slope)
 // Round each edge into the adjoining faces. The two middle vertices of
 // each row span the flat. Share a normal at the seams of the six faces.
 const g=new T.BoxGeometry(2,2,2,5,5,5)
 const p=g.attributes.position, half=new T.Vector3(.081,.137,depth).multiplyScalar(.5)
 const core=half.clone().addScalar(-radius), v=new T.Vector3(), axis=new T.Vector3()
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i)
  axis.set(Math.sign(v.x),Math.sign(v.y),Math.sign(v.z))
  v.multiplyScalar(2.5).addScaledVector(axis,-.5).normalize()
  g.attributes.normal.setXYZ(i,v.x,v.y,v.z)
  v.multiplyScalar(radius).add(axis.multiply(core)).multiplyScalar(k)
  p.setXYZ(i,v.x,v.y,v.z)
 }
 const plate=custom(g,X(292),(wall+depth/2)*k,height*k,0xb2794a)
 plate.name='R36 fixed newel'
 plate.updateMatrix()
})()

// World coordinates after plan scaling. X east, Z toward street, Y up. 21 units per foot.
const siteSolids=[],siteBatches=[],siteGround=-48
const parking37=[
 {x:735,z:915,y:-44.5,van:true,track:52,front:80},
 {x:110,z:1363,y:-46,van:false,track:51,front:93}
]
function buildSite(){
 const floor=siteGround, burg=0x593437,cream=0xe3d5bd,white=0xf7f3e8,roof=0x894e3c,
 iron=0x363533,asphalt=0x757572,slab=0xbdb7aa,pane=0x39505b,cedar=0x86593e,
 bark=0x534436,grass=0x668741,soil=0x654a36,bricks=[0x965941,0xaa7052,0x84513b,0xb48264,0x754837,0x995539]
 let seed=2045,group='R36 fixed shell'
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const pick=arr=>arr[Math.floor(rand()*arr.length)]
 const treeBases=[],batches=new Map(),shapes={block:cube,round:new T.CylinderGeometry(.5,.5,1,16),ball:new T.SphereGeometry(.5,10,7),leaf:new T.DodecahedronGeometry(.5,1),bough:new T.ConeGeometry(.5,1,9)}
 function put(type,x,y,z,w,h,d,c,rot=0,tilt=0,roll=0){
  const split=type==='leaf'||group==='Planting beds'||group==='Pines and shade trees'
  const key=group+type+(group.startsWith('R36 ')?'/' + c:'')+(split?[Math.floor(x/470),Math.floor(z/470)].join(','):'')
  if(!batches.has(key))batches.set(key,{group,type,items:[]})
  const q=rot.isQuaternion?rot:new T.Quaternion().setFromEuler(new T.Euler(tilt,rot,roll,'YXZ'))
  const m=new T.Matrix4().compose(new T.Vector3(x,y,z),q,new T.Vector3(w,h,d))
  batches.get(key).items.push([c,m]);if(group==='Pines and shade trees'&&type==='round')treeBases.push([c,m])
 }
 const b=(...a)=>put('block',...a),ball=(...a)=>put('ball',...a),cyl=(...a)=>put('round',...a)
 function pole(p,q,w,c,square=false){
  const a=new T.Vector3(...p),v=new T.Vector3(...q).sub(a),mid=a.addScaledVector(v,.5)
  put(square?'block':'round',mid.x,mid.y,mid.z,w,v.length(),w,c,new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
 }
 const solid=(x,z,w,d)=>siteSolids.push([x-w/2,z-d/2,x+w/2,z+d/2,group.includes('198')])
 // Front and rear wall courses cut around the actual plan openings.
 function spans(l,r,y,h,holes,emit){
  let start=l
  for(const [x,w,lo,hi] of holes){
   if(y+h<=lo||y>=hi)continue
   const end=Math.min(r,x-w/2)
   if(end>start)emit(start,end)
   start=Math.max(start,x+w/2)
  }
  if(start<r)emit(start,r)
 }
// 21 units per foot. Keep the plan's two roof sections and all jambs.
// Material batches have distinct shape keys so the two exporters agree.
const stain36=0x36b503
shapes.stain36=cube.clone()
shapes.pane36=cube.clone()
shapes.pane36.userData={vehicleGlass:true}
shapes.hood36=new T.CylinderGeometry(.21,.5,1,8)
for(let i=0;i<12;i++){
 const g=shapes['brick36_'+i]=cube.clone(),uv=g.attributes.uv
 for(let n=0;n<uv.count;n++)uv.setXY(n,(i%3+.005+.99*uv.getX(n))/3,1-(Math.floor(i/3)+.013+.974*uv.getY(n))/4)
}
function fired36(x,y,z,w,h,d,c){
 const id=bricks.indexOf(c)+(Math.sin(x*426+y*35)>0?6:0)
 put('brick36_'+id,x,y,z,w,h,d,0x36b504)
}
function sheet36(name,col,n,m,point,flip){
 const g=shapes[name]=new T.BufferGeometry(),pos=[],uv=[],idx=[]
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const a=pos.length/3
  const [x,y,z,u,v]=point(i/n,j/m,j)
  pos.push(x,y,z);uv.push(u,v)
  if(j<m&&i<n){
   const f=[a,a+1,a+n+1,a+1,a+n+2,a+n+1]
   idx.push(...(flip?f.reverse():f))
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
 g.computeVertexNormals()
 put(name,0,0,0,1,1,1,col)
}
function shingle36(l,r,eave,rise,mid,run,len,s,angle){
 const sn=Math.sin(angle),cs=Math.cos(angle)
 const rows=Math.ceil((len+20)/9)
 const a=l===608?594:l-19,d=r+19-a
 // Carry the tabs over the rake to conceal the previously exposed white edge.
 // Fold each course back under the next at a narrow lip.
 sheet36('tab36_'+l+'_'+s,0x36b502,1,2*rows,(u,v,j)=>{
  const t=(Math.floor(j/2)+(j%2?.985:0))/rows*(len+20)-len/2-10
  const h=j%2?5.94:5.19
  return [a+u*d,eave+rise/2-4+h*cs-t*sn,mid+s*(run/2+6+h*sn+t*cs),u*d/168,1-(Math.floor(j/2)+(j%2?.985:0))/8]
 },s===1)
}
function shutter36(x,y,h){
 const wine=0x543637,lip=0x634443
 b(x,y+h/2,597,22,h+5,4,wine)
 for(const f of [-1,1])b(x+9.65*f,y+h/2,599.34,2.7,h+5,.77,wine)
 for(const k of [0,.5,1])b(x,y+h*k,599.35,16.6,4.8,.8,wine)
 for(const k of [.25,.75]){
  const a=y+k*h,t=h/2-5
  b(x,a,599.11,16.65,t,.62,0x332127)
  for(const q of [-1,1]){
   b(x+7*q,a,599.76,1.15,t-1.83,.88,lip, q*.62)
   b(x,a+q*(t/2-1.36),599.77,14.7,1.2,.88,lip,0,-q*.62)
  }
  b(x,a,600,13.3,t-3.45,.94,0x593b3a)
 }
}
function lamp36(x,y,z){
 // Backplate, swan neck, unlit lamp behind glass and vented cap.
 const metal=0x28252a,patina=0x413e39,c=z+10.3
 ball(x,y-10,z+.95,6.9,9.1,2.9,metal)
 pole([x,y-10,z+1],[x,y-11,c],1.7,metal)
 pole([x,y-11,c],[x,y-5,c],1.55,metal)
 for(const [a,d,h] of [[-7.45,3,2],[-6.05,7,1.25],[-5.15,9,.7],[4,10,1],[7.5,4,1.3],[9.2,1.1,3]])cyl(x,y+a,c,d,h,d,metal)
 put('hood36',x,y+5.84,c,10,3,10,metal)
 ball(x,y+10,c,1.55,2.4,1.55,patina)
 for(const u of [-1,1])for(const v of [-1,1])b(x+3.15*u,y-.6,c+3.15*v,.54,9.5,.54,metal)
 put('pane36',x,y-.6,c,6.2,9.1,6.2,0xf0efce)
 cyl(x,y-3.9,c,2.7,2.7,2.7,patina)
 ball(x,y-.45,c,3.1,5.2,3.1,0xf9edd2)
}
// Full-depth returns. Hand lift, four linked timber sections and two
// bent steel tracks. The gathered fabric belongs in section three (#7).
function garageFace36(){
 const old=group, zinc=0x9fa3a0, shell=0xf4f1eb, rim=0x5a4142
 group='R36 fixed returns'
 for(const [a,e,base,top] of [[-3,218,0,168],[164,218,-46,0],[282,589,0,168],[282,634,-46,0],[218,282,96,168]]){
  b(882,(base+top)/2,(a+e)/2,7.4,top-base,e-a,shell)
  if(base<=0)b(882,base+4,(a+e)/2,9.45,8,e-a,white)
 }
 for(const [a,e,base] of [[585,638,-46],[832,885,-46],[638,832,102]]){
  b((a+e)/2,(base+168)/2,630,e-a,168-base,8.4,shell)
  if(base<0)b((a+e)/2,-42,630,e-a,8,11,white)
 }
 for(const sign of [-1,1]){
  const u=735+99*sign
  for(const [t,d,col] of [[0,6,white],[4,3.3,0xeee9dd],[6,1.35,0xd7d2c8]]){
   b(u,20,641+t,d,136,6,col)
   pole([u,87,641+t],[735+sign*82,105,641+t],d,col,true)
   b(735+41*sign,105,641+t,83,d,6,col)
  }
  b(735+96*sign,28,633,3,149,16,0xe0d9c9)
  b(735+94*sign,28,627,1.3,149,6,0x4c3437)
  b(883,25,250+31*sign,17,142,3.7,white)
  for(const off of [-1,1]){
   b(883+off*8,26,250+33*sign,3,148,5.8,white)
   b(883+off*8,98,250,3,6,72,white)
   b(883+off*9,27,250+36*sign,2,147,1.4,0xe5ded3)
  }
  for(const y of [-27,26,79])cyl(890.3,y,220.8,1.8,7,1.8,zinc)
 }
 b(884,96,250,16,3,62,white)
 b(887,-45.4,250,22,1.3,65,zinc)
 b(912,-47.25,250,47,2.9,75,0xc1b9a9)
 b(735,-45.6,631,193,1.4,17,0x968f7e)
 group='R36 service'
 const leaf=0xefe8d8
 // Half-light with glass, stops, recessed lower panels and both knobs.
 for(const s of [-1,1])b(888.5,25,250+25*s,3.25,139,8,leaf)
 for(const [y,h] of [[-10.75,67.5],[89.75,9.5]])b(888.5,y,250,3.25,h,42,leaf)
 b(888.5,54,250,.56,62,42,0xf0efce)
 for(const s of [-1,1]){
  for(const q of [-1,1]){
   b(888.5+s*1.63,54,250+q*21,1.35,66,2.45,white)
   b(888.5+s*1.63,54+31*q,250,1.35,2.45,42,white)
   b(888.5+s*.43,54,250+7*q,.9,61,1.23,white)
   b(888.5+s*.43,54+10*q,250,.9,1.23,42,white)
   b(888.5+1.7*s,-12,250+10.8*q,.32,50,18.4,0xc3bba9)
   b(888.5+2*s,-12,250+10.8*q,.6,48,16.3,leaf)
  }
  for(const y of [13,21])cyl(888.5+s*2,y,273,4.6,1,4.6,0xb09560,0,0,Math.PI/2)
  cyl(888.5+3.4*s,13,273,2.1,3,2.1,0x86724d,0,0,Math.PI/2)
  ball(888.5+5.6*s,13,273,4.3,4.9,4.9,0xb28a4e)
  b(888.5+2.6*s,21,273,.23,1.84,.45,iron)
 }
 group='R36 fixed tracks'
 for(const x of [636,834]){
  const side=x<735?-1:1
  for(const d of [-1.8,1.8]){
   const pt=t=>[x,86+(24+d)*Math.sin(t),597+(24+d)*Math.cos(t)]
   pole([x,-46,621+d],pt(0),.94,zinc,true)
   for(let i=0;i<15;i++)pole(pt(i*Math.PI/30),pt((i+1)*Math.PI/30),1,zinc,true)
   pole(pt(Math.PI/2),[x,110+d,430],.94,zinc,true)
  }
  b(x+side*1.2,20,621,1.3,132,4.3,0x737676)
  b(x+side*1.2,110,513,1.3,4.3,167,0x737676)
  for(const z of [445,563])b(x,115,z,2.2,10,4,zinc)
  for(const y of [-35,22,77])b(x+side*2,y,623,4,5,7,zinc)
 }
 for(let j=0;j<4;j++){
  group='R36 section '+j
  const y=-27.5+j*37
  b(735,y,621,192,36.7,3,0x4c3437)
  for(let i=0;i<4;i++){
   const x=664.5+i*47
   for(const s of [-1,1]){
    b(x,y,621+1.6*s,41.6,29.3,.45,s>0?0x352529:0xbab49d)
    if(j!==2)b(x,y,621+2*s,39.7,27.4,.61,s>0?0x57373b:0xddd5bf)
    else for(let n=0;n<26;n++){
     const t=Math.sin(n*1.9+3*i)
     b(x+(n-12.5)*1.49,y,621+(2.1+t*.28)*s,1.75,26,.52,
       s>0?[0xa1b0bc,0x8393a4,0xb7bfc4,0x95a5b2][(i+n)%4]:[0xe7e2d4,0xbebdb2,0xdad5c7][n%3],.31*t)
    }
    for(const q of [-1,1]){
     b(x+21.9*q,y,621+2.2*s,3.2,36.45,1.5,s>0?rim:zinc)
     b(x,y+16.35*q,621+2.2*s,41,3.3,1.5,s>0?rim:zinc)
    }
   }
  }
  for(const x of [644,688,735,782,826]){
   for(const s of [-1,1]){
    b(x,y+s*15.2,617.82,3.6,5.65,.7,zinc)
    for(const q of [-1,1])ball(x+q,y+s*14,617.31,.84,.48,.84,iron)
   }
   if(j)cyl(x,y-18.25,617.5,1.82,4.5,1.82,0x666869,0,0,Math.PI/2)
  }
  if(j===1){
   b(735,11,624.7,8,1.6,2.5,iron)
   ball(735,6,624,2.7,2.4,1.6,zinc)
  }
  if(j===0){
   b(735,-45.4,621,192,1.2,4,iron)
   for(const s of [-1,1]){
    for(const x of [728,742])b(x,-34,621+4*s,1.4,2,3,zinc)
    pole([728,-34,621+5*s],[742,-34,621+5*s],1.4,zinc)
   }
  }
 }
 // Cotton pull loop fixed near the lower stile. Gravity keeps it hanging.
 group='R36 loop'
 for(const s of [-1,1])pole([699,-9,616],[699+s*2.1,-35,616],.83,0xc8af87)
 pole([696.9,-35,616],[701.1,-35,616],2.14,0xb09265)
 b(699,-14,616,1.75,10.8,1.2,0xb89c73)
 group=old
}

function stoop36(){
 const wood=(x,y,z,w,h,d)=>put('stain36',x,y,z,w,h,d,stain36)
 const rail=(x,y,z,end,drop,w,d)=>{
  const delta=end-z
  put('stain36',x,y-drop/2,z+delta/2,w,Math.hypot(delta,drop),d,stain36,0,Math.PI/2+Math.atan2(drop,delta))
 }
 const paint=0x5f4140,mortar=0x968573
 b(294,-25,623,103,48,59,mortar)
 // Landing in running bond with a short soldier edge.
 for(let j=0;j<8;j++)for(let k=0;k<8;k++){
  const a=Math.max(242.5,242.5+14.72*k-7.36*(j%2)),e=Math.min(345.5,242.5+14.72*(k+1)-7.36*(j%2))
  if(e>a)fired36((a+e)/2,-1.29,597.2+7.35*j,e-a-.48,1.72,6.88,bricks[(j*5+k*7)%6])
 }
 for(let i=0;i<4;i++){
  const z=663+19*i,y=-11-i*10
  b(294,(y-49)/2,z,103,y+47,19,mortar)
  for(let j=0;j<12;j++){
   const x=294+(j-5.5)*8.57
   fired36(x,y-1.32,z,8.09,2.61,18.43,pick(bricks))
  }
  for(let j=0;j<17;j++){
   fired36(294+(j-8)*6.05,y+6.8,z-9.46,5.55,5.86,2.44,bricks[(j*7+i*3)%6])
   fired36(294+(j-8)*6.05,y+1.73,z-9.46,5.6,3.36,2.48,bricks[(j*5+i)%6])
  }
 }
 for(const x of [245,343]){
  for(const [z,y] of [[604,0],[650,0],[724,-40]]){
   wood(x,y+29,z,6.5,69,6.5)
   b(x,y+64,z,7.65,1.45,7.65,paint)
   for(const [h,w] of [[65.5,5.8],[66.45,4.6],[70.85,3],[72,2.3]])cyl(x,y+h,z,w,1,w,paint)
   ball(x,y+68.75,z,4.45,4.7,4.45,paint);ball(x,y+73,z,2.6,2.8,2.6,paint)
  }
  for(const y of [5,59]){
   rail(x,y,604,650,0,4.26,3.4);rail(x,y,650,724,40,4.26,3.4)
   if(y===59){rail(x,61,604,650,0,6.2,1.32);rail(x,61,650,724,40,6.2,1.32)}
  }
  for(let j=1;j<=4;j++)wood(x,32,604+j*9.2,2.66,52,2.66)
  for(let j=1;j<=7;j++)wood(x,32-j*5,650+j*9.25,2.66,52,2.66)
 }
 // Photo 7. Horizontal pole and drooping turquoise flower banner.
 b(211,157,596,6,9,3,0x5d5345)
 pole([211,157,596],[205,162,684],1.78,0xdab885)
 ball(205,162,684,2.75,2.75,2.75,0xb89159)
 sheet36('banner36',0x36b501,29,17,(u,v)=>{
  const z=624+54*u
  return [211-6*(z-596)/88-12*v+v*(4*Math.sin(10*u+1.5*v)+1.45*Math.sin(23*u-v)),
          157+(z-596)*5/88-69*v+v*v*1.41*Math.sin(9*u),z+v*(4+3*Math.cos(8*u)),u,1-v]
 },false)
}

 function masonry(l,r,z,base,top,holes=[]){
  for(let y=base,j=0;y<top;y+=4.6,j++){
   const h=Math.min(4.6,top-y)
   spans(l,r,y,h,holes,(a,e)=>{
    b((a+e)/2,y+h/2,z,e-a,h,2.58,0xd5bf9c)
    for(let k=a-j%2*7;k<e;k+=14){
     const u=Math.max(k,a),v=Math.min(k+14,e)
     if(v-u>.6)fired36((u+v)/2,y+h/2,z,Math.max(.1,v-u-.72),Math.max(.1,h-.63),3+rand()*.25,pick(bricks))
    }
   })
  }
 }
 function boards(l,r,z,lo,hi,holes=[],side=false,col=cream){
  for(let y=lo;y<hi;y+=9){
   const h=Math.min(9,hi-y)
   spans(l,r,y,h,holes,(a,e)=>{
    if(side)b(z,y+h/2,(a+e)/2,2.6,h+.2,e-a,col,0,0,z>0?.113:-.113)
    else b((a+e)/2,y+h/2,z,e-a,h+.2,2.6,col,0,z>0?-.113:.113)
   })
  }
 }
 function sash(x,z,w,y,h,shutters=true,side=false){
  const face=z>200?1:-1
  const strip=(a,f,v,l,d,t,c)=>side?b(z+face*f,v,x+a,d,t,l,c):b(x+a,v,z+face*f,l,t,d,c)
  for(const s of [-1,1]){
   strip(s*(w/2+2),2,y+h/2,6,6,h+8,white)
   if(shutters)shutter36(x+s*(w/2+16),y,h)
  }
  for(const k of [0,.5,1])strip(0,2,y+k*h,w+8,7,k===.5?3:5,white)
  if(shutters){strip(0,5.4,y+h/2,w-2,1.1,2.3,0x8b8377);return}
  for(const s of [-1,1])strip(s*w/6,1.5,y+h/2,1.1,2,h,white)
  for(const k of [1,2,4,5])strip(0,1.5,y+h*k/6,w,2,1,white)
  strip(0,3,y-4,w+14,10,4,white)
 }
 const front=[[130,63,42,141],[294,63,-1,141],[458,63,42,141]]
 masonry(-4,592,593,-48,169,front)
 masonry(588,887,635,-48,196,[[735,194,-49,104]])
 boards(-5,593,593,169,358,[[130,63,237,324],[294,49,237,324],[458,63,237,324]],false,0xe6dfd1)
 for(const x of [130,458]){sash(x,595,63,42,99);sash(x,595,63,237,87)}
 sash(294,595,49,237,87)
 boards(590,887,-6,171,203);boards(202,887,-6,0,171,[[306,68,69,141],[483,99,0,145],[837,43,94,141]])
 boards(-5,593,-6,170,358,[[213,49,278,324],[307,49,278,324],[448,59,237,324]])
 for(const [x,w,y,h] of [[306,68,69,72],[837,43,94,47],[213,49,278,46],[307,49,278,46],[448,59,237,87]])sash(x,-7,w,y,h,false)
 boards(-5,593,-6,0,357,[[199,85,237,324]],true);sash(199,-7,85,237,87,false,true)
 boards(-5,639,888,0,201,[[250,64,-48,99],[398,76,180,266]],true);boards(-5,593,593,171,357,[],true)
 for(const [x,z,w,d] of [[-3,294,9,598],[884,106,9,224],[884,462,9,360],[541,-2,682,9],[102,-48,118,8]]){
  b(x,-24,z,w,48,d,0x84604b)
 }
 for(const s of [-1,1])b(102+s*80,-24,-24,68,48,7,0x84604b,-s*.81)
 for(const x of [0,587,884])for(const z of [-6,x===884?636:594])b(x,85,z,9,172,9,white)
 function gable(l,r,back,front,eave,ridge,col,tiles,detail=false,fascia=white){
  const run=(front-back)/2,mid=back+run,rise=ridge-eave,angle=Math.atan2(rise,run),len=Math.hypot(rise,run)
  for(const x of [l===608?593:l,r]){
   for(let i=0;i<rise;i+=8){
    const h=detail?Math.min(8,rise-i):8,y=eave+i+h/2
    const d=detail?2*(run+6-(i+h/2+4)*run/rise):fascia===0xfafbfc?Math.max(2,2*run*(1-(i+h)/rise)):2*run*(1-i/rise)
    if(x===888&&eave+i<266)spans(mid-d/2,mid+d/2,eave+i,h,[[398,76,180,266]],(a,e)=>b(x,y,(a+e)/2,6,h+.1,e-a,col))
    else b(x,y,mid,6,h+.1,d,col)
   }
  }
  for(const s of [-1,1]){
   const p=mid+s*(run+15)
   b((l+r)/2,eave+rise/2-4,mid+s*(run/2+6),r-l+31,10,len+20,tiles,0,s*angle)
   if(detail)shingle36(l,r,eave,rise,mid,run,len,s,angle)
   b((l+r)/2,eave-15,p,r-l+34,12,7,fascia)
   for(const x of [l-16,r+16])b(x,eave+rise/2-7,mid+s*(run/2+6),6,15,len+22,fascia,0,s*angle)
  }
  b((l+r)/2,ridge+3,mid,r-l+34,7,13,tiles)
 }
 gable(-5,593,-6,594,362,497,cream,roof,true)
 // Shift the west rake and all overhangs back to the partition.
 gable(608,888,-6,636,201,350,cream,roof,true)
 sash(398,894,74,180,85,false,true)
 for(const [x,z,h] of [[7,605,343],[576,605,343],[877,648,162],[874,-20,162],[3,-20,343]]){
  cyl(x,h/2-14,z,6,h+38,6,white);pole([x,-33,z],[x,-41,z+Math.sign(z)*18],6,white)
 }
 b(557,444.5,447,54,181,72,0x915741)
 masonry(530,584,483,354,535);masonry(530,584,411,354,535)
 for(let j=0;j<40;j++)for(const x of [531,583])b(x,356+j*4.6,447,3,4.1,72,pick(bricks))
 b(557,537,447,61,6,80,0xa69a89);b(557,544,447,32,9,43,0x875441)
 // Garage face and side service door. Garage interior remains a study.
 b(588,72,613,7,235,47,cream);garageFace36()
 function lantern(x,y,z){
  b(x,y,z,11,22,11,0xffdea1)
  for(const i of [-5,5])for(const j of [-5,5])b(x+i,y,z+j,1.5,24,1.5,iron)
  b(x,y-12,z,14,3,14,iron);put('bough',x,y+16,z,23,12,23,iron);ball(x,y+23,z,4,6,4,iron)
 }
 for(const x of [246,342])lamp36(x,137,595)
 lamp36(612,114,637);lantern(901,79,297);lantern(416,118,-18)
 stoop36()
 for(const x of [245,343])solid(x,663,6,129)
 group='Ground'
 b(300,-54,-500,11000,12,10500,grass)
 b(500,-47,1515,8500,2,500,asphalt)
 // #4, #6 and #7. A single strip of concrete on the garage axis.
 // The grass generator consumes these same footprints, including the flare.
 const hard37=[]
 {
  group='R36 fixed lane'
  const cx=735,half=105,west=cx-half,east=cx+half
  const course=(l,r,n,s,h=-44.5)=>b((l+r)/2,(h-48)/2,(n+s)/2,r-l,h+48,s-n,slab)
  function bed(l,r,n,s){
   hard37.push([[l,n],[r,n],[r,s],[l,s]])
  }
  // Five pours with narrow filled expansion joints. The first bridges
  // the metal sill, the last runs into the curved apron.
  const cuts=[634,760.5,887.5,1014.5,1141.5,1198]
  for(let i=1;i<cuts.length;i++){
   const n=cuts[i-1],s=cuts[i]
   course(west,east,n+(i===1?0:.55),s-(i===5?0:.55))
   if(i<5)b(cx,-45.58,s,210,2,1.1,0x897d6f)
  }
  bed(west,east,634,1198)
  // Five walk sections from the bottom riser to the left edge of the drive.
  bed(254,west,729,799)
  for(let i=0;i<5;i++){
   const l=254+i*(west-254)/5,r=254+(i+1)*(west-254)/5
   course(l+(i?.45:0),r-(i===4?0:.45),729,799)
   if(i)b(l,-45.58,764,.9,2,70,0x928779)
  }
  // Paired landscape timbers at the foot of the shrubs in #7.
  bed(348,622,722,729)
  bed(615,622,660,722)
  for(const y of [-45.4,-40.2]){
   for(const [l,r] of [[348,484],[484.5,622]])b((l+r)/2,y,725.5,r-l,5.15,7,cedar)
   b(618.5,y,691,7,5.15,62,cedar)
  }
  for(const x of [354,476,492,616])cyl(x,-37.65,725.5,1.45,.45,1.45,iron)
  // The west trellis stands on earth now, so continue its feet to grade.
  for(const x of [590,596,614,620])cyl(x,-47,654,1,2.1,1,0xa5afb5)

  // #4 shows a dropped curb across the full opening. Round each corner
  // into the street and fall the final 12 units to the existing gutter.
  const L=[],R=[],pos=[]
  const quad=(a,b,c,d)=>pos.push(...a,...b,...c,...a,...c,...d)
  const base=([x,,z])=>[x,-48,z]
  function row(w,z,y){
   const l=[cx-w,y,z],r=[cx+w,y,z]
   if(L.length){
    const a=L.at(-1),b=R.at(-1)
    quad(a,l,r,b)
    quad(base(b),base(r),base(l),base(a))
    quad(a,base(a),base(l),l)
    quad(r,base(r),base(b),b)
   }
   L.push(l);R.push(r)
  }
  for(let i=0;i<=16;i++){
   const a=Math.PI*i/32
   row(half+56*(1-Math.cos(a)),1198+56*Math.sin(a),-44.5)
  }
  hard37.push([...R,...L.slice().reverse()].map(([x,,z])=>[x,z]))
  row(half+56,1266,-44.75)
  const g=shapes.apron37=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.computeVertexNormals()
  put('apron37',0,0,0,1,1,1,slab)
  const start=cx-half-56,end=cx+half+56
  course(-3750,start,1254,1266,-42)
  course(end,4750,1254,1266,-42)
  course(-3750,4750,1764,1776,-42)
  for(let x=-476;x<1770;x+=108)if(x<start||x>end)b(x,-42,1260,1,.38,12,0x908982)
  group='Ground'
 }
 b(484,-47,-73,222,2,145,soil)
 // A six foot privacy fence follows the tapered lot. Gate passages are left open.
 group='Cedar fence'
 const fenceLine=(x,z,u,v,gate=false)=>{
  const d=Math.hypot(u-x,v-z),a=-Math.atan2(v-z,u-x),n=Math.ceil(d/11)
  for(let i=0;i<n;i++){
   const t=(i+.5)/n
   b(x+(u-x)*t,14+rand()*2,z+(v-z)*t,d/n-.32,126,3,pick([0x8b7965,0x907965,0x9c8b79,0x827361]),a)
  }
  for(let i=0,k=Math.ceil(d/146);i<=k;i++)b(x+(u-x)*i/k,17,z+(v-z)*i/k,7,130,7,cedar)
  for(const h of [-18,55])b((x+u)/2,h,(z+v)/2,d,7,6,0x75604d,a)
  if(gate)pole([x,-18,z],[u,55,v],7,0x665140,true)
  for(let i=0;i<=n;i++)solid(x+(u-x)*i/n,z+(v-z)*i/n,10,10)
 }
 const boundary=[[0,72],[-24,72],[-113,72],[-24,-1320],[895,-2215],[1192,76],[1067,76],[892,76]]
 for(let i=2;i<6;i++)fenceLine(...boundary[i],...boundary[i+1])
 fenceLine(0,72,-24,72);fenceLine(-113,72,-107,-9,true);fenceLine(1067,76,1067,-88,true)
 group='Yellow shed'
 const yellow=0xe9ce83
 b(508,39,-1575,242,174,306,yellow)
 for(let x=391;x<631;x+=12)b(x,39,-1421,1,171,2,0xc5a969)
 for(let z=-1725;z<-1424;z+=12)for(const x of [386,630])b(x,39,z,2,170,1,0xc5a969)
 for(const z of [-1420,-1730])for(const x of [386,630])b(x,39,z,8,177,8,white)
 for(const z of [-1421,-1729])for(let i=0;i<10;i++)b(508,126+i*5,z,244-i*24,6,6,yellow)
 for(const s of [-1,1]){
  b(508+s*66,148,-1575,145,9,332,0x775443,0,0,-s*.39)
  b(508+s*66,145,-1407,147,10,6,white,0,0,-s*.39)
  b(508+s*45,30,-1416,7,155,7,white)
 }
 b(508,30,-1417,85,155,5,0xd6b569)
 for(let i=0;i<4;i++)b(508,-40+i*48,-1413,91,8,5,white)
 ball(542,23,-1408,6,6,6,iron);solid(508,-1575,250,320)
 // Vegetation. Unequal branches and layered crowns share instanced geometry.
 const greens=[0x355826,0x4c742c,0x65843e,0x365f31,0x799d43,0x537f39]
 function clump(x,y,z,w,h,d,c=pick(greens)){put('leaf',x,y,z,w,h,d,c,rand()*6,rand()*.35,rand()*.35)}
 const mature36=[],under36=[]
 function tree(x,z,h,r,pine=false,near=true){
  mature36.push({x,z,h,r,pine:!!pine,near})
  const top=h-48
  cyl(x,top*.39-24,z,r,top*.78+48,r,bark)
  if(near){
   solid(x,z,r*.8,r*.8);cyl(x,-48,z,r*3,1.9,r*2.7,soil)
   for(let i=0;i<11;i++){
    const a=i*.57
    pole([x+r*.42*Math.sin(a),-46,z+r*.42*Math.cos(a)],[x+r*.36*Math.sin(a),top*.57,z+r*.36*Math.cos(a)],r*.18,pick([0x655448,0x534638,0x453b33]))
   }
  }
  for(let j=0;j<(near?13:6);j++){
   const a=j*2.4+rand(),d=h*(pine?.13:.23)*(.5+rand()*.6),y=top*(.6+rand()*.32),u=x+d*Math.cos(a),v=z+d*Math.sin(a)
   pole([x,y*.71,z],[u,y,v],r*.32,bark)
   const w=h*(pine?.14:.26)
   clump(u,y,v,w,w*.84,w)
   if(near)for(let k=0;k<20;k++){
    const f=k*2.4
    put('leaf',u+w*.48*Math.cos(f),y+w*.26*Math.sin(k*4),v+w*.48*Math.sin(f),w*.22,w*.19,w*.21,greens[(j+k)%6])
   }
   if(near)for(let k=0;k<12;k++)clump(u+(rand()-.5)*w,y+(rand()-.5)*w*.8,v+(rand()-.5)*w,w*.47,w*.4,w*.45)
  }
 }
 group='Pines and shade trees'
 for(const [x,z,h,r,p] of [[63,771,775,43],[462,860,825,51],[950,701,650,32],[100,-373,880,36,1],[318,-529,940,37,1],[530,-463,967,44,1],[718,-715,1060,37,1],[885,-651,924,32,1],[384,-864,850,33,1],[158,-1052,702,25],[925,-1286,864,33,1],[807,-1702,884,27,1],[244,-1194,927,36,1]])tree(x,z,h,r,p)
 group='Woodland'
 for(let i=0;i<80;i++)tree(-250-rand()*1130,1200-rand()*3850,590+rand()*610,27+rand()*20,i%2,false)
 for(let i=0;i<37;i++)tree(1100+rand()*1540,-2210+rand()*2150,540+rand()*430,27,true,false)
 for(let i=0;i<35;i++)tree(-1750+rand()*4510,2600+rand()*405,620+rand()*330,31,false,false)
 group='Planting beds'
 const shrubs36=[]
 function shrub(x,z,w,h){
  shrubs36.push([x,z,w,h])
  for(let j=0;j<14;j++)clump(x+(rand()-.5)*w*.75,-48+h*(.26+rand()*.43),z+(rand()-.5)*w*.65,w*.55,h*.66,w*.52)
 }
 for(let z=130;z<1180;z+=66)shrub(-122,z,102,79)
 for(const x of [37,107,161,382,445,529])shrub(x,632,72,51+rand()*23)
 for(const [x,z] of [[252,-422],[130,-369],[68,-561],[753,-765],[838,-679],[968,-964]])shrub(x,z,100,74)
 for(let j=0;j<8;j++)put('bough',946+rand()*30,34+rand()*36,668+rand()*53,97,209,92,pick(greens))
 group='Superseded flowers'
 for(const x of [-79,18])b(x,-28,981,7,40,30,cedar)
 b(-30,-5,981,112,7,36,cedar);b(-30,15,965,112,26,5,cedar)
 cyl(435,-46,1163,261,4,149,soil)
 for(let j=0;j<56;j++){
  const x=326+rand()*220,z=1131+rand()*68,y=-29+rand()*39
  pole([x,-44,z],[x,y,z],1.5,0x46612b);clump(x,y-12,z,12,15,12)
  for(let i=0;i<5;i++)ball(x+4*Math.cos(i*1.257),y,z+4*Math.sin(i*1.257),6,5,7,x<395?0xdd442b:white)
  ball(x,y+2,z,4,4,4,0xf7c037)
 }
 group='Planting beds'
 b(493,-1,1196,8,94,8,white);b(493,40,1200,13,6,54,white)
 b(493,51,1200,20,19,43,0x345d4a);cyl(493,60,1200,20,43,20,0x345d4a,0,Math.PI/2)
 b(506,57,1202,3,3,23,0xb3241d);b(506,60,1212,3,7,7,0xb3241d)
 b(473,32,1203,22,19,44,white);group='R36 fixed address';b(473,32,1226,18,14,1,iron);solid(486,1200,30,42)
 // Block lettering on weathered red warning sign and mailbox.
 function letters(str,x,y,z,k,c,vertical=false){
  const font={'0':'75557','2':'71747','4':'55711','5':'74717',N:'57775',O:'75557',T:'72222',R:'65765',E:'74647',S:'74717',P:'75744',A:'25755',I:'72227',G:'74557',K:'55655',U:'55557'}
  ;[...str].forEach((ch,i)=>[...(font[ch]||'')].forEach((bits,j)=>{
   for(let q=0;q<3;q++)if(bits&(4>>q))b(x+k*((vertical?0:4*(i-(str.length-1)/2))+q-1),y-k*(j+(vertical?6*i:0)),z,k,k,1,c)
  }))
 }
 // Individually applied dark numerals, 3.2 in tall, on the 4½ in post.
// The top of the 2 is below the bottom of the knee even from street height.
{
 const paths=[
  [[-1.75,1.44],[-1.58,2.04],[-.94,2.53],[-.12,2.72],[.81,2.59],[1.47,2.05],[1.65,1.38],[1.47,.75],[1.06,.18],[-1.76,-2.64],[1.83,-2.64]],
  Array.from({length:25},(_,j)=>{
   const a=j*Math.PI/12
   const p=t=>Math.sign(t)*Math.abs(t)**.82
   return [1.73*p(Math.cos(a)),2.68*p(Math.sin(a))]
  }),
  [[1.13,-2.68],[1.13,2.65],[-1.97,-.96],[1.92,-.96]],
  [[1.55,2.62],[-1.23,2.62],[-1.57,.13],[-.85,.53],[.03,.66],[.95,.49],[1.55,-.04],[1.78,-.86],[1.61,-1.79],[.96,-2.45],[.13,-2.7],[-.66,-2.6],[-1.35,-2.16],[-1.67,-1.51]]
 ]
 for(const [i,pts] of paths.entries()){
  let prev
  for(const [dx,dy] of pts){
   const q=[493+dx,10.2-8.45*i+dy,1200.17]
   if(prev)pole(prev,q,.86,0x272927)
   ball(...q,.861,.861,.861,0x272927)
   prev=q
  }
 }
}

 group='Superseded flowers'
 b(530,139,-439,58,33,2,0xaf503a)
 letters('NO TRESPASSING',530,149,-437,1,ivory);letters('KEEP OUT',530,136,-437,1.45,ivory)
 for(let i=0;i<39;i++)ball(505+rand()*50,125+rand()*27,-436,1.8,2,1,0x50372c)
 group='Planting beds'
 const signFit36={width:.37,height:.42,depth:.4,z:-443}
 // The VW faces Columbo. The wagon faces west at the curb.
 // In local site units, +Z is the nose, +X is the driver's side. The slab is
 // 3 units thick and centered at -46. Keep this origin for both exports.
 function car({x,z,van,y:pavement}){
  group=van?'1985 Vanagon':'1989 Taurus wagon'
  if(van){
   solid(x,z+1,130,314)
   solid(x,z+107,150,8) // mirror housings
  }else{
   solid(x+6.5,z,336,132)
   solid(x-52,z,13,153)
  }
  const paint=van?0x795539:0x991e26,glass=0x9ab7bc,bright=0xa5afb5,
   tire=0x1c1b1b,black=0x131419,trim=0x333238,ridge=0x53545a,lens=0xbcd1d5,
   red=0xb61220,amber=0xe88423,cloth=van?0xc09b72:0x887873
  const halves=[-1,1],pi=Math.PI,sin=Math.sin,cos=Math.cos,lerp=(a,b,t)=>a+(b-a)*t
  const sample=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i))
  const box=(a,h,t,w,H,d,col,...angles)=>b(x+a,pavement+h,z+t,w,H,d,col,...angles)
  const oval=(a,h,t,w,H,d,col,...angles)=>ball(x+a,pavement+h,z+t,w,H,d,col,...angles)
  function rod(p,q,d,c,square){
   const world=([a,h,t])=>[x+a,pavement+h,z+t]
   pole(world(p),world(q),d,c,square)
  }
  // One indexed mesh per finish. Rows run from bottom to top. Explicitly
  // reverse reflected panels so Blender and Three see the same outer face.
  const meshes=new Map()
  function surface(c,rows,flip=false){
   if(!meshes.has(c))meshes.set(c,{v:[],f:[]})
   const {v,f}=meshes.get(c),base=v.length/3,n=rows[0].length
   for(const row of rows)for(const p of row)v.push(...p)
   for(let j=1;j<rows.length;j++)for(let i=1;i<n;i++){
    const k=base+(j-1)*n+i-1
    if(flip)f.push(k,k+n,k+1,k+1,k+n,k+n+1)
    else f.push(k,k+1,k+n,k+1,k+n+1,k+n)
   }
  }
  function grid(c,cols,rows,fn,flip){
   surface(c,sample(rows,v=>sample(cols,u=>fn(u,v))),flip)
  }
  function path(c,pts,d=.42,ref=[1,0,0]){
   const p=pts.map(a=>new T.Vector3(...a)),axis=new T.Vector3(...ref)
   surface(c,p.map((a,i)=>{
    const dir=p[Math.min(i+1,p.length-1)].clone().sub(p[Math.max(0,i-1)]).normalize()
    const v=dir.clone().cross(axis).normalize(),u=v.clone().cross(dir)
    return sample(6,t=>a.clone().addScaledVector(u,d*.5*cos(2*pi*t)).addScaledVector(v,d*.5*sin(2*pi*t)).toArray())
   }))
  }
  // Rounded rectangle with a matching set of samples on each concentric edge.
  function ring(l,r,b,t,radius,fn){
   const points=[]
   for(let i=0;i<4;i++){
    const a=(i-1)*pi/2,X=(i<2?r-radius:l+radius),Y=(i<1||i===3?b+radius:t-radius)
    for(let j=0;j<=4;j++)points.push(fn(X+radius*cos(a+j*pi/8),Y+radius*sin(a+j*pi/8)))
    for(let j=1;j<6;j++){
     const f=j/6
     if(i===0)points.push(fn(r,lerp(b+radius,t-radius,f)))
     if(i===1)points.push(fn(lerp(r-radius,l+radius,f),t))
     if(i===2)points.push(fn(l,lerp(t-radius,b+radius,f)))
     if(i===3)points.push(fn(lerp(l+radius,r-radius,f),b))
    }
   }
   return [...points,points[0]]
  }
  function profile(keys,h){
   for(let j=1;j<keys.length;j++)if(h<=keys[j][0]){
    const [y0,a]=keys[j-1],[y1,b]=keys[j]
    return lerp(a,b,(h-y0)/(y1-y0))
   }
   return keys[keys.length-1][1]
  }
  if(van){
  const sill=van?26:14,belt=van?87:61,rail=van?124:94,corner=van?4:7,bow=van?2:6
  const widths=van?
    [[26,59],[29,60.5],[40,62.1],[41,62.7],[42,62.7],[43,62.3],[53,62.5],[69,62.7],[70,62.9],[71,61.7],[75,61.7],[76,63],[78,63],[85,62.1],[87,61],[124,52]]:
    [[14,56],[16,58.5],[20,59],[27,61],[33,62.5],[40,63],[46,63],[49,62.8],[51,62.4],[54,62.2],[56,61.8],[58,61.4],[60,60.8],[61,60.5],[94,47.8]]
  const width=h=>profile(widths,h)
  // The Ford has a continuous sloping bonnet and a raised, square cargo
  // area. The VW front sheet rolls straight into the windscreen.
  const nose=h=>van?142-Math.max(0,h-76)*.71:
   profile([[14,142],[30,148],[40,147],[46,145],[49,143],[51,140],[54,131],[56,120],[58,106],[60,86],[61,72],[94,25]],h)
  const tail=h=>van?-142+Math.max(0,h-76)*.35:
   profile([[14,-144],[30,-151],[38,-151],[51,-150],[61,-148],[94,-127]],h)
  const end=(f,h)=>f>0?nose(h):tail(h)
  const side=(s,t,h,d=0)=>[s*(width(h)+d),h,t]
  // u goes from -1 to +1 across each end, then continues around the
  // quarter-circle at either corner. d offsets a trim piece out from the skin.
  function face(f,u,h,d=0){
   const k=Math.min(1,Math.abs(u)),a=Math.max(0,Math.abs(u)-1)*pi/2
   return [Math.sign(u)*(k*(width(h)-corner)+(corner+d)*sin(a)),h,
    end(f,h)+f*((corner+d)*cos(a)+bow*(1-k*k))]
  }
  const levels=widths.map(p=>p[0]).filter(h=>h<=belt)
  function sideLine(s,p,c=black,d=.42){
   const track=[p[0]]
   for(let j=1;j<p.length;j++){
    const [z0,y0]=p[j-1],[z1,y1]=p[j]
    for(const h of levels)if(h>y0&&h<y1)track.push([lerp(z0,z1,(h-y0)/(y1-y0)),h])
    track.push(p[j])
   }
   path(c,track.map(([u,h])=>side(s,u,h,.16)),d)
  }
  for(const f of halves){
   surface(paint,levels.map(h=>sample(12,u=>face(f,2*u-1,h))),f<0)
   for(const s of halves)surface(paint,[...levels,rail].map(h=>sample(6,u=>face(f,s*(1+u),h))),s*f<0)
  }
  const axles=van?[-91,80]:[-91,93],radius=van?22.3:21.5
  function opening(t){
   // Front Ford fender leaves the full circle exposed. The back skirt
   // conceals the tire's shoulder. VW openings have a flatter crown.
   if(van)return [[-30,26],[-28,35],[-26,43],[-24,47],[-21,50],[-16,52],[-10,53],[0,53.5],[10,53],[16,52],[21,50],[24,47],[26,43],[28,35],[30,26]]
   if(t<0)return [[-25.2,14],[-25,25],[-24,30],[-22,33],[-18,34],[0,34.5],[18,34],[22,33],[24,30],[25,25],[25.2,14]]
   return [[-25.2,14],...sample(20,u=>[-25*cos(pi*u),22+25*sin(pi*u)]),[25.2,14]]
  }
  for(const s of halves){
   // Connect successive wheel arch stations using all intervening waist
   // creases. The arch is an opening in the body with a recessed dark liner.
   const stations=[h=>[tail(h),sill]]
   for(const t of axles){
    const arch=opening(t).map(([u,h])=>[t+u,h])
    for(const p of arch)stations.push(()=>p)
    const outer=arch.map(([u,h])=>side(s,u,h))
    surface(black,[arch.map(([u,h])=>[s*39,h,u]),outer],s>0)
    const lip=(e,d)=>arch.map(([u,h],i)=>{
     const [a,b]=arch[Math.max(0,i-1)],[c,g]=arch[Math.min(i+1,arch.length-1)]
     const scale=e/Math.hypot(c-a,g-b)
     return side(s,u-scale*(g-b),h+scale*(c-a),d)
    })
    surface(paint,[lip(0,.16),lip(.45,1.15),lip(1.6,1.4),lip(van?3.3:3,.12)],s>0)
   }
   stations.push(h=>[nose(h),sill])
   const lines=stations.map(at=>{
    const low=at(sill)[1]
    return [low,...levels.filter(h=>h>low+.0001&&h<= (van?69:49))].map(h=>side(s,at(h)[0],h))
   })
   const {v,f}=meshes.get(paint)
   let start=v.length/3
   for(const p of lines[0])v.push(...p)
   for(let i=1;i<lines.length;i++){
    const left=lines[i-1],right=lines[i],mid=start+left.length
    for(const p of right)v.push(...p)
    for(let a=0,b=0;a<left.length-1||b<right.length-1;){
     const tri=[start+a,mid+b]
     if(b===right.length-1||a<left.length-1&&left[a+1][1]<right[b+1][1])tri.push(start+(++a))
     else tri.push(mid+(++b))
     f.push(...(s>0?tri.reverse():tri))
    }
    start=mid
   }
   surface(paint,levels.filter(h=>h>=(van?69:49)).map(h=>sample(12,u=>side(s,lerp(tail(h),nose(h),u),h))),s>0)
   const ends=[tail(sill),...axles.flatMap(t=>[t+opening(t)[0][0],t+opening(t).at(-1)[0]]),nose(sill)]
   for(let j=0;j<ends.length;j+=2)box(s*48,sill+.7,(ends[j]+ends[j+1])/2,21,2,ends[j+1]-ends[j],black)
  }
  box(0,sill+14,0,79,34,van?287:294,black)
  for(const t of axles)box(0,sill+24,t,80,25,55,black)
  box(0,van?54:47,van?0:-16,van?121:118,3,van?284:262,trim)

  // Glazing fits an actual open cabin. A painted reveal, a stepped gasket
  // and a thin return face the inside of each aperture.
  function panel(w,insets,map,flip,chrome=false){
   const [l,r,b,t]=insets,h=rail-belt
   const border=(inset,depth)=>ring(l+inset,w-r-inset,b+inset,h-t-inset,4-inset,
    (u,v)=>map(u/w,belt+v,depth))
   const outer=ring(0,w,0,h,.08,(u,v)=>map(u/w,belt+v,0))
   surface(paint,[outer,border(0,0)],flip)
   surface(cloth,[outer,border(0,-1)],!flip)
   surface(black,[border(0,-1),border(0,.28),border(.6,.52),border(1.45,.19),border(1.6,-.12)],flip)
   if(chrome)surface(bright,[border(.53,.56),border(.88,.56)],flip)
   const x0=l+1.55,x1=w-r-1.55,y0=b+1.55,y1=h-t-1.55,R=2.45
   const ys=[...sample(4,u=>y0+R*(1-cos(u*pi/2))),...sample(4,u=>y1-R*(1-sin(u*pi/2)))]
   surface(glass,ys.map(y=>{
    const dx=R-Math.sqrt(Math.max(0,R*R-Math.max(0,y0+R-y,y-y1+R)**2))
    return sample(12,u=>map(lerp(x0+dx,x1-dx,u)/w,belt+y,-.08))
   }),flip)
  }
  for(const f of halves)panel(2*(width(belt)-corner),van?[1,1,1.7,1.3]:[.9,.9,.65,1.4],
   (u,h,d)=>face(f,2*u-1,h,d),f<0,van)
  for(const s of halves){
   const edges=van?[tail,h=>-119+(h-belt)*.31,()=>-41,()=>48,nose]:
    [tail,h=>-63+(h-belt)*.12,h=>-6-(h-belt)*.21,nose]
   for(let j=van?1:0;j<edges.length-1;j++){
    const l=edges[j],r=edges[j+1],map=(u,h,d)=>side(s,lerp(l(h),r(h),u),h,d)
    panel(r(belt)-l(belt),van?[2.6,2.8,1.8,1.8]:[j?1.7:6,1.6,j?1.1:2.4,1.9],map,s>0,van)
   }
  }
  // Raised rain gutter and crowned roof. Match the bottom perimeter to
  // the last cabin row before rolling the rim up into the roof sheet.
  const rimRows=van?[[0,0],[.35,-1],[1.1,-1],[1.4,0],[3,1],[5,4],[6,9],[7,17],[7.8,30],[8,45]]:
   [[0,0],[1.4,.7],[2.8,2.5],[4.4,6],[5.5,14],[6.3,26],[6.5,42]]
  function roofRing([dy,inset]){
   const row=[]
   for(const f of [1,-1]){
    const scale=(width(rail)-inset)/width(rail)
    function pt(u){
     const [a,h,t]=face(f,u,rail)
     return [a*scale,h+dy,t-f*inset*.5]
    }
    row.push(...sample(6,u=>pt(f*(u-2))).slice(0,-1),...sample(12,u=>pt(f*(2*u-1))).slice(0,-1),...sample(6,u=>pt(f*(u+1))))
    const [a,h,t]=pt(f*2)
    row.push(...sample(10,u=>[a,h,lerp(t,end(-f,rail)+f*inset*.5,u)]).slice(1,-1))
   }
   return [...row,row[0]]
  }
  const rims=rimRows.map(roofRing)
  surface(paint,rims)
  surface(cloth,[rims[0],rims[4]],true)
  for(const [row,c,flip] of [[rims.at(-1),paint,false],[rims[4],cloth,true]]){
   const {v,f}=meshes.get(c),k=v.length/3
   v.push(0,row[0][1],0)
   for(const p of row)v.push(...p)
   for(let i=k+1;i<k+row.length;i++)f.push(k,flip?i+1:i,flip?i:i+1)
  }
  // Revolve a radial section around the axle. The tread rests on the
  // concrete, with just the shoulder rounding away on either side.
  for(const s of halves)for(const t of axles){
   const a=van?52:51,r=radius
   const wheel=(c,section,n=32)=>surface(c,section.map(([d,R])=>sample(n,u=>[s*(a+d),r+R*cos(2*pi*u),t+R*sin(2*pi*u)])),s<0)
   wheel(tire,[[-6,12],[-6.9,15],[-6.9,r-3],[-6,r-1],[-4.8,r],[-2.7,r],[-2.45,r-.48],[-2.2,r],
    [.5,r],[.75,r-.45],[1,r],[4.6,r],[5.7,r-.5],[6.5,r-1.8],[7,r-4],[7,15],[6.7,14],[6.7,12.5],[6.2,12]])
   wheel(trim,[[-6.1,12.3],[5.5,12.3],[6,12.6],[6.7,12.25],[5.75,11.7],[5.75,.04]])
   if(van){
    wheel(bright,[[5.8,9],[6.7,9],[7.8,8.4],[8.7,6],[9.2,3],[9.2,.05]])
    wheel(ridge,[[9.25,3],[9.32,2.65]])
    wheel(bright,[[6.77,12.7],[6.81,12.3]])
   }else{
    wheel(bright,[[6.3,13],[6.95,13],[7.2,12.5],[7.4,9],[7.75,4],[7.75,.04]])
    for(let j=0;j<10;j++){
     const p=(f,R)=>[s*(a+7.56),r+R*cos((j+f)*pi/5),t+R*sin((j+f)*pi/5)]
     surface(trim,[[p(.05,12.25),p(.87,11.65)],[p(.3,12),p(.77,10.2)]],s<0)
    }
    wheel(ridge,[[7.8,3.4],[7.81,3.2]])
   }
   if(s===1)box(0,r,t,96,7,7,black)
  }
  // Cabin. The driver's seat and wheel are on the east side. The VW head
  // restraints have the square opening visible in the front photograph.
  const driver=van?29:27,seat=van?78:20,seatH=van?61:42
  for(const s of halves){
   const a=s*driver
   box(a,seatH,seat,36,9,32,cloth)
   box(a,seatH+17,seat-16,31,31,7,cloth,0,-.21)
   for(const i of halves){
    oval(a+i*15,seatH+17,seat-16,5,31,8,cloth,0,-.21)
    box(a+i*5,seatH+33,seat-19,1,5,1,bright)
   }
   if(van){
    for(const i of halves){
     box(a+i*7.2,seatH+40,seat-20,4.3,12,5,cloth,0,-.14,i*.07)
     box(a,seatH+40+i*5,seat-20-i*.7,15,4.4,5,cloth,0,-.14)
    }
   }else box(a,seatH+39,seat-20,17.5,10,6,cloth,0,-.19)
   oval(a,seatH+32,seat-19,30,4,6,cloth)
   box(s*(width(belt)-2.6),belt-11,van?0:-33,2,20,van?261:191,cloth)
   box(s*(width(belt)-2.6),belt-1.8,van?0:-33,3,2.4,van?261:191,trim)
  }
  for(const t of van?[-16,-93]:[-48]){
   box(0,seatH-5,t,102,10,27,cloth)
   box(0,seatH+11,t-14,102,31,8,cloth,0,-.2)
   oval(0,seatH+26,t-17,112,5,9,cloth)
  }
  const dash=van?126:65
  box(0,belt-7,dash,111,10,17,trim)
  oval(driver,belt-2,dash-5,40,11,18,black)
  rod([driver,belt-14,dash],[driver,belt+1,dash-18],4,black)
  path(black,sample(28,u=>[driver+12*cos(2*pi*u),belt+1+8*sin(2*pi*u),dash-18+8*sin(2*pi*u)]),1.45,[0,1,-1])
  box(driver,belt+1,dash-18,24,3.4,2.3,trim)
  box(0,rail-6,nose(rail)-7,17,5,2,black)
  rod([0,rail-5,nose(rail)-7],[0,rail,nose(rail)],1.1,trim)
  for(const s of halves)box(s*26,rail-.3,nose(rail)-10,36,1.3,12,cloth)

  // Each wiper is seated on its own bowed pane, including the rear hatch.
  for(const f of halves)for(const u of f<0?[0]:[-.36,.58]){
   const a=f*u,blade=a-.32
   rod(face(f,a,belt+.25,1),face(f,blade,belt+5,1.8),.95,black)
   path(black,sample(7,v=>face(f,blade+.34-.75*v,belt+5.3+v,1.6)),.85,[0,0,1])
  }
  function plate(f,h,t){
   box(0,h,t,22,11.5,1.25,trim)
   box(0,h,t+.75*f,20.8,10.1,.42,0xe7e6d9)
   for(const a of halves)box(7*a,h+3.8,t+1.07*f,.61,.6,.4,ridge)
  }
  // Trim strips projected onto the curved end panels. The ends of a
  // stripe can also follow the sweep of a lamp or wrap the fender.
  function stripe(f,c,l,r,b,t,d,n=12){
   grid(c,n,2,(u,v)=>face(f,lerp(l,r,u),lerp(b,t,v),d),f*(r-l)<0)
  }
  function ovalBadge(f,y,t,a=0){
   for(const [d,w,h,c] of [[0,10,4,bright],[.38,9,3.2,0x183765]])oval(a,y,t+d*f,w,h,1.3,c)
   path(bright,[[-2.7,-.5],[-1.3,.6],[0,-.25],[1.3,.15],[2.7,.5]].map(([u,v])=>[a+u,y+v,t+f*1.14]),.35,[0,0,1])
  }
  // Small stamped hatch lettering. Read left to right when viewed from
  // the garage. The separate licence plates deliberately remain blank.
  function hatchName(word,x,y,size){
   const type={
    A:'062046 1333',E:'40000646 0343',G:'400006464323',K:'0006 400346',
    L:'000646',N:'06004640',O:'0006464000',R:'0600404303 2346',S:'400003434606',
    T:'0040 2026',U:'00064640',V:'002640',W:'0006234640'
   }
   for(let j=0;j<word.length;j++)for(const line of type[word[j]].split(' ')){
    for(let k=2;k<line.length;k+=2){
     const a=Number(line[k-2]),b=Number(line[k-1]),u=Number(line[k]),v=Number(line[k+1])
     const half=.64/Math.hypot(u-a,v-b)
     grid(bright,1,1,(f,g)=>{
      const h=y-size*(lerp(b,v,f)+(g-.5)*2*half*(u-a))
      const X=x-size*(6*j+lerp(a,u,f)-(g-.5)*2*half*(v-b))
      return face(-1,X/(width(h)-corner),h,.76)
     },true)
    }
   }
  }
  if(van){
   // Flat-faced twin grilles. The single round headlights sit within the
   // upper panel. They have separate reflector, lens and bright metal lip.
   for(const [scale,bottom,top,count] of [[1,55,74,9],[.735,39,50,6]]){
    const row=(e,d)=>ring(-57*scale+e,57*scale-e,bottom+e,top-e,2-e*.65,(a,h)=>face(1,a/57,h,d))
    surface(trim,[row(0,.06),row(.4,1.16),row(1.35,1.4)])
    surface(bright,[row(.58,1.24),row(.97,1.45)])
    stripe(1,black,-scale+.014,scale-.014,bottom+1,top-1,1)
    for(let j=1;j<count;j++){
     const h=lerp(bottom+1,top-1,j/count)
     stripe(1,trim,-.69,.69,h-.48,h+.4,1.76)
     stripe(1,ridge,-.69,.69,h+.26,h+.5,1.8)
    }
   }
   for(const s of halves){
    stripe(1,trim,s*.69,s*.705,56.1,73,1.85,1)
    const a=s*48
    for(const [R,t,c] of [[7.45,148.9,trim],[6.92,149.35,bright],[6.32,149.65,lens]]){
     surface(c,[[R,t-.5],[R,t],[R-.3,t+.26],[.04,t+.39]].map(([r,d])=>sample(28,u=>[a+r*cos(pi*2*u),64.3+r*sin(pi*2*u),d])))
    }
    for(let j=-4;j<=4;j++){
     const q=Math.sqrt(5.9**2-(1.35*j)**2)
     box(a+j*1.35,64.3,150.05,.15,2*q,.16,0xd6dce0)
    }
    stripe(1,trim,s*.938,s*1.89,40,50,.57,10)
    stripe(1,amber,s*.962,s*1.75,40.8,49.1,.99,10)
    for(let j=0;j<3;j++)stripe(1,0xf0a843,s*.975,s*1.7,42+2*j,42.4+2*j,1.15,10)
   }
   // V over W, lifted from the black centre disc.
   oval(0,64.3,150.3,10.1,10.1,1.1,black)
   path(bright,sample(32,u=>[4.65*cos(pi*2*u),64.3+4.65*sin(pi*2*u),151]),.85,[0,0,1])
   for(const s of halves){
    rod([2.12*s,68.4,151],[0,64.7,151],.88,bright,true)
    rod([4.1*s,66.4,151],[2.03*s,60.45,151],.97,bright,true)
    rod([2.03*s,60.45,151],[0,64,151],.91,bright,true)
   }
   for(const f of halves){
    // Formed bumpers with black rub strips and wrap-around corner blocks.
    const bumper=(c,b,t,d)=>surface(c,[[b,d-9],[b,d-1],[b+.6,d],[t-.6,d],[t,d-1],[t,d-9]].map(([h,D])=>sample(16,u=>[118*u-59,h,f*(D-2*(2*u-1)**2)])),f<0)
    bumper(bright,24.5,35.4,155.1)
    bumper(trim,27.5,31.8,155.8)
    for(const s of halves)box(60.5*s,30,f*146.9,7,10.7,15,trim)
   }
   plate(1,28,156.4)
   plate(-1,42,-149.4)
   stripe(-1,black,-1,1,48.7,49.2,.32)
   surface(paint,[[52.3,.08],[53,1],[55.4,1.15],[56,.08]].map(([h,d])=>sample(16,u=>face(-1,1.95*u-.975,h,d))),true)
   stripe(-1,black,-1,1,75.9,76.22,.35)
   hatchName('VOLKSWAGEN',55,59.1,.32)
   hatchName('VANAGON',-39,59.1,.39)
   // Fine rear-window heater lines, inset between the rubber returns.
   for(let j=0;j<10;j++){
    const y=92+3*j
    stripe(-1,0x675549,-.928,.928,y,y+.09,.09)
   }
   oval(0,54.5,-149,3.5,3.5,1.5,bright)
   for(const s of halves){
    stripe(-1,black,s*.59,s*.997,37,48.8,.73,6)
    stripe(-1,red,s*.604,s*.989,37.6,48,1.16,6)
    stripe(-1,lens,s*.73,s*.85,42.5,47.9,1.33,3)
    stripe(-1,amber,s*.85,s*.989,42.5,47.9,1.34,3)
    stripe(-1,trim,s*.61,s*.99,42.1,42.5,1.36,4)
    path(black,[...levels.filter(h=>h>=40),rail].map(h=>face(-1,s*1.11,h,.25)),.49,[0,0,1])
    const seam=pts=>sideLine(s,pts)
    seam([[48,26],[48,124]])
    seam([[110,26],[108,35],[103,47],[97,52],[80,54],[60,54],[48,57]])
    seam([[130,26],[131,42],[131,72],[130,86],[nose(rail)-2,124]])
    if(s<0){
     seam([[-41,26],[-41,43],[-41,69],[-41,75],[-41,87],[-41,124]])
     box(-62.35,73,-82,1,3,82,black)
     put('round',x-62.9,pavement+48.5,z+53,8.3,1.1,8.3,trim,0,0,pi/2)
    }
    for(const t of s<0?[57,36]:[57]){
     box(s*62.4,73.3,t,1.1,3.25,14,black)
     box(s*63.1,73.4,t,1.6,1.55,13,ridge)
     oval(s*64.2,73.3,t-5,.7,1.6,1.6,bright)
    }
    box(s*62.9,49,-119,1.2,4,9,red)
    // Louvered engine air intake, upper sliding pane and front vent divider.
    const louvre=(u,h,d)=>side(s,lerp(tail(h),-119+(h-belt)*.31,u),h,d)
    grid(paint,1,1,(u,v)=>louvre(u,lerp(belt,rail,v),0),s>0)
    grid(black,1,1,(u,v)=>louvre(.14+u*.61,91+29*v,.45),s>0)
    for(let j=0;j<12;j++)grid(ridge,1,1,(u,v)=>louvre(.14+u*.61,91.5+j*2.38+.46*v,.87+.6*v),s>0)
    for(const [t,c] of [[4,bright],[106,trim]])rod(side(s,t,89,.55),side(s,t,121,.55),1.28,c,true)
    rod(side(s,107,88),[s*70,92,107],2.7,trim)
    box(s*70,98.5,107,9,14.2,4.5,trim,s*.25)
    box(s*69.5,98.5,104.6,8.1,13,.8,bright,s*.25)
    rod(side(s,-125,124),side(s,107,124),1.2,trim,true)
   }
  }else{
   // First-generation Ford. No open grille between the lamps, just a
   // narrow intake below the bonnet and an oval on the body-colour insert.
   stripe(1,black,-1,1,49.2,50,.43)
   stripe(1,black,-1,1,35.4,37,.79)
   oval(0,42.7,160.45,18,7.6,1.5,0x5f151a)
   ovalBadge(1,42.7,161.4)
   for(const s of halves){
    const lamp=(c,a,b,depth,low=37.4,high=48.4)=>{
     grid(c,6,4,(u,v)=>face(1,s*(lerp(a,b,u)+.085*v),lerp(low,high,v),depth),s<0)
    }
    lamp(black,.372,1.67,.72,36.8,49)
    lamp(lens,.395,.668,1.18)
    lamp(0xd9dcda,.69,1.09,1.18)
    lamp(amber,1.1,1.6,1.26)
    for(let j=0;j<5;j++)lamp(0xc8ccca,.71,1.08,1.38,38+j*2,38.37+j*2)
    path(0x4b1017,sample(6,u=>face(1,s*(.77-.3*u),lerp(50,60,u),.41)),.37,[0,1,0])
   }
   // Broad moulded bumper covers turn the corners to meet the side strips.
   for(const f of halves){
    function wrap(c,rows){
     const line=([h,d])=>{
      const corner=s=>sample(7,u=>face(f,s*(1+u),h,d))
      return [side(-1,f*119,h,d),...corner(-1).reverse(),...sample(20,u=>face(f,2*u-1,h,d)).slice(1,-1),...corner(1),side(1,f*119,h,d)]
     }
     surface(c,rows.map(line),f<0)
    }
    wrap(f>0?0x898686:paint,[[15,.1],[16,2],[18,2.6],[20,2.6],[21,2.2],[26,2.8],[29,3],[30,3]])
    wrap(trim,[[27,3],[28,3.5],[31,3.5],[34,3.8],[35,3.45],[36,2.1],[36.2,0]])
    wrap(bright,[[29.45,3.59],[29.9,3.79],[30.8,3.8],[31.15,3.61]])
   }
   for(let j=0;j<3;j++)stripe(1,black,-.85,.85,18+1.53*j,18.92+1.53*j,3.2,16)
   plate(1,27,165.8)
   plate(-1,42,-168.4)
   stripe(-1,0x661821,-.52,.52,36,52,.57)
   surface(paint,[[50,.4],[50.4,1.85],[52.3,1.8],[53.2,.05]].map(([h,d])=>sample(12,u=>face(-1,1.08*u-.54,h,d))),true)
   hatchName('TAURUS',50,41.5,.39)
   oval(0,56,-162.9,2.8,2.8,1.2,bright)
   stripe(-1,trim,-.99,.99,59.6,61,.78)
   stripe(-1,red,-.17,.17,92.5,94,1.3,4)
   for(const s of halves){
    stripe(-1,0x65151d,s*.93,s*1.98,36.3,60.1,1.02)
    stripe(-1,red,s*.95,s*1.86,37,46.7,1.28)
    for(const h of [39,41.5])stripe(-1,lens,s*.98,s*1.74,h,h+1.91,1.52)
    stripe(-1,0x87171e,s*.96,s*1.86,47.5,59.4,1.23)
    rod(face(-1,s*.59,92,1.34),face(-1,s*.59,94,1.4),1.55,trim,true)
    box(63.4*s,41,-133,1.45,3.4,13,red)
    const line=(pts,c=0x481018,d=.48)=>sideLine(s,pts,c,d)
    line([[64,15],[65,27],[66,40],[67,50],[70,61],[25,94]])
    line([[-2,15],[-3,31],[-4,44],[-6,61],[-13,94]])
    line([[-58,15],[-59,29],[-65,45],[-66,51],[-63,61],[-59,94]])
    line([[-147,53],[133,53]],0x631824,.62)
    line([[-63,60.5],[69,60.5]],bright,1.1)
    for(const t of [4,-55]){
     oval(63.1*s,46,t,1.35,5.7,13,0x681b20)
     box(s*64.1,47.6,t,2.1,3.15,13.2,trim)
    }
    for(const [a,b] of [[-65,-4],[-3,65]]){
     box(62.1*s,31.4,(a+b)/2,2,6.4,b-a,trim)
     box(63.25*s,30.3,(a+b)/2,.65,.93,b-a,bright)
    }
    // Rubber-footed rack with two bowed transverse bars.
    path(trim,[[44*s,95,-128],[44*s,96.7,-121],[44*s,97.2,-44],[44*s,96.5,8],[44*s,95,17]],3.65,[0,1,0])
    for(const t of [-103,-13])oval(s*44,99,t,4.1,7,14.3,trim)
    rod(side(s,57,62),[68*s,66,58],4.8,black)
    oval(67*s,66,58,16,8.1,9.2,black)
    oval(67*s,67.4,59.2,15.4,7.6,8.5,paint)
    oval(67*s,66,54.2,13.3,5.6,.85,bright)
   }
   for(const t of [-103,-13])path(trim,sample(10,u=>[44*(2*u-1),101+11*u*(1-u),t]),1.7,[0,0,1])
   ovalBadge(-1,39,-161.55,-41)
  }
  // Only the new parts get a new layer. Both export paths retain the old
  // vehicle identity and all the original axle centres and clearances.
  ;(()=>{
   const prior=group
   group='R36 loose cars'
   const uv=[],v=[],f=[]
   function sheet(slot,rows,flip=false){
    const n=rows[0].length
    for(let j=0;j<rows.length;j++)for(let i=0;i<n;i++){
     const [p,a,b]=rows[j][i],k=v.length/3
     v.push(...p)
     uv.push(.25+.5*(slot%2)+.245*a,.75-.5*(slot>>1)+.245*b)
     if(i&&j){
      if(flip)f.push(k-n-1,k-1,k-n,k-n,k-1,k)
      else f.push(k-n-1,k-n,k-1,k-n,k,k-1)
     }
    }
   }
   function lathe(slot,flip,section,at){
    sheet(slot,section.map(([r,h])=>sample(40,u=>{
     const a=r*cos(2*pi*u),b=r*sin(2*pi*u)
     return [at(a,b,h),a/section[0][0],b/section[0][0]]
    })),flip)
   }
   for(const s of halves){
    const cx=van?52:51
    for(const t of axles){
     const r=radius
     lathe(van?2:3,s<0,van?
      [[9,6.94],[8.3,8.22],[6,9.14],[3,9.64],[.01,9.8]]:
      [[12.85,7.34],[12.45,7.79],[10.2,7.97],[7.6,8.14],[3,8.22],[.01,8.23]],
      (a,b,d)=>[s*(cx+d),r+a,t+b])
     // Molded shoulder and bead relief. The slight grooves lie just
     // outside the tyre and finish before the ground contact patch.
     for(const R of [14.7,r-4.52]){
      path(0x393835,sample(40,u=>[s*(cx+7.02),r+R*cos(u*pi*2),t+R*sin(u*pi*2)]),.35)
     }
     for(let j=0;j<48;j++){
      const tread=(a,d,R)=>[s*(cx+d),r+R*cos(a),t+R*sin(a)]
      const a=j*pi/24
      rod(tread(a,6.97,r-3.6),tread(a+.028,5.75,r-.62),.42,0x242425,true)
     }
     if(van)for(let j=0;j<14;j++){
      const a=pi*j/7
      oval(s*(cx+5.88),r+10.46*cos(a),t+10.46*sin(a),.49,1.68,1.25,black)
     }
    }
    if(van){
     lathe(0,false,[[6.3,150.24],[5.5,150.63],[3,151],[.01,151.17]],(a,b,d)=>[s*48+a,64.3+b,d])
     for(const h of [41.2,43,44.8,46.6,48.4])for(let j=0;j<5;j++)
      oval(...face(1,s*(1+j*.158),h,1.21),.85,1,.85,j%2?0xcd6917:0xffbd45)
     // Folded van waist and rocker creases under the two doors.
     for(const [t,u,h,c] of [[-141,141,70,0x9c7e62],[-141,141,75.6,0x523825],
       [-141,-120,41,0x9c7e62],[-62,52,41,0x9c7e62],[109,141,41,0x9c7e62],[-61,50,26.1,trim]]){
      rod(side(s,t,h,.18),side(s,u,h,.18),.53,c,true)
     }
     rod(side(s,48,112,-1.6),[s*47,69,67],2.25,trim,true)
     oval(...face(1,s*.74,85.4,.68),1.6,1.5,1.75,black)
     for(let i=0;i<3;i++){
      const p=face(-1,s*(.621+i*.123),39.95,1.46)
      box(...p,6.25,3.9,.33,i===1?0xd62b36:0x7d121a,s*.048)
     }
    }else{
     // Keep the diagonal edge of the Ford headlamp, divided into the
     // lower-contrast inboard lens and the wider outboard lamp.
     for(const [l,h] of [[.395,.668],[.69,1.085]]){
      sheet(1,sample(7,w=>sample(9,u=>{
       const p=face(1,s*(lerp(l,h,u)+.085*w),lerp(37.37,48.4,w),1.69+.63*sin(u*pi)*sin(w*pi))
       return [p,2*u-1,2*w-1]
      })),s<0)
     }
     for(let i=0;i<6;i++){
      const a=1.12+i*.078
      rod(face(1,s*a,38,1.53),face(1,s*(a+.08),47.8,1.57),.38,i%2?0xe19121:0xffbf48,true)
     }
     // Rear hatch seam, rounded outer hinges, inset chrome door lock.
     path(0x471219,sample(10,u=>face(-1,.93*s,36.6+u*24,.49)),.54,[0,0,1])
     oval(...face(-1,s*.59,92,1.87),2.1,2.3,1.4,black)
     for(const t of [4,-55]){
      oval(s*65.22,47.45,t-4.5,.41,1.67,1.67,bright)
      box(s*65.46,47.45,t-4.5,.15,.92,.22,black)
     }
     for(const [a,b] of [[-64,-5],[-2,64]]){
      rod(side(s,a,17,.56),side(s,b,17,.56),1.16,0x6f1620)
     }
     for(const h of [39,41.5])for(let j=0;j<8;j++){
      const a=s*(1+j*.093)
      rod(face(-1,a,h,1.61),face(-1,a,h+1.88,1.61),.33,ridge,true)
     }
    }
   }
   if(van){
    for(const s of halves)for(let i=1;i<=4;i++){
     const a=s*i*.145
     rod(face(1,a,56.2,1.32),face(1,a,72.8,1.32),.48,trim,true)
    }
    // Thin antenna seated in the driver's front corner.
    const foot=face(1,1.27,81,.26)
    rod(foot,[foot[0]+.5,126,foot[2]-5],.32,ridge)
    oval(...foot,1.48,2.52,1.44,black)
    box(0,17.1,-145,85,3.8,4.3,trim)
    for(const s of halves)box(38*s,20,-143,3.2,11.4,6.5,ridge)
   }
   for(const f of halves){
    const y=f===1?(van?28:27):42,t=f===1?(van?156.4:165.8):(van?-149.4:-168.4)
    for(const s of halves){
     box(0,y+4.78*s,t+f*1.04,20.3,.34,.27,ridge)
     box(10*s,y,t+f*1.04,.34,9.53,.27,ridge)
    }
   }
   const g=new T.BufferGeometry(),kind='details36'+(van?'vw':'ford')
   g.setAttribute('position',new T.Float32BufferAttribute(v,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   g.setIndex(f);g.computeVertexNormals()
   shapes[kind]=g
   put(kind,x,pavement,z,1,1,1,0x36bb01)
   group=prior
  })()
  }else{
  // The axle line, slab and positive scales are common to both exports.
  // Ford-only replacement at 21 site units per foot. Lengths are estimates
  // from the two unnumbered examples, measured relative to the wheelbase.
  group='R36 loose 1989 Taurus wagon'
  const {abs,max,min,sqrt,atan2,hypot,exp}=Math, sq=a=>a*a
  const gap=0x380f17, rubber=0x202126, lip=0x54121e, grey=0x85858b
  const radius=22, axles=[-91,93], F=136, R=-154, sill=14, roof=94.5
  const clamp=(v,a=0,b=1)=>min(b,max(a,v))
  const range=(a,b,n)=>sample(n,u=>lerp(a,b,u))
  const unique=xs=>Array.from(new Set(xs)).sort((a,b)=>a-b)
  const span=(p,q,u)=>p.map((x,i)=>lerp(x,q[i],u))
  // Use a consistent tangent plane for the folded edges of mouldings,
  // lamp surrounds, mirror casings and the plate recess.
  function surround(col,rect,r,rows,at,flip=false){
   const [l,rgt,b,t]=rect
   surface(col,rows.map(([e,d])=>ring(l+e,rgt-e,b+e,t-e,max(.05,r-e),(u,v)=>at(u,v,d))),flip)
  }
  function disc(col,x0,y0,w,h,rows,at,flip=false,n=24){
   surface(col,rows.map(([k,d])=>sample(n,u=>at(x0+k*w*cos(2*pi*u),y0+k*h*sin(2*pi*u),d))),flip)
  }
  // One glazed instrument atlas and a separate mesh for each solid finish.
  const atlas={v:[],f:[],uv:[]}
  function optic(rows,flip){
   const {v,f,uv}=atlas,n=rows[0].length
   for(let j=0;j<rows.length;j++)for(let i=0;i<n;i++){
    const k=v.length/3,[p,u,w]=rows[j][i]
    v.push(...p);uv.push(.505+.49*u,.505+.49*w)
    if(i&&j){
     if(flip)f.push(k-n-1,k-1,k-n,k-n,k-1,k)
     else f.push(k-n-1,k-n,k-1,k-n,k,k-1)
    }
   }
  }
  // Broad door crown, inset waist and a gentle taper towards each bumper.
  const section=[[14,55],[14.8,56.8],[16.6,57.6],[19,58.3],[20,58.5],
   [20.7,58.2],[21.6,58.7],[25,59.8],[30,61.5],[34,62.25],[38,62.8],
   [42,63.05],[46,62.99],[49,62.71],[51,62.42],[54,61.98],[57,61.4],[61,60.6],[64,59.8]]
  const width=(t,h)=>profile(section,h)-1.68*sq(t/154)-
   .86*sq(max(0,(t-65)/71))+.48*exp(-sq((t-93)/29))
  const seam=t=>53.7-.013*t-1.48*sq(max(0,t/137))
  const belt=t=>62.25-.007*t+.36*cos((t+65)*.023)
  const side=(s,t,h,d=0)=>[s*(width(t,h)+d),h,t]
  const endT=f=>f>0?F:R
  const across=unique([...range(-51,51,20),...range(51,67,10),...range(-67,-51,10)])
  function face(f,u,h,d=0){
   const t=endT(f),a=abs(u),k=min(1,a/51),theta=max(a-51,0)*pi/32
   const w=width(t,h),cr=f>0?10.4:9.6,bow=f>0?8.2:5.4
   const sweep=theta+.205*sin(theta*2)
   return [Math.sign(u)*(k*(w-cr)+(cr+d)*sin(sweep)),h,
    t+f*((cr+d)*cos(sweep)+bow*(1-k*k))]
  }
  const front=(a,h,d)=>face(1,a,h,d), rear=(a,h,d)=>face(-1,a,h,d)
  function ribbon(f,c,lo,hi,b,t,d,n=20){
   grid(c,n,1,(u,v)=>face(f,lerp(lo,hi,u),lerp(b,t,v),d),f*(hi-lo)<0)
  }
  // The skirt is cut across the rear tyre. Its trailing edge flows
  // directly into the bumper and leaves clearance for the wheel face.
  const arches=[
   [[-116,14],[-115.8,20],[-115,26],[-113.5,30.8],[-112,34.5],[-110,36.5],
    [-107,36.75],[-101,36.91],[-92,37],[-82,37.13],[-77,37.02],[-73.5,36.69],
    [-71.5,35.5],[-69.7,33.2],[-68,29],[-66.5,23],[-66,14]],
   [[66.3,14],[66.8,20],...sample(26,u=>[93-25.75*cos(u*pi),22.2+25.35*sin(u*pi)]),
    [119.2,20],[119.9,14]]
  ]
  const levels=section.map(([h])=>h).filter(h=>h<=49)
  for(const f of halves){
   const rows=[...levels,seam(endT(f))-.28,seam(endT(f))]
   surface(paint,rows.map(h=>across.map(a=>face(f,a,h))),f<0)
  }
  for(const s of halves){
   const stations=[[R,sill],[-143,sill],[-128,sill],...arches[0],
    ...[-60,-53,-45,-37,-29,-22,-15,-7,0,10,20,30,40,50,60].map(a=>[a,sill]),
    ...arches[1],[126,sill],[F,sill]]
   // Triangulate into the varying arch height without stretching a
   // single face from the rocker to the top of the wheel opening.
   const {v,f}=meshes.get(paint)
   const lines=stations.map(([t,h])=>[h,...levels.filter(y=>y>h+.01),seam(t)-.28,seam(t)]
    .map(y=>{v.push(...side(s,t,y));return [v.length/3-1,y]}))
   for(let i=1;i<lines.length;i++){
    const a=lines[i-1],b=lines[i]
    for(let j=0,k=0;j<a.length-1||k<b.length-1;){
     const m=[a[j][0],b[k][0]]
     if(k===b.length-1||j<a.length-1&&a[j+1][1]<b[k+1][1])m.push(a[++j][0])
     else m.push(b[++k][0])
     f.push(...(s>0?m.reverse():m))
    }
   }
   for(const arch of arches){
    const offset=(e,d)=>arch.map(([t,h],i)=>{
     const [a,b]=arch[max(0,i-1)],[c,g]=arch[min(i+1,arch.length-1)]
     const q=e/hypot(c-a,g-b)
     return side(s,t-q*(g-b),h+q*(c-a),d)
    })
    const inner=arch.map(([t,h])=>[s*39,h,t])
    surface(black,[inner,offset(0,-.35)],s>0)
    surface(rubber,[offset(.45,-1.1),offset(.1,.12)],s>0)
    surface(paint,[offset(0,.02),offset(.22,.7),offset(.64,1.19),offset(1.55,1.28),
     offset(2.95,.87),offset(4.5,-.12)],s>0)
   }
   for(const [a,b] of [[R,-116],[-66,66.3],[119.9,F]]){
    surface(paint,[0,1].map(q=>sample(7,u=>{
     const t=lerp(a,b,u)
     return [s*lerp(41,width(t,14),q),14,t]
    })),s>0)
   }
  }
  // The sill folds under the body. Wheel-well backs, lower splash
  // shields and muffler also read from beneath the rear bumper.
  box(0,27,-8,80,30,302,black)
  box(0,41,-6,109,17,125,rubber)
  box(0,43,-108,76,14,85,rubber)
  box(0,47,-39,110,4,216,trim)
  for(const t of axles){
   box(0,23.7,t,84,7,8,black)
   box(0,41.5,t,79.5,14,56,black)
   for(const s of halves){
    rod([s*34,13,t+10],[s*48,21,t],3.7,trim)
    rod([s*42,38,t],[s*45,21,t],3.5,black)
   }
  }
  for(const s of halves)box(s*32,12,-30,6.5,3.8,182,trim)
  box(0,13,94,46,7,45,rubber)
  box(21,13,-132,23,10,32,ridge)
  path(ridge,[[9,11,68],[12,10,15],[14,10,-55],[18,17,-91],[21,13,-120]],4)
  // The rear example shows a side exit just behind the driver's wheel.
  // Sweep from inside the muffler toward -Z, turning out to +X. Carry
  // the dark bore back around the same bend beneath the rolled edge.
  {
   const ovalRing=(x,z,a,r)=>sample(20,u=>{
    const d=1.18*r*cos(u*2*pi)
    return [x+d*cos(a),10.3+.8*r*sin(u*2*pi),z+d*sin(a)]
   })
   const bend=r=>sample(14,u=>{
    const a=pi*u/2
    return ovalRing(48-18*cos(a),-132-18*sin(a),a,r)
   })
   const tip=(x,r)=>ovalRing(x,-150,pi/2,r)
   surface(ridge,[...bend(2),tip(56.8,2),tip(57,1.94),tip(57,1.78)],true)
   surface(black,[tip(57,1.78),tip(56.8,1.75),...bend(1.75).reverse()],true)
  }
  // A swept shoulder blends into a shallow, double-curved bonnet.
  const shoulder=(s,t,u,d=0)=>{
   const h=lerp(seam(t),belt(t),u)
   return side(s,t,h,d+.36*sin(pi*u))
  }
  const doorT=range(R,68,36)
  for(const s of halves){
   surface(paint,[0,.05,.28,.62,.9,1].map(v=>doorT.map(t=>shoulder(s,t,v))),s>0)
   const marks=range(R,F,48)
   surface(gap,[-.18,.18].map(e=>marks.map(t=>side(s,t,seam(t)+e,.21))),s>0)
   surface(lip,[-.49,-.18].map(e=>marks.map(t=>side(s,t,seam(t)+e,.17))),s>0)
  }
  const crown=(f,q,t,d=0)=>{
   const z=lerp(endT(f),f===1?68:R,t)
   const h0=seam(z),h1=belt(z)
   const h=f===1?h0+(h1-h0)*(1-.58*sq(1-t)-.42*(1-t))**.96:lerp(h0,h1,t)
   const s=Math.sign(q),k=abs(q), u=k*67
   // Match the exact corner at the rear. At the bonnet carry the crease
   // all the way to the cowl while easing the rolled sides above the lamps.
   if(f<0)return face(f,q*67,h,d)
   const r=face(1,u,seam(F)),e=side(1,z,h)
   const camber=1-sq(k),roll=1-k**10
   const x=lerp(r[0]/width(F,seam(F)),k,1-sq(1-t))
   const rise=(1.03*roll+.79*camber)*sin(pi*t)+.45*camber*t
   return [s*e[0]*x,h+rise+d,z+(r[2]-F)*sq(1-t)+t*10*camber]
  }
  const hood=(q,t,d=0)=>crown(1,q,t,d)
  const qs=across.map(u=>u/67), ts=range(0,1,18)
  surface(paint,ts.map(t=>qs.map(q=>hood(q,t))))
  surface(paint,[0,.17,.32,.6,.85,1].map(u=>qs.map(q=>crown(-1,q,u))),true)
  for(const s of halves){
   // Rolled fender side between the headlight tip and the A post.
   surface(paint,[0,.12,.55,.92,1].map(e=>ts.slice(1).map(q=>{
    const p=hood(s,q),t=p[2]
    return side(s,t,lerp(seam(t),p[1],e),.29*sin(pi*e)*q)
   })),s<0)
   const {v,f}=meshes.get(paint),n=v.length/3
   const p=hood(s,ts[1])
   v.push(...hood(s,0),...side(s,p[2],seam(p[2])),...p)
   f.push(n,s<0?n+2:n+1,s<0?n+1:n+2)
   path(gap,ts.map(t=>hood(.895*s,t,.12)),.39,[0,1,0])
  }
  path(gap,qs.map(q=>hood(q,.001,.16)),.52,[0,1,0])
  // Curved windscreen and hatch flow directly into the roof sheet.
  // The side glass uses the same stations as the painted posts.
  const A=v=>68-43.5*v-2.8*sin(v*pi)
  const B=v=>-7-6.2*v
  const C=v=>-74+13.8*v-1.2*sin(v*pi)
  const D=v=>R+23.5*v-4.7*sin(v*pi)
  const rail=t=>roof-1.75*sq((t+46)/90)
  function cabin(s,t,v,d=0){
   const h=lerp(belt(t),rail(t),v),w=lerp(width(t,belt(t)),47.6-.85*sq((t+51)/88),v)
   return [s*(w+1.78*sin(pi*v)+d),h,t]
  }
  function screen(f,q,v,d=0){
   const s=Math.sign(q),k=abs(q),t=f>0?A(v):D(v),edge=cabin(1,t,v)
   const camber=1-k*k
   const bow=f>0?lerp(10,9,v):lerp(5.9,8.2,v)
   const h=edge[1]+camber*lerp(f>0?.45:0,2.64,v)
   const z=t+f*camber*bow
   const p=[s*k*edge[0],h,z]
   if(f<0){
    const a=crown(-1,q,1)
    p[0]+=(a[0]-k*s*width(R,belt(R)))*sq(1-v)
    p[2]+=(a[2]-(R-camber*5.9))*sq(1-v)
   }
   return [p[0]+s*k*d*.36,p[1]+d*.27,p[2]+d*f]
  }
  // Rounded apertures with an inner cloth reveal, a black ceramic mask
  // and a separate recessed seal. The cargo pane gets a much softer
  // trailing radius and a thicker border than the two roll-down panes.
  function pane(w,rect,radii,depth,map,flip,cargo=false){
   const [l,r,b,t]=rect,[bl,br,tr,tl]=radii,H=32
   function rows(e,d){
    const low=b+e,high=H-t-e
    const a=max(.12,bl-e),c=max(.12,br-e),g=max(.12,tr-e),m=max(.12,tl-e)
    function ends(y){
     const cr=(u,v)=>u-sqrt(max(0,u*u-sq(max(0,u-v))))
     return [l+e+cr(a,y-low)+cr(m,high-y),w-r-e-cr(c,y-low)-cr(g,high-y)]
    }
    const ys=[...sample(5,u=>low+max(a,c)*(1-cos(pi*u/2))),
     ...range(low+max(a,c),high-max(m,g),5).slice(1,-1),
     ...sample(5,u=>high-max(m,g)*(1-sin(pi*u/2)))]
    return ys.map(y=>{
     const [left,right]=ends(y)
     return sample(w>90?24:14,u=>map(lerp(left,right,u)/w,y/H,d))
    })
   }
   const edges=arr=>[...arr[0].slice(0,-1),...arr.slice(0,-1).map(row=>row.at(-1)),
    ...arr.at(-1).slice(1).reverse(),...arr.slice(1).reverse().map(row=>row[0]),arr[0][0]]
   const outline=(e,d)=>edges(rows(e,d))
   const outer=rows(0,0).map((row,j,all)=>row.map((p,i)=>map(i/(row.length-1),j/(all.length-1),0)))
   surface(paint,[edges(outer),outline(0,.02)],flip)
   surface(cloth,[edges(outer),outline(.16,-.85)],!flip)
   surface(black,[outline(.16,-.85),outline(.05,.17),outline(.33,.38),
    outline(depth*.72,.28),outline(depth,-.06)],flip)
   if(cargo)surface(rubber,[outline(.35,.4),outline(.7,.37)],flip)
   surface(glass,rows(depth-.11,-.04),flip)
  }
  for(const f of halves){
   const map=(u,v,d)=>screen(f,2*u-1,v,d)
   pane(117,f>0?[2.1,2.1,.64,1.55]:[.58,.58,.3,1.45],
    f>0?[4.4,4.4,5.7,5.7]:[2,2,3.6,3.6],f>0?1.18:1.32,map,f<0)
  }
  for(const s of halves){
   const paneBetween=(a,b,rect,radii,depth,cargo=false)=>{
    const map=(u,v,d)=>cabin(s,lerp(a(v),b(v),u),v,d)
    pane(b(0)-a(0),rect,radii,depth,map,s>0,cargo)
   }
   paneBetween(D,C,[7.7,3.9,1.13,2.45],[5,4.5,4.1,8.9],1.68,true)
   paneBetween(C,B,[3.2,2.15,.9,1.68],[1.35,1.4,2.78,3.2],.83)
   paneBetween(B,A,[2.14,2.4,.9,1.68],[1.35,1.7,9.1,2.85],.86)
   for(const post of [B,C]){
    path(gap,sample(14,v=>cabin(s,post(v),v,.14)),.47)
   }
   // Bright trim turns down at the rear door. The quarter glass sits
   // directly in the body, with no continuation of the chrome.
   for(const [a,b] of [[C(0),B(0)-.32],[B(0)+.32,A(0)-5]]){
    surface(black,[-.74,1.13].map(e=>sample(12,u=>cabin(s,lerp(a,b,u),e/32,.38))),s>0)
    surface(bright,[-.24,.52].map(e=>sample(12,u=>cabin(s,lerp(a,b,u),e/32,.52))),s>0)
   }
  }
  function top(q,v){
   const p=span(screen(-1,q,1),screen(1,q,1),v)
   const t=lerp(D(1),A(1),v),k=abs(q)
   p[0]=cabin(Math.sign(q),t,1)[0]*k
   p[1]=rail(t)+2.64*(1-q*q)+(1.42*(1-k**14)+.57*(1-q*q))*sin(pi*v)**.64
   return p
  }
  const capT=unique([.008,.025,.972,.991,...range(0,1,18)])
  surface(paint,capT.map(v=>qs.map(q=>top(q,v))),true)
  surface(cloth,range(0,1,9).map(v=>sample(12,u=>{
   const p=top(2*u-1,v);p[1]-=.83;return p
  })))
  // Rubber channels hug the roof sheet. Feet and blades follow the same
  // curved transverse section, with a gap for a hand below each blade.
  for(const s of halves){
   const strip=(q,v,h)=>{const p=top(s*q,v);p[1]+=h;return p}
   for(const q of [.15,.32,.49,.66])path(trim,range(.09,.85,9).map(v=>strip(q,v,.14)),.54,[0,1,0])
   surface(rubber,[[.955,-.18],[.95,.99],[.928,1.63],[.887,1.88],[.861,1.65],[.852,.11]].map(([q,h])=>
    sample(20,u=>strip(q,.006+.914*u,h*clamp(min(u,1-u)*20)))),s>0)
   path(gap,sample(10,u=>top(s*(.97-.09*u),.05+.9*u)),.42,[0,1,0])
   for(const v of [.182,.775]){
    const p=strip(.89,v,1.66)
    const foot=(a,h,t)=>[p[0]+s*a,p[1]+h,p[2]+t]
    surface(trim,[[.85,-.47,7],[1.27,.43,6.8],[1.48,2.63,4.3],[1.42,4,2],[.05,4.7,.15]]
     .map(([w,h,l])=>sample(16,u=>foot(w*cos(2*pi*u)-h*.22,h,l*sin(2*pi*u)))),s>0)
    oval(...foot(1.36,1.85,.23),.52,1.2,1.2,ridge)
   }
  }
  for(const v of [.182,.775]){
   const p=top(.877,v)
   surface(trim,[[0,-1.25],[.53,-1.11],[.71,0],[.48,1.28],[-.4,1.32],[-.62,0],[-.42,-1.17],[0,-1.25]]
    .map(([e,d])=>sample(14,u=>[p[0]*(u*2-1),p[1]+5.68+e+8*u*(1-u),p[2]+d])),true)
  }
  // Tyres, recessed steel wheel, domed covers. The ten turbine slots
  // have separate walls, revealing the shadowed rim under the cover.
  for(const s of halves)for(const t of axles){
   const p=(a,r,d)=>[s*(51+d),radius+r*cos(a),t+r*sin(a)]
   const wheel=(c,section,n=44)=>surface(c,section.map(([d,r])=>sample(n,u=>p(2*pi*u,r,d))),s<0)
   wheel(tire,[[-6.3,12],[-7,14.5],[-7.07,17.4],[-6.4,20],[-5.6,21.43],[-4.7,22],
    [-2.7,22],[-2.45,21.5],[-2.16,22],[-.25,22],[0,21.45],[.28,22],[2.4,22],
    [2.68,21.51],[2.96,22],[4.82,22],[5.68,21.62],[6.5,20.55],[7.28,18.5],
    [7.5,16.3],[7.21,14.25],[6.82,13.3],[6.45,12.2]])
   wheel(rubber,[[7.34,18.4],[7.51,17.64],[7.49,17.31],[7.44,17.2]])
   wheel(black,[[7.26,14.8],[7.46,14.5],[7.42,14.28],[7.23,14.1]])
   wheel(black,[[-6.42,12.4],[5.58,12.7],[6.62,12.76],[6.96,12.4],[6.45,11.78],[6,.03]])
   for(let j=0;j<56;j++){
    const q=j*pi/28
    surface(black,[[18.97,7.19,0],[20.51,6.62,.019],[21.64,5.66,.044],[21.98,4.92,.052]]
     .map(([r,d,a])=>[p(q+a,r,d),p(q+a+.019,r,d)]),s>0)
   }
   wheel(bright,[[6.63,12.85],[7.21,13.03],[7.56,12.91],[7.6,12.59],[7.74,12.49]])
   const alloy=0xbcc0c4
   wheel(alloy,[[7.65,12.59],[7.96,12.25],[8.14,11.96]])
   wheel(alloy,[[8.7,8],[8.91,6.2],[9.07,3.6],[9.09,3.23],[9.01,3.05],[9.1,2.94],[9.17,.02]])
   wheel(ridge,[[9.1,3.18],[9.07,3.07]])
   for(let j=0;j<10;j++){
    const marks=sample(9,u=>{const a=(j+u)*pi/5
     return [a,lerp(11.82,8.95,u),1.09*sin(pi*u)**.77]})
    const row=(off,d)=>marks.map(([a,r,w])=>p(a,r+w*off,d+(12-r-w*off)*.146))
    surface(alloy,[row(1,8.02),row(.78,8.16),row(.55,8.2)],s<0)
    surface(black,[row(.55,8.2),row(-.5,8.24)],s<0)
    surface(alloy,[row(-.5,8.24),row(-.85,8.16),row(-1,8.01)],s<0)
    surface(alloy,[marks.map(([a])=>p(a,11.96,8.14)),row(1,8.02)],s<0)
    surface(alloy,[row(-1,8.01),marks.map(([a])=>p(a,8,8.7))],s<0)
   }
   for(let i=0;i<6;i++)box(s*60.19,22,t+1.42-i*.54,.15,.5-i*.018,.27,ridge)
  }
  // Side rub strips and shut lines, separated at each door. The front
  // key barrel sits beside the handle, above the shallow finger recess.
  for(const s of halves){
   const line=(points,d=.44,c=gap)=>path(c,points.map(([t,h])=>side(s,t,h,.22)),d)
   const joints=[
    [[63,14],[63.6,19],[64.4,30],[64.9,37],[65.5,46],[66.7,54],[68,belt(68)]],
    [[-3.1,14],[-3.2,19],[-3.7,27],[-4.8,37],[-5.9,50],[B(0),belt(B(0))]],
    [[-58.7,14],[-59.5,19],[-60,25],[-62.3,32],[-65.4,39],[-72.6,50],[-73.7,54],[C(0),belt(C(0))]]]
   for(const points of joints){
    const marks=points.map(([t,h])=>[h,t])
    line(unique([...section.map(([h])=>h).filter(h=>h<points.at(-1)[1]),...marks.map(p=>p[0])])
      .map(h=>[profile(marks,h),h]))
   }
   surface(paint,[[14,.2],[14.6,1.91],[16.3,2.47],[19.35,2.64],[20.1,2.43],
    [20.49,2.06],[20.8,1.14],[21.15,.18]].map(([h,d])=>
    sample(16,u=>side(s,lerp(-65,65.7,u),h,d))),s>0)
   for(const [t,sign] of [[-65,-1],[65.7,1]]){
    surface(paint,[[14,.21],[14.6,1.91],[16.3,2.47],[19.35,2.64],[20.1,2.43],[20.49,2.06],[20.8,1.14],[21.15,.18]].map(([h,d])=>
     [side(s,t,h,-.16),side(s,t,h,d)]),s*sign<0)
   }
   line([[-65,20.85],[-33,20.85],[0,20.85],[32,20.85],[65,20.85]],.49,lip)
   for(const [a,b] of [[-68.2,-4.5],[-3.8,64.4]]){
    function band(c,sec){
     surface(c,sec.map(([h,d])=>sample(8,u=>{
      const left=a< -50?a-(h-33)*.42:a
      return side(s,lerp(left,b,u),h,d)
     })),s>0)
    }
    band(rubber,[[29.32,.06],[29.69,1.41],[30.45,1.89],[34.76,1.84],[35.38,1.28],[35.6,.14]])
    band(trim,[[30.51,1.86],[34.56,1.91],[35.1,1.68]])
    band(bright,[[30.98,1.98],[31.24,2.1],[31.84,2.11],[32.04,2.01]])
   }
   for(const t of [3.45,-59.15]){
    const map=(a,h,d)=>side(s,t+a,h,d)
    disc(lip,0,48,6.4,3.05,[[1,.05],[.92,.19],[.69,.24],[.03,.23]],map,s>0)
    disc(gap,0,48.4,5.4,2.1,[[1,.18],[.82,.32],[.04,.35]],map,s>0)
    surround(black,[-6.55,6.55,48.2,51.52],1.08,[[0,.01],[.05,1.22],[.31,1.37],[.42,1.43]],map,s>0)
    surround(trim,[-6.26,6.26,48.45,51.48],.9,[[.06,1.41],[.23,1.73],[.73,1.81],[1.49,1.88]],map,s>0)
    if(t>0){
     disc(bright,-5.22,49.93,.73,.73,[[1,1.65],[.92,1.99],[.02,2.03]],map,s>0,12)
     box(s*(width(t-5.22,50)+2.1),49.93,t-5.22,.11,.72,.21,black)
    }
   }
   // Raised, rounded side marker in the rear quarter.
   const mark=(a,h,d)=>side(s,a,h,d)
   surround(lip,[-145.4,-133.9,39.73,43.34],.77,[[0,.12],[.43,.66]],mark,s>0)
   surround(red,[-145.3,-134,39.88,43.19],.64,[[.15,.67],[.53,.94],[1.6,.98]],mark,s>0)
   for(let j=0;j<13;j++)grid(0xce2631,1,1,(u,v)=>mark(-144.5+j*.77+.25*u,40.53+1.97*v,1),s>0)
   // The glass face wraps toward the driver's eye, with a black lower
   // lip, a red cap and a triangular mount ahead of the forward glass.
   surface(black,range(0,1,5).map(v=>sample(5,u=>{
    const q=v*.31
    return cabin(s,lerp(47+4.3*v,A(q)-2,u),q,.6)
   })),s>0)
   rod([s*58.1,64.55,54],[s*66.4,65.75,53.2],4.35,black)
   const mount=(a,h,d)=>[s*(68+a),67.53+h+.087*a,52.1+d+(.28*a)]
   const cover=(col,sec)=>surface(col,sec.map(([w,h,z,x,y])=>sample(26,u=>{
    const angle=2*pi*u
    return mount(x+w*cos(angle),y+h*sin(angle),z)
   })),s<0)
   cover(black,[[6.56,2.8,-2.63,0,-.32],[7.29,3.51,-2.56,0,-.31],
    [7.9,3.72,-1.91,0,-.18],[8.19,3.66,-.61,0,.03],[7.37,2.56,2.33,-.46,-.45],
    [4.84,1.66,4.14,-.93,-.49],[.04,.04,4.68,-1.08,-.64]])
   cover(bright,[[.03,.03,-2.64,0,-.27],[3.31,1.75,-2.62,0,-.28],[6.58,2.83,-2.51,0,-.32]])
   surface(paint,[[7.84,3.92,-1.56,-.15],[8.13,3.78,.08,.01],[7.61,3.41,1.91,-.19],
    [6.36,2.63,3.36,-.6],[4.32,1.75,4.38,-1],[.07,.04,4.93,-1.21]]
    .map(([w,h,z,k])=>sample(17,u=>mount(k+w*cos(u*pi),.34+h*sin(u*pi),z))),s<0)
  }
  // Formed bumpers follow the contours of the wheel openings and have
  // a continuous outer rub strip, inset bright strip and lower valance.
  for(const f of halves){
   function wrap(col,sec){
    surface(col,sec.map(([h,d])=>{
     const end=f>0?120.55-.117*max(h-22,0):-117.2+.35*max(h-22,0)
     const part=s=>sample(5,u=>side(s,lerp(end,endT(f),u),h,d*(.56+.44*u))).slice(0,-1)
     return [...part(-1),...across.map(a=>face(f,a,h,d)),...part(1).reverse()]
    }),f<0)
   }
   const bumper=f>0?grey:paint
   wrap(bumper,[[13.67,-1.15],[13.72,1.15],[14.8,2.85],[16.36,3.45],[18.18,3.45],[18.9,3.14],
    [19.53,3.35],[21.42,3.64],[22.31,3.22],[23.05,3.75],[24.25,3.99],[28.93,4.14],
    [29.84,4.01],[30.71,3.57]])
   wrap(f>0?ridge:lip,[[18.53,3.36],[19.06,3.48]])
   wrap(black,[[29.35,4.11],[29.97,4.43],[31.12,4.71],[34.3,4.63],[35.96,4.01],[36.65,2.16],[36.83,-.09]])
   wrap(trim,[[30.74,4.79],[34.4,4.69],[35.6,4.26],[36.21,3.62],[36.8,1.74]])
   wrap(bright,[[30.02,4.53],[30.37,4.85],[31.12,4.94],[31.43,4.8]])
   if(f>0){
    wrap(black,[[36.42,2.79],[37.1,1.72],[37.48,.48]])
    wrap(bright,[[28.96,4.2],[29.38,4.31]])
    for(const [b,t] of [[18.4,19.17],[20.25,20.97],[21.67,22.45]])ribbon(1,trim,-63,63,b,t,3.94,46)
    ribbon(1,black,-28,28,18.61,22.33,4.09,18)
    ribbon(1,ridge,-28,28,20.35,20.67,4.19,18)
   }else{
    // Deep horizontal step and ribbed top tread at the tailgate.
    for(const [c,sec] of [[rubber,[[29.9,4.93],[31.22,5.06],[32.3,5.17],[34.3,5.01],[35.44,4.7],[35.93,3.94],[36.63,1.1]]],
      [ridge,[[30.51,5.07],[30.95,5.13]]]]){
     surface(c,sec.map(([h,d])=>sample(26,u=>rear(lerp(-51,51,u),h,d))),true)
    }
    for(const [h,d] of [[35.53,4.73],[35.98,4.03],[36.32,3.12]])ribbon(-1,ridge,-49,49,h,h+.23,d)
   }
  }
  // Short grilleless nose. A thin return is visible above the painted
  // centre panel between the inboard reflectors, as in the front view.
  const hN=seam(F)
  ribbon(1,black,-55,55,hN-.94,hN-.18,.46,26)
  ribbon(1,black,-56,56,37.07,37.86,.69,26)
  surface(paint,[[37.66,.12],[38.27,.47],[43.4,.64],[47.86,.37],[hN-.81,.09]]
   .map(([h,d])=>sample(14,u=>front((2*u-1)*(20.73+.33*(h-37)),h,d))))
  for(const s of halves){
   const sweep=(a,h,d)=>front(s*(a+(h-37.65)*.366),h,d)
   const area=(c,a,b,low,high,d)=>grid(c,12,3,(u,v)=>sweep(lerp(a,b,u),lerp(low,high,v),d),s<0)
   area(black,19.8,59.76,37.19,hN-.41,.68)
   for(const [a,b] of [[20.52,34.42],[34.94,50.75]]){
    area(lens,a,b,37.78,hN-.96,.85)
    optic(sample(8,w=>sample(10,u=>[
     sweep(lerp(a,b,u),lerp(37.82,hN-1.01,w),1.08+.45*sin(u*pi)*sin(w*pi)),u,w])),s<0)
   }
   area(0xd6d0ba,50.86,53,37.81,hN-.98,1.09)
   area(amber,53.05,59.05,37.78,hN-.97,1.18)
   for(let i=0;i<8;i++){
    const a=53.21+i*.72
    area(i%2?0xf5ae38:0xcb6c13,a,a+.27,38,hN-1.12,1.27)
   }
   for(const h of [39.36,41.16,45.7,48.1])area(0xffc965,53.22,58.78,h,h+.23,1.33)
   for(const a of [34.56,51.4])area(trim,a,a+.29,37.71,hN-1,.95)
   // Outer edge of the bonnet and its rolled shut line.
   path(gap,sample(9,u=>front(s*lerp(24,61,u),hN-.35,.42)),.35,[0,1,0])
  }
  // Recess and enamelled Ford ovals with bright perimeter and script.
  function badge(f,x,h,k,d){
   const map=(a,b,q)=>face(f,x+f*a*k,h+b*k,q+d)
   disc(bright,0,0,4.67,1.96,[[1,.04],[1,.34],[.91,.5],[.85,.6]],map,false)
   disc(0x122e58,0,0,4.67,1.96,[[.89,.51],[.84,.59],[.44,.68],[.05,.7]],map,false)
   const letters=[
    [[-3.04,-.73],[-2.54,-.87],[-2.09,-.53],[-1.42,.94]],
    [[-3.06,.44],[-2.69,.91],[-2.09,1.05],[-.95,.83],[-.39,.97]],
    [[-2.33,.02],[-1.22,.05],[-1.13,.19]],
    [[-.25,.21],[-.83,.15],[-1.12,-.45],[-.85,-.77],[-.39,-.63],[-.08,.01],[.34,-.03],[.78,.21],[.24,-.75],[1.29,.16],[1.45,-.13]],
    [[2.54,.08],[2.13,.24],[1.59,-.24],[1.58,-.68],[1.9,-.77],[2.56,.09],[3.1,1.13],[2.17,-.64],[2.54,-.71],[3.01,-.37]]]
   for(const line of letters)path(0xdce0dc,line.map(([a,b])=>map(a,b,.776)),.19*k,[0,0,1])
  }
  disc(gap,0,43.5,8.3,3.63,[[1,.64],[.89,.91],[.52,.95],[.03,.95]],front)
  badge(1,0,43.45,1.02,1.05)
  // Separate upright tail lights and fluted reversing lamps. These
  // follow the rounded corners from the step pad to the bottom of glass.
  for(const s of halves){
   const lamp=(a,h,d)=>rear(s*(a+(h-49)*.034),h,d)
   const rect=(c,a,b,lo,hi,d)=>grid(c,9,3,(u,v)=>lamp(lerp(a,b,u),lerp(lo,hi,v),d),s>0)
   rect(gap,51.65,62.49,36.69,63.26,.32)
   rect(0x78101d,52.13,62.01,37.14,62.78,.71)
   rect(red,52.21,61.88,43.86,48.65,1.04)
   rect(0x59121d,52.14,61.85,49.19,62.64,1.08)
   for(const h of [38.39,41.05]){
    rect(lens,53.52,59.85,h,h+1.92,1.04)
    for(let j=0;j<12;j++){
     const q=53.61+.502*j
     rect(j%2?0x6d6767:bright,q,q+.18,h,h+1.9,1.16)
    }
   }
   for(let j=0;j<7;j++){
    const q=52.87+j*1.24
    rect(j%2?0x99121e:0xce1c27,q,q+.37,44.36,48.39,1.13)
   }
   path(gap,sample(12,u=>lamp(51.65,lerp(36.43,63.04,u),.45)),.51,[0,0,1])
  }
  ribbon(-1,gap,-54,54,62.69,63.06,.47)
  const hatch=(a,h,d)=>rear(a,h,d)
  surround(lip,[-23.4,23.4,36.46,51.68],1.52,[[0,.18],[.42,.91],[1.42,1.08],[2.2,.98]],hatch,true)
  ribbon(-1,0x691723,-21.35,21.35,37,50,.48)
  surface(paint,[[49.5,1.19],[49.77,2.08],[51.07,2],[51.65,1.56],[52.06,.18]]
   .map(([h,d])=>sample(20,u=>rear((2*u-1)*23,h,d))),true)
  disc(bright,0,56,1.12,1.38,[[1,.32],[.9,.79],[.02,.92]],rear,true)
  box(0,56,-170.04,.29,1.11,.69,black)
  badge(-1,-43.15,40.28,1,.57)
  // A small low-contrast embossed TAURUS name, read from the garage.
  const type={T:'0040 2026',A:'06014046 0333',U:'000516364540',R:'0600404303 2346',S:'400003434606'}
  for(let j=0;j<6;j++)for(const line of type['TAURUS'[j]].split(' ')){
   const q=[]
   for(let i=0;i<line.length;i+=2)q.push(rear(47-j*3.1-.58*Number(line[i]),41.67-.49*Number(line[i+1]),.55))
   path(ridge,q,.48,[0,0,1])
  }
  // Plates are intentionally blank. Include the screws and folded frame.
  for(const f of halves){
   const y=f>0?27.4:42.73,t=f>0?159.43:-170.04
   box(0,y,t,22.36,11.76,1.8,black)
   box(0,y,t+1.04*f,20.92,10.56,.44,0xe9e7dd)
   for(const s of halves){
    box(0,y+5.19*s,t+1.32*f,21.13,.4,.23,ridge)
    box(10.4*s,y,t+1.32*f,.38,10.4,.23,ridge)
    for(const h of [-4.17,4.17])oval(6.31*s,y+h,t+1.38*f,.64,.64,.38,trim)
   }
  }
  // Hinges and third brake lamp reach over the top of the liftgate.
  for(const s of halves){
   const foot=screen(-1,.684*s,.965,.87)
   rod(screen(-1,.684*s,.906,.89),foot,2.1,trim,true)
   rod(foot,top(.68*s,.042),1.96,trim,true)
   oval(...foot,2.23,1.89,1.76,black)
  }
  path(gap,sample(28,u=>{const p=top(1.72*u-.86,.066);p[1]+=.13;return p}),.42,[0,1,0])
  const centre=top(0,.019)
  oval(0,centre[1],centre[2],18.53,5.12,9.8,paint)
  oval(0,centre[1]+.96,centre[2]-3.65,14.95,2.59,2.04,red)
  for(const f of halves)for(const u of f>0?[-.19,.62]:[-.52]){
   const p=(a,v,d)=>screen(f,a,v,d)
   const x0=u-(f>0?.39:-.57),w=f>0?.71:.79,level=f>0?.086:.149
   oval(...p(u,.056,1.06),2.55,1.88,1.55,black)
   rod(p(u,.051,1.07),p(x0,level,1.56),.94,black)
   path(black,sample(14,v=>p(x0+w*(v-.5),level+.018*v,1.37)),.92,[0,0,1])
   path(ridge,sample(10,v=>p(x0+w*.67*(v-.5),level+.006+.022*v,1.76)),.47,[0,0,1])
  }
  // Cabin seen through the glass. The cargo area has no raised shelf
  // and has padded side panels and a dark carpet rather than a flat lid.
  const upholstery=0x695f60,inside=0x443e42
  box(0,48.56,-109,105,2.08,87,inside)
  box(0,64.63,-63,97,3.3,8.7,upholstery,0,-.11)
  box(0,51,-60,98,28,8,upholstery,0,-.16)
  box(0,40.7,-41,96,7.9,31,cloth)
  for(const s of halves){
   const x=s*27
   box(x,40.33,20,34,9.4,31,upholstery)
   box(x,54.67,3.52,31.8,35.19,7.35,upholstery,0,-.189)
   oval(x,71.44,.36,31.7,6.02,7.68,upholstery,0,-.18)
   for(const j of halves){
    oval(x+j*14,55.42,6.14,5.06,32.1,9.42,upholstery,0,-.21)
    box(x+j*5,74,-.74,.84,4.48,.84,bright)
   }
   box(x,78.3,-1.38,16.55,8.52,5.83,upholstery,0,-.187)
   oval(x,82.32,-2,16.44,3.71,5.74,upholstery)
   box(55.2*s,54.66,-39.56,3.91,14.08,213,inside)
   box(54.91*s,61.67,-39.56,4.19,1.45,210,trim)
   oval(s*46.1,48.1,-91.4,16.8,15.41,54.1,inside)
   box(s*26.6,91.72,21.24,33.33,1.61,12.73,cloth)
   // Rearward cargo belt and the door post interiors.
   rod([s*49,87,-69],[s*55,61,-92],1.9,cloth,true)
   rod([s*47,90,-13.15],[s*57,56,-7],2.34,inside,true)
  }
  box(0,56.25,61,106,11.71,25,inside)
  oval(27,60.84,55,39.45,10.55,21.44,trim)
  rod([27,49,59],[27,61,39],4.94,trim)
  path(black,sample(34,u=>[27+12.3*cos(pi*2*u),61+8.93*sin(pi*2*u),39+7.66*sin(pi*2*u)]),1.71,[0,1,-1])
  box(27,61,39,23.61,3.75,3.74,trim)
  box(27,61,39,9.27,7.46,4.12,inside,0,.55)
  box(0,87.43,28.43,16.45,4.78,1.62,trim)
  box(0,87.43,27.61,15.22,4.09,.51,bright)
  rod([0,88.2,28.9],[0,92,35],1.17,rubber)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(atlas.v,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(atlas.uv,2))
  g.setIndex(atlas.f);g.computeVertexNormals()
  shapes.taurusLens=g
  put('taurusLens',x,pavement,z,1,1,1,0x36bb01)
  }
  for(const [col,{v,f}] of meshes){
   const g=new T.BufferGeometry(),type=(van?'bus':'wagon')+col.toString(16)
   g.setAttribute('position',new T.Float32BufferAttribute(v,3))
   g.setIndex(f)
   g.computeVertexNormals()
   if(col===glass)g.userData.vehicleGlass=true
   shapes[type]=g
   put(type,x,pavement,z,1,1,1,col)
  }
  if(!van)group='1989 Taurus wagon'
 }
 for(const vehicle of parking37){
  car(vehicle)
  if(vehicle.van)continue
  const {x,z}=vehicle
  // Rotate the entire Ford, including primitive trim, indexed bodywork,
  // lamp atlas and exhaust. Local +Z becomes west, driver side faces south.
  const turn=new T.Matrix4().makeTranslation(x,0,z)
    .multiply(new T.Matrix4().makeRotationY(-Math.PI/2))
    .multiply(new T.Matrix4().makeTranslation(-x,0,-z))
  for(const batch of batches.values())if(batch.group==='R36 loose 1989 Taurus wagon'){
   for(const [,matrix] of batch.items)matrix.premultiply(turn)
  }
 }

 // Low plantings and a broken tree line beyond the outfield.
 group='Woodland'
 for(let i=0;i<25;i++)tree(-1800+i*182,-4550-rand()*280,550+rand()*385,29,false,false)
 group='Across Columbo'
 const eastTrim=0xfafbfc
 function neighbor(x,z,w,h,col,shingles=null,edge=white){
  const street=shingles?1:-1
  b(x,h/2-48,z,w,h,486,col)
  gable(x-w/2,x+w/2,z-243,z+243,h-48,h+88,col,shingles??0x63524c,false,edge)
  for(const side of [-1,1])for(const y of [42,211]){
   b(x+side*w*.31,y,z+street*245,78,93,4,pane)
   for(const s of [-1,1])b(x+side*w*.31+s*49,y,z+street*247,19,99,4,shingles?edge:iron)
   b(x+side*w*.31,y,z+street*248,80,3,3,edge)
   if(shingles)for(const t of [-1,1])b(x+side*w*.31,y+t*47,z+street*248,82,5,5,edge)
  }
  b(x,21,z+street*246,74,138,6,burg);b(x,102,z+street*275,175,12,88,shingles??0x665046)
  for(const s of [-1,1])cyl(x+s*72,25,z+street*305,10,146,10,edge)
  b(x+455,42,z,340,180,524,col);gable(x+285,x+625,z-262,z+262,132,255,col,shingles??0x69534b,false,edge)
  b(x+455,25,z+street*266,287,146,9,0x5e5147);
  const curb=street===1?1260-6:1770+6, garage=z+street*257.5
  const start=Math.min(curb,garage),end=Math.max(curb,garage)
  b(x+455,-46,(start+end)/2,335,3,end-start,slab)
  if(shingles){
   // The west gable faces the family yard. Return the siding around
   // the south corner toward the street and along the garage wall.
   const l=x-w/2,r=x+w/2
   const windows=[118,346].flatMap(u=>[42,211].map(v=>[u,77,v-49,v+49]))
   function lap(lo,hi,top,holes,place){
    for(let y=-48;y<top;y+=8){
     const height=Math.min(8,top-y)
     spans(lo,hi,y,height,holes,(a,b)=>place((a+b)/2,y+height/2,b-a,height+.16))
    }
   }
   lap(z-243,z+243,h-48,windows,(u,v,d,t)=>b(l-.7,v,u,2,t,d,col,0,0,-.12))
   const front=[...[-1,1].flatMap(s=>[42,211].map(y=>[x+s*w*.31,78,y-46.5,y+46.5])),[x,74,-48,90]].sort((a,b)=>a[0]-b[0])
   lap(l,r,h-48,front,(u,v,d,t)=>b(u,v,z+243.7,d,t,2,col,0,-.12))
   lap(x+285,x+625,132,[[x+455,287,-48,98]],(u,v,d,t)=>b(u,v,z+262.7,d,t,2,col,0,-.12))
   for(const s of [-1,1]){
    for(const a of [l+2,r-2])b(a,h/2-48,z+s*241,11,h,11,edge)
    for(const a of [x+287,x+623])b(a,42,z+s*260,11,180,11,edge)
    b(x+s*39,21,z+street*247,6,138,6,edge)
    b(x+455+s*146,25,z+street*267,7,146,9,edge)
   }
   // Recessed panels, overlapping rails, and the front stoop.
   b(x,92,z+street*247,84,6,6,edge)
   for(const y of [-23,11,45,79]){
    for(let c=-3;c<=3;c++){
     b(x+455+39*c,y,z+271,36,27,2,0x776960)
     b(x+455+39*c,y,z+272.1,30,21,1,0x67594e)
    }
   }
   for(const y of [-20,20,62])for(const a of [-16,16]){
    b(x+a,y,z+249.5,26,32,1,0x74473f)
    b(x+a,y,z+250.2,21,27,1,burg)
   }
   b(x+29,15,z+251,3,7,3,0xc8a467)
   b(x,-45,z+287,165,7,81,slab)
   b(x,-46,z+348,86,3,44,slab)
   b(x+165,-46,z+374,248,3,48,slab)
   b(x+455,101,z+street*267,299,7,9,edge)
  }
  for(const s of [-1,1])shrub(x+s*186,z+street*296,135,94)
 }
 neighbor(275,2300,613,326,0xdcd9ca);neighbor(-1150,2350,644,344,0xf2e6ca)
 neighbor(1680,232,603,336,0x9ccbee,0x24272c,eastTrim)
 for(let i=0;i<2*14*7;i++)rand() // former clumps, seven draws apiece
 group='Ballpark'
 b(130,-46,-2340,2590,4,231,0xb7a58c)
 b(357,41,-2630,529,178,318,0xa09075);b(357,212,-2630,533,172,320,0xe0d5ba)
 gable(87,627,-2795,-2465,298,386,cream,0x504845)
 for(const x of [196,358,520]){
  b(x,216,-2468,106,77,5,pane);b(x,216,-2464,4,77,5,white)
  b(x,45,-2467,118,71,7,iron);b(x,9,-2458,136,7,30,white)
 }
 b(357,108,-2434,574,9,94,0x466e75)
 for(const x of [101,611])cyl(x,26,-2401,9,148,9,iron)
 cyl(349,-46,-3665,1980,4,1800,0xbf8456)
 for(const s of [-1,1]){
  pole([349,-42,-2840],[349+s*1350,-42,-4190],6,white,true)
  b(349+s*675,-42,-3515,31,3,31,white,.78)
  for(let k=0;k<5;k++){
   b(349+s*(800+k*26),-20+k*13,-3020,23,7,340,slab)
   for(const t of [-130,130])b(349+s*(800+k*26),-34+k*6.5,-3020+t,5,28+k*13,5,iron)
  }
  cyl(349+s*1170,305,-3150,9,705,9,iron);b(349+s*1170,656,-3150,148,54,10,iron)
  for(let i=-2;i<=2;i++)ball(349+s*1170+27*i,657,-3142,22,22,10,white)
 }
 for(let i=-4;i<=4;i++)cyl(349+i*76,57,-2820,4,210,4,iron)
 for(let i=0;i<11;i++)b(349,-43+19*i,-2820,610,1.3,1.3,0x969a96)
 for(let i=-1;i<2;i++)b(349,-42,-2840-675*(1+i),33,5,33,white,.785)
 cyl(349,-41,-3510,144,7,144,0xd7a477)
  // Garage, in physical coordinates. Keep the approach from the stair open.
 group='Garage storage'
 const garageBlock=(x,z,w,d)=>siteSolids.push([x-w/2,z-d/2,x+w/2,z+d/2,true])
 const steel=0x969a96,red=0xae2720,tire=0x242421,card=[0xbd905a,0xc29c6f,0xa87c50,0xd1af7d]
 ;(()=>{
 // 21 units per foot. Work in clear footprints, leaving the middle of the bay
 // free all the way to the driveway. Keep subsequent scenery's seed stable.
 const oldSeed=seed
 shapes.kraft36=cube.clone()
 shapes.sheet36=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
 let count=0
 function cartons(x,z,w,d,n){
  let base=-46
  for(let j=0;j<n;j++){
   const h=20+rand()*10,a=rand()*.09-.045,u=x+rand()*1.6-.8,v=z+rand()*1.6-.8
   const c=pick(card),i=count++,cos=Math.cos(a),sin=Math.sin(a)
   function block(X,Y,Z,W,H,D,col){
    b(u+X*cos+Z*sin,base+Y,v-X*sin+Z*cos,W,H,D,col,a)
   }
   group='R36 loose kraft'
   put('kraft36',u,base+(h-.25)/2,v,w,h-.25,d,0x36b903,a)
   group='Garage storage'
   for(const k of [-1,1]){
    block(k*w*.251,h-.15,0,w*.491,.2,d-.34,c)
    block(0,h-4.3,k*(d/2+.065),5.52,8.76,.18,0xc9a46f)
    if(i%3!==2)block(0,h-9.82,k*(d/2+.11),8.7,1.75,.21,0x654936)
   }
   block(0,h-.04,0,5.52,.08,d+.28,0xcfac77)
   const side=x>760?-1:1
   if(i%3!==1){
    block(side*(w/2+.08),h*.62,1,.22,6.9,11.4,0xece4d3)
    for(let k=0;k<4;k++)block(side*(w/2+.215),h*.62+1.8-k*1.04,1,.09,.33,8-(i+k)%4,iron)
   }
   base+=h
  }
  garageBlock(x,z,w+4,d+4)
  return base
 }
 // Break up the wall of identical cartons. One open box holds worn LP sleeves.
 cartons(818,338,32,34,2)
 cartons(614,466,34,39,2)
 cartons(613,510,32,36,3)
 cartons(856,473,35,34,3)
 cartons(856,516,34,41,1)
 cartons(854,564,38,39,4)
 cartons(857,601,32,26,2)
 const y=cartons(665,416,34,39,1)
 const brown=0xa67d51
 b(665,y+.24,416,30,.48,33,brown)
 for(const s of [-1,1]){
  b(665+14.75*s,y+9,416,.5,18,33,brown)
  b(665,y+9,416+16.25*s,29,18,.5,0xc59967)
  b(665+16*s,y+15,416,.4,6.4,32,brown,0,0,.35*s)
 }
 const jackets=[0xe0d0b1,0x252c34,0x4e5341,0x782d2c,0xd19c48,0x356087]
 for(let j=0;j<31;j++)b(665,y+11.5,402+.88*j,22,22,.8,pick(jackets),0,.022+j*.002)
 // Tied papers, just off the bike wheels and the garden tools.
 for(const [x,z,n] of [[654,457,32],[699,441,19],[811,473,23],[848,306,36]]){
  for(let i=0;i<n;i++){
   const a=(rand()-.5)*.052,y=-45.56+i*.88
   b(x,y,z,25,.87,33,i%4?0xcac6b9:0xeee8d7,a)
   if(i===n-1){
    group='R36 loose news'
    put('sheet36',x,y+.46,z,25,1,33,0x36b904,a)
    group='Garage storage'
   }
  }
  const top=-45.8+n*.88
  for(const s of [-7,7]){
   pole([x+s,top,z-17],[x+s,top,z+17],.61,cedar)
   for(const t of [-17,17])pole([x+s,-46,z+t],[x+s,top,z+t],.61,cedar)
  }
  pole([x-13,top+.22,z],[x+13,top+.22,z],.69,cedar)
  for(const t of [-13,13])pole([x+t,-46,z],[x+t,top,z],.69,cedar)
  garageBlock(x,z,27,35)
 }
 seed=oldSeed
 for(let i=0;i<36*5+134;i++)rand()
 })()

 // Water heater, furnace, return plenum, valves and pipes.
 group='Garage utilities'
 cyl(852,7,203,43,106,43,0xdeddd1);cyl(852,60,203,44,4,44,steel)
 b(852,20,225,14,21,1,white);b(852,25,226,13,3,1,red)
 for(const s of [-1,1]){
  pole([852+s*11,62,203],[852+s*11,111,203],3,0xb07545)
  cyl(852+s*11,83,203,7,3,7,s<0?red:0x325881)
 }
 b(847,15,310,57,122,69,0x929690);b(847,96,310,48,43,54,steel)
 for(const y of [-16,43]){
  b(817,y,310,4,54,64,0x717974)
  for(let i=0;i<7;i++)b(814,y+i*3,310,1,1.5,46,iron)
 }
 b(814,27,310,2,8,19,white)
 siteSolids.push([598,389,642,434],[778,175,848,238])
 group='Garage storage'
 ;(()=>{
 // The earlier five paint cans consumed ten draws from the site seed.
 for(let i=0;i<10;i++)rand()
 // Stamped, shallow-radius panels used on the push mower and the shop bins.
 const silver=0xc5c9c5,rubber=0x272927,umber=0x61382b,ochre=0xefb039
 function shell(key,w,d,r,bevel=.38){
  const s=new T.Shape(),u=w/2-r,v=d/2-r
  s.moveTo(-u,-d/2)
  for(let i=0;i<4;i++){
   const a=Math.PI*(i-1)/2
   s.absarc(i===0||i===1?u:-u,i===1||i===2?v:-v,r,a,a+Math.PI/2,false)
  }
  s.closePath()
  const g=new T.ExtrudeGeometry(s,{depth:1-2*bevel,bevelEnabled:true,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel,curveSegments:3})
  shapes[key]=g.center().rotateX(-Math.PI/2)
 }
 const arc=(pts,t,c)=>pts.slice(1).forEach((p,i)=>pole(pts[i],p,t,c))
 const axle=(x,y,z,d,h,c)=>cyl(x,y,z,d,h,d,c,0,0,Math.PI/2)
 const band=(x,y,z,d,h,c)=>cyl(x,y,z,d,h,d,c)
 shell('deck36',36,48,7,.25)
 shell('tank36',17,11,2,.28)
 shell('can36',14,21,2.2,.22)
 shell('tote36',30,34,3,.14)
 // Mower points toward the steps. Both rear tires, the handle and the
 // folded chute sit inside this bay, away from the open path to the drive.
 const x=666,z=513
 const paint=0xa32c24,edge=0x79231b
 put('deck36',x,-35.8,z,1,5.6,1,edge)
 put('deck36',x,-33.1,z,1.008,2.6,1.008,paint)
 band(x,-31.1,z,38,3.2,paint)
 band(x,-29.4,z,29,1.2,edge)
 band(x,-27.6,z,23,3,rubber)
 for(const k of [-1,1]){
  const rear=k===1,y=rear?-37.5:-38.5,v=z+k*18,d=rear?17:15
  axle(x,y,v,1.85,43,steel)
  for(const s of [-1,1]){
   const u=x+s*21
   b(x+17*s,-35.5,v,1.8,8,7,edge)
   axle(u,y,v,d,5.2,tire)
   for(const j of [-1,0,1])axle(u+j*1.55,y,v,d+.08,.92,0x343633)
   axle(u+2.6*s,y,v,d*.73,.9,rubber)
   axle(u+3.05*s,y,v,d*.65,.95,0xdddbc9)
   axle(u+3.57*s,y,v,d*.47,.22,steel)
   axle(u+3.88*s,y,v,4.2,1.35,cream)
   axle(u+4.62*s,y,v,1.63,.8,iron)
   for(let i=0;i<6;i++){
    const a=i*Math.PI/3
    axle(u+3.72*s,y+Math.cos(a)*d*.177,v+Math.sin(a)*d*.177,1.28,.25,0x545552)
   }
  }
 }
 // Recoil screen, engine ribs, exhaust shield, filter, filler and primer.
 band(x,-21,z,21,10,iron)
 for(let n=0;n<5;n++)band(x,-25+n*1.8,z,22,.68,0x666865)
 band(x,-15.2,z,23,5.4,paint)
 band(x,-12.6,z,21,.95,edge)
 band(x,-11.8,z,17,1.12,tire)
 for(let i=-5;i<=5;i++)b(x,-11.15,z+i*1.36,Math.sqrt(240-i*i*7),.42,.48,steel)
 band(x,-10.77,z,7,.65,paint)
 b(x,-10.38,z,4.7,.16,1.47,white)
 put('tank36',x,-20.8,z+13,1,12,1,rubber)
 band(x+4,-14,z+13,5.2,2.5,iron)
 band(x+4,-12.55,z+13,6.2,1.8,tire)
 b(x+4,-11.51,z+13,4.4,.42,1.25,iron)
 b(x-11,-21,z-2,5,7.2,13,steel)
 for(let i=-3;i<=3;i++)b(x-13.55,-21,z-2+i*1.4,.27,4.65,.72,tire)
 b(x+11,-21,z-1,5.5,9,13,tire)
 axle(x+13.9,-21,z-4,3,.8,red)
 for(let i=0;i<3;i++)b(x+13.86,-19-2*i,z+1,.36,.55,5,iron)
 b(x,-24.9,z-11,11,5,2,steel)
 b(x,-24.7,z-12.1,8,2.2,.42,ochre)
 b(x,-24.7,z-12.4,6,.55,.28,iron)
 // Bent tubular handle with bail, adjustment knobs and control cable.
 for(const s of [-1,1]){
  const u=x+s*14
  b(u,-30,z+20,2.4,10,6,edge)
  arc([[u,-31,z+20],[u,-16,z+31],[x+s*17,12,z+62],[x+s*17,16,z+66],[x+s*14,18,z+68]],1.9,iron)
  axle(u+1.2*s,-29,z+20,3.5,2.2,silver)
  axle(x+16*s,-7,z+41,3.9,4.3,rubber)
  arc([[x+16*s,8,z+58],[x+s*14,18,z+63],[x+s*12,20,z+64]],1.18,red)
 }
 pole([x-14,18,z+68],[x+14,18,z+68],3.1,tire)
 pole([x-12,20,z+64],[x+12,20,z+64],1.25,red)
 arc([[x+11,-17,z+6],[x+18,-13,z+18],[x+20,-10,z+34],[x+18,-5,z+45],[x+16,8,z+58]],.65,tire)
 pole([x,-11,z+4],[x-15,-7,z+41],.53,cream)
 pole([x-18,-6,z+42],[x-11,-6,z+42],1.64,tire)
 garageBlock(x,z+1,53,56)
 garageBlock(x,z+49,42,43)
 // A molded red can in the space between mower and tools.
 put('can36',626,-35.5,559,1,21,1,red)
 put('can36',626,-34,559,1.02,1.2,1.01,edge)
 arc([[626,-26,557],[626,-21,558],[626,-20,566],[626,-25,567]],2.8,red)
 band(626,-24,552,5,3,iron)
 arc([[626,-23,552],[626,-19,552],[626,-16,547],[626,-16,544]],2.5,ochre)
 b(633.2,-30,558,.28,4,7,cream)
 garageBlock(626,557,16,28)
 // Wall rail, fan rake, shovel and a push broom. Keep heads apart.
 b(594.25,47,574,4.7,6,72,cedar)
 for(const v of [547,573,601]){
  for(const k of [-1,1])pole([596,47,v+k*2],[605,47,v+k*2],1.3,steel)
  pole([605,-23,v],[599,73,v],2.5,v===601?0xb48757:cedar)
  pole([605,-24,v],[604.3,-13,v],3.2,steel)
 }
 for(let i=-7;i<=7;i++)pole([605,-22,547],[608,-45.6,547+i*1.85],.74,0x41513e)
 pole([606,-35,540],[606,-35,554],1.5,iron)
 ball(606,-33,573,3.3,26,18,steel)
 b(606,-26,573,3.9,2.8,18,iron)
 b(606,-39,601,7,3,30,cedar)
 b(606,-43.25,601,6.5,5.5,29.7,umber)
 pole([605,-23,601],[606,-39,601],2.7,cedar)
 garageBlock(602,574,18,85)
 // Stacked early plastic storage tubs against the east wall.
 for(let i=0;i<2;i++){
  const u=812,v=516,y=-46+i*24,col=i?0x5e7576:0x344c68
  put('tote36',u,y+10.75,v,1,21.5,1,col)
  put('tote36',u,y+22.75,v,1.09,2.5,1.08,i?0xbdbdb3:0x8391a3)
  for(const k of [-1,1]){
   b(u+15*k,y+18,v,2,5,12,iron)
   b(u+16*k,y+19,v,1.4,2,11,steel)
  }
  b(u-15.2,y+10,v,.29,6.4,11,0xeee2c8)
  for(let j=0;j<2;j++)b(u-15.42,y+11-j*1.3,v,.23,.5,7-j,umber)
 }
 garageBlock(812,516,34,38)
 })()

 ;(()=>{
 // Family correction. A rail on the uncovered east wall, clear of the
 // service door. Colors, hangers and specific tool designs are estimates.
 const orange=0xd75e20,green=0x206358,alum=0xb6bcb9,coal=0x242323
 const line=(p,t,c)=>p.slice(1).forEach((v,i)=>pole(p[i],v,t,c))
 b(875.9,59,388,4.8,8,119,cedar)
 for(const v of [332,360,387,414,442])cyl(873.2,59,v,1.52,.7,1.52,steel,0,0,Math.PI/2)
 for(const [z,w] of [[346,7],[378,6],[409,6],[436,4]]){
  for(const s of [-w,w]){
   pole([874,59,z+s],[855,59,z+s],1.45,alum)
   pole([855,59,z+s],[854,63,z+s],1.5,red)
  }
 }
 // String trimmer with spool, skirt and loop grip.
 put('tank36',864,66,346,.84,13,1.6,orange)
 for(let n=0;n<4;n++)b(856.68,64+n*1.35,346,.6,.66,9,coal)
 b(864,73,346,11,2.5,12,cream)
 cyl(864,75,343,4.2,2.4,4.2,coal)
 pole([864,60,346],[864,-19,346],2.45,alum)
 pole([864,56,346],[864,43,346],3.56,coal)
 line([[864,36,346],[858,39,346],[853,38,346],[853,30,346],[858,29,346],[864,32,346]],1.95,coal)
 line([[864,-19,346],[862,-25,346],[858,-29,346],[857,-32,346]],2.45,alum)
 cyl(857,-32,346,8,4,8,orange)
 put('tank36',863,-34,346,.87,2.1,2.28,coal)
 cyl(857,-36,346,10,3.4,10,iron)
 cyl(857,-38.6,346,7,1.8,7,orange)
 // Chain saw, hanging bar down with a protective orange sleeve.
 put('tank36',864,50,378,.85,18,1.72,orange)
 put('tank36',856,49,378,.22,13,1.17,cream)
 for(let i=0;i<6;i++)b(854.1,45+i*1.55,378,.42,.58,8,iron)
 for(const s of [-1,1])cyl(861,56,378+s*9.5,4.1,1.9,4.1,coal,0,Math.PI/2)
 line([[864,57,371],[864,66,371],[864,69,374],[864,69,382],[864,66,385],[864,57,385]],2.6,coal)
 line([[866,44,368],[854,44,368],[852,45,372],[852,45,384],[854,44,388],[866,44,388]],2.35,coal)
 b(864,39,378,14,1.9,21,coal)
 put('tank36',864,25,378,.18,27,.81,orange)
 for(const s of [-1,1])b(862.4,25,378+s*2,.6,23,.55,0xe98949)
 // Hedge clipper, opposed teeth and loop handle.
 put('tank36',864,50,409,.74,19,1.18,green)
 line([[864,57,403],[864,68,403],[864,71,407],[864,71,413],[864,68,415],[864,57,415]],2.5,coal)
 line([[864,46,402],[855,46,402],[853,46,405],[853,46,413],[855,46,416],[864,46,416]],2.1,coal)
 b(864,40,409,15,2,17,iron)
 b(864,21,409,1.94,37,3.2,steel)
 for(let j=0;j<16;j++){
  b(864,4+j*2.1,409,1.3,1.1,7.5,alum)
  if(!(j%4))cyl(862.9,4+j*2.1,409,1.1,.8,1.1,iron,0,0,Math.PI/2)
 }
 // Coiled extension lead.
 shapes.lead36=new T.TorusGeometry(11,.66,5,28)
 for(let i=0;i<6;i++)put('lead36',869-i*1.8,49,436,1,1+.04*(i%3),1,0xdc6724,Math.PI/2)
 line([[860,40,430],[859,29,430],[859,23,432]],1.42,orange)
 b(859,21,432,2.8,5,3,coal)
 garageBlock(863,390,31,121)
 })()

 ;(()=>{
 const chrome=0xb5bcb9,black=0x222327,amber=0xe59f27
 const axle=(x,y,z,d,h,c)=>cyl(x,y,z,d,h,d,c,0,0,Math.PI/2)
 // Stagger the bars, pedals and kickstands. Leave the steps clear at z233.
 shapes.bikeWheel36=new T.TorusGeometry(20.5,1.5,8,32)
 shapes.bikeRim36=new T.TorusGeometry(18.83,.65,6,32)
 for(const [x,z,c] of [[692,294,0x2d5981],[712,352,red]]){
  for(const t of [-33,33]){
   const v=z+t
   put('bikeWheel36',x,-24,v,1,1,1,tire,Math.PI/2)
   put('bikeRim36',x,-24,v,1,1,1,chrome,Math.PI/2)
   axle(x,-24,v,3.25,6.7,steel)
   for(let n=0;n<18;n++){
    const a=n*Math.PI/9
    pole([x+(n%2?1.6:-1.6),-24,v],[x,-24+18.8*Math.cos(a),v+18.8*Math.sin(a)],.27,chrome)
   }
   b(x,-24,v+13,1.2,1.9,5,amber)
   for(const s of [-1,1]){
    const u=x+s*2.55
    pole([u,-24,v],[u,t<0?4:8,z+(t<0?-12:23)],1.63,c)
    if(t<0)pole([u,-24,v],[u,-26,z-3],1.4,c)
    axle(x+s*3.41,-24,v,2.34,1.15,iron)
   }
  }
  const bar=(a,h,b,k,d,col)=>pole([x,h,z+a],[x,k,z+b],d,col)
  bar(-3,-26,-13,8,2.8,c)
  bar(-3,-26,24,4,3.15,c)
  bar(-12,5,23,8,2.45,c)
  bar(25,2,22,12,3.8,c)
  bar(22,12,20,18,2.4,chrome)
  bar(20,18,24,19,2.3,chrome)
  bar(-13,8,-15,14,1.97,chrome)
  ball(x,14.6,z-16,9,4,13,black)
  ball(x,14.4,z-10,4,3,8,black)
  axle(x,19,z+24,1.75,28,chrome)
  axle(x,-26,z-3,6,8,steel)
  axle(x+3.6,-26,z-3,12,1.4,iron)
  axle(x+4.4,-26,z-3,8.7,.7,steel)
  axle(x+3.6,-24,z-33,6.3,1.8,iron)
  for(const s of [-1,1]){
   pole([x+3.6,-24+s*3,z-33],[x+3.6,-26+s*6,z-3],.72,black)
   pole([x+s*4.6,-26,z-3],[x+s*4.6,-26+s*6,z-3+s*8],1.24,chrome)
   b(x+s*7,-26+s*6,z-3+s*8,5.3,1.3,5.2,black)
   b(x+s*7,-26+s*6,z-5.7+s*8,4,.91,.5,amber)
   axle(x+s*10.9,19,z+24,2.49,6.4,black)
   pole([x+s*6,19,z+24],[x+s*11,17,z+27],1,iron)
   pole([x+s*6,19,z+24],[x+s*4,9,z+28],.52,black)
   pole([x+s*4,9,z+28],[x+s*2,2,z+24],.52,black)
  }
  pole([x-2,-25,z-8],[x-8,-45.6,z-15],1.26,iron)
  garageBlock(x,z,19,111)
  garageBlock(x,z+25,29,7)
 }
 // Shaped maple deck with a concave section, radial noses and rising kicks.
 // Build the laminate in curved strips so each ply follows the kicktails.
 const x=815,z=575,a=-.25
 function deck(key,lo,hi){
  const points=[],index=[]
  for(let j=0;j<=56;j++){
   const t=j-28,d=Math.abs(t),w=Math.sqrt(49-Math.max(0,d-21)**2)
   for(let k=0;k<=8;k++){
    const u=w*(k/4-1),h=.011*u*u+.036*Math.max(0,d-15)**2
    points.push(u,h+lo,t,u,h+hi,t)
    const n=points.length/3-2
    if(k&&j)index.push(n-20,n,n-2,n-20,n-18,n,n-19,n-1,n+1,n-19,n+1,n-17)
    if(j&&k===0)index.push(n-18,n,n+1,n-18,n+1,n-17)
    if(j&&k===8)index.push(n-18,n+1,n,n-18,n-17,n+1)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(index)
  g.computeVertexNormals()
  shapes[key]=g
 }
 const part=(u,h,v,w,d,l,col)=>b(x+u*Math.cos(a)+v*Math.sin(a),h,z-u*Math.sin(a)+v*Math.cos(a),w,d,l,col,a)
 deck('board36',0,.84)
 deck('stripe36',.84,1.1)
 deck('grip36',1.1,1.32)
 for(const [name,col] of [['board36',0xd8ad77],['stripe36',0x215880],['grip36',black]])put(name,x,-38.9,z,1,1,1,col,a)
 for(const v of [-13,13]){
  const bar=(l,r,d,c)=>pole([x+l*Math.cos(a)+v*Math.sin(a),-43.6,z-l*Math.sin(a)+v*Math.cos(a)],[x+r*Math.cos(a)+v*Math.sin(a),-43.6,z-r*Math.sin(a)+v*Math.cos(a)],d,c)
  part(0,-39.6,v,5,1.4,6,iron)
  part(0,-41,v,3.6,2,3.6,chrome)
  bar(-6.9,6.9,1.5,chrome)
  bar(-4,4,3,steel)
  for(const k of [-1,1]){
   bar(4.1*k,6.95*k,4.8,0xf3cd68)
   bar(6.95*k,7.26*k,2.4,iron)
   bar(7.26*k,7.57*k,1.13,chrome)
   for(const n of [-2,2])part(k*2,-37.52,v+n,.77,.25,.77,steel)
  }
 }
 part(0,-37.41,-8,9,.22,1.1,0xb6864d)
 garageBlock(x,z,26,57)
 })()



 {
// Physical site units. Keep the sill under the laundry leaf and the raised lid clear.
group='June31 fixed'
const zinc=0xbec1ba,shadow=0x535957,oak=0xa67447,paper=0xede6cf,navy=0x335887
const across=(x,y,z,r,t,c)=>cyl(x,y,z,r,t,r,c,0,0,Math.PI/2)
b(736.05,-.48,170.45,65,1,5,zinc)
for(let i=0;i<3;i++){
 const y=-11.5*(i+1),z=189.6+21.6*i
 if(i<2)b(736.05,(y-57.5)/2,z-10.8,66.8,34.5+y,21.6,cream)
 pole([702.5,y+.3,z],[769.6,y+.3,z],1.35,0xbba481)
 b(736.05,y-.84,z+.05,67,1.1,.55,oak)
}
b(693,61,172.65,7,11,1.1,white)
b(693,61,173.6,2,3,1.55,cream,0,.25)
for(const h of [57,65])ball(693,h,173.2,.8,.45,.8,zinc)

// Folded edges of the furnace skins, plenum joints and a small service card.
for(const y of [-16,43]){
 for(const s of [-1,1]){
  b(814.6,y,310+30*s,1,52,1.45,steel)
  b(814.6,y+26*s,310,1,1.35,61,steel)
  for(const t of [-1,1])across(814.65,y+22*t,310+26*s,1.45,1,zinc)
 }
}
for(const y of [78,114])b(847,y,310,49.2,2.5,55.2,zinc)
b(847,118.7,310,48,2.6,54,shadow)
b(812.82,27,315,.5,6,6,navy)
for(let i=0;i<3;i++)b(812.8,29-i*1.8,307,.55,.72,8-i,shadow)
for(const h of [-43,49])cyl(852,h,203,43.7,2.4,43.7,zinc)
for(const x of [841,863]){
 pole([x,110,203],[x,110,172],3,0xb07545)
 for(const h of [64,80,86,109])cyl(x,h,203,4.4,3.6,4.4,zinc)
 cyl(x,110,173,7,2,7,steel,0,Math.PI/2)
}
for(let i=0;i<5;i++)b(852,20-i*2.1,225.6,11-i,.7,.55,shadow)

// Keep the tank's copper elbows returning to the west wall. Turn the
// furnace service covers south and place its back against the north wall.
{
 const heater=new T.Matrix4().makeTranslation(620,0,411)
   .multiply(new T.Matrix4().makeRotationY(Math.PI/2))
   .multiply(new T.Matrix4().makeTranslation(-852,0,-203))
 const furnace=new T.Matrix4().makeTranslation(813,0,204)
   .multiply(new T.Matrix4().makeRotationY(Math.PI/2))
   .multiply(new T.Matrix4().makeTranslation(-847,0,-310))
 for(const batch of batches.values()){
  if(!['Garage utilities','June31 fixed'].includes(batch.group))continue
  for(const [,matrix] of batch.items){
   const [x,,z]=matrix.elements.slice(12)
   if(x>800)matrix.premultiply(z<235?heater:furnace)
  }
 }
}
// Detail the tank and the folded steel furnace in their final positions.
// Cold inlet, hot outlet, service access covers and paper ratings are inferred.
{
 group='R36 fixed mechanical'
 const steelGray=0x909595,oxide=0x654839,oyster=0xd9d5c9,tank=0xe6e3da
 const facing=(x,h,z,d,l,c)=>cyl(x,h,z,d,l,d,c,0,0,Math.PI/2)
 for(const y of [-45,-42.6,51,57.3,61.8])cyl(620,y,411,44.45,1.1,44.45,y===51?oyster:steelGray)
 for(const z of [400,422]){
  cyl(620,63.2,z,7.1,2,7.1,oyster)
  for(const y of [70,72,96,108])cyl(620,y,z,3.73,.92,3.73,0x9b5c37)
  facing(593,110,z,8,2.3,0x777271)
  pole([620,109.7,z],[620,110.9,z],3.4,0xaf704a)
 }
 for(const h of [-26,39]){
  b(641.5,h,411,1,14,10,0x9e9c98)
  b(642,h,411,.87,13.45,9.5,tank)
  for(const d of [-5,5])facing(642.52,h+d,411,1.05,.26,0x716b5f)
 }
 b(643,20,411,.47,21,14,0xf4f0db)
 b(643.41,27.8,411,.36,3,13.6,0x992a1b)
 for(let i=0;i<11;i++)b(643.39,24-i*1.18,412,.27,.46,8+(i%3),i===6?oxide:0x686b67)
 for(let i=0;i<14;i++)b(643.38,10.88,415.7-i*.78,.26,1.72,.12+(i%3)*.15,iron)
 facing(643,-37,411,4.1,5,0x977947)
 facing(646,-37,411,3.2,1,0x463928)
 // Embossed cheeks, slim register slats and front service flanges.
 for(const h of [-16,43]){
  for(const side of [-1,1]){
   b(813+31.5*side,h,236.2,1.1,53,1.1,0xaaa99e)
   for(const edge of [-1,1]){
    b(813+side*27,h+edge*23,237.3,1.3,1.3,1,0x454644)
    b(813+side*27,h+edge*23,237.9,.72,.22,.2,steelGray)
   }
  }
  b(813,h,237.3,47,21,.7,0x353636)
  for(let i=0;i<7;i++)b(813,h+9.45-i*3,238,46,1.4,2,0x85847f,0,-.32)
 }
 for(const h of [80,111])b(813,h,228,55,.85,1.4,0xb5b6b5)
 b(833,24.7,237.5,10,6.8,1.1,0xecdbad)
 for(let i=0;i<5;i++)b(833,27-i,238.13,8-i*.5,.39,.2,i===0?0x9d4825:0x696760)
 group='June31 fixed'
}

group='June31 everyday'

 }
 {
// June photos 4–7, 9. Physical units. Leave the door pivot and the glazing clear.
group='June33 fixed'
const zinc=0x9ca8a7,putty=0xd5ccb9,mortar=0xc5ae92,edge=0x46282b
const brick=(i,j=0)=>bricks[(i*5+j*7+36)%bricks.length]
// #5 and #7 show two raised panels on each shutter. Cover the old slats.
for(const x of [130,294,458])for(const y of x===294?[237]:[42,237]){
 const h=y===42?99:87,w=x===294?49:63
 if(y===42){
  b(x,32.5,595,74,8,2,mortar)
  for(let j=0;j<16;j++)b(x+(j-7.5)*4.6,32.7,596,4.04,7.5,4,brick(j),0,-.14)
 }
}
// Lower lip of the siding, returned cornice, exposed blocks, soffit and gutter.
for(let j=0;j<19;j++)spans(-5,593,169+9*j,1,[[130,63,237,324],[294,49,237,324],[458,63,237,324]],
 (a,e)=>b((a+e)/2,169+9*j,594.65,e-a,.68,.9,0xb7ab94))
for(const x of [-3,590])b(x,257,595,7,175,5,white)
b(294,167,598,598,7,10,putty)
for(const [l,r,z,y] of [[-5,593,594,362],[608,888,636,201],[-5,593,594,187]]){
 b((l+r)/2,y-19,z+7,r-l+3,3,16,cream)
 for(let x=l+11;x<r-3;x+=25)b(x,y-24,z+5,6,7,10,putty)
 if(y===187)continue
 b((l+r)/2,y-12,z+19,r-l+33,6,6,0xd1d2c4)
 b((l+r)/2,y-8,z+21,r-l+34,2.4,4,white)
}
// Rear vent penetrations and the capped flue in #7 and #9.
for(const [x,z,d,h] of [[842,221,9,56],[845,120,3,19],[269,42,3,23],[245,170,3,21]]){
 const y=x>600?354-(315-z)*149/321:501-(294-z)*.45
 b(x,y,z,d+12,2,d+12,zinc,0,-.43)
 cyl(x,y+h/2,z,d,h,d,zinc);cyl(x,y+3,z,d+4,6,d+4,iron)
 if(h>30){
  cyl(x,y+h+4,z,d-2,9,d-2,iron)
  for(const t of [0,4,8])cyl(x,y+h+t,z,d+4,2.3,d+4,zinc)
 }
}
for(let j=0;j<24;j++)for(let k=0;k<6;k++)b(585,427+j*4.6,417+k*12,2,4,11.35,brick(j,k))
for(let j=0;j<3;j++)b(557,501+j*5,447,58+3*j,4.45,76+3*j,brick(j))
b(557,549,447,33,2,44,iron)
for(const s of [-1,1])for(let i=-3;i<=3;i++){
 b(557+s*15,555,447+i*7,1,12,1,iron);b(557+i*5,555,447+s*21,1,12,1,iron)
}
b(557,561,447,40,2,51,zinc)
// Chamfered garage opening, gathered fabric one section below the header.
for(const s of [-1,1])for(let j=0;j<5;j++)b(735+s*(104-3.4*j),91+3.5*j,639,9,4.2,7,brick(j),0,0,s*.77)
// Galvanized can by the west jamb, next to the trellis in #6–7.
cyl(668,-34.5,661,20,20,20,zinc)
for(const y of [-44,-25])cyl(668,y,661,21,1.6,21,0x778689)
pole([660,-40,661],[641,-21,661],2.7,zinc);ball(641,-21,661,5,5,5,zinc)
for(const [x,y,z,r] of [[668,-29,661,11],[605,30,654,15],[605,30,654,9]]){
 const arc=j=>[x+r*Math.cos(j*Math.PI/12),y+r*Math.sin(j*Math.PI/12),z]
 for(let i=0;i<12;i++)pole(arc(i),arc(i+1),1.1,zinc)
}
solid(662,661,34,20);solid(605,654,30,2)
for(const x of [590,596,614,620])cyl(x,-8,654,1,76,1,zinc)
for(let y=-34;y<=30;y+=10)b(605,y,654,30,.85,1,zinc)
// Mail slot, rim, latch, rust freckles and triangular knee behind the tube.
const green=0x396b4e
b(493,51,1222,20,19,1.5,green)
cyl(493,60,1222,20,1.5,20,green,0,Math.PI/2)
b(493,48,1223,17,1.1,1,0x193829);b(493,49,1223.7,18,1,2.6,green)
b(493,67,1223.2,2.5,6,1.2,zinc);b(493,70,1221,3,2,7,zinc)
for(const y of [65,68])ball(493,y,1224,.92,.92,.92,iron)
for(const s of [-1,1]){
 b(493+10*s,51,1222,1,19,2,0x63906a)
 for(let j=0;j<10;j++)ball(493+10*s,42+j%3*.5,1180+4*j,1,1+j%3,2,0x895235)
}
pole([493,20,1198],[493,38,1217],6.5,0xb59874,true)
b(493,40,1200,14,4,54,0xaf9677)
for(const s of [-1,1])b(473+s*9.5,32,1226,1,16,2,putty)
b(500,-45.4,1271,8500,1.3,10,0xa69e90)

 }
 {
// June 22 photos 8, 9 and 12. Site coordinates after the plan stretch.
;(()=>{
 group='R36 fixed deck'
 const {sin,cos,PI}=Math,bolt=0x56524a
 const wood=[],uv=[],idx=[]
 function timber(a,b,h,w){
  // First axis runs the length of each board. Ease the four long arrises.
  const start=new T.Vector3(...a),end=new T.Vector3(...b),v=end.clone().sub(start),L=v.length()
  v.normalize()
  const n=new T.Vector3().crossVectors(v,new T.Vector3(Math.abs(v.y)>.9?-1:0,Math.abs(v.y)>.9?0:1,0)).normalize()
  const up=new T.Vector3().crossVectors(n,v)
  const pt=(anchor,y,z)=>anchor.clone().addScaledVector(up,y).addScaledVector(n,z).toArray()
  const e=Math.min(h*.19,w*.19,.21),H=h*.5,W=w*.5
  const ring=[[-H,-W+e],[-H+e,-W],[H-e,-W],[H,-W+e],[H,W-e],[H-e,W],[-H+e,W],[-H,W-e]]
  let s=wood.length*.713%1,t=wood.length*.0231%1
  for(let i=0;i<8;i++){
   const p=ring[i],q=ring[(i+1)%8],j=wood.length/3
   const next=t+Math.hypot(p[0]-q[0],p[1]-q[1])/56
   wood.push(...pt(start,...p),...pt(start,...q),...pt(end,...q),...pt(end,...p))
   uv.push(s,t,s,next,s+L/112,next,s+L/112,t)
   idx.push(j,j+1,j+2,j,j+2,j+3)
   t=next
  }
  for(const anchor of [start,end]){
   const j=wood.length/3
   for(const p of ring){wood.push(...pt(anchor,...p));uv.push(s+p[0]/112,t+p[1]/56)}
   for(let i=1;i<=6;i++)idx.push(j,j+i+(anchor===start?1:0),j+i+(anchor===start?0:1))
  }
 }
 const across=(x,u,y,z,h,w)=>timber([x,y,z],[u,y,z],h,w)
 const along=(x,y,z,v,h,w)=>timber([x,y,z],[x,y,v],h,w)
 const post=(x,z,y,u,w)=>timber([x,y,z],[x,u,z],w,w)
 const screw=(x,y,z)=>cyl(x,y,z,.68,.11,.68,0x534e46)
 // Keep the original plank pitch and grain size. The last post serves both
 // the north rail and the far stair stringer, as in the reverse view in #9.
 const rows=30,pitch=9.6,rear=-rows*pitch+4,near=rear+64,mid=-rows*pitch/2
 for(let i=0;i<rows;i++){
  const z=-(i+.5)*pitch
  across(376,590,-5,z,2,9.3)
  for(const x of [381,414,448,483,517,552,585])for(const s of [-1,1])screw(x,-4,z+s*2.8)
 }
 for(const x of [379.6,414,448,483,517,552,586.2])along(x,-13,-6.8,rear+2.4,14,4.5)
 for(const z of [-4.8,rear])across(376,590,-13.5,z,15,4.8)
 across(376,590,-26,mid,12,6)
 for(const x of [379.6,483,586.2])for(const z of [-4.8,mid,rear]){
  post(x,z,-48,x===483&&z!==rear?(z===mid?-32:-6):55.8,7.1)
  if(z===rear)for(const h of [-13,4,52]){
   cyl(x,h,z-3.75,1.96,.4,1.96,0x817d71,0,PI/2)
   cyl(x,h,z-4.04,1.26,.65,1.26,bolt,0,PI/2)
  }
 }
 for(const [y,h,w] of [[3,5,3.6],[52.5,7,4.4],[57.25,2.5,9.7]]){
  across(375,591,y,rear,h,w)
  along(379.6,y,-2,rear+w/2,h,w)
  along(586.2,y,-2,near,h,w)
 }
 for(let k=0;k<2;k++)for(let j=1;j<=14;j++)post(379.6+103.3*(k+j/15),rear,5.4,49.1,2.78)
 for(const x of [379.6,586.2]){
  for(const [a,b] of [[-4.8,mid],[mid,x<500?rear:near]]){
   const n=Math.round((a-b)/6.8)
   for(let i=1;i<n;i++)post(x,a+(b-a)*i/n,5.4,49.1,2.78)
  }
 }
 post(586.2,near,-48,56,7.1)
 for(const z of [rear,near]){
  post(646.8,z,-48,17.2,7.1)
  for(const [y,h,w] of [[57.25,2.5,9.7],[52.5,7,4.4],[3,5,3.6]])timber([585,y,z],[649,y-41,z],h,w)
  timber([587,-12,z],[646,-45,z],10,5)
  for(let j=1;j<9;j++)post(586.2+60.6*j/9,z,5-4.3*j,50-4.3*j,2.78)
  for(const x of [586.2,646.8])for(const y of [0,1])cyl(x,(x<600?49:10)-y*42,z+(z===rear?-3.7:3.7),1.8,.7,1.8,bolt,0,PI/2)
 }
 for(let i=0;i<4;i++){
  const x=590+18.9*i,y=-4-11*i
  along(x-.9,y-6.5,near-1.6,rear+1.6,9.1,2)
  if(i===3)break
  for(const d of [4.75,14.2]){
   along(x+d,y-12,near-1.6,rear+1.6,2,9.23)
   for(const z of [rear+6,near-6])for(const off of [-2.5,2.5])screw(x+d+off,y-11,z)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(wood,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals()
 shapes.timber36=g
 put('timber36',0,0,0,1,1,1,0x36ba01)
 // The house half already has soil in Ground. Continue the exposed bed to
 // the end of the deck without overlapping that original top surface.
 b(484,-47,-217.75,222,2,144.5,soil)
 group='June34 fixed'
// #8. The outer troughs straddle the rail. The middle pair have shallow trays.
for(let k=0;k<4;k++){
 const x=(455+58*k)*588/660,clay=[0x883933,0x9a4536,0x8c3b2e,0x913933][k],lip=0xb95948
 const box=(y,w,h,d,c)=>b(x,y,rear,w,h,d,c)
 if(k===0||k===3){
  box(59.3,35,1.6,10,clay)
  for(const s of [-1,1])b(x,58,rear+6.4*s,35,5,3.5,clay)
 }
 else box(59.35,35.4,1.7,13,clay)
 box(64.5,35.5,9,13.5,clay)
 for(const s of [-1,1]){
  b(x,64.6,rear+s*6.9,36.5,9.5,.9,clay,0,s*.095)
  b(x+18*s,64.6,rear,1,9.5,14.2,clay,0,0,-s*.11)
  b(x,70.8,rear+s*7.6,39.5,1.5,1.55,lip)
  b(x+s*19,70.8,rear,1.5,1.5,13.9,lip)
 }
 box(69.2,38,2,15.2,clay)
 box(70.32,36.5,.4,13.7,0x493323)
 for(let i=0;i<20;i++)ball(x+16*sin(14*i+k),70.6,rear+5*cos(5*i),1.7,.68,1.1,i%3?soil:0xac9470)
 const tag=x-13+2*k
 b(tag,72.5,(rear+2),2.65,4.9,.36,white,0,.06,.18)
 b(tag-.14,73.4,(rear+2.2),2,2.35,.37,0x537261,0,.06,.18)
}
 group='R36 fixed deck'
 // Most of the growth in #8 is in the second box. The blades curl over the lip.
 for(let k=0;k<4;k++){
  const x=(455+58*k)*588/660
  for(let i=0;i<[18,92,36,14][k];i++){
   const a=i*2.399+k,c=[0x76944e,0x495f30,0x9b954e,0x4d743c,0xbda676][i%5]
   const X=x+sin(i*5.4)*(k===1?3.6:11),z=rear+cos(i*.87)*3
   let p=[X,70.35,z]
   if(k===1){
    const r=5+16*(.5+.5*sin(i*47)),h=11+8*cos(i*7)
    for(let j=1;j<=6;j++){
     const t=j/6,q=[X+r*t*cos(a),70.5+h*(2*t-t*t)-Math.max(0,r-10)*2.76*t*t*t,z+sin(a)*r*t*.76]
     pole(p,q,.32-.18*t,c,true);p=q
    }
   }else{
    const h=(k===2?13:5)*(1+.54*sin(i*7.4)),tip=[X+3*cos(a),70.5+h,z+2*sin(a)]
    pole(p,tip,.25,i%3?0x665038:c,true)
    if(i%3!==1)for(let j=0;j<4;j++)ball(tip[0]+1.32*(j%2?1:-1),tip[1]-j*h/6,tip[2],3.4,.54,1.52,c,a*.44,0,j%2?.52:-.52)
   }
  }
 }
 group='R36 loose deck'
 const resin=0xe0ded2,edge=0xf7f4e8,tx=419,tz=-176
 function shape(key,geo,col,x=0,y=0,z=0,a=0){
  shapes[key]=geo;put(key,x,y,z,1,1,1,col,a)
 }
 function spin(key,profile,col){
  shape(key,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),64),col,tx,0,tz)
 }
 spin('table36',[[1.8,44.4],[26.2,44.4],[26.5,43.6],[27.1,43.6],[27.5,44],[27.55,47],[27.12,47.87],[26.31,48],[25.97,47.68],[1.8,47.68],[1.8,44.4]],edge)
 spin('base36',[[.12,-4],[13.5,-4],[14,-3.5],[13.8,-2.6],[8,-1.4],[5,0],[3.9,3],[2.78,12],[2.95,39],[4.6,42],[9,44.6],[.12,44.6]],resin)
 spin('socket36',[[1.27,46],[2,47.6],[1.98,48],[1.31,48.08],[1.27,46]],0x837a6d)
 cyl(tx,45.85,tz,2.8,.3,2.8,0x3b332d)
 // White stackable chairs. Each back curves around the seat with tapered fan slats.
 for(let i=0;i<4;i++){
  const a=PI*(.25+i/2)
  const at=(x,y,z)=>[tx+x*cos(a)+z*sin(a),y,tz-x*sin(a)+z*cos(a)]
  function sweep(id,pts,r,col){
   if(!i)shapes[id]=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),12,r,7,false)
   put(id,tx,0,tz,1,1,1,col,a)
  }
  for(const s of [-1,1]){
   for(const z of [15,32])sweep('leg36'+s+z,[[11.4*s,-3.88,z+(z===15?-2:2)],[10.2*s,13,z],[10*s,23,z]],1.37,resin)
   sweep('arm36'+s,[[10*s,23,16],[11*s,34.8,16.5],[11*s,36.7,21],[11*s,36.4,31],[10.7*s,35,33]],1.45,edge)
   sweep('back36'+s,[[10*s,22,32],[10.55*s,39,33],[11.8*s,53,34],[10*s,55,34.6]],1.25,resin)
  }
  for(const z of [13.2,33])b(...at(0,22.7,z),22,3,1.9,resin,a)
  for(let j=-3;j<=3;j++){
   const f=j/3
   b(...at(j*3.04,23.45+.7*f*f,23),2.91,2.1,20,resin,a,0,.1*f)
   for(let n=0;n<3;n++){
    const t=(n+.5)/3
    b(...at(f*(7.85+1.37*t),23.7+t*31,33.5+2.9*t-1.64*f*f),2.05+.47*t,10.56,1.28,resin,a-.28*f,.093,-.044*f)
   }
  }
  sweep('crest36',[[-11,54,34],[-7,55.8,35.5],[0,56.3,36.5],[7,55.8,35.5],[11,54,34]],1.75,edge)
 }
})()

// From the east in #12 the wall, cylindrical unit, bin and stairs run left to right.
// Coordinates here are in site units, after the house plan has been stretched.
;(()=>{
 const {cos,sin,PI}=Math
 group='R36 fixed deck'
 // Double-walled lip and tapered corners on the bin, and a soft draped skirt
 // on the covered grill. Profile rows are [height, half width, half depth, ripple].
 function skin(key,x,z,col,rings){
  const p=[],idx=[],n=80
  for(const [y,w,d,wave=0] of rings){
   for(let i=0;i<n;i++){
    const a=2*PI*i/n,r=1+wave*(sin(11*a+y*.084)+cos(17*a-y*.12))*.024
    const curve=t=>Math.sign(t)*Math.abs(t)**(wave?.39:.23)*r
    const k=p.length/3,j=i===n-1?k+1-n:k+1
    p.push(w*curve(cos(a)),y+wave*sin(6*a),d*curve(sin(a)))
    if(k>=n)idx.push(k-n,k,j-n,j-n,k,j)
   }
  }
  const top=p.length/3
  p.push(0,rings.at(-1)[0]+.12,0,0,rings[0][0],0)
  for(let i=0;i<n;i++){
   const j=(i+1)%n
   idx.push(top-n+i,top,top-n+j, i,j,top+1)
  }
  const g=shapes[key]=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(idx);g.computeVertexNormals()
  put(key,x,0,z,1,1,1,col)
 }
 // The back of the condenser sits in a scallop-edged patch of exposed soil.
 b(665,-47.6,-62,140,1.5,114,soil)
 for(let i=0;i<25;i++){
  const x=i<14?600+i*10:735,z=i<14?-119:-114+(i-14)*10
  b(x,-46.5,z,i<14?9.98:3.6,6,i<14?3.6:9.98,0x955947)
  cyl(x,-43.5,z,9.98,3.6,8,i%3?0x9c5d4d:0xa96b5c,0,i<14?PI/2:0,i<14?0:PI/2)
 }
 for(let i=0;i<110;i++){
  const x=664+sin(3.38*i)*62,z=-60+cos(i*3.032)*51
  ball(x,-46.69,z,1.1+i%3,.76,1.05+i%2,i%4?0xa8947b:0xccbb9c,i)
 }
 const ax=643,az=-86,casework=0xe1dfd1
 b(ax,-45.8,az,53,2.4,52,0xaca69c)
 shapes.compressor36=new T.CylinderGeometry(.5,.5,1,64)
 const drum=(h,w,t,c)=>put('compressor36',ax,h,az,w,t,w,c)
 drum(-16,42,57,0x585550)
 for(let i=0;i<108;i++){
  const a=i*PI/54
  b(ax+21.35*sin(a),-16,az+21.35*cos(a),.72,56,.85,casework,a)
 }
 for(let j=0;j<=10;j++)drum(-44.15+j*5.58,44,.94,casework)
 drum(12.3,44.4,1.6,casework);drum(13.24,36,.48,iron)
 for(let i=-16;i<=16;i+=2)b(ax+i,13.7,az,.62,.55,2*Math.sqrt(313-i*i),casework)
 for(const s of [-1,1])b(ax,13.92,az+s*7,33,.46,.7,casework)
 drum(14.06,10,.82,casework)
 b(ax,-5,az+24.2,17,28,9.5,casework)
 b(ax+8.65,-5,az+24.5,.65,27,9.5,0xeeeae1)
 for(const x of [ax-3,ax+3]){
  const line=[[x,-18,az+25],[x,-32,az+28],[x,-38,az+36],[x,-39,-23],[x,-34,-4]]
  for(let i=1;i<line.length;i++)pole(line[i-1],line[i],x<ax?2.4:1.1,x<ax?iron:0x80634b)
 }
 solid(ax,az+3,45,52)
 // Wheels face the camera in #12, with their shared axle parallel to the wall normal.
 const bx=626,bz=-188,burgundy=0x6c323a
 skin('bin36',bx,bz,burgundy,[[-45,15,14.5],[-44,16,15.5],[-42,16.5,16],[-29,17,16.4],
  [14,20,19.7],[19,20,20],[19.5,21.4,21.5],[22,21.4,21.5]])
 skin('binLid36',bx,bz,0x793c42,[[21.7,22.2,22],[23.8,22.2,22],[25.5,21,21],[27,17,18],[27.35,11,12]])
 for(const s of [-1,1]){
  cyl(bx+14,-39,bz+s*18.6,18,4.6,18,0x2c2b2c,0,PI/2)
  cyl(bx+14,-39,bz+s*21,9,.7,9,iron,0,PI/2)
  cyl(bx+14,-39,bz+s*21.4,4,.6,4,0x77736e,0,PI/2)
  b(bx,27.25,bz+s*13,32,1.2,1.45,0x713640)
  b(bx+19.85,16,bz+s*13,2.2,10,2,burgundy,0,0,-.09)
  b(bx+22,21,bz+s*14,6,4,3,burgundy)
 }
 cyl(bx+14,-39,bz,3.1,38,3.1,iron,0,PI/2)
 cyl(bx+24,21,bz,3,31,3,burgundy,0,PI/2)
 b(bx-14,-46,bz,4,4,27,0x4f252b)
 solid(bx+1.5,bz,48,44)
 // A covered cart spans the east railing from the halfway post toward the stairs.
 group='R36 loose deck'
 const gx=550,gz=-146
 skin('grillCover',gx,gz,0x192942,[[7,22,49,1.3],[7.5,22.6,49.6,1.3],[8.2,22,49,1.3],
  [19,21,48,1.2],[39,23,49,.85],[47,23,49,.72],[50,22,47,.82],
  [55,20,35,.73],[68,17,26,.43],[72,13,23,.29],[73,11,20,.16]])
 for(const x of [gx-15,gx+15])for(const z of [gz-32,gz+32]){
  cyl(x,12,z,2.7,32,2.7,iron)
  if(z<gz)cyl(x,1,z,10,3,10,iron,0,0,PI/2)
 }
 cyl(gx,9.5,gz+17,22,27,22,white)
})()

 }
 {
// 21 units per foot. This layer follows the original site, including the open gates.
group='June35 fixed'
let state35=20030622
const jitter=()=>((state35=Math.imul(1664525,state35)+1013904223>>>0)/4294967296)
const zinc=0x73736a, aged=0x94806c, chalk=0xeee8d9, straw=0x71503b
// Photos 8 and 11. Keep one shed and the single door. Light rails split four panels.
b(508,-43,-1417,245,10,13,0x433529)
b(508,34,-1411,92,147,4,0xdfc584)
for(let x=478;x<=538;x+=12)b(x,34,-1409,1,143,1,0xc2a566)
for(const x of [463,553])b(x,34,-1409,8,152,6,white)
for(let i=0;i<5;i++)b(508,-36+i*35.5,-1408,83,6.4,5,white)
for(const y of [-21,94]){
 b(463,y,-1405,12,8,2,zinc);cyl(462,y,-1403,2.6,10,2.6,iron)
 for(const x of [459,467])ball(x,y,-1403.8,1.6,1.6,1.6,iron)
}
b(542,23,-1406.6,7,10,4,zinc);ball(542,24,-1403.5,5,5,6,iron)
b(508,122,-1416,244,6,7,chalk)
for(let j=0;j<6;j++)b(508,130+j*4,-1417,120-j*17,2.5,4,0xb19b72)
for(const s of [-1,1]){
 b(508+s*130,119,-1575,6,11,328,chalk)
 for(let i=0;i<10;i++)b(508+s*(6+14*i),180.1-(6+14*i)*Math.tan(.39),-1575,3,2,332,0x654438,0,0,-s*.39)
}
// Keep the diagonal run. Both rails carry a row of nails facing the lawn.
for(let i=2;i<5;i++){
 const [x,z]=boundary[i],[u,v]=boundary[i+1],d=Math.hypot(u-x,v-z)
 const dx=(u-x)/d,dz=(v-z)/d,m=Math.ceil(d/146),n=Math.ceil(d/11)
 for(let j=0;j<m;j++)b(x+dx*d*j/m,82.7,z+dz*d*j/m,8,2,8,aged)
 for(let j=1;j<n;j+=3)for(const y of [-18,55])
  b(x+dx*d*j/n-3*dz,y,z+dz*d*j/n+3*dx,1.3,1.3,.7,iron,-Math.atan2(dz,dx))
}
for(const [x,z,s,len] of [[-113,72,1,81],[1067,76,-1,164]]){
 const gx=k=>x+s*(4.2+(s>0?k*6/81:0))
 for(const y of [-18,55]){
  b(gx(11),y,z-11,2.3,5,28,iron,s>0?-.074:0)
  cyl(gx(0),y,z,3,12,3,zinc)
  for(const k of [6,16,22])ball(gx(k)+s,y,z-k,1.5,1.5,1.5,zinc)
 }
 b(gx(len-5),26,z-len+5,2,17,6,iron);cyl(gx(len-5)+s*3,26,z-len+5,1.8,13,1.8,zinc)
 for(const h of [20,32])b(gx(len-5)+s*1.7,h,z-len+5,4,2,2,zinc)
}
// Photo 16. Face the earlier lettering with the photographed three lines.
{
 const fit=signFit36
 const part=type=>(x,y,z,w,h,d,c)=>put(type,
  530+(x-530)*fit.width,139+(y-139)*fit.height,fit.z+(z+436)*fit.depth,
  w*fit.width,h*fit.height,d*fit.depth,c)
 const b=part('block'),ball=part('ball')
b(530,139,-436,58,33,3.4,0xa95345)
for(const x of [502.4,557.6])b(x,139,-434.2,.47,30,.4,0xd19b80)
for(const y of [124,154])b(530,y,-434.2,55,.48,.4,0xd19b80)
const glyph={P:'65644',R:'65655',I:'72227',V:'55552',A:'25755',T:'72222',E:'74647',O:'25552',Y:'55222',K:'55655',U:'55557'}
for(const [str,y] of [['PRIVATE',151.5],['PROPERTY',142.5],['KEEP OUT',133.5]])
 [...str].forEach((ch,i)=>[...(glyph[ch]||'')].forEach((row,j)=>{
  for(let k=0;k<3;k++)if(row&(4>>k))b(530+(4*i-2*str.length+1+k)*1.42,y-j*1.5,-434.1,1.42,1.51,.53,jitter()<.17?0xcbab92:chalk)
 }))
for(const x of [504,530,556])for(const y of [125,153])ball(x,y,-434,1.65,1.65,1.65,zinc)
for(let j=0;j<58;j++){
 const x=(j%4?521:530)+(jitter()-.5)*(j%4?10:50),y=126+25*jitter(),w=.48+1.7*jitter()
 ball(x,y,-433.8,w*1.4,w*1.45,.5,0xb19178);ball(x,y,-433.5,w,w,.36,bark)
}
}
// Pine straw runs between the trunks in 9–11. The central grass stays open.
for(const [x,z,w,d,a] of [[371,-728,418,162,1.36],[412,-532,401,178,-.3],[228,-440,342,163,.52],[817,-685,316,153,-.29],[114,-1058,218,132,.4],[231,-1186,190,108,.8]]){
 cyl(x,-47.95+a*.075,z,w,1.45,d,straw,a)
 for(let j=0;j<70;j++){
  const t=j*2.4,r=.32+jitter()*.22,u=w*r*Math.cos(t),v=d*r*Math.sin(t)
  b(x+u*Math.cos(a)+v*Math.sin(a),-47.27+j*.001,z-u*Math.sin(a)+v*Math.cos(a),4+jitter()*10,.51,.84,j%2?0x997358:0x563d2f,jitter()*6)
 }
}
group='R36 replaced tree detail'
// Derive the flared roots from the original trunk bases. Leave the tree positions intact.
for(const [,m] of treeBases){
 const [x,y,z]=m.elements.slice(12),w=m.elements[0]
 if(y!==-48||w<60)continue
 for(let i=0;i<7;i++){
  const a=i*.9+jitter()*.5,c=Math.cos(a),s=Math.sin(a)
  pole([x+c*w*.11,-27+jitter()*13,z+s*w*.11],[x+c*w*.30,-51,z+s*w*.30],.084*w,i%2?bark:0x655448)
 }
 if(x===530)for(let i=0;i<150;i++){
  const a=jitter()*6.28,r=21.4+jitter()
  b(x+Math.sin(a)*r,-34+jitter()*240,z+Math.cos(a)*r,2.4+jitter()*4,6+jitter()*18,2,[0x604a3a,0x706058,0x413933][i%3],a,0,jitter()*.22-.11)
 }
}
// A lower canopy behind the west fence, beyond the diamond and east of the shed.
shapes.sapling=new T.DodecahedronGeometry(.5,0)
for(const [x0,z0,dx,dz,count] of [[-327,1100,0,-119,31],[-745,1020,0,-140,25],[1260,-475,8,-139,14],[-1680,-4990,168,0,27]]){
 for(let i=0;i<count;i++){
  const x=x0+dx*i-jitter()*84,z=z0+dz*i-jitter()*92,h=80+jitter()*220
  under36.push({x,z,h:h+48,r:8,pine:false,near:false,young:true})
  pole([x,-48,z],[x+19,h,z],8,bark)
  for(let j=0;j<6;j++){
   const w=104+jitter()*115,u=x+Math.sin(2.4*j)*57,v=z+Math.cos(2.4*j)*51
   put('sapling',u,j<2?-6:h*(j-1)/5,v,w,w*.84,w*.92,greens[(i+j)%6],j,.24,.29)
  }
 }
}
group='June35 fixed'
// Estimated views across the property line. Dress the blank west end of the east neighbor.
for(const z of [118,346])for(const y of [42,211]){
 b(1377,y,z,5,98,77,pane)
 for(const s of [-1,1])b(1374,y,z+s*39,4,102,5,eastTrim)
 for(const h of [-48,0,48])b(1373,y+h,z,6,4,84,eastTrim)
}
// Clubhouse window trim, service shutters and awning below the low pitched roof.
for(const x of [196,358,520]){
 for(const y of [176,255])b(x,y,-2463,115,5,8,white)
 for(const s of [-1,1])b(x+s*55,216,-2463,5,80,8,white)
 for(let j=0;j<9;j++)b(x,15+j*8,-2463,117,6,2,zinc)
}
for(let x=78;x<=638;x+=20)b(x,113,-2434,2.1,2,94,0x36595b)
b(357,103,-2387,574,11,4,0x36595b)
for(const x of [101,611])pole([x,53,-2401],[x,107,-2455],5,iron)
b(357,390,-2630,569,7,14,0x473b36)
for(let i=-10;i<=10;i++)for(const s of [-1,1])
 b(357+i*27,344,-2630+s*88,2,3,201,0x655852,0,s*Math.atan2(88,165))
// Bent outfield rail behind both foul lines. Offset the arc beyond the clay.
const rail=(i,y)=>[349+2015*Math.sin(i*.042),y,-2840-2015*Math.cos(i*.042)]
for(let i=-19;i<=19;i++){
 pole(rail(i,-48),rail(i,76),4,zinc)
 if(i<19)for(const y of [10,68])pole(rail(i,y),rail(i+1,y),3,zinc)
}

 }
 {
// Forest in the physical site grid. Retain the original trees' RNG draws and
// collision footprints. No obsolete shapes reach the renderer or exporter.
for(const [key,batch] of batches){
 if(['Pines and shade trees','Woodland','R36 replaced tree detail'].includes(batch.group))batches.delete(key)
}
if(mature36.length!==190||under36.length!==97)throw Error('Check the original June tree inventory')
let state=6272003
const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
const range=(lo,hi)=>lo+(hi-lo)*rnd(), choose=a=>a[Math.floor(rnd()*a.length)]
const tau=Math.PI*2,{sin,cos,exp,max,min,abs}=Math
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const UP=V(0,1,0),X=V(1,0,0),horizontal=a=>V(cos(a),0,sin(a))
const between=(a,b,t)=>a.clone().lerp(b,t)
const move=(a,b,s)=>a.clone().addScaledVector(b,s)
const pineBark=0x36fa01,hardBark=0x36fa02
const normalLeaf=0x36fa03,coolLeaf=0x36fa04,limeLeaf=0x36fa05,shadeLeaf=0x36fa06
// Local vertex coordinates, full UV, shared index buffers. Average the normals
// across the bark seam while keeping its two independent texture coordinates.
class Mesh {
 constructor(){this.v=[];this.uv=[];this.f=[];this.seams=[]}
 point(p,u,v){this.v.push(p.x,p.y,p.z);this.uv.push(u,v)}
 strip(n){
  const k=this.v.length/3-n*2
  for(let i=k;i<k+n-1;i++)this.f.push(i,i+1,i+n,i+n,i+1,i+n+1)
 }
 finish(name){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(this.v,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
  g.setIndex(this.f)
  g.computeVertexNormals()
  const attr=g.attributes.normal
  for(const [a,b] of this.seams){
   const n=V().fromBufferAttribute(attr,a).add(V().fromBufferAttribute(attr,b)).normalize()
   attr.setXYZ(a,n.x,n.y,n.z)
   attr.setXYZ(b,n.x,n.y,n.z)
  }
  g.computeBoundingBox()
  g.computeBoundingSphere()
  shapes[name]=g
  return name
 }
}
// Transport a local frame through each bend, joining consecutive rings
// without duplicated faces. Arc length drives bark grain along each limb.
function tube(mesh,axis,widths,n,scale=1){
 let right,v=range(0,1),u=range(0,1)
 for(let j=0;j<axis.length;j++){
  const p=axis[j],dir=axis[min(j+1,axis.length-1)].clone().sub(axis[max(0,j-1)]).normalize()
  if(!right)right=dir.clone().cross(abs(dir.y)>.91?X:UP)
  right.addScaledVector(dir,-dir.dot(right)).normalize()
  const away=dir.clone().cross(right)
  if(j)v+=p.distanceTo(axis[j-1])*scale
  const k=mesh.v.length/3
  for(let i=0;i<=n;i++){
   const a=tau*i/n,s=widths[j]*(1+.055*sin(a*3+j*.8))
   mesh.point(move(move(p,right,cos(a)*s),away,sin(a)*s),u+i/n*.57,v)
  }
  mesh.seams.push([k,k+n])
  if(j)mesh.strip(n+1)
 }
}
// A fluting at each root continues up into the trunk. The bole tapers as
// branches take over. The irregularities are strongest close to ground level.
function trunk(id,near,young){
 const m=new Mesh(),n=near?48:young?7:10,phase=range(0,tau)
 const side=range(-1.2,1.2),drift=range(-1.2,1.2),bend=range(.38,1.13)
 function center(t){
  const k=t*t*(3-2*t)
  return V(k*side+bend*t*sin(9*t+phase)*.44,t,k*drift+bend*t*cos(11*t+phase)*.46)
 }
 const levels=near?[-.004,0,.004,.009,.015,.024,.036,.049,.065,.085,.105,.13,.16,.19,.23,.27,.32,.37,.42,.47,.52,.57,.62,.67,.72,.77,.82,.87,.91,.95,.98,1]:
  young?[-.01,.11,.42,.72,1]:[-.005,.032,.12,.27,.44,.62,.76,.87,.95,1]
 const ridges=Array.from({length:n},()=>range(-.028,.03))
 const roots=Array.from({length:7},(_,i)=>[i*tau/7+range(-.22,.22),range(.35,.95)])
 const uv0=range(0,1),uv1=range(0,1)
 for(const t of levels){
  const p=center(t),k=m.v.length/3
  for(let i=0;i<=n;i++){
   const a=tau*i/n,u=uv0+i/n
   let r=1.025-.218*t-.78*Math.pow(max(0,t),3.65)
   r*=1+.029*sin(3*a+phase+t*6)+.021*sin(5*a+phase-3*t)+.019*cos(8*a+t*14)
   r+=ridges[i%n]*(1-t)+.013*sin(11*a+t*56)*(1-t)
   // Soft lobed feet emerge directly from the bole. Extend the base
   // below grade even on the thin top layer of pine straw.
   const foot=max(0,t)
   r+=.23*exp(-foot*73)
   for(const [ang,rad] of roots)r+=rad*exp(-foot*81-43*(1-cos(a-ang-.18*foot)))
   m.point(move(p,horizontal(-a),r),u,uv1+t*(young?6:5.8))
  }
  if(t!==levels[0])m.strip(n+1)
  m.seams.push([k,k+n])
 }
 if(near){
  // The trunk is in unit radii XZ and unit height Y. Build roots first
  // in the same metric in all directions to keep their profiles round.
  for(const [a,k] of roots){
   const reach=range(1.92,2.74),start=m.v.length
   const point=(r,y,b=0)=>horizontal(-a+b).multiplyScalar(r).setY(y)
   tube(m,[point(.62,1.06),point(.98,.56),point(1.26,.27),point(1.68,.097,.045),point(reach,-.051,.11)],
       [.24+k*.16,.28+k*.17,.245+k*.117,.185,.03],9,.26)
   for(let j=start+1;j<m.v.length;j+=3)m.v[j]*=.022
  }
 }
 return {name:m.finish('bole36_'+id),center}
}
// Each shoot has its own tangent and spin. The top half of the atlas holds
// broadleaf terminal sprays, the bottom half holds needle clusters.
function shoot(m,base,axis,span,pine,folded){
 const width=span*range(.77,1.16),roll=range(0,tau)
 const right=axis.clone().cross(abs(axis.y)>.94?X:UP).normalize().applyAxisAngle(axis,roll)
 const normal=right.clone().cross(axis)
 const u0=rnd()<.5?0:.5,v0=pine?0:.5
 const curl=range(-.24,.24),bias=range(-.19,.19)
 const rows=folded?[0,.48,1]:[0,1]
 for(const t of rows){
  for(const sign of [-1,1]){
   const p=move(move(base,axis,span*t),right,sign*width*.5)
   p.addScaledVector(normal,span*(curl*t*t+sign*bias*t))
   m.point(p,u0+.25+.249*sign,v0+.001+.498*t)
  }
  if(t)m.strip(2)
 }
}
// A complete branch grows east in local space. Subordinate forks leave the
// wood itself. Only the final growth beyond those forks is a textured mesh.
function bough(id,pine,near){
 const wood=new Mesh(),leaves=new Mesh(),n=near?7:4,segments=near?7:4
 const axis=[],width=[],lift=pine?range(-.09,.12):range(.12,.28)
 const curve=range(-.13,.13),slump=range(.06,.14)
 const diam=pine?.021:.028
 for(let j=0;j<=segments;j++){
  const t=j/segments
  axis.push(V(t,t*lift+slump*(t*t-t)+t*range(-.035,.035),t*t*curve+t*range(-.062,.062)))
  width.push(diam*(1-.94*t))
 }
 tube(wood,axis,width,n,2.2)
 const nSides=near?8:4,hand=rnd()<.5?-1:1
 for(let j=0;j<nSides;j++){
  const t=.22+.72*(j+range(.06,.87))/nSides,k=t*segments,i=Math.floor(k)
  const a=between(axis[i],axis[i+1],k-i)
  const side=j%2?hand:-hand
  const direction=V(range(.31,.97),range(-.13,pine?.51:.86),side*range(.47,1)).normalize()
  const length=range(.26,.51)*(1.12-.52*t)
  const middle=move(a,direction,length*.47)
  middle.y+=range(-.062,.04)
  const tip=move(a,direction,length)
  const girth=(1-.63*t)*diam*.55
  if(near)tube(wood,[a,middle,tip],[girth,girth*.64,girth*.19],5,2.4)
  else tube(wood,[a,tip],[girth,girth*.16],3,2)
  for(let u=0;u<(near?3:2);u++){
   const pt=u===0?tip:(near?middle:between(a,tip,.55))
   const d=direction.clone().applyAxisAngle(UP,u===0?0:(u===1?1:-1)*range(.37,1.29)*side)
   d.y+=range(-.18,.42)
   d.normalize()
   let fork=pt
   if(near&&u){
    fork=move(pt,d,range(.08,.19))
    tube(wood,[pt,fork],[girth*.49,girth*.12],3,2.3)
   }
   for(let l=0;l<(near?3:2);l++){
    const outward=d.clone().applyAxisAngle(UP,range(-1.15,1.15))
    outward.y+=range(-.51,.56)
    const size=(near?range(.16,.316):range(.315,.556))*(pine?1.02:1.11)
    shoot(leaves,fork,outward.normalize(),size,pine,near)
   }
  }
 }
 for(let i=0;i<(near?6:3);i++){
  const end=axis[segments-(i%2)]
  shoot(leaves,end,V(range(.4,1),range(-.18,.89),range(-.82,.82)).normalize(),range(.22,near?.39:.57),pine,near)
 }
 return [wood.finish('limb36_'+id),leaves.finish('needlesOrLeaves36_'+id)]
}
const yard=Array.from({length:5},(_,i)=>trunk(i,true,false))
const distant=Array.from({length:3},(_,i)=>trunk(i+5,false,false))
const youngBole=trunk(8,false,true)
const cluster={}
for(const pine of [true,false])for(const near of [true,false]){
 const tag=(pine?'pine':'shade')+(near?'Near':'Far')
 cluster[tag]=Array.from({length:near?4:3},(_,i)=>bough(tag+i,pine,near))
}
function grow({x,z,h,r,pine,near,young}){
 // Photos 4–7 distinguish the tall straight tree west of the main entry
 // from the spreading lower crown on the mailbox side. Behind the garage
 // the straight leader is visible above the separate evergreen planting.
 const front=x===462&&z===860
 if(near&&(x===63||x===950))pine=true
 // The thin, leafy tree nearest the bay in 9–10 keeps the roof in view.
 if(near&&x===100)pine=false
 const stem=young?youngBole:choose(near?yard:distant)
 const yaw=range(0,tau),radius=r*.424
 const finish=pine?pineBark:hardBark
 const palette=choose(pine?[[coolLeaf,normalLeaf,shadeLeaf],[normalLeaf,coolLeaf,coolLeaf]]:
  [[normalLeaf,limeLeaf,limeLeaf],[coolLeaf,normalLeaf,coolLeaf],[normalLeaf,coolLeaf,normalLeaf]])
 const height=h
 const root=V(x,floor,z)
 group='R36 fixed forest trunks'
 const boleKey=stem.name+(pine?'pine':'hardwood')
 shapes[boleKey]=shapes[stem.name]
 put(boleKey,x,floor,z,radius,height,radius,finish,yaw)
 const at=t=>stem.center(t).multiply(V(radius,height,radius)).applyAxisAngle(UP,yaw).add(root)
 let first=front?.284:young?range(.19,.31):pine?(near?range(.57,.68):range(.44,.65)):near?.302:range(.27,.49)
 if(near&&x===63)first=.742
 if(near&&x===950)first=.77
 const count=front?39:young?8:near?(pine?27:32):pine?14:15
 const phase=range(0,tau)
 const kinds=cluster[(pine?'pine':'shade')+(near?'Near':'Far')]
 const canopy=front?251:height*(young?.36:pine?range(.126,.18):range(.202,.265))
 for(let j=0;j<count;j++){
  const t=(j+range(.03,.96))/count,level=first+(.998-first)*t
  const pos=at(level)
  const a=phase+j*2.397+range(-.41,.41)
  const shape=1-.51*t**2.8
  const lean=(pine?range(-.15,.11):range(-.13,.16))+.46*t*t
  let length=canopy*range(.63,1.14)*shape
  // Clear the facade, garage cornice and driveway below the high crown.
  if(near&&z>0&&pos.y<479&&sin(a)>.08)length=min(length,(pos.z-(x===950?643:620))/(sin(a)+.61))
  if(near&&x===950&&cos(a)<0)length*=.74
  if(near&&x===100&&pos.y<490&&sin(a)<0)length=min(length,(-95-pos.z)/(.66-sin(a)))
  length=max(29,length)
  const sx=length,sy=length*range(.82,1.13),sz=length*range(.86,1.19)
  const q=new T.Quaternion().setFromEuler(new T.Euler(range(-.44,.44),a,lean,'YXZ'))
  const [woody,green]=choose(kinds)
  group='R36 fixed forest branches'
  put(woody,pos.x,pos.y,pos.z,sx,sy,sz,finish,q)
  group='R36 fixed forest sprays'
  put(green,pos.x,pos.y,pos.z,sx,sy,sz,t<.24&&rnd()<.42?shadeLeaf:choose(palette),q)
 }
}
for(const item of [...mature36,...under36])grow(item)
// Photo 16. The planting layer fits the smaller face to this pine.
// A forest-only proof still carries the larger Study 35 face.
{
 const mount=new Mesh()
 const fit=typeof signFit36==='undefined'?{height:1,z:-439}:signFit36
 const radius=1.2*fit.height
 for(const y of [139-13*fit.height,139+13*fit.height])
  tube(mount,[V(0,y,8),V(0,y,463+fit.z)],[radius,radius],8,.028)
 group='R36 fixed forest branches'
 put(mount.finish('signMount36'),530,0,-463,1,1,1,hardBark)
}

 }
 {
// All lengths in exterior units. The original forest, sign and collision
// seeds remain untouched. Remove only the superseded plant meshes.
for(const [key,o] of batches){
 if(o.group==='Superseded flowers'||o.group==='Planting beds'&&['bough','leaf'].includes(o.type)
    ||o.group==='Across Columbo'&&o.type==='leaf')batches.delete(key)
}
if(shrubs36.length!==34)throw Error('Check shrub locations in the June site model')
let rng=20030621
const rnd=()=>((rng=Math.imul(rng,1664525)+1013904223>>>0)/4294967296)
const range=(a,b)=>a+(b-a)*rnd(),choose=a=>a[Math.floor(rnd()*a.length)]
const {sin,cos,PI,sqrt,max,min}=Math,turn=2.39996323
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const radial=(a,d,h=0)=>V(d*cos(a),h,d*sin(a))
const up=V(0,1,0)
const leaf=0x36fa03,cool=0x36fa04,lime=0x36fa05,shadow=0x36fa06
group='R36 fixed planting'
class Plant {
 constructor(){this.p=[];this.uv=[];this.f=[]}
 vertex(p,u=0,v=0){this.p.push(p.x,p.y,p.z);this.uv.push(u,v);return this.p.length/3-1}
 strip(){
  const k=this.p.length/3-4
  this.f.push(k,k+1,k+2,k+2,k+1,k+3)
 }
 finish(name){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(this.uv,2))
  g.setIndex(this.f);g.computeVertexNormals()
  shapes[name]=g
  return name
 }
 // Twisted terminal sprays use the same four atlas cells as the forest.
 frond(p,delta,pine=false){
  const axis=delta.clone().normalize(),side=radial(rnd()*6.28,1)
  side.addScaledVector(axis,-side.dot(axis)).normalize()
  const bend=side.clone().cross(axis).multiplyScalar(delta.length()*range(-.22,.22))
  side.multiplyScalar(delta.length()*(pine?.34:.49))
  const u=rnd()<.5?.25:.75,v=pine?0:.5
  for(const t of [0,.52,1]){
   const q=p.clone().addScaledVector(delta,t).addScaledVector(bend,t*(1-t)*4)
   for(const s of [-1,1])this.vertex(q.clone().addScaledVector(side,s),u+s*.248,v+.002+t*.496)
   if(t)this.strip()
  }
 }
}
// Broadleaf thickets start at a woody crown. Outer shoots fan out below
// the new upright growth. Mixing three profiles keeps the west hedge uneven.
function bush(index){
 const m=new Plant()
 for(let j=0;j<19;j++){
  const a=turn*j,level=(j+.5)/19,r=.32*sqrt(1-level**3)
  const node=radial(a,r*range(.77,1.13),.10+level*.52+range(-.04,.04))
  m.frond(V(0,.04,0),node)
  for(let k=0;k<8;k++){
   const dir=a+range(-1.6,1.6),rise=range(.26,.89)+level*.42
   const start=node.clone().multiplyScalar(range(.62,1.08))
   m.frond(start,radial(dir,1-level*.6,rise).setLength(range(.26,.42)))
  }
 }
 return m.finish('hedge36_'+index)
}
const profiles=[0,1,2].map(bush)
shapes.twig36=new T.CylinderGeometry(.27,.56,1,5,1,true)
function shrubAt(x,z,w,h,d,c){
 for(let i=0;i<5;i++){
  const axis=radial(turn*i,w*.14,h*.36),p=axis.clone().multiplyScalar(.5)
  put('twig36',x+p.x,-48+p.y,z+p.z,w*.022,axis.length(),w*.022,0x534436,new T.Quaternion().setFromUnitVectors(up,axis.normalize()))
 }
 put(choose(profiles),x,-48,z,w,h,d,c,range(0,6.28))
}
// 4–7. Lower hedges under the front sills, interrupted by the steps.
// 8–11. Keep the middle of the lawn clear and retain the rear planting groups.
for(const [x,z,w,h] of shrubs36){
 if(x===-122)shrubAt(x-39,z,w,h*range(.95,1.12),119,choose([cool,shadow,leaf]))
 else if(z===632)shrubAt(x===529?513:x===382?395:x,652,w*1.04,h*1.12,70,choose([leaf,lime]))
 else shrubAt(x,z,w,h,z<0?w*.93:w,shadow)
}
// Reserve the former shrubs' two profile choices and rotations.
for(let j=0;j<4;j++)rnd()
for(const p of [[203,652,52,48,51,lime],[407,676,86,56,78,lime],[464,670,68,51,74,leaf],
 [951,530,67,76,66,cool],[957,463,84,61,82,leaf],[951,395,74,60,78,shadow],
 [367,-638,84,59,91,cool],[113,-481,109,62,115,shadow]])shrubAt(...p)
// Photo 7. Staggered upward limbs with narrow sprays on a shared crown.
function spire(index){
 const m=new Plant()
 for(let j=0;j<83;j++){
  const t=j/87,a=turn*j+range(-.5,.5)
  const base=radial(a,.15*(1-t),.005+t*.87)
  const reach=.30*(1-t**2)*range(.58,1.11)
  m.frond(base,radial(a,reach,range(.16,.29)*(1-.44*t)),true)
 }
 return m.finish('juniper36_'+index)
}
const spikes=[0,1].map(spire)
function evergreen(x,z,w,h){
 for(let j=0;j<25;j++){
  const a=j*turn,r=sqrt(j/25),size=range(.27,.46)*w
  const q=radial(a,r*w*.32),length=h*(1-.53*r*r)*range(.81,1.08)
  const tilt=radial(a,r*w*.11,length).normalize()
  const rot=new T.Quaternion().setFromUnitVectors(up,tilt)
  put('twig36',x+q.x,-48+length*.32,z+q.z,size*.065,length*.64,size*.065,0x534436,rot)
  put(choose(spikes),x+q.x,-48,z+q.z,size,length,size,j%4?shadow:cool,rot)
 }
}
evergreen(979,686,154,244)
evergreen(-35,673,86,152)
evergreen(943,148,73,123)
// Curved ribbons grow from the base and arch down again at their tips.
// The same clumps soften the mulch line around the two front trunks.
const blades=new Plant()
for(let j=0;j<47;j++){
 const a=turn*j,d=range(.1,.53),h=range(.72,1.24),side=radial(a+1.57,.015)
 for(const t of [0,.38,.69,1]){
  const p=radial(a,d*(.16+.84*t*t),h*t*(1-1.52*d*t*t))
  for(const s of [-1,1])blades.vertex(p.clone().addScaledVector(side,s*(1-.92*t)))
  if(t)blades.strip()
 }
}
blades.finish('grass36')
function tuft(x,z,w,h){
 put('grass36',x,-48,z,w,h,w,choose([0x687636,0x46662c,0x94a454]),rnd()*6.28)
}
for(const [x,z] of [[398,864],[436,890],[493,901],[514,864],[924,765],[981,768],[1032,751],
 [1039,698],[26,812],[103,790],[200,1202],[316,1153],[537,1221],[530,1151]])tuft(x,z,range(32,49),range(23,41))
// Slightly crowned mulch, feathered down into the grass. Rough chips break
// the outlines. Horizontal rings are ordered clockwise when seen from above.
const earth=new Plant(),chips=new Plant()
function bed(x,z,rx,rz,n){
 const phase=range(0,6.28),center=earth.vertex(V(x,-46.5,z))
 function point(a,r,y){
  const k=r*(1+.023*sin(7*a+phase)+.017*sin(17*a))
  return V(x+rx*k*cos(a),y,z+rz*k*sin(a))
 }
 for(let j=0;j<=80;j++){
  const a=j*PI/40
  const k=earth.vertex(point(a,.89,-46.9))
  earth.vertex(point(a,1,-48.4))
  if(j){earth.f.push(center,k,k-2);earth.f.push(k-2,k,k-1,k-1,k,k+1)}
 }
 for(let j=0;j<n;j++){
  const r=sqrt(rnd()),p=point(rnd()*6.28,r,-46.35-r*.44)
  const a=rnd()*6.28,l=radial(a,range(1.4,4.7)),w=radial(a+1.57,range(.28,1.1))
  for(const s of [1,-1])for(const t of [-1,1])
   chips.vertex(p.clone().addScaledVector(w,s).addScaledVector(l,t))
  chips.strip()
 }
}
bed(359,1185,194,66,1450)
bed(462,865,80,60,300)
bed(980,690,103,94,300)
bed(82,667,153,63,340)
bed(459,654,101,52,230)
bed(49,773,82,65,230)
put(earth.finish('straw36'),0,0,0,1,1,1,0x71503b)
put(chips.finish('chips36'),0,0,0,1,1,1,0x997358)
// White blooms stand higher around the mailbox. Smaller warm flowers
// cluster separately along the curb, between the bright-leaved shrubs.
shrubAt(235,1170,46,40,45,lime)
shrubAt(519,1144,56,51,50,lime)
const petals=new Plant()
for(let j=0;j<6;j++){
 const a=PI*j/3,side=radial(a+1.57,1)
 for(const [d,w,h] of [[.13,.083,0],[.63,.32,.12],[.91,.22,.21],[1,.07,.27]]){
  for(const s of [-1,1])petals.vertex(radial(a,d,h).addScaledVector(side,s*w))
  if(d>.13)petals.strip()
 }
}
petals.finish('petal36')
shapes.pollen36=new T.IcosahedronGeometry(.27,0)
shapes.stalk36=new T.CylinderGeometry(.32,.5,1,4,1,true)
for(const [x,z,n,r,h,whiteFlower] of [[455,1195,44,30,52,true],[522,1197,22,17,46,true],[444,1182,18,23,43,true],
 [213,1219,9,11,14],[256,1204,11,14,17],[292,1227,10,13,14],[355,1190,14,15,19],[383,1212,16,17,17],
 [416,1204,10,10,22],[540,1188,7,8,15],[195,677,8,12,50],[381,663,12,14,78]]){
 shrubAt(x,z,r*1.8,h*.52,r*1.8,shadow)
 for(let j=0;j<n;j++){
  const a=turn*j,d=r*sqrt((j+.5)/n)
  const root=radial(a,d*.54,-48).add(V(x,0,z)),delta=radial(a,d*.57,h*range(.56,1.12))
  const p=root.clone().add(delta),mid=root.clone().addScaledVector(delta,.5)
  group='R36 fixed summer flowers';put('stalk36',mid.x,mid.y,mid.z,.53,delta.length(),.53,0x527331,new T.Quaternion().setFromUnitVectors(up,delta.normalize()))
  const normal=radial(a,rnd(),range(.28,1)).normalize(),rot=new T.Quaternion().setFromUnitVectors(up,normal)
  const size=range(1.85,3.18)
  put('petal36',p.x,p.y,p.z,size,size,size,whiteFlower?0xfff9e7:choose([0xee5622,0xb82f14]),rot)
  p.addScaledVector(normal,size*.095)
  put('pollen36',p.x,p.y,p.z,size,size*.74,size,0xd49525,rot);group='R36 fixed planting'
 }
}
// Photos 4–6. Low pale slab and two short, flared feet just west of
// the pine. Leave the walk between the bench and hedge unobstructed.
group='R36 fixed bench'
{
 const x=-14,z=762,stone=0xe6e6df,lip=0xd5d6d0
 const foot=shapes.benchFoot36=cube.clone(),p=foot.attributes.position
 for(let i=0;i<p.count;i++){
  const flare=1-p.getY(i)*.42
  p.setXYZ(i,p.getX(i)*flare,p.getY(i),p.getZ(i)*flare)
 }
 foot.computeVertexNormals()
 for(const cx of [x-17,x+17]){
  b(cx,-47,z,10,2,16,lip)
  put('benchFoot36',cx,-39.5,z,7,13,12,stone)
  b(cx,-32,z,10,2,15,lip)
 }
 b(x,-30.4,z,48,1.25,16,lip)
 b(x,-28.5,z,50,2.6,18,stone)
 b(x,-26.9,z,49,.67,17,0xeeeee9)
}

 }
 {
// June 22, #8–12. Grass meets the bay, shed and fence. The pine straw and
// exposed soil at the condenser stay visible. Cut height, tufts left by
// the mower at the walls, and the blend into neighbouring lawns are estimates.
// All measurements are in the exterior grid (21 units per foot).
const {abs,cos,sin,min,max,sqrt,PI}=Math
let state=22062003
const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
const edges=[],surfaces=[]
// A clockwise perimeter in the site drawing has its exposed side at
// (dz,-dx). Clip the complete clump, including its tips, at hard surfaces.
function outline(points,weight=1){
 const sides=[]
 for(let i=0;i<points.length;i++){
  const [x,z]=points[i],[u,v]=points[(i+1)%points.length]
  const len=Math.hypot(u-x,v-z),dx=(u-x)/len,dz=(v-z)/len
  const side={x,z,u,v,len,dx,dz,weight}
  sides.push(side)
  if(weight)edges.push(side)
 }
 const X=points.map(p=>p[0]),Z=points.map(p=>p[1])
 surfaces.push({sides,l:min(...X),r:max(...X),n:min(...Z),s:max(...Z)})
}
const rect=(l,n,r,s,w)=>outline([[l,n],[r,n],[r,s],[l,s]],w)
// Outer faces of the foundation and projecting dining bay, then brick
// landing, east door threshold and one yellow shed with its projecting sill.
outline([[-7.5,-5],[-1,-5],[43,-52],[161,-52],[205,-6.5],
 [888.5,-6.5],[888.5,636.5],[584.5,636.5],[584.5,594.6],[-7.5,594.6]])
rect(242.5,593,345.5,729.5)
rect(888.5,212.5,935.5,287.5)
rect(387,-1728,629,-1422)
rect(385.5,-1423.5,630.5,-1410.5)
for(const x of [386,630])for(const z of [-1730,-1420])rect(x-4,z-4,x+4,z+4,0)
// Deck soil, equipment edging, bottom riser and the bin beside it.
rect(373,-290,595,0)
rect(595,-120.8,736.8,-5)
rect(590,-286.5,647,-217.5)
rect(610,-204,642,-172,.5)
for(const z of [-284,-220])rect(643.25,z-3.55,650.35,z+3.55,0)
// Pavement follows the actual slab and curb edges, including both flares.
for(const shape of hard37)outline(shape,.72)
// Fence boards run right along the angled lot line. Generate on both
// sides of each open gate and leave the passage itself fully grassed.
function boards(x,z,u,v){
 const len=Math.hypot(u-x,v-z),a=1.5*(v-z)/len,b=1.5*(x-u)/len
 outline([[x+a,z+b],[u+a,v+b],[u-a,v-b],[x-a,z-b]],.73)
}
for(let i=2;i<6;i++)boards(...boundary[i],...boundary[i+1])
boards(0,72,-24,72)
boards(-113,72,-107,-9)
boards(1067,76,1067,-88)
for(const [,m] of batches.get('Cedar fenceblock').items){
 const a=m.elements,x=a[12],z=a[14]
 if(a[5]===130)rect(x-3.5,z-3.5,x+3.5,z+3.5,0)
}
edges.push({x:1190,z:1254,len:1320,dx:-1,dz:0,weight:.55})
// Reuse the actual planting bed contours. The outer ring is slightly
// below grade, so interpolate to the point where it emerges from the lawn.
const bed=shapes.straw36.attributes.position
for(let k=0;k<bed.count;k+=163){
 const ring=[]
 for(let i=k+1;i<k+161;i+=2){
  const t=(floor-bed.getY(i))/(bed.getY(i+1)-bed.getY(i))
  ring.push([bed.getX(i)*(1-t)+bed.getX(i+1)*t,bed.getZ(i)*(1-t)+bed.getZ(i+1)*t])
 }
 outline(ring,0)
}
for(const [,m] of batches.get('June35 fixedround').items){
 const a=m.elements
 if(a[13]>-47.5)continue
 const ring=[]
 for(let i=0;i<16;i++){
  const x=cos(i*PI/8)*.5,z=sin(i*PI/8)*.5
  ring.push([a[12]+a[0]*x+a[8]*z,a[14]+a[2]*x+a[10]*z])
 }
 outline(ring,0)
}
// Clearance in the horizontal plane. Bounding boxes skip distant faces.
// The three long fence runs enclose the rear yard only.
function clearance(x,z){
 if(z>=1254)return 0
 if(z<76)for(let i=2;i<5;i++){
  const [a,b]=boundary[i],[c,d]=boundary[i+1]
  if((c-a)*(z-b)<(d-b)*(x-a))return 0
 }
 let best=min(3,1254-z)**2
 for(const o of surfaces){
  if(x<o.l-3||x>o.r+3||z<o.n-3||z>o.s+3)continue
  let inside=false
  for(const p of o.sides){
   if((z>p.z)!==(z>p.v)&&x<p.x+(z-p.z)*p.dx/p.dz)inside=!inside
   const a=x-p.x,b=z-p.z,t=min(p.len,max(0,a*p.dx+b*p.dz))
   best=min(best,(a-t*p.dx)**2+(b-t*p.dz)**2)
  }
  if(inside)return 0
 }
 return sqrt(best)
}
// Three individual tapered blades per instance. Lean and fan angle vary
// through rotation and scale. The slightly raised normals give the tips
// some of the diffuse top light that reaches the mown lawn beneath them.
const g=shapes.cut36=new T.BufferGeometry()
g.setAttribute('position',new T.Float32BufferAttribute([
 -.22,0,.23, -.56,0,.03, -.87,.81,.68,
 .07,0,-.23, .42,0,-.36, .04,1,-.91,
 .31,0,.31, .12,0,.64, .85,.69,.74
],3))
g.computeVertexNormals()
const normals=g.attributes.normal
for(let i=0;i<normals.count;i++){
 const n=new T.Vector3().fromBufferAttribute(normals,i)
 n.y=1.45
 normals.setXYZ(i,...n.normalize().toArray())
}
group='R36 fixed lawn'
const shades=[0x435e29,0x516c31,0x607d3a,0x718840,0x859549]
function grow(x,z,edge=0){
 const room=clearance(x,z)
 if(room<.36)return
 const patch=sin(x*.063+sin(z*.101))+sin(z*.034-x*.019)+.6*sin(x*.26+z*.21)
 const hue=min(4,max(0,Math.floor(1.02+rnd()*3+patch*.54)))
 const wide=min(room*.88,1.23+1.25*rnd())
 const height=3.08+2.1*rnd()+patch*.28+edge*(.6+rnd())
 put('cut36',x,floor-.12,z,wide,height,wide,shades[hue],rnd()*2*PI)
}
// Randomize within small cells across the whole yard, including the strip
// behind the shed. Taper out beyond the hedges, only on unfenced sides.
const step=7.4
for(let i=-240;i<1300;i+=step)for(let j=-2220;j<1254;j+=step){
 const x=i+step*rnd(),z=j+step*rnd()
 if(z>76&&(x< -119-rnd()*121||x>1160+rnd()*140))continue
 grow(x,z)
}
// Extra shoots reach the actual faces. The offsets spread continuously
// into open turf so there is no second line where the border ends.
for(const {x,z,len,dx,dz,weight} of edges){
 for(let t=rnd();t<len;t+=(.79+1.22*rnd())/weight){
  const d=.46+1.12*rnd()
  grow(x+dx*t+dz*d,z+dz*t-dx*d,1)
  for(let k=0;k<2;k++){
   const q=t+1.42*(rnd()-.5),r=1.3+29*rnd()**2.25
   grow(x+dx*q+dz*r,z+dz*q-dx*r,1-r/31)
  }
 }
}

 }
 {
// Estimate, looking toward the ball field. Local u follows the rear boards
// to the northeast, v points back toward the shed. 21 units per foot.
const {sin,cos,PI,abs,max,min}=Math
const tau=2*PI, pigment=new Map()
const paper=0xf1e8cf, age=0xd6c4a1, foil=0xbec4be, grey=0x737772,
 red=0xba3124, blue=0x22568c, gold=0xe6a92f, dark=0x412a23,
 bun=0xd28c42, crumb=0xffdb95, frank=0x983b21, bite=0xd68461
const [west,tip]=boundary.slice(3), slope=Math.atan2(tip[1]-west[1],tip[0]-west[0])
const line=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i))
const loop=(n,fn)=>line(n,(t,i)=>fn(t*tau,i))
const footprints=[]
let point
function place(u,v,angle,w,d,round=false){
 const x=u*cos(slope)-v*sin(slope),z=v*cos(slope)+u*sin(slope)
 const c=cos(slope+angle),s=sin(slope+angle)
 point=([a,b,d])=>[x+a*c-d*s,b,z+a*s+d*c]
 footprints.push((dx,dz)=>{
  const a=dx-x,b=dz-z
  return round ? a*a+b*b<w*w : abs(a*c+b*s)<w&&abs(b*c-a*s)<d
 })
}
function strip(a,b,color,flip=false){
 for(let i=0;i<a.length-1;i++){
  const col=typeof color==='function'?color(i):color
  if(!pigment.has(col))pigment.set(col,[])
  const row=pigment.get(col)
  const [p,q,r,t]=[a[i],a[i+1],b[i+1],b[i]].map(point)
  if(flip)row.push(...p,...r,...q,...p,...t,...r)
  else row.push(...p,...q,...r,...p,...r,...t)
 }
}
function spot(x,y,z,w,d,col){
 const ring=r=>loop(12,a=>[x+r*w*cos(a),y,z+r*d*sin(a)])
 strip(ring(.01),ring(1),col)
}
// A tipped tapered cup or a short aluminium can. The lip rolls over into
// the darker interior. Collapse the sidewall and ovalise the rim together.
function drink(u,v,angle,col,can=false,flat=0){
 const L=can?8.45:10.4-flat*2.6
 place(u,v,angle,L/2+1.6,can?4:5.2)
 const section=(t,r=0)=>loop(22,a=>{
  const fold=sin(PI*t)*flat, k=(can?2.25:2.25+1.04*t)+r
  const y=k*(1-flat*.71)*cos(a)+fold*(.27*sin(3*a)+.29*sin(11*t))
  const z=k*(1+flat*.32)*sin(a)+fold*(.21*sin(4*a)+.65*sin(8*t))
  return [(t-.5)*L+fold*.61*cos(3*a),.29+(can?2.25:2.25+1.04*t)*(1-flat*.71)+y,z]
 })
 let prev=section(0,-2.22)
 function more(t,r,c){
  const next=section(t,r)
  strip(prev,next,c)
  prev=next
 }
 more(0,can?-.39:0,can?grey:age)
 if(can)more(.07,0,foil)
 more(.15,0,col)
 more(.19,0,paper)
 more(.31,0,col)
 more(.54,-.36*flat,i=>i%11<5?paper:col)
 more(.72,0,col)
 more(.76,0,can?foil:gold)
 more(.91,0,col)
 if(can){
  more(.98,-.45,foil);more(1,-.39,grey);more(1,-.56,foil)
  more(.975,-.67,grey);more(.975,-2.21,foil)
  for(const [dy,w,h,c,dx] of [[-.74,.52,.67,dark,0],[.32,.47,.81,grey,.04],[.53,.28,.39,foil,.07]]){
   const ring=r=>loop(14,a=>[.48*L+dx,2.54+dy+r*h*cos(a),r*w*sin(a)])
   strip(ring(.02),ring(1),c,true)
  }
 }else{
  more(.97,0,paper);more(.985,.15,paper);more(1,.10,paper)
  more(1,-.07,paper);more(.76,-.07,age);more(.03,-.07,age)
  more(.03,-2.25,grey)
 }
}
function straw(u,v,angle,col){
 place(u,v,angle,7.7,1.45)
 const ring=(x,r)=>loop(9,a=>[x,.54+r*cos(a)+.09*sin(x),r*sin(a)+max(x-3,0)*.51])
 for(const [x,q] of [[-6,3],[3,6.4]])strip(ring(x,.22),ring(q,.22),i=>i%4===0?col:paper)
 strip(ring(6.4,.22),ring(6.4,.16),paper)
 strip(ring(6.4,.16),ring(5,.16),grey)
}
// Stamped, fluted paper rim with two dried grease marks and crumbs.
// Model the broken rolls and sausage separately, with a scalloped bite.
function plate(u,v,angle,food){
 place(u,v,angle,9.5,9.5,true)
 const ring=(r,h,k)=>loop(76,(a,i)=>[r*cos(a),h+k*(i%2+.55*sin(3*a)),r*sin(a)])
 const flat=ring(5.8,.39,0),ridge=ring(7.27,1.65,.25),lip=ring(7.95,1.59,.21)
 strip(ring(.01,.39,0),flat,paper);strip(flat,ridge,paper)
 strip(ridge,lip,paper);strip(lip,ring(7.95,1.39,.2),age)
 spot(1.9,.414,-1,2.91,1.58,age);spot(-2,.422,1,1.62,1.74,age)
 spot(2.55,.444,2.31,1.16,.32,red)
 for(let i=0;i<8;i++)spot(4*cos(i*2.71),.46,3.42*sin(4*i),.31,.18,i%2?bun:gold)
 if(!food)return
 function roll(y,z,h,w,c,inside,length){
  const end=2.65+length-.46*z*z
  const section=(x,r,cut=false)=>loop(14,a=>[
   x+(cut?.24*cos(4*a)+.36*sin(a):0),y+r*h*cos(a),z+r*w*sin(a)])
  let last=section(-4,.015)
  for(const [x,r,jag,tint] of [[-3.65,.77,false,c],[-2.79,1,false,c],[end,1,true,c],[end-.25,.014,true,inside]]){
   const next=section(x,r,jag)
   strip(last,next,tint)
   last=next
  }
 }
 for(const sign of [-1,1])roll(1.72,sign*1.08,1.3,.95,bun,crumb,0)
 roll(2.31,0,1,.95,frank,bite,.32)
 const dab=x=>loop(6,a=>[x,3.28+.155*cos(a),.31*sin(x*4)+.16*sin(a)])
 for(let i=0;i<24;i++)strip(dab(i*.219-2.88),dab((i+1)*.219-2.88),gold)
}
// Folded napkins, twisted sweets wrappers and burst foil snack bags.
// Thin strips along the ends mimic the heat seal. Leave the split end
// of each packet open so the silver lining shows between the torn corners.
function packet(u,v,angle,col,napkin=false,big=false){
 const L=big?13:napkin?8:6.85,W=big?8.85:napkin?6:3.64
 place(u,v,angle,L/2+2,W/2+1.9)
 const n=big?14:8,seed=u*6.5
 function rib(t,top){
  return line(n,(s,i)=>{
   const edge=abs(s-.5)*2,crease=sin(3.71*i+22*t+seed)*.45+sin(9*s+seed+t*6)
   const seal=t<.1||t>.9
   const puff=big?1.92:napkin?1.01:.88
   const width=big||napkin?1:1-.53*cos((t-.5)*10)**8
   const lift=napkin?.67+.38*crease:seal?.26+.13*crease:
    .055+puff*(1-edge**3)*(.66+.31*crease)
   return [L*(t-.5)+(t===1?.46*(i%2)+.35*sin(i):.17*crease),
    .19+.16*edge+.14*sin(i+6*t)+(top?lift:0),
    (s-.5)*W*width+.26*crease]
  })
 }
 let a=rib(0,true),b=rib(0,false)
 strip(b,a,napkin?age:foil)
 const rows=[.05,.09,.26,.37,.49,.58,.73,.89,.94,1]
 for(const t of rows){
  const p=rib(t,true),q=rib(t,false)
  strip(a,p,i=>{
   if(napkin)return i===1&&t===.73?age:paper
   if(t<.1||t>.9)return i%2?foil:grey
   if(t===.26||t===.89)return col
   const center=abs((i+.5)/n-.5)
   if(center<(t===.37||t===.73?.24:.36))return (i%3&&t===.49)?paper:big?red:gold
   return col
  })
  strip(b,q,napkin?age:foil,true)
  for(const i of [0,n])strip([a[i],p[i]],[b[i],q[i]],napkin?age:col,i===n)
  a=p;b=q
 }
 if(!big)strip(a,b,napkin?age:foil)
}
// The small group in the corner, then increasingly isolated pieces.
plate(1,1,-.43,true)
drink(-16,-4,.92,red)
drink(13,-9,1.99,blue,true,.14)
packet(21,4,.32,gold,false,true)
packet(-10,9,2,age,true)
packet(11,15,-.81,blue)
straw(-4,-12,.48,red)
drink(32,-18,-.29,blue,false,.86)
packet(-44,2,.06,red)
straw(-93,-17,-1.26,blue)
plate(-132,-9,1.73,false)
packet(-151,-21,1.66,blue,true)
drink(-144,-2,2.8,red,true,.34)
packet(-263,-17,.71,blue,false,true)
drink(-292,11,-1.2,age,false,.69)
packet(-415,-12,2.7,red,true)
drink(-641,-24,1.32,blue)
packet(-658,-19,-.35,red)
plate(-695,-6,-1.83,true)
drink(-719,4,.61,red,true)
packet(-909,-14,2.33,gold,true)
// Press the blades beneath the paper without removing a single tuft or
// advancing the lawn random stream. The longest tips lean about two units.
// Browser batches split the lawn by pigment. The scene export combines it.
for(const batch of batches.values()){
 if(batch.group!=='R36 fixed lawn'||batch.type!=='cut36')continue
 for(const [,m] of batch.items){
 const a=m.elements,x=a[12]-786,z=a[14]+2057
 if(x>55||x< -710||z< -100||z>680)continue
 if(footprints.some(hit=>hit(x,z)))a[5]=.16
 }
}
group='R36 loose litter'
for(const [c,v] of pigment){
 const key='litter36_'+c.toString(16),g=shapes[key]=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3))
 g.computeVertexNormals()
 put(key,786,floor,-2057,1,1,1,c)
}

 }
 {
// Rear half bath. #12 shows the side of the blue-green casting. Its center
// follows the exterior sash. Site coordinates are east, up, south in 21/ft.
group='R36 fixed meter'
const X=837,Z=-22, {PI,sin,cos}=Math
const enamel=0x779995,edge=0x93ada6,dark=0x426462,joint=0x334846,
 metal=0x8d958e,aged=0x6c736b,face=0xefe9ce,ink=0x263437,stamp=0x983629
const hex=shapes.meterNut=new T.CylinderGeometry(.5,.5,1,6).toNonIndexed()
hex.computeVertexNormals()
const nut=(x,y,z,d,h,c,tilt=0)=>put('meterNut',x,y,z,d,h,d,c,0,tilt)
const disk=(x,y,z,d,h,c)=>cyl(x,y,z,d,h,d,c,0,PI/2)
const riser=(x,lo,hi,d,c)=>cyl(x,(lo+hi)/2,Z,d,hi-lo,d,c)

// Sand-cast chambers. Taper each half below the register and roll the
// shoulders into two raised horizontal flanges with separate packing.
function chamber(key,rows,col){
 const pos=[],idx=[],n=36
 for(const [height,w,d] of rows){
  for(let i=0;i<n;i++){
   const a=i*2*PI/n,k=pos.length/3,j=(i+1)%n-i+k
   const round=t=>Math.sign(t)*Math.abs(t)**.6
   pos.push(round(cos(a))*w,height,round(sin(a))*d)
   if(k>=n)idx.push(k-n,k,j-n,j-n,k,j)
  }
 }
 const r=pos.length/3
 pos.push(0,rows[0][0],0,0,rows.at(-1)[0],0)
 for(let i=0;i<n;i++){
  const j=(i+1)%n
  idx.push(r,i,j,r+1,r-n+j,r-n+i)
 }
 const g=shapes[key]=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setIndex(idx);g.computeVertexNormals()
 put(key,X,0,Z,1,1,1,col)
}
chamber('meterBowl',[[-30,4.6,4],[-29.6,6.6,5.6],[-28.4,8.1,7],[-26.3,9.1,8],
 [-23.6,9.5,8.4],[-19,9.65,8.65],[-9.8,9.6,8.4],[-8.6,9.45,8.2],
 [-6.7,8.8,7.6],[-5.6,7.9,6.8],[-5.4,6.6,5.3]],enamel)
for(const [i,y] of [-20,-9].entries()){
 chamber('meterLip'+i,[[y-1,9.6,8.5],[y-.78,10.65,9.46],
  [y-.55,10.96,9.74],[y+.55,10.96,9.74],[y+.8,10.65,9.46],[y+1,9.6,8.5]],edge)
 chamber('meterSeal'+i,[[y-.13,11.02,9.8],[y+.13,11.02,9.8]],dark)
 for(const s of [-1,1])for(const t of [-1,1]){
  const x=X+s*9.42,z=Z+t*6.15
  cyl(x,y,z,2.42,1.68,2.42,enamel)
  nut(x,y+1.12,z,1.69,.63,aged)
  cyl(x,y-.99,z,1.28,.44,1.28,dark)
 }
}
// The leading edge of each cast rib blends into the rounded underside.
for(const s of [-1,1])for(const t of [-1,1]){
 const x=X+s*6.68
 pole([x,-19,Z+t*7.9],[x,-25.3,Z+t*7.2],1.12,edge)
 pole([x,-25.3,Z+t*7.2],[x-s*1.2,-28.8,Z+t*5.9],1.12,edge)
}

// Pale, recessed mechanical register. The four pointers alternate directions.
// Only the edge of the register is visible in #12. Readings are illustrative.
const Y=-14.4
b(X,Y,-31.2,13.65,8.76,3.84,edge)
b(X,Y,-33.25,13.13,8.18,.37,joint)
b(X,Y,-33.74,12.84,7.95,.68,0xd6dfd1)
b(X,Y,-34.1,11.84,7.16,.16,face)
for(const x of [X-5.63,X+5.63])for(const y of [Y-3.21,Y+3.21]){
 disk(x,y,-34.22,.5,.14,metal)
 b(x,y,-34.3,.36,.06,.05,ink,0,0,.7)
}
function dial(dx,dy,r,a,c){
 const x=X+dx,y=Y+dy
 disk(x,y,-34.21,2*r,.1,c)
 disk(x,y,-34.27,1.85*r,.06,face)
 for(let i=0;i<10;i++){
  const t=i*.2*PI
  b(x+.77*r*sin(t),y+.77*r*cos(t),-34.32,.087*r,.25*r,.065,c,0,0,-t)
 }
 b(x+.31*r*sin(a),y+.31*r*cos(a),-34.37,.128*r,.9*r,.07,c,0,0,-a)
 disk(x,y,-34.39,.288*r,.21,c)
}
for(const [i,a] of [-1.1,2.53,-.19,1.15].entries())dial((i-1.5)*2.65,.84,1.17,a,ink)
dial(2.88,-1.86,.89,-1.5,stamp);dial(-2.88,-1.86,.89,2.17,ink)
b(X,Y+2.65,-34.23,6.1,.17,.11,ink)
b(X,Y-2.47,-34.23,2.88,.22,.11,stamp)
// Short unit legend, read from the yard looking south.
const letters=['111100100100111','101101101101111','111100110100100','111010010010010']
letters.forEach((bits,i)=>{
 for(let n=0;n<bits.length;n++)if(bits[n]==='1')
  b(X+(8.5-i*5-n%3)*.152,Y-1.43-Math.floor(n/3)*.181,-34.23,.154,.183,.11,ink)
})

// Threaded meter spuds, union nuts, sweep elbows and wall escutcheon.
const inlet=X+5.25,outlet=X-5.25,service=X+22
shapes.meterBend=new T.TorusGeometry(2.5,1.14,12,12,PI/2)
for(const x of [inlet,outlet,service]){
 const bottom=x===service?floor-.7:-6.9
 riser(x,bottom,4.53,2.22,x===service?metal:enamel)
 if(x!==service){
  riser(x,-6.43,-4.38,4.85,edge)
  riser(x,-4.38,-3.13,3.48,enamel)
  riser(x,-3.13,-2.8,3.6,joint)
  nut(x,-1.75,Z,4.78,2.1,metal)
  riser(x,-.72,.11,3.89,aged)
  for(let i=0;i<3;i++)riser(x,.12+i*.37,.3+i*.37,2.43,dark)
 }
 riser(x,3.24,4.63,2.99,edge)
 put('meterBend',x===service?x-2.5:x===inlet?x+2.5:x,4.5,x===outlet?Z+2.5:Z,
  1,1,1,enamel,x===inlet?PI:x===outlet?PI/2:0)
}
pole([inlet+2.48,7,Z],[service-2.48,7,Z],2.25,enamel)
for(const x of [inlet+3,service-3])cyl(x,7,Z,3,1.4,3,edge,0,0,PI/2)
pole([outlet,7,Z+2.48],[outlet,7,-5.2],2.25,enamel)
disk(outlet,7,Z+3,3,1.38,edge)
disk(outlet,7,-7.13,5.56,1.85,aged)
disk(outlet,7,-8.3,4.13,.67,edge)
// Low green riser sleeve, stop and round diaphragm regulator.
riser(service,floor-.7,-34,2.98,dark)
riser(service,-35,-33,3.4,aged)
nut(service,-30,Z,4.1,2.16,metal)
riser(service,-29,-23,3.86,enamel)
disk(service,-26,Z-2.04,3.15,1.36,aged)
b(service,-26,Z-3.04,1.06,3.2,.88,0x977751)
nut(service,-22,Z,4.1,2.16,metal)
riser(service,-16,-6,4.45,dark)
for(const y of [-16,-6])nut(service,y,Z,4.9,1.6,metal)
ball(service,-11,Z-2,11.5,11.5,6.45,enamel)
disk(service,-11,Z-3.7,12.8,1.39,edge)
disk(service,-11,Z-3.8,12.94,.24,dark)
ball(service,-11,Z-4.24,10.06,10.06,5.79,enamel)
for(let i=0;i<8;i++){
 const a=PI*i/4
 nut(service+5.58*cos(a),-11+5.58*sin(a),Z-4.56,.97,.57,aged,PI/2)
}
disk(service,-11,Z-7.11,4.19,2.06,edge)
nut(service,-11,Z-8.45,3.81,1.1,dark,PI/2)
cyl(service,-16.91,Z-5.76,2.41,4.81,2.41,enamel)
cyl(service,-19.11,Z-5.76,3,.83,3,edge)
cyl(service,-19.56,Z-5.76,2.17,.12,2.17,joint)
solid(X,-20.5,23,29)
solid(service,-21.5,14,21)

 }
 {
 const christmasTree={x:51,z:531}
{
// Christmas morning · photos 29, 30 and 34. Coordinates below are offsets
// from the trunk. Front is toward the photographer just east of north.
{
 const {x:cx,z:cz}=christmasTree,base='R36 Christmas tree'
 const previous=group,pi=Math.PI,tau=2*pi,{sin,cos,sqrt,abs}=Math
 let state=12252003
 const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const mix=(a,b)=>a+(b-a)*random(),pick=a=>a[Math.floor(a.length*random())]
 const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),up=vec(0,1,0)
 const point=(a,x,y,z)=>vec(x*cos(a)+z*sin(a),y,z*cos(a)-x*sin(a))
 const polar=(a,y,r)=>point(a,0,y,r)
 const face=pi-.81
 const shape=(id,v,f)=>{
  const g=shapes[id]=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  g.setIndex(f);g.computeVertexNormals()
 }
 const piece=(id,p,w,h,d,color,rot=0,tilt=0,roll=0)=>put(id,cx+p.x,p.y,cz+p.z,w,h,d,color,rot,tilt,roll)
 const axis=(id,p,q,w,d,c,spin=0)=>{
  const dir=q.clone().sub(p),len=dir.length()
  const orient=new T.Quaternion().setFromUnitVectors(up,dir.normalize())
  if(spin)orient.multiply(new T.Quaternion().setFromAxisAngle(up,spin))
  piece(id,p.clone().lerp(q,.5),w,len,d,c,orient)
 }
 const wire=(p,q,w,c)=>axis('ctWire',p,q,w,w,c)
 // Turned parts. Rings run from bottom to top. Poles use just one vertex.
 function lathe(id,n,rings){
  const v=[],f=[]
  let prev
  for(const [y,r] of rings){
   const ring=[]
   for(let i=0;i<n;i++){
    const a=tau*i/n
    ring.push(i&&!r?ring[0]:v.length/3)
    if(r||!i)v.push(r*sin(a),y,r*cos(a))
   }
   if(prev)for(let i=0;i<n;i++){
    const j=(i+1)%n
    if(prev[i]!==prev[j])f.push(prev[i],prev[j],ring[i])
    if(ring[i]!==ring[j])f.push(ring[i],prev[j],ring[j])
   }
   prev=ring
  }
  shape(id,v,f)
 }
 const spindle=[[-.5,0],[-.31,.39],[0,.5],[.31,.39],[.5,0]]
 lathe('ctPearl',5,spindle)
 lathe('ctBead',4,[[-.5,0],[0,.5],[.5,0]])
 lathe('ctGem',9,Array.from({length:7},(_,i)=>[-cos(pi*i/6)*.5,i===6?0:sin(pi*i/6)*.5]))
 lathe('ctWire',3,[[-.5,.54],[.5,.54]])
 lathe('ctStalk',5,[[-.5,.5],[.5,.12]])
 lathe('ctCone',8,[[-.5,0],[-.5,.5],[.5,0]])
 lathe('ctPost',7,[[-.5,0],[-.5,.5],[.5,.5],[.5,0]])
 lathe('ctLight',5,[[-.5,0],[-.29,.49],[.2,.42],[.5,0]])
 lathe('ctBell',10,[[-.49,0],[-.5,.5],[-.43,.5],[-.32,.39],[.23,.29],[.39,.19],[.44,0]])
 lathe('ctDrop',9,[[-.5,0],[-.38,.17],[-.2,.39],[.07,.5],[.29,.38],[.5,0]])
 const fir=0x143121,deep=0x0b2119,cord=0x142e23,bronze=0x88512c,gold=0xe3ae51,silver=0xd3d1c9
 const ivory=0xfff6df,red=0xb3172a,blue=0x194798,wine=0x741731,pink=0xeea8b0
 // Each spray has a solid, shaded spine and separate tapered prongs. A second,
 // finer mesh is instanced on the terminal shoots where needles break the outline.
 function spray(id,n,tips){
  const v=[],f=[]
  const vertex=(r,a,y)=>{v.push(r*sin(a),y,r*cos(a));return v.length/3-1}
  const roots=[],mid=[]
  for(let i=0;i<n;i++){
   const a=tau*i/n
   roots.push(vertex(.21,a,-.5))
   mid.push(vertex(mix(.22,.29),a,-.12))
  }
  const apex=vertex(0,0,.5)
  for(let i=0;i<n;i++){
   const j=(i+1)%n
   f.push(roots[i],roots[j],mid[i],mid[i],roots[j],mid[j],mid[i],mid[j],apex)
  }
  // Thin alternating blades. The root is inside the shoot so each new
  // needle has a dark base, but catches light independently at the tip.
  for(let i=0;i<tips;i++){
   const a=2.399963*i,t=(i+random())/tips,y=-.48+.862*t
   const radius=.24+.35*sin(pi*(.17+.84*t))
   const h=mix(.092,.208)*(1.02-.34*t),s=tips>35?.097:.22
   const k=vertex(.08,a-s,y-.037)
   vertex(mix(.86,1.12)*radius,a+mix(-.22,.22),y+h)
   vertex(.09,a+s,y+.053)
   f.push(k,k+1,k+2)
  }
  shape(id,v,f)
 }
 spray('ctSpray',3,29)
 spray('ctFine',4,77)
 const stable=state
 spray('ctCore',3,8)
 state=stable
 group=base
 piece('ctStalk',vec(0,70,0),4.17,140,4.17,0x58422c)
 piece('round',vec(0,6,0),11,9,11,deep)
 // Gathered velvet skirt and narrow cream binding on the carpet.
 function frill(id,n,rows,folds){
  const v=[],f=[]
  for(const [y,r,amp,wave] of rows)for(let i=0;i<n;i++){
   const a=tau*i/n,crease=.72*sin(folds*a)+.34*sin((folds+3)*a+.7)
   const k=v.length/3,j=i===n-1?k+1-n:k+1
   const width=r+amp*crease
   v.push(width*sin(a),y+wave*crease,width*cos(a))
   if(k>=n)f.push(k-n,j-n,k,k,j-n,j)
  }
  shape(id,v,f)
 }
 frill('ctSkirt',88,[[.18,38,1.3,.05],[.82,34,1.4,.55],[1.12,16,.6,.55],[5,4,.25,.14]],12)
 frill('ctBinding',88,[[.15,38.35,1.3,.04],[.31,37.61,1.31,.07]],12)
 piece('ctSkirt',vec(),1,1,1,0x8e1c32)
 piece('ctBinding',vec(),1,1,1,0xe2caa6)
 // Top shoots fork either side of the angel. Wide lower whorls droop,
 // then turn back up. Break the tier spacing and vary the dominant tips.
 const tiers=[[24,40,19],[34,41,18],[44,40,17],[54,39,16],[64,36,15],[73,34,15],[82,32,14],
              [91,29,14],[100,26,13],[109,22,11],[117,18,9],[124,14,7]]
 const profile=y=>Math.min(39.5,43-(Math.max(0,y-41)*.24+Math.max(0,y-87)*.19))
 const greens=[0x173b29,0x193c27,0x21432a,0x24442e,0x2b4b30,0x355136]
 let offset=0
 for(const [h,r,n] of tiers){
  offset+=2.399963
  for(let i=0;i<n;i++){
   const a=offset+tau*(i+mix(-.21,.21))/n
   const reach=r*mix(.88,1.055),v=h+mix(-3.5,3.5)
   const bend=mix(-.13,.13),rise=mix(1.6,5.3),back=cos(a-face)<-.35
   const start=polar(a,v+mix(1,4)+(h<25?1.32:0),1),elbow=polar(a,v,reach*.72),tip=polar(a+bend,v+rise,reach)
   axis('ctStalk',start,tip,1.09,1.09,0x413822)
   axis('ctCore',start,elbow,16,17,pick([deep,fir,0x0c2519]),mix(0,pi))
   axis('ctSpray',start.clone().lerp(elbow,.59),tip,6.5,6,pick(greens),mix(0,pi))
   const count=back?3:reach>29?5:4
   for(let k=0;k<count;k++){
    const u=.36+.52*(k+random())/count
    const sign=k%2?1:-1
    const p=start.clone().lerp(elbow,u),len=Math.min(16,reach*(1-.57*u))*mix(.74,1)
    const q=p.clone().add(polar(a+sign*mix(.41,1.04),mix(-3.2,6.7),len))
    const w=(1.4-u)*mix(6.4,9.2)
    axis(back||k===0?'ctCore':'ctSpray',p,q,w,w,pick(k<2?[fir,deep,greens[0]]:greens),mix(0,tau))
    if(!back&&k===count-1&&h>24){
     const twig=q.clone().add(polar(a-.19*sign,2.84,4.46))
     axis('ctFine',p.clone().lerp(q,.69),twig,3.44,3.15,greens[(i+1)%5],a)
    }
   }
   const p=elbow.clone().lerp(tip,.19)
   axis(back?'ctSpray':'ctFine',p,tip,mix(2.8,4.2),mix(3,4.5),pick(greens),mix(0,pi))
  }
 }
 for(const [x,z,y] of [[-9,3,143],[10,0,139],[3,-4,137]]){
  const p=vec(0,128,0),q=point(face,x*.75,132,z),s=point(face,x,y,z)
  axis('ctFine',p,q,2.5,2.5,greens[1]);axis('ctFine',q,s,2.5,2.5,greens[3])
 }
 // Lights on a single loose wire. Give the coordinator each glowing filament's
 // actual centre, one transform per bulb, isolated from sockets and cable.
 const bulbs=[0xff2254,0xff8636,0x31ea98,0x689eff,0xd6eaff]
 let last=null,jump=0
 for(let t=0;t<12.13;){
  const a=t*tau-.2,h=23+8.47*t+2.7*sin(3*a)+mix(-1,1)
  const r=profile(h)-mix(1.4,6.1)
  const p=polar(a,h,r)
  if(last){
   const mid=p.clone().lerp(last,.5);mid.y-=mix(.38,1.12)
   wire(last,mid,.19,cord);wire(mid,p,.19,cord)
  }
  const dir=polar(a+mix(-1.15,1.15),mix(-.55,1.27),1).normalize()
  const socket=p.clone().addScaledVector(dir,.86)
  axis('ctStalk',socket,p,.66,.66,0x224930)
  group=base+' bulbs'
  piece('ctLight',socket.clone().addScaledVector(dir,.58),.92,1.42,.92,bulbs[jump++%5],new T.Quaternion().setFromUnitVectors(up,dir))
  group=base
  last=p
  t+=mix(7.2,10.6)/(r*tau)
 }


 // A local frame for hanging porcelain and blown glass.
 const glass=base+' glass'
 function ornament(center,a){
  const pos=(x,y,z)=>point(a,x,y,z).add(center)
  const form=(id,x,y,z,w,h,d,c,roll=0,tilt=0)=>piece(id,pos(x,y,z),w,h,d,c,a,tilt,roll)
  const bead=(x,y,z,w,h,d,c,roll=0)=>form(w<.53&&h<.53?'ctBead':'ctPearl',x,y,z,w,h,d,c,roll)
  const gem=(x,y,z,w,h,d,c,roll=0)=>form('ctGem',x,y,z,w,h,d,c,roll)
  return {pos,form,bead,gem}
 }
 // The angel has a rippled velvet skirt, narrow gold edge, white fur collar,
 // a cord that hangs from the waist and two swept-back wings. See 29.
 {
  group=base+' angel'
  const {form,gem,bead,pos}=ornament(vec(),face+.08)
  const velvet=0x65132b,velvetLight=0x89273f,gilt=0xe9bd72,skin=0xeeb99a
  const hem=[[134.3,7.8,1.06,.63],[135,7.86,.93,.63],[137,7.27,.91,.44],[143,5.32,.63,.28],[150.4,2.63,.39,.05],[153.75,3.48,.21,0]]
  frill('ctVelvet',48,hem,8)
  frill('ctBraid',48,[[134.44,7.89,1.06,.63],[134.59,7.91,1.06,.63],[134.66,7.88,1.06,.63]],8)
  form('ctVelvet',0,0,0,1,1,.86,velvet)
  form('ctBraid',0,0,0,1,1,.86,gilt)
  for(const side of [-1,1]){
   for(let i=0;i<5;i++){
    gem(side*(4.6-.35*i),155.4-i*.66,-1.38,7.7-i*.64,1.31,.92,0xfff3de,side*(.36-.056*i))
    bead(side*(6.65-i*.6),155.9-i*.65,-1.32,3.48-i*.18,.89,.88,ivory,side*.5)
   }
   gem(side*3.57,151.85,.74,3.21,5.51,3.54,velvetLight,side*.51)
   gem(side*4.27,149.75,2.05,2.61,2.27,2.31,ivory)
   gem(side*3.83,149.52,2.87,1.26,1.67,1.16,skin,-side*.47)
   gem(side*4.96,148.58,1.99,1.13,4.1,1.07,ivory,side*.6)
   for(let i=0;i<5;i++)bead(side*(3.33+.72*i),147.86-i*2.5,1.53+.4*i,1.42,3.2,1.67,velvetLight,side*.31)
   for(let i=0;i<11;i++)bead(side*(.13+.23*i),149.04+.015*i*i,2.95-.056*i,.28,.28,.28,gilt)
   let prev=pos(0,149,2.78)
   for(let i=1;i<=6;i++){
    const q=pos(side*.113*i,149-1.73*i,2.8+.59*i)
    wire(prev,q,.127,gilt);prev=q
   }
  }
  gem(0,154.1,.7,6.47,2.1,5.45,ivory)
  gem(0,154.32,.7,6.53,.67,5.51,velvet)
  for(let i=-8;i<=8;i++)bead(.33*i,154.27-.13*cos(.18*i),.7+2.76*sqrt(1-(i*.102)**2),.18,.18,.18,gilt)
  form('ball',0,156.61,.86,3.16,3.6,3.3,skin)
  gem(0,157.31,.51,3.68,2.88,3.48,0xc78645)
  for(let i=-3;i<=3;i++)bead(i*.38,157.99-.09*i*i,1.83-.045*i*i,.98,1.08,1.06,i%2?0xdfa562:0xd89b5f,-.27*i)
  for(const s of [-1,1]){
   gem(s*1.5,156.94,.12,1.05,2.1,1.84,0xa16636,s*.13)
   bead(s*.56,156.56,2.38,.23,.21,.12,0x573934)
   bead(s*.56,156.81,2.35,.5,.081,.13,0x8e573b,-s*.13)
   bead(s*.86,156.15,2.14,.41,.18,.19,0xe99a86)
  }
  bead(0,156.2,2.47,.25,.29,.21,skin)
  bead(0,155.92,2.38,.55,.14,.18,0xad5754)
 }
 group=base
 const frontAt=(x,y,push=0)=>{
  const r=Math.max(profile(y)+push,abs(x)+.36)
  return point(face,x,y,sqrt(r*r-x*x))
 }
 function hook(p,rise,length=2.3){
  const q=p.clone();q.y+=rise
  const angle=Math.atan2(p.x,p.z)
  const tip=q.clone().add(vec(0,length,0))
  const root=tip.clone().add(polar(angle,mix(-2,2),-10.5))
  if(q.y>132){root.y=128;tip.y=q.y+.72}
  wire(q,tip,.113,0xac8f59)
  axis('ctSpray',root,tip,2.75,2.75,pick(greens),mix(0,tau))
 }
 // Crook and stick share a continuous winding peppermint stripe.
 {
  const v=[[],[]],f=[[],[]],rows=27
  const R=1.19
  for(let i=0;i<=rows;i++){
   const t=Math.max(0,i-17)*pi/10
   const x=R*(1-cos(t)),y=(Math.min(17,i)-17)*.56+R*sin(t),twist=i*.95
   for(let side=0;side<2;side++){
    const vertices=v[side],indices=f[side]
    for(let j=0;j<=3;j++){
     const a=twist+side*pi+j*pi/3,w=.37*cos(a),k=vertices.length/3
     vertices.push(x+w*cos(t),y-w*sin(t),.37*sin(a))
     if(j&&i)indices.push(k-5,k-1,k-4,k-4,k-1,k)
    }
   }
  }
  shape('ctCaneRed',v[0],f[0]);shape('ctCaneWhite',v[1],f[1])
 }
 for(const [x,y,sign,roll] of [[14,127,-1,.02],[-12,119,-1,-.24],[4,107,1,.11],[-12,98,-1,-.06],[-2,90,-1,.01],
      [18,86,-1,.11],[-20,75,1,.21],[-8,72,-1,-.03],[24,69,1,.08],[8,73,-1,.13],[0,59,1,-.11],
      [14,61,1,-.05],[21,43,1,.15],[25,36,1,-.05],[-1,39,-1,-.1],[-29,48,1,-.12]]){
  const p=frontAt(x,y,1.16),a=face+mix(-.88,.88)+(sign===-1?pi:0)
  const top=point(a,1.12,.5,0).add(p)
  axis('ctSpray',top.clone().add(polar(Math.atan2(top.x,top.z),-2,-10)),top,2.36,2.4,pick(greens))
  for(const [id,c] of [['ctCaneWhite',0xfff3e1],['ctCaneRed',0xc52337]])piece(id,p,1,1,1,c,a,0,roll)
 }
 // Hangers follow the main rows of keepsakes visible in photo 29, from
 // the silver bell under the angel to the round frames at the hem.
 const colors=[0xb51b2b,0xdbb775,0xc9ccc7,0x195599,0x861d30,0xe7d8b5]
 function bauble(p,size,col,kind='globe'){
  const a=face+.31*((Math.atan2(p.x,p.z)-face+3*pi)%tau-pi)
  const {form,gem,bead}=ornament(p,a)
  hook(p,size*.52,mix(1.4,3.1))
  group=glass
  form('ctPost',0,size*.47,0,size*.27,size*.2,size*.27,gold)
  if(kind==='bell'){
   form('ctBell',0,0,0,size*.93,size,size*.93,col)
   form('ctPost',0,-size*.31,0,size*.82,.2,size*.82,gold)
   bead(0,-size*.51,0,.77,.77,.77,gold)
  }else if(kind==='drop'){
   form('ctDrop',0,0,0,size*.71,size,size*.71,col)
  }else if(kind==='photo'){
   gem(0,0,0,size,size,.81,red)
   gem(0,0,.29,size*.64,size*.64,.51,bronze)
   gem(0,0,.49,size*.38,size*.38,.21,0xedc39f)
   for(let i=0;i<12;i++)bead(.411*size*cos(tau*i/12),.411*size*sin(tau*i/12),.29,.34,.34,.27,ivory)
  }else{
   gem(0,0,0,size,size,size,col)
   if(kind==='band'){
    gem(0,.14,0,size*1.023,size*.41,size*1.023,gold)
    gem(0,.14,0,size*1.027,size*.22,size*1.027,ivory)
    for(const side of [-1,1])for(let i=0;i<7;i++){
     const a=i*tau/7+.26
     const dot=point(a,0,side*.18*size,size*.441)
     bead(dot.x,dot.y,dot.z,.35,.39,.35,gold)
    }
   }
  }
  group=base
 }
 const baubles=[
  [-6.4,130.4,4.6,0xd9d6d5,'bell'],[8,128,4.7,0xd8d0b9,'band'],[-10,111,4.3,0xb4b89a,'drop'],[9,108,4.5,0xb6b6a6,'drop'],
  [3,111,3.6,silver],[-13,103,3.4,silver],[-9,98,4.6,red],[-21,97,3.6,silver],[23,94,5,silver,'bell'],[29,91,3.2,silver],
  [19,91,4,0xa52435,'band'],[-14,90,4.5,wine],[-19,86,6.2,blue,'drop'],[22,86,3.8,red],[-10,81,3.4,silver],
  [-14,78,3.9,0xbca9a7,'photo'],[-23,75,3,red],[1,77,4.5,wine],[27,76,4.3,blue],[10,70,4,red],[-21,70,3.6,silver],
  [3,67,5.1,0xd4a240],[-5,66,5,silver,'bell'],[21,66,3.7,silver],[24,65,4.4,gold,'band'],[-17,61,5.5,0xdfc9a9,'band'],
  [-26,58,4.6,red,'band'],[5,58,4.7,0x42262d,'band'],[11,57,4,ivory],[17,53,4.5,0x243760,'band'],[-7,52,4.7,gold,'band'],
  [-20,50,5.8,red,'photo'],[-27,51,4.8,silver,'bell'],[2,47,5.3,0xd0d2c0,'band'],[26,46,4.1,0xa71d20],
  [-9,43,3.6,red,'band'],[-14,47,4.6,0x86282b,'drop'],[7,34,5.6,red,'photo'],[1.75,31.4,6.3,0x7d1534,'drop']
 ]
 for(const [x,y,size,col,kind] of baubles)bauble(frontAt(x,y,mix(.05,1.6)),size,col,kind)
 for(let i=0;i<19;i++){
  const y=mix(30,121)
  bauble(polar(face+pi+mix(-1.41,1.41),y,profile(y)-.8),mix(3.45,5.46),pick(colors))
 }

 // Porcelain keepsakes. The starched skirts, blue roof and the little
 // snowman's hat are legible in the close view even though the faces are tiny.
 group=base+' keepsakes'
 const skin=0xf0c3a1,honey=0xc48443,ink=0x231d1c
 for(const [x,y,c,isSnow] of [[-16,122,red,1],[12,118,red,1],[6,116,fir,1],
      [-16,114,ivory],[-7,106,ivory],[11,92,0xf0dfd7],[-16,91,0xc2d6e2],
      [20,108,0xadcace],[-5,82,ivory],[3.2,81,fir,1],[17,78,pink],[-12,65,red,1],[6,65,red,1],[18,39,0xefdfaa]]){
  const p=frontAt(x,y,.61)
  hook(p,2.3)
  const {form,bead}=ornament(p,face+mix(-.66,.66))
  if(isSnow){
   bead(0,-1,0,3.49,3.4,3.49,ivory)
   bead(0,1.06,0,2.58,2.5,2.58,ivory)
   bead(0,.11,0,3.08,.74,3.08,c)
   bead(.8,-.74,1.21,.68,1.95,.51,c,.22)
   bead(0,1.07,1.17,.41,.4,.83,0xdd641f)
   form('ctPost',0,2.53,0,1.84,1.02,1.84,ink)
   form('ctPost',0,2.08,0,2.65,.18,2.65,ink)
  }else{
   const big=x===17||x===-5
   form('ctBell',0,-.88,0,big?5.51:3.1,4,big?5.51:3.1,c)
   if(big){
    form('ctCone',0,-.2,0,4.46,3.2,4.42,x===17?0xd88c93:0xc09859)
    bead(0,-.12,0,2.54,.45,2.54,gold)
   }
   bead(0,1.18,-.28,2.57,2.7,2.51,honey)
   bead(0,.99,.35,2.26,2.31,2.08,skin)
   for(const d of [-1,1]){
    bead(d*1.32,.22,0,1,2.9,.87,c,-d*.74)
    bead(d*2.18,1.08,0,.68,.76,.7,skin)
    if(!big)bead(d*1.45,.75,-.91,1.29,3.48,.61,ivory,-d*.71)
   }
  }
  for(const d of [-1,1])bead(d*.39,1.22,isSnow?1.13:1.28,.18,.18,.21,ink)
 }
 // Double figurine, the green and red music box, castle and blue boot.
 {
  const p=frontAt(0,118)
  hook(p,3.28)
  const {form,bead}=ornament(p,face-.1)
  form('ctPost',0,-2.71,0,5.8,.37,3.52,fir)
  for(const d of [-1,1]){
   const y=d*.56
   form('ctBell',d*1.1,y-.64,0,3.5,3.67,2.63,d===1?0xa6c3c5:ivory)
   bead(d*1.1,y+1.7,-.16,2.31,2.19,2.32,0xd4a267)
   bead(d*1.1,y+1.44,.23,2.16,2.11,2.14,skin)
   bead(d*.67,y+.24,1,1.9,1.55,.29,ivory,d*.24)
   for(const s of [-1,1])bead(d*1.1+s*.41,y+1.49,1.17,.16,.19,.19,ink)
  }
 }
 {
  const p=frontAt(1,97)
  hook(p,2.21)
  const {form,bead}=ornament(p,face)
  form('block',0,-.73,0,4.32,2.71,2.9,0x245348)
  form('block',0,-.73,1.47,1.41,2.68,.24,red)
  for(const d of [-1,1]){
   form('block',0,-.73+1.31*d,0,4.48,.23,3.15,gold)
   form('block',d*1.79,-.73,1.48,.12,2.66,.1,gold)
  }
  bead(0,-.31,1.63,.53,.57,.37,gold)
  bead(0,-1.07,1.63,.63,.91,.37,gold)
  for(let i=-1;i<=1;i++){
   bead(i*1.23,1.1,0,1.1,1.43,.85,red)
   bead(i*1.23,1.82,0,.81,.83,.75,skin)
   form('ctCone',i*1.23,2.33,0,.91,.82,.91,red)
  }
 }
 {
  const p=frontAt(10.8,79)
  hook(p,3.66)
  const {form,bead}=ornament(p,face+.18)
  form('ctPost',0,-2.78,0,5.31,.76,3.71,gold)
  form('block',0,-1,0,4.2,3.03,1.46,ivory)
  form('ctPost',0,-1.46,.8,1.71,2.31,.32,0x95523d)
  bead(0,-.48,.78,1.71,1.51,.41,bronze)
  for(let j=-1;j<=1;j++){
   const y=j?.57:2
   form('ctPost',j*1.86,(y-2.53)/2,0,1.29,y+2.53,1.34,ivory)
   form('ctPost',j*1.86,y,0,1.42,.35,1.42,gold)
   form('ctCone',j*1.86,y+.91,0,1.43,1.83,1.43,blue)
   bead(j*1.86,y+1.97,0,.4,.41,.39,gold)
  }
 }
 {
  const p=frontAt(6.32,98.5)
  hook(p,2.11)
  const {form,bead}=ornament(p,face-.48)
  form('ctPost',0,.4,0,2.69,3.36,2.53,0x143471)
  form('ctPost',0,1.95,0,3.02,.78,2.77,gold)
  bead(-.86,-1.25,0,4.6,2.72,2.8,0x173876)
 }
 // Striped spindle of mouth-blown glass on the right.
 {
  const p=frontAt(21.78,51,1.4)
  hook(p,3)
  group=glass
  const {form}=ornament(p,face)
  const rings=[[.01,-3.09],[1.02,-2.03],[1.95,-.92],[2.24,.1],[1.89,1.22],[1.02,2.11],[.46,2.77]]
  for(let side=0;side<2;side++){
   const v=[],f=[],id='ctSugar'+side
   for(let k=side;k<12;k+=2)for(const [r,h] of rings)for(let j=0;j<=2;j++){
    const a=tau*(k+j*.5)/12+.23*h
    const i=v.length/3
    v.push(r*sin(a),h,r*cos(a))
    if(j&&h>rings[0][1])f.push(i-4,i-3,i-1,i-1,i-3,i)
   }
   shape(id,v,f)
   form(id,0,0,0,1,1,1,side?red:ivory)
  }
  form('ctPost',0,2.81,0,.99,.51,.99,gold)
 }

 // Christmas morning, before unwrapping. Two broad red toy-print packages
 // lean in opposite directions. The tall, thin stack sits behind the sofa.
 // Each package has its own seated edge, applied orientation and seams.
 group=base+' presents'
 const print=new Map()
 function patch(c,...corners){
  if(!print.has(c))print.set(c,{v:[],f:[]})
  const {v,f}=print.get(c),i=v.length/3
  for(const p of corners)v.push(p.x,p.y,p.z)
  for(let k=2;k<corners.length;k++)f.push(i,i+k-1,i+k)
 }
 const paper={
  bear:0xd42c30,spruce:0xc42330,navy:0x1a304b,wine:0x60213b,
  gilt:0xca8e3f,olive:0x2d533a,candy:0xf9e4c7
 }
 const mint=0x37876b,snow=0xf7e7cd,star=0xfbd580,aqua=0x549bb2,caramel=0xc88743
 function parcel(x,floor,z,w,h,d,a,tilt,pattern,label=false){
  const center=vec(x,floor+(h*cos(tilt)+d*abs(sin(tilt)))/2,z)
  const q=new T.Quaternion().setFromEuler(new T.Euler(tilt,a,0,'YXZ'))
  const pt=(x,y,z)=>vec(x,y,z).applyQuaternion(q).add(center)
  const brick=(x,y,z,w,h,d,c)=>piece('block',pt(x,y,z),w,h,d,c,q)
  const c=paper[pattern]
  brick(0,0,0,w,h,d,c)
  // Printed triangles, staggered toys, miniature stars and folded ends.
  // Keep the thin overprint in world space to avoid texture seams at folds.
  function cover(W,H,p,detail=true){
   let layer=.029
   const panel=(col,...vertices)=>patch(col,...vertices.map(([x,y])=>p(x,y,layer)))
   const rect=(x,y,w,h,col)=>panel(col,[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2])
   const dot=(x,y,s,col)=>panel(col,[x-s,y],[x,y-s],[x+s,y],[x,y+s])
   const steps=pattern==='bear'?7.3:pattern==='spruce'?6.8:5.9
   const nx=Math.floor(W/steps),ny=Math.floor(H/steps)
   if(detail&&nx>0&&ny>0){
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
     const x=((i+.5)/nx-.5)*W+(j%2?-.47:.47),y=((j+.5)/ny-.5)*H
     layer=.029
     if(pattern==='bear'){
      // Ochre toy, blue parcels, little evergreen.
      rect(x-1.37,y-.71,2.27,2.11,aqua)
      layer+=.012
      rect(x-1.27,y-.68,.27,2.14,snow)
      panel(mint,[x+.67,y-1.25],[x+2.72,y-1.25],[x+1.83,y+1.93])
      layer+=.023
      rect(x+.15,y-.51,1.59,2.23,caramel)
      layer+=.012
      for(const s of [-1,1]){
       dot(x+.15+s*.9,y-1.59,.62,star)
       dot(x+.15+s*.84,y+1.91,.55,caramel)
      }
      layer+=.024
      panel(star,[x-.96,y+.66],[x+.15,y+.2],[x+1.23,y+.66],[x+1.23,y+1.59],[x+.15,y+2.05],[x-.96,y+1.59])
      layer+=.015
      dot(x+.15,y+.8,.24,ink)
      for(const s of [-1,1])dot(x+.15+s*.45,y+1.34,.13,ink)
      rect(x+.15,y-.1,1.89,.32,mint)
      dot(x-2.11,y+1.82,.35,star)
     }else if(pattern==='spruce'){
      rect(x,y-1.72,.49,1.16,star)
      for(let k=0;k<3;k++){
       layer+=.014
       const r=1.93-.36*k,b=y-1.69+1.05*k
       panel(k%2?mint:fir,[x-r,b],[x+r,b],[x,b+1.97])
      }
      layer+=.018
      dot(x,y+2.36,.44,star)
      dot(x+.37,y+.26,.31,snow)
      dot(x-.82,y-.96,.3,star)
      dot(x+2.31,y+1.62,.28,star)
     }else if(pattern==='candy'){
      for(let k=0;k<3;k++)panel(red,[x-2.33,y-2.61+k*1.67],[x+2.05,y-2.13+k*1.67],[x+2.05,y-1.67+k*1.67],[x-2.33,y-2.14+k*1.67])
     }else{
      dot(x,y,1.73,(i+j)%2?red:mint)
      layer+=.024
      dot(x,y,1.08,star)
      dot(x+2.12,y+2.16,.32,snow)
     }
    }
   }
   layer=.014
   rect(0,H/2-.13,W-.13,.12,(pattern==='gilt'||pattern==='candy')?snow:wine)
  }
  cover(w,h,(x,y,r)=>pt(x,y,d/2+r))
  cover(w,d,(x,z,r)=>pt(x,h/2+r,-z))
  if(w>=9&&d>5)for(const s of [-1,1]){
   cover(d,h,(z,y,r)=>pt(s*(w/2+r),y,-s*z),d*h<435)
   const fold=(z,y)=>pt(s*(w/2+.044),y,-s*z)
   patch(c,fold(-d/2,-h/2),fold(d/2,-h/2),fold(0,-h/2+Math.min(h/3,d*.46)))
  }
  if(label){
   const x=w*.23,y=h*.27
   brick(x,y,d/2+.15,3.56,2.28,.081,snow)
   brick(x-1.22,y,d/2+.207,.84,1.94,.05,mint)
   for(let i=-1;i<=1;i++)brick(x+.31,y+i*.44,d/2+.21,i?1.55:1.92,.094,.05,0x75473b)
  }
  if(['navy','gilt','olive','candy'].includes(pattern)){
   const ribbon=pattern==='gilt'?red:gold,u=-.16*w
   brick(u,0,d/2+.09,.82,h,.095,ribbon)
   brick(u,h/2+.09,0,.82,.095,d,ribbon)
   brick(0,h/2+.08,.1*d,w,.095,.84,ribbon)
   brick(0,0,.1*d,w+.16,h-.18,.59,ribbon)
   for(const sign of [-1,1]){
    const p=pt(u+sign*1.01,h/2+.57,.1*d)
    const turn=q.clone().multiply(new T.Quaternion().setFromAxisAngle(vec(0,0,1),.26*sign))
    piece('ctPearl',p,2.62,.91,1.47,ribbon,turn)
   }
   piece('ctPearl',pt(u,h/2+.58,.1*d),1.29,1.18,1.52,ribbon,q)
  }
 }
 // Behind the sofa, the two red packages are perched on a long dark one.
 parcel(33.5,0,39.9,18,55,8,pi-.08,0,'wine')
 parcel(35,55,39.9,14.9,16.6,7,pi-.06,0,'spruce',true)
 parcel(38,71.6,39.9,7.15,8.1,5.9,pi-.15,0,'spruce')
 // Under the boughs and back toward the piano.
 parcel(-34.4,0,28,15,35,5,face+.05,-.06,'navy',true)
 parcel(-30,.76,-6.8,18.1,11,13,face-.27,0,'gilt')
 parcel(-16.6,.95,-14.6,13.2,13,12.6,face+.13,0,'spruce')
 parcel(-1,1,-19,12.5,11,11.2,pi-.04,0,'olive')
 parcel(14,.8,-16,14,15,14.7,pi-.03,0,'spruce')
 parcel(13,15.8,-16.8,10,3.71,8.8,pi-.21,0,'navy')
 parcel(18,.8,4,14.6,15,18,face-.27,0,'wine')
 parcel(-24,0,-33.9,16.6,13.9,15,pi-.22,0,'gilt',true)
 parcel(-25,0,-47,5.5,20,5.41,pi-.26,-.09,'candy')
 parcel(18.5,.45,-30,11.4,9,11.9,pi-.11,0,'spruce')
 parcel(25,0,-40,5.6,10.8,4.51,face-.08,-.26,'candy')
 parcel(-.8,.37,-31.8,14.9,8.085,10.6,pi-.08,0,'wine')
 // Two copies of the same large red print visible in 30 and again in 34.
 parcel(35.3,0,-25.5,18.6,28.3,3.91,face-.30,-.109,'bear',true)
 parcel(3.55,0,-41.6,20.9,28.51,4.52,face+.35,-1.03,'bear',true)
 for(const [c,{v,f}] of print){
  const id='ctInk'+c
  shape(id,v,f)
  piece(id,vec(),1,1,1,c)
 }
 group=previous
}

}
{
// The seven Christmas settings in 35 and 36. All measurements in this block
// are millimetres east, up and south relative to the top of the Study 19 oval.
{
 group='R36 Christmas dinner'
 const scale=21/304.8, pi=Math.PI, tau=2*pi, {cos,sin,sqrt}=Math
 const linen=0x35527b,check=0x4d6c91,navy=0x213756, blue=0x386491, snow=0xf4f3e9,
       plate=0xc1d4d5,china=0xf5f1dc,crystal=0xc5dce2,metal=0xb8b6ac,brass=0xc39851,
       ink=0x202332,ginger=0xc07036,red=0xbc3331,pine=0x375136,walnut=0x754628,lace=0xe9dac2
 let seed=122503
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const choose=a=>a[Math.floor(rnd()*a.length)]
 const mesh=new Map()
 function batch(c){
  if(!mesh.has(c))mesh.set(c,{p:[],idx:[]})
  return mesh.get(c)
 }
 let origin=[0,0,0],yaw=0
 function xyz(x,y,z){return [origin[0]+x*cos(yaw)+z*sin(yaw),origin[1]+y,origin[2]+z*cos(yaw)-x*sin(yaw)]}
 function at(x,y,z,a,draw){
  const last=origin,angle=yaw
  origin=xyz(x,y,z);yaw+=a
  draw()
  origin=last;yaw=angle
 }
 function panel(c,...pts){
  const {p,idx}=batch(c),i=p.length/3
  for(const pt of pts)p.push(...xyz(...pt))
  for(let j=2;j<pts.length;j++)idx.push(i,i+j-1,i+j)
 }
 // Sweep one or more rings. Coincident tips are a single vertex. Adjacent
 // rings share the radial normals, including at the turn of a porcelain lip.
 function rings(c,n,rows){
  const {p,idx}=batch(c)
  let prev
  for(const row of rows){
   const cur=row.map(v=>p.push(...xyz(...v))/3-1)
   if(prev)for(let k=0;k<n;k++){
    const l=(k+1)%n,a=prev[k]??prev[0],d=prev[l]??prev[0],u=cur[k]??cur[0],v=cur[l]??cur[0]
    if(u!==v)idx.push(a,u,v)
    if(a!==d)idx.push(a,v,d)
   }
   prev=cur
  }
 }
 function turn(x,y,z,c,profile,n=16,sx=1,sz=1,power=1,ruffle=0){
  const warp=v=>Math.sign(v)*Math.abs(v)**power
  rings(c,n,profile.map(([r,h])=>r?Array.from({length:n},(_,i)=>{
   const a=i*tau/n,rr=r*(1+ruffle*cos(5*a+h*.3)+ruffle*.57*sin(3*a-h*.2))
   return [x+rr*warp(cos(a))*sx,y+h,z+rr*warp(sin(a))*sz]
  }):[[x,y+h,z]]))
 }
 function oval(x,y,z,w,h,d,c,n=8,m=4,rough=0){
  const profile=[[0,-h*.5]]
  for(let i=1;i<m;i++)profile.push([sin(i*pi/m),-h*.5*cos(i*pi/m)])
  profile.push([0,h*.5])
  turn(x,y,z,c,profile,n,w*.5,d*.5,1,rough)
 }
 function disk(x,y,z,w,d,c,n=12){turn(x,y,z,c,[[1,0],[0,0]],n,w*.5,d*.5)}
 function rect(x,y,z,w,d,c){
  panel(c,[x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2])
 }
 function block(x,y,z,w,h,d,c,ang=0){
  b(...xyz(x,y,z).map((v,i)=>(v+[1510,761,1184][i])*scale),w*scale,h*scale,d*scale,c,yaw+ang)
 }
 // A transported cross-section allows the same tube builder to turn round a
 // mug handle, a silver fork, a chair spindle and a shepherd's crook.
 function tube(c,path,n=6,flat=1,twist=0){
  let u
  const v=([x,y,z])=>new T.Vector3(x,y,z)
  const rows=path.map((pt,i)=>{
   const [x,y,z,r]=pt,t=v(path[Math.min(i+1,path.length-1)]).sub(v(path[Math.max(i-1,0)])).normalize()
   if(!u)u=Math.abs(t.x)>.86?new T.Vector3(0,0,1):new T.Vector3(1,0,0)
   u.addScaledVector(t,-t.dot(u)).normalize()
   const across=u.clone().cross(t)
   return !r?[[x,y,z]]:Array.from({length:n},(_,j)=>{
    const a=tau*j/n+twist*i,P=v(pt).addScaledVector(u,r*cos(a)).addScaledVector(across,r*flat*sin(a))
    return P.toArray()
   })
  })
  if(Array.isArray(c)){
   for(let j=0;j<n;j++){
    const {p,idx}=batch(c[j%c.length])
    let k=p.length/3
    for(let i=0;i<rows.length;i++,k+=2){
     p.push(...xyz(...rows[i][j]),...xyz(...rows[i][(j+1)%n]))
     if(i)idx.push(k-2,k,k+1,k-2,k+1,k-1)
    }
   }
  }else rings(c,n,rows)
 }
 function applique(x,y,z,s=1){
  at(x,y,z,0,()=>{
   disk(0,0,7*s,34*s,32*s,snow);disk(0,.07,-12*s,25*s,23*s,snow)
   rect(0,.13,-3*s,23*s,4*s,blue);rect(9*s,.13,1*s,4*s,10*s,blue)
   for(const sign of [-1,1])disk(sign*5*s,.15,-14*s,3*s,3*s,ink,5)
   disk(0,.16,-10*s,6*s,3*s,ginger,5)
   for(const v of [4,11])disk(0,.14,v*s,4*s,4*s,navy,5)
  })
 }
 function mat(width){
  block(0,1.3,0,width,2.4,250,linen)
  for(let x=7-width/2;x<width/2-5;x+=8)rect(x,2.56,0,2.2,245,check)
  for(let z=-119;z<121;z+=8)rect(0,2.62,z,width-4,2.1,check)
  for(const s of [-1,1]){
   rect(s*(width/2-4),2.75,0,3.7,249,navy);rect(0,2.72,s*121,width-3,3.7,navy)
  }
  applique(width/2-38,2.85,86)
  for(let i=0;i<3;i++)disk(width/2-62+10*i,2.88,75-i*6,4,4,china,5)
 }
 function dish(){
  turn(0,2.8,0,plate,[[0,2],[67,2],[71,0],[77,0],[80,2],[103,10],[116,17],[117,20],[114,21],[106,18],[91,10],[79,7.5],[0,7.5]],28)
  turn(0,2.8,0,china,[[116,20.15],[114,21.45],[105,18.25],[102,16.4]],28)
  applique(-25,10.5,4,1.45);applique(23,10.5,11,1.06)
  for(let i=0;i<8;i++){
   const a=i*tau/8
   disk(65*cos(a),10.55,65*sin(a),5,5,china,6)
  }
 }
 function tumbler(x,z,base,height,liquid,depth,ice=0,straw=false){
  at(x,base,z,0,()=>{
   turn(0,0,0,crystal,[[0,0],[29,0],[32,4],[35,height-1],[34,height],[32,height-1],[29,10],[0,10]],18)
   // The rolled top edge catches the window even without true refraction.
   turn(0,0,0,snow,[[35.1,height-1.2],[35.1,height],[32.4,height]],18)
   turn(0,0,0,crystal,[[31.9,5],[32.9,7],[31.9,8]],18)
   if(depth){
    turn(0,10,0,liquid,[[0,0],[28,0],[28.4+depth*.021,depth],[0,depth]],16)
    for(let k=0;k<ice;k++){
     const a=tau*k/ice
     block(14*cos(a),depth+6,14*sin(a),17,14,15,0xd7ac77,a+.47)
    }
   }
   if(straw)tube(0xcbb6dc,[[-14,12,3,3.1],[23,height+40,-5,3.1]],7)
  })
 }
 function mug(x,z,a,pattern){
  at(x,0,z,a,()=>{
   turn(0,0,0,china,[[0,1],[32,0],[35,2],[42,91],[41,93],[38,92],[33,12],[0,10]],20)
   turn(0,0,0,navy,[[42,87],[42.6,91],[41.3,93],[38,93]],20)
   tube(china,[[37,73,0,6],[57,74,0,6],[66,61,0,6],[66,44,0,6],[59,28,0,6],[34,21,0,5]],8)
   if(pattern){
    turn(0,0,0,0x934954,[[39.7,48],[42.2,82]],20)
    turn(0,0,0,navy,[[39,40],[40,49]],20)
   }
   for(let k=0;k<4;k++)at(0,pattern?24:65,0,.22+k*1.57,()=>{
    oval(0,-7,pattern?36:39,19,25,6,navy,7,3)
    for(const s of [-1,1])oval(s*12,4,pattern?34:38,16,16,6,blue,7,3)
   })
   disk(0,54,0,76,76,0x674332,18)
  })
 }
 function silver(x,z,a,tool,high,low){
  at(x,0,z,a,()=>{
   // Handle toward local +z. Low is the height at the tines, high at the handle.
   const y=t=>low+(high-low)*(t+78)/156
   const h=tool==='knife'?8:9
   tube(metal,[[0,y(84),84,0],[0,y(81),81,h*.84],[0,y(71),71,h],[0,y(25),25,5],[0,y(5)+1,5,4],[0,y(-32)+2,-32,4]],8,.31)
   if(tool==='fork'){
    tube(metal,[[0,y(-29)+2,-29,4],[0,y(-40)+1,-40,10],[0,y(-48),-48,10]],8,.19)
    for(let t=-3;t<=3;t+=2)tube(metal,[[t*2.45,y(-47),-47,1.65],[t*2.45,y(-71),-71,1.25],[t*2.2,y(-82)+2,-82,0]],5,.77)
   }else if(tool==='knife'){
    tube(metal,[[0,y(1),1,4],[2,y(-12)+1,-12,7],[2,y(-86),-86,7],[2,y(-99),-99,5],[0,y(-103),-103,0]],6,.2)
   }else{
    oval(0,y(-58)+2,-58,33,7,56,metal,12,4)
   }
  })
 }
 function biscuit(x,z,h=11){
  turn(x,h,z,0xeab464,[[0,0],[23,2],[27,10],[27,27],[23,33],[16,35],[0,37]],11,1,.92,1,.105)
  for(let i=0;i<6;i++)oval(x+cos(2.4*i)*15,h+29+i%3,z+sin(2.4*i)*15,20,12,19,i%3?0xf2ca88:0xc98442,6,3,.1)
 }
 function eggs(x,z){
  oval(x,17,z,104,22,63,0xd69436,10,4,.09)
  for(let i=0;i<29;i++){
   const a=2.4*i,r=sqrt(i/29)
   oval(x+43*r*cos(a),29-r*r*10+rnd()*9,z+27*r*sin(a),12+10*rnd(),9+rnd()*10,12+rnd()*7,
        choose([0xf7c856,0xfed988,0xfbe3a5,0xe7af45,0xb87636]),5,3,.09)
  }
 }
 function crumbs(n){
  for(let i=0;i<n;i++){
   const a=i*2.4,r=22+52*rnd()
   oval(r*cos(a),11.5,r*sin(a),4+7*rnd(),2.8,4.5,choose([ginger,0xd69d63,0xeab464]),5,2,.13)
  }
 }
 // West, north, east and south. Each setting follows the curve of the leaf.
 // The two near plates have already been cleared of most of the meal in #36.
 const settings=[
  [-320,247,-1.46,358],[-320,-247,-pi+1.46,358],[-15,-640,pi,342],
  [269,-394,pi-.99,316],[387,0,pi/2,335],[269,394,.99,316],[-22,637,0,342]
 ]
 settings.forEach(([x,z,a,w],i)=>at(x,0,z,a,()=>{
  mat(w);dish()
  switch(i){
   case 0:
    eggs(-22,35);biscuit(-44,-32);biscuit(20,-37)
    silver(136,10,-.07,'spoon',5,6);silver(-136,-8,.05,'fork',5,6)
    break
   case 1:
    eggs(6,-18);biscuit(-42,38)
    for(let s=0;s<2;s++)tube(s?0x9d452c:0xb45638,Array.from({length:11},(_,j)=>[39+s*13+4*sin(j*1.8),17+4*sin(j*2.4),-64+j*12,8]),6,.38)
    silver(-137,4,-.04,'fork',5,6);silver(128,-14,.085,'knife',5,6)
    break
   case 2:
    crumbs(5);eggs(2,39);biscuit(27,-21)
    silver(-128,0,.08,'fork',5,6);silver(132,2,.05,'knife',5,7)
    break
   case 3:
    eggs(6,35);crumbs(13);biscuit(-36,-32)
    silver(133,13,.05,'knife',5,6)
    break
   case 4:
    crumbs(22);silver(-28,-18,.22,'fork',13,22)
    silver(-128,-7,.05,'knife',5,5)
    for(let j=0;j<4;j++)oval(33+8*cos(j*2),24+2*j,-25+9*sin(j*2),48,29,36,snow,7,4,.22)
    break
   case 5:
    crumbs(13);silver(40,22,.12,'knife',28,16)
    silver(-3,37,-.35,'fork',29,14)
    turn(-40,12,-35,crystal,[[0,0],[24,0],[28,5],[44,48],[41,49],[26,9],[0,7]],16)
    turn(-40,12,-35,snow,[[44.2,47],[44.2,49],[41,49]],16)
    disk(-40,20,-35,48,48,0xe9d3a2)
    // Folded blue napkin draped over the near end of the mat.
    at(-8,3,133,-.14,()=>{
     for(let i=0;i<3;i++)block(0,1.5+3*i,7+i*3,208-i*5,3,63,linen,.024*i)
     for(let s of [-1,1])tube(check,[[-104,6,s*28+10,2],[0,8,s*28+11,2],[102,7,s*28+13,2]],6)
     applique(68,9.2,14,.68)
    })
    break
   case 6:
    crumbs(11);silver(-35,-5,-1.26,'knife',25,14)
    silver(50,29,1.34,'fork',29,13);silver(146,-18,-.02,'spoon',5,6)
  }
 }))
 tumbler(-216,455,0,148,0x8f3a23,69)
 tumbler(-147,-293,0,152,0xab4e26,86,4)
 tumbler(-128,-453,0,151,0x9b4422,102,4)
 tumbler(28,-452,0,150,0xdb8c22,59)
 tumbler(210,-180,0,141,china,24,0,true)
 tumbler(190,211,0,143,0xec9c25,39)
 tumbler(36,466,0,145,0xd0b693,7)
 mug(-212,-4,3.2,false)
 mug(132,-285,2.74,false)
 mug(-43,420,1.05,true)
 // Glass shaker and open two-piece butter boat, with lid set off to the side.
 turn(-131,0,479,crystal,[[0,0],[23,0],[26,6],[26,142],[20,149],[19,156],[0,156]],10)
 turn(-131,0,479,china,[[0,5],[22,5],[22,98],[0,98]],10)
 turn(-131,0,479,metal,[[18,146],[21,148],[21,157],[18,161],[0,162]],14)
 for(let k=0;k<5;k++)disk(-131+10*cos(k*tau/5),162,479+10*sin(k*tau/5),3.5,3.5,ink,5)
 at(-92,0,294,-.36,()=>{
  turn(0,0,0,china,[[0,0],[.83,0],[.92,7],[1,31],[.91,31],[.85,7],[0,7]],20,88,42,.56)
  block(17,18,0,100,21,42,0xf3d27b)
  turn(-38,0,-81,china,[[0,0],[1,0],[1,4],[.8,7],[.68,28],[.58,32],[0,32]],20,79,37,.5)
  oval(-38,36,-81,34,16,18,china)
 })
 // Low openwork doily, square tree stand and four blue-scarfed figurines.
 turn(0,0,0,lace,[[0,0],[127,0],[129,2],[0,2]],42,1,1.15)
 for(let k=0;k<34;k++)at(0,0,0,k*tau/34,()=>{
  const r=124+17*cos(k*tau/34)**2
  turn(0,2,r,lace,[[1,0],[.71,0]],10,16,20)
  disk(0,2.1,r+19,8,8,lace,6)
 })
 block(0,5,0,113,6,128,ink,.07)
 turn(0,8,0,ink,[[42,0],[37,7],[21,14],[19,56],[0,57]],12)
 function keepsake(x,z,a){
  at(x,2,z,a,()=>{
   turn(0,0,0,china,[[0,0],[22,0],[28,8],[31,23],[26,39],[20,43],[22,60],[16,70],[0,71]],10)
   turn(0,43,0,blue,[[26,-4],[27,0],[23,6],[20,7]],10)
   tube(blue,[[11,46,19,7],[14,39,22,7],[15,26,28,7],[10,22,30,6]],6,.44)
   for(const sign of [-1,1]){
    oval(sign*27,38,10,16,23,16,china,7,3)
    oval(sign*9,61,19,4.4,5,5,ink,5,2)
   }
   for(let i=0;i<2;i++)oval(-3,27-i*11,30,5,5,6,navy,5,2)
   tube(ginger,[[0,55,20,4],[3,54,32,0]],7)
   turn(0,68,0,navy,[[0,0],[31,0],[31,4],[19,5],[20,24],[0,24]],10)
   turn(0,68,0,blue,[[19.4,6],[19.8,12]],10)
   for(let j=-1;j<2;j++)oval(10*j,77,20-2.7*j*j,3,4,3,snow,5,2)
  })
 }
 keepsake(-90,57,.61);keepsake(34,102,-.51)
 keepsake(104,1,.8);keepsake(-34,-106,-1.71)

 // The photograph shows a small open fir with very few branches at its tip,
 // irregular horizontal sprays and individual red and white candy canes.
 tube(walnut,[[0,38,0,16],[-5,206,0,13],[3,344,-4,8],[-7,478,0,4],[-5,504,0,0]],9)
 function candy(x,y,z,a){
  at(x,y,z,a,()=>{
   const pts=[]
   for(let k=0;k<=10;k++)pts.push([-9,k*5-50,.052*(k-10),3.6])
   for(let k=1;k<=7;k++)pts.push([-9*cos(k*pi/7),9*sin(k*pi/7),0,3.6])
   pts.push([9,-8,0,3.6],[9,-16,0,3.6])
   tube([china,china,red,china,china,red],pts,6,1,.81)
   for(const [x,y,z] of [pts[0],pts.at(-1)])oval(x,y,z,7.2,4.4,7.2,china,6,2)
  })
 }
 const foliage=[0x233b2d,pine,0x51662f,0x628147]
 function spray(x,y,z,angle,len,rise){
  at(x,y,z,angle,()=>{
   const drift=(rnd()-.5)*15
   tube(choose(foliage),[[0,0,0,2.7],[drift*.48,rise*.43,len*.49,2.1],[drift,rise,len,0]],4)
   for(let j=0;j<9;j++){
    const t=j/10,side=j%2?1:-1,w=(8+6*rnd())*(1-.39*t),h=3+rnd()*13
    const u=t*drift,v=t*rise,s=t*len
    const m=choose(foliage),tip=[u+side*w,v+h,s+(1+rnd())*9],root=[u,v,s]
    const p=[u+side*w*.62+1,v+h*.26,s+1],q=[u+side*w*.18-2,v+h*.6,s+7]
    panel(m,root,p,tip);panel(m,root,tip,q);panel(m,q,tip,p)
   }
  })
 }
 for(const [level,n,r,cane] of [[143,9,219,7],[211,8,177,6],[274,7,136,5],[341,6,108,3],[397,4,73,1],[449,3,48,0]]){
  for(let j=0;j<n;j++){
   const a=tau*j/n+level*.078+.15*rnd(),length=r*(.83+.28*rnd())
   const lift=11+rnd()*25,base=level+(rnd()-.5)*30
   at(-3,base,0,a,()=>{
    tube(pine,[[0,0,0,6],[0,4,length*.43,4.7],[0,lift*.36,length*.78,3],[0,lift,length,0]],5)
    const pairs=Math.ceil(length/57)
    for(let k=0;k<pairs;k++)for(const sign of [-1,1]){
     const t=.25+k*.62/pairs
     spray(0,2+t*lift*.38,length*t,sign*(.46+rnd()*.45),Math.min(59+26*rnd(),length*(1.14-t)),11+rnd()*19)
    }
    spray(0,lift*.26,length*.7,.18*(rnd()-.5),length*.37,lift*.74+5)
    if(j<cane){
     const t=.71+.17*rnd(),u=(t-.43)/.35
     candy(0,4+(lift*.36-4)*u+8,length*t,pi/2+(rnd()-.5)*.45)
    }
   })
  }
 }
 candy(-4,455,14,1.97)
 // The Christmas-morning bay. Stack the tins around the small cobalt tureen
 // and keep the existing platter on its easel to the right. The chest top
 // is 833 mm above the floor and centred at east 1474, north 386.
 function tin(x,y,z,r,h,c){
  turn(x,y,z,c,[[0,0],[r,0],[r,h-9],[r+2,h-9],[r+2,h],[0,h]],18)
  for(const a of [3,h-10])turn(x,y+a,z,brass,[[r+.6,-2],[r+2.5,2]],18)
  for(let j=0;j<10;j++)at(x,y+h*.48,z,j*tau/10,()=>{
   oval(0,0,r,18,18,4,j%2?china:brass,6,2)
  })
 }
 at(-36,72,-1570,0,()=>{
  tin(-315,0,37,119,83,red)
  tin(-315,83,37,113,75,pine)
  // White figure in a blue waistcoat holding a black top hat.
  at(-307,158,35,.19,()=>{
   turn(0,0,0,snow,[[0,0],[80,0],[92,18],[88,42],[72,74],[69,110],[47,145],[0,150]],15,1,.92)
   oval(0,110,0,157,102,124,blue,13,6)
   oval(0,101,32,110,125,85,snow,14,6)
   for(const side of [-1,1]){
    oval(side*78,87,27,56,65,75,snow,10,4)
    oval(side*61,76,70,53,47,59,ink,9,4)
    oval(side*43,85,87,51,27,34,ink,8,3)
   }
   for(let k=0;k<2;k++)oval(0,100+k*28,73-k*5,9,9,9,ink,7,3)
   turn(0,11,100,ink,[[0,0],[52,0],[52,53],[73,55],[70,64],[0,64]],14,1,.78)
   oval(0,186,9,113,119,114,snow,16,9,.022)
   for(const s of [-1,1]){
    oval(s*19,196,62,9,10,9,ink,8,4)
    oval(s*32,178,54,14,13,6,0xe19b89,8,4)
   }
   tube(ginger,[[0,184,62,12],[3,183,78,10],[9,179,104,0]],9)
   oval(1,163,59,22,22,6,ink,8,4)
   oval(0,159,62,14,9,4,red,6,3)
   tube(ink,[[-27,177,58,2],[-9,168,62,3],[10,168,62,3],[26,177,58,2]],5)
  })
  // Clear fluted bakery tray under a paper carton in front of the platter.
  at(317,0,178,-.013,()=>{
   turn(0,0,0,ink,[[0,0],[117,0],[125,10],[0,11]],22,1,.56)
   turn(0,11,0,0xd69436,[[0,0],[106,0],[102,46],[88,51],[0,51]],22,1,.55)
   turn(0,11,0,crystal,[[121,0],[117,46],[100,61],[0,61]],30,1,.56,1,.025)
   block(8,88,0,232,32,126,lace,.05)
   block(8,105,0,234,4,129,0x934954,.05)
   block(8,108,0,31,2,130,brass,.05)
  })
 })
 // Small hanging snowman to the west of the original ribbon wreath.
 at(-623,871,-1628,.45,()=>{
  tube(metal,[[-64,-12,-202,1.4],[-22,55,0,1.4],[0,51,0,1.4],[2,32,0,1.4]],5)
  tube(lace,[[1,33,0,.8],[0,-32,0,.8]],5)
  oval(0,-93,0,56,58,56,snow,9,5)
  oval(0,-54,0,40,40,40,snow,9,5)
  turn(0,-37,0,ink,[[0,0],[26,0],[26,4],[17,6],[18,25],[0,25]],10)
  turn(0,-76,0,navy,[[28,0],[29,9],[18,12]],10)
  tube(navy,[[9,-67,22,6],[15,-93,25,6],[21,-102,25,7]],6,.55)
  for(const s of [-1,1])oval(s*7,-51,19,4,4,4,ink,6,2)
  tube(ginger,[[0,-57,19,4],[4,-57,34,0]],6)
  turn(0,-124,0,brass,[[0,0],[25,0],[25,6],[0,6]],10)
 })
 // A seventh chair, seen empty on the near right in #35. Bowed crest,
 // turned spindles and an unpadded, dish-shaped honey-coloured hardwood seat.
 at(596,-761,812,.76,()=>{
  const honey=0x995c32
  turn(0,404,0,honey,[[0,0],[.9,0],[.99,5],[1,13],[1,28],[.975,33],[.85,34],[.56,26],[0,24]],28,213,195,.52)
  turn(0,404,0,walnut,[[1.002,12],[1.002,17]],28,213,195,.52)
  for(const s of [-1,1]){
   for(const t of [-1,1]){
    const x=s*163,z=t*147
    turn(x,0,z,honey,[[0,0],[14,0],[17,9],[16,26],[12,52],[14,112],[17,129],[16,174],[22,198],[18,224],[13,243],[12,304],[19,318],[19,358],[22,388],[20,410],[0,410]],10)
    for(const y of [42,168,313])turn(x,y,z,walnut,[[16,0],[17,5],[15,8]],10)
   }
   tube(honey,[[s*163,136,-147,11],[s*163,136,-88,13],[s*163,136,-72,18],[s*163,136,-66,12],[s*163,136,65,12],[s*163,136,73,17],[s*163,136,86,13],[s*163,136,147,11]],8)
   tube(honey,[[-164,197,s*147,10],[0,197,s*147,16],[164,197,s*147,10]],8)
   for(const z of [-92,104])turn(s*172,432,z,honey,[[10,0],[17,18],[13,41],[10,60],[12,144],[20,159],[19,174],[14,199]],10)
   tube(honey,[[s*172,623,-179,0],[s*172,623,-166,19],[s*178,623,-87,22],[s*178,625,46,25],[s*172,629,145,27],[s*168,629,195,25],[s*168,629,215,0]],10,.56)
  }
  for(let j=-3;j<=3;j++){
   const x=54*j,z=165-2.1*j*j,h=382-6*j*j,w=Math.abs(j)===3?1.44:1
   tube(honey,[[x,426,z,14*w],[x,452,z,11*w],[x,479,z+3,17*w],[x,514,z+6,13*w],[x,552,z+11,9*w],[x,649,z+19,13*w],[x,672,z+21,17*w],[x,698,z+23,10*w],[x,430+h,z+33,12*w]],9)
  }
  for(const y of [634,804]){
   const h=y===634?20:37
   tube(honey,Array.from({length:13},(_,k)=>{
    const t=(k-6)/6
    return [210*Math.sin(t*1.4),y-43*t*t,187-29*t*t+(y===804?12:0),k===0||k===12?0:19]
   }),10,h/19)
  }
 })
 // Complete one indexed mesh per material so the Blender and web versions
 // share the same rolled rims, open handles, silhouettes and surface normals.
 for(const [c,{p,idx}] of mesh){
  group=c===crystal?'R36 Christmas dinner glass':'R36 Christmas dinner'
  const id='dinner'+c.toString(16),geometry=shapes[id]=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(p,3))
  geometry.setIndex(idx)
  geometry.computeVertexNormals()
  put(id,1510*scale,761*scale,1184*scale,scale,scale,scale,c)
 }
}

}
{
// Christmas morning • details from 30–34. All points are in the physical site grid.
const old=group,{cos,sin,PI}=Math,tau=2*PI
let seq=0,seed=251203
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function fabric(nx,ny,pos,palette){
 const bins=new Map()
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
  const c=typeof palette==='function'?palette(i,j):palette
  if(!bins.has(c))bins.set(c,{p:[],idx:[],k:new Map()})
  const {p,idx,k}=bins.get(c)
  function v(a,d){
   const key=a*(ny+1)+d
   if(!k.has(key)){k.set(key,p.length/3);p.push(...pos(a/nx,d/ny))}
   return k.get(key)
  }
  const a=v(i,j),d=v(i,j+1),e=v(i+1,j),f=v(i+1,j+1)
  idx.push(a,d,e,e,d,f)
 }
 for(const [c,{p,idx}] of bins){
  const name='fold37'+seq++,g=shapes[name]=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals()
  put(name,0,0,0,1,1,1,c)
 }
}
group='R36 Christmas morning'
const berry=0x9f1b2e,pine=0x21503a,cream=0xfff3d9,ink=0x22171a
function bear(x,y,z,scale,fur,shirt,turn){
 const f=(a,h,d,w,r,l,c,angle=0)=>ball(x+scale*(a*cos(turn)-d*sin(turn)),y+h*scale,z+scale*(a*sin(turn)+d*cos(turn)),w*scale,r*scale,l*scale,c,-turn,0,angle)
 f(0,6,0,8,10,6,shirt)
 for(const s of [-1,1]){
  f(s*4.4,6.4,-.2,3.3,6,3.2,shirt,s*.55);f(s*5.5,4.4,-.5,2.9,3,2.8,fur)
  f(s*2.9,2.3,-2,4.1,4.8,6,fur);f(s*2.9,2.2,-4.6,2.6,3,1.2,0xd8ae87)
  f(s*3.6,15,0,3.3,3.4,2.1,fur);f(s*3.6,15,-.85,1.9,2,.65,0xcc9c81)
  f(s*1.6,12.65,-3.05,1.04,1.12,.87,ink);f(s*1.6+.07,12.85,-3.48,.24,.24,.15,cream)
 }
 f(0,12,.1,9,8.4,7.5,fur);f(0,11,-3.5,4.1,3.2,2.8,0xf1d6b1);f(0,11.7,-4.9,1.6,1.2,1,ink)
 for(let j=0;j<6;j++)f(1.1*cos(j*PI/3),6+1.1*sin(j*PI/3),-3,1.5,1.5,.7,shirt===pine?berry:pine)
 f(0,6,-3.25,1.2,1.2,.8,0xe1b452)
}
// The seat centre is 1.765 m east of the wall plus the holiday shift.
bear(150,32.65,544,1,0xfff5e4,berry,.17)
bear(165,32.65,544,1.08,0xb17951,pine,-.17)
// Red bound linen on the piano bench.
fabric(18,50,(u,v)=>[55+22*u,33.82-12*Math.max(0,(Math.abs(v-.5)-.34)/.16),411+Math.max(-30,Math.min(30,87*(v-.5)))+.32*sin(22*u)*Math.abs(2*v-1)**6],(i,j)=>i===0||i===17||j===0||j===49?berry:0xf2e8d1)
for(const z of [390,431]){
 for(const [d,w] of [[0,8],[5,5.2]])ball(66,33.93,z+d,w,.35,w,0xd9d4c5)
 b(66,34.1,z+3,6,.26,1.1,berry);b(66,34.1,z+7,6,.26,.8,ink)
 for(const x of [65,67])ball(x,34.13,z+5,.54,.3,.53,ink)
}
// Checked cotton drapes over the breakfast table.
group='R36 Christmas breakfast'
fabric(46,54,(u,v)=>{
 const a=92*(u-.5),d=108*(v-.5),r=Math.max(0,Math.abs(a)-29.6),s=Math.max(0,Math.abs(d)-38)
 const fall=Math.hypot(r,s),fold=fall*(.1+.058*sin(.7*(a+d))+.04*cos(1.12*(a-d)))
 return [503.37+a+Math.sign(a)*(r?fold-r:0),53.54-fall*.94,96+d+Math.sign(d)*(s?fold-s:0)]
},(i,j)=>[0x517391,0x7393ac,0x9bb5c9][i%2+j%2])
// Kitchen sink, towel and foil tray.
group='R36 Christmas water'
cyl(294,62.7,25.6,.73,19.2,.73,0xa5dbe4)
group='R36 Christmas kitchen'
for(let i=0;i<3;i++)fabric(12,14,(u,v)=>[270+13*u+.5*sin(i+4*v),63.4+i*.46+.24*sin(13*v+u*6+i),31+8*v+sin(2*i+u*4)],(u,v)=>u===1||u===10?0x6b8fa4:0xf9ecd9)
b(237,64,60,20,2.1,27,0xb8b6ac)
fabric(20,24,(u,v)=>[226+22*u,65.1+.5*sin(u*39+v*32)+.23*cos(44*u-62*v),46+28*v],0xcfc9b8)
// The loop hangs from the right ivory knob over the hood in #31.
const brass=0xc39851
pole([234,130,101.86],[235.2,123,101.86],.19,brass)
function heart(t){
 return [235.2,121+.18*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)),101.86+3*sin(t)**3]
}
for(let i=0;i<28;i++)pole(heart(tau*i/28),heart(tau*(i+1)/28),.27,brass)
pole(heart(PI),[235.2,116,101.86],.22,brass)
ball(235.2,115.7,101.86,.8,1.3,.8,brass)
// An inferred evergreen wreath. It moves with the real front leaf.
group='R36 Christmas wreath'
for(let i=0;i<65;i++){
 const a=tau*i/65
 for(let j=0;j<5;j++){
  const r=16+(random()-.5)*7
  ball(296+r*cos(a),92+r*sin(a),595+random()*3.1,1.1+random(),4+random()*4,1.18,[pine,0x365734,0x537849,0x1d402f][j%4],0,.2,a+random()-.5)
 }
 if(i%6===0)for(let j=0;j<3;j++)ball(296+16*cos(a)+1.35*cos(j*2.1),92+16*sin(a)+1.35*sin(j*2.1),598.2,1.69,1.69,1.69,berry)
}
for(const s of [-1,1]){
 fabric(22,6,(u,v)=>[296+s*(1+7*sin(PI*u)),77+(v-.5)*(3+6*sin(PI*u))+2*sin(tau*u),599+2*sin(tau*u)],berry)
 fabric(6,16,(u,v)=>[296+s*(3*u+6*v),76-v*(12+2*sin(u*PI)+s),598+sin(9*v)],0x8d162c)
}
ball(296,77,600,4.6,4.7,3.9,0xb81e35)
group=old

}
 }
 for(const {group,type,items} of batches.values()){
  const g=shapes[type],m=new T.InstancedMesh(g,new T.MeshLambertMaterial(),items.length)
  m.name=group==='Garage storage'?'R36 loose garage':group;m.castShadow=group!=='Ground';m.receiveShadow=true
  items.forEach(([c,t],i)=>{m.setMatrixAt(i,t);m.setColorAt(i,new T.Color(c))})
  if(group==='R36 fixed lawn'){
   m.material.side=T.DoubleSide
   m.castShadow=false
  }
  if(g.userData.vehicleGlass){
   m.material.transparent=true;m.material.opacity=.27;m.material.depthWrite=false
   m.material.side=T.DoubleSide;m.castShadow=false
  }
  siteBatches.push(m);scene.add(m)
 }
}
buildSite()

const places={'Christmas morning':[208,410,-2.333],'Tree · #29':[150,440,-2.454],'Christmas dinner':[134,231,-.144],'Christmas kitchen':[383,140,-.696],'Across the street':[379,1470,.084],'Street':[344,1320,.07],'Mailbox':[573,1156,-.165],'Front walk':[370,836,-.16],'Driveway':[1010,1200,-.539],'Family cars':[1030,1460,-.758],'At the garage':[759,645,3.068],'Vanagon hatch':[812,614,-3.043],'Taurus wagon':[-144,1464,.628],'Taurus hatch':[548,1365,-1.011],'East neighbor':[1110,687,.875],'Southeast across Columbo':[835,1120,2.606],'Along Columbo':[1020,1318,-1.692],'East house from Columbo':[1188,1290,.596],'Deck view':[535,-25,0],'Back lawn':[485,-1030,3.12],'Gas meter':[930,-128,-2.797],'Back fence':[889.52,-2512.5,-.741],'Yellow shed':[603,-1430,.01],'Ballpark':[645,-1760,-.14],'West gate':[-67,380,0],'Back steps':[910,-452,-2.39],'Front steps':[330,690,0],'Maggie':[365,118,1.405],'Buffy':[192,436,-1.078],'Piano':[239,427,-1.45],'Music lamp':[137,427,-1.382],
 'Sofa':[154,389,-3.042],'Recliner':[148,392,-.698],'Stair chair':[117,360,1.681],
 'Candle bracket':[156,378,.334],'Thermostat':[206,381,1.487],'Banister':[292,504,0],'Front entry':[330,536,0],'Living room':[238,304,-2.69],'School portraits':[204.5, 199, 3.14159],'Dining room':[128,241,-.087],'Stained glass':[172,201,-.556],'China cabinet':[201,187,-1.747],'Grocery list':[431,132,3.14159],'Refrigerator photos':[421,93,3.14159],'Refrigerator':[343, 80, 2.51],'Kitchen':[463,146,-1.19],'Mantel photographs':[533, 447, 1.5],'Bookcase photographs':[536, 520, 1.571],'WAVY 10':[527,298,1.38],'Television':[509, 356, 0.8],'Family room':[537,262,-2.91],'Portrait · #66':[589,387,-1.64],'Hearth · #53':[457,323,2.23],'TV cart · #72':[538,461,.01],'TV cabinet · #72':[493,321,1.21],'North bookcase · #72':[515,340,-.52],'Family window · #44':[531,218,3.14],'Laundry':[750,188,.13],'Half bath':[883,158,.20],'Vanity':[809,146,1.62],'Laundry doors':[764,85,-2.93],'Garage':[816,449,0],'Garage piles':[830,358,-2.8],'Garage · side door':[867,288,1.43],'Garage · overhead':[799,434,3.14],'Garage · garden tools':[761,410,1.42],'Garage · west alcove':[794,390,-1.74],'Garage · furnace':[791,351,.71],'Side entrance':[1053,282,-1.58],'Driveway door':[800,681,0],'Upstairs landing':[333,219,.1],'Landing rail':[404,218,-2.836],'Hall bath':[357,189,-.10],'Hall shower':[349,77,1.2],'Primary bath':[227,189,.10],'Primary shower':[235,77,-1.2],'Ted & Diane':[260,246,-2.47],'Bedroom TV':[114,290,2.16],'Rocker':[167,327,-1.10],'Writing desk':[205,440,-2.72],'Large walk-in':[69,167,0],'Small walk-in':[308,491,1.06],'Beanie Babies':[383,236,2.67],'Display case':[381,306,1.57],'Nate · snapshots':[567, 107, -1.571],'Nate':[535,251,.14],'Nate bed':[595,105,-1.6],'Nate desk':[547,146,2.13],'Nate shelves':[591,158,.04],'Nate pens':[547,216,1.57],'Nate dresser':[549,125,1.44],'Kristen · photographs':[535, 457, 1.571],'Kristen':[416,384,2.58],'Daybed':[471,438,1.76],'Play kitchen':[466,464,-2.7],'Toy net':[497,445,-2.35],'Dollhouse':[506,442,-1.571],'FROG · photographs':[790, 402, 1.571],'FROG · desk drawers':[845, 524, 1.99],'FROG · file cabinet':[807, 329, 1.258],'FROG':[752,421,1.68],'FROG poster':[832,446,-1.55],'FROG · IBM PS/1':[851,503,1.874],'FROG · PS/1 screen':[856,515,1.571],'FROG closet':[801,443,0],'Garage steps':[801,141,Math.PI],'Stairs · #28':[123,346,2.33],'Bay · #36':[198,145,-.493],'Living room window':[140,282,Math.PI],'Family room window':[514,269,Math.PI],'Dining · #38':[114,375,0],'Living · #39':[57,38,2.90],'Kitchen · #42':[317,125,-2.56],'Sink · #31':[388,149,-.67],'Open sink · #31':[348,92,-.08],'Breakfast · #43':[343,103,1.65],'Farm table · #75':[534,218,.26],'Phone and fridge · #42':[359,76,2.82],'Deck doors · #75':[483,131,.39],'Backyard · #8':[516,88,0],'Deck steps':[589,-315,1.57],'Dog bowls':[637,165,.15],'Family opening · #44':[498,77,2.84],'Laundry doorway · #44':[523,181,1.66],'Entry turn':[330,487,-1.42],'Hutch · #39':[62,160,2.19],'Wall · #40':[275,484,-.53],'Coat closet · #40':[149,407,.56]}
let x,z,yaw,pitch,keys={}
let dogView=false,overlook=false,dollView=false;function go(k){
 viewLens.reset()
 if(!christmas&&(/^(Christmas |Tree · )/.test(k)))setSeason('Christmas')
 resetStance();dirty=true;
 const deskScreen=k==='FROG · PS/1 screen'
 const deskView=k==='FROG · IBM PS/1'||deskScreen||k==='FROG · desk drawers'
 document.body.classList.toggle('atDesk',deskView||k==='WAVY 10'||k==='School portraits'||k.includes('photographs')||k.endsWith('drawers'));if(k==='Gas meter'||k==='Back fence'||k==='Grocery list'){eye=66;crouching=true;crouchButton.setAttribute('aria-pressed','true');crouchButton.textContent='Stand'}if(deskView||k==='WAVY 10'){eye=deskScreen?71:k.endsWith('drawers')?66:82;crouching=true;crouchButton.setAttribute('aria-pressed','true');crouchButton.textContent='Stand'}
 dogView=k==='Maggie'||k==='Buffy';overlook=k==='Ballpark';dollView=k==='Dollhouse';const driveView37=(pitch,span,limit)=>{
  const ratio=innerWidth/innerHeight
  return [pitch,Math.min(limit,ratio*(ratio<1?.869:.625)/span)/(ratio<1?.74:1)]
 }
 const extra={'Family cars':driveView37(-.051,.843,1.42),
 'At the garage':driveView37(-.192,1.7,.64),
 'Vanagon hatch':driveView37(-.267,.824,.89),
 'Taurus wagon':driveView37(-.156,.548,1.53),
 'Taurus hatch':driveView37(-.161,.546,1.53),
 'Driveway':driveView37(.015,.67,1.41),'Christmas morning':[-.183,.94],'Tree · #29':[-.218,.84],'Christmas dinner':[-.31,1.18],'Christmas kitchen':[-.229,1.23],'Across the street':[.101,Math.min(1.6,.88*innerWidth/innerHeight)/(innerWidth<innerHeight?.74:1)],'WAVY 10':[-.134,innerWidth<innerHeight?.83:1.44],'Gas meter':[-.38,innerWidth<innerHeight?1.21:1.79],'Back fence':[-.775,innerWidth<innerHeight?.93:1.55],'East house from Columbo':[.078,innerWidth<innerHeight?.79:1.5],'Along Columbo':[-.05,1.16],'East neighbor':[.145,innerWidth<innerHeight?.65:1.02],'Southeast across Columbo':[.016,innerWidth<innerHeight?.72:1.12],'Grocery list':[-.12,1.86],'Refrigerator photos':[-.34,1.38],'Garage · side door':[-.29,.94],'Garage · overhead':[-.15,1.05],'Garage · garden tools':[-.36,1.03],'Garage · west alcove':[-.28,1.04],'Garage · furnace':[-.22,1.07],'Side entrance':[-.26,1.02],'Driveway door':driveView37(-.285,1.08,.94),'Television':[-0.33,1.24],'Refrigerator':[-0.22,1.3],'FROG · file cabinet':[-0.104,1.53],'FROG · desk drawers':[-0.68,1.21],'FROG · photographs':[-0.1,1.02],'Kristen · photographs':[0.055,0.89],'Nate · snapshots':[0.038,1.62],'Bookcase photographs':[-0.254,1.31],'Mantel photographs':[-0.316,1.42],'School portraits':[-0.208,3.35],'Buffy':[-.194,1.39],'Mailbox':[-.475,1.18],'FROG · IBM PS/1':[-.236,1.45],'FROG · PS/1 screen':[.015,innerWidth<innerHeight?3.76*innerWidth/innerHeight:3.65],'Bay · #36':[-.221,1.17],'Dining room':[-.257,1.16],'Stained glass':[.007,2.65],'China cabinet':[-.213,1.26],'Piano':[-.236,1.04],'Music lamp':[-.254,2.14],'Sofa':[-.395,1.24],'Recliner':[-.52,1.53],'Stair chair':[-.367,1.15],'Candle bracket':[-.308,1.04],'Thermostat':[-.133,3.34],'Banister':[-.425,1.18],'Landing rail':[-.514,1.13]}[k]
 cam.zoom=extra?extra[1]*(innerWidth<innerHeight?.74:1):k==='Nate pens'?3.6:1;cam.updateProjectionMatrix();[x,z,yaw]=places[k];cam.position.y=['Side entrance','Driveway door','Mailbox'].includes(k)?62:outsideNames.includes(k)?(k==="Deck view"?106:62):eye+(k.startsWith("FROG")?F:(k==="Deck steps"||k==="Dog bowls"||k==="Entry turn"||k==="Garage steps"||k==="Stairs · #28"||k==="Bay · #36"||k.endsWith(" window")||k.includes(" · #"))?0:k.startsWith("Garage")?G:Object.keys(places).indexOf(k)>=Object.keys(places).indexOf("Upstairs landing")?U:0);pitch=extra?extra[0]:k==='Living room'?-.19:dogView?k==='Buffy'?-.183:-.2:k==='FROG'?-.38:k==='FROG poster'?-.30:k==='Garage piles'?-.41:k==='Garage'?-.31:outsideNames.includes(k)?([.115,.19,.12,-.09,.13,.08,-.57,.02,.12,.03,-.089,-.165,-.42][outsideNames.indexOf(k)]):k==='Kristen'?-.32:k==='Daybed'?-.3:k==='Play kitchen'?-.83:k==='Dollhouse'?-.12:k==='Toy net'?.06:k==='Nate pens'?-.49:k==='Nate dresser'?-.13:k==='Nate'?-.25:k==='Nate bed'?-.22:k==='Nate desk'?-.33:k==='Nate shelves'?-.08:['Ted & Diane','Bedroom TV','Writing desk','Large walk-in','Small walk-in'].includes(k)?-.26:k==='Rocker'?-.42:k.endsWith(' shower')?-.29:k==='Hall bath'||k==='Primary bath'?-.32:k==='Beanie Babies'?-.49:k==='Display case'?-.54:k==='Laundry'?-.19:k==='Half bath'?-.34:k==='Vanity'?-.18:k==='Laundry doors'?-.16:k==='Family room'?-.19:k==='Portrait · #66'?-.2:k==='Hearth · #53'?-.23:k==='North bookcase · #72'?-.25:k==='TV cabinet · #72'?-.51:k==='TV cart · #72'?-.22:k==='Family window · #44'?-.15:k==='Deck steps'?-.78:k==='Dog bowls'?-.98:k==='Backyard · #8'?-.29:k==='Laundry doorway · #44'?-.45:k==='Open sink · #31'?-.73:k==='Kitchen'?-.25:k==='Sink · #31'?-.36:k==='Breakfast · #43'?-.22:k==='Farm table · #75'?-.35:k==='Phone and fridge · #42'?-.26:k==='Deck doors · #75'?-.18:k==='Family opening · #44'?-.23:k==='Entry turn'?-.42:k==='Stairs · #28'?-.34:k==='Family room'?-.32:k==='Garage steps'?-.55:k==='Garage'?.13:k.includes('bath')?-.46:-.1;keys={}}
// Keep support independent of camera animation. Existing floor tests refer to
// the standing eye over the supporting surface, including on the three stairs.
const crouchButton=document.getElementById('crouch')
const crouchEye=33
let crouching=false,eye=110,lift=0,velocity=0
function standingY(){return cam.position.y+(110-eye)-lift}
function resetStance(){
 eye=110;lift=velocity=0;crouching=false
 crouchButton.setAttribute('aria-pressed','false')
 crouchButton.textContent='Crouch'
}
function leaveDetail(){
 viewLens.reset()
 if(overlook)cam.position.y=62
 if(dogView)cam.position.y=110
 if(dollView)cam.position.y=U+110
 overlook=dogView=dollView=false
 if(cam.zoom!==1){cam.zoom=1;cam.updateProjectionMatrix()}
}
// Headroom is measured at the downhill edge of the head. Allow another
// 9 units above the eyes for the crown and camera near plane.
function clearance(a,b,h){
 let top=h+168
 if(h<0&&X(a)>627&&X(a)<842&&Z(b)>429&&Z(b)<645)top=100
 if(a>660&&b>210){
  if(h>=F-.01||a<740&&b<388&&h>=0)top=frogLid(b)
  else top=Math.min(top,a>=747&&a<=855&&b<281?152:120)
 }else if(a>292&&a<368&&b>=251&&b<=stairFoot&&h<U){
  top=b<407?U+H:168
 }
 // Door lintels and the garage stair header. Keep furniture, railings
 // and the low window sills as horizontal barriers even while jumping.
 for(const [l,n,r,s,lo] of blocks){
  if(lo>h+55&&lo<top&&a>l-8&&a<r+8&&b>n-8&&b<s+8)top=lo
 }
 if(a>293&&a<367&&Math.abs(b-560)<11&&h<=0)top=139
 if(a>486&&a<598&&Math.abs(b)<11&&h<=0)top=140
 return top-h-9
}
function toggleCrouch(){
 leaveDetail()
 if(crouching&&clearance(x,z,height(x,z))<110)return
 crouching=!crouching
 crouchButton.setAttribute('aria-pressed',String(crouching))
 crouchButton.textContent=crouching?'Stand':'Crouch'
 dirty=true
}
function leap(){
 if(lift>0||velocity>0)return
 leaveDetail()
 // 21 units per foot, gravity 32.2 feet per second squared.
 if(clearance(x,z,height(x,z))>eye+1)velocity=205
 dirty=true
}
function animateStance(dt){
 const target=crouching?((eye===82||eye===71||eye===66)&&cam.zoom!==1?eye:crouchEye):110
 if(!velocity&&!lift&&eye===target)return
 const h=height(x,z),limit=clearance(x,z,h)
 eye=Math.min(limit,eye+T.MathUtils.clamp(target-eye,-230*dt,230*dt))
 lift+=velocity*dt-338*dt*dt
 velocity-=676*dt
 if(lift+eye>limit){lift=limit-eye;velocity=Math.min(velocity,0)}
 if(lift<=0){lift=velocity=0}
 cam.position.y=h+eye+lift
 dirty=true
}
function stanceKeys(e){
 const key=e.key.toLowerCase()
 if(e.target.tagName==='SELECT'||e.altKey||e.ctrlKey||e.metaKey)return
 if(key==='c'||key===' '){
  if(key===' '&&e.target.tagName==='BUTTON')return
  e.preventDefault()
  if(!e.repeat)(key==='c'?toggleCrouch:leap)()
 }else keys[key]=true
}
crouchButton.onclick=()=>{toggleCrouch();crouchButton.blur()}


let furnished=true
function travelSpeed(){
 const walk=76
 return keys.shift||runMode||walkInput.running?4*walk:walk
}
function advancePlayer(dt,forward,right){
 // At slower frame rates, test intermediate positions along the route so
 // a long stride still follows stair heights and stops at thin obstacles.
 const distance=dt*travelSpeed(),steps=Math.max(1,Math.ceil(distance/3.8))
 const stride=distance/steps/Math.max(1,Math.hypot(forward,right))
 const dx=stride*(right*Math.cos(yaw)+forward*Math.sin(yaw))
 const dz=stride*(right*Math.sin(yaw)-forward*Math.cos(yaw))
 for(let i=0;i<steps;i++){
  if(dx)move(x+dx/(x>660?1.05:588/660),z)
  if(dz)move(x,z+dz/(z>210?1.2:.8))
  cam.position.y=height(x,z)+eye+lift
 }
}

const movable=scene.children.slice(fixedEnd,roomEnd).concat(scene.children.slice(roomEnd).filter(o=>o.name==='R36 loose photographs')).concat(scene.children.slice(roomStart,fixedEnd).filter(o=>/^R36 loose|^June\d+ everyday|^(Maggie|Woven shade)$/.test(o.name)))
function project(m,tex,size){
 m.map=tex
 m.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 wPos; varying vec3 wNorm;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nwPos=(modelMatrix*vec4(position,1.)).xyz;wNorm=normalize((vec4(transformedNormal,0.)*viewMatrix).xyz);')
  shader.fragmentShader='varying vec3 wPos; varying vec3 wNorm;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   vec3 axes=abs(wNorm);
   vec2 coord=axes.y>max(axes.x,axes.z)?wPos.xz:(axes.x>axes.z?wPos.zy:wPos.xy);
   diffuseColor*=texture2D(map,coord/${size.toFixed(2)});
  `)
 }
 m.customProgramCacheKey=()=>String(size)
}
// Keep texture objects stable so cloned materials, uniforms and UV transforms
// all receive the full image without recompiling their shaders.
const loader=(()=>{
 const paths=["textures/art/magicPrint-230e79e35e20.webp", "textures/art/berryPrint-dfe1267dee41.jpg", "textures/art/ponyPrint-5a8c7ae1b9f0.jpg", "textures/art/trekPrint-2952b14badb3.jpg", "textures/art/souvenirPack-a2d3bf96dabf.webp", "textures/art/globeMap-ad87bd381609.webp", "textures/art/quiltMap-8340b34c56ae.webp", "textures/art/0x354c3e-a614fd34bcb2.jpg", "textures/art/0x6e8566-39cdbdb5b8f2.jpg", "textures/art/0x99684d-b92533cb5946.jpg", "textures/art/0x805641-200b0731232a.jpg", "textures/art/rose-4664e8b93d66.jpg", "textures/art/art-d3e58eb57954.jpg", "textures/art/willow-8e0d009dcb31.jpg", "textures/art/vase-dd909118fe4f.jpg", "textures/art/bouquet-c539870b4656.jpg", "textures/art/portrait-e7255925b9d7.webp", "textures/art/cane-40317432da99.webp", "textures/art/kitchenTex-02e12876f3d7.png", "textures/art/sw-c9acbe3568cd.webp", "textures/kitchen/controls-f22c6efa1479.webp", "textures/upholstery/stripe-2b7c340aa2a6.jpg", "textures/upholstery/throw-4e306f4ecd92.jpg", "textures/forest/pine-f0d8719fb35f.jpg", "textures/forest/hardwood-63d83eef2c13.jpg", "textures/forest/spray-c3472ccf69b5.webp", "textures/grounds/lawn-b15bb15fba44.jpg", "textures/lamps/scroll-04ba564b1def.webp", "textures/lamps/linen-09450c80e9c0.jpg", "textures/lamps/walnut-de278329c3df.webp", "textures/lamps/lit-ce0434aad15c.jpg", "textures/ps1/refs/06-realistic-mode-a980addba8aa.webp", "textures/ps1/legends-9bb833ddf63f.webp", "textures/ps1/date-3b3b9271cc30.png", "textures/primary/quilt-2024fa91b469.jpg", "textures/primary/sham-02e2fbea1c69.jpg", "textures/primary/shade-f6e431ea9750.jpg", "textures/primary/cherry-d1e3ba22d17e.jpg", "textures/primary/rose-eeb3b44e1bc1.jpg", "textures/primary/bouquet-2d5ae9885eee.jpg", "textures/kitchen/pine-8aafda6700bf.webp", "textures/kitchen/laminate-1a864b438aa5.jpg", "textures/kitchen/steel-8207d701adfb.jpg", "textures/hearth/knot-c5e7343d2e0c.jpg", "textures/hearth/rattan-256fc76911b1.webp", "textures/hearth/wavy1990-868d798309a1.webp", "textures/hearth/smoke-c783354da1f1.webp", "textures/hearth/panels-6b3dd1c68e27.webp", "textures/hearth/grille-2692b2ea74f2.png", "textures/hearth/brick-05d8d4b3c295.jpg", "textures/shell/flag-9b9b3bf9d2c6.jpg", "textures/shell/shingle-9ee0666e73da.jpg", "textures/shell/stain-8dde7c7df5d9.jpg", "textures/shell/brick-af1301c3055f.jpg", "textures/breakfast/maple-e79f6941890d.webp", "textures/breakfast/cobalt-de06795dde22.webp", "textures/breakfast/cane-a62b2a83c003.webp", "textures/breakfast/crust-2a5fe90282f8.jpg", "textures/breakfast/sauce-4cf22b1482c7.jpg", "textures/breakfast/steel-5415be643fd1.webp", "textures/baths/terry-096fd9d29791.webp", "textures/baths/guest-7e97e131c783.webp", "textures/kids/blue-555ab4a2cf42.jpg", "textures/kids/hearts-43358a83efc6.jpg", "textures/kids/skirt-a8516a80da60.jpg", "textures/kids/ticking-f8e4fb5613bc.jpg", "textures/kids/opal-347a8e1b4a81.jpg", "textures/utility/washer-d49e5cec196f.jpg", "textures/utility/dryer-4ffba4871948.jpg", "textures/utility/kraft-bea076f6200e.jpg", "textures/utility/paper-cd078b57d4d9.jpg", "textures/utility/enamel-1cfa79487e26.jpg", "textures/deck/cypress-b5aa24031b32.jpg", "textures/cars/detail-99d4325ee817.webp", "textures/landing/wood-54ac62dd06a3.jpg", "textures/frog/grain-948065f7c9df.jpg", "textures/frog/russet-e5ef3aa6cfbb.jpg", "textures/kitchen/souvenirs-6cf4ed529d09.jpg", "textures/kitchen/almond-0e52b3c3817a.webp", "textures/maggie/coat-e569d3743fb1.webp", "textures/magnets/album-c9bc67408078.jpg", "textures/frames/album-beaa22802684.jpg", "textures/art/december-7ab943cb7fde.jpg"]
 const assets=new Map(),queue=[]
 let active=0,targets,lastPose='',lastFocus=-Infinity
 function load(path){
  let entry=assets.get(path)
  if(!entry){
   const i=paths.indexOf(path)
   if(i<0)throw Error('Unknown texture '+path)
   const canvas=document.createElement('canvas')
   canvas.width=canvas.height=64
   const ctx=canvas.getContext('2d')
   if(arrival.atlas)ctx.drawImage(arrival.atlas,i%10*64,Math.floor(i/10)*64,64,64,0,0,64,64)
   else{ctx.fillStyle='#bbb';ctx.fillRect(0,0,64,64)}
   entry={path,image:canvas,maps:[],state:'waiting'}
   assets.set(path,entry)
  }
  const map=new T.Texture(entry.image)
  map.needsUpdate=true
  map.userData.path=path
  entry.maps.push(map)
  return map
 }
 function pump(){
  while(active<4&&queue.length){
   const item=queue.shift()
   item.state='loading';active++
   picture(item.path,item.score<150?'high':'low').then(img=>{
    for(const map of item.maps){map.dispose();map.image=img;map.needsUpdate=true}
    item.state='loaded'
    if(item.shadow)sun.shadow.needsUpdate=true
    dirty=true
   }).catch(()=>{
    item.state='preview'
    console.warn('Using preview for '+item.path)
   }).finally(()=>{active--;pump()})
  }
 }
 // Use the actual camera and world-space bounds, including instanced objects.
 // Never special-case a named spawn. Re-sort outstanding work after jumps,
 // walking, rotation, lens changes, or a change of season.
 const matrix=new T.Matrix4(),frustum=new T.Frustum(),center=new T.Vector3(),forward=new T.Vector3()
 function focus(){
  const now=performance.now()
  const pose=[...cam.position.toArray(),...cam.quaternion.toArray(),cam.zoom,cam.aspect,christmas,furnished].join(',')
  if(lastPose===pose)return
  if(now-lastFocus<120){
   clearTimeout(focus.timer)
   focus.timer=setTimeout(()=>{dirty=true},125)
   return
  }
  lastPose=pose;lastFocus=now
  if(!targets){
   targets=[]
   scene.updateMatrixWorld(true)
   scene.traverse(o=>{
    if(!o.isMesh)return
    const m=o.material
    if(!m.map?.userData.path&&!m.uniforms?.picture?.value?.userData.path&&!o.userData.juneCalendar)return
    const g=o.isInstancedMesh?o:o.geometry
    if(!g.boundingBox)g.computeBoundingBox()
    targets.push({o,g,box:new T.Box3()})
   })
   arrival.atlas=null
  }
  cam.updateMatrixWorld()
  cam.getWorldDirection(forward)
  frustum.setFromProjectionMatrix(matrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
  for(const a of assets.values())a.score=Infinity
  const outside=cam.position.x<0||cam.position.x>588||cam.position.z<0||cam.position.z>588
  for(const {o,g,box} of targets){
   if(!o.visible||!cam.layers.test(o.layers))continue
   const m=o.material,map=m.map||m.uniforms?.picture?.value
   const item=assets.get(map?.userData.path)
   if(!item||item.state!=='waiting')continue
   o.updateWorldMatrix(true,false)
   box.copy(g.boundingBox).applyMatrix4(o.matrixWorld)
   const distance=box.distanceToPoint(cam.position)
   const visible=frustum.intersectsBox(box)
   const angle=1-box.getCenter(center).sub(cam.position).normalize().dot(forward)
   // Large vegetation batches surround the house. Do not let their enclosing
   // box outrank a picture directly in front of an indoor camera.
   const landscape=/^textures\/(forest|grounds|deck|cars|shell)\//.test(item.path)
   const score=distance+angle*45+(visible?0:220)+(landscape&&!outside?350:0)
   item.score=Math.min(item.score,score)
   if(m.alphaTest)item.shadow=true
  }
  const shared=assets.get(sw.userData.path)
  shared.score=65
  if(loader.lawn)assets.get(loader.lawn.userData.path).score=outside?30:500
  queue.length=0
  for(const item of assets.values())if(item.state==='waiting'&&Number.isFinite(item.score))queue.push(item)
  queue.sort((a,b)=>a.score-b.score)
  pump()
 }
 return {load,focus,assets}
})()

for(const [code,uri] of [[magicPrint,'textures/art/magicPrint-230e79e35e20.webp'],[berryPrint,'textures/art/berryPrint-dfe1267dee41.jpg'],[ponyPrint,'textures/art/ponyPrint-5a8c7ae1b9f0.jpg'],[trekPrint,'textures/art/trekPrint-2952b14badb3.jpg'],[souvenirPack,'textures/art/souvenirPack-a2d3bf96dabf.webp'],[globeMap,'textures/art/globeMap-ad87bd381609.webp']]){
 const map=loader.load(uri);map.colorSpace=T.SRGBColorSpace
 mats[code].map=map;mats[code].color.setHex(0xffffff)
}
mats[0xfe3321].emissive.setHex(0xc8180a)
const taskLight=new T.PointLight(0xfffbe7,1100,79,2)
taskLight.position.set(X(630),U+99,Z(213));scene.add(taskLight);movable.push(taskLight)
const quiltMap=loader.load('textures/art/quiltMap-8340b34c56ae.webp')
quiltMap.colorSpace=T.SRGBColorSpace
mats[quiltCloth].map=quiltMap;mats[quiltCloth].color.setHex(0xffffff)
const artwork={"0x354c3e":"textures/art/0x354c3e-a614fd34bcb2.jpg","0x6e8566":"textures/art/0x6e8566-39cdbdb5b8f2.jpg","0x99684d":"textures/art/0x99684d-b92533cb5946.jpg","0x805641":"textures/art/0x805641-200b0731232a.jpg","rose":"textures/art/rose-4664e8b93d66.jpg","art":"textures/art/art-d3e58eb57954.jpg","willow":"textures/art/willow-8e0d009dcb31.jpg","vase":"textures/art/vase-dd909118fe4f.jpg","bouquet":"textures/art/bouquet-c539870b4656.jpg"}
const paperTex=loader.load(artwork.bouquet)
paperTex.colorSpace=T.SRGBColorSpace;paperTex.wrapS=paperTex.wrapT=T.MirroredRepeatWrapping
project(mats[0xefe8d9],paperTex,21);mats[0xefe8d9].color.setHex(0xffffff)
const hallGlass=mats[0xabc8cd];hallGlass.transparent=true;hallGlass.opacity=.095;hallGlass.depthWrite=false
mats[0xc4d4d2].emissive.setHex(0x8e9976)
for(const c of [0xffedc6])mats[c].emissive.copy(mats[c].color).multiplyScalar(.52)
const diningBulb=new T.PointLight(0xffdcac,3350,134,2)
diningBulb.position.set(X(116.8),103,Z(102));scene.add(diningBulb);movable.push(diningBulb)
function printPhoto(c,file,left,top,right,bottom){
 const map=loader.load(file);map.colorSpace=T.SRGBColorSpace
 map.offset.set(left,1-bottom);map.repeat.set(right-left,bottom-top)
 const m=mats[c];m.map=map;m.color.setHex(0xffffff)
}

printPhoto(portrait,'textures/art/portrait-e7255925b9d7.webp',0,0,1,1)
for(const [code,file,size] of [[cane,'textures/art/cane-40317432da99.webp',17]]){
 const fabric=loader.load(file)
 fabric.colorSpace=T.SRGBColorSpace;fabric.wrapS=fabric.wrapT=T.RepeatWrapping
 project(mats[code],fabric,size);mats[code].color.setHex(0xffffff)
}






const kitchenTex=loader.load('textures/art/kitchenTex-02e12876f3d7.png')
kitchenTex.colorSpace=T.SRGBColorSpace;kitchenTex.wrapS=kitchenTex.wrapT=T.RepeatWrapping
project(mats[kitchenPaper],kitchenTex,4.);mats[kitchenPaper].color.setHex(0xffffff)
for(const color of [0xc4d4d2,0xcadce1,0xb1d3dc,0xf0efce]){
 const m=mats[color];m.transparent=true;m.opacity=.13;m.depthWrite=false;m.emissive.setHex(0x24313c)
}
for(const code of [opal,0xf2f6fc,0xf4c984])mats[code].emissive.copy(mats[code].color).multiplyScalar(.75)
for(const [a,b,y,n] of [[356,114,149,5500],[565,120,102,2200],[258,124,109,680]]){
 const light=new T.PointLight(0xffe7bd,n,168,2);light.position.set(X(a),y,Z(b));scene.add(light)
 if(a!==356)movable.push(light)
}
printPhoto(0x354c3e,artwork['0x354c3e'],0,0,1,1)
printPhoto(0x6e8566,artwork['0x6e8566'],0,0,1,1)
printPhoto(0x99684d,artwork['0x99684d'],0,0,1,1)
printPhoto(0x805641,artwork['0x805641'],0,0,1,1)
const sw=loader.load('textures/art/sw-c9acbe3568cd.webp')
sw.wrapS=sw.wrapT=T.RepeatWrapping
for(const code of [stone,0xf5f2ed,carpet,0x987965]){
 const mat=mats[code],floor=code===carpet||code===0x987965
 mat.onBeforeCompile=shader=>{
  shader.uniforms.grain={value:sw}
  shader.vertexShader='varying vec3 localPos;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nlocalPos=(modelMatrix*vec4(position,1.)).xyz;')
  shader.fragmentShader='uniform sampler2D grain;varying vec3 localPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 uvp=(localPos.xz+localPos.y*vec2(.1,1.)+localPos.z*vec2(.87,0.))/92.;
  // Sample the same pile in all three axes so a vertical riser has no streaks.
  ${floor?'diffuseColor.rgb*=.93+.14*fract(sin(dot(floor(localPos*4.),vec3(52.1,37.3,74.7)))*37439.);':'diffuseColor.rgb*=.99+.18*(texture2D(grain,uvp).r-.5);'}
  `)
 }
 mat.customProgramCacheKey=()=>String(code)
}
mats[silk].emissive.setHex(0xffc984)
for(const [a,b,h] of [[22,328,U+82],[22,458,U+82],[33,524,80.6],[210.5,280,75.7],[403,305,86],[515,400,119]]){
 const light=new T.PointLight(0xffc58a,1850,150,2);light.position.set(X(a),h,Z(b));scene.add(light);movable.push(light)
}
const shadeCanvas=document.createElement('canvas');shadeCanvas.width=shadeCanvas.height=128
const ctx=shadeCanvas.getContext('2d')
const grad=ctx.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'#fff');grad.addColorStop(.52,'#fffd');grad.addColorStop(1,'#fff0')
ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
const falloff=new T.CanvasTexture(shadeCanvas)
for(const [l,n,r,s,level] of [...obstacles,[439,90,463,114,0],[104,391,125,418,0]]){
 const shade=new T.Mesh(new T.PlaneGeometry((X(r)-X(l))*1.5+10,(Z(s)-Z(n))*1.6+10),new T.MeshBasicMaterial({color:0x462c19,map:falloff,transparent:true,depthWrite:false,opacity:.46}))
 shade.rotation.x=-Math.PI/2;shade.userData.footprint=[(r+l)/2,(s+n)/2];shade.position.set(X((r+l)/2),level+.68,Z((s+n)/2));scene.add(shade);movable.push(shade)
}
// Share one draw call per repeated box finish, separately for each visibility mode.
// Keep the moving leaf separate from the static batches.
const deckLeaf=scene.children.filter(o=>o.name==='West deck door'||o.name==='June34 fixed door').map(o=>[o,o.matrix.clone()])
const hingeX=X(542),hingeZ=Z(4)
let deckAngle=0,deckGoal=0
function inSwing(a,b){
 const dx=X(a)-hingeX,dz=Z(b)-hingeZ
 return dx<10&&dz>=0&&dx*dx+dz*dz<57*57
}
function swingDeck(){
 if(inSwing(x,z))return swingWarning()
 deckGoal=deckGoal?0:Math.PI/2
 dirty=true
}
function deckStep(dt){
 if(deckAngle===deckGoal)return
 deckAngle+=Math.sign(deckGoal-deckAngle)*Math.min(dt*2,Math.abs(deckGoal-deckAngle))
 const m=new T.Matrix4().makeTranslation(hingeX,0,hingeZ)
  .multiply(new T.Matrix4().makeRotationY(deckAngle))
  .multiply(new T.Matrix4().makeTranslation(-hingeX,0,-hingeZ))
 for(const [o,base] of deckLeaf){o.matrix.multiplyMatrices(m,base);o.matrixWorldNeedsUpdate=true}
 dirty=true
}
function hitsDeck(a,b){
 if(cam.position.y>150||b>80||b< -16||a<420||a>660)return false
 if(b<18&&b>-15&&(deckAngle!==Math.PI/2||a<501||a>529))return true
 if(b<0)return false
 if(deckAngle!==deckGoal)return inSwing(a,b)
 return deckAngle>0&&Math.abs(X(a)-hingeX)<12&&Z(b)<hingeZ+55
}

// The saved laundry and half-bath leaves are open. The stair leaves start
// shut. Store the fraction open independently of the saved mesh orientation.
const utilityLeaves=[
 ['Laundry entry',662.5,199,55,Math.PI/2,0,1],
 ['FROG door',733.5,210,65,Math.PI,Math.PI/2,0],
 ['Garage door',829.5,210,57,Math.PI,3*Math.PI/2,0],
 ['Half bath door',bathHinge.x,bathHinge.z,36.8,Math.PI/2,bathHinge.angle,1]
].map(([name,a,b,width,shut,wide,open])=>({
 name,hx:X(a),hz:Z(b),length:width*1.05,shut,turn:wide-shut,initial:open,open,goal:open,
 parts:scene.children.filter(o=>o.name===name).map(o=>[o,o.matrix.clone()])
}))
// Check the same pivot and segment as the visible panel, in scaled coordinates.
function touchesLeaf(leaf,a,b,fraction,radius){
 const u=X(a)-leaf.hx,v=Z(b)-leaf.hz
 const angle=leaf.shut+leaf.turn*fraction,c=Math.cos(angle),s=-Math.sin(angle)
 const d=T.MathUtils.clamp(u*c+v*s,0,leaf.length)
 return (u-c*d)**2+(v-s*d)**2<radius*radius
}
function inUtilitySwing(leaf,a,b,end){
 const steps=Math.ceil(Math.abs(end-leaf.open)*24)
 for(let i=1;i<=steps;i++)
  if(touchesLeaf(leaf,a,b,leaf.open+(end-leaf.open)*i/steps,10))return true
 return false
}
function hitsUtility(a,b,h){
 if(h>125||a<640||a>915||b<85||b>283)return false
 return utilityLeaves.some(l=>touchesLeaf(l,a,b,l.open,10)||
  (l.open!==l.goal&&inUtilitySwing(l,a,b,l.goal)))
}
function crossingLeaf(l){
 const [entry,frog]=utilityLeaves
 return l===entry?frog:l===frog?entry:null
}
function swingUtility(leaf){
 const goal=1-leaf.goal
 const other=goal&&crossingLeaf(leaf)
 if(inUtilitySwing(leaf,x,z,goal)||(other&&inUtilitySwing(other,x,z,0)))return swingWarning()
 // From the stairs or breakfast side, the other leaf can be completely
 // out of reach. A deliberate click folds it clear before this leaf moves.
 if(other)other.goal=0
 leaf.goal=goal
 dirty=true
}
function utilityStep(dt){
 for(const leaf of utilityLeaves){
  if(leaf.open===leaf.goal||leaf.goal&&crossingLeaf(leaf)?.open)continue
  leaf.open=T.MathUtils.clamp(leaf.open+(leaf.goal?1:-1)*dt*3.4,0,1)
  const m=new T.Matrix4().makeTranslation(leaf.hx,0,leaf.hz)
   .multiply(new T.Matrix4().makeRotationY((leaf.open-leaf.initial)*leaf.turn))
   .multiply(new T.Matrix4().makeTranslation(-leaf.hx,0,-leaf.hz))
  for(const [o,base] of leaf.parts){o.matrix.multiplyMatrices(m,base);o.matrixWorldNeedsUpdate=true}
  sun.shadow.needsUpdate=true
  dirty=true
 }
}
for(const [a,b,h,n] of [[762,109,152,1450],[912,149,128,2800],[897,19,109,1100]]){
 const light=new T.PointLight(0xffefd7,n,172,2);light.position.set(X(a),h,Z(b));scene.add(light)
}
// Off-axis reflection through the active mirror. Each side of the shared wall
// has a different viewing direction. Hide all three panels during the pass.
const bathMirrors=[
 ['Half bath fixtures',934.15,97,206,0,-1],
 ['Hall bath vanity',297.65,73,172,U,1],
 ['Primary bath vanity',286.35,73,172,U,-1]
].map(([name,a,n,s,h,sign])=>{
 const panel=scene.children.find(o=>o.name===name&&o.material===mats[bathGlass])
 const target=new T.WebGLRenderTarget(640,432)
 target.texture.repeat.x=-1;target.texture.offset.x=1
 panel.material=new T.MeshBasicMaterial({map:target.texture,color:0xeff7f7})
 return {panel,target,a,n,s,h,sign}
})
const reflected=new T.PerspectiveCamera()
const vanityLight=new T.PointLight(0xffe0ae,2650,124,2)
scene.add(vanityLight)
const dresserMirrors=['Long mirrored dresser','Small mirrored dresser'].map((name,i)=>{
 const panel=scene.children.find(o=>o.name===name&&o.material===mats[bathGlass])
 const target=new T.WebGLRenderTarget(448,384)
 target.texture.repeat.x=-1;target.texture.offset.x=1
 panel.material=new T.MeshBasicMaterial({map:target.texture,color:0xebe7e0})
 return {panel,target,south:i===1}
})
function reflectDressers(){
 const p=cam.position
 if(!furnished||p.y<U||x>293||z<176)return
 const view=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 for(const {panel,target,south} of dresserMirrors){
  if(!view.intersectsObject(panel))continue
  const d=south?Z(545.625)-p.z:X(279.125)-p.x
  if(d<1)continue
  reflected.position.copy(p);reflected.position[south?'z':'x']+=2*d
  reflected.rotation.y=south?0:Math.PI/2
  const left=south?X(207.92)-p.x:p.z-Z(369.07),right=south?X(264.08)-p.x:p.z-Z(280.93)
  reflected.projectionMatrix.makePerspective(left,right,U+111-p.y,U+56-p.y,d,1800)
  reflected.projectionMatrixInverse.copy(reflected.projectionMatrix).invert()
  for(const m of dresserMirrors)m.panel.visible=false
  r.setRenderTarget(target);r.render(scene,reflected);r.setRenderTarget(null)
  for(const m of dresserMirrors)m.panel.visible=true
 }
}
function reflectBath(){
 const upstairs=cam.position.y>U+50
 vanityLight.visible=upstairs&&z<240&&x>132&&x<451
 if(vanityLight.visible)vanityLight.position.set(X(x>292?321:263),U+128,Z(122))
 if(upstairs&&z>176&&x<293){cam.updateMatrixWorld();reflectDressers()}
 if(z>230||(upstairs?(x<132||x>451):(x<655||cam.position.y>165)))return
 const {target,a,n,s,h,sign}=bathMirrors[upstairs?(x>292?1:2):0]
 const p=cam.position,d=(p.x-X(a))*sign
 if(d<1)return
 reflected.position.set(p.x-2*sign*d,p.y,p.z);reflected.rotation.y=-sign*Math.PI/2
 const l=sign*(Z(n)-p.z),rgt=sign*(Z(s)-p.z)
 reflected.projectionMatrix.makePerspective(Math.min(l,rgt),Math.max(l,rgt),h+127-p.y,h+69-p.y,d,2200)
 reflected.projectionMatrixInverse.copy(reflected.projectionMatrix).invert()
 for(const {panel} of bathMirrors)panel.visible=false
 r.setRenderTarget(target);r.render(scene,reflected);r.setRenderTarget(null)
 for(const {panel} of bathMirrors)panel.visible=true
}

// Attenuate the walkthrough's global fill light only inside the laundry.
// The two doorways admit light and the weak dome casts a small central pool.
mats[0xf7eed6].emissive.setHex(0xffd594)
const paint=new T.MeshLambertMaterial(),varied=new T.MeshLambertMaterial({vertexColors:true})
const plainPaint=new Set(Object.values(mats).filter(m=>m.onBeforeCompile===T.Material.prototype.onBeforeCompile))
for(const m of [...Object.values(mats),paint,varied]){
 if(m===mats[0xf7eed6])continue
 const original=m.onBeforeCompile,key=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>key+'-laundry'
 m.onBeforeCompile=function(shader,renderer){
  original.call(this,shader,renderer)
  shader.vertexShader='varying vec3 roomPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   roomPoint=cameraPosition+(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;`)
  shader.fragmentShader='varying vec3 roomPoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 pLaundry=roomPoint-vec3(694.,0.,87.);
   if(abs(pLaundry.x)<112. && abs(pLaundry.z)<90. && roomPoint.y<170. && roomPoint.y>=0.){
    vec2 border=vec2(103.,84.)-abs(pLaundry.xz);
    float inside=smoothstep(-5.,2.,min(border.x,border.y));
    float bulb=1.-smoothstep(0.,122.,length(pLaundry-vec3(0.,145.,0.)));
    float pool=1.-smoothstep(0.,112.,length(pLaundry.xz));
    float spill=1.-smoothstep(0.,90.,length(roomPoint.xz-vec2(588.,136.)));
    float bath=1.-smoothstep(0.,66.,length(roomPoint.xz-vec2(791.,119.)));
    float fill=.12+.36*bulb+.23*pool+.62*spill+.44*bath;
    outgoingLight*=mix(1.,min(1.,fill),inside);
   }
   #include <opaque_fragment>`)
 }
}

// Pick the opening even while its glass is tucked away.
const displayDoors=Array.from({length:4},(_,row)=>({
 y:U+29.6+25*row,progress:0,target:0,
 parts:movable.filter(o=>o.name.endsWith('Lift door '+(row+1))).map(o=>[o,o.matrix.clone()])
}))
function pickDisplay(e){
 if(!furnished||cam.position.y<U||x<292||x>419||z<193||z>355)return
 const b=r.domElement.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},cam)
 const hit=ray.ray.intersectPlane(new T.Plane(new T.Vector3(1,0,0),-X(419)),new T.Vector3())
 if(!hit||Math.abs(hit.z-Z(306))>44)return
 const door=displayDoors[Math.floor((hit.y-U-8)/25)]
 if(door)door.target=1-door.target
}
function displayStep(dt){
 const ease=t=>t*t*(3-2*t)
 for(const door of displayDoors){
  if(door.target===door.progress)continue
  const p=door.progress=T.MathUtils.clamp(door.progress+(door.target?1:-1)*dt,0,1)
  const lift=ease(Math.min(1,p/.56)),slide=ease(Math.max(0,(p-.56)/.44))
  const m=new T.Matrix4().makeTranslation(X(419)+19.4*slide,door.y,0)
   .multiply(new T.Matrix4().makeRotationZ(-Math.PI/2*lift))
   .multiply(new T.Matrix4().makeTranslation(-X(419),-door.y,0))
  for(const [o,base] of door.parts){o.matrix.multiplyMatrices(m,base);o.matrixWorldNeedsUpdate=true}
  dirty=true
 }
}

// Cull the densely packed display separately from the larger bedroom toys.
function toyBatch(parts,shape){
 const batch=new T.InstancedMesh(shape,new T.MeshLambertMaterial(),parts.length)
 parts.forEach((o,i)=>{
  batch.setMatrixAt(i,o.matrix);batch.setColorAt(i,o.material.color);scene.remove(o)
 })
 scene.add(batch);movable.push(batch)
 return batch
}
let plushParts=movable.filter(o=>o.geometry===plushShape)
const inDisplay=o=>o.name.startsWith('Beanie Babies ·')
const plushBatch=toyBatch(plushParts.filter(inDisplay),new T.SphereGeometry(1,8,5))
const bedroomToys=toyBatch(plushParts.filter(o=>!inDisplay(o)),plushShape)
plushParts=null
scene.background=new T.Color(0xaad5f2)
scene.fog=new T.FogExp2(0xc9deea,.00021)
cam.far=8500;cam.updateProjectionMatrix()
const outsideNames=['Street','Front walk','Driveway','Deck view','Back lawn','Yellow shed','Ballpark','West gate','Back steps','Front steps','Family cars','At the garage','Vanagon hatch','Taurus wagon','Taurus hatch','East neighbor','Southeast across Columbo','Along Columbo','East house from Columbo','Back fence','Gas meter','Across the street']
const outdoorLoose=siteBatches.filter(m=>['Deck furniture','1985 Vanagon','1989 Taurus wagon','Garage storage'].includes(m.name)||/^(June\d+ everyday|R36 loose)/.test(m.name))
movable.push(...outdoorLoose)
const festive=siteBatches.filter(o=>o.name.startsWith('R36 Christmas '))
const frontLeaf=scene.children.filter(o=>o.name==='R36 door').map(o=>[o,o.matrix.clone()])
for(const o of festive)if(o.name==='R36 Christmas wreath'){
 o.matrixAutoUpdate=false
 frontLeaf.push([o,o.matrix.clone()])
}
let frontAngle=0,frontGoal=0
function frontSwing(a,b){return b<565&&a<376&&Math.hypot(X(a)-324,Z(b)-588)<77}
function swingFront(){
 if(frontSwing(x,z))return swingWarning()
 frontGoal=frontGoal?0:-Math.PI/2
 dirty=true
}
function exteriorStep(dt){
 if(frontAngle!==frontGoal){
  frontAngle+=Math.sign(frontGoal-frontAngle)*Math.min(dt*2.9,Math.abs(frontAngle-frontGoal))
  const m=new T.Matrix4().makeTranslation(324,0,588).multiply(new T.Matrix4().makeRotationY(frontAngle)).multiply(new T.Matrix4().makeTranslation(-324,0,-588))
  for(const [o,base] of frontLeaf){o.matrixAutoUpdate=false;o.matrix.multiplyMatrices(m,base);o.matrixWorldNeedsUpdate=true}
  dirty=true
 }
}
function outdoorFloor(a,b){
 const u=X(a),v=Z(b)
 if(b<0){
  if(a>=443&&a<=641&&b>=-337)return -4
  if(a>641&&a<731&&b>=-339&&b<=-291)return -4-44*T.MathUtils.clamp((a-653)/72,0,1)
  if(a<228&&a>0&&b>Math.max(-60,-1.2*a,1.2*(a-228)))return 0
  return -48
 }
 if(v>588&&u>244&&u<344)return -48*T.MathUtils.clamp((v-651)/84,0,1)
 if(u<0||u>882||v>(u>588?630:588))return -48
 return null
}
function siteBlocked(a,b,h){
 const u=X(a),v=Z(b)
 if(h>55)return false
 if(h<0&&garageBarrier(u,v))return true
 // The dining bay projects into the yard. Leave room for its shutters.
 if(h===0&&a<228&&b<Math.max(-40,24-1.2*a,24-1.2*(228-a)))return true
 if(v>568&&v<608&&u>259&&u<329&&(frontAngle!==-Math.PI/2||u>310))return true
 if(frontAngle!==frontGoal&&frontSwing(a,b))return true
 if(frontAngle&&Math.abs(u-324)<14&&v>515&&v<595)return true
 if(h===-48){
  const east=service===1&&u>867&&v>234&&v<267
  const drive=overhead===1&&u>649&&u<821&&v>602
  if(!east&&!drive&&u>-14&&u<897&&v>-14&&v<(u<588?602:644))return true
  if(u>368&&u<647&&v>-295&&v<0)return true
  if(u>-14&&u<215&&v>-59&&v<=0)return true
  if(u>224&&u<363&&v>590&&v<721)return true
  if(u< -145||u>1190||v>1690||v< -2230)return true
 }
 if(h===-4&&furnished&&((u-419)**2+(v+176)**2<39**2||u>515&&v>-207&&v< -85))return true
 return siteSolids.some(([l,n,r,s,loose])=>(!loose||furnished)&&u>l-9&&u<r+9&&v>n-9&&v<s+9)
}
// Lower the triangle count of distant leaves on touch devices.
const distantCrown=new T.DodecahedronGeometry(.5,0)
for(const o of siteBatches){
 if(o.geometry.type==='DodecahedronGeometry'&&(o.name==='Woodland'||matchMedia('(pointer: coarse)').matches))o.geometry=distantCrown
 if(o.name==='Ground'||o.name==='House shell'||o.name==='Pines and shade trees'){
  o.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 land;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n land=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader='varying vec3 land;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 q=floor(land*2.);
   float grain=fract(sin(dot(q,vec3(12.73,5.52,75.37)))*4357.);
   diffuseColor.rgb*=.81+.33*grain;
   if(land.y< -47.8)diffuseColor.rgb*=.92+.07*sin(.042*land.z+sin(.03*land.x))+.065*sin(.315*land.x+sin(.22*land.z));`)
  }
 }
}
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
sun.castShadow=true;sun.position.set(-680,2100,920);sun.target.position.set(348,0,-160);scene.add(sun.target)
Object.assign(sun.shadow.camera,{left:-1620,right:1620,top:1880,bottom:-1880,near:20,far:5100})
sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00024;sun.shadow.normalBias=1
sun.shadow.autoUpdate=false;sun.shadow.needsUpdate=true
// The shadow map covers the entire lot. Use the same soft contact texture
// as the furniture to anchor the tires even when a wheel is under a tree.
if(siteBatches.some(o=>o.geometry.userData.vehicleGlass)){
 for(const m of siteBatches){
  if(!/Vanagon|Taurus/.test(m.name)||m.count!==1)continue
  const color=new T.Color()
  m.getColorAt(0,color)
  const code=color.getHexString()
  if(['795539','991e26','a5afb5','9ab7bc','bcd1d5'].includes(code)||m.name==='R36 loose 1989 Taurus wagon'&&['bcc0c4','85858b'].includes(code)){
   const glass=m.geometry.userData.vehicleGlass
   m.material=new T.MeshPhongMaterial({specular:code==='a5afb5'?0xbfcbd1:0x655848,
    shininess:glass?70:32,transparent:!!glass,opacity:glass?.27:1,
    depthWrite:!glass,side:glass?T.DoubleSide:T.FrontSide})
   // Sunlit sky and broken tree line for the web's clear coat. Computing
   // the reflection in world space keeps it steady as the viewer moves.
   if(code!=='bcd1d5'){
    const metal=code==='a5afb5'
    m.material.customProgramCacheKey=()=> 'drive36'+code
    m.material.onBeforeCompile=sh=>{
     sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 ray36=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
      vec2 p36=vec2(6.3*ray36.x+4.7*ray36.z,7.2*ray36.y);
      float line36=.32+.14*sin(p36.x*1.33)+.11*cos(p36.x*3.71)+.046*sin(p36.x*9.+p36.y*4.);
      float leaves36=smoothstep(-.066,.08,ray36.y-line36);
      vec3 sky36=mix(vec3(.035,.055,.031),vec3(.44,.615,.78),leaves36);
      vec3 env36=mix(vec3(.23,.213,.18),sky36,smoothstep(-.075,.035,ray36.y));
      float edge36=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
      outgoingLight=mix(outgoingLight,env36,${metal?'.52':glass?'.35+.35*edge36':'.057+.22*edge36'});
      #include <opaque_fragment>`)
    }
   }
   // The wagon has a continuous clearcoat and a curved, raked screen.
   // Approximate the moving June canopy in world space. The Vanagon
   // keeps its existing shader and material settings.
   const alloyW=code==='bcc0c4'||code==='85858b'
   if(m.name==='R36 loose 1989 Taurus wagon'&&(glass||code==='991e26'||alloyW)){
    m.material.shininess=glass?116:92
    m.material.specular.setHex(glass?0x8a948f:0x797771)
    m.material.customProgramCacheKey=()=> 'wagon36'+code
    m.material.onBeforeCompile=sh=>{
     sh.fragmentShader=`
      float grainWagon(vec2 p){
       vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
       q+=dot(q,q.yzx+33.33);
       return fract((q.x+q.y)*q.z);
      }
      float branchWagon(vec2 p){
       vec2 f=fract(p),v=floor(p);f=f*f*(3.-2.*f);
       return mix(mix(grainWagon(v),grainWagon(v+vec2(1.,0.)),f.x),
                  mix(grainWagon(v+vec2(0.,1.)),grainWagon(v+vec2(1.)),f.x),f.y)-.5;
      }
     `+sh.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eyeW=normalize(vViewPosition);
      vec3 rayW=inverseTransformDirection(reflect(-eyeW,normal),viewMatrix);
      vec3 worldW=cameraPosition-inverseTransformDirection(eyeW,viewMatrix)*length(vViewPosition);
      vec3 sampleW=normalize(rayW+(worldW-vec3(110.,0.,1363.))*.0016);
      vec2 skyUV=vec2(5.4*sampleW.x-3.27*sampleW.z,5.95*sampleW.y);
      // The projection onto the sky hemisphere stays continuous over
      // the roof and around both ends of the raked glass.
      vec2 crownW=sampleW.xz*13.5/(1.+max(0.,sampleW.y));
      float leavesW=.46*branchWagon(crownW*1.4)+.31*branchWagon(crownW*3.9)+
                    .22*branchWagon(crownW*9.4)+.14*branchWagon(crownW*24.);
      float overhangW=.22*branchWagon(crownW*.69);
      float horizonW=.38+.13*sin(skyUV.x*2.31)+.079*cos(skyUV.x*5.);
      float skyW=smoothstep(-.076,.074,sampleW.y-horizonW+leavesW);
      skyW*=smoothstep(-.065,.088,.135+leavesW+overhangW);
      vec3 colorW=mix(vec3(.025,.047,.026)*(1.+leavesW),vec3(.64,.8,.87)-.22*sampleW.y,skyW);
      colorW=mix(vec3(.22,.189,.157),colorW,smoothstep(-.106,.045,sampleW.y));
      float edgeW=pow(1.-clamp(dot(normal,eyeW),0.,1.),3.);
      ${glass?`
        outgoingLight=mix(.38*outgoingLight,colorW,.68+.25*edgeW);
        diffuseColor.a=gl_FrontFacing?.39+.32*edgeW:.16;
      `:alloyW?`
        outgoingLight=mix(outgoingLight,colorW,.22+.17*edgeW);
      `:`
        outgoingLight*=vec3(1.07,.88,.86);
        outgoingLight=mix(outgoingLight,colorW,.079+.33*edgeW);
        outgoingLight+=.028*skyW;
      `}
      #include <opaque_fragment>`)
    }
   }

  }
 }
 function patch(a,b,w,d,opacity,h){
  const o=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({
   color:0x221f1b,map:falloff,transparent:true,depthWrite:false,opacity
  }))
  o.rotation.x=-Math.PI/2;o.position.set(a,h+.2,b)
  o.name='Driveway contact';scene.add(o);movable.push(o)
 }
 for(const {x,z,y,van,track,front} of parking37){
  if(van)patch(x,z,193,405,.69,y)
  else patch(x+6.5,z,438,172,.69,y)
  for(const s of [-1,1])for(const t of [-91,front]){
   if(van)patch(x+s*track,z+t,34,49,.82,y)
   else patch(x-t,z+s*track,49,34,.82,y)
  }
 }
}

// Materials shared with the packed study. The vertex colour of a site batch
// identifies a finish. Keep the tint separate from the colour of the texture.
{
 const table={"36b306": {"file": "kitchen/controls.jpg", "type": "glaze"}, "36ac01": {"file": "upholstery/stripe.jpg", "type": "cloth"}, "36ac02": {"file": "upholstery/throw.jpg", "type": "cloth"}, "36fa01": {"file": "forest/pine.jpg", "type": "bark"}, "36fa02": {"file": "forest/hardwood.jpg", "type": "bark"}, "36fa03": {"type": "leaf", "file": "forest/spray.png", "tint": "ffffff"}, "f0efce": {"type": "glass"}, "668741": {"type": "grass", "file": "grounds/lawn.jpg"}, "36ad01": {"type": "glaze", "file": "lamps/scroll.jpg"}, "36ad02": {"type": "cloth", "file": "lamps/linen.jpg"}, "36ad03": {"type": "wood", "file": "lamps/walnut.jpg"}, "36ad04": {"type": "cloth", "file": "lamps/lit.jpg", "energy": 0.54, "watts": 0.75}, "fff1cf": {"type": "glow", "energy": 0.72}, "36b101": {"type": "screen", "file": "ps1/refs/06-realistic-mode.png", "watts": 1.4}, "36b102": {"type": "plastic", "file": "ps1/legends.png"}, "36b103": {"type": "screen", "file": "ps1/date.png", "watts": 1.4}, "96f22e": {"type": "glow", "energy": 0.45, "watts": 2}, "36b201": {"type": "cloth", "file": "primary/quilt.jpg"}, "36b202": {"type": "cloth", "file": "primary/sham.jpg"}, "36b203": {"type": "cloth", "file": "primary/shade.jpg", "energy": 0.62, "watts": 1.4}, "36b204": {"type": "wood", "file": "primary/cherry.jpg"}, "36b205": {"type": "cloth", "file": "primary/rose.jpg"}, "36b206": {"type": "cloth", "file": "primary/bouquet.jpg"}, "36b301": {"file": "kitchen/pine.jpg", "type": "wood"}, "36b302": {"file": "kitchen/laminate.jpg", "type": "glaze"}, "36b303": {"file": "kitchen/steel.jpg", "type": "brass"}, "36b401": {"file": "hearth/knot.jpg", "type": "wood"}, "36b402": {"file": "hearth/rattan.jpg", "type": "cloth"}, "36b407": {"file": "hearth/wavy1990.jpg", "type": "screen", "watts": 1.12, "energy": 0.92}, "36b403": {"file": "hearth/smoke.jpg", "type": "glaze"}, "36b405": {"file": "hearth/panels.png", "type": "plastic"}, "36b406": {"file": "hearth/grille.png", "type": "plastic"}, "79bdac": {"type": "glow", "energy": 0.42, "watts": 0.65}, "36b404": {"file": "hearth/brick.jpg", "type": "cloth"}, "36b501": {"file": "shell/flag.jpg", "type": "cloth"}, "36b502": {"file": "shell/shingle.jpg", "type": "bark"}, "36b503": {"file": "shell/stain.jpg", "type": "cloth"}, "36b504": {"file": "shell/brick.jpg", "type": "bark"}, "36b601": {"file": "breakfast/maple.jpg", "type": "wood"}, "36b602": {"file": "breakfast/cobalt.jpg", "type": "glaze"}, "36b603": {"file": "breakfast/cane.jpg", "type": "cloth", "energy": 0.1, "watts": 0.28}, "36b604": {"file": "breakfast/crust.jpg", "type": "cloth"}, "36b605": {"file": "breakfast/sauce.jpg", "type": "glaze"}, "36b606": {"file": "breakfast/steel.jpg", "type": "brass"}, "36b701": {"file": "baths/terry.png", "type": "cloth", "tint": "dc8875"}, "36b702": {"file": "baths/terry.png", "type": "cloth", "tint": "fff5e3"}, "36b703": {"file": "baths/terry.png", "type": "cloth", "tint": "86ada0"}, "36b704": {"file": "baths/terry.png", "type": "cloth", "tint": "d66f64"}, "36b705": {"type": "cloth", "file": "baths/guest.png"}, "f3efe4": {"type": "glaze"}, "edd5a6": {"type": "glaze"}, "36b801": {"file": "kids/blue.jpg", "type": "cloth"}, "36b802": {"file": "kids/hearts.jpg", "type": "cloth"}, "36b803": {"file": "kids/skirt.jpg", "type": "cloth"}, "36b804": {"file": "kids/ticking.jpg", "type": "cloth"}, "36b805": {"file": "kids/opal.jpg", "type": "glaze", "energy": 0.27, "watts": 0.54}, "36b901": {"file": "utility/washer.jpg", "type": "glaze"}, "36b902": {"file": "utility/dryer.jpg", "type": "glaze"}, "36b903": {"file": "utility/kraft.jpg", "type": "cloth"}, "36b904": {"file": "utility/paper.jpg", "type": "cloth"}, "36b905": {"file": "utility/enamel.jpg", "type": "glaze"}, "36ba01": {"type": "bark", "file": "deck/cypress.jpg"}, "36bb01": {"file": "cars/detail.png", "type": "glaze"}, "36bc01": {"type": "wood", "file": "landing/wood.jpg"}, "36bc02": {"type": "wood", "file": "landing/wood.jpg", "tint": "bfaca0"}, "b98c48": {"type": "brass"}, "36bd01": {"type": "wood", "file": "frog/grain.jpg"}, "36bd02": {"type": "cloth", "file": "frog/russet.jpg"}, "36bd03": {"type": "cloth", "file": "frog/russet.jpg", "tint": "dcd3bd"}, "36b305": {"file": "kitchen/souvenirs.jpg", "type": "plastic"}, "36b304": {"file": "kitchen/almond.jpg", "type": "glaze"}, "36d061": {"file": "maggie/coat.png", "type": "cloth"}, "36ce02": {"file": "magnets/album.jpg", "type": "print", "energy": 0.14, "watts": 0.08}, "36ce01": {"file": "frames/album.jpg", "type": "print", "energy": 0.14, "watts": 0.08}, "36fa04": {"type": "leaf", "file": "forest/spray.png", "tint": "d1e7d9"}, "36fa05": {"type": "leaf", "file": "forest/spray.png", "tint": "f7efc0"}, "36fa06": {"type": "leaf", "file": "forest/spray.png", "tint": "aecabf"}},files={"kitchen/controls.jpg": "textures/kitchen/controls-f22c6efa1479.webp", "upholstery/stripe.jpg": "textures/upholstery/stripe-2b7c340aa2a6.jpg", "upholstery/throw.jpg": "textures/upholstery/throw-4e306f4ecd92.jpg", "forest/pine.jpg": "textures/forest/pine-f0d8719fb35f.jpg", "forest/hardwood.jpg": "textures/forest/hardwood-63d83eef2c13.jpg", "forest/spray.png": "textures/forest/spray-c3472ccf69b5.webp", "grounds/lawn.jpg": "textures/grounds/lawn-b15bb15fba44.jpg", "lamps/scroll.jpg": "textures/lamps/scroll-04ba564b1def.webp", "lamps/linen.jpg": "textures/lamps/linen-09450c80e9c0.jpg", "lamps/walnut.jpg": "textures/lamps/walnut-de278329c3df.webp", "lamps/lit.jpg": "textures/lamps/lit-ce0434aad15c.jpg", "ps1/refs/06-realistic-mode.png": "textures/ps1/refs/06-realistic-mode-a980addba8aa.webp", "ps1/legends.png": "textures/ps1/legends-9bb833ddf63f.webp", "ps1/date.png": "textures/ps1/date-3b3b9271cc30.png", "primary/quilt.jpg": "textures/primary/quilt-2024fa91b469.jpg", "primary/sham.jpg": "textures/primary/sham-02e2fbea1c69.jpg", "primary/shade.jpg": "textures/primary/shade-f6e431ea9750.jpg", "primary/cherry.jpg": "textures/primary/cherry-d1e3ba22d17e.jpg", "primary/rose.jpg": "textures/primary/rose-eeb3b44e1bc1.jpg", "primary/bouquet.jpg": "textures/primary/bouquet-2d5ae9885eee.jpg", "kitchen/pine.jpg": "textures/kitchen/pine-8aafda6700bf.webp", "kitchen/laminate.jpg": "textures/kitchen/laminate-1a864b438aa5.jpg", "kitchen/steel.jpg": "textures/kitchen/steel-8207d701adfb.jpg", "hearth/knot.jpg": "textures/hearth/knot-c5e7343d2e0c.jpg", "hearth/rattan.jpg": "textures/hearth/rattan-256fc76911b1.webp", "hearth/wavy1990.jpg": "textures/hearth/wavy1990-868d798309a1.webp", "hearth/smoke.jpg": "textures/hearth/smoke-c783354da1f1.webp", "hearth/panels.png": "textures/hearth/panels-6b3dd1c68e27.webp", "hearth/grille.png": "textures/hearth/grille-2692b2ea74f2.png", "hearth/brick.jpg": "textures/hearth/brick-05d8d4b3c295.jpg", "shell/flag.jpg": "textures/shell/flag-9b9b3bf9d2c6.jpg", "shell/shingle.jpg": "textures/shell/shingle-9ee0666e73da.jpg", "shell/stain.jpg": "textures/shell/stain-8dde7c7df5d9.jpg", "shell/brick.jpg": "textures/shell/brick-af1301c3055f.jpg", "breakfast/maple.jpg": "textures/breakfast/maple-e79f6941890d.webp", "breakfast/cobalt.jpg": "textures/breakfast/cobalt-de06795dde22.webp", "breakfast/cane.jpg": "textures/breakfast/cane-a62b2a83c003.webp", "breakfast/crust.jpg": "textures/breakfast/crust-2a5fe90282f8.jpg", "breakfast/sauce.jpg": "textures/breakfast/sauce-4cf22b1482c7.jpg", "breakfast/steel.jpg": "textures/breakfast/steel-5415be643fd1.webp", "baths/terry.png": "textures/baths/terry-096fd9d29791.webp", "baths/guest.png": "textures/baths/guest-7e97e131c783.webp", "kids/blue.jpg": "textures/kids/blue-555ab4a2cf42.jpg", "kids/hearts.jpg": "textures/kids/hearts-43358a83efc6.jpg", "kids/skirt.jpg": "textures/kids/skirt-a8516a80da60.jpg", "kids/ticking.jpg": "textures/kids/ticking-f8e4fb5613bc.jpg", "kids/opal.jpg": "textures/kids/opal-347a8e1b4a81.jpg", "utility/washer.jpg": "textures/utility/washer-d49e5cec196f.jpg", "utility/dryer.jpg": "textures/utility/dryer-4ffba4871948.jpg", "utility/kraft.jpg": "textures/utility/kraft-bea076f6200e.jpg", "utility/paper.jpg": "textures/utility/paper-cd078b57d4d9.jpg", "utility/enamel.jpg": "textures/utility/enamel-1cfa79487e26.jpg", "deck/cypress.jpg": "textures/deck/cypress-b5aa24031b32.jpg", "cars/detail.png": "textures/cars/detail-99d4325ee817.webp", "landing/wood.jpg": "textures/landing/wood-54ac62dd06a3.jpg", "frog/grain.jpg": "textures/frog/grain-948065f7c9df.jpg", "frog/russet.jpg": "textures/frog/russet-e5ef3aa6cfbb.jpg", "kitchen/souvenirs.jpg": "textures/kitchen/souvenirs-6cf4ed529d09.jpg", "kitchen/almond.jpg": "textures/kitchen/almond-0e52b3c3817a.webp", "maggie/coat.png": "textures/maggie/coat-e569d3743fb1.webp", "magnets/album.jpg": "textures/magnets/album-c9bc67408078.jpg", "frames/album.jpg": "textures/frames/album-beaa22802684.jpg"},tex={},active=new Map()
 function finish(id){
  const choice=table[id]
  if(!choice)return
  if(active.has(id))return active.get(id)
  const {file,type,tint='ffffff'}=choice
  let mat
  if(file){
   const map=tex[file]??=loader.load(files[file])
   map.wrapS=map.wrapT=T.RepeatWrapping
   map.colorSpace=T.SRGBColorSpace
   map.anisotropy=Math.min(4,r.capabilities.getMaxAnisotropy())
   mat=new T.MeshPhongMaterial({map,color:parseInt(tint,16),shininess:type==='leaf'?13:9,
    specular:type==='leaf'?0x282c21:0x11100c,side:T.DoubleSide,alphaTest:type==='leaf'?.32:0})
   if(type==='screen'||choice.energy){
    mat.emissiveMap=map
    mat.emissive.setHex(0xffffff)
    mat.emissiveIntensity=choice.energy??.88
    if(type==='screen'){
     mat.color.setHex(0x505050);mat.shininess=48;mat.specular.setHex(0x424354)
    }
   }
   if(type==='glaze'||type==='wood'){
    mat.shininess=type==='glaze'?54:32;mat.specular.setHex(0x63554a)
   }
   if(type==='leaf'){
    mat.shadowSide=T.DoubleSide
    mat.emissiveMap=map;mat.emissive.setHex(0x575d42)
   }
  }else if(type==='glass'){
   mat=new T.MeshPhongMaterial({color:0xbbd5d8,transparent:true,depthWrite:false,opacity:.145,specular:0xeefcff,shininess:70,side:T.DoubleSide})
   mat.onBeforeCompile=sh=>{
    sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
      if(cameraPosition.z>595.){
       outgoingLight=.055*outgoingLight+vec3(.028,.037,.05);
       diffuseColor.a=.64;
      }
      #include <opaque_fragment>`)
   }
  }else if(type==='glow'){
   mat=new T.MeshPhongMaterial({color:parseInt(id,16),emissive:parseInt(id,16),emissiveIntensity:choice.energy??.35,side:T.DoubleSide})
  }
  if(mat)active.set(id,mat)
  return mat
 }
 const tint=new T.Color()
 for(const o of scene.children){
  if(!o.isMesh)continue
  if(o.isInstancedMesh){
   if(!o.name.startsWith('R36 ')||!o.count)continue
   o.getColorAt(0,tint)
   const id=tint.getHexString(),base=finish(id)
   if(!base)continue
   o.material=base
   for(let i=0;i<o.count;i++){
    o.getColorAt(i,tint)
    const row=table[tint.getHexString()]
    if(row?.file!==table[id].file)throw Error('Mixed map '+o.name)
    o.setColorAt(i,new T.Color(parseInt(row?.tint||'ffffff',16)))
   }
   // Tints come from the instances themselves.
   o.material=o.material.clone()
   o.material.color.setHex(0xffffff)
   o.instanceColor.needsUpdate=true
   continue
  }
  if(!o.material?.color)continue
  const id=o.material.color.getHexString()
  if(id==='36b305')o.userData.juneCalendar=finish(id).map
  if(o.name.startsWith('R36 ')){
   const m=finish(id)
   if(m){o.material=m;continue}
  }
 }
 // Map all batches in their shared world space, preserving wall discontinuities
 // and holding the grain steady under head movement and stereo reflections.
 const noise=`
 float hash36(vec2 v){
  vec3 t=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));
  t+=dot(t,t.yzx+33.33);
  return fract((t.x+t.y)*t.z);
 }
 float mottling(vec2 v){
  vec2 f=fract(v);v=floor(v);f=f*f*(3.-2.*f);
  return mix(mix(hash36(v),hash36(v+vec2(1,0)),f.x),
             mix(hash36(v+vec2(0,1)),hash36(v+1.),f.x),f.y)-.5;
 }
`
 const lawn=finish('668741').map;loader.lawn=lawn
 for(const obj of siteBatches){
  if(obj.name!=='Ground'&&obj.name!=='R36 fixed lane')continue
  obj.material=obj.material.clone()
  obj.material.onBeforeCompile=sh=>{
   sh.uniforms.sward={value:lawn}
   sh.vertexShader='varying vec2 land;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n land=(modelMatrix*instanceMatrix*vec4(position,1.)).xz;')
   sh.fragmentShader='uniform sampler2D sward; varying vec2 land;\n'+noise+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float cloud=mottling(land/96.);
    float wear=mottling(land/31.)+.53*mottling(land/8.8)+.27*mottling(land/3.);
    float sand=mottling(land*2.65);
    if(diffuseColor.g>diffuseColor.r*1.15){
     vec3 blades=texture2D(sward,land/165.).rgb;
     vec3 chopped=texture2D(sward,(mat2(.8,-.6,.6,.8)*land+37.)/231.).rgb;
     float hue=cloud*.31+wear*.24;
     diffuseColor.rgb=mix(blades,chopped,.44+cloud*.56)*vec3(.89+1.55*hue,.89+hue,1.04+.63*hue);
    }else{
     diffuseColor.rgb*=.965+.24*cloud+.17*wear+.29*sand;
    }`)
  }
 }
 for(const m of [...Object.values(mats),paint,varied]){
  if(m===mats[0xf7eed6])continue
  const orig=m.onBeforeCompile,key=m.customProgramCacheKey()
  const pile=m===mats[carpet]||m===mats[0x987965],plaster=m===mats[stone]||m===mats[0xf5f2ed]
  m.customProgramCacheKey=()=>key+'-surfaces-'+pile+plaster
  m.onBeforeCompile=function(s,renderer){
   orig.call(this,s,renderer)
   s.fragmentShader=noise+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 wp=roomPoint;
    vec3 rn=normalize((vec4(normal,0.)*viewMatrix).xyz);
    vec3 ab=abs(rn);
    vec2 surf=ab.y>.68?wp.xz:vec2(ab.x>ab.z?wp.z:wp.x,wp.y);
    vec3 al=diffuseColor.rgb;
    float macro36=mottling(surf/28.);
    float fine36=mottling(surf*2.6);
    float small36=mottling(surf/3.75);
    float surface36=1.+.04*macro36+.052*fine36;
    ${pile?`
     surface36+=.16*macro36+.19*small36+.22*fine36+.145*mottling(surf*.81)+.12*mottling(surf/11.);
    `:plaster?`
     surface36+=.033*mottling(surf*5.);
    `:`
     if(al.r>1.4*al.g&&al.g>al.b*1.35&&al.r>.025){
      vec2 grain36=(ab.y>.68?surf:surf.yx)*vec2(.09,1.8);
      grain36.y+=3.6*macro36+.56*small36+.2*sin(surf.x*.19+surf.y*.3);
      float pores=mottling(grain36)+.41*mottling(grain36*2.5);
      float show=1.-smoothstep(.14,1.05,length(fwidth(surf)));
      surface36+=show*(.31*pores+.18*fine36)+.18*macro36+.075*small36;
      float polish=pow(max(0.,dot(reflect(-normalize(cameraPosition-wp),rn),normalize(vec3(.15,.57,.82)))),19.);
      outgoingLight+=.034*vec3(1.,.87,.68)*polish;
     }
    `}
    outgoingLight*=surface36;
    if(wp.y>-.5&&wp.y<357.&&wp.x>0.&&wp.x<590.&&wp.z>1.&&wp.z<589.){
     float southLit=1.-smoothstep(30.,287.,length(wp.xz-vec2(wp.x<286.?127.:457.,585.)));
     float northLit=1.-smoothstep(10.,235.,wp.z);
     float edge36=max(northLit,southLit);
     float family=smoothstep(306.,353.,wp.x)*smoothstep(206.,275.,wp.z)*(1.-step(174.,wp.y));
     vec3 daylight36=mix(vec3(.78,.758,.747),vec3(1.06,1.078,1.12),edge36);
     daylight36-=vec3(.15,.14,.12)*family;
     outgoingLight*=daylight36;
    }
    #include <opaque_fragment>`)
  }
 }
}

const batches=new Map()
{
 const loose=new Set(movable)
 for(const o of scene.children)if(o.name==='R36 loose Maggie')o.name='Maggie'
 // The mapped case parts now have their materials. Keep them out of static batches.
 for(const [i,door] of displayDoors.entries())for(const [o] of door.parts)o.name='Lift door '+(i+1)
 const hardware=new Set(['R36 door','Front leaf','West deck door','June34 fixed door',...utilityLeaves.map(leaf=>leaf.name)])
 const pieces=new Map()
 const add=(groups,key,o)=>{
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(o)
 }
 const cell=o=>{
  const [a,h,b]=o.matrix.elements.slice(12)
  return [loose.has(o),Math.floor(a/290),Math.floor(b/290),h>U].join('/')
 }
 for(const o of scene.children.slice()){
  if(!o.isMesh||o.isInstancedMesh||!o.visible||o.name.startsWith('Lift door ')||hardware.has(o.name))continue
  const m=o.material
  if(!plainPaint.has(m)||m.map||m.transparent)continue
  const special=m.emissive.getHex()||m.side!==T.FrontSide
  if(o.geometry===cube){
   if(!special&&m!==mats[trim]&&!o.name.includes('bifolds')&&o.name!=='Half bath vanity')add(batches,cell(o),o)
  }else if(o.geometry.index&&o.geometry.attributes.normal&&o.matrix.determinant()>0&&o.name!=='Maggie'){
   add(pieces,cell(o)+o.name+(special?m.uuid:''),o)
  }
 }
 // Use per-instance colours for small box details within one area. Structural
 // surfaces, glass, mirrors, lights, doors and their moving hardware stay separate.
 for(const group of batches.values()){
  if(group.length<3)continue
  const batch=new T.InstancedMesh(cube,paint,group.length)
  if(loose.has(group[0]))movable.push(batch)
  group.forEach((o,i)=>{batch.setMatrixAt(i,o.matrix);batch.setColorAt(i,o.material.color);scene.remove(o)})
  scene.add(batch)
 }
 // Group small static turned parts by object. Keep bounds local to the room
 // so Three can skip a whole fixture, including all its tiny details, at once.
 const v=new T.Vector3(),nm=new T.Matrix3()
 for(const group of pieces.values()){
  if(group.length<4)continue
  let n=0,t=0
  for(const {geometry:g} of group){n+=g.attributes.position.count;t+=g.index.count}
  const p=new Float32Array(3*n),norm=new Int16Array(3*n),color=new Float32Array(3*n)
  const idx=n<65536?new Uint16Array(t):new Uint32Array(t)
  n=t=0
  for(const o of group){
   const {attributes:a,index}=o.geometry
   nm.getNormalMatrix(o.matrix)
   for(let j=0;j<index.count;j++)idx[t++]=n+index.getX(j)
   for(let j=0;j<a.position.count;j++,n++){
    v.fromBufferAttribute(a.position,j).applyMatrix4(o.matrix).toArray(p,3*n)
    v.fromBufferAttribute(a.normal,j).applyNormalMatrix(nm).multiplyScalar(32767).toArray(norm,3*n)
    o.material.color.toArray(color,3*n)
   }
   scene.remove(o)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(p,3))
  geo.setAttribute('normal',new T.BufferAttribute(norm,3,true))
  geo.setAttribute('color',new T.BufferAttribute(color,3))
  geo.setIndex(new T.BufferAttribute(idx,1))
  const m=group[0].material
  const batch=new T.Mesh(geo,m.emissive.getHex()||m.side!==T.FrontSide?m:varied)
  batch.name=group[0].name
  if(loose.has(group[0]))movable.push(batch)
  scene.add(batch)
 }
}
// Release individual objects now represented by batches.
movable.splice(0,movable.length,...movable.filter(o=>o.parent))
batches.clear()
// The ceiling masks the upstairs rooms. Looking up the open stairs, keep the
// landing and the sightline into the rear rooms. Restore everything on ascent.
function assignLayers(){
 const exterior=new Set(siteBatches),bounds=new T.Box3()
 for(const o of scene.children){
  // Leave layer 0 on everything for the mirrors and for ray picking.
  if(o===plushBatch||o===bedroomToys)continue
  if(o.isMesh&&!exterior.has(o)){
   const shape=o.isInstancedMesh?o:o.geometry
   if(!shape.boundingBox)shape.computeBoundingBox()
   bounds.copy(shape.boundingBox).applyMatrix4(o.matrix)
   if(bounds.min.y>=U-.2&&bounds.max.x<=588){
    if(bounds.min.z<=210||bounds.max.x>=253&&bounds.min.x<=331)o.layers.enable(1)
    continue
   }
  }
  o.layers.enable(1)
  o.layers.enable(2)
 }
}
const crowns=siteBatches.filter(o=>o.geometry.type==='DodecahedronGeometry').map(o=>[o,o.geometry])
const leafProxy=new T.IcosahedronGeometry(.5,0)
let wasInside
function setDetail(){
 const {x:a,y:h,z:b}=cam.position
 const inside=a>0&&a<588&&b>0&&b<588
 if(inside!==wasInside){
  for(const [o,g] of crowns)o.geometry=inside?leafProxy:g
  wasInside=inside
 }
 cam.layers.set(!inside||h>140?0:a>245&&a<345&&b>175?1:2)
}
// Avoid drawing the static house at full speed when idle.
// Web meshes are already in physical space. Blender +Z is up and -Y faces the street.
// Decode once, share finishes and textures, and keep the door on the original hinge.
const frontParts=[]
for(const mat of [mats[0xcadce1],mats[0xc4d4d2]]){
 const orig=mat.onBeforeCompile,key=mat.customProgramCacheKey()
 mat.customProgramCacheKey=()=>key+'-front-glazing'
 mat.onBeforeCompile=function(s,renderer){
  orig.call(this,s,renderer)
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   if(roomPoint.x<206. && roomPoint.y<145. && (roomPoint.z>585. || roomPoint.z<0.)){
    float northBay=1.-step(0.,roomPoint.z);
    float inside=mix(1.-smoothstep(578.,592.,cameraPosition.z),smoothstep(-46.,0.,cameraPosition.z),northBay);
    float sky=smoothstep(49.,136.,roomPoint.y);
    outgoingLight=mix(outgoingLight,vec3(.77,.865,.99)*(.96+.44*sky),inside);
    diffuseColor.a+=inside*(.105+.118*sky+.045*northBay);
   }
   #include <opaque_fragment>`)
 }
}
