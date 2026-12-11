"""Exact original uniform-weight quartet regression; no symbolic packages."""
from collections import defaultdict
from fractions import Fraction
from itertools import combinations
from math import gcd, isqrt, prod

def divis(n):
    return sorted({v for d in range(1, isqrt(abs(n))+1) if n%d==0 for v in (d,abs(n)//d)})

def coeff(X):
    return [1,-sum(X),sum(z*w for z,w in combinations(X,2)),-sum(prod(J) for J in combinations(X,3)),prod(X)]

def ev(c,z):
    a=0
    for i in c:a=a*z+i
    return a

def regress(lam):
    F=lambda x:x**3+lam*x
    groups=defaultdict(list)
    checked=0
    noninteger=0
    hard=0
    testgcd=0
    report=None
    for X in combinations(range(1,38),4):
        groups[sum(map(F,X))].append(X)
    for score,group in groups.items():
        for X,Y in combinations(group,2):
            if not set(X).isdisjoint(Y):continue
            C=coeff(X); d=[b-c for b,c in zip(C,coeff(Y))][1:]
            h=sum(Y)-sum(X)
            if not d[-1] or not h:continue
            for u in divis(h):
                for num in divis(d[-1]):
                    for t in (num,-num):
                        if gcd(t,u)!=1 or ev(d,Fraction(t,u)):continue
                        r=Fraction(t,u);k=h//u;checked+=1;noninteger+=u>1;hard+=u>1 and abs(k)>1
                        for y in Y:
                            m=t-u*y;S=sum(Y)-y;W=[v for v in Y if v!=y]
                            E=sum(a*b for a,b in combinations(W,2));assert m and ev(C,y)%m==0
                            G=[2, y-3*sum(X),3*C[2]-lam,3*C[3]+score-y**3,3*C[4]+y*(F(y)-score)]
                            assert ev(G,r)==(r-y)*(r-S)*(2*r*r-S*r+3*E-S*S-lam)
                            du=m+(2*y-sum(X))*u-k*u*u
                            H=u**4*ev(G,r); assert H.denominator==1
                            if du: assert H%du==0
                            else: assert u==1
                            beta=y*(sum(X)-y)-m*k
                            second=3*C[2]-lam+sum(X)*(y-sum(X))-2*beta
                            rem=G[3]-((y-sum(X))*beta-sum(X)*second)
                            assert rem==(y+sum(X))*m*k and rem
                            product=prod(t-u*x for x in X)
                            assert product==prod(t-u*x for x in Y)
                            testgcd+=1
                        if u>1 and abs(k)>1 and report is None: report=[score,X,Y,str(r),k]
            if checked>=10 and hard:break
        if checked>=10 and hard:break
    assert checked and noninteger and hard and report,(lam,checked,noninteger,hard)
    print(dict(lam=lam,roots_checked=checked,nonintegral=noninteger,two_nonunits=hard,prefix_identities=testgcd,example=report))


def shifted(lam):
    F=lambda x:x**3+lam*x
    targets={1,-1,2,-2,3,-3,4,-4,6,-6,8,-8,12,-12,24,-24,36,-36}
    groups=defaultdict(list)
    for X in combinations(range(1,29),4): groups[sum(map(F,X))].append(X)
    for s,grp in groups.items():
        for X,Y in combinations(grp,2):
            if not set(X).isdisjoint(Y):continue
            P=coeff(X);Q=coeff(Y);c=[a-b for a,b in zip(P,Q)][1:]
            a,b,cc,d=c
            if not a: continue
            disc=b*b*cc*cc-4*a*cc**3-4*b**3*d-27*a*a*d*d+18*a*b*cc*d
            if not disc or (disc>0 and isqrt(disc)**2==disc):continue
            inert=next((p for p in (5,7,11,13,17,19,23) if a%p and all(ev(c,t)%p for t in range(p))),None)
            if not inert:continue
            for t in range(-3,35):
                if t in X or t in Y:continue
                ell=ev(c,t)
                if ell not in targets:continue
                assert ev(P,t)-ell==ev(Q,t)!=0
                for y in Y:
                    assert (ev(P,y)-ell)%(t-y)==0
                    assert prod(t-v for v in Y)==ev(P,t)-ell
                print(dict(lam=lam,shifted_score=s,X=X,Y=Y,site=t,integer_shift=ell,nonzero_value=ev(Q,t),irreducible_prime=inert,disc=disc))
                return
    raise AssertionError(('no shifted S3 sample',lam))

if __name__=="__main__":
    for lam in (0,1):
        regress(lam)
        shifted(lam)
