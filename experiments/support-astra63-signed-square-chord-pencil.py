"""Actual score and phase checks for the signed square mark; finite only."""
from cmath import exp, pi
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import gcd,sqrt


def e(x):
    return exp(2j*pi*x)


def f(x, k):
    return x**3+k*x


def shifted_pair_counts(A, k):
    pair_by_raw = defaultdict(Counter)
    for x,y in product(A, repeat=2):
        pair_by_raw[x+y][f(x,k)+f(y,k)] += 1
    H = defaultdict(Counter)
    for u, scores in pair_by_raw.items():
        for v, others in pair_by_raw.items():
            for a, m in scores.items():
                for b, n in others.items():
                    H[v-u][b-a] += m*n
    h0 = sum(x*x for x in H[0].values())
    assert all(sum(x*x for x in counter.values()) <= h0 for counter in H.values())
    step = defaultdict(Counter)
    for x,y in product(A, repeat=2):
        if y>x:
            step[y-x][f(y,k)-f(x,k)] += 1
    pos = Counter()
    for counts in step.values():
        for a,m in counts.items():
            for b,n in counts.items():
                pos[a+b] += m*n
    assert sum(x*x for x in pos.values()) <= h0
    return h0


def param_checks(k):
    # 3²+24²=12²+21²; all eight raw positive endpoints are distinct.
    p,q = (2,13,23,22), (4,11,25,20)
    ds = tuple(y-x for x,y in zip(p,q))
    v = [f(y,k)-f(x,k) for x,y in zip(p,q)]
    assert sum(v) == 0 and len(set((*p,*q))) == 8
    assert ds == (2,-2,2,-2)
    assert sum(d**3 for d in ds) == sum(s*d*d for s,d in zip((1,-1,1,-1),ds)) == 0
    assert (-2*(-6)/3,2*(-6)/3) == (ds[0]+ds[2],ds[1]+ds[3])
    assert v[2]+v[3] != 0
    return p,q,v[2]+v[3]


def higher(x):
    return 2*x**4-7*x**3+x*x


def higher2(x):
    return x**7+2*x**3-x


def original_census(A,k):
    words = defaultdict(list)
    fs = {x:f(x,k) for x in A}
    for w in product(A,repeat=4):
        words[sum(fs[x] for x in w)].append(w)
    actual = Counter()
    signed = Counter()
    higher_census = Counter()
    laurent_census = Counter()
    proper = 0
    patterns = 0
    signs = (1,-1,1,-1)
    choices = [(s,lam) for s in product((-1,1),repeat=4)
               for lam in (Fraction(-6),Fraction(3),Fraction(2,3),None)]
    for owners in words.values():
        for p,q in product(owners,repeat=2):
            ds = tuple(y-x for x,y in zip(p,q))
            a3 = sum(d**3 for d in ds)
            b2 = sum(s*d*d for s,d in zip(signs,ds))
            lag = fs[q[2]]-fs[p[2]]+fs[q[3]]-fs[p[3]]
            a1=sum(ds)
            actual[a3,b2,a1,lag]+=1
            if ds[0]>0 and ds[1]<0 and ds[2]<0 and ds[3]>0:
                signed[a3,b2,a1,lag]+=1
                w1=higher(ds[0])-higher(-ds[1])+higher(ds[2])-higher(-ds[3])
                w2=higher2(ds[0])-higher2(-ds[1])+higher2(ds[2])-higher2(-ds[3])
                higher_census[w1,w2,lag]+=1
                def phi_sh(t):
                    u=t-50
                    return Fraction(u**4)+Fraction(7,u)-Fraction(3,u**3)
                def phi_mod(t):
                    u=t-50
                    inv=pow(u,-1,101)
                    return (u**4+7*inv-3*inv**3)%101
                run=(phi_mod(ds[0])-phi_mod(-ds[1])+phi_mod(ds[2])-phi_mod(-ds[3]))%101
                laurent_census[run,lag]+=1
                for i,j in ((0,3),(2,1)):
                    X,Y=ds[i]-50,-ds[j]-50
                    G=gcd(X,Y)
                    u,v=X//G,Y//G
                    obs=phi_sh(ds[i])-phi_sh(-ds[j])
                    if obs:
                        c,d=obs.numerator,obs.denominator
                        assert ((-3*d)%u)==((-3*d)%v)==0
                for i,j in ((0,3),(2,1)):
                    for fun in (higher,higher2):
                        assert (fun(ds[i])-fun(-ds[j]))%(ds[i]+ds[j])==0
                p1,p2=ds[0]+ds[3],ds[2]+ds[1]
                v1,v2=ds[0]-ds[3],ds[2]-ds[1]
                surf=4*a1*a3-a1**4-3*b2*b2
                assert surf==3*p1*p2*((v1-v2)**2-(p1+p2)**2)
                if surf==0:
                    assert ds[0]+ds[1]==0 or ds[2]+ds[3]==0
                for i,j in ((0,3),(1,2)):
                    z=ds[i]+ds[j]
                    b=signs[i]*ds[i]**2+signs[j]*ds[j]**2
                    k3=ds[i]**3+ds[j]**3
                    assert b%z==k3%z==0
                    assert z**4-4*k3*z+3*b*b==0
            is_proper = len(set((*p,*q))) == 8
            proper += is_proper
            if not is_proper:
                continue
            eligible = [(i,j) for i,j in combinations(range(4),2) if ds[i]*ds[j]>0]
            for s,lam in choices:
                if lam is None:
                    exceptional = all(s[i]!=s[j] and ds[i]==ds[j] for i,j in eligible)
                else:
                    exceptional = all(s[i]==s[j] and ds[i]+ds[j]==-2*lam*s[i]/3
                                      for i,j in eligible)
                if exceptional:
                    pos = [i for i in range(4) if ds[i]>0]
                    neg = [i for i in range(4) if ds[i]<0]
                    assert min(len(pos),len(neg)) in (1,2)
                    if lam is None:
                        assert len(pos)==len(neg)==2
                    elif min(len(pos),len(neg)) == 1:
                        majority=max((pos,neg), key=len)
                        assert len({ds[i] for i in majority})==1
                    else:
                        assert s[pos[0]] == -s[neg[0]]
                    patterns += 1
    assert proper>0
    print("genuine words, proper, exceptional checks, alphabet",sum(actual.values()),proper,patterns,A)
    assert sum(signed.values())>0
    print('strict signed-align words', sum(signed.values()))
    return actual,signed,higher_census,laurent_census


def phase_test(actual,d,p,q):
    tol=1e-7
    def phase(alpha,beta,guard=lambda a,b,h:True,gamma=0):
        return sum(n*e(alpha*a+beta*b+gamma*h+d*v) for (a,b,h,v),n in actual.items()
                   if guard(a,b,h))
    plain=phase(0,0)
    assert abs(plain.imag)<tol and plain.real>=0
    max_err=0
    for lam in (0,1,-6,3):
        gs=[phase(j/p,lam*j/p) for j in range(p)]
        assert all(abs(h.imag)<tol and h.real>=-tol for h in gs)
        direct=phase(0,0,lambda a,b,h:(a+lam*b)%p==0)
        err=abs(direct-sum(gs)/p)
        assert err<tol and direct.real>=plain.real/p-tol
        max_err=max(max_err,err)
    gs=[phase(i/p,j/q) for i,j in product(range(p),range(q))]
    assert all(abs(h.imag)<tol and h.real>=-tol for h in gs)
    direct=phase(0,0,lambda a,b,h:a%p==0 and b%q==0)
    err=abs(direct-sum(gs)/(p*q))
    assert err<tol and direct.real>=plain.real/(p*q)-tol
    max_err=max(max_err,err)
    for lam,nu in ((3,-2),(0,4),(-6,1)):
        gs=[phase(j/p,lam*j/p,gamma=nu*j/p) for j in range(p)]
        direct=phase(0,0,lambda a,b,h:(a+lam*b+nu*h)%p==0)
        err=abs(direct-sum(gs)/p)
        assert all(abs(h.imag)<tol and h.real>=-tol for h in gs)
        assert err<tol and direct.real>=plain.real/p-tol
        max_err=max(max_err,err)
    return max_err


def higher_phase(higher_census,d,p):
    def total(a,b,mark=False):
        return sum(m*e(((a*u+b*v)%p)/p+d*lag)
                   for (u,v,lag),m in higher_census.items()
                   if not mark or (u+2*v)%p==0)
    baseline=total(0,0)
    direct=total(0,0,mark=True)
    vals=[total(j,2*j) for j in range(p)]
    assert all(abs(h.imag)<1e-7 and h.real>=-1e-7 for h in vals)
    assert abs(direct-sum(vals)/p)<1e-7 and direct.real>=baseline.real/p-1e-7
    return abs(direct-sum(vals)/p)


def laurent_phase(census,d):
    vals=[sum(n*e((j*w%101)/101+d*v) for (w,v),n in census.items())
          for j in range(101)]
    exact=sum(n*e(d*v) for (w,v),n in census.items() if w==0)
    assert all(abs(x.imag)<1e-7 and x.real>=-1e-7 for x in vals)
    err=abs(exact-sum(vals)/101)
    assert err<1e-7 and exact.real>=vals[0].real/101-1e-7
    return err


def varying_surface_checks(k):
    # The nonvertical surface contains every parabola with prefix (2,y)
    # and target sum -2y, a real varying-sum axis exceptional family.
    fixtures=0
    for y in range(1,33):
        z=-2*y
        for a in range(z+1,0):
            b=z-a
            X=2+y+z
            Y=4-y*y+a*a-b*b
            Z=8+y**3+a**3+b**3
            u=2-X
            w=2*X-4
            assert u==y and w==z
            assert 4*w*(Z-8-u**3)-w**4-3*(Y-4+u*u)**2==0
            fixtures+=1
    p,r=(16,24,30,26),(17,23,31,25)
    assert sum(f(x,k) for x in p)==sum(f(x,k) for x in r)
    assert tuple(3*x for x in p)==tuple(3*x-3*a for x,a in zip(r,(1,-1,1,-1)))
    print("actual axis parabola parameters, real distinct proportional-top sources",fixtures,(p,r))


if __name__=="__main__":
    for k,start in ((0,1),(2,1),(-10,3)):
        # Include the explicit proper word; keep the numerical grid very small.
        p,q,lag=param_checks(k)
        A=tuple(sorted(set((*p,*q,start,start+1))))
        varying_surface_checks(k)
        h0=shifted_pair_counts(A,k)
        actual,signed,high,laur=original_census(A,k)
        errs=[phase_test(words,d,5,q) for words in (actual,signed)
              for d in (0,1/31,sqrt(2)/139) for q in (5,7)]
        print("kappa, true double-central fixture, nonzero lag, raw norm, phase error",
              k,(p,q),lag,h0,max(errs))
        print('higher polynomial signed words and exact modular sum errors',
              sum(high.values()),max(higher_phase(high,d,7) for d in (0,1/31,sqrt(2)/139)))
        print('single-pole Laurent signed words and exact modular sum errors',
              sum(laur.values()),max(laurent_phase(laur,d) for d in (0,1/31,sqrt(2)/139)))
