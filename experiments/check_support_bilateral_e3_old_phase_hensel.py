#!/usr/bin/env python3
"""Real old pure-cube phase Hensel witness and its literal integer lift."""
from collections import Counter
from itertools import product
from math import prod
import sympy as s
p=643
class D:
 def __init__(self,v,g=None):self.v=v%p;self.g=[0]*5 if g is None else [x%p for x in g]
 def cast(self,a):return a if isinstance(a,D) else D(a)
 def __add__(self,b):b=self.cast(b);return D(self.v+b.v,[a+b for a,b in zip(self.g,b.g)])
 __radd__=__add__
 def __neg__(self):return D(-self.v,[-a for a in self.g])
 def __sub__(self,b):return self+-self.cast(b)
 def __rsub__(self,b):return self.cast(b)+(-self)
 def __mul__(self,b):b=self.cast(b);return D(self.v*b.v,[self.v*x+b.v*y for x,y in zip(b.g,self.g)])
 __rmul__=__mul__
 def __pow__(self,e):return D(pow(self.v,e,p),[e*pow(self.v,e-1,p)*x for x in self.g]) if e else D(1)
 def __truediv__(self,b):return self*self.cast(b)**-1
 def __rtruediv__(self,b):return self.cast(b)*self**-1
 def __repr__(self):return repr((self.v,self.g))
F=lambda x:x**3
q=lambda x,y:x*x+x*y+y*y
def row(a,h,z):C=6*h*z*z;B=z*C;return (a,B-h,C,B+h)
def th(e,c):
 x,y=e;X,Y=c;j=x-y;r=X-Y
 U=F(X)-F(x);G=F(x)-F(y);N=j*q(X,Y)-r*q(x,y);D=(X-x)*q(Y,y)-(Y-y)*q(X,x)
 return U*N/(G*D)
def mixed(e,f):
 x,y,v,u=e;A,V,B,W=f
 j=x-y;k=u-v;q=A-V;r=W-B;G=F(x)-F(y);D=F(A)-F(V)
 H=(G-D)*(1+(A-x)/(j-q)+(W-u)/(k-r))
 Q=th((x,y),(A,V))*th((B,W),(v,u))
 return H,Q
m,v0,v1,u0,u1=[D(t,[int(i==j) for j in range(5)]) for i,t in enumerate([158,29,569,226,323])]
ea=m*m+4*m-1; eh=(m-1)**2
fa=m*m-4*m-1; fh=(m+1)**2
e0=row(ea,eh,v0);e1=row(ea,eh,v1);f0=row(fa,fh,u0);f1=row(fa,fh,u1)
fns=[3*m**6+75*m**4-15*m**2+1]
for e in (e0,e1):
 F0,F1=mixed(e,f0),mixed(e,f1)
 fns.extend(a-b for a,b in zip(F0,F1))
assert all(x.v==0 for x in fns)
assert s.Matrix([x.g for x in fns]).det()%p==129
print("PASS 643 five-equation dual Jacobian determinant 129")

from check_support_relative_discriminant_old_mixed_pure import C, row as real_row, scales

def w(R):
    Z=C.z(R)
    return prod(2*(Z[0]+z)-sum(Z) for z in Z[1:])

def integer():
    m,r=114,17
    assert m*pow(r,-1,p)%p==158
    a,h,b,k=scales(m,r)
    E=[real_row(b,k,v) for v in (29,569)]
    F=[real_row(a,h,u) for u in (226,323)]
    t=10229481572437
    assert t%p==0 and all(sum(C.z(R))==t for R in E+F)
    A=set().union(*E,*F,{39})
    assert len(A)==15
    assert len({e*x%p for x in A for e in (-1,1)})==30
    assert len({e*C.f(x)%p for x in A for e in (-1,1)})==30
    N=Counter((C.f(x)-C.f(y))%p for x,y in product(A,repeat=2))
    assert [N[(C.f(x)-C.f(y))%p] for x,y,_,_ in E+F]==[2,2,3,3]
    for j,er in enumerate(E):
        for fr in F:
            assert all(o%p for o in C.panels(er,fr))
            assert C.mixed(er,fr,p)==((183,519),(254,102))[j]
            assert [I for I in range(16) if
                (t-sum(x+y for i,(x,y) in enumerate(zip(C.z(er),C.z(fr))) if (I>>i)&1))%p==0]==[0,15]
        zz=[(w(fr)-w(er))%p for fr in F]
        assert zz==([436,132],[428,124])[j]
        assert [pow(z,(p-1)//2,p) for z in zz]==[p-1,1]
    rr=[(C.discr(C.coeff(C.z(E[1]),C.z(fr)))-C.discr(C.coeff(C.z(E[0]),C.z(fr))))%p for fr in F]
    assert rr==[226,10]
    print("PASS literal real pure integer lift: two same-phase rows, opposite new signs")
if __name__=='__main__':
    integer()
