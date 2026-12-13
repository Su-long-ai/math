#!/usr/bin/env python3
"""Finite exact regression for mixed cubed-gap arithmetic, not a scalar bound."""

from collections import Counter
from itertools import product, permutations
from math import prod


def score(f, x):
    a, b, c, d = f
    return ((a*x + b)*x + c)*x + d


def book(xs, f):
    scores = [score(f, x) for x in xs]
    triple = Counter(sum(t) for t in product(scores, repeat=3))
    lag = Counter()
    for h, a in triple.items():
        for j, b in triple.items():
            lag[j-h] += a*b
    return [(x-y, sx-sy, lag[sx-sy]) for x, sx in zip(xs, scores)
            for y, sy in zip(xs, scores)]


def reduced(coeff, p, h):
    """Return residue in Z[X]/Phi_(p^h) from exponents modulo p^h."""
    step = p ** (h - 1)
    out = Counter()
    for idx, c in coeff.items():
        if idx < (p-1)*step:
            out[idx] += c
        else:
            i = idx % step
            for j in range(p-1):
                out[i + j*step] -= c
    return {i: c for i, c in out.items() if c}


def test_progressions(row, p, h, r, l, s):
    D = p**h
    P = p**r
    scale = p**(h-r)
    lam = scale*l
    tests = 0
    # Every class when short, representative actual primitive/nonprimitive
    # starts for the large-modulus cases.
    starts = range(P) if P <= 25 else sorted({0, 1, 2, p, P//2, P-2, P-1})
    for a0 in starts:
        left, right = Counter(), Counter()
        for u, delta, w in row:
            if not w:
                continue
            freq = u**h + lam*delta
            for a in range(a0, D, P):
                left[(s*delta + a*freq) % D] += w
            if u % p == 0:
                right[((s+a0*lam)*delta) % D] += scale*w
        assert reduced(left, p, h) == reduced(right, p, h), (p,h,r,l,s,a0)
        tests += 1
    for u, delta, _ in row:
        assert ((u**h + lam*delta) % D == 0) == (u % p == 0 and l*delta % P == 0)
        tests += 1
    return tests


def total_mod_checks(row):
    tests = 0
    for q, h, l in product((4, 6, 8, 9, 12, 16, 27, 32), (3, 5, 7), (-3, -1, 0, 1, 6)):
        for u, delta, _ in row:
            assert ((u**h + q**(h-1)*l*delta) % (q**h) == 0) == (u % q == 0)
            tests += 1
    return tests


def score_frequency_checks(row, h):
    banks = (-8, -3, -1, 1, 2, 9)
    tests = 0
    for lam in banks:
        for u, delta, _ in row:
            d = u**h + lam*delta
            if d and delta:
                assert u and d % u == 0
                co = d//u - u**(h-1)
                assert co and co % lam == 0
                tests += 1
    # Actual complete fourth-fold frequency counter in just two coordinates.
    base = Counter()
    for u, delta, w in row:
        base[(u**h, delta)] += w
    joint = Counter({(0,0): 1})
    for _ in range(4):
        nxt = Counter()
        for (a,b), c in joint.items():
            for (x,y), w in base.items():
                nxt[a+x,b+y] += c*w
        joint = nxt
    collision = sum(w*w for w in joint.values())
    gross = sum(joint.values())**2
    affine_sum = 0
    for lam in banks:
        pushed = Counter()
        for (x,y), w in joint.items():
            pushed[x+lam*y] += w
        affine_sum += sum(c*c for c in pushed.values())
        tests += 1
    assert affine_sum <= len(banks)*collision + gross - collision
    return tests



def binary_book(xs, f):
    states = [(x,y,score(f,x),score(f,y)) for x,y in product(xs, repeat=2)]
    pair = Counter(z+w for _,_,z,w in states)
    dlag = Counter()
    for s,c in pair.items():
        for t,d in pair.items():
            dlag[s-t] += c*d
    return [(P,Q,dlag[P[2]+P[3]-Q[2]-Q[3]])
            for P,Q in product(states, repeat=2)]


def two_slot_checks():
    tests = 0
    for q in (7,13,19):
        cube = {pow(a,3,q) for a in range(1,q)}
        c = min(set(range(1,q)) - cube)
        xs = [-q-1,-1,0,q,q+1,2*q-1]
        for f in ((1,0,-5,1),(2,-3,7,1)):
            states = binary_book(xs,f)
            marks = hits = mean_num = 0
            for P,Q,w in states:
                x,y,z,v = P
                xx,yy,zz,vv = Q
                a,b = x-xx,y-yy
                k,l = (P[0]+P[3])%q,(2*P[1]-P[2])%q
                d = (P[2]+P[3]+1)%q
                F = a**3+c*b**3+q*(k*(z-zz)+l*(v-vv))+q*q*d
                # Ramanujan primitive mean, multiplied by q-1.
                mean_num += w*((q-1) if F%(q**3)==0 else (-1 if F%(q*q)==0 else 0))
                if a%q==0 and b%q==0:
                    marks += w
                    xgap,ygap = (z-zz)//q,(v-vv)//q
                    hits += w*((k*xgap+l*ygap+d)%q==0)
                    dirs = [(1,t) for t in range(q)] + [(0,1)]
                    count = sum((j*xgap+k*ygap)%q==0 for j,k in dirs)
                    assert count == (q+1 if (xgap%q,ygap%q)==(0,0) else 1)
                tests += 1
            assert mean_num == q*hits-marks
    return tests



def det4(rows):
    total = 0
    for perm in permutations(range(4)):
        sign = (-1)**sum(perm[i]>perm[j] for i in range(4) for j in range(i+1,4))
        total += sign*prod(rows[i][perm[i]] for i in range(4))
    return total


def cyclo5_norm(u):
    # Columns of multiplication by sum u_i*zeta_5^i.
    cols = []
    for j in range(4):
        v = [0]*7
        for i, a in enumerate(u):
            v[i+j] = a
        for t in (6,5,4):
            for k in range(t-4,t):
                v[k] -= v[t]
        cols.append(v[:4])
    return det4(list(zip(*cols)))


def val(x,p):
    assert x
    j = 0
    while x%p == 0:
        x//=p
        j+=1
    return j


def norm_checks():
    checks = 0
    for p in (3,7,13,17,23):
        for u in product(range(-2,3), repeat=4):
            if not any(u):
                continue
            base = cyclo5_norm(u)
            assert base and base%p != 0
            for j in (0,1,2):
                U = [p**j*x for x in u]
                P = cyclo5_norm(U)**2
                assert val(P,p)==8*j and P//(p**(8*j))==base*base
                # Exact numerator-class lift filter for three neighboring depths.
                for depth in (max(1,8*j),8*j+1,8*j+2):
                    v = val(P,p)
                    if v < depth-1:
                        char = 0
                    else:
                        z = (P//p**(depth-1))%p
                        char = 0 if not z else (1 if pow(z,(p-1)//2,p)==1 else -1)
                    assert char == (1 if depth==8*j+1 else 0)
                    checks += 1
    return checks


def deepen_two_slots():
    checks = 0
    for q in (7,13,19):
        c3 = min(set(range(1,q))-{pow(a,3,q) for a in range(1,q)})
        c2 = min(set(range(1,q))-{pow(a,2,q) for a in range(1,q)})
        xs = [-q-1,-1,0,q,q+1,2*q-1]
        for f in ((1,0,-5,1),(2,-3,7,1)):
            states = binary_book(xs,f)
            for P,Q,w in states:
                x,y,z,v = P
                xx,yy,zz,vv = Q
                u1,u2 = x-xx,y-yy
                matched = (u1%q==0 and u2%q==0)
                matched2 = (u1%q**2==0 and u2%q**2==0)
                for degree,c in ((2,-c2),(3,c3)):
                    D=u1**degree+c*u2**degree
                    assert (D%q**degree==0)==matched
                    assert (D%q**(degree+1)==0)==matched2
                    checks+=1
                d1 = (3*f[0]*x*x+2*f[1]*x+f[2])%q
                d2 = (3*f[0]*y*y+2*f[1]*y+f[2])%q
                if d1 and d2:
                    t1,t2=(x+z)%q,(y+v)%q
                    l1,l2=(-2*t1*pow(d1,-1,q))%q,(2*c2*t2*pow(d2,-1,q))%q
                    b=(t1*t1-c2*t2*t2)%q
                    D=u1*u1-c2*u2*u2+q*(l1*(z-zz)+l2*(v-vv))+q*q*b
                    assert (D%q**2==0)==matched
                    assert (D%q**3==0)==(matched and (u1//q)%q==t1 and (u2//q)%q==t2)
                    checks+=1
    return checks



def leg(a,q):
    x=pow(a%q,(q-1)//2,q)
    return -1 if x==q-1 else x


def natural_complete():
    num=0
    for q,f in product((5,7,11,13,17,19),((1,0,0,0),(1,3,-7,4),(2,-4,1,2))):
        a,b,c,e=f
        if 3*a%q==0:
            continue
        binary = Counter((score(f,x)+score(f,y))%q
                         for x,y in product(range(q), repeat=2))
        tail={d:sum(binary[z]*binary[(z+d)%q] for z in range(q)) for d in range(q)}
        good=[(s,(3*a*s+2*b)%q, (a*s**3+2*b*s*s+4*c*s+8*e)%q)
              for s in range(q) if (3*a*s+2*b)%q]
        for gamma in range(q):
            direct = exact_model = predicted = 0
            for s,Bs,Ps in good:
                for t,Bt,Pt in good:
                    K=(Pt-Ps+gamma*(t-s)*Bs)%q
                    packet=0
                    for u in range(1,q):
                        D=((Pt+Bt*u*u)*pow(4,-1,q))%q
                        chi=leg((Bt*u*u+K)*Bs,q)
                        packet+=chi
                        for us in range(1,q):
                            DP=((Ps+Bs*us*us)*pow(4,-1,q))%q
                            exact_model+=chi*tail[(DP-D)%q]
                    direct+=packet
                    predicted+=q*(K==0)*leg(Bs*Bt,q)-leg(Bs*Bt,q)-leg(Bs*K,q)
                    num+=1
            assert direct==predicted
            # The complete four-tail perturbation receives the source-u Gauss
            # factor; no unsigned tail coefficient sum is used in this check.
            assert abs(exact_model - q**3*(q-1)*direct) <= 24*q**5.5
    return num



def main():
    cases = [
        ([-7,-3,-1,0,2,6,8], (1,0,0,0)),
        ([-6,-1,0,3,4,9], (2,-3,7,1)),
        ([-6,-3,-1,0,2,7], (-1,-6,-12,-8)),
        ([-8,-4,-1,2,6], (1,0,-13,9)),
    ]
    progressions = composite = frequency = 0
    for xs, f in cases:
        row = book(xs, f)
        for p, h in ((3,3),(5,3),(7,3),(3,5),(5,5)):
            for r, l, s in product(range(1,h), (-2,0,1), (0,1,4)):
                progressions += test_progressions(row,p,h,r,l,s)
        composite += total_mod_checks(row)
        small = book(xs[:4], f)
        for h in (3, 5, 7):
            frequency += score_frequency_checks(small,h)
    print(f"exact modular progression and full-grid checks: {progressions}")
    print(f"additional composite full-grid checks: {composite}")
    print(f"bank divisibility and exact fourth-fold collision checks: {frequency}")
    print(f"anisotropic two-slot and projective checks: {two_slot_checks()}")
    print(f"deepened quadratic/cubic raw-lift checks: {deepen_two_slots()}")
    print(f"inert norm valuation and primitive bank tests: {norm_checks()}")
    print(f"natural Legendre stationary complete model checks: {natural_complete()}")
    print("Scope: finite arithmetic; unrestricted scalar central bound is open.")


if __name__ == "__main__":
    main()
