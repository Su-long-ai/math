import sympy as s
P,U,V,beta,c,d,L,M=s.symbols('P U V beta c d L M')
F=3*(beta+P*U)*c*V**2+(6*beta*U+3*P*U*U)*V+P*d*V**3-1
G=6*(beta+P*U)*c*V+6*beta*U+3*P*U*U+3*P*d*V*V
rev={P:-P,U:-U,V:-V}
assert s.expand(F.subs(rev,simultaneous=True)-F)==0
assert s.expand(G.subs(rev,simultaneous=True)+G)==0
a=s.expand(F.subs({P:0,U:L,V:-L/c}))
assert s.expand(a+3*beta*L*L/c+1)==0
leadU=-c/(3*beta)
leadV=d/(18*beta*beta*c)
assert s.cancel(18*beta*beta*(-3*beta*leadU)*leadV-d)==0
j=s.Matrix([leadU,leadV]).jacobian([c,d])
assert s.cancel(j.det()+1/(54*beta**3*c))==0
print("branch sign symmetry, leading unit triangular map and exact inverse checked")
