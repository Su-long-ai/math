#!/usr/bin/env python3
"""Exact clean eigenline and relative-trace fixture on genuine Mahler octets."""
from functools import reduce
from math import gcd, isqrt, log
from sympy import Matrix, Poly, QQ, factorint, symbols, resultant

t = symbols("t")
E = Matrix([[18, 26], [1252, 1809]])
F = Matrix([[2, 6*t*t-2], [36*t**4+12*t*t+4, 108*t**6+1]])
G = E.adjugate()*F
v0 = Matrix([-13, 9])
vi = Matrix([1, 0])
P = Matrix.hstack(v0-vi, vi)
forms = (27*t*t-22, 3*t-4, 3*t+4, 9*t*t+19)
delta = Poly(G.trace()**2-400, t, domain=QQ)
assert E.det()==F.det().expand()==10 and G.det().expand()==100
assert Matrix.hstack(v0,G*v0).det().expand()==-10*forms[0]
assert (Matrix.hstack(vi,G*vi).det() - 8*forms[1]*forms[2]*forms[3]).expand()==0
assert (9*G.trace()-820-8*reduce(lambda x,y: x*y, forms)).expand()==0
assert reduce(gcd, (abs(int(E[i])) for i in range(4)))==1
for i,f in enumerate(forms):
    pol=Poly(f,t,domain=QQ)
    assert delta.rem(pol).as_expr()==QQ(640000,81)
    assert all(resultant(g,f,t)!=0 for g in forms[:i])
assert all(a.expand()==b for a,b in zip(E*v0,(0,5)))
assert all(Poly(a,t,domain=QQ).rem(Poly(forms[0],t,domain=QQ)).as_expr()==b
           for a,b in zip(F*v0,(0,45)))
assert P*Matrix([0,1])==vi and P*Matrix([1,1])==v0


def q_values(tt):
    Gt=G.subs(t,tt)
    a,b,c=(int(Gt[1,0]), int(Gt[1,1]-Gt[0,0]), -int(Gt[0,1]))
    content=gcd(gcd(a,b),c)
    return (a,b,c),content,int(Gt.trace()),Gt


def main():
    cnt=0
    for tt in range(10,210):
        (a,b,c),g,lam,Gt=q_values(tt)
        assert isqrt(lam*lam-400)==lam-1
        actual=(6*tt**3+1,6*tt**3-1,6*tt*tt,2)
        assert len(set(actual+(33,15,32,6)))==8
        for i,f in enumerate(forms):
            for p,val in factorint(int(f.subs(t,tt))).items():
                # Test actual safe primes, permitting only primitive valuation one
                # for this regression, not asserting all tt are squarefree.
                if p<7 or (g*(lam*lam-400)*30) % p == 0 or val!=1:
                    continue
                vv,vv_lam=(v0,90) if i==0 else (vi,pow(9,-1,p)*10)
                assert all(int(z)%p==0 for z in Gt*vv-vv_lam*vv)
                assert (9*lam-820)%p==0
                assert pow((lam*lam-400)%p,(p-1)//2,p)==1
                cnt+=1
    print(f'{cnt} actual uncalibrated relative eigenline/trace prime contacts')


if __name__=="__main__":
    main()
