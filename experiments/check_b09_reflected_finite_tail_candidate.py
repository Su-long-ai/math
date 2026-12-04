"""Exact symbolic regression for the tuned reflected finite-tail candidate gate.
Run: python -B experiments/check_b09_reflected_finite_tail_candidate.py
SymPy is required for the exact modular asymptotic resultant certificates.
"""
import sympy as s

t, z, k, T, beta, A, B = s.symbols("t z k T beta A B")
W = 1 / t
u = -W - T*t**2/3 + A*t**4
v = -z + T*t**2/6 + beta*t**3 + B*t**4
q = lambda x,y:x*x+x*y+y*y+k
f = lambda x:x*x*x+k*x
Delta = s.expand((u-v)*q(z,W)-(z-W)*q(u,v))
N = s.expand((z-u)*q(W,v)-(W-v)*q(z,u))
assert s.expand(Delta + N - (u-W)*(z-v)*(z+v-W-u)) == 0
for E, coeff in [(Delta, -2*beta-z*T),(N,2*beta-z*T)]:
    assert all(E.coeff(t,j)==0 for j in range(-3,1))
    assert s.expand(E.coeff(t,1)-coeff)==0
assert s.expand(f(z)-f(W)-f(u)+f(v)).coeff(t,0)==T

X, Y, Z, ww = s.symbols("X Y Z W0")
J, JM = X-Y, Z-ww
c, cm = q(X,Y)/J,q(Z,ww)/JM
ap = lambda U,V:(2*U**2-4*U*V-V**2-k)/((3*U**2+k)*(U-V)**2)
assert s.cancel((1+s.diff(c,X))/(3*X**2+k)-ap(X,Y))==0
assert s.cancel((1-s.diff(cm,ww))/(3*ww**2+k)-ap(ww,Z))==0

# Slope proof uses D=C+A/(f'(X)f'(Y)), so the anchor X-derivative
# of the head-dominant 1/u log correction gives alpha(X,Y).
r, vv = s.symbols("r v")
head=1/r
d1 = s.expand(J*q(head,vv)-(head-vv)*q(X,Y))
b1 = s.expand((head-X)*q(vv,Y)-(vv-Y)*q(head,X))
h1 = s.expand(f(head)-f(X))
def first_log_aux(P):
    pp = s.Poly(s.expand(P*r**3), r)
    m = min(middle[0] for middle,value in pp.terms())
    return s.cancel(pp.nth(m+1)/pp.nth(m))
dlog_head = first_log_aux(d1)+first_log_aux(h1)-first_log_aux(b1)
assert s.cancel(-s.diff(dlog_head,X)/(3*X**2+k)-ap(X,Y))==0
print("PASS tuned literal coefficients and stationary candidate first-jet formulas")

y, w = s.symbols("y w")
C = w**3-y**3+1
D = (2-4*y-y*y)*w*w+2*(1-y)**2
Phi = w*(w-y)*(1-y-w)/((1-y)**2*(1-w+y))
U = (-w-(1+y+y*y)/(1-y))/(w-y-1/(w-y))
un=s.cancel(U-Phi).as_numer_denom()[0]
assert s.rem(un,C,w)==0
G = s.cancel(Phi - y*s.diff(Phi,y) - (w+1/w**2)*s.diff(Phi,w)).as_numer_denom()[0]
w_of_y = (y*y+y+1)*(y*y+4*y-2)/(2*(y-1))
P = s.factor(s.cancel(D.subs(w,w_of_y)).as_numer_denom()[0])
Q = s.factor(s.cancel(G.subs(w,w_of_y)).as_numer_denom()[0])
assert s.degree(P,y)==10
res=abs(s.resultant(P,Q,y))
assert res==2**67*3**42*19*29*4969
assert abs(s.resultant(D.subs(w,y+1), C.subs(w,y+1),y))==1504
assert abs(s.resultant(y**2+4*y-4,2*y**2-y+2,y))==136
assert s.factor(C.subs(w,y-1))==-3*y*(y-1)
print("PASS exact finite-leading elimination and all excluded regular endpoints:", s.factorint(res))
