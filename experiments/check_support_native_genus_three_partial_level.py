from itertools import product
from math import prod
from sympy import factorint
def mul(A,B,n):
 a,b,c,d=A;e,f,g,h=B
 return ((a*e+b*g)%n,(a*f+b*h)%n,(c*e+d*g)%n,(c*f+d*h)%n)
def neg(A,n):return tuple(-a%n for a in A)
def norm(A,n):return min(A,neg(A,n))
def gg(n):
 W=(1,n-1,3%n,n-2)  # primitive invariant-line basis
 P=(1,n//3,0,1)
 I=(1,0,0,1)
 W2=mul(W,W,n);P2=mul(P,P,n)
 H={norm(mul(A,B,n),n) for A,B in product([I,W,W2],[I,P,P2])}
 assert len(H)==9 and all(norm(mul(mul(A,A,n),A,n),n)==norm(I,n) for A in H)
 G=[x for x in product(range(n),repeat=4) if (x[0]*x[3]-x[1]*x[2])%n==1]
 mu=len(G)//2
 assert 2*mu*prod(p*p for p in factorint(n)) == n**3*prod(p*p-1 for p in factorint(n))
 T=[(1,k,0,1) for k in range(n)]
 f={}
 for A in sorted(H):
  if A==norm(I,n):continue
  fe=sum(norm(mul(A,g,n),n)==norm(mul(g,B,n),n) for g in G for B in (W,W2))//6
  fc=sum(norm(mul(A,g,n),n)==norm(mul(g,B,n),n) for g in G for B in T[1:])//(2*n)
  f[A]=(fe,fc)
 e=mu*(n-6)//(6*n)
 assert (e-sum(sum(z) for z in f.values()))%18==0, (n,e,f)
 return mu,1+e//2,1+(e-sum(sum(z) for z in f.values()))//18,sorted(f.values())
expected={6:(72,1,0),9:(324,10,0),12:(576,25,1),15:(1440,73,5),18:(1944,109,7)}
for n,out in expected.items():
 test=gg(n)
 assert test[:3]==out
 print(n,test)
print('All fixed partial-level quotient genus checks passed.')
