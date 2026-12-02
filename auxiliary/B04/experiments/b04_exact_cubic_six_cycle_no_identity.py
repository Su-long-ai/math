#!/usr/bin/env python3
"""Exact Q-level no-identity tests for the mainline common-selector six-cycles.

Uses only the Python standard library. Product polynomials are computed from
exact resultants at 28 integer points and exact interpolation (degree 27).
"""
from fractions import Fraction as F
from functools import reduce
from math import gcd, isqrt

P = lambda x: x*x*x + x
p, t = 20231, 40462
CYCLES = (
    ((25,79,87,52),(25,167,168,39),(143,167,140,99),
     (143,107,161,180),(48,107,105,14),(48,79,83,53)),
    ((25,79,87,52),(25,167,168,39),(240,167,15,209),
     (240,107,91,237),(48,107,105,14),(48,79,83,53)),
)
BACKWARD = (True,False,True,False,True,False)

def trim(a):
    while len(a) > 1 and a[-1] == 0: a.pop()
    return a

def padd(a,b):
    out = [F(0)] * max(len(a),len(b))
    for i,v in enumerate(a): out[i] += v
    for i,v in enumerate(b): out[i] += v
    return trim(out)

def pmul(a,b):
    out = [F(0)] * (len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): out[i+j] += x*y
    return trim(out)

def pscale(a,c):
    return trim([c*x for x in a])

def peval(a,x):
    out = F(0)
    for c in reversed(a): out = out*x+c
    return out

def prem(a,b):
    a = a[:]
    while len(a) >= len(b) and any(a):
        c = a[-1]/b[-1]
        shift = len(a)-len(b)
        for i in range(len(b)): a[i+shift] -= c*b[i]
        trim(a)
    return a

def presultant(a,b):
    """Res(a,b), for ascending-coefficient polynomials over Q."""
    a,b = trim(a[:]),trim(b[:])
    m,n = len(a)-1,len(b)-1
    if n == 0: return b[0]**m
    if m == 0: return a[0]**n
    r = prem(a,b)
    if not any(r): return F(0)
    deg_r = len(r)-1
    return (-1)**(m*n) * b[-1]**(m-deg_r) * presultant(b,r)

def product_eval(f,g,z_value):
    """Evaluate prod_{f(a)=0,g(b)=0}(z-a*b) at z=z_value."""
    n = len(g)-1
    h = [g[n-j]*F(z_value)**(n-j) for j in range(n+1)]
    return presultant(f,h)

def interpolate_integer_nodes(values):
    """Exact Lagrange interpolation at nodes 0,1,...,degree."""
    degree = len(values)-1
    out = [F(0)]
    for i,value in enumerate(values):
        basis,den = [F(1)],F(1)
        for j in range(degree+1):
            if j == i: continue
            basis = pmul(basis,[F(-j),F(1)])
            den *= F(i-j)
        out = padd(out,pscale(basis,F(value)/den))
    return trim(out)

def product_polynomial(f,g):
    degree = (len(f)-1)*(len(g)-1)
    values = [product_eval(f,g,k) for k in range(degree+1)]
    return interpolate_integer_nodes(values)

def pdivrem(a,b):
    a = a[:]
    q = [F(0)] * max(1,len(a)-len(b)+1)
    while len(a) >= len(b) and any(a):
        c = a[-1]/b[-1]
        shift = len(a)-len(b)
        q[shift] = c
        for i in range(len(b)): a[i+shift] -= c*b[i]
        trim(a)
    return trim(q),trim(a)

def pgcd(a,b):
    while any(b):
        _,r = pdivrem(a,b)
        a,b = b,r
    return pscale(a,1/a[-1])

def pderivative_at(a,x):
    return peval([F(i)*a[i] for i in range(1,len(a))],x)

def prime(n):
    return n >= 2 and all(n%d for d in range(2,isqrt(n)+1))

def qform(u,v):
    return u*u+u*v+v*v+1

def edge_data(edge):
    D,C,A,B = edge
    assert P(A)-P(B)-P(C)+P(D) == t
    s,r = A+D,B+C
    aa = A*A-A*D+D*D+1
    bb = B*B-B*C+C*C+1
    assert gcd(s,r) == 1 and gcd(aa,bb) == 2
    assert all(v % p for v in (s,r,aa,bb))
    assert P(A)%p+P(D)%p-P(B)%p-P(C)%p == 0
    assert P(A)//p+P(D)//p-P(B)//p-P(C)//p == 2

    alpha = F(A-B,C-D)
    L = F(B-D,C-D)
    A1 = 2*alpha*L+alpha*alpha-1
    A2 = 3*alpha*L*L+3*alpha*alpha*L+alpha**3-1
    W,Delta = 3*D,3*(C-D)
    residual = (A2*Delta**3 + 3*A1*W*Delta**2
                + 3*(alpha-1)*(W*W+3)*Delta - 27*t)
    assert residual == 0 and A2 != 0

    Bq = -2*A2+3*A1
    Cq = A2-3*A1+3*(alpha-1)
    Q = [Cq,Bq,A2]
    assert peval(Q,F(1)) != 0
    assert Bq*Bq-4*A2*Cq != 0
    f = pscale(pmul([F(-1),F(1)],Q),1/A2)
    assert len(f) == 4 and f[-1] == 1 and peval(f,F(1)) == 0

    delta = F(9*t,1)/(alpha-1)
    FW = 3*A1*Delta*Delta+6*(alpha-1)*W*Delta
    FDelta = (3*A2*Delta*Delta+6*A1*W*Delta
              +3*(alpha-1)*(W*W+3))
    assert FDelta != 0
    native_derivative = 1-FW/FDelta

    h = D-C-B+A
    AA = (D-C)*(A-B)
    BB = (D-B)*(A-C)
    CC = (D+A)*(C+B)
    RR = AA*BB
    Omega = (A-B)*qform(C,D)-(C-D)*qform(A,B)
    NN = (D-C)*(D+C)**2+(A-B)*(A+B)**2
    return {
        "edge":edge,"f":f,"alpha":alpha,"L":L,"A1":A1,"A2":A2,
        "delta":delta,"native_derivative":native_derivative,
        "h":h,"A":AA,"B":BB,"C":CC,"R":RR,"Omega":Omega,"N":NN,
    }

def audit_cycle(cycle):
    rows = [edge_data(e) for e in cycle]
    physical = {x for e in cycle for x in e}
    assert len(physical) == 18
    assert all(len({r[k] for r in rows}) == 6
               for k in ("A","B","C","R","Omega","N"))
    h_values = [r["h"] for r in rows]
    assert len(set(h_values)) == 5
    left = {e[0] for e in cycle}
    right = {e[1] for e in cycle}
    assert len(left) == len(right) == 3 and not left.intersection(right)

    traversal = []
    for (D,C,A,B),back in zip(cycle,BACKWARD):
        traversal.append((C,D,A,B) if back else (D,C,B,A))
    levels = [P(x)-P(y)-P(c)+P(d) for x,y,c,d in traversal]
    assert levels == [-t,t,-t,t,-t,t]
    sigma = [P(x)+P(y)-P(c)-P(d) for x,y,c,d in traversal]
    turns = [P(traversal[i][3])-P(traversal[(i+1)%6][2])
             for i in range(6)]
    assert [sigma[(i+1)%6]-sigma[i] for i in range(6)] == [2*v for v in turns]
    assert reduce(gcd,turns) == 2 and all(v%p for v in turns)

    f = [r["f"] for r in rows]
    odd = product_polynomial(product_polynomial(f[0],f[2]),f[4])
    even = product_polynomial(product_polynomial(f[1],f[3]),f[5])
    assert len(odd) == len(even) == 28
    assert pgcd(odd,even) == [F(-1),F(1)]
    assert peval(odd,F(1)) == peval(even,F(1)) == 0
    assert pderivative_at(odd,F(1)) != 0
    assert pderivative_at(even,F(1)) != 0

    delta_cycle = (-rows[0]["delta"]+rows[1]["delta"]
                   -rows[2]["delta"]+rows[3]["delta"]
                   -rows[4]["delta"]+rows[5]["delta"])
    assert delta_cycle != 0
    return_derivative = (rows[1]["native_derivative"]
                         * rows[3]["native_derivative"]
                         * rows[5]["native_derivative"]
                         / (rows[0]["native_derivative"]
                            * rows[2]["native_derivative"]
                            * rows[4]["native_derivative"]))
    assert return_derivative != 1
    return {
        "roots":len(physical),"h":h_values,"turn_gcd":2,
        "gcd_degree":1,"gcd_is_z_minus_1":True,
        "unique_product_one":True,"delta_cycle":delta_cycle,
        "return_derivative":return_derivative,
    }

def main():
    assert prime(p)
    results = [audit_cycle(cycle) for cycle in CYCLES]
    root_overlap = set(x for e in CYCLES[0] for x in e) & set(
        x for e in CYCLES[1] for x in e)
    edge_overlap = set(CYCLES[0]) & set(CYCLES[1])
    graph0 = {e[0] for e in CYCLES[0]} | {e[1] for e in CYCLES[0]}
    graph1 = {e[0] for e in CYCLES[1]} | {e[1] for e in CYCLES[1]}
    assert (len(root_overlap),len(edge_overlap),len(graph0&graph1)) == (13,4,5)
    assert 2*3**6 == 1458
    print("PASS exact Q-level cubic lift for both common-selector C6 cycles")
    print("selectors: p=20231, t=40462, g0=1, h0=2, T=20231, eta=0, lift=(0,2)")
    for i,r in enumerate(results,1):
        print("cycle",i,":",r)
    print("cross-cycle overlap: 13 physical roots, 4 edges, 5 graph vertices")
    print("no identity component over Q; geometric closed-cycle bound=1458")
    print("Scope: exact finite six-cycles only; no root-private packing or aggregate saving.")

if __name__ == "__main__":
    main()
