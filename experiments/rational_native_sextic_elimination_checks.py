#!/usr/bin/env python3
"""Exact rational sextic normalization, ideal membership, and mod-7 exclusion.

Requires SymPy and Singular (set SINGULAR_BIN if not on PATH).
The Gröbner computation is in characteristic zero.
"""
import os
import subprocess

import sympy as sp


def main():
    u, k, h, ell, m, A, B, b, c, d = sp.symbols("u k h ell m A B b c d")
    R = u**3-3*k*u-h
    Z = -3*(u**2+ell*u+m)*R + A*(u**2-2*k)+B*u
    T = 6*R**2+b*Z+c*R+d
    G = sp.Poly(4*Z**3+R*(3*T**2+R**2), u)
    sub = {}
    for exp, v, pivot in [(14,b,-108),(13,m,-324),(12,c,36),(11,B,108),(9,d,36)]:
        rhs = sp.Poly(sp.expand(G.nth(exp).subs(sub)), v)
        assert rhs.degree() == 1 and sp.expand(rhs.LC()-pivot) == 0
        sub[v] = sp.factor(-rhs.nth(0)/pivot)
    assert sub[b] == -3*ell
    assert sp.expand(sub[m]-(3*ell**2-8*k)/4) == 0
    assert sp.expand(sub[c]-3*(-4*A+8*h+12*k*ell-5*ell**3)/4) == 0
    assert sp.expand(sub[B]-(8*A*ell+48*k**2-24*k*ell**2+3*ell**4)/16) == 0
    residue = sp.rem((A*(u**2-2*k)+B*u)**3, R, u).expand()
    field = A*A*k*k + A*B*h + k*B*B
    assert sp.expand(residue.coeff(u,2)-3*A*field) == 0
    assert sp.expand(residue.coeff(u,1)-3*B*field) == 0

    rels = [G.nth(e).subs(sub) for e in (8,6,5,4,3,2,1)] + [field.subs(sub)]
    rels = [sp.Poly(p,A,h,k,ell).clear_denoms()[1].primitive()[1].as_expr() for p in rels]
    p8 = 1215*A**8-7020*A**6-486*A**4-108*A**2-1
    p40_coeff = [
        1937102445, 49232694240, 67904654913162, 4210896257671176,
        84551472638322741, 741074001929205696, 2961195693716343384,
        5196578341126068576, 24790837040715768858, 112362544949272511232,
        -50421415320011789476, 759614381634072650416, 273136950496044456914,
        -25514437453849045696, -3761282618894397672, -530378323096054176,
        -44872126615838439, 74897325764640, 15063722762922,
        -131126853240, 146967129,
    ]
    p40 = sum(coeff*A**(40-2*j) for j,coeff in enumerate(p40_coeff))
    for p,lead,values in [
        (p8,4,[6,5,5,4,4,5,5]), (p40,5,[1,2,5,2,2,5,2]),
    ]:
        q = sp.Poly(p,A)
        assert q.LC()%7 == lead != 0
        assert [q.eval(j)%7 for j in range(7)] == values and all(values)
    def sir(p):
        return str(p).replace("**","^")

    script = ("ring r=0,(A,h,k,ell),dp;\n"
        + "ideal I="+",\n".join(map(sir,rels))+";\n"
        + "ideal J=std(I);\n"
        + "ideal W=eliminate(J,h*k*ell);\n"
        + "poly P="+sir(sp.expand(p8*p40))+";\n"
        + 'if(size(W)==1 && W[1]==P){print("NATIVE_SEXTIC_CERTIFICATE_PASS");}else{print("NATIVE_SEXTIC_CERTIFICATE_FAIL");};\nquit;\n')
    ran = subprocess.run([os.environ.get("SINGULAR_BIN","Singular"),"-q"],
                         input=script,text=True,capture_output=True,check=True,timeout=180)
    assert "NATIVE_SEXTIC_CERTIFICATE_PASS" in ran.stdout, ran.stdout+ran.stderr
    assert "NATIVE_SEXTIC_CERTIFICATE_FAIL" not in ran.stdout, ran.stdout
    print("PASS: exact QQ membership of the sextic obstruction and projective mod-7 exclusion")


if __name__ == "__main__":
    main()
