"""Constant-sum resultant discriminant and effective-prime-power pitch tests."""
from itertools import product
from math import gcd
from sympy import expand, symbols

a,b,z = symbols('a b z')
P=lambda t:a*t**3+b*t
assert expand((3*a*z*z+b)**2*(3*a*z*z+4*b)-4*b**3-27*a*P(z)**2)==0

cases=0
for p,j,alpha,beta,L in product((2,3,5,7),(1,2,3,4),(1,2,3),
                                  (-4,-1,0,2,3),(-9,-2,1,6,10)):
    if gcd(alpha,beta)!=1:
        continue
    delta=4*beta**3+27*alpha*L*L
    if delta==0:
        continue
    M=p**j
    out=[x for x in range(M) if (alpha*x**3+beta*x+L)%M==0]
    if alpha%p==0:
        assert len(out)<=1
    else:
        dep=0
        while delta%p==0:
            dep+=1
            delta//=p
        pitch=p**(j-dep) if j>2*dep else p**((j+2)//3)
        assert len({x%pitch for x in out})<=3
        assert pitch>=p**max(0,j-2*min(j,dep))
    cases+=1
print(f'Discriminant identity and {cases} exact prime-power pitch cases verified.')

# One actual irreducible five-anchor branch can contain more than one
# completion on the unique constant-pair-sum cubic graph.
from sympy import Poly
H=symbols('H')
U,L,c=13,610,1
Dc=L-(c+H)**3
assert Poly(Dc,H).is_irreducible
the_exception=H*H+2*c*H+2*Dc/(3*U)
resultants=[]
for u,v,w in ((2,11,9),(5,8,3)):
    assert len({u,v,c,w})==4 and u+v==U and u**3+v**3-w**3==L
    h0=u+v-c-w
    q0=u*u+v*v-c*c-w*w
    d0=L-c**3
    R=(u-c)*(u-w)*(v-c)*(v-w)
    Rc=q0-h0*h0-2*c*h0
    assert q0==the_exception.subs(H,h0)
    assert Rc==-2*(u-w)*(v-w)
    assert 3*U*Rc==2*Dc.subs(H,h0)
    Pc=(u-c)*(v-c)
    assert (3*U*R)==-Dc.subs(H,h0)*Pc
    resultants.append(R)
assert len(set(resultants))==2
print('Two real completions share the unique cubic constant-sum graph at irreducible level.')
