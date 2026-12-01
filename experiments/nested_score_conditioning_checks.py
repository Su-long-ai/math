"""Exact Gaussian-rational checks of normalization, phase, and nested score support."""
from collections import Counter, defaultdict
from dataclasses import dataclass
from fractions import Fraction as Q
from itertools import product


@dataclass(frozen=True)
class C:
    r: Q = Q(0)
    i: Q = Q(0)
    def __add__(self, z):
        return C(self.r+z.r,self.i+z.i)
    def __mul__(self,z):
        if not isinstance(z,C):
            return C(self.r*z,self.i*z)
        return C(self.r*z.r-self.i*z.i,self.r*z.i+self.i*z.r)
    def conjugate(self):
        return C(self.r,-self.i)
    def norm2(self):
        return self.r*self.r+self.i*self.i


U4=[C(1),C(0,1),C(-1),C(0,-1)]


@dataclass(frozen=True)
class Rec:
    f: int
    b: Q
    a: C
    roots: tuple


def conditional(records,q):
    classes=defaultdict(list)
    for v in records:
        classes[v.f%q].append(v)
    out=[]
    for row in classes.values():
        den=sum(v.b for v in row)
        for v,w in product(row,repeat=2):
            if v.f==w.f:
                continue
            weight=v.b*w.b/den
            assert 0<weight<=min(v.b,w.b)
            out.append(Rec(v.f-w.f,weight,v.a*w.a.conjugate(),v.roots+w.roots))
    assert sum(v.b for v in out)<=sum(v.b for v in records)<=1
    assert all(v.f%q==0 and v.f!=0 for v in out)
    return out


def Fourier(records):
    co=defaultdict(C)
    for v in records:
        co[v.f]+=v.a*v.b
    return co


def at(co,j):
    out=C()
    for f,c in co.items():
        out+=c*U4[f*j%4]
    return out


def verify_conditional(ins,outs,q):
    m=defaultdict(Q)
    for v in ins:
        m[v.f]+=v.b
    d=max(m.values(),default=Q(0))
    fi,fo=Fourier(ins),Fourier(outs)
    assert 0 not in fo
    for j in range(4):
        f,g=at(fi,j),at(fo,j)
        assert g.i==0 and g.r>=f.norm2()-q*d
    return fo


def norm2(co):
    return sum(v.norm2() for v in co.values())


good=0
for a,b,c,d in ((1,0,0,0), (1,0,-7,0), (-3,5,1,-2)):
    A=(1,2,3,6,8)
    P=lambda x: ((a*x+b)*x+c)*x+d
    u={x:v for x,v in zip(A,[C(1),C(0,Q(1,2)),C(-1),C(0,-1),C(1)])}
    n=len(A)
    original=[Rec(P(x)-P(y),Q(1,n*n),u[x]*u[y].conjugate(),(x,y))
              for x,y in product(A,repeat=2)]
    source=[r for r in original if r.f]
    orig, src=Fourier(original),Fourier(source)
    for j in range(4):
        expected=at(Fourier([Rec(P(x),Q(1,n),u[x],(x,)) for x in A]),j).norm2()
        assert at(orig,j)==C(expected)
        assert at(src,j)+orig[0]==C(expected)
    pset=(3,5,7)
    qset=(2,3,5)
    L=3
    Cs=Counter(P(x)-P(y)-P(z)+P(w)
               for x,y,z,w in product(A,repeat=4) if len({x,y,z,w})==4)
    drop=defaultdict(set)
    carr=[]
    for p in pset:
        first=conditional(source,p)
        verify_conditional(source,first,p)
        assert all(v.b<=Q(1,n*n) for v in first)
        cut=[]
        for v in first:
            if len(set(v.roots))!=4 or Cs[v.f]>L:
                drop[v.roots].add(p)
            else:
                cut.append(v)
        atom=defaultdict(Q)
        for v in cut:
            atom[v.f]+=v.b
        assert max(atom.values(),default=Q(0))<=Q(L,n*n)
        for q in qset:
            if p==q:
                continue
            second=conditional(cut,q)
            assert all(v.f%(p*q)==0 and v.f for v in second)
            carr.append((p,q,verify_conditional(cut,second,q)))
            good+=1
    for (x,y,z,w),ps in drop.items():
        t=P(x)-P(y)-P(z)+P(w)
        assert t and all(t%p==0 for p in ps)
    together=defaultdict(C)
    K=0
    for p,q,fo in carr:
        for v,w in fo.items():
            together[v]+=w
            K=max(K,sum(v%(r*s)==0 for r,s,_ in carr))
    assert norm2(together)<=K*sum(norm2(fo) for _,_,fo in carr)
for a,b,c,d in ((1,0,0,0), (1,0,-7,0), (-3,5,1,-2)):
    P=lambda x: ((a*x+b)*x+c)*x+d
    A=(1,2,3,6,8,10)
    for mark in ("gap","sum"):
        hist=defaultdict(list)
        for x,y,z,w in product(A,repeat=4):
            if mark=="gap" and x-y==z-w!=0:
                h=x-y
                t=P(x)-P(y)-P(z)+P(w)
                assert t==h*(y-w)*(3*a*(y+w)+3*a*h+2*b)
                if t:
                    hist[t].append((h,y-w,3*a*(y+w)+3*a*h+2*b))
            elif mark=="sum" and x+y==z+w:
                s0=x+y
                t=P(x)+P(y)-P(z)-P(w)
                assert t==-(3*a*s0+2*b)*(x-z)*(s0-x-z)
                if t:
                    hist[t].append((3*a*s0+2*b,x-z,s0-x-z))
        assert all(len(v)==len(set(v)) for v in hist.values())
        good+=1
print(f"PASS: {good} exact nested phase/weight/projection and marker fixtures")
