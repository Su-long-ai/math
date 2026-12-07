"""Exact branch/eigen and nine-line cube rigidity checks."""
from itertools import product
import sympy as s

def plus(a,b):
    return (a[0]+b[0],a[1]+b[1])
def neg(a):
    return (-a[0],-a[1])
def mul(a,b):
    return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]-a[1]*b[1])
def summ(xs):
    out=(0,0)
    for x in xs:
        out=plus(out,x)
    return out

omega=[(1,0),(0,1),(-1,-1)]
# Values of an honest affine-linear form in T at T=1,ω,ω² have zero further Fourier mode.
def linear(vals):
    return summ(mul(omega[j],v) for j,v in enumerate(vals))==(0,0)
def form_value(coeffs,j):
    return plus(coeffs[0],mul(coeffs[1],omega[j]))

forms=[((1,0),(0,0)),((0,0),(1,0)),((2,0),(1,0)),((1,1),(3,-1))]
for la,lb in product(forms,repeat=2):
    A=[form_value(la,i) for i in range(3)]
    B=[form_value(lb,j) for j in range(3)]
    assert (0,0) not in A+B
    accepted=[]
    for ex in product(range(3),repeat=4):
        M=[[0,0,0],[0,ex[0],ex[1]],[0,ex[2],ex[3]]]
        if not all(linear([mul(B[j],omega[M[i][j]]) for j in range(3)]) for i in range(3)):
            continue
        if not all(linear([mul(A[i],omega[-M[i][j]%3]) for i in range(3)]) for j in range(3)):
            continue
        accepted.append(ex)
    assert accepted==[(0,0,0,0)]
print("1296 exact possible normalized μ3 phase patterns, only separable cube for each model")

g=3
solutions=[(g0,r) for g0 in range(1,4) for r in range(12)
           if 2*g-2==3*(2*g0-2)+2*r]
assert solutions==[(1,2)]
assert [e for e in product([1,2],repeat=2) if sum(e)%3==0]==[(1,2),(2,1)]
assert (-(1+2)//3,-2*((1+2)//3)+1)==(-1,-1)

A,B,X,Y,u,v=s.symbols("A B X Y u v")
G=s.groebner([X**3-A,Y**3-B],X,Y,A,B,u,v)
N=G.reduce((u*X+v*Y)**3)[1]
assert s.expand(N)==A*u**3+B*v**3+3*u**2*v*X**2*Y+3*u*v**2*X*Y**2
print("opposite Kummer weights and noncancelling two-shore affine critical values checked")
