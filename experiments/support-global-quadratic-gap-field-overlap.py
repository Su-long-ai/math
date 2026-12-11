"""Exact physical checks for the global quadratic gap field receivers."""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, product
from math import gcd, isqrt


@lru_cache(None)
def divisors(n):
    return tuple(sorted({i for k in range(1,isqrt(n)+1) if n%k==0
                         for i in (k,n//k)}))


@lru_cache(None)
def sf(n):
    sign = 1 if n>0 else -1
    n=abs(n)
    for p in range(2,isqrt(n)+1):
        while n%(p*p)==0:
            n//=p*p
    return sign*n


def xor(a,b):
    return a*b//gcd(abs(a),abs(b))**2


def bit_top(x):
    return 1<<(x-1).bit_length()


def field_data(r,s,c):
    assert r and s and c%gcd(abs(r),abs(s))==0
    d=gcd(abs(r),abs(s))
    k1,k2=sf(r//d),sf(s//d)
    assert gcd(abs(k1),abs(k2))==1
    D=k1*k2
    assert sf(r*s)==D
    return D,d,k1,k2,max(abs(r),abs(s))//d


def population(A,kappa):
    f=lambda x:x**3+kappa*x
    chords=[(h,x,f(x+h)-f(x)) for x,y in product(A,repeat=2) if x!=y for h in (y-x,)]
    by_gap=defaultdict(list)
    for h,x,V in chords:
        by_gap[h].append((x,V))
    lower=Counter(i[2]-j[2] for i,j in product(chords,repeat=2))
    all_raw=Counter()
    full_sum=0
    mirrors,nonzero=0,0
    for h,stock in by_gap.items():
        for (x,V),(XX,WW) in product(stock,repeat=2):
            delta=V-WW
            assert delta==3*h*(x-XX)*(x+XX+h)
            if delta==0:
                assert XX==x or XX==-x-h
                mirrors+=int(XX!=x)
            else:
                assert delta%h==0 and (delta//(3*h))%(x-XX)==0
                nonzero+=1
            full_sum+=lower[delta]
    rows=[]
    for (r,x,V),(s,y,W) in product(chords,repeat=2):
        c=V-W
        all_raw[(c,r)]+=1
        if c:
            rows.append((c,r,s,*field_data(r,s,c)))
    assert full_sum==sum(v*v for v in all_raw.values())
    J=sum(v*v for (c,r),v in all_raw.items() if c)
    assert J<=full_sum and mirrors>0 and nonzero>0
    number_of_zero_chords=sum(z[2]==0 for z in chords)
    return rows,dict(roots=len(A),sameGapEnergy=J,zeroDeltaRealMirrors=mirrors,
                     nonzeroFactorChecks=nonzero,zeroScoreNonzeroGap=number_of_zero_chords)


def choose_gap(g,Y,r,s,k1,k2):
    g1,g2=gcd(g,abs(k1)),gcd(g,abs(k2))
    assert g1*g2==g and gcd(g1,g2)==1
    ee=[abs(k1)//g1,abs(k2)//g2]
    gs=[g1,g2]
    j=next(j for j in (0,1) if (ee[j]*g)**2<=gs[j]**2*Y)
    return j,(r,s)[j],gs[j],ee[j]


def count_ledgers(rows):
    full=Counter()
    field=Counter()
    allcells=defaultdict(Counter)
    split=defaultdict(Counter)
    keyweights=defaultdict(Counter)
    divisor_budget=defaultdict(int)
    for c,r,s,D,d,k1,k2,Z0 in rows:
        Y,Z=bit_top(abs(D)),bit_top(Z0)
        assert d and D and c and Y//2<abs(D)<=Y and Z//2<Z0<=Z
        full[(c,0,r)]+=1
        full[(c,1,s)]+=1
        field[c,D]+=1
        divisor_budget[c]=max(divisor_budget[c],len(divisors(abs(D))))
        # Exact isolated field selection by the larger squarefree coefficient.
        j=int(abs(k2)>abs(k1))
        split[(c,D)][(j,(r,s)[j])]+=1
        for g in set(divisors(abs(D))):
            j,h,gi,e=choose_gap(g,Y,r,s,k1,k2)
            assert abs(h)%(d*gi*e)==0
            u=isqrt(abs(h)//(d*gi*e))
            assert 0<u and abs(h)==d*gi*e*u*u and gi*e*u*u<=Z
            allcells[(c,g,Y,Z)][j,h]+=1
            keyweights[(c,j,h)][(Y,Z,g)]+=1

    sumJ=sum(m*m for m in full.values())
    sumField=sum(m*m for m in field.values())
    assert sum(sum(m*m for m in cell.values()) for cell in split.values())<=sumJ
    assert all(sum(m*m for m in cell.values())<=
               full[key]**2*divisor_budget[key[0]]
               for key,cell in keyweights.items())
    for labels in allcells.values():
        values=list(labels.values())
        assert sum(values)**2<=len(values)*sum(v*v for v in values)

    # Independent sum over physical field classes, versus the expanded
    # positive common-divisor Gram. Only weight g=gcd is needed by the theorem.
    group=defaultdict(Counter)
    maximal_kernel=0
    matching=dict(signed_pairs=0, xor_levels=0)
    for (c,D),m in field.items():
        group[c][D]+=m
    for c,stock in group.items():
        opts=[]
        for D,E in combinations(sorted(stock),2):
            h=gcd(abs(D),abs(E))
            assert abs(xor(D,E))*h*h==abs(D*E)
            if h**4>=abs(D*E):
                maximal_kernel+=stock[D]*stock[E]*2
            opts.append((abs(xor(D,E)),xor(D,E)))
        if opts:
            _,chosen=max(opts)   # genuine independently selected late E_c
            got=0
            seen=set()
            for D,m in stock.items():
                E=xor(D,chosen)
                if E in stock:
                    assert xor(E,chosen)==D and E not in seen
                    seen.add(E)
                    got+=m*stock[E]
            assert got<=sum(m*m for m in stock.values())
            matching["signed_pairs"]+=got
            matching["xor_levels"]+=1
    assert matching["signed_pairs"]>0
    return dict(fieldBuckets=len(field),allDivisorCells=len(allcells),
                sameGapBothRoles=sumJ,sameFieldPairs=sumField,
                dissimilarLargeCommonKernel=maximal_kernel,lateXor=matching)


def genuine_cross_fields():
    def row(t,v):
        k=1+3*t*t
        return 3*k*k*v**3+1,3*k*k*v**3-1,3*k*(t+1)*v*v,3*k*(t-1)*v*v
    actual=[row(3,1),row(4,2)]
    assert len({z for row in actual for z in row})==8
    entries=[]
    for a,x,b,y in actual:
        c=a**3-x**3-b**3+y**3
        assert c==2
        entries.append((c,a-x,b-y,*field_data(a-x,b-y,c)))
    (_,r,s,D,_,_,_,_),(_,rp,sp,Dp,_,_,_,_)=entries
    g=gcd(D,Dp)
    E=xor(D,Dp)
    assert (D,Dp,g,E)==(21,3,3,7)
    assert g**4>=D*Dp and 2%g and 2%abs(E)
    check=count_ledgers(entries)
    assert check["dissimilarLargeCommonKernel"]==2
    return dict(level=2,physicalRows=actual,fieldPair=[D,Dp],common=g,
                classProduct=E,chosenRawGaps=[(r,s),(rp,sp)],counts=check)


def genuine_coprime_fields():
    stock=[]
    for t,v in ((7,6),(8,12)):
        B=t*t+12
        P,Q=B*B*v**3//3,B*t*v*v//3
        r,s=2,2*B*v*v
        assert Q>s>0 and (P-r)%2==0 and (Q-s)%2==0
        row=((P+r)//2,(P-r)//2,(Q+s)//2,(Q-s)//2)
        a,x,b,y=row
        c=a**3-x**3-b**3+y**3
        assert c==2
        stock.append((row,(c,r,s,*field_data(r,s,c))))
    rows,entries=zip(*stock)
    D,Dp=[entry[3] for entry in entries]
    assert len({x for row in rows for x in row})==8
    assert (D,Dp)==(61,19) and gcd(D,Dp)==1
    assert count_ledgers(entries)["dissimilarLargeCommonKernel"]==0
    return dict(level=2,physicalRows=rows,fieldPair=[D,Dp],common=gcd(D,Dp),
                classProduct=xor(D,Dp),sameFirstRawGap=entries[0][1])


if __name__=="__main__":
    for kap in (0,-7,2):
        A=[-9,-7,-6,-4,-3,-2,-1,0,1,2,3,4,6,7,9]
        rows,receipt=population(A,kap)
        if kap==-7:
            assert receipt["zeroScoreNonzeroGap"]>0
        print("original-ledger",kap,receipt,count_ledgers(rows))
    print("true-distinct-fields",genuine_cross_fields())
    print("true-coprime-fields",genuine_coprime_fields())
