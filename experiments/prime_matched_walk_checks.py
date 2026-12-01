"""Small exact Fourier coefficient checks, stdlib, no network."""
from collections import Counter, defaultdict
from fractions import Fraction
from dataclasses import dataclass
from itertools import product
import random


@dataclass(frozen=True)
class Gaussian:
    real: Fraction = Fraction(0)
    imag: Fraction = Fraction(0)

    def __add__(self, other):
        return Gaussian(self.real+other.real, self.imag+other.imag)

    def __mul__(self, other):
        if not isinstance(other, Gaussian):
            return Gaussian(self.real*other, self.imag*other)
        return Gaussian(self.real*other.real-self.imag*other.imag,
                        self.real*other.imag+self.imag*other.real)

    def __truediv__(self, d):
        return self * Fraction(1,d)

    def conjugate(self):
        return Gaussian(self.real,-self.imag)


WEIGHTS = [Gaussian(1),Gaussian(-1),Gaussian(0,1),Gaussian(0,-1),
           Gaussian(),Gaussian(0,Fraction(1,2))]


def conv(a, b):
    c = defaultdict(Gaussian)
    for i, u in a.items():
        for j, v in b.items():
            c[i + j] += u * v
    return c


def l2(a):
    return sum(z.real * z.real + z.imag * z.imag for z in a.values())


def coefficients(A, P, u, n=1):
    f = defaultdict(Gaussian)
    for x in A:
        f[P(x)] += u[x] / n
    return f


def walk(G, P, u, w):
    out = defaultdict(Gaussian)
    for x, y in G:
        out[P(y) - P(x)] += u[y] * u[x].conjugate() * w(x,y)
    return out


def projection(A, P, u, G, q):
    n = len(A)
    g2 = conv(G, G)
    lhs = l2(conv(coefficients(A, P, u, n), g2))
    slots = defaultdict(list)
    for x in A:
        slots[P(x) % q].append(x)
    rhs = sum(l2(conv(coefficients(row, P, u, n), g2)) for row in slots.values())
    bound = Fraction(sum(len(row)**2 for row in slots.values()), n**2) * l2(g2)
    assert lhs == rhs and lhs <= bound


def shifted(P, h, ys):
    vals = [(P(y+h)-P(y))//h for y in ys]
    assert all((P(y+h)-P(y)) % h == 0 for y in ys)
    d = Counter(y-z for y,z in product(vals, repeat=2))
    assert d[0] <= 2*len(ys)
    assert sum(d.values()) == len(ys)**2
    return sum(v*v for v in d.values())


rng = random.Random(223)
nchecks = 0
for a,b,c,d in ((1,0,0,0), (-2,3,4,-9), (3,-33,80,7)):
    P = lambda x: ((a*x+b)*x+c)*x+d
    for h in (-17, 23):
        ys = rng.sample(range(abs(h)+1,abs(h)+19), 9)
        pairs = [(y,y+h) for y in ys]
        A = sorted({x for e in pairs for x in e} | {3,47})
        u = {x:rng.choice(WEIGHTS) for x in A}
        m = len(pairs)
        G = walk(pairs,P,u,lambda *_:Fraction(1,m))
        projection(A,P,u,G,abs(h))
        e4 = shifted(P,h,ys)
        assert l2(conv(G,G)) <= Fraction(e4,m**4)
        nchecks += 1
    p = 13
    for _ in range(3):
        A = sorted(rng.sample(range(1,150),34))
        u = {x:rng.choice(WEIGHTS) for x in A}
        slots = defaultdict(list)
        for x in A:
            slots[x%p].append(x)
        pairs = [(v[i],v[i+1]) for v in slots.values() for i in range(0,len(v)-1,2)]
        assert len(pairs) >= (len(A)-p)/2
        assert len({x for e in pairs for x in e}) == 2*len(pairs)
        assert all((P(y)-P(x))%p==0 for x,y in pairs)
        mm = len(pairs)
        G = walk(pairs,P,u,lambda *_:Fraction(1,mm))
        projection(A,P,u,G,p)
        allpairs=[(x,y) for row in slots.values() for x,y in product(row,repeat=2) if x!=y]
        G = walk(allpairs,P,u,lambda x,y:Fraction(1,len(A)*len(slots[x%p])))
        projection(A,P,u,G,p)
        nchecks += 2
    pitch,L = 29,4
    rootblocks = [[base+pitch*j for j in range(L) if rng.randrange(5)]
                  for base in rng.sample(range(1,pitch),4)]
    rootblocks = [x for x in rootblocks if x]
    A = sorted(x for row in rootblocks for x in row)
    u = {x:rng.choice(WEIGHTS) for x in A}
    m_row = {x:len(row) for row in rootblocks for x in row}
    edges = [(x,y) for row in rootblocks for x,y in product(row,repeat=2) if x!=y]
    G = walk(edges,P,u,lambda x,y:Fraction(1,len(A)*m_row[x]))
    projection(A,P,u,G,pitch)
    assert all(G[k]==G[-k].conjugate() for k in G)
    sq = sum(Fraction(1,len(A)*m_row[x])**2 for x,y in edges)
    assert sq <= Fraction(len(rootblocks),len(A)**2)
    nchecks += 1
    h,k=31,41
    X, Y, Z = range(1,12),range(15,24),range(31,43)
    Q = lambda y:(P(y+h)-P(y))//h
    R = lambda z:(P(z+h+k)-P(z+h)-P(z+k)+P(z))//(h*k)
    pickx = {P(x)%h:x for x in X}
    picky = {Q(y)%k:y for y in Y}
    sums = [P(x)+h*Q(y)+h*k*R(z)
            for x,y,z in product(pickx.values(),picky.values(),Z)]
    assert len(set(sums))==len(pickx)*len(picky)*len(Z)
    nchecks += 1
for p in (5,7,17,37,101):
    edges=[]
    for r in range(1,p):
        d=pow(3*r*r,-1,p)
        t=(((1-3*d*r*r)//p-3*d*d*r)*pow(6*d*r,-1,p))%p
        x=r+p*t
        y=x+p*d
        edges.append((x,y))
        assert (y**3-x**3)%(p**3)==p
    A=sorted(x for edge in edges for x in edge)
    assert len(set(A))==2*(p-1) and max(A)<=2*p*p
    rho=Counter(x**3%p for x in A)
    assert sum(v*v for v in rho.values())<=6*len(A)
    assert max(Counter(y-x for x,y in edges).values())<=2
    nchecks += 1
for p in (7,17,37):
    for a,b,c,d in ((1,0,0,0), (-2,3,4,-9), (3,-33,80,7)):
        K=4
        P=lambda x: ((a*x+b)*x+c)*x+d
        P1=lambda r: 3*a*r*r+2*b*r+c
        P2=lambda r: 6*a*r+2*b
        edges=[]
        C=2+p
        for r in range(p):
            if (P1(r)*P2(r))%p==0:
                continue
            d0=2*pow(P1(r),-1,p)%p
            for j in range(K):
                h=d0+j*p
                t=(((C-h*P1(r))//p-P2(r)*h*h*pow(2,-1,p))
                   *pow(P2(r)*h,-1,p))%p
                x=r+p*t+(1+j*(K+3))*p*p
                y=x+p*h
                assert (P(y)-P(x))%(p**3)==p*C
                edges.append((x,y))
        A=sorted(x for e in edges for x in e)
        assert len(A)==len(set(A)) and 1<=min(A)<=max(A)<(1+K*(K+3))*p*p
        assert max(Counter(y-x for x,y in edges).values())<=2
        rho=Counter(P(x)%p for x in A)
        assert sum(v*v for v in rho.values())<=6*K*len(A)
        nchecks+=1
print(f"PASS: {nchecks} exact projection, true chord, coding, and jet fixtures")
