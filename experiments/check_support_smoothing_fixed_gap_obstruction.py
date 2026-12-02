from math import gcd
p=71
R=[(35,32,64,63),(7,4,28,27)]
f=lambda x:x**3+x
X=[u for row in R for u in row]
assert len(set(X))==len({f(x)%p for x in X})==len({x%p for x in X})==8 and max(X)==8**2
out=[]
for x,y,z,w in R:
    j,J=x-y,z-w
    h,H=x*x+x*y+y*y+1,z*z+z*w+w*w+1
    s,r,a,b=x+w,y+z,x*x-x*w+w*w+1,y*y-y*z+z*z+1
    t=j*h-J*H
    assert t==s*a-r*b==-1988 and t%p==0 and t%(p*p)
    assert (j,J)==(3,1) and (gcd(s,r),gcd(a,b))==(2,1) and s*r*a*b%p
    assert t//(gcd(s,r)*gcd(a,b))==-994
    shift=tuple(c(x)+c(w)-c(y)-c(z) for c in [lambda z:f(z)%p,lambda z:f(z)//p])
    assert shift==(0,-28)
    lam=j*pow(J,-1,p)%p
    g=j*h%p
    omg=j*H-J*h
    assert lam==3 and omg*pow(g,-1,p)%p==(lam-pow(lam,-1,p))%p==50
    C=(12*w*w+4*(1-lam))%p
    dis=16*(lam-1)*(3*w*w*(lam*lam+lam+1)+4-lam**3)%p
    assert dis and lam**3%p not in [1,4]
    digit=(-4*(t//p)*pow(C,-1,p))%p
    tau=p*digit
    assert ((4-lam**3)*tau**3+12*w*tau*tau+(12*w*w+4*(1-lam))*tau+4*t)%(p*p)==0
    out.append((g,omg,C,dis,digit))
assert out==[(28,32924,50,42,42),(69,6716,7,43,16)]
print("same exact gaps, primitive determinant, lifted shift and phase; distinct true smoothing digits verified")
