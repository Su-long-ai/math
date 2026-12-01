#!/usr/bin/env python3
"""Exact finite-field checks for A02 scaled-potential Gram classification."""

def inv(a,p):
    return pow(a%p,p-2,p)

def psi(u,a,b,p):
    return (3*a*u+b)**2 % p

def solutions(p,a,b,j,k,lam):
    out=[]
    for y in range(p):
        for yp in range(p):
            if (psi(y+j,a,b,p)-lam*psi(yp+k,a,b,p))%p:
                continue
            if (psi(yp,a,b,p)-lam*psi(y,a,b,p))%p:
                continue
            out.append((y,yp))
    return out

def main():
    for p in (7,11,13,17,19):
        for a in (1,2):
            if a%p==0:
                continue
            for b in (0,1,3):
                for j in range(1,p):
                    for k in range(1,p):
                        for lam in range(1,p):
                            sol=solutions(p,a,b,j,k,lam)
                            exceptional=False
                            if lam==1 and (j*j-k*k)%p==0:
                                exceptional=True
                            if lam==p-1 and (j*j+k*k)%p==0:
                                exceptional=True
                            if not exceptional:
                                assert len(sol)<=4, (p,a,b,j,k,lam,len(sol))
                            # A long fibre can occur only in the classified cases.
                            if len(sol)>4:
                                assert exceptional
    print("A02 scaled-potential Gram regressions: PASS")

if __name__=="__main__":
    main()
