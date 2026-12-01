"""Exact check of the corrected polynomial, coprimality and residue conductor."""
from itertools import permutations
from math import gcd, prod

def valuations(n):
    n=abs(n); d={}; p=2
    while p*p<=n:
        while n%p==0:
            d[p]=d.get(p,0)+1; n//=p
        p+=1 if p==2 else 2
    if n>1:d[n]=1
    return d

def test():
    exceptional=None
    for a,b,c,d in permutations(range(1,13),4):
        h=a+b-c-d; q=a*a+b*b-c*c-d*d
        l=a**3+b**3-c**3-d**3
        R=(a-c)*(a-d)*(b-c)*(b-d)
        N=q*q-4*R
        assert 3*N==h*(4*l-h**3)
        for kap in (-8,0,5):
            ell=l+kap*h; A=h*(4*ell-h**3)
            assert A==3*q*q-12*R+4*kap*h*h
            for m in (1,2,7):
                F=m*m+(A*q)**2
                assert m*m%gcd(A,F)==0
        if N and l:
            V,W=valuations(N),valuations(R)
            for p in set(V)&set(W):
                if p<5 or l%p==0 or (V[p]%2==0 or W[p]%2==0):continue
                assert V[p]==W[p] and q%p==0
                assert (h*(4*l-h**3))%p==0 and h%p!=0
                cancellation=((a,c,b,d),(a,d,b,c),(b,c,a,d),(b,d,a,c))
                assert any((X-Y)%p==0 and (U+V_)%p==0
                           for X,Y,U,V_ in cancellation)
                if exceptional is None:exceptional=(a,b,c,d,l,N,R,p)
    assert exceptional is not None
    print("PASS corrected mixed labels, coprimality, common parity profile.")
    print("nonvacuous shared odd prime at (a,b;c,d,ell,N,R,p) =",exceptional)
if __name__=="__main__":test()
