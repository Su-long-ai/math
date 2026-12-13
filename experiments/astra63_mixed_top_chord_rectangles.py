"""Finite CRT checks for the mixed top-digit box in subcritical banks."""
from cmath import exp, pi
from itertools import product
from random import Random


def e(a, q):
    return exp(2j*pi*(a % q)/q)


def phase(p, q, b, mu, d, s, delta):
    a = b + p*(b*b+mu) + p*p*d
    return e(a*delta,p**4)*e(s*delta,q)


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
    print("PASS: exact carry branches (fully surviving, linear veto, quadratic completion) =",counts)


if __name__ == "__main__":
    main()
