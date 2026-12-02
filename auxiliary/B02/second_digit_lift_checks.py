#!/usr/bin/env python3
"""Exact regression for B02's fixed-slope second-digit lift.

Run with: python auxiliary/B02/second_digit_lift_checks.py
Only the Python standard library is required.
"""
from collections import defaultdict
from math import gcd, isqrt
from random import Random

RNG = Random(20261202)


def P(x, a, b, c, d):
    return a*x*x*x + b*x*x + c*x + d


def Pprime(x, a, b, c):
    return 3*a*x*x + 2*b*x + c


def q(x, y, a, b, c):
    return a*(x*x + x*y + y*y) + b*(x+y) + c


def inv(x, p):
    return pow(x % p, -1, p)


def check_taylor_and_crossings():
    cases = 0
    for p in (5, 7, 11, 13, 17, 19, 23, 29):
        for _ in range(30):
            a = RNG.choice([v for v in range(-5, 6) if v % p])
            b, c, d = (RNG.randint(-7, 7) for _ in range(3))
            alpha = RNG.randrange(2, p)
            w0 = RNG.randrange(p)
            points = []
            for Y0 in range(p):
                for r0 in range(1, p):
                    x0, y0, z0 = w0+Y0+alpha*r0, w0+Y0, w0+r0
                    F0 = P(x0,a,b,c,d)-P(y0,a,b,c,d)-P(z0,a,b,c,d)+P(w0,a,b,c,d)
                    if F0 % p == 0:
                        points.append((Y0,r0))
            if not points:
                continue
            Y0, r0 = RNG.choice(points)
            vY, vr, u = (RNG.randint(-2*p,2*p) for _ in range(3))
            w = w0
            Y, r = Y0+p*vY, r0+p*vr
            x, y, z = w+Y+alpha*r+p*u, w+Y, w+r
            t = P(x,a,b,c,d)-P(y,a,b,c,d)-P(z,a,b,c,d)+P(w,a,b,c,d)
            assert t % p == 0
            T = t // p

            Xbar, Ybar, Zbar = w0+Y0+alpha*r0, w0+Y0, w0+r0
            Fbar = P(Xbar,a,b,c,d)-P(Ybar,a,b,c,d)-P(Zbar,a,b,c,d)+P(w0,a,b,c,d)
            rhs = (
                Fbar//p
                + vY*(Pprime(Xbar,a,b,c)-Pprime(Ybar,a,b,c))
                + vr*(alpha*Pprime(Xbar,a,b,c)-Pprime(Zbar,a,b,c))
                + u*Pprime(Xbar,a,b,c)
            )
            assert T % p == rhs % p

            j, J = x-y, z-w
            Q, Qp = q(x,y,a,b,c), q(z,w,a,b,c)
            assert (j-alpha*J) % p == 0
            assert (Qp-alpha*Q) % p == 0
            u_exact, v_exact = (j-alpha*J)//p, (Qp-alpha*Q)//p
            assert T == u_exact*Q-J*v_exact

            # The crossed pairing is another representation of the same T.
            k, ell = x-z, y-w
            if ell % p:
                beta = (k*inv(ell,p)) % p
                S, Sp = q(x,z,a,b,c), q(y,w,a,b,c)
                assert (Sp-beta*S) % p == 0
                U, V = (k-beta*ell)//p, (Sp-beta*S)//p
                assert T == U*S-ell*V
                assert p*(U-u_exact) == (alpha-1)*J-(beta-1)*ell
                d0 = z-y
                A0 = a*(x+y+z)+b
                B0 = a*(y+z+w)+b
                assert p*(v_exact-V) == (beta-alpha)*Q+d0*(beta*A0+B0)
            cases += 1
    assert cases > 100
    return cases


def check_three_pairing_carries():
    rng = Random(20261203)
    checked = depth_one = tangent_or_higher = 0
    primes = (5,7,11,13,17,19,23,29,31)
    for _ in range(200000):
        p = rng.choice(primes)
        mu = rng.randint(-4,4)
        x,y,z,w = (rng.randint(-30,30) for _ in range(4))
        j,J = x-y,z-w
        k,ell = x-z,y-w
        splus,rplus = x+w,y+z
        if any(v % p == 0 for v in (j,J,k,ell,splus,rplus)):
            continue
        t = P(x,1,0,mu,0)-P(y,1,0,mu,0)-P(z,1,0,mu,0)+P(w,1,0,mu,0)
        if not t or t % p:
            continue
        alpha = j*inv(J,p) % p
        beta = k*inv(ell,p) % p
        lam = splus*inv(rplus,p) % p
        if alpha in (0,1) or beta in (0,1) or lam == 0:
            continue

        qxy,qzw = q(x,y,1,0,mu),q(z,w,1,0,mu)
        S,Sp = q(x,z,1,0,mu),q(y,w,1,0,mu)
        A = x*x-x*w+w*w+mu
        B = y*y-y*z+z*z+mu
        assert (qzw-alpha*qxy) % p == 0
        assert (Sp-beta*S) % p == 0
        assert (B-lam*A) % p == 0

        u,vcarry = (j-alpha*J)//p,(qzw-alpha*qxy)//p
        U,V = (k-beta*ell)//p,(Sp-beta*S)//p
        m,n = (splus-lam*rplus)//p,(B-lam*A)//p
        carry = t//p
        assert carry == u*qxy-J*vcarry == U*S-ell*V == m*A-rplus*n
        assert (carry % p != 0) == (t % (p*p) != 0)
        if carry % p:
            depth_one += 1
        else:
            tangent_or_higher += 1

        # The three gap carries are compatible, not independent.
        assert p*(U-u) == (alpha-1)*J-(beta-1)*ell
        assert p*(m-u) == (alpha-1)*J-(lam-1)*rplus
        assert p*(m-U) == (beta-1)*ell-(lam-1)*rplus

        # Exact cofactor compatibility between the difference and sum charts.
        h1 = y+w
        assert p*(n-vcarry) == (
            (alpha-lam)*qxy+h1*((y-z-w)-lam*(w-y-x))
        )
        h2 = z+w
        assert p*(n-V) == (
            (beta-lam)*S+h2*((z-y-w)-lam*(w-z-x))
        )

        # A02 primitive normalization: the same lift is T/p for det T.
        if A % p and B % p:
            g0 = gcd(abs(splus),abs(rplus))
            h0 = gcd(abs(A),abs(B))
            assert (g0*h0) % p
            s0,r0 = splus//g0,rplus//g0
            a0,b0 = A//h0,B//h0
            T = t//(g0*h0)
            assert T == s0*a0-r0*b0 and T % p == 0
            lam0 = s0*inv(r0,p) % p
            m0 = (s0-lam0*r0)//p
            n0 = (b0-lam0*a0)//p
            assert T//p == m0*a0-r0*n0
        checked += 1
        if checked == 1000:
            break
    assert checked == 1000 and depth_one and tangent_or_higher
    return {"checked":checked,"p_exactly_once":depth_one,"p_squared_or_higher":tangent_or_higher}


def check_conic_discriminant():
    checks = 0
    for p in (5, 7, 11, 13, 17, 19, 23, 29):
        for alpha in range(2,p):
            for w0 in range(p):
                for K in range(p):
                    A = (1-alpha**3*inv(4,p)) % p
                    C = (3*w0*w0+(1-alpha)*K) % p
                    D = ((alpha-1)*(3*(alpha*alpha+alpha+1)*w0*w0-(alpha**3-4)*K)) % p
                    assert (9*w0*w0-4*A*C) % p == D
                    checks += 1
    return checks


def check_singular_branch():
    checks = 0
    for p in (5, 7, 11, 13, 17, 19):
        for a,b,c,d in ((1,0,0,0),(1,2,3,0),(2,1,-1,4)):
            if a % p == 0:
                continue
            for alpha in range(2,p):
                singular_points = set()
                for w in range(p):
                    for Y in range(p):
                        for r in range(1,p):
                            x,y,z = (w+Y+alpha*r)%p,(w+Y)%p,(w+r)%p
                            F = (P(x,a,b,c,d)-P(y,a,b,c,d)-P(z,a,b,c,d)+P(w,a,b,c,d))%p
                            if F:
                                continue
                            A,B,C = Pprime(x,a,b,c)%p,Pprime(y,a,b,c)%p,Pprime(z,a,b,c)%p
                            if (A-B)%p == 0 and (alpha*A-C)%p == 0 and A%p == 0:
                                assert A == B == C == 0
                                assert x == z or y == z
                                singular_points.add((w,Y,r))
                            checks += 1
                # P' has at most two roots; x,y are distinct, z is one of them.
                assert len(singular_points) <= 4
    return checks


def check_identically_split_conic():
    checks = 0
    for p in (7, 13, 19, 31, 37, 43, 61, 73):
        for alpha in range(2,p):
            if (alpha*alpha+alpha+1) % p:
                continue
            for w0 in range(p):
                for r in range(p):
                    for y0 in range(p):
                        U = (y0+alpha*r*inv(2,p)) % p
                        lhs = (3*alpha*U*U) % p
                        rhs = ((1-alpha**3*inv(4,p))*r*r
                               + 3*w0*r + 3*w0*w0) % p
                        assert (lhs == rhs) == (
                            U == alpha*(w0+r*inv(2,p)) % p
                            or U == -alpha*(w0+r*inv(2,p)) % p
                        )
                        checks += 1
    return checks


def check_fixed_fibre_bound():
    audits = []
    for p, M in ((5,5),(7,7),(11,11),(13,13),(7,10),(11,15)):
        a,b,c,d = 1,2,3,0
        fibres = defaultdict(int)
        for x in range(1,M+1):
            for y in range(1,M+1):
                if x == y:
                    continue
                j = x-y
                if j % p == 0:
                    continue
                Q = q(x,y,a,b,c)
                if Q % p == 0:
                    continue
                for z in range(1,M+1):
                    if z in (x,y):
                        continue
                    for w in range(1,M+1):
                        if w in (x,y,z):
                            continue
                        J = z-w
                        if J % p == 0:
                            continue
                        alpha = (j*inv(J,p)) % p
                        if alpha in (0,1):
                            continue
                        Qp = q(z,w,a,b,c)
                        t = j*Q-J*Qp
                        if not t or t % p:
                            continue
                        T = t//p
                        fibres[(alpha,J,Q,T)] += 1
        maximum = max(fibres.values(), default=0)
        for (alpha,J,Q,T), count in fibres.items():
            g = gcd(abs(Q),abs(J))
            # Exact count of u in one class mod |J|/gcd(Q,J),
            # in an interval of length <= 2(M-1)/p; each u gives <= 2x2 chords.
            assert count*p*abs(J) <= 4*(p*abs(J)+2*(M-1)*g)
        audits.append((p,M,sum(fibres.values()),len(fibres),maximum))
    return audits


def check_a08_linear_calibration():
    p = 10007
    A0 = (5661696,10893168,54336,2808)
    direction = (289,78,2809,2808)
    C0 = P(A0[0],1,0,0,0)-P(A0[1],1,0,0,0)-P(A0[2],1,0,0,0)+P(A0[3],1,0,0,0)
    assert C0 == -1111111014653925143040
    B1 = (89375114,156,761941946,761538024)
    C1 = P(B1[0],1,0,0,0)-P(B1[1],1,0,0,0)-P(B1[2],1,0,0,0)+P(B1[3],1,0,0,0)
    assert C1 == 10795878628160705404416
    assert C0 % p and C1 % p and (p**3*C0) % (p**4) != 0
    def line_coefficients(A):
        L = direction[0]**2*A[0]-direction[1]**2*A[1]-direction[2]**2*A[2]+direction[3]**2*A[3]
        Q = direction[0]*A[0]**2-direction[1]*A[1]**2-direction[2]*A[2]**2+direction[3]*A[3]**2
        return L,Q
    assert line_coefficients(A0) == (0,0)
    assert line_coefficients(B1) == (0,0)
    assert P(direction[0],1,0,0,0)-P(direction[1],1,0,0,0)-P(direction[2],1,0,0,0)+P(direction[3],1,0,0,0) == 0
    for s in (-3,-1,0,1,2,7):
        for r0 in (-5,0,4,11):
            X0 = [s*A0[i]+r0*direction[i] for i in range(4)]
            X1 = [s*B1[i]+r0*direction[i] for i in range(4)]
            assert P(X0[0],1,0,0,0)-P(X0[1],1,0,0,0)-P(X0[2],1,0,0,0)+P(X0[3],1,0,0,0) == s**3*C0
            assert P(X1[0],1,0,0,0)-P(X1[1],1,0,0,0)-P(X1[2],1,0,0,0)+P(X1[3],1,0,0,0) == s**3*C1
    assert p % 3 == 2 and all(p % d for d in range(2,isqrt(p)+1))

    # Greedy independent set for the four root-residue classes.
    chosen, used = [], set()
    for r in range(1,isqrt(p)+1):
        residues = {(r*vi) % p for vi in direction}
        if not (residues & used):
            chosen.append(r)
            used |= residues
    assert len(chosen) == 88
    assert len(used) == 4*len(chosen)

    rows, crossed, summed = [], [], []
    for r in chosen:
        X = [p*A0[i]+r*direction[i] for i in range(4)]
        x,y,z,w = X
        j,J = x-y,z-w
        Q,Qp = q(x,y,1,0,0),q(z,w,1,0,0)
        t = j*Q-J*Qp
        assert t == p**3*C0 and (t//p) % p == 0
        assert j % p == 211*J % p
        assert Qp % p == 211*Q % p
        assert j % p and J % p and Q % p and Qp % p
        u = (j-211*J)//p
        vcarry = (Qp-211*Q)//p
        assert t//p == u*Q-J*vcarry
        rows.append((r,J,Q,u,vcarry,t))

        k, ell = x-z, y-w
        assert ell % p
        beta = (k*inv(ell,p)) % p
        S, Sp = q(x,z,1,0,0), q(y,w,1,0,0)
        assert (Sp-beta*S) % p == 0
        U, V = (k-beta*ell)//p, (Sp-beta*S)//p
        d0 = z-y
        A_cross = x+y+z
        B_cross = y+z+w
        assert p*(U-u) == (211-1)*J-(beta-1)*ell
        assert p*(vcarry-V) == (beta-211)*Q+d0*(beta*A_cross+B_cross)
        crossed.append((r,beta,U,V,ell))

        splus,rplus = x+w,y+z
        lam = (splus*inv(rplus,p)) % p
        Aplus = x*x-x*w+w*w
        Bplus = y*y-y*z+z*z
        assert (Bplus-lam*Aplus) % p == 0
        m = (splus-lam*rplus)//p
        n = (Bplus-lam*Aplus)//p
        assert t//p == m*Aplus-rplus*n
        summed.append((r,lam,m,n))

    assert len({row[1] for row in rows}) == len(rows)
    assert len({row[2] for row in rows}) == len(rows)
    assert len({(row[1],row[2]) for row in rows}) == len(rows)
    assert len({row[3] for row in rows}) == 1
    slope = rows[1][4]-rows[0][4]
    v0 = rows[0][4]-slope*rows[0][0]
    assert all(row[4] == v0+slope*row[0] for row in rows)
    assert rows[0][3] == -16103880
    assert slope == -1806001830360
    assert all(row[4] == -48810860280*(918120*p+37*row[0]) for row in rows)
    assert len({row[5] for row in rows}) == 1

    # The same affine family is a parabola in the exact mixed labels (J,Q).
    assert all(row[1] == p*51528+row[0] for row in rows)
    assert all(row[2] == (
        112147*row[1]**2-29979860182272*row[1]
        +6909310765597097212992
    ) for row in rows)
    assert len({row[1] for row in crossed}) == 1
    assert crossed[0][1] == 3080
    assert all(row[2] == -33536701440+840*row[0] for row in crossed)
    assert all(row[3] == (
        -2703324*row[0]**2-60018848141616*row[0]
        -996363997535636024256
    ) for row in crossed)

    assert len({row[1] for row in summed}) == 1
    assert summed[0][1] == 8476
    assert all(row[2] == -92785379400-2445*row[0] for row in summed)
    assert all(row[3] == (
        -6061155*row[0]**2+106859049318000*row[0]
        -2716337518047475822080
    ) for row in summed)
    return {
        "p":p, "K":len(chosen), "records":4*len(chosen),
        "alpha":211, "beta":crossed[0][1],
        "u_constant":rows[0][3], "v_slope":slope,
        "J_Q_support":len(rows), "cross_U_slope":840,
        "cross_V_quadratic":-2703324,
        "sum_ratio":summed[0][1],
        "sum_m_slope":-2445,
        "sum_n_quadratic":-6061155,
        "t":rows[0][5],
        "M_over_p":max(max(p*A0[i]+r*direction[i] for i in range(4)) for r in chosen)/p
    }


def check_depth_one_affine_family():
    p = 9767
    base = (40214,2258,2333,2611)
    direction = (1,9,10,12)
    mu = 799328841
    t0 = 95587833434720
    assert all(p % d for d in range(2,isqrt(p)+1)) and p % 3 == 2
    assert t0 % p == 0 and t0 % (p*p) != 0
    assert direction[0]**3-direction[1]**3-direction[2]**3+direction[3]**3 == 0
    L = base[0]-81*base[1]-100*base[2]+144*base[3]
    Q = base[0]**2-9*base[1]**2-10*base[2]**2+12*base[3]**2
    assert L == 0 and Q == 2*mu
    assert (base[0]-base[1])-4*(base[2]-base[3]) == 4*p

    chosen, used = [], set()
    for r in range(1,isqrt(p)+1):
        residues = {(base[i]+r*direction[i]) % p for i in range(4)}
        if len(residues) == 4 and not (residues & used):
            chosen.append(r)
            used |= residues
    assert len(chosen) == 82 and len(used) == 4*len(chosen)

    rows = []
    for r in chosen:
        x,y,z,w = [base[i]+r*direction[i] for i in range(4)]
        t = P(x,1,0,mu,0)-P(y,1,0,mu,0)-P(z,1,0,mu,0)+P(w,1,0,mu,0)
        assert t == t0
        j,J = x-y,z-w
        q1,q2 = q(x,y,1,0,mu),q(z,w,1,0,mu)
        assert j-4*J == 4*p
        assert (q2-4*q1) % p == 0
        assert j % p and J % p and q1 % p and q2 % p
        u = (j-4*J)//p
        vcarry = (q2-4*q1)//p
        assert u == 4 and vcarry == -945214-182*r
        assert t//p == u*q1-J*vcarry
        g = j*q1 % p
        disc = 9*(21*w*w-20*mu) % p
        px,py = (3*x*x+mu)%p,(3*y*y+mu)%p
        assert disc and px and (px-py)%p
        rows.append((r,j,J,q1,q2,g,disc,px,py))

    assert len({row[5] for row in rows}) == len(rows)
    assert len({row[2] for row in rows}) == len(rows)
    assert len({row[3] for row in rows}) == len(rows)
    M = max(max(base[i]+r*direction[i] for i in range(4)) for r in chosen)
    return {
        "p":p,"p_valuation_t":1,"alpha":4,"u":4,
        "records":len(chosen),"physical_roots":len(used),
        "M":M,"M_over_p":M/p,"n2_over_p":len(used)**2/p,
        "t":t0,"t_over_p_mod_p":(t0//p)%p,
        "distinct_score_rows":len({row[5] for row in rows}),
        "smooth_conics":len(rows),"nonsingular_lift_pivots":len(rows)
    }


def check_asymptotic_depth_one_family():
    # p == 2 (mod 35) makes every basepoint coordinate and mu integral.
    # Dirichlet gives infinitely many such primes; exclude the two fixed
    # exceptional factors and the finitely many small bad primes.
    tested = []
    candidate = 2
    while len(tested) < 12:
        if candidate % 35 == 2 and all(candidate % d for d in range(2,isqrt(candidate)+1)):
            if candidate > 1000 and (47*candidate-4749) % candidate and (2717*candidate-147219) % candidate:
                tested.append(candidate)
        candidate += 35
    direction=(1,9,10,12)
    results=[]
    for p in tested:
        A1=2*(72*p+521)//35
        A2,A3=2258,2333
        A4=-(p-101152)//35
        assert 2*(72*p+521)%35==0 and (p-101152)%35==0
        mu=3*(494*p*p-50656*p-2505889)//175
        assert 3*(494*p*p-50656*p-2505889)%175==0
        A=(A1,A2,A3,A4)
        # Translate all four roots into the positive interval. This conjugates
        # the depressed cubic to a general monic cubic and preserves t.
        H=max(0,1-A4)
        B=tuple(a+H for a in A)
        b=-3*H
        cc=3*H*H+mu
        assert min(B)>0
        assert A1-81*A2-100*A3+144*A4==0
        assert A1*A1-9*A2*A2-10*A3*A3+12*A4*A4==2*mu
        D=(A1-A2)-4*(A3-A4)
        assert D==4*p
        t=p*(47*p-4749)*(2717*p-147219)//1225
        assert (47*p-4749)%p and (2717*p-147219)%p
        assert t%p==0 and t%(p*p)!=0
        assert A1**3-A2**3-A3**3+A4**3+mu*(A1-A2-A3+A4)==t

        # Greedy independent set in the conflict graph on r <= sqrt(p).
        # Each selected parameter forbids at most 16 further parameters:
        # one affine collision equation for each ordered pair of root slots.
        chosen=[]
        for r in range(1,isqrt(p)+1):
            roots=tuple((B[i]+r*direction[i])%p for i in range(4))
            if len(set(roots))<4:
                continue
            xr,yr,zr,wr=(B[i]+r*direction[i] for i in range(4))
            jr,Jr=xr-yr,zr-wr
            Qr,Qpr=q(xr,yr,1,b,cc),q(zr,wr,1,b,cc)
            if any(v % p == 0 for v in (xr,yr,zr,wr,jr,Jr,Qr,Qpr)):
                continue
            if all(len(set(roots+tuple((B[i]+s*direction[i])%p for i in range(4))))==8
                   for s in chosen):
                chosen.append(r)
        assert len(chosen)>=isqrt(p)//20
        rootset=set()
        rows=set()
        omegas=set()
        for r in chosen:
            X=tuple(B[i]+r*direction[i] for i in range(4))
            assert not (set(X[i]%p for i in range(4)) & rootset)
            rootset.update(X[i]%p for i in range(4))
            x,y,z,w=X
            j,J=x-y,z-w
            Q,Qp=q(x,y,1,b,cc),q(z,w,1,b,cc)
            assert P(x,1,b,cc,0)-P(y,1,b,cc,0)-P(z,1,b,cc,0)+P(w,1,b,cc,0)==t
            assert j-4*J==4*p
            assert (Qp-4*Q)%p==0
            vcarry=(Qp-4*Q)//p
            assert vcarry == (q(z,w,1,b,cc)-4*q(x,y,1,b,cc))//p
            assert t//p==4*Q-J*vcarry
            assert j%p and J%p and Q%p and Qp%p
            g=(j*Q)%p
            omega=j*Qp-J*Q
            omega_num=(292578*p**3-190820*p**2*r-81452862*p**2
                       +13662425*p*r**2+6548803800*p*r+784223466777*p
                       -23409750*r**3-17641069425*r**2
                       -4415532388470*r-367121817947205)
            assert 8575*omega==omega_num
            assert omega%p and (omega*inv(g,p))%p==(15*inv(4,p))%p
            rows.add(g)
            omegas.add(omega)
        # g(r) is a nonconstant cubic over F_p, so each score has <=3
        # preimages; the integer cofactor determinant is injective by the
        # monotonicity argument recorded in the checkpoint.
        assert len(rows)>= (len(chosen)+2)//3 and len(omegas)==len(chosen)
        n=len(rootset)
        M=max(X for r in chosen for X in (B[0]+r,B[1]+9*r,B[2]+10*r,B[3]+12*r))
        assert M < 7*p and n==4*len(chosen)
        results.append((p,len(chosen),n,M))
    return {"prime_parameters":len(results),"min_records_over_sqrtp":min(k/isqrt(p) for p,k,n,M in results),
            "max_M_over_p":max(M/p for p,k,n,M in results),
            "min_records":min(k for p,k,n,M in results),"min_roots":min(n for p,k,n,M in results)}


def check_fixed_direction_line_normal_form():
    primes=(1087,1297,1367,1787,1997,2137,2207,2347,2417,2557,2767,2837)
    checked=0
    for p in primes:
        D=4*p
        U0,V0=2258,2333
        W=-120*U0+108*V0
        mu=3*(494*p*p-50656*p-2505889)//175
        t=p*(47*p-4749)*(2717*p-147219)//1225
        assert mu*8400==4446*D*D+96*D*W-W*W
        assert t*78400==D*(47*D+W)*(2717*D+31*W)
        for k in range(-5,6):
            U=U0+9*k
            V=(W+120*U)//108
            A1=(972*D+105*U+11*W)//945
            A4=(-9*D+1680*U+8*W)//1260
            assert (W+120*U)%108==0
            assert (972*D+105*U+11*W)%945==0
            assert (-9*D+1680*U+8*W)%1260==0
            A=(A1,U,V,A4)
            assert A[0]-81*A[1]-100*A[2]+144*A[3]==0
            assert A[0]**2-9*A[1]**2-10*A[2]**2+12*A[3]**2==2*mu
            assert A[0]**3-A[1]**3-A[2]**3+A[3]**3+mu*(A[0]-A[1]-A[2]+A[3])==t
            if k:
                prev=(A1-k,U-9*k,V-10*k,A4-12*k)
                assert tuple(A[i]-prev[i] for i in range(4))==(k,9*k,10*k,12*k)
            checked+=1
    return checked


if __name__ == "__main__":
    print({
        "taylor_and_crossing_cases": check_taylor_and_crossings(),
        "three_pairing_carry_checks": check_three_pairing_carries(),
        "conic_discriminant_checks": check_conic_discriminant(),
        "singular_branch_checks": check_singular_branch(),
        "identically_split_checks": check_identically_split_conic(),
        "fixed_fibre_audits": check_fixed_fibre_bound(),
        "a08_linear_calibration": check_a08_linear_calibration(),
        "depth_one_affine_family": check_depth_one_affine_family(),
        "asymptotic_depth_one_family": check_asymptotic_depth_one_family(),
        "fixed_direction_line_normal_form": check_fixed_direction_line_normal_form(),
    })
