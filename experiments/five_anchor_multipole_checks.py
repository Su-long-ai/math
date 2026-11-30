"""Exact tests for the true one-pole family and basic norm elimination."""
from sympy import symbols, expand, resultant
t, x, y, T = symbols("t x y T")
a,b,e = 6*t**3-1,6*t**2,6*t**3+1
assert expand(a**3+b**3-e**3) == -2
assert 8**3+11**3-5**3-12**3 == -10
for i in range(2,51):
    roots = [int(v.subs(t,i)) for v in [a,b,e]]+[2,8,11,5,12]
    assert min(roots)>0 and len(set(roots))==8
    ai,bi,ei=roots[:3]
    assert ai**3+bi**3-2**3-ei**3==-10
# Norm of c + cube_root(2)*s in the irreducible cubic field.
assert expand(resultant(T**3-2, x+y*T,T)) == x**3+2*y**3
# A primitive joint denominator with two poles: all three ratio
# coordinates integral exactly when the primitive denominator divides
# the constant two-chart obstruction. This finite example uses
# [F0:F1:F2]=[xy:x²+y²:x²-y²].
from math import gcd
accepted=[]
for p in range(-100,101):
    for q in range(1,101):
        if p and gcd(abs(p),q)==1 and (p*p+q*q)%(p*q)==0 and (p*p-q*q)%(p*q)==0:
            accepted.append((p,q))
assert accepted == [(-1,1),(1,1)]
print("true positive one-pole score -10; cubic norm and bounded two-pole model pass")
