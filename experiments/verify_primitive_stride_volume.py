from fractions import Fraction as F
from random import Random
from itertools import combinations
from math import comb,factorial
from functools import reduce
R=Random(845)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def sm(s,a):return tuple(s*x for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
checks=0
for E in range(3,9):
 for _ in range(20):
  h=R.randrange(2,100);r=R.randrange(100);d=(R.randrange(100,5000),R.randrange(100,5000),1);cs=[[R.randrange(-10,12) for i in range(E+1)] for j in (0,1)];p=[R.randrange(-80,80),R.randrange(-20,20),R.randrange(-5,5),R.randrange(1,15)]
  ts=sorted(R.sample(range(80),E+1));Y=[]
  for t in ts:
   x=r+h*t;k=[sum(v*comb(t,i) for i,v in enumerate(c)) for c in cs];Y.append((*k,sum(a*x**i for i,a in enumerate(p))-dot(d[:2],k)))
  vs=[]
  for i in range(1,E+1):
   Y=[sm(F(1,ts[l+i]-ts[l]),sub(Y[l+1],Y[l])) for l in range(len(Y)-1)];vs.append(Y[0]);assert all((x*factorial(E)).denominator==1 for x in Y[0]);a=dot(d,Y[0]);assert a.denominator==1 and (a%h**i==0 if i<=3 else a==0)
  for il in combinations(range(E),3):
   V=[vs[i] for i in il];det=dot(V[0],cross(V[1],V[2]));z=det*factorial(E)**3;assert z.denominator==1 and z%h**(il[0]+1)==0
   calc=tuple(sum(dot(d,V[j])*cross(V[(j+1)%3],V[(j+2)%3])[l] for j in range(3)) for l in range(3));assert calc==sm(det,d)
   if det:checks+=1
print(checks,'nonzero full-rank primitive-stride h^r volume tests for degrees 3..8; all divided-difference and three-dimensional cofactor identities PASS')
