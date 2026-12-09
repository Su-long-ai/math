"""True integer native-lag counterexamples to sixteen-recut simultaneous liveness."""
from itertools import product
from math import prod

fixtures = [
    (0, 23, (6,35,76,67), (4,18,56,8), -180872, 8, 8),
    (1, 31, (6,26,33,45), (11,43,61,70), 37820, 6, 6),
    (1, 43, (36,55,73,54), (8,46,69,42), -351310, 8, 8),
    (3, 67, (17,46,69,52), (26,55,78,70), -280462, 6, 6),
    (1,103, (26,51,70,63), (22,5,66,41), -208060, 8, 8),
]
for kappa, q, X, Y, lag, expected_h, expected_i in fixtures:
    f = lambda u: u**3+kappa*u
    t = lambda r: f(r[0])+f(r[3])-f(r[1])-f(r[2])
    pscore = lambda u: min(f(u)%q,(-f(u))%q)
    assert t(X) == t(Y) == lag != 0 and lag%q == 0 and q%4==3
    s = set(map(pscore, X+Y))
    assert len(set(X+Y))==len(s)==8 and 0 not in s
    h_count = i_count = 0
    for sa, sb, sA, sB in product((0,1),repeat=4):
        a,b,y,v = X[3*sa],X[1+sb],X[2-sb],X[3-3*sa]
        A,B,Z,V = Y[3*sA],Y[1+sB],Y[2-sB],Y[3-3*sA]
        assert t((a,b,y,v))== t((A,B,Z,V))==lag
        C=f(a)-f(y)-f(A)+f(Z)
        assert C==f(b)-f(v)-f(B)+f(V)
        ell,e,x,z=a-b,y-v,A-B,Z-V
        G=f(a)-f(b)-f(A)+f(B)
        j,r,k,s0=a-y,A-Z,b-v,B-V
        hf=(G,ell*e-x*z,ell-x,e-z)
        mf=(C,j-r,k,s0,k-s0,j*k-r*s0)
        H=bool(prod(hf)%q)
        I=bool(prod(mf)%q)
        assert not (H and I), (q, (sa,sb,sA,sB), hf,mf)
        h_count+=H
        i_count+=I
    assert (h_count,i_count)==(expected_h,expected_i)
print("PASS: 5 true q|t private octets, all 80 genuine recuts, no jointly live literal word")
