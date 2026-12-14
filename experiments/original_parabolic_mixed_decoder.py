"""Exact scalar-cubic controls for the two parabolic first-book tests."""
from collections import Counter, defaultdict
from itertools import product


def re2(t):                         # twice real part at t/3
    return 2 if t%3==0 else -1


def run(A,q,r,k,c,H,P=(1,),S=(1,),linear=0):
    A=tuple(A)
    z={x:x**3+linear*x for x in A}
    n=len(A)
    tau={x:(k*z[x]+c)%q for x in A}
    def color(t,h):
        return (t//r-(t%r)**2-h*(t%r))%r
    assert max(tau.values())<r*r and r%2 and k%q
    # Positive pair and two chirps only. No v, negative root or old gap.
    def decoder(X,Y,h,l):
        out=set()
        for add in (0,q):
            total=(X+Y)%q+add
            for carry in (0,1):
                low=total%r+carry*r
                high=total//r-carry
                for a in range(r):
                    d=low-a
                    if not 0<=d<r: continue
                    b=(a*a+h*a+color(X,h))%r
                    e=(d*d+l*d+color(Y,l))%r
                    if b+e==high and max(a+r*b,d+r*e)<q:
                        out.add((a+r*b,d+r*e))
        return out
    lo=sorted(set(tau.values()))
    peak=0
    for X,Y,h,l in product(lo,lo,H,H):
        got=decoder(X,Y,h,l)
        exp={(u,(X+Y-u)%q) for u in range(q)
             if color(u,h)==color(X,h) and color((X+Y-u)%q,l)==color(Y,l)}
        assert got==exp and len(got)<=8
        peak=max(peak,len(got))
    B=defaultdict(list)
    gaps=Counter()
    for a,b in product(A,repeat=2):
        B[z[a]+z[b]].append((a,b))
        gaps[z[a]-z[b]]+=1
    C=Counter()
    for u,v in product(gaps,repeat=2):
        C[u-v]+=gaps[u]*gaps[v]
    T=sum(w*w for w in C.values())
    assert 81*T>=n**5
    single={}
    for p,s in product(P,S):
        size=Counter((tau[x],x%(p*s)) for x in A)
        single[p,s]={x for x in A if size[tau[x],x%(p*s)]==1}
    true=proper=circles=signed=loop=0
    seen=set()
    for s,t in product(S,repeat=2):
        cells=defaultdict(list)
        c0=0
        for p,h in product(P,H):
            chart=single[p,s]&single[p,t]
            for x,y in product(chart,repeat=2):
                if x==y or (x-y)%p or color(tau[x],h)!=color(tau[y],h):
                    continue
                g=z[x]-z[y]
                cells[g%q,x%s,y%t].append((x,y,p,h,g))
                c0+=p*re2(g)
        LHS=wave=0
        for E in cells.values():
            a=sum(p*re2(g) for x,y,p,h,g in E)
            b=sum(p*((g%3==1)-(g%3==2)) for x,y,p,h,g in E)
            LHS+=a*a+3*b*b
            for (x,y,p,h,g),(xx,yy,pp,l,gg) in product(E,repeat=2):
                v=g-gg
                wave+=p*pp*re2(v)
                assert v%q==0 and (tau[y],tau[xx]) in decoder(tau[x],tau[yy],h,l)
                assert [j for j in A if tau[j]==tau[y] and not (x-j)%p and not (j-yy)%t]==[y]
                assert [j for j in A if tau[j]==tau[xx] and not (yy-j)%pp and not (j-x)%s]==[xx]
                if not v or len({x,y,xx,yy})<4:
                    loop+=1
                    continue
                true+=1
                if h==l: circles+=1
                if p!=pp and s!=t: seen.add((p,pp,s,t))
                # Opposite orientation: a,b on positive side of original octet.
                # Solve the last pair of targets only by a binary integer sum.
                cnt=0
                for m,pairs in B.items():
                    next_pairs=B.get(m+v,())
                    if not next_pairs: continue
                    cnt+=len(pairs)*len(next_pairs)
                    for (a,b),(u,w) in product(pairs,next_pairs):
                        if len({x,y,xx,yy,a,b,u,w})!=8: continue
                        assert z[x]+z[yy]+z[a]+z[b]==z[y]+z[xx]+z[u]+z[w]
                        assert (u,w) in B[v+z[a]+z[b]]
                        proper+=1
                        signed+=s*t*p*pp*re2(v)
                assert cnt==C[v]
        assert LHS==2*wave and q*s*t*LHS>=c0*c0
    print('n q r J T decoder-max proper-one octets signed-x2 loops equal-h distinct-raw',
          n,q,r,len(H),T,peak,true,proper,signed,loop,circles,len(seen))
    return proper,circles,len(seen)


if __name__=='__main__':
    assert run(range(1,41),41,7,3,17,[0])[0]
    assert run(range(1,41),41,7,-5,2,[0,2,4,6])[0]
    assert run(range(1,37),5,3,2,4,[1],[2,3],[7,11])[0]
    assert run(range(1,37),5,3,3,2,[1],[2,3],[7,11],3)[0]
    print('PASS true parabolic digits, arbitrary chirps, singleton CRT, signed lag and final integer pair')
