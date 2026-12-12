"""Finite controls for the exact source-adaptive quadratic and quartic receivers."""
from collections import defaultdict
from itertools import combinations_with_replacement
from sympy import Matrix, groebner, symbols

E = (1,-1,1,-1)


def score(p,k=2):
    return sum(x**3+k*x for x in p)


def finite_charts(p,r):
    assert p!=r and score(p)==score(r)
    assert sum(p)!=sum(r)
    assert all(p[i]+p[j]!=r[i]+r[j] for i in (0,2) for j in (1,3))
    c=[e*(x-y) for e,x,y in zip(E,p,r)]
    V=symbols("x y z")
    pass_count=0
    for slot in range(4):
        X=list(V)
        X.insert(slot,1)
        F3=sum(x**3 for x in X)
        Q2=sum(e*x**2 for e,x in zip(E,X))
        Q4=sum(e*x**4 for e,x in zip(E,X))
        CD=sum(a*x**3 for a,x in zip(c,X))
        g4=groebner([F3,Q4,CD],*V,order="grevlex")
        assert g4.is_zero_dimensional or g4.polys[0].as_expr()==1
        pass_count += 1
        for q in (-7,0,13):
            L=sum((a+q)*x for a,x in zip(c,X))
            g2=groebner([F3,Q2,L],*V,order="grevlex")
            assert g2.is_zero_dimensional or g2.polys[0].as_expr()==1
            pass_count += 1
    return pass_count


def line_checks():
    P=(1,13,16,18)
    R=(13,1,18,16)
    assert score(P)==score(R)
    assert P[0]+P[1]==R[0]+R[1] and P[2]+P[3]==R[2]+R[3]
    c=[e*(p-r) for e,p,r in zip(E,P,R)]
    a,b=symbols("a b")
    q=(a,-a,b,-b)
    assert sum(x**3 for x in q).expand()==0
    assert sum(e*x**4 for e,x in zip(E,q)).expand()==0
    assert sum(v*x**3 for v,x in zip(c,q)).expand()==0
    assert sum(e*x*x for e,x in zip(E,q)).expand()==0
    assert sum(v*x for v,x in zip(c,q)).expand()==0
    # The explicit gradients are independent on generic real infinity lines.
    cnt=0
    for a in range(-5,6):
        for b in range(-5,6):
            if not a or not b or a==b:
                continue
            q=(a,-a,b,-b)
            grad1=[3*x*x for x in q]
            grad2=[4*e*x**3 for e,x in zip(E,q)]
            assert Matrix([grad1,grad2]).rank()==2
            cnt+=1
    return cnt


def real_pair_uniqueness():
    C=defaultdict(list)
    for a,b in combinations_with_replacement(range(-100,101),2):
        C[a**3+b**3,a**4+b**4].append((a,b))
    assert max(map(len,C.values()))==1
    return len(C)


def source_top_checks(p,r):
    X=symbols("x1 x2 x3 x4")
    for nu,lam in ((-2,5),(0,7),(8,-4)):
        Wp=sum(e*(x-a)**4 for e,x,a in zip(E,X,p))+nu*sum((x-a)**3 for x,a in zip(X,p))
        Wr=sum(e*(x-a)**4 for e,x,a in zip(E,X,r))+lam*sum((x-a)**3 for x,a in zip(X,r))
        diff=(Wp-Wr-(nu-lam)*sum(x**3 for x in X)).expand()
        for e,a,b,x in zip(E,p,r,X):
            high=diff.coeff(x,3)
            assert high==-4*e*(a-b)
    return 12


if __name__=="__main__":
    p,r=(1,13,16,18),(2,5,14,21)
    print("true nonpure sources",p,r,score(p),sum(p),sum(r))
    print("exact projective charts",finite_charts(p,r))
    print("actual matched-pair contained line, generic transverse directions",line_checks())
    print("finite real pair uniqueness keys",real_pair_uniqueness())
    print("source-adaptive nonzero cubic tops checked",source_top_checks(p,r))
