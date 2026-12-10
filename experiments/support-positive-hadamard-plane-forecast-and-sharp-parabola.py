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

if __name__=='__main__':
    general()
    parabola(500,0)
    parabola(5000,-7)
    parabola(25000,13)
    four_active_parabola(500,0)
    four_active_parabola(5000,-7)
    four_active_parabola(25000,13)
