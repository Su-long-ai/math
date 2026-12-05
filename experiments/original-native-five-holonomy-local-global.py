"""Simultaneous genuine p-adic identities and globally primitive five-word holonomies."""
from fractions import Fraction as Q
from math import isqrt
K=0
def f(x):return x**3
def q(a,b):return a*a+a*b+b*b
def rec(E):
 x,y,u,v=E
 return E,(x,u,y,v),(v,u,y,x),(v,y,u,x)
def score(E):
 x,y,u,v=E;return f(x)-f(y)-f(u)+f(v)
def lin(E,F):
 x,y,u,v=E;X,Y,U,V=F
 j,k,r,s=x-y,u-v,X-Y,U-V
 return Q((f(x)-f(y)-f(X)+f(Y))*(j*k-r*s),(j-r)*(k-s))
def phi(e,f2):
 a,b=e;c,d=f2
 return Q((f(c)-f(a))*((a-b)*q(c,d)-(c-d)*q(a,b)),(c-a)*q(d,b)-(d-b)*q(c,a))
def val(x,p):
 a,b=abs(x.numerator),x.denominator;z=0
 assert a and b
 while a%p==0:a//=p;z+=1
 while b%p==0:b//=p;z-=1
 return z

p=7;t=126;m=p*p
E,R,F,G=(29,20,44,41),(165,432,86,425),(437,439,215,223),(339,341,166,174)
tr=lambda a:(a[0],a[2],a[1],a[3])
def pack(e,f):
 return [lin(z,f) for z in rec(e)]+[phi(e[:2],f[:2])*phi(e[2:],f[2:])/(phi(e[:2],e[2:])*phi(f[:2],f[2:]))]
a,b,c,d=(pack(e,tr(f1)) for e,f1 in ((E,F),(E,G),(R,F),(R,G)))
assert len(set(E+R+F+G))==16 and all(score(s)==t and score(tr(s))==t for s in (E,R,F,G))
assert all(z%p for z in (a[0].denominator,b[0].denominator,c[0].denominator,d[0].denominator))
curl=a[0]-b[0]-c[0]+d[0]
assert curl==Q(597629347242413745,17766915892) and curl.numerator%m==0
def residue(x,m):return x.numerator*pow(x.denominator,-1,m)%m
assert residue(a[0]-c[0],p)==residue(b[0]-d[0],p)==5
om=[x*w/y/z for x,y,z,w in zip(a,b,c,d)]
assert all(v>0 and v!=1 and residue(v,m)==1 for v in om)
ps=(337,113,521,229,616669)
for i,q1 in enumerate(ps):
 assert t%q1 and all(q1%h for h in range(2,isqrt(q1)+1))
 assert [abs(val(v,q1)) for v in om]==[int(i==j) for j in range(5)]
assert F!=G and all((y-z)%m==0 for y,z in zip(F,G))
print("Five positive primitive holonomies all congruent to 1 modulo 49, and true nonzero additive curl congruent to 0 modulo 49 at 7|126. Incoming residue 5; exact-distinct target rows share their native types, permitted at high precision.")

# Genuine nontrivial index: at 7 the cube subgroup is {1,-1}; the last
# observable is -1 rather than 1. Here all whole native row types differ.
E,R,F,G=(81,155,73,153),(171,77,196,144),(84,76,161,159),(217,219,105,113)
assert len(set(E+R+F+G))==16 and all(score(x)==t for x in (E,R,F,G))
assert len({tuple(sorted(y%p for y in x)) for x in (E,R,F,G)})==4
a,b,c,d=(pack(e,tr(f1)) for e,f1 in ((E,F),(E,G),(R,F),(R,G)))
curl=a[0]-b[0]-c[0]+d[0]
assert curl==Q(602126336,57) and curl.numerator%p==0 and residue(a[0]-c[0],p)!=0
om=[x*w/y/z for x,y,z,w in zip(a,b,c,d)]
assert all(v>0 and v!=1 for v in om)
assert tuple(residue(v,p) for v in om)==(1,1,1,1,6)
assert {pow(x,3,p) for x in range(1,p)}=={1,6}
print("A separate native-diagonal-free circuit: four residues +1 and the fifth -1, all proper cube-subgroup units at 7.")
