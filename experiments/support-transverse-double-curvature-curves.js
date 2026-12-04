'use strict';
const assert=(x,m)=>{if(!x)throw new Error(m||'failed assertion');};
const g=([x,y])=>x*x*x-y*y*y, gap=([x,y])=>x-y;
const f=x=>x*x*x, Q=(x,y)=>x*x+x*y+y*y;
const N=([x,y],[z,w])=>(x-y)*Q(z,w)-(z-w)*Q(x,y);
const D=([x,y],[z,w])=>(z-x)*Q(w,y)-(w-y)*Q(z,x);
const mod=(x,p)=>((x%p)+p)%p;
const pow=(a,b,p)=>{let r=1;for(a=mod(a,p);b>0;b>>=1,a=mod(a*a,p))if(b&1)r=mod(r*a,p);return r;};
const K=(a,p)=>mod(Q(a[0],a[1])*pow(gap(a),p-2,p),p);
const clean=(raw,p,fn)=>raw.every(a=>mod(fn(a),p)!==0)&&
  new Set(raw.flatMap(a=>[mod(fn(a),p),mod(-fn(a),p)])).size===2*raw.length;
const pf=a=>{const out=[];a=Math.abs(a);for(let l=2;l*l<=a;l++)if(a%l===0){out.push(l);while(a%l===0)a/=l;}if(a>1)out.push(a);return out;};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const ord=(x,p)=>{assert(x!==0);let k=0;while(x%p===0){x/=p;k++;}return k;};
const ordPhi=(a,b,p)=>ord(f(b[0])-f(a[0]),p)+ord(N(a,b),p)-ord(D(a,b),p);
const ordV=(e,i,c,d,p)=>ordPhi(e,c,p)+ordPhi(i,d,p)-ordPhi(e,i,p)-ordPhi(c,d,p);
function witness(e,i,c,d,q,pE,pF,wantK,wantVal,wantPrincipal){
 const raw=[...e,...i,...c,...d];assert(new Set(raw).size===8);
 const t=g(e)-g(i),delta=g(e)-g(c);
 assert(t!==0&&delta!==0&&g(c)-g(d)===t);
 for(const p of [q,pE,pF]){
  assert(pf(p).length===1&&pf(p)[0]===p&&mod(t,p)!==0);
  assert(clean(raw,p,x=>x)&&clean(raw,p,f),'ambient signed clean');
 }
 for(const [a,b] of [[e,c],[i,d]]) assert(mod(D(a,b),q)!==0&&mod(f(b[0])-f(a[0]),q)!==0);
 const tags=[K(e,q),K(i,q),K(c,q),K(d,q)];assert(tags.join(',')===wantK.join(','));
 const hval=[ordPhi(e,c,q),ordPhi(i,d,q)];assert(hval.join(',')===wantVal.join(','));
 assert(ordPhi(e,i,q)===0&&ordPhi(c,d,q)===0&&ordV(e,i,c,d,q)===hval[0]+hval[1]);
 assert(ordPhi(e,i,pE)>0&&ordPhi(c,d,pF)>0&&ordV(e,i,c,d,pE)<0&&ordV(e,i,c,d,pF)<0);
 assert((delta%q===0)===wantPrincipal);
 if(wantPrincipal)assert(mod(gap(e)+gap(c),q)===0&&mod(gap(e)-gap(c),q)!==0);
 return {e,i,c,d,q,pE,pF,t,delta,tags,hval};
}
function main(){
 const examples=[
  witness([8,41],[50,9],[16,45],[67,58],23,593,1531,[2,1,2,1],[1,1],false),
  witness([15,30],[1,21],[27,14],[34,20],23,1637,5413,[10,1,10,2],[1,0],false),
  witness([36,43],[1,21],[12,28],[16,9],23,90619,47,[13,1,13,3],[1,0],true)
 ];
 let norm=0,support=0,conic=0;
 for(let x=1;x<=13;x++)for(let y=1;y<=13;y++)if(x!==y)
 for(let u=1;u<=11;u++)for(let v=1;v<=11;v++)if(u!==v){
    const
      j=x-y,k=u-v,C=Q(x,y),q2=Q(u,v),G=j*C,I=k*q2,t=G-I;
    if(t===0)continue;
    assert(G===f(x)-f(y)&&I===f(u)-f(v));
    // (j-2K)^2+3(x+y)^2=4K^2, with denominators j^2 cleared.
    assert((j*j-2*C)**2+3*(x+y)**2*j*j===4*C*C);
    norm++;
    let d1=gcd(C,j),d2=gcd(q2,k),a1=C/d1,b1=j/d1,a2=q2/d2,b2=k/d2;
    // This genuine row lies on the boundary-specialized P below.
    for(const alpha of [1,2,-3]){
      const value=C-alpha*j,c=-(a1-alpha*b1)*a2*a2,b= b1*b2*b2;
      if(c===0)continue;
      assert((a1-alpha*b1)*b*a2*a2+c*b1*b2*b2===0);
      for(const l of pf(value)) {
         // P(alpha,Y)=c. If j and actual opposite score are units,
         // the two true curvature labels reduce on the live chart.
         if(j%l===0||I%l===0)continue;
         assert(k%l!==0&&b1%l!==0&&b2%l!==0&&c%l===0);
         assert((C-alpha*j)%l===0);
         support++;
      }
    }
    // Homogeneous conic P(X,Y)=b1^2 b2^2 X^2 -(a1^2 b2^2+a2^2 b1^2)+b1^2 b2^2 Y^2.
    // Its highest X coefficient is constant; any prime dividing j and not t*E_x must divide it.
    for(const l of pf(j)){
        if(t%l===0||3*x*x%l===0)continue;
        assert((b1*b1*b2*b2)%l===0);
        conic++;
    }
 }
 assert(norm>10000&&support>5000&&conic>1000);
 return {examples,norm,support,conic,pass:true};
}
if(typeof module!=='undefined'){module.exports={main};if(require.main===module)process.stdout.write(JSON.stringify(main())+'\n');}
