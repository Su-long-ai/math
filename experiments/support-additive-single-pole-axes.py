"""Exact regularized CP digits and unit/nonunit poles on true old t-rows."""
from fractions import Fraction
from math import gcd, prod

FIXTURES=(
 (0,126,(195,197,94,102),(48,89,40,87),{13}),
 (1,126,(20,16,36,35),(37,96,61,102),{7}),
 (-5,126,(75,16,89,66),(78,85,9,52),{11}),
 (0,1041795,(27,91,44,123),(83,70,26,94),None),
 (1,-150722,(104,93,78,15),(87,96,25,45),None),
 (0,126,(109,76,116,89),(96,160,87,157),None),
 (1,126,(209,222,16,122),(4,76,123,132),None),
 (-5,126,(176,226,70,186),(9,8,6,5),None),
)

def decomp(v):
    p=2;out={}
    v=abs(v)
    assert v
    while p*p<=v:
        if v%p==0:
            out[p]=0
            while v%p==0:
                v//=p;out[p]+=1
        p+=1
    if v>1:
        out[v]=1
    return out

def test(kap,t,E,F,want_common):
    f=lambda x:x**3+kap*x
    Q=lambda a,b:a*a+a*b+b*b+kap
    x,y,u,v=E;a,b,c,d=F
    assert len(set(E+F))==8 and min(E+F)>0
    assert f(x)-f(y)-f(u)+f(v)==t==f(a)-f(b)-f(c)+f(d)
    j,k,r,s=x-y,u-v,a-b,c-d
    w,z=j-r,k-s
    assert all((j,k,r,s,w,z))
    D=f(x)-f(y)-f(a)+f(b)
    assert D==f(u)-f(v)-f(c)+f(d)
    support=3*j*k*(x+y)*(u+v)
    W=decomp(w);Z=decomp(z)
    H=D*(Fraction(j,w)+Fraction(k,z)-1)
    den=decomp(H.denominator)
    N1=j*Q(a,b)-r*Q(x,y)
    B1=(a-x)*Q(b,y)-(b-y)*Q(a,x)
    N2=k*Q(c,d)-s*Q(u,v)
    B2=(c-u)*Q(d,v)-(d-v)*Q(c,u)
    good_w={p for p in W if (D*support)%p}
    good_z={p for p in Z if (D*support)%p}
    actual_common={p for p in good_w&good_z if p in den}
    assert want_common is None or want_common==actual_common
    checked=[0,0,0]
    for p in good_w:
        assert N1%p == (-D)%p and B1%p == D%p
    for p in good_z:
        assert N2%p == (-D)%p and B2%p == D%p
    for ix,(U,V,h,k1) in enumerate(((good_w, Z, w, j),(good_z, W, z, k))):
        for p in U-set(V):
            e=decomp(h)[p]
            assert den[p]==e
            digit=H*p**e
            assert digit.denominator%p and digit.numerator%p
            assert digit.numerator*(h//p**e)%p == digit.denominator*D*k1%p
            checked[ix]+=1
    g=gcd(w,z)
    assert prod(p**min(W[p],Z[p]) for p in set(W)&set(Z))==g
    checked[2]+=len(actual_common)
    return checked

if __name__=="__main__":
    ans=[sum(item[i] for item in [test(*case) for case in FIXTURES]) for i in range(3)]
    assert all(ans)
    print(f"{len(FIXTURES)} genuine eight-root pairs: {ans[0]} upper and {ans[1]} lower clean pole digits; "
          f"{ans[2]} real surviving double-axis primes before the new exclusion.")
