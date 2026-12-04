# Exact finite-field double-principal native-B09 regression.
p = 17

def inv(a):
    return pow(a % p, -1, p)

def P(x):
    return x**3 % p

def Q(x, y):
    return (x*x + x*y + y*y) % p

def lam(ch):
    x, y = ch
    j = (x-y) % p
    q = Q(x,y)
    assert j != 0 and q != 0
    return q * inv(j) % p

def theta(c, d):
    x, y = c
    z, w = d
    j = (x-y) % p
    k = (z-w) % p
    qc = Q(x,y)
    qd = Q(z,w)

    lam1 = ((j*qd-k*qc) % p) * inv(j*qc) % p

    num = ((z-x)*Q(w,y) - (w-y)*Q(z,x)) % p
    den = ((z-x)*Q(z,x)) % p
    assert lam1 != 0 and num != 0 and den != 0

    mu = num * inv(den) % p
    return lam1 * inv(mu) % p

def hol(a,b,ap,bp):
    vals = [
        theta(a,b),
        theta(bp,ap),
        theta(a,ap),
        theta(bp,b),
    ]
    assert all(v != 0 for v in vals)
    return vals[0]*vals[1] % p * inv(vals[2]*vals[3]) % p

a0,a1,a2,a3 = 12,0,5,3
e01=(12,0)
e23=(5,3)
e02=(15,16)
e13=(4,1)
e03=(10,2)
e12=(8,7)

all_roots = [
    *e01,*e23,*e02,*e13,*e03,*e12
]
assert len(set(x % p for x in all_roots)) == 12

v=[0,6,7,11]
edges=[
    ((0,1),e01),
    ((0,2),e02),
    ((0,3),e03),
    ((1,2),e12),
    ((1,3),e13),
    ((2,3),e23),
]
for (i,j),(x,y) in edges:
    assert (P(y)-P(x)) % p == (v[j]-v[i]) % p

c02=(a0,a2)
c13=(a1,a3)
c03=(a0,a3)
c12=(a1,a2)

assert hol(c02,e02,c13,e13) == 1
assert hol(c03,e03,c12,e12) == 1

def check_side_generic(a,b,ap,bp):
    ls=[lam(x) for x in (a,b,ap,bp)]
    diffs=[
        ls[1]-ls[0],
        ls[3]-ls[2],
        ls[2]-ls[0],
        ls[3]-ls[1],
    ]
    assert all(d % p != 0 for d in diffs)
    return ls,[d%p for d in diffs]

l1,d1=check_side_generic(c02,e02,c13,e13)
l2,d2=check_side_generic(c03,e03,c12,e12)

assert l1 == [6,10,14,7]
assert l2 == [4,7,12,16]

print({
    "p":p,
    "vertex_potentials":v,
    "matching0_roots":[a0,a1,a2,a3],
    "first_holonomy":1,
    "second_holonomy":1,
    "first_lambdas":l1,
    "first_side_differences":d1,
    "second_lambdas":l2,
    "second_side_differences":d2,
    "twelve_distinct_root_residues":True,
})
