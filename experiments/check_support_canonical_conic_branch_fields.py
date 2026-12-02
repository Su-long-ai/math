import sympy as s
g,q,k,c,S,U,L,V=s.symbols('g q k c S U L V')
h=g**3+c*g+k
T=(q-g)**3
assert s.rem(T-((q**3+k)+(c-3*q*q)*g+3*q*g*g),h,g)==0
R=s.Poly(s.rem(U*(4*T-S)-2*g*(2*T+S),h,g),g)
assert s.expand(R.nth(0)-U*(4*(q**3+k)-S)-12*q*k)==0
assert s.expand(R.nth(1)-4*U*(c-3*q*q)+4*(q**3+k)-12*q*c+2*S)==0
assert s.expand(R.nth(2)-12*U*q+4*(c-3*q*q))==0
v={U:(c-3*q*q)/(3*q), k:c*(c-3*q*q)/(9*q), S:4*(c+3*q*q)**2/(9*q)}
assert all(s.cancel(R.nth(i).subs(v))==0 for i in [0,1,2])
mat,_=s.linear_eq_to_matrix([R.nth(i).subs(U,v[U]) for i in [0,1]],[k,S])
assert s.factor(mat.det()+4*(c+3*q*q)/q)==0
A=4-L**3
E=(4*V*(2+L**3)**2-U**2*A**2)*A-16*c*(1-L)*(2+L**3)**2
assert s.Poly(s.expand(E),L).coeff_monomial(L**7)==16*c
gm=U*A/(2*(2+L**3))
assert s.cancel(4*A*(2+L**3)**2*(V-gm*gm-4*c*(1-L)/A)-E)==0
print("common-branch eliminant and true-root rational mean obstruction verified")
