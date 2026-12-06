#!/usr/bin/env python3
"""Eighth Schatten identities, conic regularity witness, and exact trace smoke."""
from fractions import Fraction as F
import itertools as it
import cmath
import math

def add(a,b): return tuple(x+y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def mul(a,k): return tuple(x*k for x in a)
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def det(a,b): return a[0]*b[1]-a[1]*b[0]
def solve2(a,b,c,d): # a dot x = c, b dot x = d
    D=det(a,b)
    return (F(c*b[1]-a[1]*d,D),F(a[0]*d-c*b[0],D))

def witness():
    r=(0,1,3,7)
    rp=r[1:]+r[:1]
    h=sub(r,rp)
    m=add(r,rp)
    lin=((0,0),(1,0),(0,1),(F(-h[1],h[3]),F(-h[2],h[3])))
    def Q(z): return sum(h0*(dot(ln,z)**2+m0*dot(ln,z)) for ln,h0,m0 in zip(lin,h,m))
    def Q2(z): return sum(h0*dot(ln,z)**2 for ln,h0 in zip(lin,h))
    outputs={"center": [dot(h,tuple(v*v for v in m))],
             "directions":[],"discriminants":[],"triples":[],"quadruples":[]}
    for i,j in it.combinations(range(4),2):
        a=sub(lin[i],lin[j])
        ker=(-a[1],a[0])
        l=Q2(ker)
        outputs["directions"].append(l)
        for c,e in it.product((r,rp),repeat=2):
            z0=mul(a,F(c[i]-e[j],dot(a,a)))
            b=Q(add(z0,ker))-Q(z0)-l
            outputs["discriminants"].append(b*b-4*l*Q(z0))
    for i,j,k in it.combinations(range(4),3):
        for a,b,c in it.product((r,rp),repeat=3):
            z=solve2(sub(lin[i],lin[j]),sub(lin[i],lin[k]),a[i]-b[j],a[i]-c[k])
            outputs["triples"].append(Q(z))
    for a,b,c in it.product((r,rp),repeat=3):
        outputs["quadruples"].append(dot(h,(0,a[1],b[2],c[3])))
    for nm,xs in outputs.items():
        assert all(xs),nm
    return {k:len(v) for k,v in outputs.items()}

def logs(p):
    for g in range(2,p):
        a={pow(g,k,p):k for k in range(p-1)}
        if len(a)==p-1:return a
    raise AssertionError(p)

def test_trace(p,a,b):
    l=logs(p)
    ch=[0]+[cmath.exp(2j*math.pi*l[x]/(p-1)) for x in range(1,p)]
    e=[cmath.exp(2j*math.pi*j/p) for j in range(p)]
    def E(z): return e[z%p]
    K=[[E(a*(x+y)**3+b*(x-y)**2)*ch[(x-y)%p] for y in range(p)] for x in range(p)]
    G=[[sum(K[x][i]*K[y][i].conjugate() for i in range(p)) for y in range(p)] for x in range(p)]
    tr=sum(abs(sum(G[x][k]*G[k][y] for k in range(p)))**2 for x in range(p) for y in range(p))
    # Independent exact common-shift orthogonalization with z1=0.
    # This shorter regression does not assume any estimate of a Kummer sum.
    tr2=0j
    for r1,r2,r3 in it.product(range(p),repeat=3):
        r=(0,r1,r2,r3)
        rr=(r1,r2,r3,0)
        h=sub(r,rr)
        for w in it.product(range(p),repeat=4):
            if dot(h,w)%p!=0: continue
            L=[(x-y)%p for x,y in zip(r,w)]
            R=[(x-y)%p for x,y in zip(rr,w)]
            if not all(L+R): continue
            k=(math.prod(L)*pow(math.prod(R)%p,-1,p))%p
            C=sum((x+y)**3-(z+y)**3 for x,z,y in zip(r,rr,w))
            tr2+=p*E(a*C)*ch[k]
    assert abs(tr-tr2)<1e-6*p**2,(p,tr,tr2)
    return tr/p**5

def extra_modular_checks():
    for p in (11,13,17,19,23,31):
        e=[cmath.exp(2j*math.pi*j/p) for j in range(p)]
        if p%3==1:
            lg=logs(p)
            eta=[0]+[cmath.exp(2j*math.pi*(lg[x]%3)/3) for x in range(1,p)]
            G1=sum(eta[x]*e[x] for x in range(1,p))
            G2=sum(eta[x].conjugate()*e[x] for x in range(1,p))
        for c in range(p):
            dsum=sum(e[c*d**3%p] for d in range(1,p))
            rhs=(-1+p*(c==0)) if p%3!=1 else (-1+p*(c==0)+G1*complex(eta[c]).conjugate()+G2*eta[c])
            assert abs(dsum-rhs)<1e-7
        for u in range(2,p):
          for z,t in it.product(range(p),repeat=2):
            o=(0,z,t,t-z*pow(u,-1,p))
            r=(0,1,0,u)
            rp=(1,0,u,0)
            assert dot(sub(r,rp),o)%p==0
            C=sum((x+y)**3-(xx+y)**3 for x,xx,y in zip(r,rp,o))
            assert (C-3*z*(-2*t+z*(1+pow(u,-1,p))+1-u))%p==0

if __name__=="__main__":
    print("exact F2/threefold generic witness:",witness())
    extra_modular_checks()
    for p in (5,7,11,13):
        print(p,"S8^8/p^5",test_trace(p,2,3))
