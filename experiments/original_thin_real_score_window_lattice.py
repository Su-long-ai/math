"""Exact lattice lift/proper projection in two real cubic score-window fixtures."""
from decimal import Decimal, localcontext
from fractions import Fraction
from math import gcd


def nint(x):
    return (2*x.numerator+x.denominator)//(2*x.denominator)


def det(x,y):
    return x[0]*y[1]-x[1]*y[0]


def reduce_scaled(a,b,X,w):
    """Gauss reduction on the actual (T, aT/b-j) score lattice."""
    def d(u,v):
        Yu=Fraction(a*u[0],b)-u[1]
        Yv=Fraction(a*v[0],b)-v[1]
        return Fraction(u[0]*v[0],X**2)+Yu*Yv/w**2
    v1,v2 = (1,0),(0,1)
    while True:
        if d(v2,v2)<d(v1,v1):
            v1,v2=v2,v1
        k=nint(d(v1,v2)/d(v1,v1))
        if k==0:
            return v1,v2
        v2=(v2[0]-k*v1[0],v2[1]-k*v1[1])


def rank_one():
    f=lambda x:x**3+2*x+1
    q,a=29,9
    roots=[3+q*k for k in range(1,70)]
    vals=[f(x) for x in roots]
    assert all((t-vals[0])%q==0 for t in vals)
    X=vals[-1]-vals[0]
    old=[(t,nint(Fraction(a*t,q))) for t in vals]
    origin=old[0]
    lifts=[(t-origin[0],m-origin[1]) for t,m in old]
    assert all(det((q,a),u)==0 for u in lifts)
    assert gcd(q,a)==1
    with localcontext() as ctx:
        ctx.prec=62
        alpha=Decimal(a)/Decimal(q)+Decimal(2).sqrt()/(Decimal(10**6)*Decimal(X))
        origin_phase=alpha*Decimal(origin[0])-Decimal(origin[1])
        for t,m in old:
            assert abs(alpha*Decimal(t)-Decimal(m)-origin_phase)<Decimal(3)*Decimal(10)**-6
    return len(vals)


def rank_two():
    examples=0
    for poly in ((1,0,0,0),(2,3,-1,2)):
        ca,cb,cc,cd=poly
        f=lambda x:((ca*x+cb)*x+cc)*x+cd
        for a,q in ((741,2039),(373,2579),(1151,2003),(781,2671)):
            assert gcd(a,q)==1
            w=Fraction(1,215)
            vals=[f(x) for x in range(1,1100)]
            beta=Fraction(9,37)
            raw = [(t,nint(Fraction(a*t,q)-beta)) for t in vals
                   if abs(Fraction(a*t,q)-beta-nint(Fraction(a*t,q)-beta))<=w]
            assert len(raw)>=3
            orig=raw[0]
            xs=[(t-orig[0],j-orig[1]) for t,j in raw]
            assert any(det(x,y) for x in xs for y in xs)
            X=max(t for t,j in raw)-min(t for t,j in raw)
            v1,v2=reduce_scaled(a,q,X,2*w)
            d=det(v1,v2)
            assert abs(d)==1
            coords=[(det(x,v2)//d,det(v1,x)//d) for x in xs]
            assert all((i*v1[0]+j*v2[0],i*v1[1]+j*v2[1])==x
                       for (i,j),x in zip(coords,xs))
            L1=max(abs(i) for i,j in coords)
            L2=max(abs(j) for i,j in coords)
            Y1=Fraction(a*v1[0],q)-v1[1]
            Y2=Fraction(a*v2[0],q)-v2[1]
            assert 2*(L1*abs(Y1)+L2*abs(Y2)) < 1
            if v1[0] or v2[0]:
                h=gcd(abs(v1[0]),abs(v2[0]))
                kernel=(v2[0]//h,-v1[0]//h)
                assert abs(kernel[0])>2*L1 or abs(kernel[1])>2*L2
            assert all(i*v1[0]+j*v2[0]==t for (i,j),(t,m) in zip(coords,xs))
            examples += 1
    return examples


if __name__ == '__main__':
    print('real irrational-stable rank-one true cubic scores:',rank_one())
    print('exact rational pure/nonpure rank-two windows:',rank_two())
