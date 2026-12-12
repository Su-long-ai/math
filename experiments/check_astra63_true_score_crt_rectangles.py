"""Finite genuine eight-root score CRT boxes. This is only a fixture."""
from itertools import combinations_with_replacement
from collections import defaultdict

p,q=5,7
N=160
Y={}
for x,y in combinations_with_replacement(range(1,N+1),2):
    Y.setdefault(x**3+y**3,(x,y))

rectangles=[]
for step in range(1,1700):
    d=p*p*step
    if d%(p**3)==0 or d%q==0:
        continue
    y_per_q2=defaultdict(list)
    for a in Y:
        if a+d not in Y:
            continue
        pair=Y[a]+Y[a+d]
        if len(set(pair))!=4:
            continue
        for y in y_per_q2[a%(q*q)]:
            e=a-y
            if not e or e%(q**3)==0 or e%p==0:
                continue
            scores=(y,y+d,y+e,y+d+e)
            roots=tuple(root for z in scores for root in Y[z])
            if len(set(roots))!=8:
                continue
            assert d%(p*p)==0 and e%(q*q)==0
            assert len(set(scores))==4 and scores[0]+scores[3]==scores[1]+scores[2]
            assert sum(roots[i]**3 for i in (0,1,6,7))==sum(x**3 for x in roots[2:6])
            crt={(z%(p*p),z%(q*q)) for z in scores}
            assert len({a for a,b in crt})==len({b for a,b in crt})==2 and len(crt)==4
            a0,a1=scores[0],scores[3]
            assert scores[1]%(p*p)==a0%(p*p) and scores[1]%(q*q)==a1%(q*q)
            rectangles.append((d,e,scores,roots))
        y_per_q2[a%(q*q)].append(a)
    if len(rectangles)>=40:
        break
assert len(rectangles)>=10, len(rectangles)
print(f"{len(rectangles)} nondegenerate genuine eight-root score rectangles")
print("One exact score/roots fixture:",rectangles[0])
