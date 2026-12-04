"""Exact regression for the native moving additive / physical product Radon bound."""
from itertools import product
import numpy as np

def phase(q, t):
    return np.exp(2j * np.pi * (t % q) / q)

def finite_check(q, kappa, xi):
    d = [(x, y) for x in range(q) for y in range(q)]
    score = lambda x: x**3 + kappa * x
    r = np.zeros((q*q, q*q), complex)
    for i, (x, y) in enumerate(d):
        for v in range(q):
            s = (x - v * (x-y)) % q
            r[v*q+s, i] = phase(q, xi*v*(score(x)-score(y)))
    # The multiplier can depend on the entire incidence point (v,s).
    m = np.array([0 if (v+2*s) % 5 == 0 else phase(q, v*s) for v,s in d])
    literal = np.zeros_like(r)
    for i, (x,y) in enumerate(d):
        for k, (a,c) in enumerate(d):
            delta = (x-y-a+c) % q
            if delta:
                v = ((x-a)*pow(delta,-1,q)) % q
                s = (x-v*(x-y)) % q
                voltage = (a-x)*(score(x)-score(y)-score(a)+score(c))*pow(delta,-1,q)
                literal[i,k] = m[v*q+s]*phase(q,xi*voltage)
                j, h = x-y, a-c
                Q = lambda a,b: a*a+a*b+b*b+kappa
                B = (a-x)*Q(c,y)-(c-y)*Q(a,x)
                N = score(a)-score(c)-score(x)+score(y)
                assert (B*pow(-delta,-1,q) - (3*s*s + kappa + v*(1-v)*(j*j+j*h+h*h))) % q == 0
                assert (N*pow(-delta,-1,q) - (3*s*s+kappa+3*s*(2*v-1)*(j+h)+(1-3*v+3*v*v)*(j*j+j*h+h*h))) % q == 0
    correction = np.diag((abs(r)**2).T @ m)
    assert np.max(abs(literal - (r.conj().T @ (m[:,None]*r)-correction))) < 1e-11
    rng = np.random.default_rng(q)
    a,b,c,f = rng.normal(size=(4,q))+1j*rng.normal(size=(4,q))
    lhs, rhs = (a[:,None]*b.conj()).ravel(), (c[:,None]*f.conj()).ravel()
    assert np.linalg.norm(r @ lhs)**2 <= 5*q*np.linalg.norm(lhs)**2
    assert abs(np.vdot(lhs,literal @ rhs)) <= 6*q*np.linalg.norm(lhs)*np.linalg.norm(rhs)
    for a in (a, np.ones(q), np.eye(q)[0]):
        s = np.array([sum(a[x]*phase(q,om*score(x)+u*x) for x in range(q))
                      for om,u in d])
        assert sum(abs(s)**4) <= 3*q*q*np.linalg.norm(a)**4+1e-8

def pad_check(p):
    f = np.array([0,2,1,0,3,0,1]+[0]*(p-7),dtype=float)
    g = np.roll(f,3)
    levels = lambda u,v: np.array([sum(u[x]*v[(x-i)%p] for x in range(p)) for i in range(p)])
    norm = lambda u: sum(abs(np.fft.fft(u)))/p
    n0 = np.dot(f,f)
    for n in [levels(f,f),levels(f,g)]:
        assert abs(norm(n)-n0)<1e-10
        h=2*n0+n
        assert np.all(h>=n) and norm(1/h)<=1/n0+1e-10
        for k in range(1,5):
            assert norm(h**(-k))<=n0**(-k)+1e-10

def real_check():
    P = lambda x: x**3
    p,q=41,23
    E=(1,2,3,4); F=(8,12,5,13)
    x,w,y,z=E; a,b,c,d=F
    h=P(x)+P(w)-P(y)-P(z)
    transverse=P(x)+P(w)-P(a)-P(b)
    assert h==P(a)+P(b)-P(c)-P(d)==-82
    assert h%p==0 and h%q!=0 and transverse==-2231 and transverse%q==0 and transverse%p!=0
    for r in [p,q]:
        for bank in [list(E+F),[P(u) for u in E+F]]:
            assert len({sign*v%r for sign in [-1,1] for v in bank})==16
    j,k=x-y,a-c
    v=(x-a)*pow((j-k)%q,-1,q)%q
    frac=(a-x)*(P(x)-P(y)-P(a)+P(c))*pow((j-k)%q,-1,q)%q
    assert (x-v*j-a+v*k)%q==0 and frac==v*(P(a)-P(c)-P(x)+P(y))%q
    print("true p=41, q=23 nonzero native moving voltage:", frac)

def exact_scalar_check():
    # Original integer scalar equation; no reduction of the score equation mod q.
    p,q=7,11
    P=lambda x:x**3-2*x
    A=[1,2,3,6]
    chords=list(product(A,repeat=2))
    scores=[P(x)-P(y) for x,y in chords]
    tested=np.zeros(4096,complex)
    other=np.zeros(4096,complex)
    indicator=lambda s:s%p==0
    for i,(x,y) in enumerate(chords):
        for k,(a,c) in enumerate(chords):
            D=(x-y-a+c)%q
            if D and indicator(scores[i]-scores[k]):
                tested[(scores[i]-scores[k])%len(tested)] += phase(q,3*(a-x)*(scores[i]-scores[k])*pow(D,-1,q))
            other[(scores[i]+scores[k])%len(other)]+=1
    direct=np.dot(tested,other[(-np.arange(len(other)))%len(other)])
    integral=np.mean(np.fft.fft(tested)*np.fft.fft(other))
    assert abs(direct-integral)<1e-8
    # The other two untouched chords are a literal product of four unary phases.
    norm4=np.mean(abs(np.fft.fft(other)))
    direct_n4=sum(1 for a,b,c,d in product(A,repeat=4) if P(a)-P(b)+P(c)-P(d)==0)
    assert abs(norm4-direct_n4)<1e-8
    assert abs(direct)<=6*q*len(A)**2*norm4+1e-8

if __name__ == "__main__":
    finite_check(11,0,4)
    finite_check(13,5,6)
    pad_check(29)
    real_check()
    exact_scalar_check()
    print("native moving additive product/Radon and pad regression PASS")
