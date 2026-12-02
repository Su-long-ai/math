#!/usr/bin/env python3
"""A08 exact three-family cross-record audit.

Default scale 3 performs the complete ordered-chord/carry/energy audit.
Other scales perform larger exact pair-sum/fixed-level cross-family scans.
Pure Python; no third-party dependencies.
"""
from collections import Counter, defaultdict
from fractions import Fraction
from math import gcd, isqrt, lcm
import sys

P_FIRST = 2053
K_LEVEL = 559
T_LEVEL = P_FIRST*K_LEVEL
FAMILIES = ((-618, 619, 1), (-165, 178, 13), (-72, 115, 43))
EXPECTED_ENERGY = Fraction(
    1884148449510349578217155275110311689262296542991882773,
    2113347884056513092346317933941934325833334102578459002880000,
)
EXPECTED_WT = Fraction(15664729285687029253631251, 226118075995020426583060094400)


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d*d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def roots(P, Q, u):
    S = P+Q
    x = 2*S*u*u+4*Q*u+Q
    y = 2*S*u*u-(P-3*Q)*u-P
    z = 2*S*u*u+(P+5*Q)*u-P+2*Q
    w = 2*S*u*u+4*Q*u-P+2*Q
    return x,y,z,w


def cubic_level(X):
    x,y,z,w=X
    return x**3-y**3-z**3+w**3


def invariants(X):
    x,y,z,w=X
    j=x-y; jp=z-w; h=j-jp
    q=x*x-y*y-z*z+w*w
    R=(x-y)*(x-z)*(w-y)*(w-z)
    Delta=j*(z*z-w*w)-jp*(x*x-y*y)
    Omega=j*(z*z+z*w+w*w)-jp*(x*x+x*y+y*y)
    mu=x+y-z-w
    exceptional=h*h+3*mu*mu
    s=x+w; r=y+z
    a=x*x-x*w+w*w
    c=y*y-y*z+z*z
    return dict(j=j,jp=jp,h=h,q=q,R=R,Delta=Delta,Omega=Omega,
                exceptional=exceptional,s=s,r=r,a=a,c=c)


def run(scale=3):
    p,T=P_FIRST,T_LEVEL
    assert is_prime(p) and p%3==1 and T==p*K_LEVEL and K_LEVEL%p
    vertices=[]
    raw_count=0
    for fi,(P,Q,S) in enumerate(FAMILIES):
        assert P+Q==S and P**3+Q**3==T
        U=scale*isqrt(p//S)
        for u in range(1,U+1):
            raw_count+=1
            X=roots(P,Q,u)
            assert all(x>0 for x in X) and cubic_level(X)==T
            iv=invariants(X)
            if any(iv[k]%p==0 for k in ('j','jp','h','q','R','Delta','Omega','exceptional')):
                continue
            residues=tuple(pow(x,3,p) for x in X)
            if len(set(residues))<4:
                continue
            vertices.append(((fi,u),X))

    cube_res={k:tuple(pow(x,3,p) for x in X) for k,X in vertices}
    designated={k:(r[0]-r[1])%p for k,r in cube_res.items()}
    adjacency={k:set() for k,X in vertices}
    keys=[k for k,X in vertices]
    for i,k in enumerate(keys):
        for z in keys[i+1:]:
            if set(cube_res[k])&set(cube_res[z]) or designated[k]==designated[z]:
                adjacency[k].add(z); adjacency[z].add(k)
    remaining=set(keys); selected=[]
    while remaining:
        v=min(remaining,key=lambda q:(len(adjacency[q]&remaining),q))
        selected.append(v); remaining.remove(v); remaining.difference_update(adjacency[v])

    source=dict(vertices); owner={}
    for k in selected:
        for x in source[k]:
            assert x not in owner
            owner[x]=k
    A=sorted(owner); n=len(A); M=max(A)
    assert len({x%p for x in A})==n
    assert len({pow(x,3,p) for x in A})==n

    # Exact cube pair-sum set; every unordered pair has a distinct sum.
    pair_by_sum={}
    for i,x in enumerate(A):
        cx=x**3
        for y in A[i+1:]:
            s=cx+y**3
            assert s not in pair_by_sum, ('pair-sum collision',pair_by_sum[s],(x,y))
            pair_by_sum[s]=(x,y)
    assert len(pair_by_sum)==n*(n-1)//2

    records=[]
    for s,pos in pair_by_sum.items():
        neg=pair_by_sum.get(s-T)
        if neg is not None:
            assert len(set(pos+neg))==4
            records.append((pos,neg))
    assert len(records)==len(selected)

    mixed=0; row_multiplicity=Counter(); m_split=Counter()
    g_gcds,h_gcds=Counter(),Counter(); all_generic=True
    for pos,neg in records:
        if len({owner[x] for x in pos+neg})!=1:
            mixed+=1
        assert sum(x**3 for x in pos)-sum(x**3 for x in neg)==T
        for x in pos:
            for y in neg:
                z=neg[0] if neg[1]==y else neg[1]
                w=pos[0] if pos[1]==x else pos[1]
                X=(x,y,z,w)
                assert cubic_level(X)==T
                iv=invariants(X)
                for k in ('j','jp','h','q','R','Delta','Omega','exceptional'):
                    all_generic &= bool(iv[k]%p)
                g=gcd(iv['s'],iv['r']); h=gcd(iv['a'],iv['c'])
                assert iv['s']*iv['a']-iv['r']*iv['c']==T
                assert all(iv[k]%p for k in ('s','r','a','c'))
                assert g%p and h%p and T%(g*h)==0
                assert (T//(g*h))%p==0 and (T//(g*h))%(p*p)!=0
                g_gcds[g]+=1; h_gcds[h]+=1
                e1=0 if pow(x,3,p)>pow(y,3,p) else 1
                e2=0 if pow(z,3,p)>pow(w,3,p) else 1
                m_split[e2-e1]+=1
                row_multiplicity[(pow(x,3,p)-pow(y,3,p))%p]+=1
    assert mixed==0 and all_generic

    print('scale',scale,'raw/local-admissible/selected',raw_count,len(vertices),len(selected),
          'by family',dict(Counter(k[0] for k in selected)))
    print('n,M,M/n^2,M/p',n,M,float(Fraction(M,n*n)),float(Fraction(M,p)))
    print('cube pair sums',len(pair_by_sum),'expected',n*(n-1)//2)
    print('fixed-T pair-pair records',len(records),'mixed',mixed)
    print('active rows',len(row_multiplicity),'max record multiplicity',max(row_multiplicity.values()))
    print('A07 generic',all_generic,'g gcds',dict(g_gcds),'h gcds',dict(h_gcds))
    print('A02 folded split',dict(m_split))

    if scale==3:
        cubes=[x**3 for x in A]
        rows=defaultdict(list)
        for i,x in enumerate(A):
            for j,y in enumerate(A):
                if i!=j:
                    score=cubes[i]-cubes[j]
                    rows[score%p].append(score)
        assert len(rows)==p-1
        L=1
        for vals in rows.values(): L=lcm(L,len(vals))
        stats={}
        for vals in rows.values():
            wt=L//len(vals); dif=Counter()
            for a in vals:
                for b in vals:
                    if a!=b: dif[a-b]+=1
            for t,m in dif.items():
                if t==0: continue
                slot=stats.get(t)
                if slot is None: stats[t]=[1,wt*m]
                else: slot[0]+=1; slot[1]+=wt*m
        assert len(stats)==1090128
        assert stats[T][0]==stats[-T][0]==286
        othermax=max(v[0] for t,v in stats.items() if t not in (T,-T))
        assert othermax==8
        energy=Fraction(sum(v[1]*v[1] for v in stats.values()),L*L*n**4)
        Wp=Fraction(stats[T][1],L*n*n)
        assert energy==EXPECTED_ENERGY and Wp==EXPECTED_WT
        print('full rows/range',len(rows),min(map(len,rows.values())),max(map(len,rows.values())))
        print('nonzero carries,R(T),R(-T),othermax',len(stats),stats[T][0],stats[-T][0],othermax)
        print('energy',energy,float(energy),float(energy*n*n),'W(T)',Wp,float(Wp*n))


if __name__=='__main__':
    run(int(sys.argv[1]) if len(sys.argv)>1 else 3)
