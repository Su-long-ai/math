"""Exact leading and first correction checks for the old three-center phase lemma."""
import sympy as s
t,a,x,y,kappa,beta,lam,K,v0=s.symbols("t a x y kappa beta lam K v0", nonzero=True)
P=lambda u,k:u**3+k*u
Q=lambda u,v,k:u*u+u*v+v*v+k
A=lambda x,y,k:Q(x,y,k)/(x-y)
C=lambda a,v,x,y,k:(a-x)*Q(v,y,k)-(v-y)*Q(a,x,k)
norm=lambda a,v,x,y,k:(P(a,k)-P(x,k))*(Q(a,v,k)-A(x,y,k)*(a-v))/C(a,v,x,y,k)
# Normalize by j/G first; variable t is 1/a.
def leading_coefficient_and_correction(v_of_t, power, k, yvar=y):
    f=s.cancel(t**power*norm(1/t,v_of_t,x,yvar,k))
    alpha=s.factor(s.limit(f,t,0))
    corr=s.factor(s.limit((f/alpha-1)/t,t,0))
    return alpha,corr
lead,corr=leading_coefficient_and_correction(lam/t**2+beta/t,2,kappa)
assert s.cancel(lead-1)==0 and s.cancel(corr-x-2/lam)==0
lead,corr=leading_coefficient_and_correction(beta+K*t**2,3,0)
assert s.cancel(lead-1/(y-beta))==0
assert s.cancel(corr-(beta-A(x,y,0)-x-Q(beta,y,0)/(y-beta)))==0
lead,corr=leading_coefficient_and_correction(1/t+K*t**2,3,0)
assert s.cancel(lead-3/(2*(y-x)))==0
assert s.cancel(corr+(x+y)/2)==0
assert s.expand(C(a,a,x,y,kappa)-2*(y-x)*a**2-(y*y-x*x)*a-x*y*(x-y)-kappa*(y-x))==0
finite=s.limit(norm(a,1/t,x,y,kappa),t,0)
assert s.cancel(finite-Q(a,x,kappa))==0
lead,corr=leading_coefficient_and_correction(lam/t+beta,2,kappa,lam*x+beta)
assert s.diff(lead,x)==0
assert s.cancel(s.diff(corr,x)+(1-lam)/(1+lam+lam**2)*s.diff(A(x,lam*x+beta,kappa),x))==0
assert s.factor(Q(v0,x,kappa).subs(kappa,-3*v0*v0))==(x-v0)*(x+2*v0)
v=s.symbols("v")
Fc=lambda Y,u,A:Y*Y+(u+A)*Y+u*u+kappa-u*A
chord=lambda U,V:Q(U,V,kappa)/(U-V)
norm_chord=A(x,y,kappa)
assert s.cancel(norm(a,v,x,y,kappa) + (a-v)*Q(a,x,kappa)/(x-y)*Fc(y,x,chord(a,v))/Fc(y,v,chord(a,x)))==0
assert s.cancel(norm(a,v,x,y,kappa) - Q(a,x,kappa)*Fc(v,a,norm_chord)/Fc(v,y,-chord(a,x)))==0
e1=Q(a,v,kappa)-(a-v)*(x+2*v)
e2=Q(a,x,kappa)-(a-x)*(v+2*x)
assert s.expand(e1-e2-3*(v*v-x*x))==0
# The vertical-row numerator has no fixed root when its slope varies
assert s.expand(Fc(a,a,K)-(3*a*a+kappa))==0
# Contact y=a gives the only generic complete cancellation with moving A_c
assert s.cancel((norm_chord+chord(a,x)).subs(y,a))==0
print("native three-center phase: finite pole, all infinity shapes, dual monic quotients and contact identities pass")
