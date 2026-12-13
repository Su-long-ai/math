#!/usr/bin/env python3
"""Finite adjacent-modulus checks. None infers an asymptotic from a fixture."""
from collections import Counter, defaultdict
from itertools import combinations, combinations_with_replacement, product
from math import comb, factorial, gcd, prod


def evaluate(poly, x, r=0):
    return sum(comb(j, r)*c*x**(j-r) for j, c in enumerate(poly) if j>=r)


def digits(x, p, k):
    out=[]
    for _ in range(k):
        b=(x+p//2)%p-p//2
        out.append(b)
        x=(x-b)//p
    assert x==0
    return tuple(out)


def plus(x, y, p, sign=1):
    return tuple((a+sign*b)%p for a,b in zip(x,y,strict=True))


def interpolation():
    p=1009
    d,r=3,3
    taps=(0,1,2,5)
    a=factorial(d+r+max(taps))
    steps=range(1,d+r+1)
    samples=(-123456, -5, 0, 3, 9, p+3, p**2+9, p**3-5)
    checked=0
    for j in (1,2,3,4):
        choose={x%p**j:x for x in samples}
        for w in combinations_with_replacement(taps,j):
            moduli=[]
            for s in steps:
                q=[p+a*s*i for i in taps]
                assert all(gcd(x,y)==1 for x,y in combinations(q,2))
                moduli.append(prod(p+a*s*i for i in w))
            words=set()
            for poly in product(choose.values(),repeat=d):
                value=tuple(evaluate(poly,s)%m for s,m in zip(steps,moduli))
                assert value not in words
                words.add(value)
            checked+=len(words)
    print("stencil interpolation tuples",checked)


def rank(rows,p):
    b={}
    for row in rows:
        v=[x%p for x in row]
        for j in range(len(v)):
            if not v[j]:
                continue
            if j in b:
                v=[(x-v[j]*y)%p for x,y in zip(v,b[j])]
            else:
                c=pow(v[j],-1,p)
                b[j]=[(c*x)%p for x in v]
                break
    return len(b)


def section(words,taps,p,k):
    axes=list(taps)
    zero=(0,)*(3*k)

    def projection(word):
        return tuple(evaluate(word,t)%p for t in axes)

    # Full-domain sections padded by translates when a finite fibre is small.
    sections=[]
    for j,t in enumerate(axes):
        buckets=defaultdict(list)
        for w in words:
            pi=projection(w)
            buckets[pi[:j]+pi[j+1:]].append(w)
        table={0:zero}
        for group in buckets.values():
            for a,b in product(group,repeat=2):
                v=plus(a,b,p,-1)
                table.setdefault(evaluate(v,t)%p,v)
        lagrange=[1]
        for u in axes:
            if u==t:
                continue
            c=pow(t-u,-1,p)
            lagrange=[(c*(x-u*y))%p for x,y in zip([0]+lagrange,lagrange+[0])]
        lagrange+=([0]*(3*k-len(lagrange)))
        domain=dict(table)
        for shift in range(p):
            vec=tuple((shift*x)%p for x in lagrange)
            for a,v in domain.items():
                table.setdefault((a+shift)%p,plus(v,vec,p))
        assert len(table)==p
        for label,v in table.items():
            assert projection(v)==tuple(label if i==j else 0 for i in range(k))
        for u,v in product(range(p),repeat=2):
            defect=plus(plus(table[u],table[v],p),table[(u+v)%p],p,-1)
            assert not any(projection(defect))
        sections.append(table)
    return projection,sections


def fifth(xs, f, fp, expected):
    p,k=7,3
    s=[f(x) for x in xs]
    pairs=Counter(x+y for x,y in product(s,repeat=2))
    four=Counter()
    for (x,a),(y,b) in product(pairs.items(),repeat=2):
        four[x+y]+=a*b
    t=sum(w*w for w in four.values())
    assert t==expected,(len(xs),t)
    taps=tuple(-6*j for j in range(5))
    assert len({a%p for a in taps})==len(taps)
    assert all(gcd(p-a,p-b)==1 for a,b in combinations(taps,2))
    raw={x:digits(x,p,k) for x in xs}
    scores={x:digits(f(x),p,3*k) for x in xs}
    words={tuple(a%p for a in digits(z,p,3*k)) for z in pairs}
    for x in xs:
        a,b=raw[x],scores[x]
        assert b[0]%p==f(a[0])%p
        for j in range(1,3*k):
            delta=f(evaluate(a[:j],p))-evaluate(b[:j],p)
            assert delta%p**j==0
            assert (delta//p**j+fp(a[0])*(a[j] if j<k else 0)-b[j])%p==0
        for u in taps:
            q=p-u
            # Recover integer Hasse coefficients from genuine q-adic residues.
            for h in range(1,k+1):
                av=[evaluate(a,u,j) for j in range(h)]
                bv=[evaluate(b,u,j) for j in range(h)]
                assert evaluate(av,q)%q**h==x%q**h
                assert evaluate(bv,q)%q**h==f(x)%q**h
                ar=[c%p+(c//p)*p for c in av]
                v=f(evaluate(ar,q))%q**h
                br=[]
                for j in range(h):
                    z=v-evaluate(br,q)
                    assert z%q**j==0
                    br.append((z//q**j)%q+(bv[j]//q)*q)
                assert br==bv
    carries=[]
    for J in combinations(taps,k):
        proj,sec=section(words,J,p,k)
        cs=Counter()
        for w in list(words)+list(scores.values()):
            acc=(0,)*(3*k)
            for i,v in enumerate(proj(w)):
                acc=plus(acc,sec[i][v],p)
            c=plus(w,acc,p,-1)
            assert not any(proj(c))
            assert plus(c,acc,p)==tuple(b%p for b in w)
            cs[c]+=1
        carries.append(len(cs))
    for table,degree,func in [(raw,k,lambda x:x),(scores,3*k,f)]:
        lifts=defaultdict(set)
        for x,y in product(xs,repeat=2):
            lifts[plus(table[x],table[y],p)].add(func(x)+func(y))
        assert max(map(len,lifts.values()))<=2**degree
    print("profile",len(xs),"T8",t,"stencils",len(carries),
          "finite defect profiles",min(carries),max(carries))


def rank_warning():
    p,d=7,3
    k=2*d
    taps=range(1,k+1)
    low=list(product(range(p),repeat=d))
    for secret in (False,True):
        words=[u+(0,)*(k-d-1)+((u[0]**3%p) if secret else 0,) for u in low]
        for J in combinations(taps,d):
            fibers=Counter(tuple(evaluate(w,t)%p for t in J) for w in words)
            assert max(fibers.values())<=(3 if secret else 1)
        rows=[[int(evaluate(w,t)%p==b) for t in taps for b in range(p)] for w in words]
        r=rank(rows,p)
        r1=rank([row+[w[0]**3] for row,w in zip(rows,words)],p)
        assert r1==r+(not secret)
        print("stencil rank",secret,r,r1)


if __name__=="__main__":
    interpolation()
    fifth(tuple(range(1,15)),lambda x:x**3,lambda x:3*x*x,1000514)
    fifth((1,2,3,5,7,8,10,13,14),lambda x:2*x**3-5*x*x+4*x,
          lambda x:6*x*x-10*x+4,111545)
    rank_warning()
