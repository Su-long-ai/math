# Exact F17 native-same-score double-principal regression.
p = 17

def inv(a):
    return pow(a % p, -1, p)

def P(x):
    return x**3 % p

def Q(x,y):
    return (x*x+x*y+y*y) % p

def one_lambda(c):
    x,y=c
    j=(x-y)%p
    q=Q(x,y)
    assert j and q
    return q*inv(j)%p

def mu(c,d):
    x,y=c
    z,w=d
    num=((z-x)*Q(w,y)-(w-y)*Q(z,x))%p
    den=((z-x)*Q(z,x))%p
    assert num and den
    return num*inv(den)%p

def theta(c,d):
    x,y=c
    z,w=d
    j=(x-y)%p
    k=(z-w)%p
    qc=Q(x,y)
    qd=Q(z,w)
    first=((j*qd-k*qc)%p)*inv(j*qc)%p
    assert first
    return first*inv(mu(c,d))%p

def hol(a,b,ap,bp):
    vals=[
        theta(a,b),
        theta(bp,ap),
        theta(a,ap),
        theta(bp,b),
    ]
    return vals[0]*vals[1]%p*inv(vals[2]*vals[3])%p

def mu_cr(a,b,ap,bp):
    vals=[mu(a,b),mu(ap,bp),mu(a,ap),mu(b,bp)]
    return vals[0]*vals[1]%p*inv(vals[2]*vals[3])%p, vals

a0,a1,a2,a3=6,11,8,1
e02=(10,13)
e13=(7,16)
e03=(14,4)
e12=(15,5)

roots=[a0,a1,a2,a3,*e02,*e13,*e03,*e12]
assert len(set(roots))==12

v=[(P(a)-P(a0))%p for a in (a0,a1,a2,a3)]
assert v == [0,10,7,6]

c02=(a0,a2)
c13=(a1,a3)
c03=(a0,a3)
c12=(a1,a2)

for c,e in ((c02,e02),(c13,e13),(c03,e03),(c12,e12)):
    assert (P(c[1])-P(c[0]))%p == (P(e[1])-P(e[0]))%p

q1=(c02,e02,c13,e13)
q2=(c03,e03,c12,e12)

assert hol(*q1)==1
assert hol(*q2)==1

l1=[one_lambda(c) for c in q1]
l2=[one_lambda(c) for c in q2]
assert l1 == [11,3,15,16]
assert l2 == [12,3,6,7]
assert len(set(l1))==4
assert len(set(l2))==4

m1,mus1=mu_cr(*q1)
m2,mus2=mu_cr(*q2)
assert m1==9 and m1!=1
assert m2==11 and m2!=1

print({
    "p":p,
    "vertex_potentials":v,
    "same_score_native_transitions":True,
    "twelve_distinct_roots":True,
    "holonomies":[hol(*q1),hol(*q2)],
    "lambdas":[l1,l2],
    "mu_cross_ratios":[m1,m2],
    "mu_factors":[mus1,mus2],
})
