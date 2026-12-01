#!/usr/bin/env python3
"""Eight-distinct same-native-square glue, with the exact erased score."""
from itertools import combinations

p, r, x, u, k = 3, 11, 358, 994, 2020473
first = (116, 1236, 2093, 2214)
second = (479, 147, 1979, 1737)
f = lambda z: z**3+k*z
score = f(x)-f(u)
assert score == -2221245900
assert len(set((x,u)+first+second)) == 10
defects = []
directions = []
for y,c,v,d in (first,second):
    assert f(y)+f(d)-f(c)-f(v) == score
    gaps = (x-y,c-u,v-d)
    assert all(h%r**2 == 0 and h%r**3 for h in gaps)
    assert all(h and h%p == 0 for h in (x-u,y-v,c-d))
    defects.append(sum(gaps))
    directions.append(((c-u)//r**2,(y-x)//r**2))
y,c,v,d = first
Y,C,V,D = second
assert len({(3*z*z+k)%r for z in (x,u,v,V)}) == 4
assert all(z%r and (3*z*z+k)%r for z in (x,u,v,V))
assert (y%p,c%p) == (Y%p,C%p)
assert defects == [363,-726]
a,b = directions[0]
ap,bp = directions[1]
assert ap*b-bp*a == 12
chords = ((c,C),(Y,y),(v,d),(D,V))
lengths = [i-j for i,j in chords]
scores = [f(i)-f(j) for i,j in chords]
norm_parts = [(i-j)*(i+j)**2 for i,j in chords]
assert lengths == [1089,363,-121,-242]
assert all(h%r**2 == 0 for h in lengths)
assert all(h%(p*r**2) == 0 for h in lengths[:2])
assert sum(lengths) == 1089 and sum(scores) == 0
assert all(scores[i]+scores[j] != 0 and norm_parts[i]+norm_parts[j] != 0
           for i,j in combinations(range(4),2))
# CRT at one native prime does not determine an erased coordinate.
M=2300
assert r**4 > 2*M
assert len([z for z in range(1,M+1) if (z-y)%r**2 == 0]) > 1
# Retaining the binary score gives the true two actual anchor options,
# up to the binary multiplicity, rather than selecting by CRT alone.
recovered=[(a,b) for a in range(1,M+1) if (a-y)%r**2==0
           for b in range(1,M+1) if (b-c)%r**2==0 and f(a)-f(b)==score]
assert recovered == [(x,u)]
print("PASS: same-prime all-r^2 eight-distinct output and exact erased-score recovery")
