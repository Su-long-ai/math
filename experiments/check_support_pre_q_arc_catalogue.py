from fractions import Fraction as F

import sympy as sy

W,X,Y=sy.symbols('W X Y')
kap=1
# Two genuine alternating native records of the shared non-pure fixture.
edges=((79,25,52,87),(25,167,168,39))
tau=40462
def vals(e):
    w,v,a,b=e; h=v-w
    alpha,L=F(a-b,h),F(b-w,h)
    A1=(alpha+L)**2-L**2-1
    A2=(alpha+L)**3-L**3-1
    return alpha,L,A1,A2
def nr(z):
    z=F(z)
    return sy.Rational(z.numerator,z.denominator)
def lev(e):
    w,v,a,b=e
    f=lambda x:x**3+kap*x
    return f(a)-f(b)-f(v)+f(w)
assert [lev(e) for e in edges]==[-tau,tau]
def polynomial(e,A,B):
    alpha,L,A1,A2=map(nr,vals(e))
    h=B-A
    return sy.expand(A2*h**3+3*A1*A*h*h+(3*A*A+kap)*(alpha-1)*h-lev(e))
F1=polynomial(edges[0],W,X)/nr(vals(edges[0])[3])
F2=polynomial(edges[1],X,Y)/nr(vals(edges[1])[3])
assert sy.Poly(F1,X).is_monic and sy.Poly(F2,Y).is_monic

# Symbolic Newton traces and exact degree bounds for one-step pole code.
def pows(poly,x,k):
    co=sy.Poly(poly,x).all_coeffs()
    d=len(co)-1
    assert co[0]==1
    out=[sy.Integer(d)]
    for l in range(1,k+1):
        s=-sum(co[j]*out[l-j] for j in range(1,min(l-1,d)+1))
        if l<=d:s-=l*co[l]
        out.append(sy.expand(s))
    return out
P=pows(F1,X,4)
Bs=sy.Matrix([sy.expand(P[i+1]-W*P[i]) for i in range(3)])
assert all(sy.Poly(b,W).degree()<=i+1 for i,b in enumerate(Bs))
V=sy.Matrix(3,3,lambda i,j:P[i+j])
assert (V*sy.Matrix([-W,1,0])-Bs).applyfunc(sy.expand)==sy.zeros(3,1)
assert V.det()!=0
print('symbolic trace pole-degree and exact power-basis reconstruction')

# A finite-field specialization of the TWO-step monic algebra. It tests
# reconstruction of the intermediate edge in the endpoint basis, not
# absolute irreducibility of every characteristic-zero arc.
q=1013
def residue(z):
    x=F(z)
    return x.numerator*pow(x.denominator,-1,q)%q
def mod(A):
    return A.applyfunc(lambda x:int(x)%q)
Id=sy.eye(9)
def idx(i,j):return 3*j+i
for w0 in (79,1,2,7,13,25,53):
    C1=[residue(v) for v in sy.Poly(F1.subs(W,w0),X).all_coeffs()]
    F1m=sy.Poly(sum(c*X**(3-i) for i,c in enumerate(C1)),X,modulus=q)
    def remx(poly):
        sy0=sy.Poly(poly,X)
        f=sy.Poly(sum(residue(c)*X**m[0] for m,c in sy0.terms()),X,modulus=q)
        return f.rem(F1m)
    CMX=sy.zeros(9);CMY=sy.zeros(9)
    coeff=sy.Poly(F2,Y).all_coeffs()[1:]
    for i in range(3):
        for j in range(3):
            cc=idx(i,j)
            for a in range(3):
                CMX[idx(a,j),cc]=int(remx(X**(i+1)).nth(a))%q
            if j<2:CMY[idx(i,j+1),cc]=1
            else:
                for r,C0 in enumerate(coeff):
                    pp=remx(-C0*X**i)
                    for a in range(3):
                        CMY[idx(a,2-r),cc]=int(pp.nth(a))%q
    powers=[Id]
    for _ in range(16):powers.append(mod(powers[-1]*CMY))
    G=sy.Matrix(9,9,lambda i,j:powers[i+j].trace()%q)
    if G.det()%q==0:continue
    hm=mod(CMX-w0*Id)
    B=sy.Matrix([(hm*powers[i]).trace()%q for i in range(9)])
    coeff=mod(G.inv_mod(q)*B)
    out=mod(sum((int(coeff[i])*powers[i] for i in range(9)),sy.zeros(9)))
    assert out==hm and G.det()%q!=0
    break
else:
    raise AssertionError("no separable full endpoint fibre in regression")
print('two-step actual switch trace reconstruction mod',q,'at W=',w0)

# The constant pre-q non-pure source catalogue of a real edge:
# all its exact candidate shapes are found by the decoded quadratic.
e=edges[0]
a,L,A1,A2=map(nr,vals(e));u=a-1
C,D=sy.cancel(A1/u**2),sy.cancel(A2/u**3)
v=sy.symbols('v')
J=(1+3*C*C-4*D)*v*v+4*(1-D)*v+6*(1+C)
assert J.subs(v,u)==0
candidates=sy.solve(J,v)
fits=0
for b in candidates:
    assert b.is_Rational
    a2=b+1
    if b==0 or a2==0:continue
    l2=sy.cancel((C*b*b+1-a2*a2)/(2*a2))
    A12=sy.expand((a2+l2)**2-l2*l2-1)
    A22=sy.expand((a2+l2)**3-l2**3-1)
    assert A12==C*b*b and A22==D*b**3
    h=X-W
    newh=sy.cancel(u/b)*h
    new=A22*newh**3+3*A12*W*newh**2+(3*W*W+kap)*b*newh-lev(e)
    assert sy.expand(new-polynomial(e,W,X))==0
    fits+=1
assert fits>=1
print('non-pure exact source isomorphism catalogue, candidates',fits)

# True q color retained as the actual score from the same real record.
w,y,_,_=e
ae=w**3+kap*w-y**3-kap*y
R1=X**3+kap*X-W**3-kap*W+ae
Q=sy.resultant(R1,polynomial(e,W,X),X)
assert Q!=0 and Q.subs(W,w)==0
assert any(Q.subs(W,i)!=0 for i in range(1,10))
print('genuine absolute q-row resultant nonzero, degree',sy.Poly(Q,W).degree())

# The first physical edge branch locus lies in the full endpoint
# discriminant, including any extraneous endpoint-collision values.
endpoint=sy.resultant(F1,F2,X)
assert sy.Poly(endpoint,Y).degree()==9 and sy.Poly(endpoint,Y).is_monic
d1=sy.Poly(sy.discriminant(F1,X),W).monic()
assert d1.degree()==6 and d1.gcd(d1.diff()).degree()==0
darc=sy.Poly(sy.discriminant(endpoint,Y),W)
assert not darc.is_zero and darc.rem(d1).is_zero
def to_mod_w(f):
    return sy.Poly.from_dict({m:residue(z) for m,z in f.terms()}, W, modulus=q)
d1m,darcm=to_mod_w(d1),to_mod_w(darc)
assert d1m.degree()==6 and darcm.degree()==darc.degree() and darcm.rem(d1m).is_zero
# A strict subset of the needed branch support cannot pass the test.
dummy=sy.Poly(W,W,modulus=q)
assert not (dummy**6).rem(d1m).is_zero
print('exact/modular branch-support divisibility, first/full degrees',d1.degree(),darc.degree())
