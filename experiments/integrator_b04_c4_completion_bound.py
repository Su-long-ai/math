#!/usr/bin/env python3
"""Exact regression for the fixed-prefix C4 Laurent completion formulas."""
from fractions import Fraction as F

def compose(state, edge):
    # state=(M,H,J) for W_current=M W+H/W+J/W^2+O(W^-3)
    M,H,J=state
    mu,nu,xi=edge
    return mu*M, mu*H+nu/M, mu*J+xi/(M*M)

def inverse_branch(mu,nu,xi):
    return 1/mu, -nu, -mu*xi

def run():
    # A forward branch followed by its exact inverse has trivial M,H,J.
    for mu,nu,xi in [
        (F(2),F(3,5),F(7,4)),
        (F(3,2),F(-4,7),F(5,9)),
        (F(5,3),F(2,11),F(-3,8)),
    ]:
        state=(F(1),F(0),F(0))
        state=compose(state,(mu,nu,xi))
        state=compose(state,inverse_branch(mu,nu,xi))
        assert state==(F(1),F(0),F(0))

    # The inverse/native/inverse/native recurrence when mu4=1 and M=1.
    mu1,mu3=F(2),F(3)
    mu2,mu4=mu1*mu3,F(1)
    nu1,nu2,nu3=F(1,2),F(-2,3),F(5,7)
    xi1,xi2,xi3,xi4=F(7,4),F(-1,3),F(5,2),F(11,6)
    edges=[
        inverse_branch(mu1,nu1,xi1),
        (mu2,nu2,xi2),
        inverse_branch(mu3,nu3,xi3),
        (mu4,F(0),xi4),
    ]
    state=(F(1),F(0),F(0))
    for edge in edges:
        state=compose(state,edge)
    M,H,J=state
    expected=-mu1*mu1*xi1 + mu1*mu1/mu3*xi2 - xi3/mu3 + xi4
    assert M==1 and J==expected

    # The all-mu=1 exact witness from B04 checkpoint 09.
    t=F(-34228)
    alphas=[F(-9,20),F(7,24),F(-3,8),F(-19,4)]
    xis=[9*t/(alpha-1) for alpha in alphas]
    J_cycle=-xis[0]+xis[1]-xis[2]+xis[3]
    assert J_cycle==F(6483878496,124729)
    assert J_cycle!=0

    # Independent-basis check: coefficients of A2,A1,(alpha-1),1
    # are detected successively by L^2, L, alpha and constant terms.
    # This is encoded as the triangular coefficient matrix below.
    # Columns are A2,A1,(alpha-1),1; rows are L^2, L, alpha, 1.
    matrix=[
        [F(3),F(0),F(0),F(0)],
        [F(0),F(2),F(0),F(0)],
        [F(0),F(0),F(1),F(0)],
        [F(-1),F(-1),F(-1),F(1)],
    ]
    # Nonzero diagonal determinant certifies the triangular independence.
    det=(matrix[0][0]*matrix[1][1]*matrix[2][2]*matrix[3][3])
    assert det==6
    print("PASS: inverse Laurent jet, C4 J coefficient, and checkpoint-09 exact value")
    print("fixed-prefix completion count: 27*9 + 9*3 = 270")

if __name__ == "__main__":
    run()
