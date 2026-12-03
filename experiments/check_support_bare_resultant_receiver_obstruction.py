#!/usr/bin/env python3
"""Three exact receiver checks for the literal bare resultant sign."""
from collections import Counter
from math import prod


def f(x, k):
    return x**3+k*x


def chi(z, p):
    if z % p == 0:
        return 0
    return 1 if pow(z % p, (p-1)//2, p) == 1 else -1


def unit(p, x):
    assert x % p
    return pow(x, -1, p)


def bare(U, V):
    return prod(x-y for x in U for y in V)


def score(row, k):
    return sum(f(x,k) for x in row[:2])-sum(f(x,k) for x in row[2:])


def signed_private(roots, p, k):
    def reps(xs):
        return [min(x%p,-x%p) for x in xs]
    for vals in (reps(roots),reps(f(x,k) for x in roots)):
        assert 0 not in vals and len(set(vals))==len(vals)


def theta(x,y,a,v,p,k):
    j=x-y; q=a-v; r=a-x; s=v-y; h=j-q
    G=f(x,k)-f(y,k); D=f(a,k)-f(v,k)
    U=f(a,k)-f(x,k); V=f(v,k)-f(y,k)
    for z in (j,q,r,s,h,G,D,G-D,U,V):
        assert z%p
    alpha=(D*unit(p,q*q)-G*unit(p,j*j))%p
    beta=(V*unit(p,s*s)-U*unit(p,r*r))%p
    assert alpha and beta
    out=U*j*q*alpha*unit(p,G*r*s*beta)%p
    sec=lambda X,Y:X*X+X*Y+Y*Y+k
    A=j*sec(a,v)-q*sec(x,y)
    B=r*sec(v,y)-s*sec(a,x)
    active=bare((x,y),(a,v))
    assert (r*s*(A+B)-h*active)==0
    assert out==U*A*unit(p,G*B)%p
    assert (r*s*B*(U+G*out)-h*active*U)%p==0
    return out


def full_ports(r,s,p,k):
    x,u,y,v=r; a,w,z,b=s
    G=f(x,k)-f(y,k); D=f(a,k)-f(z,k)
    G2=f(u,k)-f(v,k); D2=f(w,k)-f(b,k)
    Uf=f(u,k)-f(w,k); Vf=f(v,k)-f(b,k)
    H=(G-D)*(1+(a-x)*unit(p,(x-y)-(a-z))+(w-u)*unit(p,(u-v)-(w-b)))%p
    Q=(G2*Vf*theta(x,y,a,z,p,k)*theta(u,v,w,b,p,k)*unit(p,D2*Uf))%p
    assert H and Q
    return H,Q


p,q,k,t=101,107,-1,1999800
rows=((52589,5359,5159,52591),(25959,2696,25961,2496),
      (130709,13171,130711,12971),(7410,73099,73101,7210))
roots=tuple(x for row in rows for x in row)+(16,)
assert len(set(roots))==17
for prime in (p,q):
    signed_private(roots,prime,k)
assert all(score(row,k)==t for row in rows)
assert t%p==0 and t%q!=0
positive=tuple(x for row in rows for x in row[:2])+(16,)
negative=tuple(x for row in rows for x in row[2:])
Ng=Counter((f(x,k)-f(y,k))%p for x in positive for y in negative)
assert [Ng[(f(x,k)-f(y,k))%p] for x,u,y,v in rows]==[1,2,1,2]
bare_values=[]; q_labels=[]
for r,s in zip(rows[::2],rows[1::2]):
    h=score(r[:2]+s[:2],k)
    assert h>0 and h%q==0 and h%p==56
    assert score(r[2:]+s[2:],k)==h
    assert full_ports(r,s,p,k)==(61,48)
    q_labels.append(full_ports(r,s,q,k))
    bare_values.append(bare(r[:2],s[:2])%p)
assert q_labels==[(62,6),(30,19)]
assert bare_values==[83,81] and [chi(R,p) for R in bare_values]==[-1,1]

# Converse: same exact bare upper/lower resultants and old-A02 translation
# profiles in the ordinary-off-diagonal C08 fixture, but different full
# literal Q_+ Legendre signs after the very same upper target-role swap.
p,k,t=4397,0,64723840
C08=(((546,342,226,502),(486,540,406,520)),
     ((402,348,208,322),(420,468,280,448)))
signed_private(tuple(x for pair in C08 for row in pair for x in row),p,k)
pairs=[];qs=[];moments=[]
for r,s in C08:
    assert score(r,k)==score(s,k)==t and t%p==0
    pairs.append((bare(r[:2],s[:2]),bare(r[2:],s[2:])))
    moments.append(tuple(tuple(sum(x**e for x in U)-sum(x**e for x in V)
                               for e in (1,2,3))
                         for U,V in ((r[:2],s[:2]),(r[2:],s[2:]))))
    qs.append(full_ports(r,s,p,k)[1])
assert pairs[0]==pairs[1]
assert moments[0]==moments[1] and moments[0][0][0]!=moments[0][1][0]
assert qs==[513,1029] and [chi(Q,p) for Q in qs]==[1,-1]

# The independent B04 CP07 bare/leading-discriminant split.
p,k,t=43,1,-34228
B04=((12,32,6,15),(12,36,26,19),(28,36,31,34),(28,32,10,29))
Ks=[];Ds=[]
for D,C,A,B in B04:
    assert score((A,D,B,C),k)==t and t%p==0
    gaps=C-D
    K=bare((A,D),(B,C))
    L=A+D-B-C; U=A*A+D*D-B*B-C*C
    alpha=(A-B)*unit(p,gaps)%p
    X=(B-D)*unit(p,gaps)%p
    A1=(2*alpha*X+alpha*alpha-1)%p
    A2=(3*alpha*X*X+3*alpha*alpha*X+alpha**3-1)%p
    delta=(9*A1*A1-12*A2*(alpha-1))%p
    assert delta==3*(12*K-L**4)*unit(p,gaps**4)%p
    assert delta==(9*U*U+12*k*L*L)*unit(p,gaps**4)%p
    Ks.append(chi(K,p)); Ds.append(chi(delta,p))
assert Ks==[-1,-1,-1,1] and Ds==[1,1,1,1]
print({"same_p_q_t_hmod_weights_HQ":True,"bare":bare_values,
       "converse_Q":qs,"B04_bare":Ks,"B04_leading":Ds})
