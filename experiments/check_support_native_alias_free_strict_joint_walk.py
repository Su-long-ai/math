#!/usr/bin/env python3
"""An explicit integer collision killed by literal H', after global signed residue pruning."""
from fractions import Fraction as Q
from decimal import Decimal, localcontext
from itertools import product
from functools import reduce
from math import gcd, lcm

p=233
plus=[18641,19107,18874,17010]
minus=[18639,18872,15610,7455]
original=[(2*t+1,t+4,2*t-1,t-4) for t in plus]+[(s-4,2*s-1,s+4,2*s+1) for s in minus]
conic_and_tangent=[(185,11),(206,105),(200,152),(110,209),(157,219),(143,82),(100,107),(111,1)]
expected=[(138,22,193,192),(21,61,72,225),(36,111,9,92),(127,200,76,163),
          (69,24,58,148),(208,115,32,218),(124,185,135,13),(168,88,227,154)]
C=-126

def mod(x):
    x=Q(x); d=x.denominator%p
    assert d
    return x.numerator*pow(d,-1,p)%p

def D(x):
    x=Q(x)
    return Decimal(x.numerator)/Decimal(x.denominator)

def approximate(x, r, k=10):
    q=10**k
    c=round(x*q)
    c += (r*q-c+p//2)%p-p//2
    return Q(c,q)

def score(a):
    return a[0]**3-a[1]**3

def row_level(a):
    return score(a)-score(a[2:])

def third_at_residue(a, cr, kr, digits):
    x,y,u,v=a
    j=x-y; l=Q(u-v); m=Q(x+y,2); n=Q(u+v,2); z=Q(j,l)
    assert row_level(a)==C
    al=(z**3-1)/4
    # First rational conic travel along fixed actual gap, close to the real initial point.
    w=approximate(D(z*m/n),cr,digits)
    assert mod(z-w*w)
    delta= -2*(z*m-w*n)/(z-w*w)
    m += delta; n += w*delta
    Fl=3*z*m*m-3*n*n+3*al*l*l
    Fm=6*l*z*m; Fn=-6*l*n
    assert mod(Fn)
    n0,n1=-Fl/Fn,-Fm/Fn
    # Third point on a tangent line with direction (1,k,n0+n1*k).
    # The quadratic A2 in k is the t^2 coefficient of F(P+tV)-C.
    A2=3*l*(z-n1*n1); A1=-6*l*n0*n1+6*(z*m-n*n1)
    A0=-3*l*n0*n0-6*n*n0+3*al*l
    discr=A1*A1-4*A0*A2
    assert discr>0 and A2
    options=[(-D(A1)+s*D(discr).sqrt())/(2*D(A2)) for s in [1,-1]]
    def approx_b(k): return 3*D(z)*k*k-3*(D(n0)+D(n1)*k)**2+D(al)
    root=max(options,key=lambda k:abs(approx_b(k)))
    assert abs(approx_b(root))>Decimal("1e-50")
    k=approximate(root,kr,digits); w=n0+n1*k
    A=A2*k*k+A1*k+A0
    B=3*z*k*k-3*w*w+al
    assert mod(B)
    t=-A/B
    l+=t; m+=t*k; n+=t*w; j=z*l
    out=(m+j/2,m-j/2,n+l/2,n-l/2)
    assert row_level(out)==C
    return out

def prod(lst):
    return reduce(lambda a,b:a*b,lst,1)

def ports(E,F):
    x,y,u,v=map(Q,E); X,Y,U,V=map(Q,F)
    j=x-y;r=u-v;k=X-Y;l=U-V
    d1=x-u-X+U; d2=y-v-Y+V
    assert mod(d1) and mod(d2)
    pdet=j*k-r*l
    L2=x**3+y**3-u**3-v**3-X**3-Y**3+U**3+V**3
    I=row_level(E)*(j-r)*k*l*(k-l)*pdet
    H=L2*((x+u-X-U)/d1+(y+v-Y-V)/d2)/4
    return I,H

def differences(L,R):
    one=[ports(L[i],R[i]) for i in range(4)]
    two=[ports(L[(i+1)%4],R[i]) for i in range(4)]
    return prod(e[0] for e in one)==prod(e[0] for e in two),sum(x[1] for x in one)-sum(x[1] for x in two)

def joint_J(E,F):
    x,y,u,v=[mod(a) for a in E]; X,Y,U,V=[mod(a) for a in F]
    j=x-y;r=u-v;k=X-Y;l=U-V
    A=Q(x+y,2);B=Q(u+v,2);m=Q(X+Y,2);n=Q(U+V,2)
    D=A-B-m+n;L=A+B-m-n;rh=j-r-k+l;si=j+r-k-l
    dd=D*D-Q(rh*rh,4); br=D*L-Q(rh*si,4)
    Cp=Q(x**3+y**3-u**3-v**3-X**3-Y**3+U**3+V**3,2)
    d_m=l*n;d_n=k*m
    d_D=-d_m+d_n; d_L=-d_m-d_n
    d_dd=2*D*d_D; d_br=d_D*L+D*d_L
    d_Cp=-(3*m*m+Q(3*k*k,4))*d_m+(3*n*n+Q(3*l*l,4))*d_n
    return mod(dd*(d_Cp*br+Cp*d_br)-Cp*br*d_dd)

with localcontext() as ctx:
    ctx.prec=100
    for digits in (10,15,20,25):
        rows=[third_at_residue(a,*ck,digits) for a,ck in zip(original,conic_and_tangent)]
        assert [tuple(map(mod,a)) for a in rows]==expected
        if not all(abs(x-y)<Q(1,10) for a,b in zip(rows,original) for x,y in zip(a,b)):
            continue
        equal,diff=differences(rows[:4],rows[4:])
        assert equal
        if diff:
            break
    else:
        raise ValueError("real proximity")
    coef=lcm(*(x.denominator for a in rows for x in a))
    assert coef%p
    integral=[tuple(int(coef*x) for x in a) for a in rows]

raw=[x for a in integral for x in a]
assert min(raw)>0 and len(set(raw))==32
assert len({min(x%p,(-x)%p) for x in raw})==32
assert len({row_level(a) for a in integral})==1 and row_level(integral[0])!=0
assert len({score(a)%p for a in integral})==1 and score(integral[0])%p
for x,y,u,v in integral:
    assert all(mod(a) for a in (x+y,u+v,x-y,u-v,(x-y)+(u-v),(x-y)-(u-v)))
    assert 4*row_level((x,y,u,v))-(x-y)**3+(u-v)**3
assert len({score(a) for a in integral})==8
for a,b in product(integral[:4],integral[4:]):
    I,H=ports(a,b)
    assert mod(I) and mod(H) and joint_J(a,b)
assert differences(integral[:4],integral[4:])[0]
assert differences(integral[:4],integral[4:])[1]
print(f"p={p} 32 physically and signed-residue private roots; 16 full native rank-two pairs; exact product collision, nonzero H' circulation; max root decimal digits={len(str(max(raw)))}")
