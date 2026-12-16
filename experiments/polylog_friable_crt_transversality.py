"""Finite genuine CRT-transversality regressions; not an asymptotic proof."""
from collections import defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import comb, gcd, log, prod

def smooth(n, y):
    for p in range(2, y+1):
        while n % p == 0:
            n //= p
    return n == 1

def genuine(T):
    y = int(log(T)**1.5)
    return [n for n in range(T//2+1, T+1) if n%2 == 0 and smooth(n,y)]

def words(S):
    pairs = defaultdict(list)
    for a,b in product(S,repeat=2):
        pairs[a+b].append((a,b))
    return [x+y for bucket in pairs.values() for x,y in product(bucket,repeat=2)]

def units(m):
    return [a for a in range(m) if gcd(a,m)==1]

def mask(word, m):
    a,b,c,d=word
    # Homogeneous in the common unit, nontrivial on genuine words.
    return int(gcd(m,a*b*c*d*(a-c)*(a*d-b*c))==1)

def orbit_checks(S, W, V):
    m1,m2=7,11
    m=m1*m2
    witnessed=0
    for x in W:
        selected=mask(x,m)
        if not selected:
            continue
        witnessed+=1
        h1=x[0]-x[2]
        h2=(x[0]*x[3]-x[1]*x[2])
        R1={1,2}
        R2={1,3,5}
        n1=sum(a*h1%m1 in R1 for a in units(m1))
        n2=sum(a*a*h2%m2 in R2 for a in units(m2))
        n=sum(a*h1%m1 in R1 and a*a*h2%m2 in R2 for a in units(m))
        assert n==n1*n2
        assert n1==2
        assert n2<=2*len(R2)
    V.append(witnessed)
    if witnessed:
        for x in W:
            # Positive finite selection is independent of the orbit representative.
            assert mask(x,m)==mask(tuple(13*z%m for z in x),m)

def lift_check(S, T, m):
    L=2*T+1
    q=m*L
    all_words=list(product(S,repeat=4))
    truth=0
    trace=0
    cancellations=0
    for x in all_words:
        h=x[0]+x[1]-x[2]-x[3]
        selected=mask(x,m)
        truth+=int(h==0)*selected
        # Store exact cycles of exponents rather than using floats.
        for b in units(m):
            scaled=tuple(b*v%m for v in x)
            w=mask(scaled,m)
            if not w:
                continue
            period=L//gcd(L,h)
            if period==1:
                # As |h|<L, geometric average is 1 and b*h also vanishes.
                assert h==0
                trace+=1
            else:
                cancellations+=1
                # h generates a nontrivial complete cyclic group modulo L.
                assert (period*h)%L==0
    assert trace==truth*len(units(m))
    assert cancellations>0
    return truth


def real_gram_and_native_diagonal():
    # Four disjoint private palettes and actual integer source roots.
    menus=tuple((p,p*p) for p in (2,3,5,7))
    menu=list(product(*menus))
    D=[n for n in range(1,65) if smooth(n,7)]
    def score(d,t):
        return d[0]*t[0]+d[1]*t[1]-d[2]*t[2]-d[3]*t[3]

    src={}
    for t in menu:
        L=defaultdict(list)
        for a,b in product(D,repeat=2):
            L[t[0]*a+t[1]*b].append((a,b))
        for c,d in product(D,repeat=2):
            for a,b in L.get(t[2]*c+t[3]*d,()):
                src.setdefault((a,b,c,d),[]).append(t)

    rows=[(d,v[0]) for d,v in src.items() if len(v)==1
          and gcd(d[0]*v[0][0],d[2]*v[0][2])==1
          and gcd(d[1]*v[0][1],d[3]*v[0][3])==1][:100]
    assert len(rows)>20
    row_cap=len(menu)*(len(set(D))*49)**2
    tested_nonzero=0
    tested_rank=0
    for d,u in rows:
        energy_R=0
        for e,v in rows:
            G=sum(score(d,t)==score(e,t) for t in menu)
            R=sum(score(d,t)==score(e,t)!=0 for t in menu)
            assert G==R+int(u==v)
            energy_R+=R
            if d!=e:
                tested_nonzero+=R
                tested_rank+=int(u==v)
            for t in menu:
                if score(d,t)!=score(e,t) or score(e,t)==0:
                    continue
                assert t!=v
                assert t[0]*v[2]!=t[2]*v[0] or t[1]*v[3]!=t[3]*v[1]
        assert energy_R<=row_cap
    assert tested_nonzero>0 and tested_rank>0
    print("literal nonzero and rank prefix receiver",len(rows),tested_nonzero,tested_rank)

    T=2048
    stocks=[n//2 for n in genuine(T)]
    prime_marks=(5,7,11,13,17,19)
    buckets=defaultdict(list)
    false_diagonal=0
    for x,y in product(stocks,repeat=2):
        if x==y or gcd(x,y)!=1:
            continue
        a=max(t for t in range(1,9) if x%t==0)
        b=max(t for t in range(1,9) if y%t==0)
        g=gcd(a,b)
        assert g==1
        h=x-y
        for S in prime_marks:
            if gcd(x*y,S)>1:
                continue
            if h%S:
                false_diagonal+=1
                continue
            buckets[h,S,x%S,a,b].append((x//a,y//b))
    native_diag=native_nonzero=0
    for (h,S,addr,a,b), entries in buckets.items():
        for (d,e),(dd,ee) in product(entries,repeat=2):
            k,remainder=divmod(d-dd,b)
            assert remainder==0 and e-ee==a*k
            assert k%S==0
            if k:
                assert (d-dd)%(S*b)==0 and (e-ee)%(S*a)==0
                native_nonzero+=1
            else:
                assert a*d-b*e==h and h%S==0 and d==dd and e==ee
                native_diag+=1
    assert native_diag>0 and false_diagonal>0 and native_nonzero>0
    print("true mark diagonal, nonzero, false unmarked diagonal",native_diag,native_nonzero,false_diagonal)

    # Reindex each genuine color histogram separately, rather than
    # requiring two different colors' top physical addresses to match.
    native_rows=defaultdict(lambda:defaultdict(dict))
    for (h,S,r,a,b), entries in buckets.items():
        native_rows[h,S][a,b][r]=len(entries)
    gained=0
    disjoint_champion=0
    for (h,S),colors in native_rows.items():
        B=sum(sum(vals.values()) for vals in colors.values())
        physical=defaultdict(int)
        aligned=defaultdict(int)
        heads=[]
        for vals in colors.values():
            ordered=sorted(vals,key=lambda r:(-vals[r],r))
            heads.append(ordered[0])
            for rank,r in enumerate(ordered):
                physical[r]+=vals[r]
                aligned[rank]+=vals[r]
        PA=sum(v*v for v in physical.values())
        AA=sum(v*v for v in aligned.values())
        assert AA>=PA and B*B<=len(aligned)*AA
        gained+=AA-PA
        disjoint_champion+=int(len(set(heads))>1)
        if len(aligned)==1:
            assert AA==B*B
    assert gained>0 and disjoint_champion>0
    print("true color rank-alignment gain and distinct champions",gained,disjoint_champion)

if __name__=="__main__":
    V=[]
    for T in (96,192,512,1024,2048):
        S=genuine(T);W=words(S)
        assert S and W
        crossing=[x for x in W if x[0]*x[2]==x[1]*x[3]]
        # On exact equality plane this crossing gives x2=x3 and x1=x4.
        assert all(x[1]==x[2] and x[0]==x[3] for x in crossing)
        assert len(crossing)==len(S)**2
        orbit_checks(S,W,V)
        print("T,size,energy,genuine-discriminant-unit",T,len(S),len(W),V[-1])
    assert any(V)
    Ts=96
    print("literal masked lift",lift_check(genuine(Ts),Ts,7))
    P=[7,11,13,17,19,23,29,31,37]
    K=4
    for r in (1,2,3,4):
        wanted=prod(P[:r])
        actual=sum(prod(c)%wanted==0 for c in combinations(P,K))
        frac=Fraction(actual,comb(len(P),K))
        assert actual==comb(len(P)-r,K-r)
        assert frac<=Fraction(K,len(P))**r
    real_gram_and_native_diagonal()
    print("CRT_TRANSVERSALITY_REGRESSION_OK")
