"""Exact four-root Hadamard elliptic and integral S-unit shapes. No third-party packages."""
from fractions import Fraction as F
from collections import defaultdict
from itertools import permutations
from math import gcd
def pow_eval(co,z):
    r=0
    for a in co:r=r*z+a
    return r
def disc(co):
    a,b,c,d=co
    return b*b*c*c-4*a*c**3-4*b**3*d-27*a*a*d*d+18*a*b*c*d
def chart(raw,k):
    x,v,y,u=raw
    b,c,d,e=x,v,-y,-u
    l=b+c+d+e
    i,j,h=b+c-d-e,b-c+d-e,b-c-d+e
    s=sum(z**3+k*z for z in (b,c,d,e))
    if not all((l,i,j,h,s)):return
    m=[b*c+d*e,b*d+c*e,b*e+c*d]
    H=sum(z*z for z in (b,c,d,e))
    N=[s-l*(H+2*k-a) for a in m]
    a,B,C=[1+F(t,s) for t in N]
    if len(set([a,B,C]))<3 or 0 in [a,B,C]:return
    K=F(4*s,l);z=F(3*i*j*h,4*s)
    assert all(K*(t-z)==n*n for t,n in zip([a,B,C],[i,j,h]))
    S=a+B+C;S2=a*B+a*C+B*C
    D=(16,4-12*S,9*S2,-9*a*B*C)
    den=pow_eval(D,z)
    assert K*den==16*k*z*z
    assert l*l+16*k==K*(4-3*S+7*z)
    if not k:
        A=4-3*a+B; E=-4-a+3*B; dlt=a-B
        t=F(i*i,j*j)
        Q=(B*t-a)**2+3*dlt*dlt*t
        assert F(l*l,i*i)*Q==3*dlt*(A*t+E)
        assert F(h,l)==(B*t-a)/(3*dlt*F(i,j))
        if A*E*(3*a-B)*(a-3*B)*(3*a*B-3*a-3*B+4)==0:return
    else:
        if not disc(D) or not pow_eval(D,a):return
        assert F(16*k)*z*z*(a-z)/den==i*i
    return s,(a-1,B-1,C-1),tuple(F(t,l) for t in (b,c,d,e)),z
def ab(t,u):
    if t==u:return None
    T=2*(t+u)*(t*u-1)/(t-u)**2
    assert (t+u+2*T)*(t-u)**2==(t+u)*((t+u)**2-4)
    return T
def check():
    for k in (0,1,-3,7):
        G=defaultdict(list);seen=0; witness=None;ind=0
        for raw in permutations(range(1,13),4):
            p=chart(raw,k)
            if p is None:continue
            s,X,shape,z=p;seen+=1;G[s].append((raw,X,shape,z))
            if witness is None:witness=(raw,X,z)
            if k==0:
                v=chart(tuple(2*m for m in raw),k)
                assert v and (v[0],v[1],v[2],v[3])==(8*s,X,shape,z)
                ind+=1
        mat=0
        for s,rows in G.items():
            for raw,X,shape,z in rows:
                for other,Y,osh,oz in rows:
                    if raw[0]>=other[0] or set(raw)&set(other):continue
                    tr=[ab(X[j],Y[j]) for j in range(2 if not k else 3)]
                    if any(t is None or t in (0,1,-1) for t in tr):continue
                    mat+=1
                    assert ab(tr[0],tr[1]) is not None or tr[0]==tr[1]
        assert seen>0 and mat>0
        print('k=',k,'good shores=',seen,'true disjoint equal-s trace rows=',mat,'scale checks=',ind,'witness=',witness)
if __name__=='__main__':check()
