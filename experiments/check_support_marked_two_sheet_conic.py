import sympy as s
z,g,v,L,c,W=s.symbols('z g v L c W')
f=lambda x:x**3+c*x
h=f(z)-f(g)
X=(L*(z-g)+v)/2
Y=(L*(z-g)-v)/2
Q=4*(z*z+g*z+g*g+c)-L**3*(z-g)**2-4*c*L
assert s.expand(4*(f(X)+f(Y)-h)-(z-g)*(3*L*v*v-Q))==0
assert s.expand(s.discriminant(Q,z)-16*(L-1)*(3*g*g*(L*L+L+1)+c*(4-L**3)))==0
p=47;a,b,cc,d=1,17,2,6
f1=lambda x:x**3+x
u=f1(a)+f1(b)-f1(cc)-f1(d)
k=f1(a)+f1(b)-f1(cc)
gma=(-d)%p
lam=(a+b)*pow(cc+d,-1,p)%p
assert u==4700 and u%p==0 and u%(p*p) and k==4922
assert len({x%p for x in (a,b,cc,d)})==4
assert (gma,lam)==(41,14) and (lam**3-1)%p
assert s.discriminant(Q,z).subs({g:gma,L:lam,c:1})%p==3
assert (3*lam*(a-b)**2-Q.subs({z:cc,g:gma,L:lam,c:1}))%p==0
assert [i for i in range(p) if (f1(i)+k)%p==0]==[41]
assert [i for i in range(p) if (i**3-12*i**2+36*i+4+27*k*k)%p==0]==[22,40,44]
print("universal residual conic, discriminant and exact depth-one true fixture verified")
