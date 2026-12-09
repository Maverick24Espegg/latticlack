const NS="http://www.w3.org/2000/svg";
function svgEl(tag,attrs={}){const e=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);return e;}
function gray(n){return n^(n>>1);}
function bin(n){return n.toString(2).padStart(6,"0");}

// Q6 projection: three pairs of binary dimensions are arranged in a layered 2D projection.
const qsvg=document.getElementById("q6Graph"),coords=[];
for(let n=0;n<64;n++){
 // Split six bits into two 3-bit groups and use Gray order for an 8×8 projection.
 const a=gray(n&7),b=gray((n>>3)&7);
 coords[n]={x:58+a*84,y:42+b*58};
}
let current=0;
function drawQ6(){
 const edges=svgEl("g",{opacity:".45"});
 for(let n=0;n<64;n++)for(let i=0;i<6;i++){let m=n^(1<<i);if(n<m){let p=coords[n],q=coords[m];edges.appendChild(svgEl("line",{x1:p.x,y1:p.y,x2:q.x,y2:q.y,stroke:"#9b927f","stroke-width":"1"}));}}
 qsvg.appendChild(edges);
 const nodes=svgEl("g");
 for(let n=0;n<64;n++){let p=coords[n],g=svgEl("g",{class:"qnode","data-n":n,tabindex:"0",role:"button","aria-label":"状态 "+bin(n)});g.appendChild(svgEl("circle",{cx:p.x,cy:p.y,r:12,fill:"#aaa69b",opacity:".18"}));g.appendChild(svgEl("circle",{cx:p.x,cy:p.y,r:4,fill:"#999487",stroke:"#f0ece3","stroke-width":".7"}));g.addEventListener("click",()=>selectQ(n));g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectQ(n)}});nodes.appendChild(g);}
 qsvg.appendChild(nodes);updateQ();
}
function selectQ(n){current=n;updateQ();}
function updateQ(){
 document.getElementById("binary").textContent=bin(current);
 const stack=document.getElementById("lineStack");stack.innerHTML="";
 for(let i=5;i>=0;i--){let s=document.createElement("span");if(((current>>i)&1)===0)s.className="yin";stack.appendChild(s);}
 const labels=["初","二","三","四","五","上"],box=document.getElementById("neighbors");box.innerHTML="";
 for(let i=0;i<6;i++){let target=current^(1<<i),b=document.createElement("button");b.innerHTML=`翻转${labels[i]}爻<small>${bin(target)}</small>`;b.addEventListener("click",()=>selectQ(target));box.appendChild(b);}
 qsvg.querySelectorAll(".qnode").forEach(g=>{let n=+g.dataset.n,d=n^current,sel=n===current,near=d!==0&&(d&(d-1))===0,c=g.querySelectorAll("circle");c[0].setAttribute("r",sel?15:12);c[0].setAttribute("fill",sel?"#9c7840":near?"#4d8373":"#aaa69b");c[0].setAttribute("opacity",sel?".34":near?".23":".10");c[1].setAttribute("r",sel?6.2:near?5.3:3.7);c[1].setAttribute("fill",sel?"#98713c":near?"#4d8373":"#999487");});
}
drawQ6();document.getElementById("randomState").onclick=()=>selectQ(Math.floor(Math.random()*64));

// Decorative tree with root and five outward branches after the first level.
const tree=document.getElementById("treeSvg");
const levels=[[270,38],[70,125],[170,125],[270,125],[370,125],[470,125]];
levels.slice(1).forEach(p=>tree.appendChild(svgEl("line",{x1:270,y1:55,x2:p[0],y2:p[1]-8,stroke:"#a18a5b","stroke-width":"1.4"})));
levels.forEach((p,i)=>tree.appendChild(svgEl("circle",{cx:p[0],cy:p[1],r:i?7:10,fill:i?"#9b865d":"#5d725f"})));
const children=[];for(let i=1;i<6;i++){for(let j=0;j<5;j++){let x=levels[i][0]+(j-2)*14,y=220+(Math.abs(j-2)*4);tree.appendChild(svgEl("line",{x1:levels[i][0],y1:levels[i][1]+7,x2:x,y2:y-5,stroke:"#a18a5b","stroke-width":".8",opacity:".7"}));children.push([x,y]);}}
children.forEach(p=>tree.appendChild(svgEl("circle",{cx:p[0],cy:p[1],r:3.2,fill:"#a38d61"})));
tree.appendChild(svgEl("text",{x:270,y:290,"text-anchor":"middle",fill:"#7d7667","font-size":"10"})).textContent="前两层结构示意 · 向外每层增长 ×5";

// Curvature scale interaction
const zoom=document.getElementById("zoom");zoom.addEventListener("input",()=>{document.getElementById("zoomValue").textContent=zoom.value+"%";document.querySelectorAll(".curv-surface").forEach((el,i)=>{el.style.filter=`blur(${(100-zoom.value)/100*1.2}px)`;el.style.transform=`scale(${.92+zoom.value/100*.12})`;});});

// Gray code 2-bit cycle
let gs=0;const graySeq=[0,1,3,2];function renderGray(){let val=graySeq[gs],s=val.toString(2).padStart(2,"0");document.getElementById("grayStep").textContent=String(gs).padStart(2,"0");document.getElementById("grayCode").textContent=s;document.getElementById("graySlider").value=gs;document.querySelectorAll("#grayCells button").forEach((b,i)=>b.classList.toggle("active",i===gs));let prev=graySeq[(gs+3)%4],diff=(prev^val).toString(2).replace(/0/g,"").length;document.getElementById("grayChange").textContent=gs===0?"当前状态：00（循环起点）":`从上一步只改变了 ${diff} 位：${prev.toString(2).padStart(2,"0")} → ${s}`;}
document.getElementById("graySlider").addEventListener("input",e=>{gs=+e.target.value;renderGray();});
document.getElementById("grayPrev").onclick=()=>{gs=(gs+3)%4;renderGray();};document.getElementById("grayNext").onclick=()=>{gs=(gs+1)%4;renderGray();};
document.querySelectorAll("#grayCells button").forEach((b,i)=>b.onclick=()=>{gs=i;renderGray();});renderGray();

// Discrete uncertainty lower bound
const sr=document.getElementById("spaceRange");function updateUncertainty(){let s=+sr.value,lower=Math.ceil(64/s);document.getElementById("spaceSupport").textContent=s;document.getElementById("freqLower").textContent=lower;document.getElementById("freqBar").style.width=(lower/64*100)+"%";document.getElementById("uncertaintyEquation").textContent=`${s} × ${lower} ≥ 64`;}
sr.addEventListener("input",updateUncertainty);updateUncertainty();

// Khajuraho 4x4 most-perfect square illustration
const magic=[7,12,1,14,2,13,8,11,16,3,10,5,9,6,15,4],mg=document.getElementById("magicGrid");
magic.forEach((v,i)=>{let d=document.createElement("div");d.textContent=v;d.dataset.i=i;mg.appendChild(d);});
function magicMode(mode){document.querySelectorAll(".magic-controls button").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));let hi=[];let sum=34,label="每一行的和";
 if(mode==="row"){hi=[0,1,2,3];label="第一行的和";}
 if(mode==="col"){hi=[0,4,8,12];label="第一列的和";}
 if(mode==="diag"){hi=[0,5,10,15];label="主对角线的和";}
 if(mode==="block"){hi=[0,1,4,5];label="左上2×2子方块的和";}
 [...mg.children].forEach((d,i)=>d.classList.toggle("highlight",hi.includes(i)));document.getElementById("magicSum").textContent=hi.reduce((a,i)=>a+magic[i],0);document.getElementById("magicLabel").textContent=label;}
document.querySelectorAll(".magic-controls button").forEach(b=>b.onclick=()=>magicMode(b.dataset.mode));magicMode("row");
const temple=document.getElementById("templeSquare");magic.forEach(v=>{let d=document.createElement("div");d.textContent=v;temple.appendChild(d);});

// Quaternion rotation angle demo
const angle=document.getElementById("angleRange");function updateAngle(){let a=+angle.value;document.getElementById("angleValue").textContent=a.toFixed(2)+"°";document.getElementById("rotationPoint").style.transform=`translate(-50%,-50%) rotate(${a}deg) translateY(-65px)`;let half=a*Math.PI/360;document.getElementById("quatFormula").textContent=`q = ${Math.cos(half).toFixed(3)} + i·${Math.sin(half).toFixed(3)}`;}
angle.addEventListener("input",updateAngle);updateAngle();

// Ternary Hamming graph: 4 trits, 3^4=81 states; click a trit to cycle it.
let trits=[0,0,0,0];function ternaryNumber(){return trits.join("");}
function renderTernary(){let num=trits.reduce((a,v)=>a*3+v,0);document.getElementById("ternaryNumber").textContent=ternaryNumber();document.getElementById("ternaryDecimal").textContent=`状态编号 ${num+1} / 81`;let bits=document.getElementById("ternaryBits");bits.innerHTML="";trits.forEach((v,i)=>{let b=document.createElement("button");b.textContent=v;b.onclick=()=>{trits[i]=(trits[i]+1)%3;renderTernary();};bits.appendChild(b);});document.getElementById("ternaryNeighbors").textContent="每个状态有8个一步邻居：4个位置 × 每个位置另外2种取值。";}
document.getElementById("ternaryRandom").onclick=()=>{trits=trits.map(()=>Math.floor(Math.random()*3));renderTernary();};renderTernary();

// Qian hexagram line-change destinations; line text remains attached to Qian itself.
