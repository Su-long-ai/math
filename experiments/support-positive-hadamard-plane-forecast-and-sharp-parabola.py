#!/usr/bin/env python3
"""Exact positive cubic/Hadamard plane identities and a sharp real parabola."""
from itertools import combinations, product
from fractions import Fraction
from random import Random

def cf(x,k):
    return x*x*x+k*x

def had(z):
    x,y,u,v=z
    return x+y+u+v, x+y-u-v, x-y+u-v, x-y-u+v

def fromhad(S,h):
    u,v,w=h
    return tuple(Fraction(x,4) for x in (S+u+v+w,S+u-v-w,S-u+v-w,S-u-v+w))

def cross(a,b):
    return tuple(a[i-2]*b[i-1]-a[i-1]*b[i-2] for i in range(3))

def dot(a,b): return sum(x*y for x,y in zip(a,b))

def had_score(S,h,k):
    return S**3+3*S*sum(x*x for x in h)+6*h[0]*h[1]*h[2]+16*k*S

def general():
    rng=Random(1860377)
    checks=zero=0
    for k in (0,-7,13):
        A=[rng.randint(15,4000) for _ in range(42)]
        for z in combinations(A,4):
            S,*h=had(z)
            H=sum(cf(x,k) for x in z)
            assert all(x>0 for x in fromhad(S,h))
            assert tuple(z)==fromhad(S,h)
            R=16*H-S**3-16*k*S
            assert had_score(S,h,k)==16*H and R==3*S*sum(x*x for x in h)+6*h[0]*h[1]*h[2]
            s,t=z[0]+z[1],z[2]+z[3]
            j,l=z[0]-z[1],z[2]-z[3]
            assert 4*H==s**3+(3*j*j+4*k)*s+t**3+(3*l*l+4*k)*t
            assert j*j-l*l==h[1]*h[2]
            checks+=1
    for k in (0,-7,13):
        for _ in range(1000):
            z=tuple(rng.randrange(10,2000) for _ in range(4))
            S,*h=had(z)
            a=tuple(rng.randrange(-20,21) for _ in range(3))
            b=tuple(rng.randrange(-20,21) for _ in range(3))
            d=cross(a,b)
            if not any(d): continue
            q=next(i for i in range(3) if d[i])
            A,B=dot(a,h)+11,dot(b,h)-3
            assert dot(a,d)==dot(b,d)==0
            D=tuple(Fraction(v,d[q]) for v in d)  # true free coordinate q
            c=tuple(v-D_i*h[q] for v,D_i in zip(h,D))
            assert c[q]==0
            for t in (h[q],h[q]+1,h[q]-10):
                Hnew=tuple(x+t*y for x,y in zip(c,D))
                assert dot(a,Hnew)+11==A and dot(b,Hnew)-3==B
                assert had_score(S,Hnew,k)==16*sum(cf(z1,k) for z1 in fromhad(S,Hnew))
            g=3*dot(D,D); l=6*D[0]*D[1]*D[2]
            assert -4*g**3-27*l*l<0
            zero+=1
    z=(1,2,4,8)
    S,*h=had(z)
    assert S==15 and h==[-9,-5,3]
    mutated=[]
    for i in range(3):
        j,k=[x for x in range(3) if x!=i]
        w=Fraction(-2*h[j]*h[k],S)-h[i]
        H2=list(h); H2[i]=w
        assert abs(w)>abs(h[i]) and had_score(S,H2,0)==had_score(S,h,0)
        mutated.append(w)
    assert mutated==[11,Fraction(43,5),-9] and min(fromhad(S,(h[0],h[1],mutated[2])))<0
    print('TRUE HADAMARD',dict(raw_identities=checks,mixed_planes=zero,
                                   physical_markoff_mutations=[str(x) for x in mutated]),flush=True)

def parabola(N,K):
    assert N%5==0
    rows=[]
    for t in range((26*N+99)//100,28*N//100+1):
        u,w=13*(N*N)//5-10*t*t,5*N*t
        z=(u+w,u-w,2*N*N-u,3*N*N-u)
        assert min(z)>0 and len(set(z))==4
        assert sum(z)==5*N*N and z[2]-z[3]==-N*N
        H=35*N**6+5*K*N*N
        assert sum(cf(x,K) for x in z)==H
        for du,dw in [(0,0),(1,-3),(-2,5)]:
            U,W=u+du,w+dw
            zz=(U+W,U-W,2*N*N-U,3*N*N-U)
            assert sum(cf(x,K) for x in zz)-H==3*U*(2*W*W+5*N*N*U-13*N**4)
        rows.append(z)
    roots={x for z in rows for x in z}
    assert len(roots)==4*len(rows)
    assert min(roots)>0
    # Both readouts are actually attained, with the same nonzero product.
    assert len({sum(row)*(row[2]-row[3]) for row in rows})==1
    print('PARABOLA SHARP',dict(N=N,kappa=K,n=len(roots),M=max(roots),real_rows=len(rows),
                         square_root_M_ratio=round(len(rows)/(max(roots)**0.5),7),
                         actual_level=35*N**6+5*K*N*N),flush=True)


def four_active_parabola(N,K):
    S,H=30*N*N,8190*N**6+30*K*N*N
    rows=[]
    for t in range((190*N+99)//100,192*N//100+1):
        dy,w=t*t-17*N*N,N*t
        z=(16*N*N+dy+w,16*N*N+dy-w,-N*N-dy+4*w,-N*N-dy-4*w)
        assert min(z)>0 and len(set(z))==4
        assert sum(z)==S and sum(cf(x,K) for x in z)==H
        for du,dw in [(0,0),(1,-3),(-2,5)]:
            U,W=dy+du,w+dw
            zz=(16*N*N+U+W,16*N*N+U-W,-N*N-U+4*W,-N*N-U-4*W)
            assert sum(cf(x,K) for x in zz)-H==6*U*(-15*W**2+15*N*N*U+255*N**4)
        twoU=32*N*N
        assert twoU**2-(z[2]+z[3])*twoU-(z[2]-z[3])**2==0
        twoV=S-twoU
        assert (twoU**3+twoV**3)+4*K*S==4*H
        required_diff_sq=(4*H-S**3-4*K*S)//(3*S)
        assert required_diff_sq==64*N**4
        assert all((x-y)**2!=required_diff_sq for x,y in combinations(z,2))
        rows.append(z)
    roots={x for row in rows for x in row}
    assert len(roots)==4*len(rows)
    print('FOUR ACTIVE CONSTANT TOTAL',dict(N=N,kappa=K,n=len(roots),M=max(roots),real_rows=len(rows),S=S,H=H,
          monic_recovery=len(rows),not_in_two_active_union=len(rows)),flush=True)


def nonconstant_paired_parabola(N):
    D=(19,-19,-143,143)
    U=(1,12,-9,-10)
    C=(20449,20449,-361,-361)
    AA=sum(x*d*d for x,d in zip(U,D))
    BB=sum(c*x*x for c,x in zip(C,U))
    CC=2*sum(c*x*d for c,x,d in zip(C,U,D))
    EE=sum(c*c*x for c,x in zip(C,U))
    assert (AA,BB,CC)==(-383838,2899764,-8444436)
    assert sum(x**3 for x in U)==sum(d**3 for d in D)==0
    assert sum(x*x*d for x,d in zip(U,D))==0
    assert sum(c*d*d for c,d in zip(C,D))==sum(c*c*d for c,d in zip(C,D))==0
    L=BB*N*N
    H=sum((L*c)**3 for c in C)
    rows=[]
    kept=[]
    plane_labels=set()
    a,b=D[0],D[2]
    for t in range((-571*N+9)//10,-569*N//10+1):
        w=BB*N*t
        y=-(AA*t*t+CC*t*N+EE*N*N)
        z=tuple(L*c+y*x+w*d for c,x,d in zip(C,U,D))
        assert min(z)>0 and len(set(z))==4
        assert sum(x**3 for x in z)==H
        for dy,dw in [(0,0),(1,-3),(-2,5)]:
            U0,W0=y+dy,w+dw
            zz=tuple(L*c+U0*x+W0*d for c,x,d in zip(C,U,D))
            assert sum(x**3 for x in zz)-H==3*U0*(AA*W0**2+L*BB*U0+L*CC*W0+L*L*EE)
        P,Q=Fraction(z[0]+z[1],2),Fraction(z[2]+z[3],2)
        J,K=Fraction(z[0]-z[1],2),Fraction(z[2]-z[3],2)
        p,q=P-L*C[0],Q-L*C[2]
        W=b*J-a*K
        rho=-p/q
        Y=rho*W/q
        assert q>0 and 0<rho<=1
        assert 3*p*q*W**2+(a*a*p+b*b*q)*(p**3+q**3)==0
        assert 3*Y**2==rho*(b*b-a*a*rho)*(1-rho**3)
        assert sum(z)==L*sum(C)+y*sum(U)
        plane_labels.add((rho,Y))
        rows.append(z)
        if (4*H)%sum(z): kept.append(z)
    assert len({sum(z) for z in rows})==len(rows)
    assert len(plane_labels)==1
    roots={x for row in kept for x in row}
    assert len(roots)==4*len(kept) and len(kept)>len(rows)//2
    print('NONCONSTANT PAIRED PARABOLA',dict(N=N,n=len(roots),M=max(roots),H=H,
          real_rows=len(rows),distinct_S=len(rows),outside_every_old_constant_total_plane=len(kept),
          actual_genus_two_label=tuple(map(str,next(iter(plane_labels))))),flush=True)


def unpaired_nonpure_envelope():
    D=(3,-323,414,-334)
    U=(1,-1,2,-2)
    assert sum(d**3 for d in D)==sum(x**3 for x in U)==sum(d*x*x for d,x in zip(D,U))==0
    assert all(sum(D[i]**3 for i in I) for k in (1,2,3) for I in combinations(range(4),k))
    AA=sum(d*d*x for d,x in zip(D,U))
    assert AA==15360
    V=(32,1,1,1)
    VV=AA*sum(x*v*v for x,v in zip(U,V))-sum(d*d*v for d,v in zip(D,V))*sum(x*x*v for x,v in zip(U,V))
    GV=AA*sum(x*x*v for x,v in zip(U,V))
    assert (VV,GV)==(-177049,629760)
    proto=tuple(GV*v-VV*x for v,x in zip(V,U))
    Z=tuple(80*AA*p for p in proto)
    y=80*sum(d*d*p for p,d in zip(proto,D))
    C=tuple(z-y*x for z,x in zip(Z,U))
    assert min(Z)>0 and len(set(Z))==4
    kappa=sum(c*c*d for c,d in zip(C,D))//80
    assert kappa and sum(C)%80==0
    H=sum(cf(c,kappa) for c in C)
    assert H
    assert sum(cf(z,kappa) for z in Z)==H
    assert sum(c*d*d for c,d in zip(C,D))==0
    assert 3*sum(c*c*d for c,d in zip(C,D))+kappa*sum(D)==0
    CZ=tuple(z-c for z,c in zip(Z,C))
    A=sum(d*d*z for d,z in zip(D,CZ))
    B=sum(d*z*z for d,z in zip(D,CZ))
    P=sum(z**3 for z in CZ)
    R=tuple(2*A*z-B*d for z,d in zip(CZ,D))
    assert 3*B*B==4*A*P and A>0 and sum(c*r*r for c,r in zip(C,R))>0
    K=sum(c*x*x for c,x in zip(C,U))
    L=2*sum(c*d*x for c,d,x in zip(C,D,U))
    E=sum(c*c*x for c,x in zip(C,U))
    for s,w in ((0,0),(0,23),(y,0),(y+1,4),(y-3,-10)):
        Z1=tuple(c+s*x+w*d for c,x,d in zip(C,U,D))
        assert sum(cf(z,kappa) for z in Z1)-H==3*s*(AA*w*w+L*w+E+K*s)

    w1=-Fraction(C[0]+C[1],D[0]+D[1])
    w2=-Fraction(C[2]+C[3],D[2]+D[3])
    X=tuple(c+w1*d for c,d in zip(C,D))
    Y=tuple(c+w2*d for c,d in zip(C,D))
    assert w1!=w2 and X[0]==-X[1] and Y[2]==-Y[3]
    p,u,v=X[0],X[2],X[3]
    r,s,q=Y[0],Y[1],Y[2]
    a,b=r+s,u+v
    assert a and b and cf(u,kappa)+cf(v,kappa)==cf(r,kappa)+cf(s,kappa)==H
    assert 3*(a*p*p+(u*u-v*v)*q)==3*H-kappa*(a+2*b)
    assert 3*((r*r-s*s)*p+b*q*q)==3*H-kappa*(b+2*a)
    print('UNPAIRED NONPURE ENVELOPE',dict(D=D,U=U,kappa=kappa,H=H,true_roots=Z,
          discriminant_zero=3*B*B-4*A*P,positive_open=(A>0,K>0)),flush=True)


def nonpure_fano_counts():
    levels=0; fibers=0; degenerate=[0,0]
    for p in (5,7,11,13,17,19,23):
        sq={x*x%p for x in range(1,p)}
        chi=lambda x: 0 if x%p==0 else (1 if x%p in sq else -1)
        pair0=[sum((x**3+y**3)%p==a for x in range(p) for y in range(p)) for a in range(p)]
        infinity=(sum(pair0[a]*pair0[-a%p] for a in range(p))-1)//(p-1)
        for k,H in [(-7,1),(-7,2),(-3,7),(1,1),(2,3),(5,4),(13,11)]:
            if not (H*(27*H**2+16*k**3)*(27*H**2+64*k**3)*k)%p:
                continue
            h=[(1+16*k*t*t-16*H*t**3)%p for t in range(p)]
            counts=[]
            for h0 in h:
                size=sum((36*a*b*c-(h0+3*(a+b+c))**2)%p==0
                         for a in range(p) for b in range(p) for c in range(p))
                assert size==p*p+1+p*chi(h0*(h0+3))
                counts.append(size)
                degenerate[0]+=h0==0
                degenerate[1]+=h0==(-3)%p
                fibers+=1
            Y=sum(counts)+(p-1)**2+3*p
            C=2+sum(1+chi(h0*(h0+3)) for h0 in h)
            E=1+sum(1+chi(x**3-12*k*x*x-432*H**2) for x in range(p))
            thC,thE=p+1-C,p+1-E
            assert Y==p**3+p*p+p+1-p*thC
            pair=[0]*p
            for x in range(p):
                for y in range(p): pair[(cf(x,k)+cf(y,k))%p]+=1
            X=infinity+sum(pair[a]*pair[(H-a)%p] for a in range(p))
            assert X==p**3+p*p+p+1-p*(3*thE+thC)
            levels+=1
    assert levels>15 and min(degenerate)>0
    print('NONPURE FANO V4 COUNTS',dict(distinct_good_levels=levels,full_affine_fibers=fibers,
          double_line_cases_h_eq_0=degenerate[0],h_eq_minus_3=degenerate[1]), flush=True)



def interior_E35_centres():
    def add_E(P,Q):
        if P is None: return Q
        if Q is None: return P
        x,y=P
        u,v=Q
        if x==u:
            if y+v==0: return None
            m=3*x*x/(2*y)
        else: m=(v-y)/(u-x)
        xx=m*m-x-u
        yy=m*(x-xx)-y
        assert yy*yy==xx**3-529200
        return xx,yy
    base=(Fraction(84),Fraction(-252))
    R=None
    for i in range(1,121):
        R=add_E(R,base)
        if R is None: continue
        x,y=R
        ss=420/x
        dif=ss*y/1260
        c,d=(ss+dif)/2,(ss-dif)/2
        assert c**3+d**3==35
        if 2<c<3 and 2<d<3 and ss!=5:
            return i,c,d
    raise AssertionError('no interior rational centre found')

def repeated_readout_resonance():
    checks=[]
    for k,d in ((0,6),(74,8)):
        x,y,z=5,3,4
        s=y+z
        j=y-z
        lam=Fraction(x-d,s)
        H=sum(cf(w,k) for w in (x,y,z))
        assert H==cf(d,k)
        A=4*lam**3+1
        assert A!=0
        assert A*s*s+3*j*j+12*d*lam*lam*s+12*d*d*lam+4*k*(lam+1)==0
        checks.append(dict(kappa=k,raw=(x,y,z),centre=d,lambda_=str(lam),leading=str(A)))
        lam=Fraction(1,2)
        d=Fraction(x)-lam*s
        assert H!=cf(d,k)
        assert H-cf(d,k)==s*((lam**3+1)*s*s+3*d*lam*lam*s+3*d*d*lam-3*y*z+k*(lam+1))
    print('REPEATED READOUT EXACT RESONANCE',checks,flush=True)

def nonparabolic_presentations(N):
    from math import isqrt
    assert N%5==0
    H=35*N**6
    lines=((Fraction(2*N*N),Fraction(3*N*N)),(Fraction(-124*N*N,19),Fraction(129*N*N,19)))
    ix,ic,id=interior_E35_centres()
    interior_line=(ic*N*N,id*N*N)
    assert all(c**3+d**3==H for c,d in lines+(interior_line,))
    interior_other=set()
    interior_squares=0
    num=0; ell=set(); hyp=set(); forced_split=set(); split=0; mixed=0
    for t in range((26*N+99)//100,28*N//100+1):
        q,w=13*N*N//5-10*t*t,5*N*t
        old=(q+w,q-w,2*N*N-q,3*N*N-q)
        for kind,z,(c,d) in (('P',old,lines[0]),('E',old,lines[1]),('S',old,lines[0][::-1]),('H',old[2:]+old[:2],lines[0]),('G',old[2:]+old[:2],interior_line)):
            assert min(z)>0 and len(set(z))==4 and sum(x**3 for x in z)==H
            A=z[0]+z[1]
            B=z[0]**2-z[1]**2
            P=z[0]**3+z[1]**3+(z[2]-c)**3+(z[3]-d)**3
            disc=3*B*B-4*A*P
            assert disc==-A*(A**3+4*((z[2]-c)**3+(z[3]-d)**3))
            assert 3*B!=0
            if kind=='P':
                assert disc==0
            elif kind=='E':
                assert disc<0
                ell.add(((z[2]-c)/A,(z[3]-d)/A))
            else:
                assert disc>0
                standard_disc=3*disc
                is_square=(isqrt(standard_disc.numerator)**2==standard_disc.numerator and
                           isqrt(standard_disc.denominator)**2==standard_disc.denominator)
                if kind=='S':
                    assert is_square and standard_disc==(3*A*((z[2]-c)-(z[3]-d)))**2
                    forced_split.add(((z[2]-c)/A,(z[3]-d)/A))
                elif kind=='G':
                    interior_other.add(((z[2]-c)/A,(z[3]-d)/A))
                    interior_squares+=is_square
                else:
                    hyp.add(((z[2]-c)/A,(z[3]-d)/A))
                    split+=is_square
        # The same unmodified true rows also verify both signed-triple factorizations.
        for k in (0,-7,13):
            x,y,z=old[:3]
            s=y+z
            delta=x-s
            h=sum(cf(a,k) for a in (x,y,z))
            assert h-cf(delta,k)==s*(2*s*s+3*delta*s+3*delta*delta-3*y*z+2*k)
            s0=x+y+z
            assert s0**3+k*s0-h==3*(x+y)*(y+z)*(z+x)
            mixed+=1
        num+=1
    assert len(ell)*2>=num and len(hyp)*2>=num and len(forced_split)*2>=num
    print('SAME ROW FIVE PRESENTATIONS',dict(N=N,original_rows=num,ellipse_planes=len(ell),forced_split_planes=len(forced_split),
          alternative_hyperbola_planes=len(hyp),alternative_split=split,alternative_nonsplit=num-split,
          interior_centre_multiple=ix,interior_hyperbola_planes=len(interior_other),interior_split=interior_squares,
          interior_nonsplit=num-interior_squares,exact_triple_factorizations=mixed),flush=True)


def shared_plane_nonpure():
    from math import gcd,isqrt
    rows=[]
    for q in (5,11,17):
        e=2*q-1
        E3=1+e**3
        ac=q**3-4*E3
        got=None
        for s in range(8*q+1,36*q+160):
            if gcd(s,q)!=1: continue
            t=s-q
            for b in range(5,37):
                for c in range(6,49):
                    if (b**3+c**3)%q==0: continue
                    nn=3*q*q*(b*b+e*c*c)+3*q*(b+e*e*c)*s+E3*s*s
                    if nn%q**3: continue
                    Knum=ac*(2*s-q)+12*q*(b+e*e*c)+12*s*E3
                    if Knum%(3*q*q): continue
                    KK=Knum//(3*q*q)
                    if KK<=0: continue
                    for dd in range(1,isqrt(KK)+1):
                        if KK%dd: continue
                        ee=KK//dd
                        if (ee-dd)%2: continue
                        j,jj=(ee-dd)//2,(ee+dd)//2
                        if j%2!=s%2 or jj%2!=t%2 or j>=s or jj>=t: continue
                        X=((s+j)//2,(s-j)//2,b,c)
                        Y=((t+jj)//2,(t-jj)//2,b+1,c+e)
                        if min(X+Y)<=0 or len(set(X+Y))!=8: continue
                        k=(s*s+3*j*j)//4-nn//q**3
                        if not k: continue
                        C=(Fraction(b)+Fraction(s,q),Fraction(c)+Fraction(e*s,q))
                        H=sum(cf(z,k) for z in X)
                        if not H: continue
                        assert H==sum(cf(z,k) for z in Y)==sum(cf(z,k) for z in C)
                        assert C[0].denominator==C[1].denominator==q
                        assert (Fraction(X[2])-C[0])/s==(Fraction(Y[2])-C[0])/t
                        assert (Fraction(X[3])-C[1])/s==(Fraction(Y[3])-C[1])/t
                        D1=(3*b*b+k)+e*(3*c*c+k)
                        D2=3*(b+e*e*c)
                        assert E3%q==0 and D2%q and (3*(b**3+c**3))%q
                        assert ((E3//q)*s*s+D2*s+D1*q)%q**2==0
                        assert sum((((E3//q)*S*S+D2*S+D1*q)%q**2==0) for S in range(1,q*q) if S%q)==1
                        assert sum((3*(b+e*e*c)+2*(E3//q)*i)%q==0 for i in [s])==0
                        assert j and jj and ac!=0
                        got=dict(q=q,kappa=k,H=H,listings=(X,Y),centre=tuple(map(str,C)),
                                 q_squares=q*q,S_mod_q_square=s%(q*q),j_gap_square_shift=KK)
                        break
                    if got: break
                if got: break
            if got: break
        assert got, q
        rows.append(got)
    print('SHARED NONPURE TWO ACTIVE CONIC',rows,flush=True)


def shared_plane_positive_kappa():
    from math import gcd,isqrt
    rows=[]
    for q in (5,11,17):
        e1,e2=2*q+1,-3*q-1
        E3=e1**3+e2**3
        ac=q**3-4*E3
        got=None
        for s in range(40*q+1,120*q+160):
            if gcd(s,q)!=1: continue
            t=s-q
            for b in range(2*s,2*s+q*q+40):
                for c in range(3*q+10,3*q+40):
                    if (b**3+c**3)%q==0: continue
                    nn=3*q*q*(e1*b*b+e2*c*c)+3*q*(e1*e1*b+e2*e2*c)*s+E3*s*s
                    if nn%q**3: continue
                    Knum=ac*(2*s-q)+12*q*(e1*e1*b+e2*e2*c)+12*s*E3
                    if Knum%(3*q*q): continue
                    KK=Knum//(3*q*q)
                    if KK<=0: continue
                    for dd in range(1,isqrt(KK)+1):
                        if KK%dd: continue
                        ee=KK//dd
                        if (ee-dd)%2: continue
                        j,jj=(ee-dd)//2,(ee+dd)//2
                        if j%2!=s%2 or jj%2!=t%2 or j>=s or jj>=t: continue
                        X=((s+j)//2,(s-j)//2,b,c)
                        Y=((t+jj)//2,(t-jj)//2,b+e1,c+e2)
                        if min(X+Y)<=0 or len(set(X+Y))!=8: continue
                        k0=nn//q**3-(s*s+3*j*j)//4
                        if k0%2 or k0<=0: continue
                        k=k0//2
                        C=(Fraction(b)+Fraction(e1*s,q),Fraction(c)+Fraction(e2*s,q))
                        H=sum(cf(z,k) for z in X)
                        assert H>0 and H==sum(cf(z,k) for z in Y)==sum(cf(z,k) for z in C)
                        assert C[0].denominator==C[1].denominator==q
                        assert (Fraction(X[2])-C[0])/s==(Fraction(Y[2])-C[0])/t
                        assert (Fraction(X[3])-C[1])/s==(Fraction(Y[3])-C[1])/t
                        D1=(3*b*b+k)*e1+(3*c*c+k)*e2
                        D2=3*(b*e1**2+c*e2**2)
                        assert E3%q==0 and D2%q and (3*(b**3+c**3))%q
                        assert ((E3//q)*s*s+D2*s+D1*q)%q**2==0
                        assert sum((((E3//q)*S*S+D2*S+D1*q)%q**2==0) for S in range(1,q*q) if S%q)==1
                        assert j and jj and ac>0
                        got=dict(q=q,kappa=k,H=H,listings=(X,Y),centre=tuple(map(str,C)),
                                 q_squares=q*q,S_mod_q_square=s%(q*q),residual_type="ellipse")
                        break
                    if got: break
                if got: break
            if got: break
        assert got, q
        rows.append(got)
    print('SHARED MONOTONE-POSITIVE NONPURE TWO ACTIVE CONIC',rows,flush=True)


def original_gap_matching_receivers():
    from itertools import permutations
    N=500
    def quartet(t):
        q,w=13*N*N//5-10*t*t,5*N*t
        return (q+w,q-w,2*N*N-q,3*N*N-q)
    X,Y0=quartet(131),quartet(139)
    assert min(X+Y0)>0 and len(set(X+Y0))==8
    methods=0
    edges=0
    nonzero=0
    changes=0
    Jvalues=set()
    for k in (0,-7,13):
        assert sum(cf(x,k) for x in X)==sum(cf(y,k) for y in Y0)
        for Y in permutations(Y0):
            d=tuple(x-y for x,y in zip(X,Y))
            m=tuple(x+y for x,y in zip(X,Y))
            JJ=sum(x**3 for x in d)
            Jvalues.add(JJ)
            assert JJ+3*sum(x*y*y for x,y in zip(d,m))+4*k*sum(d)==0
            methods+=1
            for i,j in combinations(range(4),2):
                Y1=list(Y)
                Y1[i],Y1[j]=Y[j],Y[i]
                Delta=JJ-sum((x-y)**3 for x,y in zip(X,Y1))
                assert Delta==-3*(X[i]-X[j])*(Y[i]-Y[j])*(X[i]+X[j]-Y[i]-Y[j])
                nonzero+=Delta!=0
                edges+=1
            # For two disjoint marked swaps, check the exact degree-two score variation
            # on the second four-root block, with the first kept completely fixed.
            C0=X[2]+X[3]-Y[2]-Y[3]
            if C0 and X[0]+X[1]-Y[0]-Y[1]:
                for t in (-11,0,31):
                    val=sum(cf(x+t,k) for x in X[2:])-sum(cf(y+t,k) for y in Y[2:])
                    base=sum(cf(x,k) for x in X[2:])-sum(cf(y,k) for y in Y[2:])
                    coeff=3*(sum(x*x for x in X[2:])-sum(y*y for y in Y[2:]))
                    assert val==base+coeff*t+3*C0*t*t
                    changes+=1
    assert methods==72 and edges==432 and nonzero>0 and changes>0
    print('ORIGINAL GAP-CUBE MATCHINGS',dict(exact_conservation_cases=methods,transposition_edges=edges,
          nonzero_transposition_edges=nonzero,two_block_exact_quadratic_checks=changes,
          number_actual_J_labels=len(Jvalues),has_zero_matching=0 in Jvalues,min_abs_J=min(map(abs,Jvalues))),flush=True)


def common_plane_no_line_obstruction():
    from itertools import permutations
    primes=(2,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67)
    primes=tuple(p for p in primes if 35%p)
    triples={p:[(1,a,b) for a in range(p) for b in range(p)]+[(0,1,b) for b in range(p)]+[(0,0,1)]
             for p in primes}
    def no_direction(P,p):
        if any(x.denominator%p==0 for x in P): return False
        coords=tuple(x.numerator*pow(x.denominator,-1,p)%p for x in P)
        assert sum(x**3 for x in coords)%p==35%p
        k=next(i for i,x in enumerate(coords) if x)
        I=[i for i in range(4) if i!=k]
        inv=pow(coords[k]**2,-1,p)
        qi=[coords[i] for i in I]
        for a,b,c in triples[p]:
            d=-(qi[0]**2*a+qi[1]**2*b+qi[2]**2*c)*inv%p
            if (qi[0]*a*a+qi[1]*b*b+qi[2]*c*c+coords[k]*d*d)%p: continue
            if (a**3+b**3+c**3+d**3)%p==0: return False
        return True
    def quartet(c,d,w):
        u=(c*c+d*d-2*w*w)/(c+d)
        return (u+w,u-w,c-u,d-u)
    def third(X,Y):
        D=tuple(y-x for x,y in zip(X,Y))
        cubic=sum(d**3 for d in D)
        if cubic==0: return None
        t3=3*sum(x*x*d for x,d in zip(X,D))/cubic
        assert t3 not in (0,1)
        P=tuple(x+t3*d for x,d in zip(X,D))
        assert sum(x**3 for x in P)==35
        return P
    ix,c,d=interior_E35_centres()
    found=None
    tries=0
    for i in range(130,141):
        X=quartet(Fraction(2),Fraction(3),Fraction(i,100))
        for j in range(7,16):
            Y0=quartet(c,d,Fraction(j,10))
            if not min(X+Y0)>0 or len(set(X+Y0))!=8: continue
            assert sum(x**3 for x in X)==sum(y**3 for y in Y0)==35 and sum(X)!=sum(Y0)
            cert=[]
            tries+=1
            for Y in permutations(Y0):
                P=third(X,Y)
                if P is None: break
                q=next((p for p in primes if no_direction(P,p)),None)
                if q is None: break
                cert.append(q)
            if len(cert)==24:
                found=(i,j,tuple(cert))
                break
        if found is not None: break
    assert found is not None, tries
    print('NO COMMON RATIONAL LINE ACROSS ANY FULL MATCHING',
          dict(interior_centre_multiple=ix,parameters=found[:2],permutation_obstruction_primes=found[2],
               tried_private_two_quartet_pairs=tries),flush=True)


def markoff_raw_denominator_and_pell():
    from itertools import chain, product
    def signed_data(z,k=0):
        a,b,c,d=z[0],z[1],-z[2],-z[3]
        h=a+b+c+d
        t=sum(cf(x,k) for x in (a,b,c,d))
        U,V,W=a+b-c-d,a+c-b-d,a+d-b-c
        assert 16*(t-k*h)==h**3+3*h*(U*U+V*V+W*W)+6*U*V*W
        return h,t,U,V,W
    def val(x,p):
        if x==0: return 1000000
        z=0
        x=abs(x)
        while x%p==0:
            z+=1
            x//=p
        return z
    def vq(x,p): return val(x.numerator,p)-val(x.denominator,p)
    def mu(z): return sum(x*x for x in z)-z[0]*z[1]*z[2]
    lp=0; rpos=0; maxe=0
    for k in (0,13):
        for z in chain(product(range(1,15),repeat=4),((1,100,8,44),)):
            if len(set(z))<4: continue
            h,t,U,V,W=signed_data(z,k)
            if h==0 or t==0: continue
            for p in (5,7,11,13,17,19,23):
                e,r=val(h,p),val(t,p)
                if e<=r: continue
                w=(U,V,W)
                tr=tuple(Fraction(-2*x,h) for x in w)
                assert mu(tr)==(64*Fraction(t-k*h,h**3)-4)/3
                rs=tuple(-vq(x,p) for x in tr)
                assert sum(rs)==3*e-r and min(rs)>=e-r and max(rs)<=e
                for i in range(3):
                    j,l=[u for u in range(3) if u!=i]
                    nxt=tr[j]*tr[l]-tr[i]
                    assert -vq(nxt,p)==rs[j]+rs[l]>e
                lp+=1
                rpos+=r>0
                maxe=max(maxe,e)
    assert rpos and maxe>=2
    # One actual seed tests all reduced paths through eight mutations.
    tr=tuple(Fraction(-2*x,-7) for x in (13,1,-3))
    target=mu(tr)
    states=0
    def tree(z,last=-1,depth=0):
        nonlocal states
        if depth==8: return
        for i in range(3):
            if i==last: continue
            j,l=[u for u in range(3) if u!=i]
            copy=list(z)
            copy[i]=z[j]*z[l]-z[i]
            vals=[-vq(x,7) for x in copy]
            assert vals[i]>max(-vq(x,7) for x in z)
            assert vals[i]==vals[j]+vals[l] and mu(copy)==target
            states+=1
            tree(tuple(copy),i,depth+1)
    tree(tr)
    assert states==3*(2**8-1)
    # The fixed Pell conic yields disjoint genuine positive recut rows in this same hard cell.
    def times(A,B,mod=0):
        a,b=A
        c,d=B
        z=(a*c+120*b*d,a*d+b*c)
        return tuple(x%mod for x in z) if mod else z
    unit=(1,0)
    for step in range(1,300):
        unit=times(unit,(11,1))
        if (unit[0]%28,unit[1]%28)==(1,0): break
    else: raise AssertionError('unit order')
    assert unit[0]**2-120*unit[1]**2==1
    B,W=-46,-3
    roots=set()
    rows=[]
    score=lambda z:sum(x**3 for x in z[:2])-sum(x**3 for x in z[2:])
    for j in range(1,13):
        B,W=times((B,W),unit)
        assert B*B-120*W*W==1036 and (B+46)%28==0 and (W+3)%28==0
        assert (B-13*W)%7==0
        V=(B-13*W)//(-7)
        h,U=-7,13
        pp=(h+U+V+W,h+U-V-W,-h+U-V+W,-h+U+V-W)
        assert not any(x%4 for x in pp)
        z=tuple(x//4 for x in pp)
        assert z[0]<0<z[1] and z[2]<0<z[3]
        x=(z[1],-z[2],-z[0],z[3])
        assert min(x)>0 and len(set(x))==4 and not (roots & set(x))
        hh,tt,UU,VV,WW=signed_data(x,0)
        assert (hh,tt)==(-7,-271) and all(y%7 for y in (UU,VV,WW))
        assert sorted(map(abs,(UU,VV,WW)))==sorted(map(abs,(U,V,W)))
        roots.update(x)
        rows.append(x)
    assert len(roots)==48 and score(rows[0])==score(rows[-1])==-271
    print('TRUE MARKOFF RAW DENOMINATOR',dict(nonzero_bad_prime_real_fixtures=lp,positive_t_valuation=rpos,
          max_h_valuation=maxe,reduced_words=states,pell_order_mod_28=step,
          same_smooth_line_free_h_t=(-7,-271),distinct_positive_pell_rows=len(rows),all_private_roots=len(roots),
          max_raw_digits=len(str(max(roots)))),flush=True)


def markoff_recut_forecast_rank():
    from itertools import product
    mod=101
    def mul(a,b):
        c=[0]*(len(a)+len(b)-1)
        for i,x in enumerate(a):
            for j,y in enumerate(b):
                c[i+j]=(c[i+j]+x*y)%mod
        return c
    def pw(a,k):
        z=[1]
        for _ in range(k): z=mul(z,a)
        return z
    def rank(cols):
        nr=max(map(len,cols))
        mat=[[v[i] if i<len(v) else 0 for v in cols] for i in range(nr)]
        j=0
        for k in range(len(cols)):
            i=next((s for s in range(j,nr) if mat[s][k]),None)
            if i is None: continue
            mat[j],mat[i]=mat[i],mat[j]
            inv=pow(mat[j][k],-1,mod)
            mat[j]=[(x*inv)%mod for x in mat[j]]
            for i in range(j+1,nr):
                if mat[i][k]:
                    w=mat[i][k]
                    mat[i]=[(x-w*y)%mod for x,y in zip(mat[i],mat[j])]
            j+=1
        return j
    def actual_model(k,bounds,anchors=(10,11,12,4,7)):
        a,b,c,d,e=anchors
        t=cf(d,k)+cf(e,k)-cf(b,k)-cf(c,k)
        shifts=(0,b-a,c-a)
        ts=(t,t+cf(b,k)-cf(a,k),t+cf(c,k)-cf(a,k))
        assert len(set(shifts))==3 and all(ti%mod for ti in ts)
        cols=[]
        for ex in product(*(range(k+1) for k in bounds)):
            z=[1]
            for sh,ti,deg,j in zip(shifts,ts,bounds,ex):
                z=mul(z,pw([(ti-k*sh)%mod,-k%mod],j))
                z=mul(z,pw([sh%mod,1],3*(deg-j)))
            cols.append(z)
        return rank(cols)
    rows=[]
    for k in (0,1,2,-7,13):
        rr=[actual_model(k,b) for b in [(1,1,1),(2,1,1),(1,2,1),(1,1,2),(3,1,1)]]
        assert rr[0]==8
        assert rr[-1] <= (14 if k==0 else 15)
        rows.append((k,rr))
    assert rows[0][1][1:4]==[11,11,11]
    print('ACTUAL ADJACENT MARKOFF FORECAST MATRIX',dict(prime=mod,actual_five_anchors=(10,11,12,4,7),
          bounded_degrees=((1,1,1),(2,1,1),(1,2,1),(1,1,2),(3,1,1)),ranks=rows),flush=True)


def actual_five_markoff_kummer_receipt():
    # Search genuine pure octets; all five recuts share the same eight positive roots.
    # A private e=1 prime at each parameter suffices for every ell>3.
    from collections import defaultdict
    cap=58
    S=list(range(1,cap+1))
    ps=[p for p in range(5,4*cap+1) if all(p%d for d in range(2,int(p**.5)+1))]
    p1={h:[p for p in ps if h%p==0 and h%(p*p)] for h in range(1,4*cap+1)}
    C={a:a**3 for a in S}
    tbl=defaultdict(list)
    I=tuple(combinations(range(4),2))
    def subset_scores(A):
        return {sum(C[a] for a in sub) for k in range(5) for sub in combinations(A,k)}
    def norm_param(h,t): return Fraction(64*t-4*h**3,3*h**3)
    def pval(a,p):
        assert a
        n=0
        while a%p==0: n+=1; a//=p
        return n
    for A in combinations(S,4):
        H=sum(C[a] for a in A)
        for D in tbl[H]:
            if set(A)&set(D): continue
            if len(subset_scores(A)&subset_scores(D))!=2: continue
            for i,j in I:
                for u,v in I:
                    l=(A[i],A[j],-D[u],-D[v])
                    r=tuple(a for a in A if a not in l)+tuple(-x for x in D if -x not in l)
                    hh,tt=sum(l),sum(a**3 for a in l)
                    assert sum(r)==sum(A)-sum(D)-hh and sum(a**3 for a in r)==-tt
                    for a in l:
                        hs=(hh,)+tuple(hh+b-a for b in r)
                        if not all(h and p1[abs(h)] for h in hs): continue
                        ts=(tt,)+tuple(tt+b**3-a**3 for b in r)
                        Ns=[64*t-4*h**3 for h,t in zip(hs,ts)]
                        good=[next((p for p in p1[abs(h)] if t%p and all(j==k or hs[j]*Ns[j]%p
                                 for j in range(5))),0) for k,(h,t) in enumerate(zip(hs,ts))]
                        if not all(good): continue
                        mus=[norm_param(h,t) for h,t in zip(hs,ts)]
                        V=[[pval(z.numerator,p)-pval(z.denominator,p) for z in mus] for p in good]
                        assert V==[[-3 if j==i else 0 for j in range(5)] for i in range(5)]
                        assert len(set(good))==5
                        print('FIVE REAL MARKOFF KUMMER PORTS',dict(pure_positive_octet=(A,D),a=a,
                             ordered_signed_shore=l,opposite=r,shifts=hs,scores=ts,
                             private_primes=good,valuation_matrix=V),flush=True)
                        return
        tbl[H].append(A)
    raise AssertionError('no genuine five-port fixture under search cap')


def matching_power_probe_banks():
    from functools import lru_cache
    @lru_cache(None)
    def factors(n):
        ans={}
        p=2
        while p*p<=n:
            while n%p==0:
                ans[p]=ans.get(p,0)+1; n//=p
            p=3 if p==2 else p+2
        if n>1: ans[n]=1
        return ans
    def pval(z,p):
        return factors(abs(z.numerator)).get(p,0)-factors(z.denominator).get(p,0)
    for shift,kappa in ((0,0),(3,-154)):
        A=tuple(a+shift for a in (2,3,4,33))
        D=tuple(a+shift for a in (1,11,17,31))
        assert len(set(A+D))==8 and sum(cf(a,kappa) for a in A)==sum(cf(a,kappa) for a in D)
        marked=A[1]
        l=(A[0],marked,-D[2],-D[3])
        r=(A[2],A[3],-D[0],-D[1])
        recuts=(l,)+tuple((l[0],b,l[2],l[3]) for b in r)
        hs,ts=[],[]
        for z in recuts:
            h,U,V,W=had(z)
            t=sum(cf(x,kappa) for x in z)
            X,Y,Z=(Fraction(-2*u,h) for u in (U,V,W))
            mu=X*X+Y*Y+Z*Z-X*Y*Z
            assert mu==Fraction(64*(t-kappa*h)-4*h**3,3*h**3)
            assert h*h*mu+Fraction(64*kappa,3)==Fraction(4*(16*t-h**3),3*h)
            hs.append(h); ts.append(t)
        for k in (2,3,4):
            ell=3 if k==3 else 2
            def ports(B):
                ns=[(t-b*h**k,h) for b in B for h,t in zip(hs,ts)]
                if any(n==0 for n,h in ns): return None
                used=[]
                for i,(n,h) in enumerate(ns):
                    poss=[p for p,e in factors(abs(n)).items() if e%ell and p%ell and
                          all(p0%p for p0 in hs) and all(i==j or m%p for j,(m,g) in enumerate(ns))]
                    if not poss: return None
                    used.append(poss[0])
                vals=[Fraction(n,h**k) for n,h in ns]
                assert all((pval(q,p)%ell!=0) == (i==j) for i,p in enumerate(used) for j,q in enumerate(vals))
                assert len(set(used))==len(vals)
                return used
            B=[]
            for b in (1,2,-1,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8,-8,9,-9,10,-10,11,-11,12,-12):
                if ports(B+[b]) is not None: B.append(b)
                if len(B)==3: break
            assert len(B)>=2
            print('REAL MATCHING-POWER PROBE BANK',dict(kappa=kappa,exponent=k,actual_equal_octet=(A,D),
                native_h=hs,native_t=ts,shifts=B,rank=len(hs)*len(B),private=ports(B)),flush=True)


def heavy_markoff_fibre_obstruction():
    from collections import Counter
    def mahler(s):
        return (9*s**4,3*s-9*s**4,1-9*s**3)
    def were(s):
        return (1+6*s**3,1-6*s**3,-6*s*s)
    def tet(a,c,s,F):
        return (a,)+tuple(c*x for x in F(s))
    def signed_proper(L,R):
        A=[x for x in L if x>0]+[-x for x in R if x<0]
        B=[x for x in R if x>0]+[-x for x in L if x<0]
        assert len(A)==len(B)==4
        def sub(S):
            S=[x**3 for x in S]
            return {sum(Y) for k in range(5) for Y in combinations(S,k)}
        return sub(A)&sub(B)=={0,sum(x**3 for x in A)}
    seen={}
    base=None
    for a in range(1,101):
        for c in range(1,101):
            t=a**3+2*c**3
            if t in seen and len({a,c,*seen[t]})==4:
                b,d=seen[t]
                base=(a,c,b,d,t)
                break
            seen[t]=(a,c)
        if base is not None: break
    assert base is not None
    ds=((12,1,10,9,1729,mahler,1),(*base,were,2))
    for a,c,b,d,T,F,offset in ds:
        assert a**3+offset*c**3==b**3+offset*d**3==T
        N=2304
        if offset==1: xs=ys=range(7,6*N+7,6)
        else:
            K=3
            while d*K*K<=4*c or d*K**3<=8*c: K+=1
            assert c*N>d*(K+1)**2
            xs=range(N,2*N); ys=range(K*N,(K+1)*N)
        rows=[tet(a,c,s,F) for s in xs]
        other=[tet(b,d,s,F) for s in ys]
        A={a,b}|{abs(x) for L in rows+other for x in L[1:]}
        assert len(A)==6*N+2 and all(sum(x**3 for x in L)==T for L in rows+other)
        H=[sum(z) for z in rows]; assert len(set(H))==N and max(H)<0
        for L in rows[:12]:
            h,U,V,W=had(L)
            X,Y,Z=(Fraction(-2*u,h) for u in (U,V,W))
            mu=X*X+Y*Y+Z*Z-X*Y*Z
            assert mu==Fraction(64*T-4*h**3,3*h**3)<0
        prop=sum(signed_proper(L,R) for L in rows[:64] for R in other[:64])
        assert prop>4000
        perprime=[]
        menu=tuple(range(1,7))
        for q in (101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181):
            if not T*c%q: continue
            squares={x*x%q for x in range(1,q)}
            def pattern(h):
                h%=q
                if not h: return None
                lam=T*pow(h*h,-1,q)%q
                if lam in menu: return None
                return tuple(int((lam-b)%q in squares) for b in menu)
            allowed=Counter(u for h in range(q) if (u:=pattern(h)) is not None)
            obs=Counter(u for h in H if (u:=pattern(h)) is not None)
            deg=3 if offset==1 else 2
            mingap=deg*((N+q-1)//q)
            assert all(m<=mingap*allowed[u] for u,m in obs.items())
            perprime.append((q,max(obs.values())/N))
        print('TRUE HEAVY LINE-FREE MARKOFF NO-RARE-PATTERN SUPPLY',dict(
            target_class=offset,base_constants=(a,c,b,d,T),early_cells=N,completions=N,alphabet=len(A),
            maxroot=max(A),proper_checked=(prop,4096),best_fixed_pattern_audit=perprime),flush=True)


def tangent_cubic_field_actual_readouts():
    from math import gcd
    from collections import Counter
    primes=[q for q in range(5,530) if all(q%d for d in range(2,int(q**0.5)+1))]
    def tangent(triple,kappa):
        U,V,W=(3*x*x+kappa for x in triple)
        assert len({U,V,W})==3 and W
        A=W**3-U**3; B=-3*U*U*V; C=-3*U*V*V; D=W**3-V**3
        disc=B*B*C*C-4*A*C**3-4*B**3*D-27*A*A*D*D+18*A*B*C*D
        polar=U**6+V**6+W**6-2*(U**3*V**3+U**3*W**3+V**3*W**3)
        assert disc==-27*W**6*polar and disc
        if kappa==0:
            fs=[x**3 for x in triple]; S=sum(fs)
            p1,p2,p3=(S-2*x for x in fs)
            assert disc==3**9*W**6*S*p1*p2*p3
        return A,B,C,D,disc
    for off,k in ((0,0),(3,-154)):
        A=(2+off,3+off,4+off,33+off)
        B=(1+off,11+off,17+off,31+off)
        assert sum(cf(x,k) for x in A)==sum(cf(x,k) for x in B)
        signed=A+tuple(-x for x in B)
        fields=[]
        for t in combinations(signed,3):
            a,b,c,d,D=tangent(t,k)
            witnesses=[p for p in primes if a%p and D%p]
            # A no-root good reduction certifies irreducibility of the binary tangent cubic.
            good=next((p for p in witnesses if all((((a*x+b)*x+c)*x+d)%p for x in range(p))),0)
            assert good
            fields.append((D>0,good))
        palette=[x for x in range(-13,14) if x and 3*x*x+k]
        blocks=Counter()
        for t in product(palette,repeat=3):
            if len(set(map(abs,t)))<3: continue
            S=sum(cf(x,k) for x in t)
            if not S: continue
            U,V,W=(3*x*x+k for x in t)
            scale=gcd(gcd(abs(U),abs(V)),abs(W))*(1 if U>0 else -1)
            blocks[(S,U//scale,V//scale,W//scale)]+=1
        assert max(blocks.values())<=12
        print('ACTUAL TANGENT BOUNDARY CUBIC FIELDS',dict(kappa=k,physical_octet=(A,B),
            triple_fields=len(fields),positive_discriminant=sum(s for s,p in fields),max_good_certificate=max(p for s,p in fields),
            exact_gradient_score_blocks=len(blocks),max_actual_multiplicity=max(blocks.values())),flush=True)


    # Include a proper real octet with a totally-real tangent cubic (the small
    # generic fixtures above happen to give complex pairs in all 56 slots).
    s=13
    X,Y,Z=9*s**4,3*s-9*s**4,1-9*s**3
    A=(12,X,-9*Y,-9*Z)
    B=(-Y,-Z,10,9*X)
    assert len(set(A+B))==8 and sum(a**3 for a in A)==sum(a**3 for a in B)
    def sub(S):
        S=[x**3 for x in S]
        return {sum(Y) for k in range(5) for Y in combinations(S,k)}
    assert sub(A)&sub(B)=={0,sum(a**3 for a in A)}
    a,b,c,d,disc=tangent((X,Y,-9*Z),0)
    good=next((q for q in primes if a%q and disc%q and
               all((((a*x+b)*x+c)*x+d)%q for x in range(q))),0)
    assert disc>0 and good
    print('ACTUAL TOTALLY-REAL TANGENT CUBIC',dict(octet=(A,B),triple=(X,Y,-9*Z),
                                               positive_discriminant=True,irred_prime=good),flush=True)


def physical_score_crt_does_not_determine_raw_probe():
    def h(s): return 19-24*s*s
    def w(s): return (1+6*s**3,1-6*s**3,-6*s*s)
    T=1459
    qs=[]
    widths=[]
    slots=[]
    for p in [31,37,43,61,67,73,79,97,103,109,127,139,151,157,163,181,193]:
        if not T%p: continue
        om0=next(z for z in range(2,p) if pow(z,3,p)==1)
        p2=p*p
        om=next(om0+j*p for j in range(p) if pow(om0+j*p,3,p2)==1)
        def probe(s):
            if not h(s)%p: return 0
            x=(T-h(s)**2)%p
            z=pow(x,(p-1)//2,p)
            return z if z in (0,1) else -1
        chosen=None
        for s in range(1,p):
            if not all(x%p for x in w(s)): continue
            t=[om**i*s%p2 for i in range(3)]
            signs=[probe(z) for z in t]
            if set(signs)=={-1,1}:
                assert len({tuple(x**3%p2 for x in w(z)) for z in t})==1
                chosen={sign:t[signs.index(sign)] for sign in (-1,1)}
                break
        if chosen is not None:
            qs.append(p); widths.append(p2); slots.append(chosen)
        if len(qs)==3: break
    assert len(qs)==3
    Q=widths[0]*widths[1]*widths[2]
    N=20*Q
    v=next(v for v in range(3*N+1,3*N+101) if all(x%p for x in w(v) for p in qs))
    R=(1,)+tuple(9*x for x in w(v))
    assert sum(x**3 for x in R)==T
    def proper(L):
        A=[x for x in L if x>0]+[-x for x in R if x<0]
        B=[x for x in R if x>0]+[-x for x in L if x<0]
        assert len(set(A+B))==8
        def sub(S):
            S=[x**3 for x in S]
            return {sum(Y) for k in range(5) for Y in combinations(S,k)}
        return sub(A)&sub(B)=={0,sum(x**3 for x in A)}
    found=[]
    for desired in product((-1,1),repeat=3):
        s0=sum((Q//m)*pow(Q//m,-1,m)*slots[j][desired[j]] for j,m in enumerate(widths))%Q
        for j in range(20):
            s=N+s0+j*Q
            L=(11,)+tuple(4*x for x in w(s))
            assert sum(x**3 for x in L)==T
            if proper(L): break
        else: raise AssertionError('no proper actual CRT lift')
        assert N<=s<2*N and sum(L)==h(s)
        assert all(x%p for x in L+R for p in qs)
        signatures=[]
        for p in qs:
            r=(T-h(s)**2)%p
            assert r and h(s)%p
            signatures.append(1 if pow(r,(p-1)//2,p)==1 else -1)
        assert tuple(signatures)==desired
        found.append((h(s),tuple(x**3%Q for x in L+R),desired))
    assert len({r[0] for r in found})==8 and len({r[1] for r in found})==1
    print('ALL RAW SIGN VECTORS WITH IDENTICAL EXACT-SCORE CRT DATA',dict(
        native_primes=qs,original_score_moduli=widths,proper_completions=len(found),
        raw_h_distinct=8,score_residue_vector=found[0][1],Q=Q),flush=True)


def tangent_resolvent_class_receipts():
    from math import isqrt
    def square(x):
        return x>=0 and isqrt(x)**2==x
    def polar_fields(xs,k):
        U,V,W=(3*x*x+k for x in xs)
        J=W**3-U**3-V**3
        D=3*(4*U**3*V**3-J*J)
        return U,V,W,J,D
    for off,k in ((0,0),(3,-154)):
        A=(2+off,3+off,4+off,33+off); B=(1+off,11+off,17+off,31+off)
        assert sum(cf(x,k) for x in A)==sum(cf(x,k) for x in B)
        signed=A+tuple(-x for x in B)
        R=[polar_fields(T,k)[-1] for T in combinations(signed,3)]
        assert all(R)
        hits=sum(square(a*b) for a,b in combinations(R,2))
        print('ACTUAL TANGENT RESOLVENT COLLISION AUDIT',dict(kappa=k,boundary_fields=len(R),
               square_classes_comparable=len(R)*(len(R)-1)//2,repeat_count=hits),flush=True)
    for k in (0,-154):
        found=[]
        multiplicities=[]
        for x,y in ((2,3),(3,4),(4,5),(7,8),(14,15),(15,16)):
            vals=[(z,polar_fields((x,y,z),k)) for z in range(1,61) if z not in (x,y)]
            for z0,base in vals:
                d=base[-1]
                if not d: continue
                hits=0
                for z,(U,V,W,J,D) in vals:
                    if not D or not square(d*D): continue
                    R=Fraction(isqrt(d*D),abs(d))
                    assert d*R*R==D
                    assert (3*J)**2+3*d*R*R==36*U**3*V**3
                    hits+=1
                multiplicities.append(hits)
        for t in combinations(range(1,101),3):
            U,V,W,J,D=polar_fields(t,k)
            if D and square(D): found.append(t)
        print('EXACT TANGENT SQUARECLASS NORM AUDIT',dict(kappa=k,
             tested_score_fields=len(multiplicities),max_yield=max(multiplicities),
             cyclic_triples_le_100=found[:10],total_cyclic_triples_le_100=len(found)),flush=True)

if __name__=='__main__':
    general()
    parabola(500,0)
    parabola(5000,-7)
    parabola(25000,13)
    four_active_parabola(500,0)
    four_active_parabola(5000,-7)
    four_active_parabola(25000,13)
    nonconstant_paired_parabola(500)
    nonconstant_paired_parabola(5000)
    nonconstant_paired_parabola(25000)
    unpaired_nonpure_envelope()
    nonpure_fano_counts()
    nonparabolic_presentations(500)
    nonparabolic_presentations(5000)
    nonparabolic_presentations(25000)
    repeated_readout_resonance()
    shared_plane_nonpure()
    shared_plane_positive_kappa()
    original_gap_matching_receivers()
    common_plane_no_line_obstruction()
    markoff_raw_denominator_and_pell()
    markoff_recut_forecast_rank()
    actual_five_markoff_kummer_receipt()
    matching_power_probe_banks()
    heavy_markoff_fibre_obstruction()
    tangent_cubic_field_actual_readouts()
    physical_score_crt_does_not_determine_raw_probe()
    tangent_resolvent_class_receipts()
