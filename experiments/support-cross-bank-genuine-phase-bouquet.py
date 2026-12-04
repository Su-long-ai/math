#!/usr/bin/env python3
"""Five real rows: an additive/Mellin rectangle bouquet and support-only CRT."""
from fractions import Fraction as F
from itertools import product
from math import isqrt

E1=((4,115),(151,172))
E2=((122,167),(27,144))
B=((41,10),(59,64))
F1=((85,23),(145,137))
F2=((159,73),(152,18))
rows=(E1,E2,B,F1,F2)
pold=(51913,6089,20161,7451,567829)
A=sum((sum(R,()) for R in rows),())
qh=(173,197,107,131)
qv=(761,947)
t=124686
assert len(A)==len(set(A))==20
assert len(set(qh+qv+pold))==11
def g(a): return a[0]**3-a[1]**3
def gap(a): return a[0]-a[1]
def Q(x,y): return x*x+x*y+y*y
def K(a): return F(Q(*a),gap(a))
def N(a,b): return gap(a)*Q(*b)-gap(b)*Q(*a)
def D(a,b):
    x,y=a;u,v=b
    return (u-x)*Q(v,y)-(v-y)*Q(u,x)
def phi(a,b): return F((b[0]**3-a[0]**3)*N(a,b),D(a,b))
def H(E,F_):
    e,i=E;c,d=F_
    j,k,r,s=map(gap,(e,i,c,d))
    de=g(e)-g(c)
    return de*(F(r,j-r)+F(k,k-s))-t*(F(k,j-k)+F(r,r-s))
def V(E,F_):
    e,i=E;c,d=F_
    return phi(e,c)*phi(i,d)/(phi(e,i)*phi(c,d))
def val(x,p):
    x=F(x)
    if not x:
        return None
    def n(z):
        C=0
        while z%p==0:
            z//=p;C+=1
        return C
    return n(x.numerator)-n(x.denominator)
def red(x,p):
    x=F(x)
    return x.numerator*pow(x.denominator,-1,p)%p
def prime(p):
    return p>1 and all(p%d for d in range(2,isqrt(p)+1))
def clean(rr,p):
    assert prime(p)
    for x in rr:
        for fun in (lambda z:z,lambda z:z**3):
            assert fun(x)%p
            assert all(y==x or ((fun(x)-fun(y))%p and (fun(x)+fun(y))%p) for y in A)
for R,p in zip(rows,pold):
    e,i=R
    assert g(e)-g(i)==t
    clean(e+i,p)
    assert not N(e,i)%p and D(e,i)%p and t%p
all_edges=((0,3),(0,4),(1,3),(1,4),(2,3),(2,4))
hs,vs=[],[]
for a,b in all_edges:
    E,F_=rows[a],rows[b]
    hs.append(H(E,F_))
    vs.append(V(E,F_))
    assert val(vs[-1],pold[a])<0 and val(vs[-1],pold[b])<0
for idx,(edge,q) in enumerate(zip(all_edges,qh+qv)):
    a,b=edge
    clean(sum(rows[a]+rows[b],()),q)
    for j in range(6):
        if idx==j and idx<4:
            assert val(hs[j],q)==-1 and val(vs[j],q)==0
        elif idx==j:
            assert val(hs[j],q)>=0 and val(vs[j],q)>0
        else:
            assert val(hs[j],q)>=0 and val(vs[j],q)==0
Hd=hs[0]-hs[1]+hs[2]-hs[3]-2*hs[4]+2*hs[5]
Vd=vs[4]*vs[1]/(vs[5]*vs[0])
token=Hd.denominator*abs(Vd.numerator)*Vd.denominator
assert all(Hd.denominator%q==0 for q in qh)
assert Vd.numerator%qv[0]==0 and Vd.denominator%qv[1]==0

def recover(D_only,h_upper,v_upper,t_visible,A):
    # The only supplied centers here are the 2 H upper chords, 1 V upper chord,
    # and one lower chord to read the already identical exact original level.
    hp=[q for q in range(41,370) if prime(q) and D_only%q==0]
    vp=[q for q in range(371,1001) if prime(q) and D_only%q==0]
    H=max(A)-min(A)
    r0,r1=map(gap,h_upper)
    seen=set()
    for p,q in product(hp,repeat=2):
        if p==q or p*q<=2*H:
            continue
        r=(r0+p*((r1-r0)*pow(p,-1,q)%q))%(p*q)
        if r>H:
            r-=p*q
        if not r or abs(r)>H:
            continue
        for ell in vp:
            # Use the known exact raw gap in the true curvature equation.
            kadj=red(K(v_upper),ell)
            if not r%ell:
                continue
            Xs=[z for z in range(ell) if (3*z*z+r*r-4*r*kadj)%ell==0]
            for X in Xs:
                xmod=(X+r)*pow(2,-1,ell)%ell
                xset=[x for x in A if x%ell==xmod]
                for x in xset:
                    c=x,x-r
                    if c[1] not in A:
                        continue
                    known=tuple(h_upper)+(v_upper,)
                    for d in product(A,repeat=2):
                        if gap(d) and g(c)-g(d)==t_visible and len(set(sum(known,())+c+d))==10:
                            seen.add((c,d,p,q,ell))
    return seen
out=recover(token,(E1[0],E2[0]),B[0],g(E1[0])-g(E1[1]),A)
assert (F1[0],F1[1],qh[0],qh[2],qv[0]) in out
assert (F2[0],F2[1],qh[1],qh[3],qv[1]) in out
print("True 20-root bouquet:",t,qh,qv,"absolute token bits",token.bit_length())
print("Support-only decode list:",sorted(out))

def negswap(R):
    return R[1][::-1],R[0][::-1]
for E,F_,q,knd in [(E1,F1,qh[0],"upper raw"),(B,F1,qv[0],"upper curvature")]:
    R=V(E,F_)/H(E,F_)
    EL,FL=negswap(E),negswap(F_)
    assert H(EL,FL)==-H(E,F_)
    RL=V(EL,FL)/H(EL,FL)
    assert val(R,q)>0 and val(RL,q)==val(R,q)
    assert red(R,q)==red(RL,q)==0
    if knd=="upper raw":
        assert (gap(EL[1])-gap(FL[1]))%q==0
    else:
        assert red(K(EL[1])-K(FL[1]),q)==0
    print(knd,"and its paired lower variant:",q,"valuation",val(R,q),val(RL,q))
