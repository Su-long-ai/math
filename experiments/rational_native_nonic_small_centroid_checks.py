"""Exact rational trace/norm and small-centroid nonic elimination.

Run with SymPy and Singular. SINGULAR_BIN may override the executable.
The final ideal arithmetic is over QQ, not inferred from finite fields.
"""
import os
import shutil
import subprocess

import sympy as sp


def traces():
    x, k, H, A, B = sp.symbols("x k H A B")
    u = sp.Matrix([[0, 0, H], [1, 0, 3*k], [0, 1, 0]])
    a = A*u + B*(u*u - 2*k*sp.eye(3))
    p = k*A**2 + H*A*B + k*k*B**2
    n = H*A**3 + 6*k*k*A**2*B + 3*k*H*A*B**2 + (H*H-2*k**3)*B**3
    assert sp.expand(a.charpoly(x).as_expr() - (x**3 - 3*p*x - n)) == 0


def zero_shear():
    X, a, c = sp.symbols("X a c")
    J = sp.Poly(sp.cancel((1-(1+X)*(1+a*X+c*X**2)**3)/X), X)
    p = sp.Poly(-J.as_expr()/c**3, X)
    u = p.nth(5)/2
    v = (p.nth(4)-u**2)/2
    w = (p.nth(3)-2*u*v)/2
    P = sp.Poly((X**3+u*X**2+v*X+w)**2-p.as_expr(),X)
    e1 = sp.fraction(sp.factor(P.nth(1)))[0]
    # The sign of this numerator is immaterial for its ideal/resultant.
    e0 = sp.fraction(sp.factor(P.nth(0)))[0]
    g = 27*c**7 + 1404*c**6 + 5625*c**5 - 102311*c**4 - 853551*c**3 - 1582659*c**2 - 932391*c + 59049
    value = sp.factor(sp.resultant(e1, e0, a) / (c**17*g))
    assert value in (-2**36,2**36)
    assert g.subs(c,0)%2 == g.subs(c,1)%2 == sp.Poly(g,c).LC()%2 == 1


def cyclic_shear():
    R, h, j, w, b, q, s, beta, K = sp.symbols("R h j w b q s beta K")
    H = R+h
    kappa = sp.Rational(1,4)-b**6/256
    A = -3*w*w*(R*R+s*R+q)
    B1 = A**3+(3*H/b**2)*(b*w)**2*R*A**2+H*(b*w)**3*R**3+(3*b**2/8)*(b*w)*R**2*A+kappa*(R**2-h*R+h**2)
    P1 = sp.Poly(sp.expand(B1),R)
    assert sp.expand(P1.nth(5)-27*w**6*(h-s)) == 0
    assert sp.expand(P1.nth(4).subs(s,h) + 27*w**6*q + b**3*w**3/8) == 0
    assert sp.expand(P1.nth(3).subs({s:h,q:-b**3/(216*w**3)}) - b**3*w**3*h/8) == 0
    s0 = h+2*j
    B2 = R*(R+s0)**2*j*((j+2*h)*R+h*j) + beta*(8*H*(R+j)**3-9*R**2*(R+s0)*(R+j)) + K*(R**2-h*R+h**2)
    P2 = sp.Poly(sp.expand(B2),R)
    assert sp.expand(P2.nth(4) - (j*(j+2*h)-beta)) == 0
    assert sp.expand(P2.nth(3).subs(beta,j*(j+2*h)) - j*(2*h*h+4*h*j+j*j)) == 0


def noncyclic_shear():
    R,k,d,a,c,J,v = sp.symbols("R k d a c J v")
    H = R-k*(1+k)
    A = -3*R**2+a*R+c
    B = (d+3*k)*R+c
    P = k*A*A+H*A*B+k*k*B*B
    N = H*A**3+6*k*k*A*A*B+3*k*H*A*B*B+(H*H-2*k**3)*B**3
    F = sp.Poly(8*d*d*R*(N-c**3*k*(k-1)**3)+24*P*P+3*d**4*R*R*P+8*J*d*d*R**4,R)
    assert sp.expand(F.nth(7)-72*d*((a-3*k*(k+1))*(d+6*k)+6*c)) == 0
    sub = {a:3*k*(k+1)-6*v,c:(d+6*k)*v}
    assert all(F.nth(i).subs(sub).expand()==0 for i in (0,1,7,8))
    # Divide the four raw equations only by their known nonzero factors.
    pivot = {6:d,5:d,3:v*(d+6*k),2:v*v*(d+6*k)**2}
    polys = [sp.Poly(sp.cancel(F.nth(i).subs(sub)/pivot[i]),v,d,k).primitive()[1].as_expr() for i in (6,5,3,2)]
    src = r"""
option(redSB);
ring Q=0,(v,d,k,ti),dp;
poly pivot=d*k*(k-1)*(k+1)*v*(d+6*k);
ideal I=%s,pivot*ti-1;
ideal J=std(I);
if (size(J)==1 && J[1]==1) { print("BASIS_QQ_1"); } else { print("BASIS_FAILED"); }
matrix L=lift(I,ideal(1));
poly check=0;
for (int i=1; i<=size(I); i++) { check=check+L[i,1]*I[i]; }
if (check==1) { print("LIFT_CHECKED_IN_QQ"); } else { print("LIFT_FAILED"); }
quit;
""" % ",".join(str(f).replace("**","^") for f in polys)
    exe = os.environ.get("SINGULAR_BIN") or shutil.which("Singular")
    if not exe:
        raise RuntimeError("Singular required for exact QQ ideal membership")
    check = subprocess.run([exe,"-q"],input=src,text=True,capture_output=True,check=True)
    assert "BASIS_QQ_1" in check.stdout and "LIFT_CHECKED_IN_QQ" in check.stdout, check.stdout+check.stderr


if __name__ == "__main__":
    traces()
    zero_shear()
    cyclic_shear()
    noncyclic_shear()
    print("PASS: exact rational small-centroid nonic obstructions in all three sectors")
