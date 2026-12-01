from fractions import Fraction as F
from itertools import product

def cover_max(intervals):
    delta = {}
    for lo, hi in intervals:
        delta[lo] = delta.get(lo, 0) + 1
        delta[hi+1] = delta.get(hi+1, 0) - 1
    out = curr = 0
    for t in sorted(delta):
        curr += delta[t]
        out = max(out, curr)
    return out

for h,v in [(F(11,9),F(1)),(F(13,10),F(37,30))]:
    assert max(0,2*h-2)+max(0,3*h-2)/3 ==v
assert F(9,10)+F(37,120)<F(5,4)
assert F(1)+F(9,40)<F(5,4)
assert 3*F(9,5)>5
assert 4+F(37,30)-F(7,25)<5<3*F(43,25)
assert F(18,25)+F(3,5)>F(37,30)

count = 0
for X,H in [(120,4),(1000,21),(10000,147)]:
    n_cells = X//H
    for cs in [(1,0,0,0), (2,-3,10,2), (-3,17,-2,-4)]:
        a,b,c,d = cs
        P = lambda x: ((a*x+b)*x+c)*x+d
        for ell in [0, 1, n_cells//4, max(1,n_cells//3)]:
            indices = [i for i in range(n_cells-ell) if (11*i+1)%7<4]
            for signs in product((-1,1),repeat=2):
                assert len(indices)>2
                cells=[]; cover=[]
                for i in indices:
                    x,y=(X+i*H,X+(i+ell)*H)
                    c0=signs[0]*P(x)+signs[1]*P(y)
                    roles=[sorted(sg*P(t) for t in (base,base+H)) for sg,base in zip(signs,(x,y))]
                    lo,hi=(roles[0][0]+roles[1][0],roles[0][1]+roles[1][1])
                    cells.append(c0)
                    cover.append((lo,hi))
                K=len(cells)
                width=max(max(c-lo,hi-c) for c,(lo,hi) in zip(cells,cover))
                if signs[0]==signs[1] or ell:
                    gaps=[b-a for a,b in zip(cells,cells[1:])]
                    assert min(gaps)>0 or max(gaps)<0
                    pitch=min(abs(x) for x in gaps)
                    direct_limit=K*(1+(4*width)//pitch)
                else:
                    direct_limit=K*K
                assert cover_max([(a+c,b+d) for (a,b),(c,d) in product(cover,repeat=2)]) <= direct_limit
                count+=1
print(f"PASS: rational exponent comparisons and {count} deterministic score-interval overlaps")
