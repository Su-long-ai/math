"""Exact finite certificates for the line-free smooth carry family."""
from itertools import product

SIG=(1,1,-1,-1)


def rational_line_obstruction():
    p=13
    cubic=[]
    for i in range(3):
        for tail in product(range(p),repeat=2-i):
            a,b,c=(0,)*i+(1,)+tail
            d=(b-3*(a+c))%p
            if (8*d*d+7*a*a-5*b*b-9*c*c)%p==0:
                cubic.append((d**3+a**3-b**3-c**3)%p)
    assert cubic==[5,1,3,12,12,5,12,5,5,1,3,12,8,12]
    return len(cubic)


def smooth_nonzero_polynomials():
    x=(12,13,8,16)
    y=(7,4,9,3)
    W=[s*b**3 for s,b in zip(SIG,y)]
    E=sum(W)
    A=sum(s*a*b*b for s,a,b in zip(SIG,x,y))
    B=sum(s*a*a*b for s,a,b in zip(SIG,x,y))
    C=sum(s*a**3 for s,a in zip(SIG,x))
    P=E*B-A*A
    T=E*E*C-3*E*A*B+2*A**3
    assert (E,P,T)==(-349,-118676,-81766035)
    W += [W[0]+W[i] for i in range(1,4)]
    assert P!=0 and all(w*(E-w)*(T*T+4*P**3)-E*E*P**3 for w in W)
    return 1+len(W)


def fixed_level_and_tensors():
    from math import gcd, isqrt
    from functools import reduce
    q=53
    H=q*q
    h=1244698
    assert not h%13 and h%q
    assert all((h+1)%r for r in range(2,isqrt(h+1)+1))
    L=1200000
    seen=set()
    last=-1
    for s in range(L//6,L//5+1):
        if s%q or s%13!=2 or (s//q)%q==0:
            continue
        z=s//q
        X=4*h*s+2*H*h+2*z*z-H
        a,b,m=H*h,H*(1-h),H*h+s
        Z=(X+a,X+b,X-m,X+m)
        assert sum(t*x**3 for t,x in zip(SIG,Z))==H**3*(3*h*h-3*h+1)
        assert sum(t*x for t,x in zip(SIG,Z))==H
        assert reduce(gcd,Z)==1
        k,u=divmod(X,h)
        w=(2*z*z-H-u)//h
        key=H*(k*w+H*H)
        assert key>=last
        last=key
        if L//4<=u<=L//3:
            v=k-u
            x=(u,u+H,u-s,u+s)
            y=(v+H,v-2*H,v+s-H,v-s+H)
            assert min(x+y)>0 and max(x+y)<=L
            assert tuple((h+1)*a+h*b for a,b in zip(x,y))==Z
            assert len(set(y))==4 and sum(t*b**3 for t,b in zip(SIG,y))<0
            assert key==sum(t*(a+b)**2*a for t,a,b in zip(SIG,x,y))
            W=[t*b**3 for t,b in zip(SIG,y)]
            E=sum(W)
            A=sum(t*a*b*b for t,a,b in zip(SIG,x,y))
            B=sum(t*a*a*b for t,a,b in zip(SIG,x,y))
            C=sum(t*a**3 for t,a in zip(SIG,x))
            P=E*B-A*A
            T=E*E*C-3*E*A*B+2*A**3
            W += [W[0]+W[i] for i in range(1,4)]
            assert P and all(wt*(E-wt)*(T*T+4*P**3)-E*E*P**3 for wt in W)
            assert key not in seen
            seen.add(key)
    assert len(seen)==5
    return len(seen)


if __name__=='__main__':
    print('mod-13 conic points, nonzero singular-selector polynomials, finite admitted labels:',
          rational_line_obstruction(),smooth_nonzero_polynomials(),fixed_level_and_tensors())
