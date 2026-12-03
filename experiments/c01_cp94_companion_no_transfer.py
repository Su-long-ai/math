#!/usr/bin/env python3
"""Finite sharpness regression for CP94 companion operator no-transfer.

The genuine polarized walk data use ell on L and rho on R.
We mutate only rho on L.  Therefore the walk label table is unchanged,
while the same-record companion derivative collision changes by factor N.
"""

def collision(vals):
    counts={}
    for x in vals:
        counts[x]=counts.get(x,0)+1
    return sum(v*v for v in counts.values())

def check(N=17, q=101):
    # additive model of G = Z/qZ
    # left used labels have fixed derivative b=1
    ell_L=[i % q for i in range(N+1)]

    # right used labels are frozen and arbitrary
    rho_R=[(7*j+3) % q for j in range(N)]

    # Model A: unused rho on L is constant
    rhoL_A=[0]*(N+1)
    comp_A=[(rhoL_A[i+1]-rhoL_A[i])%q for i in range(N)]

    # Model B: unused rho on L has distinct derivatives 1,...,N
    rhoL_B=[0]
    for i in range(N):
        rhoL_B.append((rhoL_B[-1]+i+1)%q)
    comp_B=[(rhoL_B[i+1]-rhoL_B[i])%q for i in range(N)]

    assert collision(comp_A)==N*N
    assert collision(comp_B)==N

    # Genuine polarized walk label table: ell_L(s)+rho_R(u).
    # It does not depend on rhoL at all.
    walk_A=[[(ell_L[s]+rho_R[u])%q for u in range(N)] for s in range(N)]
    walk_B=[[(ell_L[s]+rho_R[u])%q for u in range(N)] for s in range(N)]
    assert walk_A==walk_B

    return collision(comp_A),collision(comp_B)

if __name__=="__main__":
    a,b=check()
    print("PASS")
    print("companion_collision_concentrated =",a)
    print("companion_collision_dispersed    =",b)
    print("polarized_walk_tables_identical  = True")
