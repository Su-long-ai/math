"""A genus-one affine chart with two genuinely nonrational points at infinity.
Verifies the divisor used in the translated-halving argument at P0=O."""
from sympy import symbols, Poly, diff, gcd, factor, primerange
from collections import Counter
x = symbols('x')
cases=[(-1,1,2),(2,1,2),(1,3,4)]
tot=Counter()
for a,b,c in cases:
    f=x**3+a*x+b
    assert 4*a**3+27*b*b
    v=int(f.subs(x,c)); assert v>0 and __import__('math').isqrt(v)**2!=v
    D=(x*x-a)**2-8*b*x-4*c*f
    assert gcd(Poly(D,x),Poly(f,x)).degree()==0
    assert gcd(Poly(D,x),Poly(diff(D,x),x)).degree()==0
    # Pullback x(2R)-c=D/(2y)^2, four distinct x roots, both y signs.
    assert ((3*x*x+a)**2-4*f*(2*x+c)-D).expand()==0
    for p in primerange(5,160):
        if (2*(4*a**3+27*b*b)*v)%p==0: continue
        for X in range(p):
            fX=(X**3+a*X+b)%p
            N=((X*X-a)**2-8*b*X-4*c*fX)%p
            for Y in range(p):
                if Y*Y%p!=fX:continue
                if Y==0: # [2]R=O is a genuine integral point of this affine model, with u=v'=0.
                    assert N!=0;tot['torsion_ok']+=1; continue
                sl=(3*X*X+a)*pow(2*Y,-1,p)%p
                X2=(sl*sl-2*X)%p;Y2=(sl*(X-X2)-Y)%p
                assert (X2-c)*4*Y*Y%p==N
                if X2==c:assert N==0;tot['boundary_hit']+=1;continue
                u=pow(X2-c,-1,p); V=Y2*u*u%p
                assert V*V%p==((c*u+1)**3*u+a*(c*u+1)*u**3+b*u**4)%p
                assert N!=0;tot['integral_prime_unit']+=1
assert min(tot.values())>10
print(dict(tot))
