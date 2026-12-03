#!/usr/bin/env python3
"""Exact regression for C02 CP94-A outer-record conormal theorem."""

import sympy as sp

k = sp.symbols("k")
A, q1, q2 = sp.symbols("A q1 q2")

def P(u):
    return u**3 + k*u

def Q(a,b):
    return a*a + a*b + b*b + k

def zeta(x,y,z,v):
    j=x-y
    return sp.cancel((P(x)-P(y)-P(z)+P(z-v))*v/(j-v))

def theta(x,y,z,v):
    j=x-y
    lam=Q(z,z-v)/Q(x,y)-v/j
    mu=Q(z-v,y)/Q(z,x)-(z-v-y)/(z-x)
    return sp.cancel(lam/mu)

# Fixed center source ports c1=(5,3), c2=(5,2).
X = sp.Integer(5)
y1 = sp.Integer(3)
y2 = sp.Integer(2)

C = sp.expand(P(A-q1)+P(A-q2))
Phi = [
    C,
    zeta(X,y1,A,q1),
    theta(X,y1,A,q1),
    zeta(X,y2,A,q2),
    theta(X,y2,A,q2),
]
vars_ = [A,q1,q2]

def jac_at(state, kval=None):
    subs={A:state[0],q1:state[1],q2:state[2]}
    if kval is not None:
        subs[k]=kval
    return sp.Matrix([
        [sp.diff(f,v).subs(subs) for v in vars_]
        for f in Phi
    ])

def hessian_components_at(state, kval=None):
    subs={A:state[0],q1:state[1],q2:state[2]}
    if kval is not None:
        subs[k]=kval
    return [
        sp.Matrix(3,3,lambda i,j:
            sp.diff(f,vars_[i],vars_[j]).subs(subs))
        for f in Phi
    ]

state=(11,4,5)
J=jac_at(state)
assert J.rank()==3
normals=J.T.nullspace()
assert len(normals)==2
Hc=hessian_components_at(state)

nums=[]
dens=[]
for lam in normals:
    H=sum((lam[i]*Hc[i] for i in range(5)),sp.zeros(3))
    det=sp.cancel(H.det())
    num,den=sp.fraction(det)
    nums.append(sp.Poly(sp.factor(num),k))
    dens.append(sp.factor(den))

assert nums[0].degree()==12
assert nums[1].degree()==18
assert sp.gcd(nums[0],nums[1]).degree()==0

Q4=k**4-42*k**3-76816*k**2+26635242*k-820953585
assert not sp.ground_roots(Q4,k)

# At k=246,-39 the first chart is live and first Hessian numerator is nonzero.
assert nums[0].eval(246)!=0
assert nums[0].eval(-39)!=0

# Alternate outer state handles the two common rational denominator values.
alt=(9,3,4)
expected={
    165:sp.Rational(-81512010832415725058109,211676423145800),
    -108:sp.Rational(660562921579007463782738025624,165296098145952656767),
}

for kval,target in expected.items():
    Jn=jac_at(alt,kval)
    assert Jn.rank()==3
    ns=Jn.T.nullspace()
    Hca=hessian_components_at(alt,kval)
    vals=[]
    for lam in ns:
        H=sum((lam[i]*Hca[i] for i in range(5)),sp.zeros(3))
        vals.append(sp.factor(H.det()))
    assert any(v==target for v in vals)

print("PASS: outer-record conormal witness and rational-kappa patch verified")
