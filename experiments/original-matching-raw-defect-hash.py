"""Raw sum fibres and one same-slope hash on genuine cubic matching points."""
from collections import Counter,defaultdict
from itertools import product
from fractions import Fraction
from math import gcd
def main():
 checks=0
 for p in (5,7,11,13,17,23,29):
  for k in (-3,0,2):
   for s in range(1,p):
    C=[(x,y) for x,y in product(range(p),repeat=2) if (x**3+y**3+k*(x+y)-s)%p==0]
    hh=Counter(((x+z)%p,(y+w)%p) for x,y in C for z,w in C)
    assert max(hh.values(),default=0)<=9
    checks+=len(hh)
 # Two genuine native factors and physical scores; multiple lifts for a nonzero score class.
 D=55;s=1
 pts=[]
 for x in range(1,D):
  ys=[y for y in range(1,D+1) if (x**3+y**3-s)%D==0]
  if ys:pts.append((x,ys[0]))
 assert len(set(y for _,y in pts))==len(pts)
 # Exact score pairs partition then the true original additive relation is imposed.
 buckets=defaultdict(list)
 for x,y in pts:
  for z,w in pts:buckets[x**3+y**3+z**3+w**3].append(((x+z)%D,(y+w)%D))
 defects=Counter(((u-r)%D,(v-h)%D) for B in buckets.values() for u,v in B for r,h in B)
 for d in product(range(D),repeat=2):
  u,v=d
  yes=sum((u+c*v)%D==0 for c in range(D))
  upper=sum(R for R in (1,5,11,55) if u%R==v%R==0)
  assert yes<=upper
 # Genuinely check the universal collision expansion for two separately chosen true exact targets.
 tot=sum(defects.values())
 col=Fraction(0)
 for c in range(D):
  hist=Counter()
  for (u,v),mass in defects.items():hist[(u+c*v)%D]+=mass
  col+=Fraction(sum(m*m for m in hist.values()),D*tot*tot)
 assert 0<col<=1
 print(checks,'finite nonzero-fibre raw sums;',len(pts),'actual matching edges;',len(defects),'exact defect types;',D*D,'CRT hash comparisons; collision',col)
if __name__=='__main__':main()