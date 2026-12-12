from collections import Counter
from cmath import exp
from math import pi


def tri_score_window():
    q=7
    points=set()
    for z0 in range(-q*q,q*q+1):
        allowed=0
        for z1 in range(-q,q+1):
            v0=z0+q*q*z1
            rho=(3*v0)%(q**3)
            rho=min(rho,q**3-rho)
            if 10*q*rho>q**3:
                continue
            allowed+=1
            for z2 in range(-q,q+1):
                points.add(v0+q**3*z2)
        assert allowed<=3
    for a,dprime in ((0,1),(0,31),(0,109),(1,1),(1,3),(2,1)):
        d=q**a*dprime
        W={t//d**3 for t in points if t%d**3==0}
        J=1
        while q**J<=2*max(map(abs,W)):
            J+=1
        assert len({w%q**J for w in W})==len(W)
        allowed_digits=sum(3*a<=z<3*a+J for z in (0,1,3))
        assert len(W)<=3**3*q**allowed_digits
    print("triangular signed chart and exact sliding cube windows",len(points))


def primitive_layer_identity():
    q=5; h=3
    S=(0,1,3,6,12,25,29,37,44)
    C=Counter({0:1})
    for i in range(2*h):
        D=Counter()
        for x,m in C.items():
            for y in S:
                D[x+y*(1 if i<h else -1)]+=m
        C=D
    for i in (0,1,2):
        q0=q**i
        q1=q*q0
        rem=sum(q1*m for t,m in C.items() if t%q1==0)-sum(q0*m for t,m in C.items() if t%q0==0)
        pos=sum(abs(sum(exp(2j*pi*((a*x)%q1)/q1) for x in S))**(2*h) 
                for a in range(q1) if a%q)
        assert abs(pos-rem)<1e-7*max(1,abs(rem))
    print("actual primitive layer from exact real-score collisions",q,h)


if __name__=="__main__":
    tri_score_window()
    primitive_layer_identity()
