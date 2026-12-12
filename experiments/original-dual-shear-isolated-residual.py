"""Both shears on a nonzero greedy determinant of genuine congruence rows."""
from fractions import Fraction
from itertools import product
from math import gcd


def det(matrix):
    a=[list(map(Fraction,row)) for row in matrix]
    n=len(a)
    result=Fraction(1)
    for j in range(n):
        pivot=next((i for i in range(j,n) if a[i][j]),None)
        if pivot is None:
            return Fraction(0)
        if pivot!=j:
            a[j],a[pivot]=a[pivot],a[j]
            result=-result
        value=a[j][j]
        result*=value
        for i in range(j+1,n):
            factor=a[i][j]/value
            for k in range(j+1,n):
                a[i][k]-=factor*a[j][k]
            a[i][j]=0
    return result


def basis(rows):
    echelon=[]
    words=[]
    for a,b in sorted(product(range(len(rows)+1),repeat=2),key=lambda w:(2*w[0]+5*w[1],w)):
        vector=[Fraction(h**a*ell**b) for h,ell in rows]
        for pivot,r in echelon:
            z=vector[pivot]
            if z:
                vector=[t-z*u for t,u in zip(vector,r)]
        pivot=next((i for i,v in enumerate(vector) if v),None)
        if pivot is None:
            continue
        v=vector[pivot]
        echelon.append((pivot,[t/v for t in vector]))
        words.append((a,b))
        if len(words)==len(rows):
            return words
    raise AssertionError("distinct h rows must have full rank")


def main():
    checks=nontrivial=0
    for A,B,d in ((17,-5,77),(6,-7,128),(11,-2,135),(5,-3,121)):
        assert gcd(d,B)==1
        for s in (6,9,12):
            for off in (-5,0,9):
                rows=[]
                for h in range(off,off+s):
                    ell=(-pow(B,-1,d)*(A*h**3-7*A*h+137))%d
                    rows.append((h,ell))
                P=lambda h,ell:A*h**3-7*A*h+137+B*ell
                Q2=lambda h: Fraction(5*h*h,7)-Fraction(13*h,8)+Fraction(10,3)
                words=basis(rows)
                orig=det([[h**a*ell**b for a,b in words] for h,ell in rows])
                real=det([[h**a*(ell-Q2(h))**b for a,b in words] for h,ell in rows])
                modular=det([[h**(a%3)*P(h,ell)**(a//3)*ell**b for a,b in words] for h,ell in rows])
                A_sum=sum(a//3 for a,_ in words)
                assert orig and orig.denominator==1 and orig==real
                assert modular==orig*A**A_sum
                assert modular%(d**A_sum)==0
                assert orig%((d//gcd(A,d))**A_sum)==0
                nontrivial+=bool(A_sum and any(b for _,b in words))
                checks+=1
    assert nontrivial>=20
    print(f"exact simultaneous two-shear checks={checks}; nontrivial both directions={nontrivial}")


if __name__=="__main__":
    main()
