# Properness regression for the cyclic-integrability selector.
# Exhaustive over F_17, P(x)=x^3.

p=17

def inv(a):
    return pow(a % p, -1, p)

def P(x):
    return x**3 % p

def Q(x,y):
    return (x*x+x*y+y*y) % p

def score(c):
    x,y=c
    return (P(x)-P(y)) % p

def theta(c,d):
    x,y=c
    z,w=d
    j=(x-y)%p
    k=(z-w)%p
    qc=Q(x,y)
    qd=Q(z,w)
    if 0 in (j,k,qc,qd):
        return None

    first_num=(j*qd-k*qc)%p
    first_den=(j*qc)%p

    mu_num=((z-x)*Q(w,y)-(w-y)*Q(z,x))%p
    mu_den=((z-x)*Q(z,x))%p

    if 0 in (first_num,first_den,mu_num,mu_den):
        return None

    mu=mu_num*inv(mu_den)%p
    if mu==0:
        return None

    return first_num*inv(first_den)%p*inv(mu)%p

def varphi(c,d):
    th=theta(c,d)
    if th is None or score(c)==0:
        return None
    return score(c)*th%p

def principal(ref,cand):
    a,b=ref
    c,d=cand
    vals=(varphi(a,b),varphi(c,d),varphi(a,c),varphi(b,d))
    if any(v in (None,0) for v in vals):
        return False
    return vals[0]*vals[1]%p == vals[2]*vals[3]%p

ref1=((7,15),(4,1))
ref2=((8,13),(16,0))

assert [score(c) for c in ref1] == [11,12]
assert [score(c) for c in ref2] == [15,16]
assert (score(ref1[1])-score(ref1[0]))%p == 1
assert (score(ref2[1])-score(ref2[0]))%p == 1
assert varphi(*ref1)==6
assert varphi(*ref2)==12

roots=[*ref1[0],*ref1[1],*ref2[0],*ref2[1]]
assert len(set(roots))==8

chords=[
    (x,y)
    for x in range(p)
    for y in range(p)
    if x!=y and score((x,y))!=0
]

n1=n2=n12=0
for c in chords:
    for d in chords:
        if (score(d)-score(c))%p != 1:
            continue
        if varphi(c,d) is None:
            continue
        a=principal(ref1,(c,d))
        b=principal(ref2,(c,d))
        n1 += int(a)
        n2 += int(b)
        n12 += int(a and b)

assert n1==174
assert n2==160
assert n12==0

print({
    "p":p,
    "increment":1,
    "ref1_scores":[11,12],
    "ref2_scores":[15,16],
    "ref_score_translation":4,
    "principal_neighbours_ref1":n1,
    "principal_neighbours_ref2":n2,
    "common_principal_neighbours":n12,
    "eight_reference_roots_distinct":True,
})
