"""Near-diagonal CP47 expansions and symmetric source-pole constraints."""
from fractions import Fraction as F
from itertools import product


def S(a,b,k):
    return a*a+a*b+b*b+k


def B(a,b,x,y,k):
    return (a-x)*S(b,y,k)-(b-y)*S(a,x,k)


def qadd(a,b): return a[0]+b[0],a[1]+b[1]


def qmul(a,b): return a[0]*b[0]-a[1]*b[1]/12,a[0]*b[1]+a[1]*b[0]


def qscale(a,c): return a[0]*c,a[1]*c


def qinv(a):
    d=a[0]**2+a[1]**2/12
    return a[0]/d,-a[1]/d


def log_geom(aa,bb,g,delta):
    X=(F(1,2),g); Y=(F(-1,2),g)
    iX,iY=qinv(X),qinv(Y)
    return qadd(qmul(delta,qadd(qscale(iX,2),qscale(iY,-1))),
                qneg(qmul((F(0),2*g),qadd(qscale(iX,aa),qscale(iY,-bb)))))


def qneg(a): return qscale(a,-1)


def main():
    jets=0
    for T,q,j,m,k in product(map(F,(3,5,8,11)),map(F,(1,2,4)),map(F,(-4,1,3)),map(F,(-2,5)),(-3,0,2)):
        x,y=m+j/2,m-j/2
        wanted=(-(2*j+q)*T*T+(-2*j*m+2*j*q+2*m*q+q*q)*T
                -j**3/4-j*k+j*m*m+j*m*q-j*q*q/2+k*q+2*m*m*q-m*q*q)
        assert B(T,T-q,x,y,k)==wanted
        jets+=1
    checks=0
    for J,a,b,c,d,k in product(map(F,(1,4,7)),map(F,(2,3)),map(F,(-2,5)),map(F,(3,7)),map(F,(-3,2)),(-5,0,2)):
        if a==b or c==d: continue
        q,r=a-b,c-d
        U,U1=S(a,b,k)-J*q/4,S(c,d,k)-J*r/4
        if not U or not U1: continue
        L=log_geom(a,b,F(1),(F(0),-J/2))
        R=log_geom(c,d,F(-1),(F(0),J/2))
        diff=qadd(L,qneg(R))
        assert diff[1]==-3*(a+b+c+d+3*J/2)
        assert diff[0]+J*J*(q/U-r/U1)/4==(r-q)/2+J*J*(q/U-r/U1)/4
        checks+=1
    print(f"PASS: {jets} exact native near-diagonal denominator checks and {checks} conjugate source-pole log checks")


if __name__=="__main__":
    main()
