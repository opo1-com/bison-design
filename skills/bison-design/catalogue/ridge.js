// A procedural two-ink landscape with a terracotta sun. All coordinates are illustrative.
// Draw once at 2× resolution. The trail marker moves when the exercise changes.
(()=>{
  const paper=document.getElementById('ridge'), live=paper.getContext('2d');
  const plate=document.createElement('canvas');
  plate.width=paper.width; plate.height=paper.height;
  const c=plate.getContext('2d');c.scale(2,2);
  const green='#154734',mint='#67C08B',orange='#DC6B2F',white='#fff';
  let seed=297;
  const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  function line(points,ink,w=1){
    c.beginPath(); for(const [x,y] of points)c.lineTo(x,y);
    c.lineWidth=w;c.strokeStyle=ink;c.stroke();
  }
  function fill(points,ink){
    c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
    c.closePath();c.fillStyle=ink;c.fill();
  }
  function ridge(keys,rough){
    const h=[];
    function split(a,b,ya,yb){
      h[a]=ya; h[b]=yb;
      if(b-a<2)return;
      const mid=(a+b)>>1;
      const v=(ya+yb)/2+(r()-.5)*Math.pow(b-a,.68)*rough;
      split(a,mid,ya,v);split(mid,b,v,yb);
    }
    for(let i=1;i<keys.length;i++)split(keys[i-1][0],keys[i][0],keys[i-1][1],keys[i][1]);
    return h;
  }
  function slope(h,ink){
    fill([[0,670],...h.map((y,x)=>[x,y]),[1440,670]],ink);
  }
  function pine(x,y,size,ink){
    c.save();c.translate(x,y+2);c.scale(size/100,size/100);
    c.rotate((r()-.5)*.11);
    fill([[-1.6,4],[0,-103],[1.9,4]],ink);
    for(let j=0;j<19;j++){
      const y=-98+j*4.4;
      for(const side of [-1,1]){
        const a=side*(2+j*.98)*(.42+r()*.68),k=4+r()*6;
        fill([[0,y-6],[.48*a,y],[a,y+k],[.55*a,y+k-1],[a*.7,y+k+3],[0,y+k-3]],ink);
      }
    }
    c.restore();
  }
  // The round disc is cut with horizontal gaps like a screen print.
  c.save();c.beginPath();c.arc(1030,238,155,0,Math.PI*2);c.clip();
  c.fillStyle=orange;c.fillRect(858,82,324,322);
  c.fillStyle=white;
  for(let i=0;i<44;i++)c.fillRect(850,185+i*5,345,.15+.0018*i*i);
  for(let i=0;i<2800;i++)c.fillRect(875+r()*310,80+r()*310,r()*1.1,r()*.9);
  c.restore();
  // Ridgeline silhouettes and engraved striations.
  function etch(h,bg,ink,angle,density){
    slope(h,bg);
    c.save();c.clip();
    for(let x=0;x<1440;x+=density*(.6+r()*.8)){
      const ix=Math.floor(x),upper=h[ix],delta=angle(x),depth=640-upper;
      const off=(r()**3)*50;
      const length=depth*(.12+r()*.95);
      let stroke=[];
      for(let j=0;j<length;j+=4){
        const y=j+off,px=x+delta*y+8*Math.sin(y/38+x/70)+3*Math.sin(y/15+x/15);
        stroke.push([px+r()*1.2,upper+y]);
        if(r()<.05){line(stroke,ink,.35+r()*1.4);stroke=[];}
      }
      if(stroke.length>1)line(stroke,ink,.45+r()*1.6);
    }
    c.restore();
  }
  const far=ridge([[0,655],[470,614],[605,473],[683,462],[736,390],[775,414],[820,375],[859,390],[957,278],[984,310],[1032,266],[1080,322],[1200,300],[1352,270],[1440,182]],1.64);
  etch(far,'#C8E9D5',white,x=>x%142<59?-.9:.7,2.6);
  const middle=ridge([[0,650],[416,633],[529,581],[702,508],[808,411],[841,423],[930,345],[961,370],[1014,309],[1060,343],[1110,369],[1290,241],[1366,310],[1440,264]],1.46);
  etch(middle,mint,'#C8E9D5',x=>-.6+.28*Math.sin(x/47),2.3);
  for(let x=515;x<1440;x+=2){if(r()<.55)pine(x,middle[x]+4,6+r()*16,mint);}
  const peak=ridge([[0,667],[435,649],[641,576],[770,515],[872,461],[913,435],[945,424],[988,366],[1027,370],[1073,314],[1081,280],[1113,260],[1162,180],[1195,152],[1228,217],[1249,225],[1317,321],[1368,332],[1440,259]],1.17);
  slope(peak,green);c.save();c.clip();
  // Carve the sun-facing rock with tapering gouges. Preserve large quiet pools of ink.
  for(let x=650;x<1440;x+=1.1){
    const y=peak[Math.floor(x)];
    const light=x<=1195||x>1370;
    const div=.5+.26*Math.sin(x*.087)+.28*Math.sin(x*.21)+.15*Math.cos(x*.396);
    const dir=x>1195&&x<1370?.55:-.76;
    const len=(light?50+div*136:12+div*55)*(.42+r()*.68);
    const shift=light?Math.max(0,(.6-div)*46*r()):r()*74;
    const a=[],b=[];
    for(let u=0;u<len;u+=2){
      const t=u+shift;
      const xx=x+dir*t+4*Math.sin(.06*t+x*.028)+4*Math.cos(.025*t+x*.041)+r()*1.3;
      const width=(.2+r())*(light?2.9:.88)*(1-u/len);
      a.push([xx,y+t]);b.push([xx+width,y+t]);
    }
    if(r()<.83)fill([...a,...b.reverse()],light&&r()<.74?white:mint);
  }
  for(let j=0;j<9500;j++){
    const x=640+Math.floor(r()*800),y=peak[x]+r()**2*260;
    c.fillStyle=r()<.6?mint:white;c.fillRect(x,y,r()*1.5,r()*.92);
  }
  c.restore();
  const front=ridge([[0,590],[120,620],[350,644],[515,613],[671,568],[814,528],[942,557],[1130,487],[1280,438],[1440,349]],.8);
  slope(front,green);
  for(let x=0;x<=1440;x+=2){
    const s=(x<515?24+36*Math.pow(1-x/515,4):54+120*Math.pow(x/1440,7));
    pine(x,front[x]+15,(.34+r()*.82)*s,green);
  }
  // Woodcut texture on a few individual trees.
  for(let x=1320;x<1440;x+=9){
    const y=front[x]+44, s=80+r()*(x-1200)*.48;
    pine(x,y,s,green);
    for(let j=0;j<s/2;j++){
      const k=r()*.8;
      const p=x-s*k*.12*r(),q=y-s+s*k;
      line([[p,q],[p-r()*5,q+r()*7]],mint,.45+r()*.25);
    }
  }
  // Trail, from the low point to the summit. The scale is a visual metaphor.
  const trail='M695 565 C770 501 906 544 1000 487 S934 430 1046 396 S1178 357 1137 316 S1191 258 1195 153';
  const path=new Path2D(trail);
  c.save();c.lineCap='round';c.strokeStyle=green;c.lineWidth=6;c.stroke(path);
  c.strokeStyle=white;c.lineWidth=2.4;c.setLineDash([2,7]);c.stroke(path);c.restore();
  line([[1195,156],[1195,101]],green,3.5);
  fill([[1196,101],[1245,111],[1196,125]],orange);
  for(const [x,y,s] of [[792,279,1.05],[835,251,.82],[846,288,.55],[747,255,.56]]){
    c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.15);
    fill([[-13,-4],[-4,-3],[0,0],[5,-4],[15,-5],[5,-2],[0,3],[-6,-1]],green);c.restore();
  }
  const guide=document.createElementNS('http://www.w3.org/2000/svg','path');
  guide.setAttribute('d',trail);
  const distance=guide.getTotalLength();
  window.renderRidge=drop=>{
    live.drawImage(plate,0,0);
    const p=guide.getPointAtLength(distance*(1-drop/52));
    live.beginPath();live.arc(p.x*2,p.y*2,17,0,Math.PI*2);
    live.fillStyle=orange;live.fill();live.lineWidth=6;live.strokeStyle=white;live.stroke();
  };
})();
