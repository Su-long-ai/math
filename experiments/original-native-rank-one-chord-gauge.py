"""Actual numerical common-slope bin and the abelian Fourier unbinning identity."""
from fractions import Fraction as Q
from itertools import product
from cmath import exp
from math import pi
f=lambda x:x**3
tr=lambda e:(e[0],e[2],e[1],e[3])
E=(91,96,42,59);R=(2,41,46,55);F=(45,31,102,100);G=(58,60,15,29)
def sta(e):x,y,u,v=e; return x-y,u-v,f(x)-f(y)
def level(e):
 x,y,u,v=e;return f(x)-f(y)-f(u)+f(v)
def obs(e,f):
 j,k,g=sta(e);r,s,z=sta(f)
 return Q((g-z)*(j*k-r*s),(j-r)*(k-s))
def res(x,p):return (x.numerator*pow(x.denominator,-1,p))%p
p=7;lam=1
assert len(set(E+R+F+G))==16 and all(level(e)==126 for e in (E,R,F,G,tr(F),tr(G)))
def code(e):j,k,g=sta(e);return ((j-k)%p,(g-lam*j)%p)
assert all(code(e)==(5,6) for e in (E,R,tr(F),tr(G)))
hs=[]
for e,f0 in product((E,R),(F,G)):
 v=tr(f0);j,k,g=sta(e);r,s,z=sta(v);h=obs(e,v);hs.append(h)
 assert (g-z)*(j-r)*(k-s)%p and res(h,p)==lam*(k+r)%p==(lam*(j+k+r+s)*pow(2,-1,p))%p
assert hs[0]-hs[1]-hs[2]+hs[3]==Q(905122729,533)
# Compare explicit Fourier weights on an enlarged actual roster; these are not
# four independent model residues. The two extra orientations are still true t.
src=(E,R,F,G);tar=(tr(F),tr(G),E,R)
edge=[]
for e,v in product(src,tar):
 j,k,g=sta(e);r,s,z=sta(v)
 if (j-r)*(k-s)*(g-z)%p==0: continue
 h=obs(e,v)
 edge.append(((j-k-r+s)%p,(g-lam*j-z+lam*r)%p,(res(h,p)-lam*(k+r))%p))
W=sum(a==b==0 for a,b,c in edge)
scores=[sum(exp(2j*pi*(c+A*a+B*b)/p) for a,b,c in edge) for A,B in product(range(p),repeat=2)]
assert W>=4 and max(x.real for x in scores)>=W-1e-8 and abs(sum(scores)/p**2-W)<1e-8
print("16 distinct true roots on t=126, lambda=1, p=7: all four corrected phases zero, nonzero rational curl; full two-slot Fourier unbinning verified.")
