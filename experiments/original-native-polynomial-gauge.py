from itertools import product
from collections import Counter
from fractions import Fraction as Q
p=11; k=2
f=lambda z:(z**3+k*z)%p
rows=[(x,y,u,v) for x,y,u,v in product(range(p),repeat=4) if
      (f(x)-f(y)-f(u)+f(v))%p==0 and not {f(x),f(v)} & {f(y),f(u)}]
def jets(w):x,y,u,v=w;return tuple((x**k-y**k-u**k+v**k)%p for k in (1,2,4))
counts=Counter(map(jets,rows));assert counts and max(counts.values())<=4
def collide(a,b):
 h,z=a;g,w=b
 return sum((h-g+sum(t*(c-d) for t,c,d in zip(s,z,w)))%p==0 for s in product(range(p),repeat=3))
draw=rows[::max(1,len(rows)//14)][:14]
P=[((x*y+u*v)%p,jets((x,y,u,v))) for x,y,u,v in draw]
for a,b in product(P,repeat=2):
 exp=(p**3 if a==b else 0) if a[1]==b[1] else p**2
 assert collide(a,b)==exp
print('native prime',p,'live rows',len(rows),'jets',len(counts),'max lifts',max(counts.values()),'exact affine hash tests',len(P)**2)
