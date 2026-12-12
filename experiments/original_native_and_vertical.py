"""Native secant, vertical lattice, and weighted genuine-row checks.

The corner and section tests are the corresponding self-contained blocks
of the secant-algebra branch at afa4c047.  No floating-point threshold
is used to decide the genuine row counts below.
"""
from fractions import Fraction as Q
from itertools import product
from collections import Counter, defaultdict

def F(X, k):
    return sum(z*z*z+k*z for z in X)


def reading(P,Z,k):
    d = tuple(z-x for x,z in zip(P,Z))
    top = sum(z**3 for z in d)
    slope = sum((3*x*x+k)*z for x,z in zip(P,d))
    return Q(slope,top)


def test_projected_and_native():
    # Exact vertical section in the NON-surjective moment lattice:
    # basis (1,1,1),(0,2,6),(0,0,6). Its first-two image has parity
    # constraint and its vertical third readings are multiples of six.
    from math import gcd
    sec_tests=0
    for raw_d in (1,2,3,5,6,7,11):
        dd=raw_d**3
        m=gcd(6,dd)
        v0=0 if m==dd else 6*pow(6//m,-1,dd//m)
        assert m==dd or v0%dd==m
        for x0 in (-5,0,5):
            for dh in (-7,-1,0,1,3,11):
                x=x0+raw_d*dh
                a=x-x0
                b=x*x-x0*x0
                c=x**3-x0**3
                assert (b-a)%2==0
                # An integer lattice section at the actual (a,b).
                section=3*b-2*a
                assert (section-a)%6==0
                f2=c-section-dd*dh**3
                assert (c-section)%6==0 and f2%m==0
                third=c-section-(f2//m)*v0
                assert third%6==0 and third%dd==0
                assert third==dd*dh**3 + f2*(1-v0//m)
                sec_tests+=1
    print(dict(real_moment_vertical_lattice_section=sec_tests,
               nontrivial_parity_constraint=True,
               hash_kernel_projection_dimension_can_drop=True))

    # Lower phases of a sampled convex chart are irrelevant ONLY to
    # the exact vertical slice, unlike ordinary chart readings.
    gamma=(Q(1,11),Q(5,13),Q(7,17))
    lower_a=(Q(4,9),Q(5,7),Q(6,11))
    lower_b=(Q(4,13),Q(3,19),Q(8,9))
    def near_sq(z):
        c=z-z.numerator//z.denominator
        return min(c,1-c)**2
    vertical=11*13*17
    assert all(near_sq(0*a+0*b+vertical*g)==0
               for a,b,g in zip(lower_a,lower_b,gamma))
    assert any(near_sq(a+vertical*g)!=0 for a,g in zip(lower_a,gamma))
    print(dict(exact_vertical_false_root_pair_is_counted=vertical,
               lower_phases_cancel_only_on_exact_slice=True))


    # Native product corners: test source tag fibres over F_p^2, with
    # actual (not split) inert cube-root factors and exact pole coefficients.
    for pp in (11,17,23):
        non=next(x for x in range(2,pp) if pow(x,(pp-1)//2,pp)==pp-1)
        def em(x):
            return (x%pp,0)
        def eadd(x,y):
            return ((x[0]+y[0])%pp,(x[1]+y[1])%pp)
        def eneg(x):
            return ((-x[0])%pp,(-x[1])%pp)
        def emul(x,y):
            return ((x[0]*y[0]+non*x[1]*y[1])%pp,
                    (x[0]*y[1]+x[1]*y[0])%pp)
        def einv(x):
            den=pow((x[0]**2-non*x[1]**2)%pp,-1,pp)
            return (x[0]*den%pp,-x[1]*den%pp)
        def ediv(x,y):
            return emul(x,einv(y))
        elems=list(product(range(pp),repeat=2))
        one,zero=em(1),em(0)
        omega=next(x for x in elems if x[1] and eadd(eadd(emul(x,x),x),one)==zero)
        directions=(one,omega,emul(omega,omega))
        sqroots={}
        for x in elems:
            sqroots.setdefault(emul(x,x),[]).append(x)
        for kap in (0,2):
            for tt,ss in ((1,2),(3,4),(2,5)):
                if not (tt*ss*(tt+ss)*(tt-ss)*
                        (27*tt*tt+16*kap**3)*(27*ss*ss+16*kap**3))%pp:
                    continue
                left=[el for el in product(range(1,pp),repeat=2) if F(el,kap)%pp==tt]
                right=[el for el in product(range(1,pp),repeat=2) if F(el,kap)%pp==ss]
                z=(tt+ss)%pp
                irr_tags={}
                real_tags={}
                for (u,v),(w,y) in product(left,right):
                    if (u*y-v*w)*(u*w-v*y)%pp==0:
                        continue
                    owner=(u,v,w,y)
                    A,B,a,b0=(u+v)%pp,(w+y)%pp,(u-v)%pp,(w-y)%pp
                    assert A and B
                    R=A*pow(B,-1,pp)%pp
                    for ii,jj in product(range(3),repeat=2):
                        if ii==jj==0:
                            continue
                        c1=eadd(em(u),emul(directions[ii],em(v)))
                        c2=eadd(em(w),emul(directions[jj],em(y)))
                        irr_tags.setdefault((ii,jj,ediv(c1,c2)),set()).add(owner)
                    for h in sqroots[em(-R)]:
                        d=eadd(emul(h,em(a)),em(-b0))
                        for mu in range(pp):
                            k0=emul(em(mu),d)
                            H=eadd(em((1+mu)*z*pow(B,-1,pp)
                                        -2*kap*(R+1)*mu*pow(3,-1,pp)),
                                   eneg(emul(em(mu*b0*pow(2,-1,pp)),k0)))
                            assert eadd(emul(h,k0),
                                        emul(em(mu),eadd(em(R*a),emul(h,em(b0)))))==zero
                            real_tags.setdefault((R,h,k0,H),set()).add(owner)
                assert irr_tags and real_tags
                nonreal=max(map(len,irr_tags.values()))
                real=max(map(len,real_tags.values()))
                assert nonreal<=9 and real<=64
                print(dict(inert_prime=pp,kappa=kap,first_score=tt,second_score=ss,
                           nonrational_corner_max_sources=nonreal,
                           rational_three_coefficient_max_sources=real))
    src=(2,3,-1,-10)
    tar=(5,18,-4,-19)
    pp=47
    ell=reading(src,tar,0)
    assert ell.numerator*ell.denominator%pp
    mu=(ell.denominator*pow(ell.numerator,-1,pp)-1)%pp
    assert F(src,0)==F(tar,0) and (F(src[:2],0)-F(tar[:2],0))%pp==0
    assert (sum(x*y*y+mu*x*x*y for x,y in zip(src,tar))-(1+mu)*F(src,0))%pp==0
    print(dict(genuine_integer_modular_secant_row_prime=pp,
               same_exact_score=F(src,0),true_affine_return=str(ell)))



def test_vertical_masses():
    # A nonuniform atom bound, distinct signed leading coefficients and
    # different quadratic rows. DP retains the actual ordered multiplicities.
    laws = [
        [(-2, 1), (0, 2), (1, 1), (4, 1)],
        [(-3, 2), (-1, 1), (2, 2), (5, 1)],
        [(0, 1), (2, 2), (3, 1), (7, 2)],
    ]
    triples = Counter({(0, 0, 0): 1})
    total = 1
    for i in range(7):
        law = laws[i % 3]
        total *= sum(w for _, w in law)
        new = Counter()
        for (a, b, c), count in triples.items():
            for x, w in law:
                v = (-1)**i * (i % 3+1) * x**3 + x*x + 3*x
                new[a + x, b + x*x + (i%2)*x, c + v] += count*w
        triples = new
    assert sum(triples.values()) == total
    rows = defaultdict(Counter)
    for (a, b, c), count in triples.items():
        rows[a, b][c] += count
    lower = sum(sum(row.values())**2 for row in rows.values())
    full = sum(v*v for v in triples.values())
    assert 0 < full < lower <= total**2
    weighted = Q(0)
    for row in rows.values():
        pop = sum(row.values())
        coll = Q(sum(v*v for v in row.values()), pop*pop)
        weighted += Q(pop*pop, lower)*coll
        for j in (1, 2, 4):
            best = sum(sorted(row.values(), reverse=True)[:j])
            assert Q(best*best, pop*pop) <= j*coll
    assert weighted == Q(full, lower)
    print(dict(weighted_true_rows=len(rows), weighted_readings=len(triples),
               total_weight=total, maximal_true_row=max(map(len, rows.values())),
               exact_collision_ratio=str(weighted)))


def test_fifth_floor():
    # Cubes on the ordinary interval: actual fourth-sum stock is not
    # replaced by a uniform-model prediction.  The full fifth scale is real.
    for n in (6, 11, 16, 23):
        pairs = Counter(x**3+y**3 for x,y in product(range(1,n+1),repeat=2))
        quads = Counter()
        for a,u in pairs.items():
            for b,v in pairs.items():
                quads[a+b] += u*v
        eighth = sum(u*u for u in quads.values())
        assert sum(quads.values()) == n**4 and 4*eighth >= n**5
        print(dict(fifth_floor_n=n, true_T8=eighth, n5=n**5))


if __name__ == "__main__":
    test_projected_and_native()
    test_vertical_masses()
    test_fifth_floor()
