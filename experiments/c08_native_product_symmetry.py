#!/usr/bin/env python3
"""Symbolic slot regression for native product symmetry."""

def three_code_slots(q):
    # q = (x,y,xp,yp); pair labels are represented only by unordered slots.
    x,y,xp,yp=q
    U=tuple(sorted((x,yp)))
    V=tuple(sorted((y,xp)))
    return U,V

def S(q):
    x,y,xp,yp=q
    return (xp,yp,x,y)

def R(q):
    x,y,xp,yp=q
    return (y,x,yp,xp)

def J(q):
    return S(R(q))

def main():
    q=("x","y","xp","yp")
    U,V=three_code_slots(q)
    assert three_code_slots(S(q))==(V,U)
    assert three_code_slots(R(q))==(V,U)
    assert three_code_slots(J(q))==(U,V)
    print("PASS: S,R swap A/B; SR fixes A/B, so DeltaA*DeltaB is invariant.")

if __name__=="__main__":
    main()
