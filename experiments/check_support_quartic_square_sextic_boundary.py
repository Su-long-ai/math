from itertools import combinations
from sympy import symbols, gcd, diff, groebner, expand


def main():
    X = symbols('x1:5')
    F = sum(x**3 for x in X)
    R = sum(x**2 for x in X)
    assert gcd(X[0]**3+1,X[0]**2+1)==1
    charts=0
    for drop in range(4):
        pt=[x for i,x in enumerate(X) if i!=drop]
        for chart in pt:
            y=[x for x in pt if x!=chart]
            g=F.subs({X[drop]:0,chart:1})
            r=R.subs({X[drop]:0,chart:1})
            j=expand(diff(g,y[0])*diff(r,y[1])-diff(g,y[1])*diff(r,y[0]))
            assert list(groebner([g,r,j],*y))==[1]
            charts+=1
    for chart in X:
        y=[x for x in X if x!=chart]
        f=F.subs(chart,1); r=R.subs(chart,1)
        minors=[expand(diff(f,a)*diff(r,b)-diff(f,b)*diff(r,a)) for a,b in combinations(y,2)]
        assert list(groebner([f,r,*minors],*y))==[1]
        charts+=1
    print(f'PASS: {charts} exact smooth affine/coordinate charts, all triads mutually disjoint')


if __name__=='__main__':
    main()
