(() => {
const canvas=document.querySelector('canvas'),c=canvas.getContext('2d',{alpha:false})
let seed,delay
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function draw(){
seed=3461
const scale=Math.min(devicePixelRatio,1.5,2200/innerWidth),w=canvas.width=Math.floor(innerWidth*scale),h=canvas.height=Math.floor(innerHeight*scale)
const sky=c.createLinearGradient(0,0,0,h)
;['#090e20','#151e3d','#303e70','#565b93','#8984ba','#deb0bf','#ffccac'].forEach((v,i)=>sky.addColorStop(i*.11,v))
c.fillStyle=sky;c.fillRect(0,0,w,h)
for(let i=0;i<w*h/1900;i++){
 const x=w*random(),y=h*random()*.53,r=random()**5*1.05+.32
 c.fillStyle=`rgba(238,241,255,${(.25+.7*random())*(1-y/h*1.8)})`;c.beginPath();c.arc(x,y,r*scale,0,7);c.fill()
 if(r>1.3){c.fillRect(x-r*3,y,r*6,.5);c.fillRect(x,y-r*3,.5,r*6)}
}
for(const [u,v,len] of [[.19,.24,.063],[.77,.13,.033]]){
 const x=u*w,y=v*h,d=len*w,g=c.createLinearGradient(x,y,x+d,y-d*.47);g.addColorStop(0,'#ffffffa0');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.beginPath();c.moveTo(x,y);c.lineTo(x+d,y-d*.47);c.lineTo(x,y+1.3);c.fill()
}
const layers=[['#7773a0','#cda8bb',[.56,.59,.53,.6,.56,.62,.58,.61,.55,.6,.54,.57,.52]],['#5b5b89','#aa8fb1',[.61,.58,.62,.65,.62,.64,.66,.63,.67,.62,.59,.61,.58]],['#444878','#897ba2',[.65,.68,.64,.69,.72,.67,.72,.69,.71,.65,.68,.63,.61]],['#303762','#64618d',[.67,.71,.75,.74,.77,.78,.74,.77,.74,.73,.69,.66,.7]],['#20284b','#494c74',[.76,.74,.79,.83,.8,.84,.81,.78,.82,.78,.76,.73,.69]],['#131b36','#303756',[.78,.83,.84,.86,.9,.87,.88,.84,.87,.83,.8,.81,.76]],['#090f23','#10152a',[.88,.9,.95,.97,.94,.98,.99,.96,.94,.92,.91,.86,.85]]]
layers.forEach(([a,b,line],k)=>{
 const g=c.createLinearGradient(0,h*(Math.min(...line)-.01),0,h*(Math.max(...line)+.09));g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g
 const ys=new Float32Array(w+1)
 for(let x=0;x<w;x++){const p=x/w*(line.length-1),i=Math.floor(p);ys[x]=h*(line[i]+(p-i)*(line[i+1]-line[i]))}
 for(let step=Math.ceil(w/22);step>1;step=Math.floor(step/2)){
 let a=random()-.5,b=random()-.5
 for(let x=0;x<w;x++){if(x%step===0){a=b;b=random()-.5}ys[x]+=(a+(b-a)*(x%step/step))*Math.pow(step,.72)*h**.28*.3}
 }
 c.beginPath();c.moveTo(0,h);for(let x=0;x<w;x++)c.lineTo(x,ys[x]);c.lineTo(w,h);c.fill()
 if(k<2)return
 const size=h*[0,0,.006,.012,.024,.055,.123][k]
 c.beginPath()
 for(let j=0;j<w*7/size;j++){
 const x=Math.floor(random()*w),y=ys[x]+size*.12,s=size*(.17+.86*random()**2),r=s*(.1+random()*.12)
 c.moveTo(x,y-s)
 for(const dir of [-1,1]){
 c.moveTo(x,y-s)
 for(let n=1;n<=11;n++){const t=n/11;c.lineTo(x+dir*r*t*(.65+random()*.5),y-s+t*s);c.lineTo(x+dir*r*.36*t,y-s+t*s*.94)}
 c.lineTo(x,y+s*.13);c.closePath()
 }
 }
 c.fill()
})
const noise=document.createElement('canvas');noise.width=noise.height=130;const ctx=noise.getContext('2d'),im=ctx.createImageData(130,130);for(let i=0;i<im.data.length;i+=4){im.data[i]=im.data[i+1]=im.data[i+2]=random()*255;im.data[i+3]=11}ctx.putImageData(im,0,0);c.fillStyle=c.createPattern(noise,'repeat');c.fillRect(0,0,w,h)
}
if(c){draw();addEventListener('resize',()=>{clearTimeout(delay);delay=setTimeout(draw,180)})}
})()