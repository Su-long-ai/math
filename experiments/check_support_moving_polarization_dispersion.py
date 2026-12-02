from collections import Counter
from fractions import Fraction
from itertools import combinations, permutations
from math import isqrt
f=lambda x:x**3+6*x
fp=lambda x:3*x*x+6
h,z=25,(7,80,86)
top=((8,57),(33,59),(280,286))
aux=(((6,16),(55,10)),((40,41),(183,176)),((13,156),(157,190)))
C1=((1,2),(81,27),(91,49)); C2=((39,110),(50,96),(107,123))
pr=(15377,859,10427,2609,8521,18313)
p1,p2,r,*q=pr
U=16
score=lambda ab:f(ab[0])-f(ab[1])
raw=(h,)+z+sum(top+C1+C2,())+sum(sum(aux,()),())
assert len(raw)==len(set(raw))==34 and min(raw)>0
a,b1,b2=map(score,top);k=(b1-a,b2-a);assert k==(15377,-1256717)
c=tuple(f(w)-f(h) for w in z)
u=tuple(a-w for w in c);assert u==(-169585,-681680,-805772)
lo1,lo2=tuple(map(score,C1)),tuple(map(score,C2))
assert all((v1-v0,v2-v0)==k for v0,v1,v2 in zip(c,lo1,lo2))
assert tuple(score(x)-score(y) for x,y in aux)==u
T=k[0]-k[1];assert T==1272094
assert k[0]%p1==k[1]%p2==T%r==0
assert k[0]%p2 and k[1]%p1 and T%p1 and T%p2 and all(ki%r for ki in k)
assert len(set(pr))==6 and all(p>3 and all(p%d for d in range(2,isqrt(p)+1)) for p in pr)
for p in (p1,p2,r):assert all(ui%p for ui in u)
for ui,p in zip(u,q):
 assert ui%p==0 and all(ki%p for ki in (*k,T))
for p in pr:
 assert all(f(x)%p and fp(x)%p for x in raw)
 assert len({min(f(x)%p,(-f(x))%p) for x in raw})==len(raw)==len({fp(x)%p for x in raw})
D=Counter(f(x)-f(y) for x in raw for y in raw if x!=y)
V=lambda d: sum(w*D.get(s-d,0) for s,w in D.items())
assert tuple(map(V,(*k,*u)))==(U,)*5
Y=[(a,-b,-c,d) for (a,b),(c,d) in zip(C1,C2)]
tang={}
for j,y in enumerate(Y):
 for k0 in range(2):
  v=[0]*4; v[2*k0]=fp(y[2*k0+1]);v[2*k0+1]=-fp(y[2*k0]);tang[(j,k0)]=v
def sig(i,j):
 v=[b-a for a,b in zip(Y[i],Y[j])]
 return sum(v),sum(a**3 for a in v),sum(a*b*b for a,b in zip(Y[i],v))
pairs=list(combinations(range(3),2))
assert list(sig(*p) for p in pairs)==[(30,492300,21991),(-12,312942,-158064),(-42,-175158,-97434)]
def jac(i,j):
 v=[b-a for a,b in zip(Y[i],Y[j])]
 J=[[],[],[]]
 for k0 in range(3):
  for l in range(2):
   dy=tang[k0,l] if k0==i else [0]*4
   dv=[((1 if k0==j else -1 if k0==i else 0)*d) for d in tang[k0,l]]
   J[0].append(sum(dv))
   J[1].append(3*sum(a*a*b for a,b in zip(v,dv)))
   J[2].append(sum(a*a*x+2*a*b*t for a,b,x,t in zip(v,Y[i],dy,dv)))
 return J
J=[jac(*p) for p in pairs]
A=[J[0][1],J[1][1],J[2][1],J[0][0],J[1][0],J[0][2]]
def prod(xs):
 r=1
 for x in xs:r*=x
 return r
def det(a):
 n=len(a);ans=0
 for p in permutations(range(n)):
  sign=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))
  ans+=sign*prod(a[i][p[i]] for i in range(n))
 return ans
delta=det(A);assert delta==278112914612669514156200363871522423360
assert tuple(delta%p for p in pr)==(8226,347,3520,1706,1744,3634)
def ec_add(P,Q):
 if P is None:return Q
 if Q is None:return P
 x,y=P;a,b=Q
 if x==a and y==-b:return None
 m=(3*x*x-144*x)/(2*y) if P==Q else (b-y)/(a-x)
 xx=m*m+72-x-a
 return xx,m*(x-xx)-y
denoms=[]
for j,(hh,tt) in enumerate(ab for p in zip(C1,C2) for ab in p):
 w=score((hh,tt));X=Fraction(12*w,hh-tt);Y=Fraction(36*w*(hh+tt),hh-tt)
 assert Y*Y==X**3-72*X*X-432*w*w
 P=(X,Y);Q=P
 for _ in range(4 if j==0 else 1):Q=ec_add(P,Q)
 if j==0:assert Q[0]==Fraction(5356,49)
 denoms.append(Q[0].denominator)
assert denoms==[49,22201,324,5329,4900,13225]
print("actual private strip",len(raw),"roots; V counts",tuple(map(V,(15377,-1256717,*u))),"Jacobian residues",tuple(delta%p for p in pr),"nontorsion denominators",denoms)
