"""Exact checks for the A01 lifted-root carry normal form."""
def P(x):
    return x**3-2*x*x+5*x+7

checks=0
for p in (11,13,17,19):
    vals={}
    for x in range(1,2*p+1):
        rho=P(x)%p
        L=(P(x)-rho)//p
        vals[x]=(rho,L)
    for x in range(1,p//2+1):
        for y in range(1,p//2+1):
            if x==y: continue
            rho_x,Lx=vals[x]
            rho_y,Ly=vals[y]
            G=(rho_x-rho_y)%p
            eps=(rho_x-rho_y-G)//p
            assert eps in (-1,0)
            k=(P(x)-P(y)-G)//p
            assert k==Lx-Ly+eps
            checks+=1

    # Check same-row pairs sampled exhaustively on a small root set.
    A=range(1,min(9,p))
    rows={}
    for x in A:
        for y in A:
            if x==y: continue
            rx,Lx=vals[x]; ry,Ly=vals[y]
            G=(rx-ry)%p
            eps=(rx-ry-G)//p
            k=(P(x)-P(y)-G)//p
            rows.setdefault(G,[]).append((x,y,eps,k))
    for G,cs in rows.items():
        for x,y,e1,k1 in cs:
            for z,w,e2,k2 in cs:
                t=P(x)-P(y)-P(z)+P(w)
                assert t%p==0
                K=t//p
                eta=e1-e2
                rx,Lx=vals[x]; ry,Ly=vals[y]
                rz,Lz=vals[z]; rw,Lw=vals[w]
                assert rx+rw-ry-rz==p*eta
                assert Lx+Lw-Ly-Lz==K-eta
                assert k1-k2==K
                checks+=1

print(f"PASS: {checks} lifted-root quotient/carry identities")
