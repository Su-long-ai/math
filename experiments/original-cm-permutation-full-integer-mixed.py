"""Exact finite-field companion identities on every full calibrated-I zero branch.
The numerical Fourier checks are not substitutes for the Gauss/orthogonality proof."""
from cmath import exp,pi
from sympy import primitive_root
from fractions import Fraction
def run(p):
    g=int(primitive_root(p));logs={pow(g,j,p):j for j in range(p-1)}
    chi=lambda x,j:0j if not x%p else exp(2j*pi*j*logs[x%p]/(p-1))
    inv=lambda x:pow(x%p,-1,p)
    flags=first=second=0
    for z in range(1,p):
        if (z*z-1)*(z*z+1)%p==0:continue
        L=(z*z+1)*inv(2*z)%p;M=(z*z+1)*inv(z*z-1)%p
        for w in range(1,p):
            if z==w or (w*w+1)%p==0:continue
            K=(z*w+1)*inv(z-w)%p;v=(K*K+1)%p
            assert v==(z*z+1)*(w*w+1)*inv((z-w)**2)%p
            flags+=1
            if (z+w)*(z*w-1)%p:continue
            is1=(z+w)%p==0
            if is1:first+=1;assert v==L*L%p
            else:second+=1;assert v==M*M%p
            ws=[chi(v,j)*(chi(L,-2*j)+chi(M,-2*j))/2 for j in range(1,p-1) if 2*j%(p-1)]
            assert min(t.real for t in ws)>-1e-10 and sum(t.real for t in ws)/len(ws)>.32
    for j in range(1,p-1):
        if 2*j%(p-1):
            for a in range(p):
                v=sum(chi(t,-2*j)*exp(2j*pi*a*t/p)for t in range(p))
                assert abs(v)<=p**.5+1e-8
    return flags,first,second
if __name__=='__main__':
    for p in (11,13,17,23,29,41):print(p,run(p))
