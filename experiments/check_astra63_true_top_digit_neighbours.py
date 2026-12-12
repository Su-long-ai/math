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



def test_common_menu_and_real_arcs():
    """Check exact Taylor and paired digit invariance on a physical top mask."""
    p=37
    A,B,C,D=2,-3,5,9
    f=lambda x: A*x**3+B*x*x+C*x+D
    grouped={r:[
        (u+((r+u*u+2*u*r)%3)*p)
        for u in (1,3,6,9,12,17,26,30)
    ] for r in (1,2,4,7,11,15,18,24,30,35)}
    theta_num,theta_den=123456789,10**9
    digits=[(a,c,b) for a,c,b in ((1,7,9),(2,1,16),(0,27,35),
                                  (32,1,1),(6,23,11),(8,2,17))]
    roots=[r+p*t for r,T in grouped.items() for t in T]
    e=lambda u,q: exp(2j*pi*((u%q)/q))
    real_phase=lambda u: e(theta_num*u,theta_den)
    all_g=[p*p*a+p*c+b for a,c,b in digits]
    checked=0
    for a,c,b in digits:
        g=p*p*a+p*c+b
        reconstructed=0j
        for r,T in grouped.items():
            L=3*A*r*r+2*B*r+C
            Q=3*A*r+B
            U=0j
            for t in T:
                assert (g*(f(r+p*t)-f(r))-p*b*L*t-p*p*(c*L*t+b*Q*t*t))%p**3==0
                U+=real_phase(f(r+p*t))*e(b*L*t,p*p)*e(c*L*t+b*Q*t*t,p)
                checked+=1
            reconstructed+=e(g*f(r),p**3)*U
        direct=sum(real_phase(f(x))*e(g*f(x),p**3) for x in roots)
        assert abs(reconstructed-direct)<1e-9

    strip_witnesses=0
    for g,g2 in product(all_g,repeat=2):
        d=(g-g2)%p**2
        if d%p==0:
            continue
        Bstar=d%p
        Cstar=d//p
        all_strips=0
        for r in range(p):
            L=3*A*r*r+2*B*r+C
            small=(Bstar*L)%p
            if min(small,p-small)<=3:
                all_strips+=1
        assert all_strips<=2*7
        for r,T in grouped.items():
            L=3*A*r*r+2*B*r+C
            Q=3*A*r+B
            j,k=divmod(Bstar*L,p)
            shifted_j=(Bstar+p)*L//p
            assert (Cstar*L+j-(Cstar-1)*L-shifted_j)%p==0
            for t in T:
                v,u=divmod(t,p)
                rhs=p*(Bstar*Q*u*u+(Cstar*L+j)*u+Bstar*L*v)+k*u
                lhs=d*L*t+p*Bstar*Q*t*t
                assert (rhs-lhs)%p**2==0
                if min(k,p-k)<=3:
                    strip_witnesses+=1
                    assert abs(e(Bstar*L*v,p)-1)<=2*pi*3*v/p+1e-12
                checked+=1
    assert strip_witnesses>0

    # True integer chords are not replaced by their residues in coefficients.
    a0,J=1022,71
    signed=Counter(f(x)-f(y) for x,y in product(roots,repeat=2))
    from_chords=sum(c*real_phase(d)*
                    sum(e(a*d,p**3) for a in range(a0,a0+J))
                    for d,c in signed.items())
    exact_real=sum(abs(sum(real_phase(f(x))*e(a*f(x),p**3)
                           for x in roots))**2 for a in range(a0,a0+J))
    assert abs(exact_real-from_chords)<1e-7
    print("actual_same_digit_menu",p,A,B,C,{"identities":checked,
          "physical_top_digit_strip_witnesses":strip_witnesses,
          "real_arc_slots":J,"true_chords":len(signed)})

if __name__=="__main__":
    for p,h in ((5,2),(7,2),(5,3)):
        for b in (0,2):
            run(p,h,b)
    test_common_menu_and_real_arcs()
    print("PASS: actual nested Fourier means, shifted binary ledger, and common digit menu")
