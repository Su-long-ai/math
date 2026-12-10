"""Exact small raw fixtures for original-octet menu and fixed-dilation checkpoints.
A finite certificate for combinatorial identities, not an asymptotic constant or theorem."""
from collections import Counter
from itertools import product
from math import gcd
import unittest


def conv(x, y):
    z = Counter()
    for a, m in x.items():
        for b, n in y.items():
            z[a+b] += m*n
    return z

def pm(x, sg): return Counter({sg*a:m for a,m in x.items()})
def energy(x): return sum(v*v for v in x.values())
def tails(x, pos, neg):
    z=Counter({0:1})
    for s in [1]*pos+[-1]*neg: z=conv(z,pm(x,s))
    return z
def group(k,q,H): return (k % q, (k//q)//H)

class Physical(unittest.TestCase):
    def test_pair_polys(self):
        checked=0; nonzero=0
        for kappa, A in [(0,[1,2,3,4,5]),(-5,[2,3,4,6,7])]:
            scores=[x**3+kappa*x for x in A]; x=Counter(scores)
            for s1,s2 in [(1,1),(1,-1),(-1,-1)]:
                p=4-int(s1==1)-int(s2==1); n=6-p
                rest=tails(x,p,n); T=energy(tails(x,4,0))
                for a,b,q,H,s in [(1,-1,6,3,0),(2,3,5,4,3),(-2,1,7,3,-4),(6,4,9,5,9),(1,-1,1,200,0)]:
                    blocks={}; edges=Counter()
                    for X,Y in product(scores,repeat=2):
                        v=a*X+b*Y-s
                        if v%q or abs(v)>H*q: continue
                        B=group(a*X,q,H); C=group(b*Y,q,H)
                        blocks.setdefault((B,C),Counter())[s1*X+s2*Y]+=1
                        edges[s1*X+s2*Y]+=1
                    self.assertEqual(edges,sum(blocks.values(),Counter()))
                    left=Counter(B for B,C in blocks); right=Counter(C for B,C in blocks)
                    self.assertLessEqual(max([0,*left.values(),*right.values()]),5)
                    mass=sum(count*rest[-v] for v,count in edges.items())
                    # Measured true two-root joint times independently enumerated other shore via 3+3
                    half_pos=min(p,3); l=tails(x,half_pos,3-half_pos); r=tails(x,p-half_pos,n-(3-half_pos))
                    check=sum(z*l[t]*r[-v-t] for v,z in edges.items() for t in l)
                    self.assertEqual(check,mass)
                    E=energy(conv(edges,edges)); self.assertLessEqual(mass**4,E*T**3)
                    # Exact nonzero pair test still on original signs.
                    nonzero+=bool(mass); checked+=1
        self.assertGreater(nonzero,10)
        print('signed pair menu fixtures:',checked,'positive:',nonzero)

    def test_mixed_common_results(self):
        for kappa,A in [(0,list(range(1,6))),(-5,[2,3,4,6,7])]:
            roots=[i**3+kappa*i for i in A]; x=Counter(roots); sub=Counter(roots[:-1]); d2=tails(x,2,0)
            # Full physical mixed eighth-vs-sumset CS and monotonicity for alternative echoes
            for ls in [(1,1,1,1),(1,2,3,5),(-2,1,1,3)]:
                counters=[]
                for S in [x,sub]:
                    z=Counter({0:1})
                    for k in ls: z=conv(z,Counter({k*j:m for j,m in S.items()}))
                    self.assertGreaterEqual(energy(z)*len(z), sum(S.values())**8)
                    counters.append(z)
                self.assertGreaterEqual(energy(counters[0]),energy(counters[1]))
            # A growing-prime model: distinguish score injectivity from Weyl cancellation
            for p in (101,103,107):
                if len({i%p for i in roots})!=len(roots): continue
                seen={i%p for i in d2}; mixed=conv(d2,Counter({p*s:c for s,c in d2.items()}))
                self.assertGreaterEqual(len(mixed),len(seen)*len(d2))
                r=conv(d2,pm(d2,-1)); nonprincipal=sum(c*r[-p*s] for s,c in r.items() if s)
                self.assertEqual(energy(mixed),r[0]**2+nonprincipal)
                M=max((c for s,c in r.items() if s),default=0)
                self.assertLessEqual(nonprincipal,len(A)**3*M)
        print('exact full-circle dilation and modular reconstruction passed')

    def test_ordinary_gap_norm(self):
        k=-5; A=list(range(3,18)); data=[]
        for x,y in product(A,repeat=2):
            if x==y:continue
            j=x-y; m=x+y; d=x**3+k*x-y**3-k*y
            self.assertEqual(4*d,3*j*m*m+j**3+4*k*j)
            data.append((j,m,d))
        checked=0; live=0
        for (j,m,d),(J,M,D) in product(data,repeat=2):
            a=2; b=D-a*d
            K=4*b+a*(j**3+4*k*j)-(J**3+4*k*J)
            self.assertEqual(K,3*(J*M*M-a*j*m*m))
            self.assertEqual(K==0,J*M*M==a*j*m*m)
            live+=bool(K*b); checked+=1
        self.assertGreater(live,checked//2)
        print('ordinary norm fixtures:',checked,'nonzero RHS and intercept:',live)

if __name__=='__main__': unittest.main(verbosity=2)
