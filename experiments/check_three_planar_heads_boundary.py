#!/usr/bin/env python3
"""Check the exact low-degree boundary configurations for three planar heads."""
from itertools import permutations
from sympy import Matrix, Poly, expand, symbols

# Fermat Hesse lines: three mixed lines have disjoint flex triples iff
# i, permutation(i), permutation(i)-i are each complete mod 3.
triangles=[]
for js in permutations(range(3)):
    if len({(js[i]-i)%3 for i in range(3)})!=3:
        continue
    assert all(js[i]==(2*i+js[0])%3 for i in range(3))
    triangles.append(js)
assert len(triangles)==3
# Over Q(omega), check the 3 distinct mixed triangles really are triangles.
w=symbols('omega')
for js in triangles:
    M=Matrix([[1,w**i,w**js[i]] for i in range(3)])
    assert Poly(expand(M.det()),w).rem(Poly(w*w+w+1,w)).as_expr()!=0

x,y,z,v,W,t=symbols('x y z v W t')
a,b,c,d,e,f,g,i,j,k,l,m,n,o,p=symbols('a b c d e f g i j k l m n o p')
B=Matrix([
 [2*b,g+t,j,e*t+m],
 [g+t,2*c,k,f*t+n],
 [j,k,2*d,i*t+o],
 [e*t+m,f*t+n,i*t+o,2*(a*t*t+l*t+p)],
])
assert Poly(expand(B.extract([0,1,3],[0,1,3]).det()),t).nth(4)==-2*a
minor=Poly(expand(B.extract([0,1,2],[0,1,2]).det()),t)
assert minor.nth(2)==-2*d
assert minor.nth(1).subs(d,0)==2*j*k
assert expand(B.det().subs({j:0,k:0,d:0})+(i*t+o)**2*(4*b*c-(g+t)**2))==0
c1=Poly(expand((x+g)*(l*x+p)-(e*x+m)*(f*x+n)),x)
assert c1.nth(2)==l-e*f
c2=Poly(expand((y+f)*(m*y+p)-(e*y+l)*(g*y+n)),y)
assert c2.nth(2)==m-e*g
c3=Poly(expand((z+e)*(n*z+p)-(f*z+l)*(g*z+m)),z)
assert c3.nth(2)==n-f*g
assert c1.nth(1).subs({l:e*f,m:e*g,n:f*g})==p-e*f*g
assert expand(x*y*z+e*x*y+f*x*z+g*y*z+e*f*x+e*g*y+f*g*z+e*f*g-(x+g)*(y+f)*(z+e))==0

a0,b0,c0=symbols('A B C')
# Any form through two skew lines is x^t M y. Third skew graph y=T x
# forces M T skew. Display an invertible representative for a sample T.
M=Matrix([[0,1],[-1,0]])
T=Matrix([[2,3],[5,7]])
Q=M*T.inv()
assert Q.det()!=0 and (Q*T).T==-(Q*T)
print("PASS: 3 mixed Hesse triangles, three rank-two pencils, and skew-line quadric")
