"""Physical tests of the full additive CP reduced-denominator receiver."""
from fractions import Fraction
from math import gcd

FIXTURES = (
   # kappa, true source, true target, exact t, H, (q0_off, den_off, primitive_direction_off)
   (0, (27,91,44,123), (83,70,26,94), 1041795, Fraction(-74263500,11), (77,11,7)),
   (1, (104,93,78,15), (87,96,25,45), -150722, Fraction(14024394,83), (1660,83,1660)),
   (-5, (98,33,24,7), (103,56,66,64), 891534, Fraction(-670967,15), (2,1,2)),
   (1, (72,40,18,29), (92,115,38,104), 327848, Fraction(-650012), (5,1,1)),
   (0, (59,43,7,16), (80,15,75,35), 129625, Fraction(437432), (7,1,1)),
   (1, (50,68,48,30), (42,58,60,40), -273060, Fraction(68410), (1,1,1)),
   (1, (76,70,54,49), (72,77,85,91), 56162, Fraction(0), (1,1,1)),
   (0, (36,64,58,16), (26,66,55,31), -406504, Fraction(-54432), (1,1,1)),
   (1, (17,25,33,38), (47,15,125,123), 8220, None, None),
)

def exterior(z, K):
    z=abs(z)
    assert z and K
    while (d:=gcd(z,K)) > 1:
        z//=d
    return z

def rad(z):
    z=abs(z); out=1; p=2
    while p*p<=z:
        if z%p==0:
            out*=p
            while z%p==0:
                z//=p
        p+=1
    return out*z

def check(c3,c1,E,F,expected_t,expected_H=None,expected_out=None):
    x,y,u,v=E;a,b,c,d=F
    assert len(set(E+F))==8 and min(E+F)>0
    f=lambda X:c3*X**3+c1*X
    j,k,r,s=x-y,u-v,a-b,c-d
    t=f(x)-f(y)-f(u)+f(v)
    D=f(x)-f(y)-f(a)+f(b)
    assert t==expected_t==f(a)-f(b)-f(c)+f(d)!=0
    assert D==f(u)-f(v)-f(c)+f(d)
    assert j and k and r and s and j-r and k-s
    assert f(a)!=f(b) and f(c)!=f(d)
    wp,vp=j-r,k-s
    h=gcd(wp,vp)
    alpha,beta=wp//h,vp//h
    assert gcd(alpha,beta)==1
    Q=h*alpha*beta
    Lambda=j*beta+k*alpha
    H=D*(Fraction(r,wp)+Fraction(k,vp))
    assert H==Fraction(D*(Lambda-Q), Q)
    assert expected_H is None or expected_H==H
    K=3*c3*j*k*(x+y)*(u+v)
    gplus1,gminus1=gcd(a-x,b-y),gcd(a+y,b+x)
    gplus2,gminus2=gcd(c-u,d-v),gcd(c+v,d+u)
    assert (D + 3*c3*j*(b-y)*(b+x))%wp==0
    assert (D + 3*c3*k*(d-v)*(d+u))%vp==0
    assert gplus1*gminus1 % exterior(gcd(D,wp),K)==0
    assert gplus2*gminus2 % exterior(gcd(D,vp),K)==0
    assert (f(c)-f(u))%gplus2==(f(d)-f(v))%gplus2==0
    assert (f(c)+f(v))%gminus2==(f(d)+f(u))%gminus2==0
    q0=abs(Q)//gcd(Lambda,Q)
    assert q0==Fraction(Lambda,Q).denominator
    B=H.denominator
    assert B==q0//gcd(D,q0)
    assert exterior(q0,K)==exterior(B,K)*exterior(gcd(D,q0),K)
    out=(exterior(q0,K),exterior(B,K),exterior(alpha*beta,K))
    assert expected_out is None or out==expected_out
    assert out[0]%out[2]==0
    assert out[0]//out[1]<=gplus1*gminus1*gplus2*gminus2
    assert gcd(out[2],Lambda)==1
    assert rad(out[1])==exterior(rad(B),K)
    if Lambda:
        assert Lambda%gcd(Q,Lambda)==0
        assert (q0*gcd(Q,Lambda))* (1 if alpha*beta>0 else -1)==Q
    else:
        assert H==-D and k*r+j*s==2*j*k
        assert (k**3*(f(b+2*j)-f(b)-t))%s==0
    C=4*t-c3*(r**3-s**3)-4*c1*(r-s)
    X,Y=a+b,c+d
    assert C==3*c3*(r*X*X-s*Y*Y)
    if C:
        assert (r*X)**2-r*s*Y*Y==r*C//(3*c3)
        assert (r*C)%(3*c3)==0
    else:
        assert (4*t)%(r-s)==0
    return bool(Lambda),bool(C),H

if __name__=="__main__":
    exceptional_l, exceptional_c = 0,0
    for kap,E,F,t,H,off in FIXTURES:
        for c3 in (1,7):
            l,c,_=check(c3,c3*kap,E,F,c3*t,
                        None if H is None else c3*H,off if c3==1 else None)
            exceptional_l+=not l
            exceptional_c+=not c
    # A genuine degenerate fixed-gap family with many distinct H numerators.
    # It tests why the O(n) per-source allowance here cannot just be omitted.
    words=set()
    E=(17,25,33,38)
    for m in range(41,81):
        F=(m+16,m-16,4*m+1,4*m-1)
        if len(set(E+F))!=8:
            continue
        l,c,H=check(1,1,E,F,8220)
        assert l and not c
        words.add(H)
    assert exceptional_l and exceptional_c and len(words)>35
    assert len({H.denominator for H in words})<=4
    print(f"{2*len(FIXTURES)} genuine pairs and {len(words)} family words; "
          f"{exceptional_l} zero-Lambda and {exceptional_c} zero-Pell RHS hardcoded checks.")
