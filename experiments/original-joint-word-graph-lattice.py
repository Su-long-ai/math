"""Two alternative unimodular minors for each of three physical K4s."""
from fractions import Fraction
from itertools import combinations
from math import isqrt

G=[
 (1,((157,8,166,89),(109,21,212,202),(142,371,30,364),(189,336,42,315)),(67,137,37,317,283,41),((107693,573647,162109,111577,162523,20681),(182431,9298859,4427971,311041,208147,30509))),
 (-5,((268,98,269,105),(123,274,221,309),(252,290,220,267),(63,163,258,277)),(107,211,61,113,17,31),((26987,202859,104161,24821,278813,478813),(955793,750173,557093,81773,825491,479839))),
 (0,((10,76,153,159),(312,403,95,330),(241,171,208,12),(152,59,199,166)),(229,17,53,431,67,163),((3659,63977,6827,217411,122327,375413),(56629,64969,90619,2002267,7740907,1510217)))]

def phi(f,Q,E,F):
 x,y=E;a,b=F
 return Fraction((f(a)-f(x))*((x-y)*Q(a,b)-(a-b)*Q(x,y)),(a-x)*Q(b,y)-(b-y)*Q(a,x))
def valuation(x,p):
 a,b=abs(x.numerator),x.denominator
 assert a and b
 val=0
 while a%p==0:a//=p;val+=1
 while b%p==0:b//=p;val-=1
 return val
def run(k,rows,hps,vbanks):
 f=lambda x:x**3+k*x
 Q=lambda a,b:a*a+a*b+b*b+k
 assert len(set(sum(rows,())))==16 and all(f(x)-f(y)-f(u)+f(v)==126 for x,y,u,v in rows)
 H=[];V=[]
 for E,F in combinations(rows,2):
  x,y,u,v=E;a,b,c,d=F
  j,s=x-y,u-v;r,t=a-b,c-d
  H.append(Fraction((f(x)-f(y)-f(a)+f(b))*(j*s-r*t),(j-r)*(s-t)))
  V.append(phi(f,Q,E[:2],F[:2])*phi(f,Q,E[2:],F[2:])/(phi(f,Q,E[:2],E[2:])*phi(f,Q,F[:2],F[2:])))
 assert len(set(hps+vbanks[0]+vbanks[1]))==18
 for ps in vbanks:
  # These fixtures happen to have pure V rows. Theory also allows a focal H component.
  for i,p in enumerate(hps+ps):
   assert p>=2 and all(p%q for q in range(2,isqrt(p)+1))
   vals=tuple(valuation(w,p) for w in H+V)
   assert all(abs(x)==(i==j) for j,x in enumerate(vals))
for rec in G:run(*rec)
print("Three actual 16-root K4s at t=126 (cubic kappa=1,-5,0); each gives two 12x12 unimodular minors sharing only the six prescribed H rows.")
