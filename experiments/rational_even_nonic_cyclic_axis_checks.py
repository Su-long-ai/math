"""Exact rational one-place even-t nonic axis obstructions.

Run with SymPy and Singular. SINGULAR_BIN may override the executable.
No finite-field computation is used to assert characteristic-zero exclusion.
"""
import os
import shutil
import subprocess

import sympy as sp


def linear_axis_zero_shear():
    x, v, e, j = sp.symbols("x v e j")
    p = 4*e*x**3+(1+4*j+12*e)*x**2+12*(j+e)*x+12*j+4*e
    sol = sp.solve([p.subs(x,v),sp.diff(p,x).subs(x,v)],(e,j))
    assert sp.factor(sol[j]+v*(v-2)/(4*(v*v+4*v+6))) == 0
    assert sp.factor(sol[e]+3*v*(v+2)/(4*(v+1)**2*(v*v+4*v+6))) == 0
    assert not sp.solve([p.subs(x,-1),sp.diff(p,x).subs(x,-1)],(e,j))
    a = (2-v*v)/(v*(v+2))
    assert sp.factor((p-4*e*(x-a)*(x-v)**2).subs(sol)) == 0
    f = v**4-6*v*v-2*v+6
    assert sp.factor((j+e*a).subs(sol)+f/(4*(v+1)**2*(v*v+4*v+6))) == 0
    assert all(f.subs(v,q) for q in (1,-1,2,-2,3,-3,6,-6))


def coefficient_ideal(axis, nonzero_shear, lift=True):
    u, t, r, j, b = sp.symbols("u t r j b")
    p3 = u**3-j
    forms = {
        "linear": ((u+t)**3+sp.Rational(1,4))*p3**2+3*b*(u+t)**2*u*p3
                  +3*b**2*(u+t)*u**2+b**3,
        "quadratic": ((u+t)**3+sp.Rational(1,4))*p3**2+3*b*(u+t)**2*u**2*p3
                     +3*b**2*(u+t)*u**4+b**3*(u**3+j),
    }
    p = sp.Poly(forms[axis] if nonzero_shear else forms[axis].subs(t,0),u)
    q = u**4
    for v in (3,2,1,0):
        k = 5+v
        q += sp.factor((p.nth(k)-sp.Poly((u-r)*q**2,u).nth(k))/2)*u**v
    f = sp.Poly((u-r)*q**2-p.as_expr(),u)
    assert all(f.nth(v)==0 for v in range(5,10))
    polys = [sp.Poly(f.nth(v),r,t,j,b,domain=sp.QQ).clear_denoms()[1].primitive()[1].as_expr()
             for v in range(4,-1,-1)]
    sat = "t*j*b" if nonzero_shear else "j*b"
    src = r"""
option(redSB);
ring Q=0,(r,t,j,b,ti),dp;
poly pivot=%s;
ideal I=%s,pivot*ti-1;
ideal J=std(I);
if (size(J)==1 && J[1]==1) { print("BASIS_QQ_1"); } else { print("BASIS_FAILED"); print(J); quit; }
%s
quit;
""" % (sat, ",".join(str(f).replace("**","^") for f in polys), r"""
matrix L=lift(I,ideal(1));
poly check=0;
for (int i=1; i<=size(I); i++) { check=check+L[i,1]*I[i]; }
if (check==1) { print("LIFT_CHECKED_IN_QQ"); } else { print("LIFT_FAILED"); }
""" if lift else "")
    exe = os.environ.get("SINGULAR_BIN") or shutil.which("Singular")
    if not exe:
        raise RuntimeError("Singular required for exact QQ ideal membership")
    result = subprocess.run([exe,"-q"],input=src,text=True,capture_output=True,check=True)
    return result.stdout,result.stderr


if __name__ == "__main__":
    linear_axis_zero_shear()
    out,err = coefficient_ideal("linear",True)
    assert "BASIS_QQ_1" in out and "LIFT_CHECKED_IN_QQ" in out, out+err
    print("PASS: rational even-t nonic linear cyclic axis, zero or nonzero shear")
