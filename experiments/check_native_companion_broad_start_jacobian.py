#!/usr/bin/env python3
"""Exact Jacobian witnesses for the actual companion native residue map."""
import sympy as s

A,V,X,Y=s.symbols("A V X Y")
P=lambda x:x**3
Q=lambda a,b:a*a+a*b+b*b
j=X-Y
g=P(X)-P(Y)
r=A-V
z=r*(g-P(A)+P(V))/(j-r)
num=(P(A)-P(X))*(j*j*Q(A,V)-g*r)
den=j*g*((A-X)*Q(V,Y)-(V-Y)*Q(A,X))
dz=[s.diff(z,t) for t in (A,V)]
dl=[s.diff(num,t)/num-s.diff(den,t)/den for t in (A,V)]

zrows,lrows=[],[]
for a,v,y,ia,iv,sign in ((11,4,2,0,1,-1),(11,5,3,0,2,-1),
                         (13,6,2,3,4,1),(13,7,3,3,5,1)):
    ev={A:a,V:v,X:1,Y:y}
    row=s.zeros(1,6)
    logrow=s.zeros(1,6)
    for i,index in enumerate((ia,iv)):
        row[index]=sign*dz[i].subs(ev)
        logrow[index]=sign*dl[i].subs(ev)
    zrows.append(row)
    lrows.append(logrow)

derivative=s.Matrix([[0,-3*4**2,-3*5**2,0,3*6**2,3*7**2],
                      list(zrows[0]+zrows[2]),list(zrows[1]+zrows[3]),
                      list(lrows[0]+lrows[2]),list(lrows[1]+lrows[3])])
extras={"z1":zrows[0],"z2":zrows[1],"S":s.Matrix([[0,48,75,0,0,0]]),
        "companion_score":s.Matrix([[-363,48,75,0,0,0]]),
        "companion_score_prime":s.Matrix([[0,0,0,-507,108,147]])}
extras.update({f"active_{i}":s.eye(6)[i,:] for i in range(6)})
for label,row in extras.items():
    det=derivative.col_join(row).det(method="domain-ge")
    assert det
    print(f"{label}: {det}")
