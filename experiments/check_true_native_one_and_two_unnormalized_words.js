// Arithmetic on the actual common native cubic-lag surface. No random curves.
function run(p,c){
 const mod=x=>(x%p+p)%p,f=x=>mod(x**3+c*x),inv=Array.from({length:p},(_,x)=>{if(!x)return 0;let z=1;while(x*z%p!==1)z++;return z;});
 const rows=[];for(let a=0;a<p;a++)for(let y=0;y<p;y++)for(let b=0;b<p;b++)for(let v=0;v<p;v++)if(!mod(f(a)-f(y)-f(b)+f(v)))rows.push([a,y,b,v]);
 let checked=0,allmixed=0,maxF=0,maxH=0;
 for(const [a,y,b,v]of rows){
 const B=mod(b-a),u=mod(v-y),j=mod(y-a),k=mod(v-b),j0=mod(a-y),k0=mod(b-v),G=mod(f(a)-f(y));if(!B||!u||!j||!k||!G)continue;
 let htab=new Map,mixed=new Map;
 for(const [A,Y,Z,V]of rows){let D=mod(Z-A),w=mod(V-Y),J=mod(Y-A),K=mod(V-Z),den=mod((D-B)*(w-u)),dn=mod((J-j)*(K-k)),
 T1=mod(f(a)-f(A)-f(b)+f(Z)),T2=mod(f(a)-f(A)-f(y)+f(Y));
 if(!den||!T1)continue;
 const h=mod(T1*mod(B*u-D*w)*inv[den]),i=mod(mod(mod((G+f(Y)-f(A))*(j0+J))*k0)*mod(K*(k0+K))*mod(J*K-j0*k0));
 const ph=mod((T1+h)*D-h*B),po=mod(u*((T1-h)*B+h*D));
 if(!ph||mod(po*inv[ph])!==w||mod(f(A)-f(A+J)-f(A+D)+f(A+J+w)))throw Error('native graph');
 // Direct original port expression, not the provisional J,K reparametrization.
 const r=mod(A-Y),s=mod(Z-V);if(i!==mod(mod(mod((G+f(Y)-f(A))*(j0-r))*k0)*mod(s*(k0-s))*mod(j0*k0-r*s)))throw Error('canonical product mismatch');
 if(i){allmixed++;let key=A+','+h+','+i;mixed.set(key,(mixed.get(key)||0)+1);}
 if(!dn||!T2)continue;
 const h2=mod(T2*mod(j*k-J*K)*inv[dn]),pk=mod((T2+h2)*J-h2*j),pn=mod(k*((T2-h2)*j+h2*J));
 if(!pk||mod(pn*inv[pk])!==K||mod(K-J)!==mod(w-D))throw Error('second raw h');
 let key=A+','+h+','+h2;htab.set(key,(htab.get(key)||0)+1);checked++;}
 for(const q of mixed.values())maxF=Math.max(maxF,q);for(const q of htab.values())maxH=Math.max(maxH,q);
 }return {p,c,checked,allmixed,maxF,maxH};}
const result=[];for(const p of [7,11,13])for(const c of [0,1,-1])result.push(run(p,c));if(typeof console!=='undefined')console.log(JSON.stringify(result));result;