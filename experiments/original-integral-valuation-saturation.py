"""Integer-valuation certificate arithmetic using an actual nondegenerate 3+5 octet.
No tiny octet is asserted to have rank 112."""
from itertools import combinations
from math import gcd
f=lambda t:t**3+t
X=(55,56,71); Y=(13,23,24,27,29)
assert f(X[0])+f(X[1])-f(X[2])==sum(map(f,Y[:3]))-sum(map(f,Y[3:]))==-15880
def factor(n):
    n=abs(n); out={}; p=2
    while p*p<=n:
        while n%p==0:out[p]=out.get(p,0)+1;n//=p
        p+=1
    if n>1:out[n]=out.get(n,0)+1
    return out
def determinant(m):
    if len(m)==1:return m[0][0]
    return sum((-1)**j*m[0][j]*determinant([v[:j]+v[j+1:] for v in m[1:]]) for j in range(len(m)))
def index(m):
    h=0
    for rows in combinations(m,len(m[0])):h=gcd(h,abs(determinant(list(rows))))
    return h
x,y=X[0],Y[0]
ports=[x-y,x+y,f(x)-f(y),f(x)+f(y)]
fs=list(map(factor,ports))
rows={p:tuple(z.get(p,0) for z in fs) for p in set.union(*map(set,fs))}
assert ports==[42,68,164220,168640] and index(list(rows.values()))==1
assert abs(determinant([rows[p] for p in (2,3,17,31)]))==1
# Delete an actual prime: even if one particular basis is broken, another
# choice of real primes survives here. Arbitrary deletions are not claimed.
assert index([v for p,v in rows.items() if p!=2])==1
# Mod-2 independence need not be full integral saturation. Also possible:
# a row lattice is saturated although none of its square maximal minors is 1.
assert index([(1,0),(0,3)])==3
m=[(1,0),(0,6),(0,10),(0,15)]
assert index(m)==1 and all(abs(determinant(list(z)))!=1 for z in combinations(m,2))
print('true four-port lattice index and after removing 2:',index(list(rows.values())),index([v for p,v in rows.items() if p!=2]))
print('countercheck: odd index 3; saturated example with no unimodular minor')
