"""Complete CP relative valuation and opposite-cofactor curve certificates."""
from fractions import Fraction
from itertools import combinations

GRAPHS=(
 (1, ((157,8,166,89),(109,21,212,202),(142,371,30,364),(189,336,42,315)),
     (67,137,37,317,283,41)),
 (-5, ((268,98,269,105),(123,274,221,309),(252,290,220,267),(63,163,258,277)),
     (107,211,61,113,17,31)),
 (0, ((10,76,153,159),(312,403,95,330),(241,171,208,12),(152,59,199,166)),
     (229,17,53,431,67,163)),
)
OPPOSITE=(
 (1,(201,263,19,216),(249,256,112,140),5),
 (-5,(153,149,69,38),(179,274,377,409),11),
 (0,(107,99,207,205),(76,97,9,78),29),
)
EDGES=tuple(combinations(range(4),2))

def score(row,K):
    x,y,u,v=row
    return x**3-y**3-u**3+v**3+K*(x-y-u+v)

def horizontal(K,e,f):
    x,y=e;a,b=f
    F=lambda a:a**3+K*a
    Q=lambda a,b:a*a+a*b+b*b+K
    return (F(a)-F(x), (x-y)*Q(a,b)-(a-b)*Q(x,y),
            (a-x)*Q(b,y)-(b-y)*Q(a,x))

def phase(K,E,F):
    x,y,u,v=E;a,b,c,d=F
    j,k,r,s=x-y,u-v,a-b,c-d
    D=x**3-y**3-a**3+b**3+K*(j-r)
    H=D*(Fraction(j,j-r)+Fraction(k,k-s)-1)
    a=horizontal(K,E[:2],F[:2])
    b=horizontal(K,E[2:],F[2:])
    c=horizontal(K,E[:2],E[2:])
    d=horizontal(K,F[:2],F[2:])
    assert all(a+b+c+d)
    return H,Fraction(a[0]*a[1]*b[0]*b[1]*c[2]*d[2],
                      a[2]*b[2]*c[0]*c[1]*d[0]*d[1]),a,b,c,d

def verify_graph(K,rows,primes):
    assert len(set(sum(rows,())))==16 and all(score(r,K)==126 for r in rows)
    phase_list=[phase(K,rows[i],rows[j]) for i,j in EDGES]
    assert len(set(primes))==len(EDGES)
    stronger=0
    for ix,I in enumerate(phase_list):
        p=primes[ix]
        assert I[0].denominator%p==0 and (I[0].denominator//p)%p
        i,j=EDGES[ix]
        x,y,u,v=rows[i];a,b,c,d=rows[j]
        J,L=x-y,u-v
        w,z=J-a+b,L-c+d
        assert bool(w%p)!=bool(z%p)
        assert all(ix==o or X[0].numerator*X[0].denominator%p
                   for o,X in enumerate(phase_list))
        assert all(X[1].numerator*X[1].denominator%p for X in phase_list)
        stronger+=all(c%p for X in phase_list for a in X[2:] for c in a)
    return stronger

def verify_opposite(K,E,F,p):
    assert len(set(E+F))==8 and score(E,K)==score(F,K)==126
    H,V,top,opp,_,_=phase(K,E,F)
    x,y,u,v=E;a,b,c,d=F
    j,k,r,s=x-y,u-v,a-b,c-d
    assert (j-r)%p==0 and (k-s)%p and H.denominator%p==0
    assert top[1]%p and top[2]%p and not opp[2]%p
    # Reverse-read the two genuine original cubic maps for the opposite B.
    phi=lambda X,U:Fraction((X+2*U)*(X-U)+3*U*U+K,X-U)
    exact=(phi(d,v)-phi(c,u))*(c-u)*(d-v)
    assert exact==opp[2] and exact!=0
    # Curve S(C,D)=C-c shares no component with B when c-u is nonzero.
    lower_B=lambda C,D:horizontal(K,(u,v),(C,D))[2]
    values=[lower_B(c,n) for n in (0,1,2)]
    assert values[2]-2*values[1]+values[0]==2*(c-u)!=0
    assert lower_B(c,d)%p==0
    # Fixed true lower tail v2 gives the cross-head resultant congruence.
    f=lambda X:X**3+K*X
    kappa_const=r+f(c)
    assert (f(d)-126-kappa_const)%r==0

if __name__=="__main__":
    strength=sum(verify_graph(*g) for g in GRAPHS)
    for case in OPPOSITE:
        verify_opposite(*case)
    print(f"{len(GRAPHS)} actual K4s; 18 full V-unit private H valuations "
          f"({strength} already live on all individual factors); "
          f"{len(OPPOSITE)} genuine opposite-B failures and exact curve certificates.")
