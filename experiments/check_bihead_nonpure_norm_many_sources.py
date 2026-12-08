"""Symbolic and true-row checks for the nonpure norm-sextic many-source gate."""
from collections import defaultdict
from itertools import combinations
from sympy import Poly, Rational, cancel, expand, gcd, resultant, symbols
k,b,G,L,c,a,x,C=symbols("k b G L c a x C")
p=k**3-3*b*k**2+(3*b*b+c)*k-G
lo=4*L-a**3*k**3-4*c*a*k
Z=resultant(p,lo,k)
N=Poly(Z,b)
assert N.degree()==6 and expand(N.nth(6)-108*L*a**6)==0
assert N.nth(5)==0 and expand(N.nth(3)+108*G*L*a**6)==0
# Normalize by the leading coefficient and substitute x=a^3 G/L.
Zx=Poly(cancel((Z/N.nth(6)).subs(L,G*a**3/x)),b)
tau=-c*(x-3*a*a-4)/(6*a*a)
rem=Poly(cancel(Zx.as_expr()-(b**3+tau*b-G/2)**2),b)
assert rem.degree()<=2
assert cancel(rem.nth(2)-c*c*(a*a-x-12)*(3*a*a+x-4)/(36*a**4))==0
assert cancel(rem.nth(1)-G*c*(x+8)*(3*a*a+x-4)/(18*a*a*x))==0
X=Z.subs(L,G-C)
assert expand(X.subs({G:0,a:0})-(-4*C)**3)==0
# Exact affine depression with input leading coefficient not necessarily 1.
A,B,D,E,t=symbols("A B D E t")
g=A*t**3+B*t*t+D*t+E
z=3*A*t+B
assert expand(z**3+(9*A*D-3*B*B)*z-(27*A*A*(g-E)+9*A*D*B-2*B**3))==0

checks=0
resultant_checks=0
families=[]
for kap in (-3,1,2,5):
    f=lambda t:t**3+kap*t
    shelves=defaultdict(list)
    chords=[((i,j),f(i)-f(j)) for i in range(1,15) for j in range(1,i)]
    for (a0,y),g0 in chords:
        for (A0,Y),l0 in chords:
            if g0 and l0 and g0!=l0 and len({a0,y,A0,Y})==4:
                shelves[g0-l0].append(((a0,y,A0,Y),g0,l0,Rational(a0-y,A0-Y)))
    for level,rows in sorted(shelves.items(), key=lambda q:(-len(q[1]),q[0]))[:12]:
        picked=[]
        for raw,g0,l0,al in rows:
            raw_num=Poly(Z.subs({G:g0,L:l0,c:kap,a:al}),b)
            # The denominator gives exactly the fixed normalization witness.
            theta=Poly(cancel(raw_num.as_expr()/(27*al**3*g0)),b)
            assert theta.degree()==6 and cancel(theta.LC()-4*al**3*l0/g0)==0
            assert raw_num.degree()==6
            checks+=1
            if gcd(theta,theta.diff()).degree()!=0 or any(gcd(theta,w).degree()!=0 for _,w in picked):
                continue
            fact,primitive=theta.clear_denoms()
            assert all(t.q==1 for t in primitive.all_coeffs())
            # A rational root of an integer polynomial square value scales
            # to an integer; verify the coefficient integrality and degrees.
            assert all(t.q==1 for t in Poly(fact**2*theta.as_expr(),b).all_coeffs())
            assert resultant(raw_num.as_expr(),X.subs({C:level,c:kap,G:0,a:0}),b)!=0
            for _,w in picked:
                assert resultant(theta.as_expr(),w.as_expr(),b)!=0
                resultant_checks+=1
            picked.append((raw,theta))
            if len(picked)==3:
                families.append((kap,level,[e for e,_ in picked]))
                break
assert len(families)>=25 and resultant_checks>=75
print({"sextic_formula":True,"boundary_constant":True,"true_sextics":checks,
       "independent_actual_triples":len(families),"exact_pair_resultants":resultant_checks,
       "exemplary":families[:3]})
