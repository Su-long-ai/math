"""Exact regression for the true adjacent rational two-receiver geometry."""

from fractions import Fraction as Q
from itertools import combinations, permutations, product
from math import isqrt, lcm, pi
from cmath import exp
from math import cos


def F(X, k):
    return sum(z*z*z+k*z for z in X)


def swapped(P):
    return P[1],P[0],P[2],P[3]


def receiver(P,Z,lam,k):
    return (sum(lam*x*z*z+((1-lam)*x*x+Q(k,3)*(1+lam))*z
                for x,z in zip(P,Z))
            +Q(k,3)*(2-lam)*sum(P)-F(P,k))


def middle(P,Z,lam):
    return tuple((1-lam)*a+lam*b for a,b in zip(P,Z))


def reading(P,Z,k):
    d = tuple(z-x for x,z in zip(P,Z))
    top = sum(z**3 for z in d)
    slope = sum((3*x*x+k)*z for x,z in zip(P,d))
    return Q(slope,top)


def gates(P,k):
    U,V,W = P[0]+P[1],P[2],P[3]
    R,D = P[0]-P[1],V-W
    factors = [F(P,k), R, U,V,W,U+V+W,V**3+W**3,U*R*R+(V+W)*D*D]
    nums = (U**3,4*V**3,4*W**3)
    factors.extend(sum(s) for r in (1,2,3) for s in combinations(nums,r))
    return factors


def rank_mod(A,p):
    rows = [[z%p for z in row] for row in A]
    r = 0
    for j in range(len(rows[0])):
        pivot = next((i for i in range(r,len(rows)) if rows[i][j]),None)
        if pivot is None:
            continue
        rows[r],rows[pivot] = rows[pivot],rows[r]
        lead = pow(rows[r][j],-1,p)
        rows[r] = [v*lead%p for v in rows[r]]
        for i in range(r+1,len(rows)):
            c = rows[i][j]
            rows[i] = [(a-c*b)%p for a,b in zip(rows[i],rows[r])]
        r += 1
    return r


def check_boundary(P,k):
    if any(x==0 for x in gates(P,k)):
        raise AssertionError("actual source on forbidden gate")
    report = {}
    for p in (7,11,13,17,19,23,29,31,37):
        if any(z % p == 0 for z in gates(P,k)):
            continue
        pts = set()
        for j in range(4):
            for suffix in product(range(p),repeat=3-j):
                Z = (0,)*j+(1,)+suffix
                if sum(z**3 for z in Z)%p:
                    continue
                if any(sum(a*z*z for a,z in zip(S,Z))%p for S in (P,swapped(P))):
                    continue
                assert Z[0] and (Z[1]-Z[0])*(Z[1]+Z[0]) % p==0
                assert rank_mod([[3*z*z for z in Z],
                                 [2*a*z for a,z in zip(P,Z)],
                                 [2*a*z for a,z in zip(swapped(P),Z)]],p)==3
                pts.add(Z)
        assert len(pts)<=12
        report[p]=len(pts)
    assert sum(report.values())
    return report


if __name__ == '__main__':
    for k,P,T,p in ((0,(2,3,-1,-10),(5,18,-4,-19),47),
                    (2,(2,4,-1,-7),(6,12,-3,-13),79)):
        assert F(P,k)==F(T,k)!=0
        assert (F(P[:2],k)-F(T[:2],k))%p==0
        values=[]
        for S in (P,swapped(P)):
            r = reading(S,T,k)
            assert r not in (0,1) and receiver(S,T,r,k)==0
            assert F(middle(S,T,r),k)==F(P,k)
            values.append(str(r))
            for lam in (Q(2,3),Q(-3),r):
                assert F(middle(S,T,lam),k)-F(P,k)==3*lam*(1-lam)*receiver(S,T,lam,k)
        print(dict(linear=k,source=P,target=T,old_witness_prime=p,q=values,
                   simple_rational_boundary_over_test_fields=check_boundary(P,k)))

    k = -855
    P = (2,3,-6,-14)
    center = (5,5,-20,-20)
    direction = (2,-2,1,-1)
    assert all(gates(P,k))
    assert F(P,k)==F(center,k)==9900 and check_boundary(P,k)
    points = [tuple(c+t*v for c,v in zip(center,direction)) for t in range(3)]
    assert all(F(T,k)==9900 for T in points)
    assert all(T[0]-T[1]==2*(T[2]-T[3]) for T in points)
    assert P[0]-P[1]!=2*(P[2]-P[3])
    for lam in (Q(-2),Q(-1),Q(1,2),Q(2),Q(5,7)):
        images = [middle(P,T,lam) for T in points]
        assert all(Z[0]-Z[1]!=2*(Z[2]-Z[3]) for Z in images)
        assert any(receiver(P,T,lam,k)!=0 for T in points)
    print(dict(linear=k,level=9900,actual_parallel_level_line=points,
               no_test_label_keeps_entire_line=True))


    # Separate arithmetic identity fixtures: rational normal curves need not
    # actually occur as secant components. Their genuine integral points show
    # the homogeneous resultant, including both coordinate-infinity factors.
    for d,B in ((3,[0,1,-1,0]),(4,[0,1,1,-2,0])):
        primitive=[(u,1) for u in range(2,14)]
        def evaluate(row,s,t):
            return sum(v*s**(d-i)*t**i for i,v in enumerate(row))
        norms=[evaluate(B,s,t) for s,t in primitive]
        N=lcm(*(abs(v) for v in norms))
        G=[N]+[0]*(d-1)+[N]
        cols=[]
        for C in (B,G):
            cols.extend([0]*j+C+[0]*(d-1-j) for j in range(d))
        a=[[Q(x) for x in row] for row in zip(*cols)]
        resultant=Q(1)
        for j in range(2*d):
            i=next(i for i in range(j,2*d) if a[i][j])
            if i!=j:
                a[i],a[j]=a[j],a[i]
                resultant=-resultant
            pivot=a[j][j]
            resultant*=pivot
            for row in range(j+1,2*d):
                v=a[row][j]/pivot
                a[row]=[p-v*q for p,q in zip(a[row],a[j])]
        assert resultant and resultant.denominator==1
        for (s,t),H in zip(primitive,norms):
            assert all(N*s**(d-j)*t**j%H==0 for j in range(d+1))
            assert evaluate(G,s,t)%H==0 and resultant%H==0
        print(dict(rational_normal_degree=d, integer_target_samples=len(norms),
                   nonzero_resultant=True,every_homogeneous_denominator_divides=True))


    # Exact algebra of the two possible rational line directions. For the
    # line through the second rational point T, primitive coefficient pairs
    # evaluate coprime homogeneous quartics up to their fixed resultant.
    A=[0,2,-3,0,-1]
    B=[-1,0,-3,2,0]
    d=4
    cols=[]
    for C in (A,B):
        cols.extend([0]*j+C+[0]*(d-1-j) for j in range(d))
    a=[[Q(x) for x in row] for row in zip(*cols)]
    resultant=Q(1)
    for j in range(2*d):
        i=next(i for i in range(j,2*d) if a[i][j])
        if i!=j:
            a[i],a[j]=a[j],a[i]
            resultant=-resultant
        pivot=a[j][j]
        resultant*=pivot
        for row in range(j+1,2*d):
            v=a[row][j]/pivot
            a[row]=[p-v*q for p,q in zip(a[row],a[j])]
    assert resultant and resultant.denominator==1
    print(dict(plus_T_two_section_constant_resultant=int(resultant)))

    # Compare the equal-label actual hyperplane elimination, not just leading
    # homogeneous parts. The checked inputs include nonpure signed sources.
    total=0
    for k,P in ((0,(2,3,-1,-10)),(2,(2,4,-1,-7)),(-855,(2,3,-6,-14))):
        U,B0,D=P[0]+P[1],P[2]+P[3],P[2]-P[3]
        c=F(P,k)
        for r in (Q(-2),Q(-1,3),Q(1,2),Q(2),Q(7,4)):
            lam=1/(1-r)
            S=r*U
            for Z0,Z2,Z3 in product(range(-2,3),repeat=3):
                Z=(Z0,S-Z0,Z2,Z3)
                Y,L=Z2+Z3,Z2-Z3
                E=receiver(P,Z,lam,k)/lam
                check=(Y-r*B0)**3+3*(Y-r*B0)*(L-r*D)**2+4*k*(1-r)**2*(Y-r*B0)+4*(r-1)**3*c
                assert 4*(F(Z,k)-c)-12*r*E == check
                u,v=(Y-r*B0)/(1-r),(L-r*D)/(1-r)
                assert check==(1-r)**3*(u**3+3*u*v*v+4*k*u-4*c)
                total+=1
    print(dict(equal_label_actual_projected_identity_checks=total))


    # Exact finite-extension fields / split-prime specialization of the
    # rephased nonpure parallel-line quartic, independent of any CI proof.
    line_checks = 0
    for p in (31,43,61,67):
        eta = next(u for u in range(2,p) if pow(u,3,p)==1)
        if eta == 1:
            raise AssertionError("wrong rephasing")
        inv2,inv3,inv4 = (pow(z,-1,p) for z in (2,3,4))
        ie = pow(eta,-1,p)
        for k in (2,-3,-855):
            C = -k*(1-ie)*inv3 % p
            if C==0:
                continue
            for t in range(2,10):
                if (1-pow(t,6,p))%p==0:
                    continue
                for L0 in range(1,10):
                    q=C*pow(t*L0%p,-1,p)%p
                    S2=-t*t*L0%p
                    X=((L0+q)*inv2,(L0-q)*inv2,S2*inv2,S2*inv2)
                    v=(t,-t,1,-1)
                    def score(Y):
                        return (sum(z**3 for z in Y)+k*(sum(Y[:3])+ie*Y[3]))%p
                    A=(1-pow(t,6,p))*inv4
                    B=k*(1-(1+ie)*inv2*t*t)
                    D=3*C*C*pow(4*t*t%p,-1,p)
                    c=score(X)
                    assert (A*L0**4+B*L0*L0-c*L0+D)%p==0
                    assert all(score(tuple(x+j*z for x,z in zip(X,v)))==c for j in (1,2,3,4))
                    line_checks+=1
    print(dict(rephased_noncubic_linear_flat_level_line_quartics=line_checks))


    # Genuine proper equal labels (not just a point on the projected cubic).
    for k,P,T in ((0,(156,312,208,260),(289,8,246,279)),
                  (1715,(14,21,-7,-70),(19,11,-9,-69))):
        c=F(P,k)
        assert c==F(T,k)!=0
        assert len(set(abs(t) for t in P+T))==8
        signed_cubes=[z**3+k*z for z in P]+[-z**3-k*z for z in T]
        assert all(sum(word)!=0 for m in range(1,8) for word in combinations(signed_cubes,m))
        lab=reading(P,T,k)
        assert lab==reading(swapped(P),T,k) and lab not in (0,1)
        U,s=P[0]+P[1],T[0]+T[1]
        assert U and s and s!=U and lab==Q(U,U-s)
        C,D=U*T[2]-s*P[2], U*T[3]-s*P[3]
        assert (C+D)*(C*C-C*D+D*D+k*(U-s)**2)==c*(U-s)**3
        R,S=Q(C,U-s),Q(D,U-s)
        assert (R,S)==middle(P,T,lab)[2:] and F((R,S),k)==c
        assert (R,S)!=(P[2],P[3])
        if k==0:
            m=c
            cube=1
            j=2
            while j**3<=m:
                while m%(j**3)==0:
                    cube*=j
                    m//=j**3
                j+=1
            x,y=R/cube,S/cube
            assert x**3+y**3==m
            weier_x=12*(x*x-x*y+y*y)
            weier_y=36*(x*x-x*y+y*y)*(x-y)
            assert weier_y**2==weier_x**3-432*m*m
        print(dict(equal_true_label=str(lab),pure=(k==0),source=P,target=T,
                   exact_score=c,primitive_binary_third_coords=(str(R),str(S)),
                   true_proper=True))


    # Actual double-swap readings on the same old witness prime and source,
    # as opposed to a numerical guess of an unrelated target.
    for k,P,T,p in ((0,(2,3,-1,-10),(5,18,-4,-19),47),
                    (2,(2,4,-1,-7),(6,12,-3,-13),79)):
        both = (P[1],P[0],P[3],P[2])
        a0,a1=reading(P,T,k),reading(both,T,k)
        assert F(P,k)==F(T,k) and (F(P[:2],k)-F(T[:2],k))%p==0
        assert a0 not in (0,1) and a1 not in (0,1)
        assert receiver(P,T,a0,k)==0 and receiver(both,T,a1,k)==0
        counts={}
        for q in (11,13,17,19,23,29,31):
            U,B,R,D=P[0]+P[1],P[2]+P[3],P[0]-P[1],P[2]-P[3]
            if U*B*R*D*(R*R*B*B-D*D*U*U)%q==0:
                continue
            actual=[]
            for j in range(4):
                for xx in product(range(q),repeat=3-j):
                    Z=(0,)*j+(1,)+xx
                    if sum(t**3 for t in Z)%q:
                        continue
                    if any(sum(a*z*z for a,z in zip(S,Z))%q for S in (P,both)):
                        continue
                    rank=rank_mod([[3*z*z for z in Z],
                                    [2*a*z for a,z in zip(P,Z)],
                                    [2*a*z for a,z in zip(both,Z)]],q)
                    actual.append(rank)
            if all(r==3 for r in actual):
                assert len(actual)<=12
                counts[q]=len(actual)
        assert sum(counts.values())
        print(dict(disjoint_swap_source=P,old_prime=p,
                   actual_parameters=(str(a0),str(a1)),
                   simple_rational_boundary_in_sample_fields=counts))

    P,v0=(10,11,-2,-13),(1,2,-1,-2)
    c=F(P,0)
    assert c==126 and all(F(tuple(x+a*d for x,d in zip(P,v0)),0)==c for a in range(-5,5))
    plane_checks=0
    for v in ((1,-1,1,-1),(1,-2,-1,2)):
        assert sum(d**3 for d in v)==sum(a*b*b for a,b in zip(v0,v))==0
        Theta=3*sum(a*a*b for a,b in zip(v0,v))
        Phi=6*sum(x*a*b for x,a,b in zip(P,v0,v))
        Psi=3*sum(x*b*b for x,b in zip(P,v))
        Xi=3*sum(x*x*b for x,b in zip(P,v))
        for a,b in product(range(-5,6),repeat=2):
            Z=tuple(x+a*d+b*e for x,d,e in zip(P,v0,v))
            assert F(Z,0)-c==b*(Theta*a*a+Phi*a+Psi*b+Xi)
            plane_checks+=1
        if Psi==0:
            assert Theta==0 and Phi!=0
            base=Q(-Xi,Phi)
            assert all(F(tuple(x+base*d+b*e for x,d,e in zip(P,v0,v)),0)==c
                       for b in range(-5,6))
    print(dict(parallel_plane_line_identity_tests=plane_checks))


    # Same real two-point phases, whose actual difference is a nonzero unit
    # numerator at the chosen prime. This is a finite triangle check, not a
    # numerical measurement of the asymptotic measure bound.
    close_checks=0
    for pp in (100003,100019,100043):
        for scores,weights in (((1,8,27,64),(1,1,1,1)),
                               ((3,12,33,72),(1,2,4,8)),
                               ((-127,0,25,108),(8,5,2,4))):
            def ave(theta):
                return sum(w*exp(2j*pi*theta*t) for w,t in zip(weights,scores))/sum(weights)
            for numerator in (1,2,3):
                angle=Q(numerator,pp)
                theta1,theta2=-angle/2,angle/2
                u=max(1-abs(ave(theta1)),1-abs(ave(theta2)))
                assert u>=0 and u<1e-3
                assert theta2-theta1==angle and angle.denominator==pp
                assert abs(ave(theta2-theta1))>=1-4*u-1e-13
                close_checks+=1
    print(dict(actual_real_near_unit_difference_samples=close_checks))


    # Exact cross-auxiliary-prime identities on two unchanged real target
    # stocks. Unlike the witness p, these q are not conditioned to divide the
    # selected binary difference. Arbitrary P,q-dependent menus keep only the
    # J heaviest available residue words here, so test the maximal capture.
    q_bank=(5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97)
    false_seen=complete_tests=0
    for k,P,representative in ((0,(2,3,-1,-10),(5,18,-4,-19)),
                               (2,(2,4,-1,-7),(6,12,-3,-13))):
        stock=[]
        for T in permutations(representative):
            assert F(T,k)==F(P,k)
            try:
                pair=tuple(reading(S,T,k) for S in (P,swapped(P)))
            except ZeroDivisionError:
                continue
            if not all(lam not in (0,1) for lam in pair) or pair[0]==pair[1]:
                continue
            assert all(F(middle(S,T,lam),k)==F(P,k)
                       for S,lam in zip((P,swapped(P)),pair))
            wgt=1+(T[0]*T[1])%7
            stock.append((pair,wgt))
        assert len(stock)>=12
        exact={}
        for pair,wgt in stock:
            exact[pair]=exact.get(pair,0)+wgt
        tallies=0
        sum_captured_sq=0
        sum_capture=0
        J=3
        collision_counts={}
        for aux in q_bank:
            labels=[]
            bins={}
            for index,(pair,wgt) in enumerate(stock):
                if any(lam.denominator%aux==0 for lam in pair):
                    continue
                key=tuple(lam.numerator*pow(lam.denominator,-1,aux)%aux for lam in pair)
                bins[key]=bins.get(key,0)+wgt
                labels.append((index,pair,key))
            tallies+=sum(x*x for x in bins.values())
            captured=sum(sorted(bins.values(),reverse=True)[:J])
            sum_captured_sq+=captured**2
            sum_capture+=captured
            for (i,x,kx),(j,y,ky) in combinations(labels,2):
                if x==y or kx!=ky:
                    continue
                left,right=next((a,b) for a,b in zip(x,y) if a!=b)
                determinant=left.numerator*right.denominator-left.denominator*right.numerator
                assert determinant and determinant%aux==0
                collision_counts[(i,j)]=collision_counts.get((i,j),0)+1
                false_seen+=1
            complete_tests+=1
        D=max(collision_counts.values(),default=0)
        assert tallies<=len(q_bank)*sum(w*w for w in exact.values())+D*sum(w for x,w in stock)**2
        assert sum_captured_sq<=J*tallies
        assert sum_capture**2<=len(q_bank)*sum_captured_sq
    print(dict(unmarked_real_rational_bank_samples=complete_tests,
               genuine_spurious_modular_pair_collisions=false_seen))


    # Physical positive cubic fibres through an actual different quartet.
    # Check the observed Jacobian, and test the normalized degree-two ideal
    # invariant/curve multiplicity over several further actual primes.
    def rational_rank(rows):
        rows = [[Q(v) for v in row] for row in rows]
        rank = 0
        for j in range(len(rows[0])):
            pivot = next((i for i in range(rank,len(rows)) if rows[i][j]),None)
            if pivot is None:
                continue
            rows[rank],rows[pivot] = rows[pivot],rows[rank]
            for i in range(rank+1,len(rows)):
                coeff = rows[i][j]/rows[rank][j]
                rows[i] = [x-coeff*y for x,y in zip(rows[i],rows[rank])]
            rank += 1
        return rank

    def E(S,h,k):
        c = F(S,k)
        return tuple(S) + tuple(h*(p*p+Q(k,3))+Q(2*k,3) for p in S) + (
            Q(k,3)*(1+2*h)*sum(S)-(1+h)*c,
        )

    def grads(P,X,h,g,k):
        ee, es = E(P,h,k), E(swapped(P),g,k)
        return ([3*x*x+k for x in X],
                [2*p*x+z for x,p,z in zip(X,ee[:4],ee[4:8])],
                [2*p*x+z for x,p,z in zip(X,es[:4],es[4:8])])

    full_source_checks=regular_positives=0
    regular_positive_examples=[]
    for k in (0,2):
        levels={}
        fixture=None
        for row in combinations(range(1,30),4):
            c=F(row,k)
            for old in levels.get(c,[]):
                if set(old)&set(row):
                    continue
                for P in permutations(old):
                    vv,ww=P[2:]
                    if not all(gates(P,k)) or (3*vv*vv+k)*(3*ww*ww+k)==0:
                        continue
                    for X in permutations(row):
                        try:
                            lam,mu=reading(P,X,k),reading(swapped(P),X,k)
                        except ZeroDivisionError:
                            continue
                        if lam in (0,1) or mu in (0,1) or lam==mu:
                            continue
                        h,g=(1-lam)/lam,(1-mu)/mu
                        if rational_rank(grads(P,X,h,g,k))==3:
                            fixture=(P,X,h,g,c)
                            break
                    if fixture is not None:
                        break
                if fixture is not None:
                    break
            levels.setdefault(c,[]).append(row)
            if fixture is not None:
                break
        assert fixture is not None
        P,X,h,g,c=fixture
        assert all(x>0 for x in P+X) and len(set(P+X))==8
        assert F(P,k)==F(X,k)==c
        assert all(F(middle(S,X,1/(1+r)),k)==c for S,r in ((P,h),(swapped(P),g)))
        assert rational_rank(grads(P,X,h,g,k))==3
        regular_positives+=1
        regular_positive_examples.append((k,P,X))
        for qq in (13,17,19,23,29,31,37,41,43,47,53):
            U,V,W,R=P[0]+P[1],P[2],P[3],P[0]-P[1]
            if any(x%qq==0 for x in (U,V,W,R,V*V-W*W,c)) or h.denominator%qq==0 or g.denominator%qq==0:
                continue
            def red(z):
                z=Q(z)
                return z.numerator*pow(z.denominator,-1,qq)%qq
            if red(h-g)==0:
                continue
            def modE(S,r):
                return tuple(red(z) for z in E(S,r,k))
            e0,e1=modE(P,h),modE(swapped(P),g)
            delta=tuple(red(Q(x-y,R)) for x,y in zip(e0,e1))
            assert delta[:4]==(1,qq-1,0,0)
            matches=set()
            for a in range(1,qq):
                vv,ww=a*V%qq,a*W%qq
                for pp in range(qq):
                    ww1=(a*U-pp)%qq
                    S=(pp,ww1,vv,ww)
                    if pp==ww1 or (F(S,k)-c)%qq:
                        continue
                    Ssw=swapped(S)
                    b=(pp-a*P[0])%qq
                    bb=(ww1-a*P[0])%qq
                    target0=tuple((a*x+b*y)%qq for x,y in zip(e0,delta))
                    target1=tuple((a*x+bb*y)%qq for x,y in zip(e0,delta))
                    first=[r for r in range(qq) if modE(S,r)==target0]
                    second=[r for r in range(qq) if modE(Ssw,r)==target1]
                    if first and second:
                        assert len(first)==len(second)==1
                        assert a*a%qq==1
                        matches.add(S)
            assert 2<=len(matches)<=4
            full_source_checks+=1
    print(dict(positive_actual_regular_receiver_fixtures=regular_positives,
               residue_curve_ideal_multiplicity_checks=full_source_checks))


    # A genuine infinite reading need not be a repeated/opposite chord case.
    # 1^3+12^3=9^3+10^3 gives a nontrivial four-difference source for the
    # five-actual-root exact closure by a final quadratic.
    D=(1,12,-9,-10)
    assert sum(z**3 for z in D)==0 and all(D[i]+D[j] for i,j in combinations(range(4),2))
    assert D[2]**3+D[3]**3==-(D[0]**3+D[1]**3)!=0
    infinity_fixtures=0
    for k in (0,2):
        chosen=None
        for prefix in product(range(1,62),range(1,62),range(10,62)):
            subtotal=sum(d*p*(p+d) for d,p in zip(D,prefix))
            num=-k*sum(D)-3*subtotal
            denom=3*D[3]
            if num%denom:
                continue
            r=num//denom
            discr=D[3]**2+4*r
            if discr<0:
                continue
            s=isqrt(discr)
            if s*s!=discr or (-D[3]+s)%2:
                continue
            P=prefix+((-D[3]+s)//2,)
            X=tuple(p+d for p,d in zip(P,D))
            if min(P+X)>0 and len(set(P+X))==8:
                chosen=(P,X)
                break
        assert chosen is not None
        P,X=chosen
        assert F(P,k)==F(X,k)
        assert sum(d**3 for d in D)==0
        lead=3*sum(p*d*d for p,d in zip(P,D))
        assert lead>0
        for t in (Q(-2),Q(-1),Q(0),Q(1,2),Q(1),Q(2)):
            assert F(tuple(p+t*d for p,d in zip(P,D)),k)-F(P,k)==lead*t*(t-1)
        infinity_fixtures+=1
        print(dict(linear=k,infinite_adjacent_source=P,infinite_adjacent_target=X,
                   true_closure_pair_of_differences=D[2:]))
    print(dict(nontrivial_true_infinite_labels=infinity_fixtures))


    # Actual covariance grid aliasing on one physical eight-root source
    # alphabet, including nonzero true-lag aliases at the tested primes.
    scores=tuple(x**3+2*x for x in set(P+X))
    counts={}
    for a,b,c,d in product(scores,repeat=4):
        lag=a+b-c-d
        counts[lag]=counts.get(lag,0)+1
    TT=sum(r*r for r in counts.values())
    def hh(s):
        return sum(r*r*cos(2*pi*s*lag) for lag,r in counts.items())
    actual_grids=aliases=0
    for qq in (13,17,19,23,29):
        aliases+=sum(1 for lag in counts if lag and lag%qq==0)
        for origin in (Q(0),Q(3,101),Q(8,209)):
            lhs=sum(hh(origin+Q(i,qq)) for i in range(qq))
            rhs=qq*sum(r*r*cos(2*pi*origin*lag)
                       for lag,r in counts.items() if lag%qq==0)
            assert abs(lhs-rhs)<1e-7*TT*qq
            assert lhs>=-1e-7*TT*qq
            actual_grids+=1
    assert aliases
    print(dict(true_covariance_grids=actual_grids,nonzero_lag_aliases=aliases))


    # Actual one-reading geometries from the same true c and same target,
    # with positive source permutations. Check the purely real top-kernel
    # exceptional classification and the true one-anchor sublevel.
    direct_triples=exceptional_triples=anchor_pairs=norm_samples=realized_false_reductions=0
    for k,P,X in regular_positive_examples:
        good_sources={}
        for V in permutations(P):
            try:
                lam=reading(V,X,k)
            except ZeroDivisionError:
                continue
            if lam in (0,1):
                continue
            assert F(V,k)==F(X,k)==F(middle(V,X,lam),k)
            assert all(z>0 for z in V+X)
            good_sources[V]=lam
        def det3(R):
            a,b,c=R
            return (a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])
                    +a[2]*(b[0]*c[1]-b[1]*c[0]))
        for R in combinations(good_sources,3):
            u=tuple((-1)**j*det3([tuple(x for i,x in enumerate(row) if i!=j)
                                  for row in R]) for j in range(4))
            if not any(u):
                continue
            assert any(x>0 for x in u) and any(x<0 for x in u)
            aa,bb,cc,dd=(x**3 for x in u)
            LL=aa+bb-cc-dd
            GG=(LL**2+4*aa*bb-4*cc*dd)**2-16*aa*bb*LL**2
            # Directly check the norm obstruction whenever a projective
            # point exists over a test base field; absence there is only a
            # finite field check, not an algebraic-closure claim.
            if norm_samples < 250:
                for q in (5,7,11):
                    pivot=next((j for j,x in enumerate(u) if x%q),None)
                    if pivot is None:
                        assert GG%q==0
                        continue
                    coord=[[z for z in range(q) if (z*z*u[pivot]-x)%q==0] for x in u]
                    coord[pivot]=[1]
                    exists=any(sum(z**3 for z in V)%q==0 for V in product(*coord))
                    if exists:
                        assert GG%q==0
                        if GG:
                            realized_false_reductions+=1
                    norm_samples+=1
            assert all(sum(x*y for x,y in zip(row,u))==0 for row in R)
            up=tuple(x for x in u if x>0)
            um=tuple(x for x in u if x<0)
            if len(up)==len(um)==2 and up[0]==up[1] and um[0]==um[1]:
                ii=tuple(i for i,x in enumerate(u) if x>0)
                jj=tuple(i for i,x in enumerate(u) if x<0)
                assert len({Q(sum(row[i] for i in ii),sum(row[j] for j in jj))
                            for row in R})==1
                assert GG==0
                exceptional_triples+=1
            else:
                assert GG!=0
                direct_triples+=1
        for U,V in combinations(good_sources,2):
            for j in range(4):
                if U[j]!=V[j]:
                    continue
                u,v=([x for i,x in enumerate(row) if i!=j] for row in (U,V))
                ker=(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0])
                assert any(x>0 for x in ker) and any(x<0 for x in ker)
                a,b=U[j],X[j]
                assert a!=b
                for S in (U,V):
                    true_R_j=middle(S,X,good_sources[S])[j]
                    assert (true_R_j-a)/(b-a)==good_sources[S]
                anchor_pairs+=1
    assert direct_triples and exceptional_triples and anchor_pairs
    print(dict(true_positive_3_source_direct_fibres=direct_triples,
               true_positive_3_source_shared_ratio_fibres=exceptional_triples,
               actual_anchor_3_tail_receiver_pairs=anchor_pairs,
               exact_top_norm_reduction_samples=norm_samples,
               explicit_true_good_triples_bad_base_prime=realized_false_reductions))


    # Same original positive equal-score octet, two actual source
    # permutations, and genuinely different reduced types at one prime.
    coefficient_identities=private_infinities=private_contained=0
    early_head_contained_checks=whole_source_contained_checks=simultaneous_native_checks=0
    for k,P0,X0 in regular_positive_examples:
        for P in permutations(P0):
            for X in permutations(X0):
                U=P[0]+P[1]
                ss=X[0]+X[1]
                R=P[0]-P[1]
                rr=X[0]-X[1]
                if U==ss or sum(P[2:])==sum(X[2:]):
                    continue
                S=swapped(P)
                D=tuple(y-x for x,y in zip(P,X))
                D1=tuple(y-x for x,y in zip(S,X))
                A=sum(v**3 for v in D)
                AA=sum(v**3 for v in D1)
                a=sum((3*x*x+k)*v for x,v in zip(P,D))
                aa=sum((3*x*x+k)*v for x,v in zip(S,D1))
                if not A or not AA:
                    continue
                assert D[2]**3+D[3]**3
                assert AA-A==3*R*rr*(ss-U)
                assert a-aa==3*R*rr*U
                assert (a-A)-(aa-AA)==3*R*rr*ss
                G=U*A+(ss-U)*a
                assert G==U*AA+(ss-U)*aa
                assert A==sum(-3*x*y*y+3*x*x*y for x,y in zip(P,X))-k*(sum(X)-sum(P))
                coefficient_identities+=1
                H0=6*R*rr*U*ss*(ss-U)*D[0]*D1[0]
                for q in (7,11,13,17,19,23,29,31,37,41,43):
                    if H0%q==0 or A%q:
                        continue
                    assert AA%q
                    if (F(P[:2],k)-F(X[:2],k))%q==0 and (P[2]**3+P[3]**3)%q:
                        matches=0
                        for x2 in range(q):
                            if (F((X[0],x2),k)-F(P[:2],k))%q:
                                continue
                            for x3,x4 in product(range(q),repeat=2):
                                Z=(X[0],x2,x3,x4)
                                if (F(Z,k)-F(P,k))%q:
                                    continue
                                if sum((y-x)**3 for x,y in zip(P,Z))%q==0:
                                    matches+=1
                        assert 1<=matches<=18
                        simultaneous_native_checks+=1
                    if a%q:
                        assert G%q
                        private_infinities+=1
                    else:
                        assert G%q==0
                        assert all((F(tuple(x+t*y for x,y in zip(P,D)),k)-F(P,k))%q==0
                                   for t in range(q))
                        moved=aa*pow(AA,-1,q)%q
                        assert moved not in (0,1) and (U+moved*(ss-U))%q==0
                        assert moved==(-U*pow(ss-U,-1,q))%q
                        private_contained+=1
                        A0=sum(t**3 for t in D[:2])
                        B0=sum(x*t*t for x,t in zip(P[:2],D[:2]))
                        aa0=sum((3*x*x+k)*t for x,t in zip(P[:2],D[:2]))
                        if A0%q and (A0*A0*P[2]**3+B0**3)%q and ((k or aa0)%q):
                            U3=[]
                            for u,v in product(range(q),repeat=2):
                                if (u**3+v**3+A0)%q:
                                    continue
                                assert v or (P[2]*u*u+B0)%q
                                if not v:
                                    continue
                                w=(-(B0+P[2]*u*u)*pow(v*v,-1,q))%q
                                if (aa0+(3*P[2]**2+k)*u+(3*w*w+k)*v)%q==0:
                                    U3.append((u,v,w))
                            assert (D[2]%q,D[3]%q,P[3]%q) in U3
                            assert len(U3)<=12
                            early_head_contained_checks+=1
                        offs=[3*z*z+k for z in P[1:]]
                        pivot=next((i for i,Lf in enumerate(offs) if Lf%q),None)
                        if pivot is not None:
                            i,j=[v for v in range(3) if v!=pivot]
                            line=[None,None,None]
                            line[i],line[j],line[pivot]=(offs[pivot],0),(0,offs[pivot]),(-offs[i],-offs[j])
                            def mul(F,G):
                                A=[0]*(len(F)+len(G)-1)
                                for ii,a in enumerate(F):
                                    for jj,b in enumerate(G):
                                        A[ii+jj]=(A[ii+jj]+a*b)%q
                                return A
                            sq=[mul(c,c) for c in line]
                            cub=[mul(c,d) for c,d in zip(sq,line)]
                            quad=[sum(x*c[ii] for x,c in zip(P[1:],sq))%q for ii in range(3)]
                            cubic=[sum(c[ii] for c in cub)%q for ii in range(4)]
                            syl=[tuple([0]*j+quad+[0]*(2-j)) for j in range(3)]
                            syl+=[tuple([0]*j+cubic+[0]*(1-j)) for j in range(2)]
                            if rank_mod(syl,q)==5:
                                matches=0
                                for ii,jj in product(range(q),repeat=2):
                                    Z=[0,0,0]
                                    Z[i],Z[j]=ii,jj
                                    target=a-(3*P[0]**2+k)*(X[0]-P[0])+sum(x*z for x,z in zip(offs,P[1:]))
                                    Z[pivot]=((target-offs[i]*ii-offs[j]*jj)*pow(offs[pivot],-1,q))%q
                                    Z=(X[0],*Z)
                                    if (F(Z,k)-F(P,k))%q==0 and sum((y-x)**3 for x,y in zip(P,Z))%q==0:
                                        matches+=1
                                assert 1<=matches<=6
                                whole_source_contained_checks+=1
    assert coefficient_identities and private_infinities
    print(dict(real_adjacent_leading_identity_samples=coefficient_identities,
               witnessed_reduced_infinite_third=private_infinities,
               witnessed_contained_other_simple_zero_pair=private_contained,
               actual_early_head_contained_caps=early_head_contained_checks,
               actual_whole_source_contained_caps=whole_source_contained_checks,
               actual_both_native_head_and_leading_caps=simultaneous_native_checks))


    # True p^2-contained integer octets, not synthetic new target words.
    # Both positive shores are translated symmetric pairs with equal
    # first three raw moments; the direction uses a different ordering.
    pp=11
    pp2=pp**2
    a,b=5,5+5*pp2
    cc,dd=(3*a+4*b)//5,(-4*a+3*b)//5
    assert a*a+b*b==cc*cc+dd*dd
    P0=(a,-a,b,-b)
    Q0=(cc,dd,-dd,-cc)
    D=tuple(y-x for x,y in zip(P0,Q0))
    assert sum(D)==0 and sum(y*y-x*x for x,y in zip(P0,Q0))==0
    A=sum(v**3 for v in D)
    assert A and A%pp2==0
    alpha0=sum(3*x*x*v for x,v in zip(P0,D))
    NN=(alpha0*pow(3*sum(v*v for v in D),-1,pp2))%pp2
    NN+=pp2*(1+b//pp2)
    P=tuple(NN+x for x in P0)
    X=tuple(NN+x for x in Q0)
    assert min(P+X)>0 and len(set(P+X))==8
    assert sum((y-x)**3 for x,y in zip(swapped(P),X))%pp
    A0=sum(v**3 for v in D[:2])
    B0=sum(x*v*v for x,v in zip(P[:2],D[:2]))
    assert (A0*(A0*A0*P[2]**3+B0**3))%pp
    powers_true=0
    for k in (0,2):
        assert F(P,k)==F(X,k)
        assert sum((3*x*x+k)*v for x,v in zip(P,D))%pp2==0
        h0=sum((3*x*x+k)*v for x,v in zip(P[:2],D[:2]))
        def tails(mod):
            out=set()
            for u in range(mod):
                LL=A0+u**3
                if LL%pp==0:
                    continue
                JJ=3*(B0+P[2]*u*u)**2-(h0+(3*P[2]**2+k)*u)*LL
                if k:
                    V=[JJ*pow(k*LL,-1,mod)%mod]
                elif JJ%mod==0:
                    V=range(mod)
                else:
                    continue
                for v in V:
                    if v%pp==0 or (v**3+LL)%mod:
                        continue
                    w=-(B0+P[2]*u*u)*pow(v*v,-1,mod)%mod
                    assert (h0+(3*P[2]**2+k)*u+(3*w*w+k)*v)%mod==0
                    out.add((u,v,w))
            return out
        lo,hi=tails(pp),tails(pp2)
        Z=tuple(t%pp2 for t in (D[2],D[3],P[3]))
        assert Z in hi
        assert sum(all((u-v)%pp==0 for u,v in zip(W,Z)) for W in hi)==1
        assert all(tuple(t%pp for t in W) in lo for W in hi)
        # Derivative of the exact eliminant at this actual observed root.
        u,v,_=Z
        LL=A0+u**3
        JJ=3*(B0+P[2]*u*u)**2-(h0+(3*P[2]**2+k)*u)*LL
        Jd=12*P[2]*u*(B0+P[2]*u*u)-(3*P[2]**2+k)*LL-(h0+(3*P[2]**2+k)*u)*3*u*u
        deriv=3*JJ*JJ*Jd+12*k**3*LL**3*u*u if k else Jd
        assert deriv%pp
        powers_true+=1
        print(dict(actual_prime_square=pp2,linear=k,source=P,target=X,
                   prime_base_fibres=len(lo),prime_square_fibres=len(hi)))
    print(dict(genuinely_contained_true_prime_square_samples=powers_true))


    # A genuinely direct finite product of observed normalized raw chord
    # factors. Its phase is tested on the same true angle in each factor.
    raw=(10,32,70,103,170,204,230,281)
    marks={}
    for x,y in combinations(raw,2):
        for jj in (2,3):
            h=y-x
            if h%jj==0:
                q=h//jj
                s=y**3-x**3+2*h
                marks.setdefault(q,{}).setdefault(s,0)
                marks[q][s]+=1
    candidates=[q for q in marks if len(marks[q])>=2]
    part={}
    for q in candidates:
        U={a-b for a,b in product(marks[q],repeat=2)}
        part[q]={a+b for a,b in product(U,repeat=2)}
    modes=None
    for q,p in combinations(candidates,2):
        if len({u+v for u,v in product(part[q],part[p])})==len(part[q])*len(part[p]):
            modes=(q,p)
            break
    assert modes is not None
    q,p=modes
    P={a+b for a,b in product(marks[q],marks[p])}
    assert len(P)==len(marks[q])*len(marks[p])
    for w in candidates:
        u,v=part[q],part[w]
        if len({a+b for a,b in product(u,v)})!=len(u)*len(v):
            assert any(a!=b and (a-b)%w==0 for a,b in combinations(u,2))
    probabilities={}
    totals=(sum(marks[q].values()),sum(marks[p].values()))
    for a,b in product(marks[q],marks[p]):
        probabilities[a+b]=Q(marks[q][a]*marks[p][b],totals[0]*totals[1])
    assert sum(probabilities.values())==1
    for theta in (Q(1,101),Q(19,107),Q(7,133)):
        L=sum(w*exp(2j*pi*((theta*z)%1)) for z,w in probabilities.items())
        R0=1
        for q0,T0 in zip(modes,totals):
            R0*=sum(Q(w,T0)*exp(2j*pi*((theta*s)%1)) for s,w in marks[q0].items())
        assert abs(L-R0)<1e-8

    # Actual one-residue cubic fibres: exact six-score sums separate the
    # linear, quadratic and cubic raw moment defects, for a pure and a
    # nonpure polynomial. No claimed finite proof of the asymptotics.
    anchored_tests=0
    for k in (0,2):
        qq=1009
        a=3
        steps=(-3,-1,1,3)
        scores={t:((a+qq*t)**3+k*(a+qq*t)-a**3-k*a)//qq for t in steps}
        assert a and (3*a*a+k)%qq and (3*a)%qq
        ledger={}
        for U in product(steps,repeat=6):
            s=sum(scores[t] for t in U)
            mvec=tuple(sum(t**j for t in U) for j in (1,2,3))
            assert ledger.setdefault(s,mvec)==mvec
            anchored_tests+=1
    print(dict(actual_direct_product_qs=modes,actual_direct_product_targets=len(P),
               actual_phase_factor_times=3,real_six_score_carry_checks=anchored_tests))


    # Short raw-chart carries: one true two-axis cycle and a true raw
    # hexagon can exist as root paths, but cannot close *score addresses*.
    # Use three genuine raw moduli that are independently checked at the
    # full coefficient width allowed by the actual root box.
    p1,p2=10007,14303
    base=41
    picked=None
    for p3 in range(17387,17488):
        hi=base+p1+p2+p3
        J=(6*hi)//min(p1,p2,p3)
        if all((a==0 and b==0)
               or ((a*p1+b*p2)%p3!=0 or abs((a*p1+b*p2)//p3)>J)
               for a,b in product(range(-J,J+1),repeat=2)):
            picked=p3
            break
    assert picked is not None
    p3=picked
    raw=(base,base+p1,base+p1+p2,base+p1+p2+p3,
         base+p2+p3,base+p3,base)
    cs=(p1,p2,p3,p1,p2,p3)
    counts=0
    for k in (0,2):
        f0=lambda x:x**3+k*x
        all_inc={p:[(y-x,f0(y)-f0(x)) for x,y,c in zip(raw,raw[1:],cs) if c==p]
                 for p in cs}
        assert all(len(w)==2 and sum(h for h,_ in w)==0
                   and sum(s for _,s in w)!=0 for w in all_inc.values())
        counts+=sum(len(w) for w in all_inc.values())
        for u,v in combinations((p1,p2,p3),2):
            assert f0(base+u+v)-f0(base+u)-f0(base+v)+f0(base)==3*u*v*(2*base+u+v)
            assert f0(base+u+v)-f0(base+u)-f0(base+v)+f0(base)>0
            counts+=1

    # A real score collision need not be a raw collision until the
    # consistent branch is fixed, even with all derivatives units.
    br=0
    for k in (0,2):
        for p in (7,11,13,17,19):
            scores={}
            for x in range(p):
                if (3*x*x+k)%p:
                    scores.setdefault((x**3+k*x)%p,[]).append(x)
            if any(len(xs)>1 for xs in scores.values()):
                for u,xs in scores.items():
                    for color,x in enumerate(xs):
                        assert xs[color]==x and (x**3+k*x)%p==u
                    br+=len(xs)>1
                break
        else:
            raise AssertionError("need an actual unit-derivative modular alias")
    print(dict(short_raw_independent_axis_moduli=(p1,p2,p3),
               checked_raw_score_cycle_increments=counts,true_good_residue_aliases=br))


    # Exact true two-score separable grid, exact signed anti-diagonal
    # obstruction to omitting convexity, and a genuine composite alias
    # where prime-by-prime raw matching does NOT globally match.
    p1,p2=10007,14303
    xx=(41+p1*i for i in range(5))
    yy=(87+p2*j for j in range(5))
    xx,yy=tuple(xx),tuple(yy)
    bound=(6*max(xx+yy))//min(p1,p2)+1
    short={a*p1+b*p2 for a,b in product(range(-bound,bound+1),repeat=2)}
    counts=0
    for k in (0,2):
        f0=lambda x:x**3+k*x
        chart={(i,j):f0(x)+f0(y) for i,x in enumerate(xx) for j,y in enumerate(yy)}
        assert len(set(chart.values()))==25
        for i,i2 in combinations(range(5),2):
            for j,j2 in combinations(range(5),2):
                assert chart[i,j]+chart[i2,j2]==chart[i,j2]+chart[i2,j]
                assert (xx[i]-xx[i2])%p1==0 and (yy[j]-yy[j2])%p2==0
                counts+=1
        assert all(x-y and x-y not in short for x,y in product(xx,yy))
        anti={(i,j):f0(41+i*p1+j*p2)+f0(-41-i*p1-j*p2)
              for i,j in product(range(5),repeat=2)}
        assert set(anti.values())=={0}
        # Off-axis cubic: two independent row increments have no
        # common nonzero top projective root, checked by det(u,u').
        assert p1*(2*p1)-p1*(3*p1)==-p1*p1
        # A prime-power coherent actual raw pair can swap only globally.
        pp=49
        lhs,rhs=(1,3),(52,50)
        assert ((sum(lhs)-sum(rhs))%pp==0 and
                (f0(lhs[0])+f0(lhs[1])-f0(rhs[0])-f0(rhs[1]))%pp==0)
        assert (3*sum(lhs)*(lhs[0]-lhs[1]))%7
        assert tuple(a%pp for a in lhs)==tuple(a%pp for a in reversed(rhs))
        ali0,ali1=(1,2),(16,22)
        assert (sum(ali0)-sum(ali1))%35==0
        assert (f0(ali0[0])+f0(ali0[1])-f0(ali1[0])-f0(ali1[1]))%35==0
        assert sorted(a%5 for a in ali0)==sorted(a%5 for a in ali1)
        assert sorted(a%7 for a in ali0)==sorted(a%7 for a in ali1)
        assert sorted(a%35 for a in ali0)!=sorted(a%35 for a in ali1)
    print(dict(checked_true_two_score_rectangles=counts,
               true_unsupported_composite_pair_matches=2))


    # Bare signed-integer pair-sum receivers, arbitrary cubic and no
    # invertibility assumption at the linear factor 3aw+2b.
    tests=collapsed=rawzero=0
    real=(-10,-7,-4,-1,0,1,3,5,8,11)
    for a,b,c,d in ((1,0,2,0),(2,3,-5,7),(-3,9,2,-4)):
        f0=lambda u:a*u**3+b*u**2+c*u+d
        centre=Q(-2*b,3*a)
        for x,y,u,v in product(real,repeat=4):
            score=f0(x)+f0(y)-f0(u)-f0(v)
            raw=x+y-u-v
            if not (score or raw):
                continue
            w=u+v
            lin=3*a*w+2*b
            val=(3*a)**3*(f0(x)+f0(centre+raw-x)-score
                         -(a*centre**3+b*centre**2+c*centre+2*d))
            assert val.denominator==1
            if val==0:
                assert score==f0(x)-f0(x-raw)
                if lin:
                    assert sorted((u,v))==sorted((y,x-raw))
            if lin:
                assert int(val)%lin==0
            else:
                assert val==0
                collapsed+=1
            if not raw:
                assert score and score==lin*(u-x)*(v-x)
                rawzero+=1
            tests+=1
    assert collapsed and rawzero

    # A true wrapped score edge can have linear multiplicity on an
    # explicitly near-Sidon sparse input, not only along a dense AP.
    pp=31
    q=pp*pp
    TT=tuple(10*q+2*pp*i+(i*i%pp) for i in range(pp))
    seen={}
    for x,y in combinations(TT,2):
        assert seen.setdefault(x+y,(x,y))==(x,y)
    A=set(z for t in TT for z in (t+4*q,2*t-q,t-4*q,2*t+q))
    et={}
    for x,y in product(A,repeat=2):
        et[x+y]=et.get(x+y,0)+1
    assert sum(v*v for v in et.values())<=512*pp**2
    for k in (0,2):
        for t in TT:
            x,y,u,v=(t+4*q,2*t-q,t-4*q,2*t+q)
            assert len({x,y,u,v})==4 and {x,y,u,v}<=A
            assert x+y-u-v==6*q
            assert F((x,y),k)-F((u,v),k)==126*q**3+6*k*q
    print(dict(true_signed_four_root_scalar_divisibilities=tests,
               true_collapsed_linear_factors=collapsed,exact_raw_zero_products=rawzero,
               true_wrapped_near_sidon_edges=2*len(TT),near_sidon_fixture_roots=len(A)))


    # True shared triples at distinct integer totals, with mixed
    # primitive p^H rows whose normalized alpha can be a nonunit.
    def valp(x,p,lim):
        a=0
        while a<lim and x%p==0:
            a+=1
            x//=p
        return a
    pp,H,e,K0=3,7,3,5
    ph,pk,pe=pp**H,pp**K0,pp**e
    heights=(1,2,4,7,11,18,22,35)
    aa=(9,10,4,17,252,253,30,31)
    h0=(1,4,11)
    sc=lambda x:x**3+2*x
    data=[]
    for j,(w,al) in enumerate(zip(heights,aa)):
        be=2+pe*j
        assert len(set(c%pe for c in (0,1,al,be)))==4
        assert max(valp(al,pp,H),valp(al-1,pp,H))<e
        z=sum(sc(x) for x in h0)+sc(w)
        bb=(sc(h0[1])+al*sc(h0[2])+be*sc(w))%ph
        data.append((z,w,al,be,bb))
    far=close=slopes=0
    for (z,w,al,be,bb),(zz,ww,aa0,be0,bb0) in combinations(data,2):
        assert z!=zz and sc(w)-sc(ww)==z-zz
        la=al-aa0
        if la%pk==0:
            close+=1
            continue
        va=valp(la,pp,H)
        cc=(bb-be*sc(w))-(bb0-be0*sc(ww))
        assert va<=K0-1 and cc%pp**va==0
        md=pp**(H-va)
        right=(cc//pp**va)*pow(la//pp**va,-1,md)%md
        assert sc(h0[2])%md==right and md>=pp**(H-K0+1)
        far+=1
    for _,_,al,_,_ in data:
        for c in (al,al-1):
            v=valp(c,pp,K0)
            image={c*j%pk for j in range(pk)}
            assert image==set(range(0,pk,pp**v)) and len(image)>=pp**(K0-e+1)
            slopes+=1
    assert far and close

    # Bounded rational directions keep the actual full modular
    # precision minus a height-capped valuation, not a fixed fraction.
    rat=(Q(9,4),Q(10,7),Q(4,7),Q(5,2),Q(11,2))
    B0=max(max(abs(t.numerator),t.denominator) for t in rat)
    VV=0
    while pp**VV<2*B0*B0:
        VV+=1
    assert VV<H
    rr=0
    for a,b in combinations(rat,2):
        assert a!=b and a.denominator%pp and b.denominator%pp
        va=valp((a-b).numerator,pp,H)
        am=a.numerator*pow(a.denominator,-1,ph)%ph
        bm=b.numerator*pow(b.denominator,-1,ph)%ph
        assert va<=VV and valp(am-bm,pp,H)==va
        for u in (a,a-1,b,b-1):
            assert u and valp(u.numerator,pp,H)<=VV
        rr+=1
    print(dict(actual_integer_cross_prefix_pairs=far,
               actual_integer_same_prefix_pairs=close,
               checked_nonunit_curve_grids=slopes,
               bounded_rational_depth_comparisons=rr))


    # Rotating Cauchy at actual translated integer-score grids: no
    # loss when alpha or alpha-1 is nonunit over a prime power.
    p0,m0=3,27
    cyc=(0,1,2,3,9,10,17,21,26)
    rt=(1,4,8,13,22,35)
    tested=0
    for k in (0,2):
        for th in (Q(0),Q(1,137),Q(8,149)):
            g=[abs(sum(exp(2j*pi*((th+Q(j,m0))*(x**3+k*x)%1))
                       for x in rt))**2 for j in range(m0)]
            bound=sum(g)*sum(v*v for v in g)/m0**2
            for al in cyc:
                if al%p0:
                    assert len({al*v%m0 for v in range(m0)})==m0
                else:
                    assert len({(al-1)*v%m0 for v in range(m0)})==m0
                I=sum(g[t]*g[(t+v)%m0]*g[(t+al*v)%m0]
                      for t,v in product(range(m0),repeat=2))/m0**2
                assert I<=bound+1e-8
                tested+=1
    print(dict(actual_rotated_unit_slope_score_grids=tested))


    # Veronese lift test on actual true signed cubic equalities. The
    # real 2D stock (x,-x,y,-y) admits many prime-dependent FALSE
    # parabola alignments, contrasted with a single genuine curve.
    ell,D0=4,2
    mons=tuple((a,b) for a in range(ell+1) for b in range(ell+1-a))
    hh=D0*(ell+1)+1
    zz=(1,-1,2,-2)
    assert F(zz,2)==0
    VS=lambda x,y:[x**a*y**b for a,b in mons]
    def basis_rows(ar,p=None):
        A=[[Q(x) for x in row] if p is None else [x%p for x in row]
           for row in ar]
        rk=0
        cur=list(range(len(A)))
        cls=[]
        if not A:
            return [],[]
        for j in range(len(A[0])):
            ii=next((i for i in range(rk,len(A)) if A[i][j]),None)
            if ii is None:
                continue
            A[rk],A[ii]=A[ii],A[rk]
            cur[rk],cur[ii]=cur[ii],cur[rk]
            pv=A[rk][j]
            A[rk]=[x/pv for x in A[rk]] if p is None else [x*pow(pv,-1,p)%p for x in A[rk]]
            for i in range(rk+1,len(A)):
                if A[i][j]:
                    c=A[i][j]
                    A[i]=[u-c*v for u,v in zip(A[i],A[rk])] if p is None else [
                        (u-c*v)%p for u,v in zip(A[i],A[rk])]
            cls.append(j)
            rk+=1
            if rk==len(A):
                break
        return cur[:rk],cls
    def det_frac(M0):
        M0=[list(map(Q,row)) for row in M0]
        D=Q(1)
        for j in range(len(M0)):
            i=next((i for i in range(j,len(M0)) if M0[i][j]),None)
            if i is None:
                return Q(0)
            if i!=j:
                M0[i],M0[j]=M0[j],M0[i]
                D=-D
            c=M0[j][j]
            D*=c
            for i in range(j+1,len(M0)):
                aa=M0[i][j]/c
                M0[i]=[u-aa*v for u,v in zip(M0[i],M0[j])]
        return D
    Axy=tuple(product(range(1,25),repeat=2))
    Ps=(5,7,11)
    cuts={p:{(x,y) for x,y in Axy if (y-x*x-(p//2+1))%p==0} for p in Ps}
    assert len(set(frozenset(cuts[p]) for p in Ps))==len(Ps)
    false_lifts=true_lifts=0
    for p in Ps:
        xy=sorted(cuts[p])
        assert all(F((x,-x,y,-y),2)==F(zz,2) for x,y in xy)
        A=[VS(x,y) for x,y in xy]
        rows,cls=basis_rows(A)
        assert len(rows)>=hh
        A1=[[A[i][j] for j in cls[:hh]] for i in rows[:hh]]
        de=det_frac(A1)
        assert de.denominator==1 and de and de%p==0
        assert len(basis_rows(A,p)[0])<=D0*(ell+1)
        for q in Ps:
            if all(xy[i] in cuts[q] for i in rows[:hh]):
                assert de%q==0
        false_lifts+=1
        actual_curve=tuple((x,x*x+1) for x in range(1,13) if (x+p)%4!=0)
        assert all(F((x,-x,y,-y),2)==F(zz,2) for x,y in actual_curve)
        A2=[VS(x,y) for x,y in actual_curve]
        assert len(basis_rows(A2)[0])<=D0*(ell+1)
        assert len(basis_rows(A2,p)[0])<=D0*(ell+1)
        true_lifts+=1
    print(dict(false_modular_curve_minors_with_true_integer_dependency_failure=false_lifts,
               genuine_changed_subsets_of_a_rank_small_integer_curve=true_lifts))


    # The common-infinity classification for the true single-secant
    # surface receiver. The [2,1,1] test includes t^3+1=0.
    def mon_degs(d,n0):
        return tuple(E for E in product(range(d+1),repeat=n0) if sum(E)==d)
    def cub_rows_ideal(diags):
        n0=len(diags[0])
        ee=mon_degs(3,n0)
        out=[]
        for diag in diags:
            for j in range(n0):
                co={}
                for i,x in enumerate(diag):
                    E=tuple(2*(v==i)+(v==j) for v in range(n0))
                    co[E]=co.get(E,0)+x
                out.append([co.get(E,0) for E in ee])
        return ee,out
    P=(1,3,4,7)
    Pp=(2,9,16,35)
    E0,R0=cub_rows_ideal((P,Pp))
    ff=[int(max(E)==3) for E in E0]
    assert len({Q(b,a) for a,b in zip(P,Pp)})==4
    assert len(basis_rows(R0+[ff])[0])==len(basis_rows(R0)[0])+1
    Pp=(2,6,18,4)
    R0=tuple(Q(b,a) for a,b in zip(P,Pp))
    assert R0[0]==R0[1] and len(set(R0))==3
    t2=-Q(P[3])*(R0[3]-R0[0])/(P[2]*(R0[2]-R0[0]))
    assert t2==1
    diag=(P[0],P[1],P[2]*t2+P[3])
    assert all(diag) and diag[2]==P[3]*(R0[2]-R0[3])/(R0[2]-R0[0])
    E1,R1=cub_rows_ideal((diag,))
    for tt in (-1,1):
        ff=[(tt**3+1 if E==(0,0,3) else int(max(E)==3)) for E in E1]
        assert len(basis_rows(R1+[ff])[0])==len(basis_rows(R1)[0])+1
    Pp=(2,6,8,35)
    assert len({Q(b,a) for a,b in zip(P,Pp)})==2
    E2,R2=cub_rows_ideal((P[:3],))
    ff=[int(max(E)==3) for E in E2]
    assert len(basis_rows(R2+[ff])[0])==len(basis_rows(R2)[0])+1
    sigP=(1,-3,4,-7)
    sigPP=(2,-6,20,-35)
    assert len({Q(b,a) for a,b in zip(sigP,sigPP)})==2
    assert -Q(sigP[1],sigP[0]) not in (0,1) and -Q(sigP[3],sigP[2]) not in (0,1)
    # With two signed repeated raw pairs, the forbidden common
    # infinity line is real and equal to (-a,a,-b,b).
    Pbad=(1,-1,4,-4)
    PPbad=(2,-2,20,-20)
    for l,r in ((1,3),(4,-7),(13,29)):
        X=(-l,l,-r,r)
        assert sum(t*x*x for t,x in zip(Pbad,X))==0
        assert sum(t*x*x for t,x in zip(PPbad,X))==0
        assert sum(x**3 for x in X)==0

    auth=inf=0
    for k in (0,2):
        P=(3,5,8,13)
        target=list(permutations(P))
        if k==0:
            top0=(1,9,19,14)
            bot0=(2,21,10,4)
            assert F(top0,k)==F(bot0,k)
            target0=[(top0,bot0)]
        else:
            target0=[]
        for P,Q0 in [(P,V0) for V0 in target if V0!=P]+target0:
            assert F(P,k)==F(Q0,k)
            delta=tuple(y-x for x,y in zip(P,Q0))
            AA=sum(d**3 for d in delta)
            BB=sum(x*d*d for x,d in zip(P,delta))
            CC=sum((3*x*x+k)*d for x,d in zip(P,delta))
            assert AA+3*BB+CC==0
            if AA:
                ll=Q(-AA-3*BB,AA)
                assert ll not in (0,1)
                assert 3*ll*BB+(ll+1)*CC==0
                assert F(tuple(x+ll*d for x,d in zip(P,delta)),k)==F(P,k)
                auth+=1
            else:
                assert BB and 3*BB+CC==0
                inf+=1
    print(dict(genuine_single_secantraw_finite=auth,
               genuine_higher_point_at_infinity=inf,
               independent_infinity_ratio_types_checked=4))


    # Common raw-origin shifts, including a true simultaneous missing
    # top coordinate at infinity. The free cube cannot cancel.
    shP=(3,5,8,13)
    shQ=(7,12,15,28)
    ww=tuple(v-shP[0] for v in shP)
    wwp=tuple(v-shQ[0] for v in shQ)
    assert ww==(0,2,5,10) and wwp==(0,5,8,21)
    sq=(Q(-25,9),Q(-8,9),Q(1))
    assert sum(a*t for a,t in zip(ww[1:],sq))==0
    assert sum(a*t for a,t in zip(wwp[1:],sq))==0
    B=(3,5,8,10)
    bb=Q(-13,2)
    assert B[0]+B[3]==B[1]+B[2]
    assert B[0]+bb==-(B[3]+bb) and B[1]+bb==-(B[2]+bb)
    assert 3*shQ[0]*sum((x-shP[0])**2 for x in shP)>0
    print(dict(shifted_top_common_zero_coordinate_checks=2,
               explicit_shifted_opposite_pair_guard=1))


    # A common observed target with twelve PROPER actual equal-score
    # target triples. The two different raw sums keep all five features
    # active, while the exact original cubic score is unchanged.
    def qrank(rows):
        rows = [list(map(Q,row)) for row in rows]
        rr = 0
        for j in range(len(rows[0]) if rows else 0):
            k = next((k for k in range(rr,len(rows)) if rows[k][j]),None)
            if k is None:
                continue
            rows[rr],rows[k] = rows[k],rows[rr]
            pivot = rows[rr][j]
            for k in range(rr+1,len(rows)):
                t = rows[k][j]/pivot
                if t:
                    rows[k] = [a-t*b for a,b in zip(rows[k],rows[rr])]
            rr += 1
        return rr

    def qdet(rows):
        rows = [list(map(Q,row)) for row in rows]
        d = Q(1)
        for j in range(len(rows)):
            k = next((k for k in range(j,len(rows)) if rows[k][j]),None)
            if k is None:
                return 0
            if k != j:
                rows[j],rows[k] = rows[k],rows[j]
                d = -d
            pivot = rows[j][j]
            d *= pivot
            for k in range(j+1,len(rows)):
                t = rows[k][j]/pivot
                rows[k] = [a-t*b for a,b in zip(rows[k],rows[j])]
        assert d.denominator == 1
        return d.numerator

    def choose_minor(rows):
        for cols in combinations(range(len(rows[0])),len(rows)):
            dd = qdet([[row[j] for j in cols] for row in rows])
            if dd:
                return dd
        raise AssertionError('independent rows did not yield a pivot minor')

    def late_features(P, Y):
        return (1,*Y,sum(x*y*y for x,y in zip(P,Y)))

    late_P=(167,1,436,12)
    late_w=10
    late_Y=sorted(set(permutations((9,228,423))) |
                  set(permutations((9,255,414))))
    assert len(late_Y)==12
    assert all(F(late_P,0)==F((*Y,late_w),0)
               and len(set((*late_P,*Y,late_w))) == 8 for Y in late_Y)
    eval_rows = [late_features(late_P,Y) for Y in late_Y]
    assert qrank(eval_rows)==5

    # A false exact modular alias: every target obeys the SAME quadratic
    # primitive row modulo 2, but no single true rational section can
    # contain the whole set. Its fixed nonzero minor is divisible by 2.
    parity = [sum(x*(y*y-y) for x,y in zip(late_P,Y)) for Y in late_Y]
    assert {v%2 for v in parity}=={0}
    d_bad=choose_minor(list(zip(*eval_rows)))
    assert d_bad%2==0

    # A pivot may be a nonunit even on genuine lifts; rationally omitting
    # a dependent feature does not justify suppressing its denominator.
    y,yprime=(228,9,423),(255,9,414)
    assert y in late_Y and yprime in late_Y
    assert y[0]%27==yprime[0]%27 and y[2]%27!=yprime[2]%27
    assert Q(yprime[2]-y[2],yprime[0]-y[0])==-Q(1,3)

    # The measured small integer rows (not artificial prime aliases)
    # actually gain rank as varying modular representatives wrap.
    # Use each prime only once, with mixed depths.
    arc_rows=[]
    for pp,hh in ((19,2),(17,2),(13,2),(11,3),(7,3),(5,3),(3,4),(2,7)):
        qq=pp**hh
        b=(qq//3,qq//2+2,qq//7+3,pp*pp+1)
        raw = [(v[4]+sum(x*y for x,y in zip(b,v)))%qq for v in eval_rows]
        circle=sorted(set(raw))
        gap,begin=max(((v-u)%qq or qq,v)
                      for u,v in zip(circle,circle[1:]+circle[:1]))
        width=qq-gap
        short=[(x-begin)%qq-width//2 for x in raw]
        assert max(short)-min(short)==width<qq
        assert max(map(abs,short))<qq/2
        assert all((t-x+begin+width//2)%qq==0 for t,x in zip(short,raw))
        arc_rows.append((qq,short))

    for which in (range(len(late_Y)),
                  [j for j,Y in enumerate(late_Y) if sum(Y)==660]):
        vv=[tuple(row[j] for j in which) for row in zip(*eval_rows)]
        base=[]
        for row in vv:
            if qrank(base+[row])>len(base):
                base.append(row)
        d0=choose_minor(base)
        selected=[]
        all_rows=base[:]
        modulus_product=1
        for qq,row in arc_rows:
            rr=[row[j] for j in which]
            if qrank(all_rows+[rr])>len(all_rows):
                all_rows.append(rr)
                selected.append(qq)
                modulus_product*=qq
        assert selected
        det=choose_minor(all_rows)
        assert (det*d0)%modulus_product==0
        print(dict(actual_late_arc_targets=len(tuple(which)),feature_rank=len(base),
                   independent_short_rows=len(selected),selected_primepowers=selected,
                   determinant_full_depth_verified=True))
    print(dict(false_exact_rational_alias_parity=1,bad_nonunit_pivot=27,
               original_all_eight_distinct=True))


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
