"""Exact noncritical norm and both exceptional simple q-square branches."""
import sympy as s

x,v,r,k,q,a,b,C=s.symbols("x v r k q a b C")
f=lambda z: z**3+k*z
F2=x*x+x*r+r*r+k
assert s.expand(f(x)-f(r)-(x-r)*F2)==0
assert s.expand(F2.subs(x,r)-(3*r*r+k))==0
assert s.expand((2*x+r)**2-4*F2+3*r*r+4*k)==0
K=4*C+q**4*b**3+4*k*b
P=4*q**4*a**3+12*q*q*v*a*a+(12*v*v+4*k)*a-K
assert s.expand(q*q*P+q*q*K-4*(f(v+q*q*a)-f(v)))==0
assert s.factor((f(x)-f(r)).subs(k,-3*r*r))==(x-r)**2*(x+2*r)
assert s.factor((f(x)-f(r)).subs(k,-3*r*r/4))==((x-r)*(2*x+r)**2)/4
for pp in (5,7,11,13):
    for r0 in (2,4,6,8):
        if r0%pp==0:
            continue
        for k0,x0,other in ((-3*r0*r0,-2*r0,lambda z:z-r0),
                            (-3*r0*r0//4,r0,lambda z:z+r0//2)):
            f0=lambda z: z**3+k0*z
            for v0 in range(pp*pp):
                if (f0(v0)-f0(r0))%(pp*pp)==0 and (3*v0*v0+k0)%pp:
                    assert (v0-x0)%(pp*pp)==0
                    assert other(v0)%pp
            for b0,m in ((1,3),(3,5),(-2,4),(-6,5)):
                head=3*b0*m*m
                u0=x0+pp*pp*head
                T0=2*m*other(u0)
                assert 3*b0*pp*pp*T0*T0==4*(f0(u0)-f0(r0))

H=q**4*(b*b+b*a+a*a)+4*k
assert s.expand((q**4*b**3+4*k*b)-(q**4*a**3+4*k*a)-(b-a)*H)==0
print("full depressed-cubic reducible columns, both exceptional q^2 branches: PASS")


for k0, zz, aa, bb in (
   (-12,(4052,3954),(1037228,1662),(21782138,21781354)),
   (-3,(18224,16901),(39875810,1864),(1116531185,1116514231))):
    zA,zB=zz
    u,v=aa
    U,V=bb
    pp,qq,rr=5,7,2
    f0=lambda x:x**3+k0*x
    D=f0(zB)-f0(zA)
    assert len(set(zz+aa+bb)) == 6 and min(zz+aa+bb)>0
    assert f0(u)-f0(v)-f0(U)+f0(V)==D!=0
    assert all(z%(qq*qq)==0 and z%(qq**3) for z in (zB-zA,u-v,U-V))
    ders={(3*z*z+k0)%qq for z in (zA,v,V)}
    assert len(ders)==3 and 0 not in ders
    assert all(z%pp==0 for z in (zA-v,zB-V,u-U))
    h1,h2=u-v,U-V
    N=4*D-(h1**3+4*k0*h1)+(h2**3+4*k0*h2)
    assert N==3*h1*(u+v)**2-3*h2*(U+V)**2!=0
    B=h2//(qq*qq)
    KB=4*D//(qq*qq)+qq**4*B**3+4*k0*B
    assert KB and 4*(f0(rr)-f0(v))==qq*qq*KB
    assert (k0==-12 and 3*rr*rr+k0==0) or (k0==-3 and 3*rr*rr+4*k0==0)
print("genuine general-cubic exceptional native six-root fixtures: PASS")
