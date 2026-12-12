"""Finite genuine checks of nested score-kernel averages; never asymptotic."""
from collections import Counter, defaultdict
from cmath import exp
from itertools import product
from math import pi


def run(p,h,linear):
    S=[x**3+linear*x for x in range(1,15)]
    R2=Counter(x+y for x,y in product(S, repeat=2))
    R4=Counter()
    for a,c in R2.items():
        for b,d in R2.items():
            R4[a+b]+=c*d
    Q=p**h
    qnext=Q*p
    W=Counter()
    for a,c in R4.items():
        for b,d in R4.items():
            if (a-b)%Q==0:
                W[(a-b)//Q]+=c*d
    th=1.0/(qnext*11)

    def F(t): return sum(exp(2j*pi*t*x) for x in S)
    shifts=[]
    for b in range(p):
        direct=sum(abs(F(th+(b+p*a)/qnext))**8 for a in range(Q))/Q
        coeff=sum(c*exp(2j*pi*(th+(b/qnext))*Q*t) for t,c in W.items())
        assert abs(direct-coeff)<=1e-8*max(1,direct)
        shifts.append(direct)
    folded=defaultdict(complex)
    for d,w in W.items():
        folded[d%p]+=w*exp(2j*pi*th*d*Q)
    assert abs(sum(x*x for x in shifts)-p*sum(abs(x)**2 for x in folded.values()))<=1e-8*sum(x*x for x in shifts)
    assert abs(sum(shifts)-p*folded[0])<=1e-8*sum(shifts)

    by_raw=defaultdict(Counter)
    for v,n in R2.items():
        by_raw[v%p][v]=n
    binary=Counter()
    for row in by_raw.values():
        for u,nu in row.items():
            for v,nv in row.items():
                binary[u-v]+=nu*nv
    pair=Counter()
    for u,nu in R2.items():
        for v,nv in R2.items():
            pair[u-v]+=nu*nv
    mark=Counter()
    for d,w in binary.items():
        for c,v in pair.items():
            if (c+d)%Q==0:
                mark[(c+d)//Q]+=w*v
    assert all(w<=mark[0] for w in mark.values())
    value=sum(c*exp(2j*pi*th*Q*d) for d,c in mark.items())
    def mark_freq(t):
        A=sum(abs(sum(n*exp(2j*pi*t*z) for z,n in row.items()))**2 for row in by_raw.values())
        return A*abs(F(t))**4
    rhs=sum(mark_freq(th+a/Q) for a in range(Q))/Q
    assert abs(value-rhs)<=1e-8*max(1,rhs)
    assert any(d!=0 for d in mark)
    print("actual_prime_digit_averages",p,h,linear,
          {"q_vertical_support":len(W),"q_next_vertical_support":sum(d%p==0 for d in W),
           "true_shifted_marked_support":len(mark),"children":len(shifts)})


if __name__=="__main__":
    for p,h in ((5,2),(7,2),(5,3)):
        for b in (0,2):
            run(p,h,b)
    print("PASS: actual nested Fourier means, complex-folded Parseval, and shifted binary ledger")
