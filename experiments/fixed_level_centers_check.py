"""Check true inhomogeneous fixed-level and anchored ordinary-equality identities."""
from itertools import permutations

def mom(a,b,c,d):
    return tuple(a**e+b**e-c**e-d**e for e in (1,2,3))

def exact_fixed():
    n=0
    C=103;D=2;kap=17
    for a,b,c,d in permutations(range(1,10),4):
        H,K,L=mom(a,b,c,d)
        if not H:continue
        lam=D*((3*C*C+kap)*H+3*C*D*K+D*D*L)
        v=6*C*H+3*D*K
        assert v*v==D*D*(9*K*K-12*H*L)-12*kap*H*H+12*H*lam//D
        Fs=[]
        for x,r in [(a,b),(b,a)]:
            for y,s in [(c,d),(d,c)]:
                h=r-s; k=r*r-s*s; l=r**3-s**3
                delta=x-y;u=x+y
                F=D*D*(9*k*k-12*h*l-3*h*delta**3)-12*kap*h*(h+delta)+12*h*lam//D
                assert (h*v)**2+9*h*delta*D*D*(h*u-k)**2==h*(h+delta)*F
                W=2*C+D*u
                assert F==v*v-6*v*delta*W+9*H*delta*W*W
                Fs.append(F)
        assert Fs[0]-Fs[1]-Fs[2]+Fs[3]==9*H*H*D*D*(a-b)*(c-d)
        assert any(Fs)
        n+=1
    return n

def exact_anchored():
    # For every layout of the true 4+4 equal ordinary and cube sums
    # (1,6,9,17) and (2,3,12,16), compare the two 2+2 levels at C=1.
    A=(1,6,9,17); B=(2,3,12,16)
    C=D=1
    count=0
    for x1,x2,x3,x4 in permutations(A):
        for y1,y2,y3,y4 in permutations(B):
            a,b,c,d=(x1-1,x2-1,y1-1,y2-1)
            anchor=(y3-1,y4-1,x3-1,x4-1)
            H0,K0,L0=mom(*anchor)
            H,K,L=mom(a,b,c,d)
            r=K-K0
            assert r and H==H0 and 3*C*r+D*(L-L0)==0
            candidates=[]
            for x,ap in ((a,b),(b,a)):
                for y,an in ((c,d),(d,c)):
                    h,k,l=(ap-an-H0,ap*ap-an*an-K0,ap**3-an**3-L0)
                    delta=x-y;u=x+y
                    assert h==-delta and r==k+delta*u
                    known=4*delta*l+3*k*k+delta**4
                    assert r*(12*delta*C-6*D*k+3*D*r)==-D*known
                    if not known:
                        assert D*r==2*delta*(2*C+D*u)
                    candidates.append(known)
            assert any(candidates)
            count+=1
    return count
if __name__=="__main__":
    print("PASS exact fixed nonzero score conics and paired selection:",exact_fixed())
    print("PASS anchored divisor at zero shifted ordinary defect:",exact_anchored())
