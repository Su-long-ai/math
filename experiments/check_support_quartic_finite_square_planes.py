from itertools import product, combinations
from sympy import Matrix, symbols, expand


def good(A,i):
    a=A[0]
    b,c=(A[j] for j in range(1,4) if j!=i)
    return not (b==c or (b==0 and a==c) or (c==0 and a==b))


def distinct(A,i,j):
    return any(A[k] for k in range(4) if k not in (i,j))


def finite_case(A):
    a=A[0]
    b=tuple(sorted(A[1:]))
    if b[0]==b[1]==b[2]!=0:
        return True # q-pencil.
    if a:
        return b in {tuple(sorted((0,0,a))),tuple(sorted((0,a,a)))}
    return any(b==tuple(sorted((0,s,s))) for s in A[1:] if s)


def main():
    cases=0
    for A in product(range(-5,6),repeat=4):
        if sum(bool(x) for x in A)<=1:
            continue
        if any(good(A,i) and good(A,j) and distinct(A,i,j) for i,j in combinations((1,2,3),2)):
            continue
        assert finite_case(A), A
        cases+=1
    gluing=Matrix([[1,1,0],[0,1,1],[1,0,1]])
    assert gluing.det()==2
    u,x,y,z=symbols('u x y z')
    f=u**3+x**3+y**3+z**3
    # All four coordinate residual plane substitutions used in the proof.
    assert expand(f.subs(z,-u-x-y)+3*(u+x)*(u+y)*(x+y))==0
    assert expand(f.subs(y,-u-x)-(z**3-3*u*x*(u+x)))==0
    assert f.subs(x,-u)==y**3+z**3
    assert f.subs(y,-x)==u**3+z**3
    print(f'PASS: {cases} exact finite-profile failures of a transverse pair, three-line gluing determinant, four plane models')


if __name__=='__main__':
    main()
