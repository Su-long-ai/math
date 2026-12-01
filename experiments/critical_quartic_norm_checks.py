"""Exact integer tests for the quadratic norm, its return map and local guards."""
from itertools import product
from math import gcd
def vp(a,p):
    i=0
    while a and a%p==0:
        i+=1;a//=p
    return i if a else 10**5
def ceildiv(x,y):return -((-x)//y)
def test():
    tuples=classes=0
    for c,y,z,k in product(range(-6,7),range(-6,7),range(-6,7),range(-2,3)):
        f=lambda t:t**3+k*t
        U=f(y)+f(z)-f(c);S=y+z;w=y-z;m=2*c+S;B=S-c;K=c*c-y*y-z*z
        N=2*w*w+S*S-S*m+m*m+4*k
        assert m**3+4*k*m+8*U==3*S*N
        assert 4*(N-4*k)==8*w*w+(2*S-m)**2+3*m*m
        assert 3*S*(B*B+K)==2*(f(B)-U)
        assert 3*S-2*B==m
        if S and N:
            assert ((m**3+4*k*m+8*U)//(3*N),(m-S)//2)==(S,c)
        tuples+=1
    for p in (2,3,5,7,11):
        for e in range(1,13):
            q=p**e
            if q>8000: break
            for k in (-3,-1,0,1,2,3,10):
                # Group all possible U via the constant term, including unit and nonunit.
                sets={}
                for m in range(q):
                    a=(m**3+4*k*m)%q
                    if k:
                        # B=(v_p(4k)+2v_p(3))/2.
                        ie=max(0,ceildiv(2*e-vp(4*k,p)-2*vp(3,p),4))
                    else:
                        v=vp(a,p)
                        ie=ceildiv(e,3) if v>=e else e-2*(v//3)
                        j=min(e,v)//3
                        assert 2*ie>=e-j
                    sets.setdefault(a,set()).add(m%p**ie)
                assert max(map(len,sets.values()))<=3,(p,e,k)
                classes+=len(sets)
    print('PASS:',tuples,'integer signed-triple norm/lift fixtures;',classes,'prime-power congruence fibres (all residues at each tested modulus).')
if __name__=='__main__':test()
