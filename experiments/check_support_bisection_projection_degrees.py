import sympy as s
x,y,w,r,a,b,k,t=s.symbols('x y w r a b k t')
f=lambda q:q**3+k*q
zp=-x-y
assert s.expand(f(r+x)+f(r+y)+f(r+zp)-3*f(r)-3*(x*y*zp+r*(x*x+y*y+zp*zp)))==0
Z=(5+3*t*t)/(1-t*t)
X=(t*t-t+4)/(1-t)
Y=(t*t+t+4)/(1+t)
assert s.cancel(X+Y-Z-3)==0
assert s.cancel((f(X)+f(Y)-f(Z)-6).subs(k,1))==0
for q in [X,Y,Z]:
    p,d=s.fraction(s.cancel(q))
    assert max(s.degree(p,t),s.degree(d,t))==2
for a in range(30):
    for b in range(30):
        u=a-b
        assert 2*b+a+max(2,2*u,3-u)==3*max(a,b+1)
assert all(d**3+d+6!=0 and (-d)**3-d+6!=0 for d in s.divisors(6))
print("constant-sum nodal parametrization, physical projection degrees and pole-degree formula checked")
