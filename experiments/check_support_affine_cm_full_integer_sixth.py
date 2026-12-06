#!/usr/bin/env python3
"""Degree-one native I_j branch and exact finite-field sixth-trace reduction."""
import cmath
import itertools
import math

def log_table(p):
    for g in range(2, p):
        ls, x = {}, 1
        for j in range(p - 1):
            ls[x] = j
            x = x*g % p
        if len(ls) == p-1:
            return ls
    raise AssertionError(p)

def sixth(p, a, b, exponent):
    ls = log_table(p)
    e = [cmath.exp(2j*math.pi*k/p) for k in range(p)]
    chi = [0] + [cmath.exp(2j*math.pi*(exponent*ls[x]%(p-1))/(p-1)) for x in range(1,p)]
    K = [[e[(a*(x+y)**3 + b*(x-y)**2)%p]*chi[(x-y)%p]
          for y in range(p)] for x in range(p)]
    G = [[sum(K[x][y]*K[z][y].conjugate() for y in range(p))
          for z in range(p)] for x in range(p)]
    tr = sum(G[x][y]*G[y][z]*G[z][x]
             for x,y,z in itertools.product(range(p), repeat=3))
    # All equal x, or exactly two equal x and the forced two equal y.
    val = complex(p*(p-1)**3 + 3*p*(p-1)**2*(p-2))
    # The common translation has p choices; y_i follows the exact B=0
    # parametrization. Separate b--Kummer and d--cubic sums.
    for u in range(2,p):
        r = (0,1,u)
        rp = (1,u,0)
        sm = [x+y for x,y in zip(r,rp)]
        vd = sum((x-y)*(x+y)**2 for x,y in zip(r,rp))
        assert vd%p
        aff = [(x,(-s)%p) for x,s in zip(r,sm)] + [(x,(-s)%p) for x,s in zip(rp,sm)]
        assert len(set(aff))==6
        bad = {v for v in range(p) if len({(c+v*m)%p for c,m in aff})<6}
        assert len(bad)<=15
        for v in range(p):
            z = 3*v*(v+1)*vd
            lhs = sum(e[(a*d**3*z)%p] for d in range(1,p))
            rhs = 0j
            for t in range(p):
                q = [(x-t-v*s)%p for x,s in zip(r,sm)]
                qp = [(x-t-v*s)%p for x,s in zip(rp,sm)]
                if not all(q+qp):
                    continue
                k = 1
                for i in range(3):
                    k = k*q[i]*pow(qp[i],-1,p)%p
                rhs += chi[k]
            val += p*lhs*rhs
            if v not in bad:
                assert abs(rhs) <= 5*math.sqrt(p)+1e-7
    assert abs(tr-val)<1e-6*p, (p,tr,val)
    assert 0<=tr.real<=20*p**4
    return round(tr.real/p**4,6)

def raw(t, kap):
    a,b,c,d = 2*t+1,2*t-1,t+4,t-4
    f = lambda u: u**3+kap*u
    h,k = a-b,c-d
    H,K = (f(a)-f(b))//h,(f(c)-f(d))//k
    return (a,b,c,d), h*H-k*K,k*H-h*K

def actual_fixtures():
    seen=0
    for kap in (0,1,7):
      for t,u in itertools.combinations(range(9,35),2):
        E,s,x=raw(t,kap)
        F,s2,y=raw(u,kap)
        if len(set(E+F))!=8:
          continue
        assert s==s2!=0
        for j in (-2,-1,1,2):
          A=x+j*s
          D=A-y
          I=2*D*(-A*y-s*s)
          assert I!=0
          assert D*D - 4*(-A*y-s*s) == (A+y)**2 + 4*s*s
          for p in (11,13,17,19,23,29,31,37,41):
            if not s%p or not A%p or not y%p:
              continue
            Z=A*pow(s,-1,p)%p
            W=-y*pow(s,-1,p)%p
            if Z in (0,1,p-1) or W in (0,1,p-1) or Z==W or not (Z*Z+1)%p or not (W*W+1)%p:
              continue
            K=(Z*W+1)*pow((Z-W)%p,-1,p)%p
            assert (K*K+1-(Z*Z+1)*(W*W+1)*pow((Z-W)**2%p,-1,p))%p==0
            if not I%p:
              assert (not D%p)==(W==(-Z)%p)
              if not D%p:
                L=(Z*Z+1)*pow(2*Z,-1,p)%p
              else:
                assert W==pow(Z,-1,p)
                L=(Z*Z+1)*pow((Z*Z-1)%p,-1,p)%p
              assert (K*K+1-L*L)%p==0
              seen+=1
    assert seen>100
    return seen

if __name__=='__main__':
    rows=[(p,sixth(p,2,3,e)) for p in (11,13,17,19,23,31,37,41) for e in (1,(p-1)//2)]
    print('exact S6 reconstruction',rows)
    print('genuine eight-root branch contacts',actual_fixtures())
