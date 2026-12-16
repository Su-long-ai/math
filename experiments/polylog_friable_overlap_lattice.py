#!/usr/bin/env python3
"""Audit genuine product pairs, lattice inverse and paired rough mismatches."""

from collections import defaultdict
from fractions import Fraction
from itertools import product, combinations
from math import gcd


def ypart(n, primes, units=1):
    ans=1
    n=abs(n)
    assert n
    for p in primes:
        if units%p==0:
            continue
        while n%p==0:
            ans*=p
            n//=p
    return ans,n


def gcd4(w):
    return gcd(gcd(w[0],w[1]),gcd(w[2],w[3]))


def all_distinct(w):
    return len(set(map(abs,w)))==4


def scaled_dot(x,y,g0,h0):
    return x[0]*y[0]*h0*h0+x[1]*y[1]*g0*g0


def reduce_basis(r,m,g0,h0):
    u=(1,r); v=(0,m)
    def dot(x,y):
        return scaled_dot(x,y,g0,h0)
    while True:
        if dot(v,v)<dot(u,u):
            u,v=v,u
        n=dot(u,u)
        d=dot(u,v)
        if 2*abs(d)<=n:
            break
        k=(2*abs(d)+n)//(2*n)
        k=k if d>0 else -k
        v=(v[0]-k*u[0],v[1]-k*u[1])
    assert abs(u[0]*v[1]-u[1]*v[0])==m
    assert dot(u,u)<=dot(v,v) and 2*abs(dot(u,v))<=dot(u,u)
    # 4d_perp² >= 3ell² in the normalized rectangle.
    assert 4*m*m*g0*g0*h0*h0>=3*dot(u,u)**2
    return u,v,dot(u,u)


def literal_rows(T,primes):
    stock=[x for x in range(T//2+1,T+1) if ypart(x,primes)[1]==1]
    rows=defaultdict(list)
    for x,y in product(stock,repeat=2):
        rows[x+y].append((x,y))
    return rows


def check_genuine(T=500):
    primes=(2,3,5,7,11,13,17,19)
    rows=literal_rows(T,primes)
    total=unit_inv=id_class=rankone=extra=native=shift=0
    morph_groups=defaultdict(set)
    for h,rr in rows.items():
        for (a,b),(c,d) in product(rr,repeat=2):
            if len({a,b,c,d})<4 or gcd4((a,b,c,d))!=1:
                continue
            A,B,G,H=gcd(a,b),gcd(c,d),gcd(a,c),gcd(b,d)
            J=A*B*G*H
            co=(a//(A*G),b//(A*H),c//(B*G),d//(B*H))
            u,v,w,z=co
            M,N=a*d//J,b*c//J
            assert (M,N)==(u*z,v*w) and gcd(M,N)==1
            assert (a*d-b*c)==h*(a-c) and (M-N)*J==h*(a-c)
            assert gcd(a*d,b*c)==J
            k=gcd(G*u+H*v,G*w+H*z)
            assert k==h//(A*B) and (M-N)%k==0
            assert gcd(k,u*v*w*z*G*H)==1
            assert (G*u+H*v)//k==B and (G*w+H*z)//k==A
            r=(-u*pow(v,-1,k))%k if k>1 else 0
            assert H%k==(r*G)%k
            total+=1
            unit_inv+=k>1
            g0=2**G.bit_length()
            h0=2**H.bit_length()
            ell,ww,ell2=reduce_basis(r,k,g0,h0)
            id_class+=1
            if k*k>2*ell2:
                cnt=sum(gcd(i,j)==1 and (u*i+v*j)%k==0
                        for i in range(1,g0+1) for j in range(1,h0+1))
                assert cnt<=1
                rankone+=1
            S=ypart(h,primes,units=a*b*c*d)[0]
            hB=ypart(a-c,primes)[0]
            if S>1:
                assert gcd(M*N,S)==1 and (M-N)%S==0
                native+=1
            assert ypart(M-N,primes)[0]==ypart(h,primes)[0]*hB//J
            assert ypart(M-N,primes)[0]%(S*(hB//(G*H)))==0
            extra+=hB>G*H
            if a<max(b,c,d):
                continue
            h1,h2=a-c,a-d
            D,rr0=ypart(h1,primes)
            E,ss0=ypart(h2,primes)
            g=gcd(D,E)
            p,q=D//g,E//g
            if rr0==ss0:
                out=(c*q,a*p,d*p,a*q)
                m=gcd4(out)
                assert out[0]+out[1]==out[2]+out[3]
                assert m==gcd(a,c)*gcd(a,d)
                assert gcd(out[1]//m,out[3]//m)==a//m
                shift+=1
            if p!=q and gcd(D*E,a*b*c*d)==1:
                assert c*q-d*p-a*(q-p)==g*p*q*(ss0-rr0)
                morph_groups[a,g,p,q,ss0-rr0].add((c,d))
    paired=0
    for (a,g,p,q,delta),cd in morph_groups.items():
        for (c1,d1),(c2,d2) in combinations(sorted(cd),2):
            out=(c1*q,d2*p,c2*q,d1*p)
            assert all_distinct(out)
            assert out[0]+out[1]==out[2]+out[3]
            assert gcd(gcd4(out),p*q)==1
            assert (out[0]-out[2])%(p*q)==0
            assert (c1-c2)%g==0 and (d1-d2)%g==0
            assert (c1*q-d1*p-g*p*q*delta)//(q-p)==a
            paired+=1
    assert min(total,unit_inv,id_class,rankone,extra,native,shift)>0
    # Literal selected-divisor short-mismatch fixture; r and v in the
    # sector need only be actual integer quotients, not y-rough.
    a,g,p,q,dr=109,1,3,5,3
    c1,d1,c2,d2=106,89,97,74
    b1,b2=c1+d1-a,c2+d2-a
    bank=(2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109)
    assert all(ypart(x,bank)[1]==1 for x in (a,b1,c1,d1,b2,c2,d2))
    assert min(a,b1,c1,d1,b2,c2,d2)>a/2 and gcd(p*q,a*b1*c1*d1*b2*c2*d2)==1
    assert (a-d1)//q-(a-c1)//p==(a-d2)//q-(a-c2)//p==dr
    out=(c1*q,d2*p,c2*q,d1*p)
    assert all_distinct(out) and out[0]+out[1]==out[2]+out[3]
    assert gcd(gcd4(out),p*q)==1 and (out[0]-out[2])%(p*q)==0
    assert (c1*q-d1*p-g*p*q*dr)//(q-p)==a
    return total,unit_inv,id_class,rankone,extra,native,shift,paired+1


def margins():
    c=Fraction(1,3); a=Fraction(27,100)
    b=Fraction(748,1000); b0=Fraction(743,1000)
    x=Fraction(995,1000)
    assert b0*(2-x)<b and b0>2*c
    assert b0*Fraction(11,10)-a*Fraction(27,100)<b
    assert 4*Fraction(243,1000)+2*Fraction(8,1000)<1
    assert 2*Fraction(243,1000)+a>b
    # An illustrative genuine paired mismatch sector, bare output:
    sigma,g,p,q,delta=map(Fraction,("0.23","0.01","0.17","0.17","0.005"))
    cost=a*sigma+(b*(1+max(p,q))+c+(g+p+q)*c+2*delta)/2
    assert cost<b
    return str(cost)


if __name__=="__main__":
    print("real product maps, unit inverses, lattices, rank-one, extra factors, strict labels, same-rough, paired mismatch:",
          *check_genuine())
    print("exact paid mismatch example margin",margins())
