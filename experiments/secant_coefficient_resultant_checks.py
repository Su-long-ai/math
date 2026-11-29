"""Regression checks, not a substitute for the proofs in algebraic-secant-coefficient-cuts.md."""
import itertools
import math
import sympy as s

X, Y, Z, d, sh, S, B0, C0, b, c = s.symbols("X Y Z d sh S B0 C0 b c")
a, q, r, t = s.symbols("a q r t")
bvar, cvar = s.symbols("B C")
eps = (1, 1, -1, -1)
poly = lambda x: a*x**3 + q*x**2 + r*x + t
assert s.expand(
    poly(X+sh*d) - poly(X)
    - sh*d*(3*a*X**2+2*q*X+r)
    - sh**2*d**2*(3*a*X+q) - sh**3*a*d**3
) == 0
for signs in itertools.product((-1, 1), repeat=2):
    e1, e2 = signs
    L, M, V, W = s.symbols("L M V W")
    outer = lambda u, v: s.Matrix([[u**2, u*v], [u*v, v**2]])
    mat = e1*V*outer(L,V) + e2*W*outer(M,W)
    assert s.expand(mat.det() - e1*e2*V*W*(L*W-M*V)**2) == 0
Q_matrix = s.Matrix([[3,s.Rational(3,2),0],[s.Rational(3,2),1,S/2],[0,S/2,0]])
assert Q_matrix.det() == -3*S**2/4
Y0 = s.Poly(Y**3-X**3+S, Y)
inc = [s.Poly(s.expand(X*(Y-X)**2),Y).rem(Y0),
       s.Poly(s.expand((Y-X)**3),Y).rem(Y0)]
assert s.Matrix([[p.nth(i) for p in inc] for i in (1,2)]).det() == 3*X**3

def find_rows(P, lim=16):
    seen = {}
    for p, q_ in itertools.combinations(range(1,lim+1),2):
        for r_, s_ in itertools.combinations(range(1,lim+1),2):
            x=(p,q_,r_,s_)
            if len(set(x))<4:
                continue
            v=sum(e*P(xx) for e,xx in zip(eps,x))
            if v and v in seen and set(x).isdisjoint(seen[v]):
                return seen[v], x
            seen.setdefault(v,x)
    raise ValueError("no witness in box")

for coefs, rows in [
    ((1,0,0,0), ((1,2,3,4),(8,12,5,13))),
    ((2,-5,7,11), find_rows(lambda x: 2*x**3-5*x**2+7*x+11, 25)),
]:
    a0,q0,r0,t0 = coefs
    P = lambda x: a0*x**3+q0*x**2+r0*x+t0
    x,y=rows
    ss, bb, cc = [tuple(e*f(xx,yy) for e,xx,yy in zip(eps,x,y)) for f in [
        lambda xx,yy:P(yy)-P(xx),
        lambda xx,yy:(3*a0*xx+q0)*(yy-xx)**2,
        lambda xx,yy:(yy-xx)**3,
    ]]
    assert sum(ss)==0 and len(set(x+y))==8
    F=(bvar-sum(bb))+(cvar-sum(cc))**2
    S0,B00,C00=map(lambda arr:sum(arr[:2]),(ss,bb,cc))
    assert F.subs({bvar:B00,cvar:C00})!=0
    XX=x[2]
    hh=s.expand(F.subs({bvar:B00+eps[2]*(3*a0*XX+q0)*(Y-XX)**2,
                         cvar:C00+eps[2]*(Y-XX)**3}))
    gg=S0+eps[2]*(P(Y)-P(XX))
    dd=y[3]-x[3]
    rr=s.resultant(gg,hh,Y)
    assert rr and rr%dd==0
    G=gg+eps[3]*(P(Z+dd)-P(Z))
    H=F.subs({bvar:B00+eps[2]*(3*a0*XX+q0)*(Y-XX)**2
                          +eps[3]*(3*a0*Z+q0)*dd**2,
                 cvar:C00+eps[2]*(Y-XX)**3+eps[3]*dd**3})
    assert G.subs({Y:y[2],Z:x[3]})==H.subs({Y:y[2],Z:x[3]})==0
    assert s.Poly(G,Y,Z).gcd(s.Poly(H,Y,Z)).total_degree()==0
    print(coefs, rows, f"target coefficients={(sum(bb),sum(cc))}", f"signed d={dd}")

# Exact tangent completion has degree six even after clearing denominators.
U0,V0 = s.symbols("U0 V0")
HH=U0+X**2*(Y-X)
JJ=V0-(Y-X)**2*(2*X+Y)
T=9*d**3*HH+(JJ-d**3)**2
assert s.Poly(T,Y).degree()==6 and s.Poly(T,Y).LC()==1
print("secant coefficient, determinant, adaptive affine matrix and exact completion checks passed")

# Two observable pairs generically give four independent ordinary/secant coefficients.
d1,d2,x1,x2=s.symbols("d1 d2 x1 x2")
inv=[d1+d2,d1**3+d2**3,2*x1*d1+d1**2+2*x2*d2+d2**2,
     (3*a*x1+q)*d1**2+(3*a*x2+q)*d2**2]
jdet=s.factor(s.Matrix(inv).jacobian([d1,d2,x1,x2]).det())
assert s.expand(jdet-18*a*d1*d2*(d2**2-d1**2)*(d2-d1))==0

# A four-root-adaptive nonlinear relation with both lengths varying.
# Choose a curve through one actual collision only to check the two-list algebra.
for coefs, rows in [((1,0,0,0), ((1,2,3,4),(8,12,5,13))),
                    ((2,-5,7,11), find_rows(lambda x:2*x**3-5*x**2+7*x+11,25))]:
    aa,bb,cc,tt=coefs
    P=lambda x:aa*x**3+bb*x**2+cc*x+tt
    x,y=rows
    w0,dd=y[2]-x[2],y[3]-x[3]
    F=(Z-dd)+(Y-w0)**2
    S0=sum(eps[i]*(P(y[i])-P(x[i])) for i in (0,1))
    G=S0+eps[2]*(P(x[2]+Y)-P(x[2]))
    R=s.resultant(G,F.subs(Z,0),Y)
    assert R!=0 and R%dd==0 and F.subs({Y:w0,Z:dd})==0

# On the fake cusp, the single-chord norm conic restricts to w³ f(w).
W, U=s.symbols("W U")
fake=3*X**2*W**4+3*X*W**5+W**6+U*W**3
assert s.expand(fake-W**3*(U+3*X**2*W+3*X*W**2+W**3))==0

# Formal moving-Möbius exceptional quadratic used in the independent note.
q_,s_=s.symbols("q_ s_")
L=-Y+3*X-q_
B=(1-q_/X)*Y+s_
disc=s.expand(s.discriminant(L**2+4*X*(B-L),Y))
assert s.expand(disc-16*X*(X-s_))==0
print("joint coefficient dominance, adaptive length resultant, fake cusp and Möbius checks passed")
