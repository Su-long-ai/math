// node experiments/native-prime-crossed-five-root-fan.js
const f=x=>x**3,gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),test=(u,s)=>{if(!u)throw Error(s)};
const left=[42,21,77],right=[36,72],firstRoot=27,data=[[87256,839,[[27,43],[20,51],[101,114],[5,16]]],[8749,673,[[27,10],[60,64],[80,96],[44,22]]]];
const A=[...new Set([...left,...right,...data.flatMap(z=>z[2].flat())])],pairs=[[42,36],[21,36],[21,72],[77,72],[42,72],[77,36]],hist=[];
for(let [t,p,ws] of data){let Ap=[...left,...right,...ws.flat()],res=x=>((x%p+p)%p),sg=x=>Math.min(res(x),p-res(x));
test(!Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(i=>p%i===0)&&t%p===0,'prime mark');
test(new Set(Ap).size===13&&[Ap,Ap.map(f)].every(a=>a.every(x=>sg(x)>0)&&new Set(a.map(sg)).size===13),'private signed bank');
for(let j=0;j<6;j++){let [a,b]=pairs[j],v=[];for(let x of A)for(let y of A)if(f(a)-f(b)-f(x)+f(y)===t)v.push([x,y]);test(eq(v,j<4?[ws[j]]:[]),'entire witness pool or missing corner')}
let yr=Ap.filter(y=>res(f(42)-f(36)-f(firstRoot)+f(y))===0);test(eq(yr,[ws[0][1]]),'prime reads true mate');
let rem=[];for(let u of Ap)for(let v of Ap)if(f(21)-f(72)-f(u)+f(v)===t)rem.push([u,v]);test(eq(rem,[ws[2]]),'opposite genuine pair');
hist.push([p,t,yr[0],...rem[0]]);
}
test(new Set(hist.flatMap(z=>z.slice(2))).size===6,'disjoint three-root petals');
console.log(JSON.stringify({five:[42,36,27,21,72],six:[...left,...right,firstRoot],ambient:A.length,hist,gcd:gcd(data[0][0],data[1][0])}));