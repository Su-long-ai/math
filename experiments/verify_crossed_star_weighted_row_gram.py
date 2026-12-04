#!/usr/bin/env python3
"""Exact weighted one-sided Gram ledger; no prediction of cubic rich geometry."""
from fractions import Fraction as F

def leg(x,p):
    z = pow(x % p,(p-1)//2,p)
    return 0 if not z else (1 if z == 1 else -1)

def exact_gram(p):
    # A synthetic nonprincipal translate family with three duplicates at most.
    # This validates the new weighted estimate, not the original curve lemma.
    n = (p+3)//4
    root = [(i//3 if i<9 else i-6) for i in range(n)]
    Y = list(range(p))
    J = list(range(0,p,3))
    WI = [1+(5*i+1)%11 for i in range(n)]
    WJ = [1+(13*j+1)%11 for j in J]
    m = max(WI+WJ)
    rows = [[leg(y-r,p) for y in Y] for r in root]
    checks = 0
    for tags in range(1,9):
        ai = [(i%tags, 1-2*(i%2)) for i in range(n)]
        bj = [(j%tags, 1-2*((j//3)%2)) for j in J]
        row_sum = [[sum(WI[i]*sign*rows[i][z]
                        for i,(lab,sign) in enumerate(ai) if lab==c)
                    for c in range(tags)] for z in Y]
        cut = sum(WJ[j0]*sign*row_sum[z][lab] for j0,(z,(lab,sign))
                  in enumerate(zip(J,bj)))
        full = sum(x*x for row in row_sum for x in row)
        actual = sum(WI[i]*WJ[j0]*ai[i][1]*bj[j0][1]*rows[i][z]
                     for i in range(n) for j0,z in enumerate(J)
                     if ai[i][0]==bj[j0][0])
        assert cut==actual
        pairwise,bad,good = 0,0,0
        for i in range(n):
            for k in range(n):
                g = sum(a*b for a,b in zip(rows[i],rows[k]))
                assert g == (p-1 if root[i]==root[k] else -1)
                if ai[i][0] != ai[k][0]:
                    continue
                pairwise += WI[i]*WI[k]*ai[i][1]*ai[k][1]*g
                if root[i]==root[k]:
                    bad += abs(WI[i]*WI[k]*g)
                else:
                    good += abs(WI[i]*WI[k]*g)
                checks += 1
        assert full==pairwise
        assert full<=bad+good
        assert bad<=3*p*m*sum(WI)
        assert good<=sum(WI)**2
        assert cut*cut<=sum(w*w for w in WJ)*full<=m*sum(WJ)*full
    return checks

def true_c4_fixture():
    p,t,r,s = 521,9899,11,35
    stars = [(17,(7,24),(31,12)),(22,(38,42),(62,60)),
             (32,(82,84),(6,2)),(43,(21,46),(5,36)),(74,(49,81),(10,72))]
    assert len({r,s,*[z for x,a,b in stars for z in (x,*a,*b)]})==27
    f = lambda a:a**3
    q = lambda a,b:a*a+a*b+b*b
    inv = lambda a:pow(a%p,-1,p)
    def phi(c,d):
        x,y = c
        z,w = d
        return ((x-y)*q(z,w)-(z-w)*q(x,y))*(f(z)-f(x))*inv(
                 (z-x)*q(w,y)-(w-y)*q(z,x)) % p
    def h(c,e,d,v):
        return phi(c,e)*phi(d,v)*inv(phi(c,d)*phi(e,v))%p
    for x,a,b in stars:
        assert f(a[1])-f(a[0])==f(x)-f(r)+t
        assert f(b[1])-f(b[0])==f(x)-f(s)+t
    old = [[0]*5 for _ in stars]
    exact_pair = []
    for i,(x,a,b) in enumerate(stars):
        for j,(y,c,d) in enumerate(stars):
            if i == j:
                continue
            D = h((r,x),a,(s,y),d)*inv(h((r,y),c,(s,x),b))%p
            X,Y,J,K = x+y,r+s,y-x,s-r
            F0 = X*X+X*Y-2*r*s
            G0 = 2*x*y-X*Y-Y*Y
            S = (J*G0-K*F0)*(J*q(r,s)-K*q(x,y))*inv(
                  (J*G0+K*F0)*(J*q(r,s)+K*q(x,y)))%p
            vx = phi((r,x),a)*inv(phi((s,x),b))%p
            vy = phi((r,y),c)*inv(phi((s,y),d))%p
            recut = -S*phi(b,c)*inv(phi(a,d))*vx*inv(vy)%p
            assert D==recut and D!=0
            old[i][j] = D
            exact_pair.append((i,j,D))
    assert len(exact_pair)==20
    weights = [1,3,4,7,11]
    for mod in range(1,6):
        for j_set in ([2,3,4],[1,2,4],[0,1,3]):
            i_set = sorted(set(range(5))-set(j_set))
            row_sum = {(j,c):sum(weights[i]*leg(old[i][j],p)
                                 for i in i_set if i%mod==c)
                       for c in range(mod) for j in j_set}
            assert sum(weights[j]*row_sum[j,j%mod] for j in j_set)==sum(
                 weights[i]*weights[j]*leg(old[i][j],p)
                 for i in i_set for j in j_set if i%mod==j%mod)
    return len(exact_pair)

def exponent_check():
    tested=0
    for m in range(176,201):
        u = F(m,100)
        h = (2*u-1)/5
        gain=(4*u-7)/20
        assert h>F(1,2)
        assert h/2-F(1,4)==(4*u-6-2*h)/16==gain
        assert min(h-F(1,2),F(1,4),4*u-7)>=gain
        tested+=1
    return tested

if __name__ == "__main__":
    print("weighted row Gram regression PASS:", sum(map(exact_gram,(47,79,151,263))),
          "weighted comparisons;",true_c4_fixture(),"true crossed phases;",
          exponent_check(),"exact exponent checks")
