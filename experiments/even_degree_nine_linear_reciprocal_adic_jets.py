"""Exact 2-jet stability at the unique integral ramified reduction."""
import sympy as s

x,h,a,b,k,i,j,e,L,Q,M,n,B=s.symbols("x h a b k i j e L Q M n B")
# i, j, e stand for l, q, K in the normalized model.
R,T=x**3-3*k*x-h,a*x*x+b*x-2*a*k
P=s.Poly(((x+i)**3+e)*R**2+3*(x+i)**2*R*T+3*(x+i)*T**2+s.div(T**3,R,x)[0],x)
Q0=x*x+j*x+a-2*k+1+(j-i)*j
J0=x**3+i*x*x+(a-2*k+1)*x
J=J0+(P.nth(6)-s.Poly(J0**3-3*Q0**2*J0+2*Q0**3,x).nth(6))/3
F=s.Poly(P.as_expr()-J**3+3*Q0**2*J-2*Q0**3,x)
assert F.degree()==5
v=(a,b,k,h,L,Q,M)
polys=[s.Poly(F.nth(r).subs({i:1+L,j:1+Q,e:2+M}).expand(),*v)
       for r in range(5,-1,-1)]
origin={t:0 for t in v}
assert all(f.as_expr().subs(origin)==0 for f in polys)
top=s.Matrix([p.as_expr() for p in polys[:3]])
Jac=top.jacobian([a,b,k]).subs(origin)
d=s.factorint(abs(Jac.det()))
assert all(p in [2,3] for p in d)
assert all(p.as_expr().diff(t).subs(origin)==0 for p in polys[3:] for t in v)
lin=s.Matrix([h/6+L+Q/2+M/6,-h/6+L-Q/2-M/6,-h/4-L/2+Q/4-M/4])
subst={a:n*lin[0],b:n*lin[1],k:n*lin[2],h:n*h,L:n*L,Q:n*Q,M:n*M}

def tay(f,r,ss):
    ft=sum(c*s.prod(t**i for t,i in zip(v,ms)) for ms,c in f.terms() if sum(ms)<=r)
    return ft.subs(ss,simultaneous=True).expand().coeff(n,r)

assert all(tay(f,1,subst)==0 for f in polys[:3])
qu=-Jac.inv()*s.Matrix([tay(f,2,subst) for f in polys[:3]])
su2={**subst,a:subst[a]+n*n*qu[0],b:subst[b]+n*n*qu[1],k:subst[k]+n*n*qu[2]}
assert all(s.expand(tay(f,2,su2))==0 for f in polys[:3])
assert s.expand(tay(polys[3],2,su2)-9*lin[1]**2/4)==0
assert s.expand(tay(polys[4],2,su2))==0
assert s.expand((tay(polys[3],3,su2)-3*L*L*(6*L-3*Q+h)).subs(M,6*L-3*Q-h))==0
assert s.expand((tay(polys[4],3,su2)-9*L*L*h).subs(M,6*L-3*Q-h))==0
assert s.expand(lin[0]+lin[1]-2*L)==0
assert s.expand(lin[2]-(Q-2*L+s.Rational(3,2)*lin[1]))==0
print("Integral affine reciprocal ramified jet checks passed")
