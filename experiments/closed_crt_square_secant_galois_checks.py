"""Exact public, diagonal secant and low-degree-direction certificates."""
import sympy as sp

S = (243, 1600, 484, 1587)
e = (1, 1, -1, -1)
D = 2 * 3 * 9 * 40 * 22 * 23
assert sum(k * a**3 for k, a in zip(e, S)) == 0
assert not {2*S[0], S[0]+S[1], 2*S[1]} & {
    2*S[2], S[2]+S[3], 2*S[3]}
assert not {2*S[0]**2, S[0]**2+S[1]**2, 2*S[1]**2} & {
    2*S[2]**2, S[2]**2+S[3]**2, 2*S[3]**2}

def W(A, B, ell):
    a = A[0]*B[0]*pow(3,-1,ell)
    b = A[1]*B[1]
    c = A[0]*B[1]
    d = A[1]*B[0]
    return tuple(v % ell for v in ((a+b)*(D//18),
                 (d-c)*(D//80), (c+d)*(D//44), (b-a)*(D//46)))

w7 = W((1,1),(1,2),7)
assert w7 == (0,2,5,1)
assert ((S[0]+w7[0])**3+(S[1]+w7[1])**3
        +(S[0]-w7[0])**3)%7 == 4
assert 4 not in {j**3 % 7 for j in range(7)}

ell = 29
w = W((12,6),(16,8),ell)
assert w == (24,0,27,1)
assert sum(k*a*b*b for k,a,b in zip(e,S,w))%ell == 0
X = tuple((22*a+b)%ell for a,b in zip(S,w))
Y = tuple((22*a-b)%ell for a,b in zip(S,w))
XX = Y[2:]+Y[:2]
d = sum(k*a**3 for k,a in zip(e,X))%ell
assert d==28 == sum(k*a**3 for k,a in zip(e,XX))%ell
L = (sum(k*a*a*b for k,a,b in zip(e,X,XX))-d)%ell
Q = (sum(k*a*b*b for k,a,b in zip(e,X,XX))-d)%ell
assert (L,Q)==(26,17)
RR = tuple((Q*a-L*b)*pow(Q-L,-1,ell)%ell for a,b in zip(X,XX))
assert (X,XX,RR)==((5,23,3,28),(7,26,15,23),(14,22,28,20))

U,V=sp.symbols("U V")
def direction_forms(x,v1,v2,v3):
    a,b,c,d=x
    v4=(a*a*v1+b*b*v2-c*c*v3)*pow(d*d,-1,ell)
    return (a*v1*v1+b*v2*v2-c*v3*v3-d*v4*v4,
            v1**3+v2**3-v3**3-v4**3)

for point in (X,XX,RR):
    f,g=direction_forms(point,1,U,V)
    f=sp.Poly(f,U,V,modulus=ell).as_expr()
    g=sp.Poly(g,U,V,modulus=ell).as_expr()
    R=sp.Poly(sp.resultant(f,g,V),U,modulus=ell)
    assert R.degree()==6 and R.is_irreducible
    f,g=direction_forms(point,0,1,V)
    G=sp.gcd(sp.Poly(f,V,modulus=ell),sp.Poly(g,V,modulus=ell))
    assert G.degree() == 0
    f,g=direction_forms(point,0,0,1)
    assert f%ell or g%ell

print("Verified both mod-29 endpoint certificates, the secant third certificate, and the mod-7 noncube.")
