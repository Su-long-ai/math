# Run: python -B experiments/check_support_named_depth_private_radicals.py
from fractions import Fraction
from itertools import combinations
from math import gcd, prod
from sympy import factorint

E,F=(5,8,10,9),(6,2,13,11)
def physical(row):
    x,y,u,v=row
    return x**3-y**3-u**3+v**3,(u-v)*(x*x+x*y+y*y)-(x-y)*(u*u+u*v+v*v)
def vp(q,p):
    a,b=q.numerator,q.denominator
    assert a
    result=0
    while a%p==0:result+=1;a//=p
    while b%p==0:result-=1;b//=p
    return result

s,x=physical(E)
S,y=physical(F)
assert s==S==-658 and len(set(E+F))==8
out=[]
for ell,p,h,j in ((2,11,3,14742),(3,19,1,971)):
    K=10
    assert K<p and h%2==1 and h%ell!=0 and s*j%p!=0
    assert (y-x-j*(1+p**h)*s)%(p**(h+1))==0
    U=[Fraction(y-x-(j-i**ell)*s,s) for i in range(K)]
    R=[]
    for i,u in enumerate(U):
        forbidden=abs(s)*p*prod(E)*prod(F)
        forbidden*=prod(abs(i**ell-l**ell) for l in range(K) if i!=l)
        r=prod(int(q) for q,a in factorint(abs(u.numerator)).items() if a%ell and forbidden%q)
        assert r>1000 and gcd(r,forbidden)==1
        for q in factorint(r):
            assert vp(u,q)%ell and all(vp(v,q)==0 for l,v in enumerate(U) if l!=i)
        if i:
            assert vp(u,p)==0
            assert u.numerator*pow(u.denominator,-1,p)%p==pow(i,ell,p)
        else:
            assert vp(u,p)==h and h%ell
        R.append(r)
    assert all(gcd(a,b)==1 for a,b in combinations(R,2))
    out.append(dict(ell=ell,old_p=p,h=h,j=j,private_products=R))
print(out)
