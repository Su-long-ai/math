"""Finite CRT checks for the mixed top-digit box in subcritical banks."""
from cmath import exp, pi
from collections import Counter
from fractions import Fraction
from itertools import product
from random import Random


def e(a, q):
    return exp(2j*pi*(a % q)/q)


def phase(p, q, b, mu, d, s, delta):
    a = b + p*(b*b+mu) + p*p*d
    return e(a*delta,p**4)*e(s*delta,q)



def check_joint_true_slots():
    p, D, d = 3, 3**5 * 5, Fraction(1,17)
    roots = list(range(1,9))
    score = {x: x**3+2*x for x in roots}
    raw = Counter(score[x]-score[y] for x in roots for y in roots
                  if x != y and (x-y)%p == 0)
    allpairs = Counter(score[x]-score[y] for x in roots for y in roots)
    size = 1 << ((4*max(score.values())).bit_length())
    def fphase(t):
        return sum(e(t.numerator*z,t.denominator) for z in score.values())
    def vphase(t):
        return sum(w*e(t.numerator*z,t.denominator) for z,w in raw.items())
    def conv(S,T,shift,other):
        C = Counter()
        for a,x in S.items():
            for b,y in T.items():
                C[a+b] += x*y*e(shift.numerator*a,shift.denominator)*e(other.numerator*b,other.denominator)
        return C
    K = conv(allpairs,allpairs,d,Fraction(0))
    denom_count = 0
    for a,b in [(0,0),(1,2),(4,17),(73,932),(1159,111),(623,380),(25,44)]:
        eta,zeta=Fraction(a,D),Fraction(b,D)
        U=conv(raw,raw,d+eta,zeta)
        exact=sum(w*K[-lag] for lag,w in U.items())
        direct=sum(vphase(t+d+eta)*vphase(t+zeta)*abs(fphase(t+d)*fphase(t))**2/size
                   for t in (Fraction(j,size) for j in range(size)))
        assert abs(exact-direct)<1e-7
        denom_count += 1
    theta=Fraction(1,73)
    choices={}
    for a in range(D):
        t=theta+Fraction(a,D)
        if min(abs(fphase(t)),abs(fphase(t+d)))>2:
            choices.setdefault(a%(p*p),a)
    E=list(choices.values())
    mult = Counter(((v-u)%D,(w-u)%D) for u,v,w in product(E,repeat=3))
    assert sum(mult.values()) == len(E)**3 and all(
        sum(c for (v,w),c in mult.items() if (v%(p*p),w%(p*p))==(a,b))<=len(E)
        for a,b in product(range(p*p),repeat=2))
    # Fubini on all physical source rows even with a full joint upper-label map.
    bank={((v%(p*p))%p,(v%(p*p))//p,(w%(p*p))%p,(w%(p*p))//p):(v,w)
          for v,w in mult}
    rows=list(range(7))
    expected=sum((row+1)*(v+3*w+17) for row in rows for v,w in bank.values())
    combined=0
    for mu in product(range(p),repeat=4):
        for row in rows:
            t=tuple((m+(k+1)*row)%p for k,m in enumerate(mu))
            if t in bank:
                v,w=bank[t]
                combined += (row+1)*(v+3*w+17)
    assert combined==expected
    return denom_count,len(bank),len(E)



def check_crossed_true_slots():
    p, D, d = 3, 3**4*5, Fraction(1,17)
    d0=Fraction(round(d*D),D)
    roots=range(1,9)
    S=lambda x:x**3+2*x
    rows=[[x for x in roots if x%p==r] for r in range(p)]
    raw=[[(x,y) for x,y in product(R,repeat=2) if x!=y] for R in rows]
    allpairs=Counter(S(x)-S(y) for x,y in product(roots,repeat=2))
    def F(t,R=roots):
        return sum(e(t.numerator*S(x),t.denominator) for x in R)
    def conv():
        C=Counter()
        for x,u in allpairs.items():
            for y,v in allpairs.items():
                C[x+y]+=u*v*e(d.numerator*x,d.denominator)
        return C
    tail=conv()
    size=1<<((4*max(map(S,roots))).bit_length())
    count=0
    for a,b in [(0,0),(1,2),(17,12),(73,54)]:
        ta=d+Fraction(a,D)-d0
        tb=Fraction(b,D)
        total=0j
        for r,t in product(range(p),repeat=2):
            if r==t:
                continue
            for (x1,y2),(x2,y1) in product(raw[r],raw[t]):
                z1,z2=S(x1)-S(y1),S(x2)-S(y2)
                total+=tail[-z1-z2]*e(ta.numerator*z1,ta.denominator)*e(tb.numerator*z2,tb.denominator)
        check=0j
        for i in range(size):
            v=Fraction(i,size)
            w=[]
            for r in range(p):
                w.append(sum(e((v+ta).numerator*S(x),(v+ta).denominator)*
                             e(-(v+tb).numerator*S(y),(v+tb).denominator)
                             for x,y in raw[r]))
            check+=(abs(sum(w))**2-sum(abs(x)**2 for x in w))*abs(F(v)*F(v+d))**2/size
        assert abs(total-check)<1e-7
        count+=1
    t=Fraction(2,61)
    vectors=[[F(t+Fraction(h,D),R) for R in rows] for h in (1,3,7,18)]
    count+=len(vectors)**2
    Gram=sum(abs(sum(x*y.conjugate() for x,y in zip(u,v)))**2
             for u,v in product(vectors,repeat=2))/len(vectors)**2
    mat=[[sum(v[r]*v[s].conjugate() for v in vectors)/len(vectors)
          for s in range(p)] for r in range(p)]
    assert abs(Gram-sum(abs(e)**2 for row in mat for e in row))<1e-9
    assert Gram+1e-9 >= (sum(abs(sum(v))**2 for v in vectors)/len(vectors))**2/p**2
    return count



def check_prescribed_row_kernel_density():
    p,Q,r=3,5,3
    P=p**r
    D=P*p**3*Q
    low=list(range(2,P,3))
    support=[b+P*((b*b+2*b+4)%(p**3*Q)) for b in low]
    assert len(set(t%(D//p**3) for t in support))==len(support)
    count=0
    for H in (support,support[::2]):
        grid=D//p**3
        coeff=[sum(e(t*j,grid) for t in H)/len(H) for j in range(grid)]
        assert abs(sum(abs(x)**2 for x in coeff)-grid/len(H))<1e-8
        for k in (1,2,3,4):
            # Same true frequencies, with the promised finite alias factor.
            lhs=sum(abs(sum(e(t*k*j,grid) for t in H)/len(H))**2
                    for j in range(-grid//3,grid//3+1))
            assert lhs<=(k+1)*grid/len(H)+1e-7
            count+=1
    return count



def check_vector_pure_kernel():
    d=5
    x0=12
    def f(x):
        return 2*x**3-x*x-2*x
    for h in range(-24,25,4):
        x=x0+d*h
        F2=(x-x0,x*x-x0*x0,f(x)-f(x0)-2*d**3*h**3)
        lift=tuple(c//b for c,b in zip(F2,(2,4,4)))
        assert tuple(n*b for n,b in zip(lift,(2,4,4)))==F2
        g=((x-x0)//2,(x*x-x0*x0)//4,(f(x)-f(x0))//4)
        z=tuple(a-b for a,b in zip(g,lift))
        assert z[0]==z[1]==0 and 4*z[2] == 2*d**3*h**3
    D=d**3*173
    coefficients=[(Fraction(j*j,11),Fraction(j**3,13),Fraction(j*j+2*j,D))
                  for j in range(1,40)]
    count=0
    for h in range(-50,51):
        n=d**3*h
        lhs=sum(e(t.numerator*n,t.denominator) for _,_,t in coefficients)
        rhs=sum(e((t*d**3).numerator*h,(t*d**3).denominator) for _,_,t in coefficients)
        assert abs(lhs-rhs)<1e-10
        count+=1
    return count


def main():
    rng = Random(177365)
    counts = [0, 0, 0]
    for p,q in [(7,5),(11,7),(17,11),(31,13)]:
        # Each rectangle retains exact integer delta with genuinely correct labels.
        for j in range(150):
            u0,u1 = rng.sample(range(1,p),2)
            v0,v1 = rng.sample(range(q),2)
            mu = rng.randrange(p)
            # Control the three frequency branches, including signed integer carry.
            D = [0,1,p,p*p,(p*p*q),-(p*p*q)][j%6]
            # t_i = u_i + p*z_i + p^2*z_i' with t mod q the desired p-inverse v.
            vals = []
            for u,v in [(u0,v0),(u0,v1),(u1,v0),(u1,v1)]:
                t0 = u + p*rng.randrange(p) + p*p*rng.randrange(p)
                k = ((v-p*t0)*pow(p**4,-1,q)) % q
                vals.append(p*(t0+k*p**3))
            # Replace only the closing true integer to realize the given difference
            # without altering either grid address of its cell.
            step = p*p*q
            old = vals[0]-vals[1]-vals[2]+vals[3]
            target = step*D
            assert old % step == 0
            vals[3] += target-old
            assert [v//p%p for v in vals] == [u0,u0,u1,u1]
            assert [v%q for v in vals] == [v0,v1,v0,v1]
            ts = [v//p for v in vals]
            zs = [(t//p)%p for t in ts]
            zhigh = [(t//(p*p))%p for t in ts]
            zz = zs[0]-zs[1]-zs[2]+zs[3]
            zz_high = zhigh[0]-zhigh[1]-zhigh[2]+zhigh[3]
            sums = 0j
            for b in range(p):
                d,s = rng.randrange(p),rng.randrange(q)
                P = [phase(p,q,b,mu,d,s,x) for x in vals]
                W = P[0]*P[1].conjugate()*P[2].conjugate()*P[3]
                pred = e(b*zz,p*p)*e((b*b+mu)*zz+b*zz_high,p)
                assert abs(W-pred) < 1e-10
                sums += W
            if target%p**4 == 0:
                assert abs(sums-p) < 1e-9
                counts[0] += 1
            elif zz%p == 0:
                assert abs(sums) < 1e-9
                counts[1] += 1
            else:
                counts[2] += 1
        # Exact box CS with multi-label complex weights; top digits vary arbitrarily.
        for j in range(20):
            W={(u,v):complex(rng.randrange(-4,5),rng.randrange(-4,5))
               for u,v in product(range(p),range(q))}
            d,s=rng.randrange(p),rng.randrange(q)
            X=sum(w*e(d*u,p)*e(s*v,q) for (u,v),w in W.items())
            box=sum(abs(sum(W[u,v]*W[u,v2].conjugate()
                            for u in range(p)))**2 for v,v2 in product(range(q),repeat=2))
            assert abs(X)**4 <= (p*q)**2*box+1e-3
    print("PASS: exact carry branches (fully surviving, linear veto, quadratic completion) =",counts, "; joint physical slot/grid/lift checks =",check_joint_true_slots(), "; crossed true equal-level checks =",check_crossed_true_slots(), "; prescribed cubic-kernel density checks =",check_prescribed_row_kernel_density(), "; vector retuning/kernel checks =",check_vector_pure_kernel())


if __name__ == "__main__":
    main()
