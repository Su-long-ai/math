"""A physical anchored link and a separate complete-field codegree check."""
from fractions import Fraction
from collections import Counter,defaultdict
from itertools import combinations
from math import pi
from cmath import exp
n,q,P=44,47,23
K=1000*(1+n**3)**3
def rho(x):return (K+x)*pow((K-x)%q,-1,q)%q
B={i**3-j**3:(i,j) for i in range(1,n+1) for j in range(1,n+1) if i!=j}
a=32**3-7**3
OK={g for g in B if (g*g-K*K)%q}
link=set();cnt=0
for b in OK:
 for c in OK:
  e=b+c-a
  if e not in OK:continue
  if len(set(B[a]+B[b]+B[c]+B[e]))!=8:continue
  w=rho(a)*rho(e)*pow(rho(b)*rho(c),-1,q)%q
  if w==1 or pow(w,P,q)!=1:continue
  cnt+=1;link.add((b%q,c%q,e%q))
print('distinct physical anchored edges:',cnt,'residue triples:',len(link),'three projections:',[len({x[i] for x in link}) for i in range(3)])
vals=[0 if (z*z-K*K)%q==0 else (1 if pow(rho(z),(q-1)//2,q)==1 else -1) for z in range(q)]
assert max(abs(sum(vals[z]*exp(2j*pi*l*z/q) for z in range(q))) for l in range(q))<=2*q**.5+1e-8
forms={}
for d in range(1,q):
 roots=Counter({(d-K)%q:1})
 roots[(d+K)%q]-=1;roots[(-K)%q]-=1;roots[K%q]+=1
 forms[d]=[roots[t] for t in range(q)]
for (d,a1),(e,b1) in combinations(forms.items(),2):
 i=next(i for i,x in enumerate(a1) if x)
 assert any(a1[i]*b1[j]!=a1[j]*b1[i] for j in range(q))
print('independent translated divisor pairs',len(forms)*(len(forms)-1)//2,'finite convolution checked')
