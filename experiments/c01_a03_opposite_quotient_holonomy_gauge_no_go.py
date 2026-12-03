#!/usr/bin/env python3
"""Exact regression for the C01 A03-vs-opposite-quotient-holonomy no-go."""

P_MOD = 47

def inv(x):
    return pow(x % P_MOD, -1, P_MOD)

def P(x):
    return (x**3 + x) % P_MOD

def phases(t):
    x, y, z, w = t
    g = (P(x) - P(y)) % P_MOD
    delta = (g - (P(z) - P(w))) % P_MOD
    rho = (P(z) - P(x)) % P_MOD
    j = (x-y) % P_MOD
    jp = (z-w) % P_MOD
    k = (z-x) % P_MOD
    kp = (w-y) % P_MOD
    lam = (j*inv(jp)*(1-delta*inv(g)) - jp*inv(j)) % P_MOD
    mu = (k*inv(kp)*(1+delta*inv(rho)) - kp*inv(k)) % P_MOD
    theta = lam*inv(mu) % P_MOD
    return lam, mu, theta

q = [
    ((0,4),(1,10)),
    ((1,10),(17,19)),
]
d = [
    ((18,12),(33,32)),
    ((30,28),(18,12)),
]
W = [[6,10],[27,26]]

theta_plus = [[0,0],[0,0]]
theta_minus = [[0,0],[0,0]]

for i, qi in enumerate(q):
    (x,y),(xp,yp) = qi
    for j, dj in enumerate(d):
        (u,v),(up,vp) = dj
        _,_,theta_plus[i][j] = phases((x,y,u,v))
        _,_,theta_minus[i][j] = phases((up,vp,xp,yp))

assert theta_plus == [[12,7],[32,5]]
assert theta_minus == [[46,32],[5,3]]

expected = {
    (1,1): ([[23,29],[41,8]], 43, 14),
    (1,-1): ([[23,39],[38,25]], 11, 25),
    (-1,1): ([[22,11],[13,12]], 29, 2),
    (-1,-1): ([[22,31],[43,14]], 26, 17),
}

for signs, (exp_R, exp_lhs, exp_rhs) in expected.items():
    ep, em = signs
    R = []
    for i in range(2):
        row = []
        for j in range(2):
            ap = theta_plus[i][j] if ep == 1 else inv(theta_plus[i][j])
            am = theta_minus[i][j] if em == 1 else inv(theta_minus[i][j])
            row.append(W[i][j] * inv(ap*am) % P_MOD)
        R.append(row)
    lhs = R[0][0]*R[1][1] % P_MOD
    rhs = R[0][1]*R[1][0] % P_MOD
    assert R == exp_R
    assert (lhs, rhs) == (exp_lhs, exp_rhs)
    assert lhs != rhs

print("PASS: no natural opposite quotient-holonomy product is a vertex gauge of W_square")
