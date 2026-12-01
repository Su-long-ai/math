#!/usr/bin/env python3
"""Finite audits of exact identities used in the asymptotic unweighted TT* barrier.
No small-scale claim about the asymptotic eighth conjecture is inferred."""
from math import gcd
import json
import numpy as np
from effective_denominator_scalar_arc_checks import Dsq

def main():
    tests=0; output=[]
    for p,t in [(11,5),(13,5),(17,5)]:
        H=p*t;q=H**3;M=p*p;m=M//H
        j=np.arange(q); prim=(j%p!=0)&(j%t!=0)
        xs=np.arange(-M,2*M+1,dtype=np.int64)
        ws=np.where((0<=xs)&(xs<=M),1.,0.4)
        cub=xs**3; residues=cub%q
        # Independent pair-multiplicity count, without forming all pairs.
        _,counts=np.unique(residues,return_counts=True)
        coll=int(np.dot(counts,counts))
        for theta in [0.,0.001,-0.019,0.0701]:
            terms=ws*np.exp(2j*np.pi*theta*cub/q)
            bins=np.zeros(q,dtype=complex)
            np.add.at(bins,residues,terms)
            K=q*np.fft.ifft(bins)
            rhs=terms[xs%H==0].sum()
            np.testing.assert_allclose(K[prim].mean(),rhs,rtol=1e-10,atol=1e-9)
            np.testing.assert_allclose(np.mean(abs(K)**2),np.sum(abs(bins)**2),rtol=1e-10)
            assert np.mean(abs(K)**2)<=coll*(1+1e-12)
            tests+=3
        output.append({'p':p,'t':t,'M':M,'q':q,'all_pair_collisions':coll,
            'smooth_mean_when_shift_zero':float(ws[xs%H==0].sum())})
    # Unconditional grid-pair upper bound at arbitrary offsets:
    tests2=0
    for q in [6,12,25,35,49]:
        for u in [4,6,12,18,35,48]:
            for theta in [0.,.17,-.275,.5]:
                dist=(np.arange(u)[:,None]/u - (np.arange(q)[None,:]+theta)/q + .5)%1.-.5
                for rad in [0.003,0.0137,0.0321]:
                    hit=np.sum(abs(dist)<=rad)
                    assert hit<=2*q*u*rad+gcd(q,u)+1e-8
                    tests2+=1
    # Verify exact gcd mass of effective families against direct decomposition.
    gs=[]
    for p,t in [(7,5),(11,5),(13,5),(17,5)]:
        M=p*p;q=(p*t)**3;S=[u for u in range(1,M*M+1) if Dsq(u,3)<=M*M]
        a=sum(gcd(q,u) for u in S)
        ex=sum(gcd(q,u) for u in S if u%p**3==0)
        assert ex==p**3
        gs.append({'p':p,'t':t,'effective_moduli':len(S),'gcd_sum':a,'p3_exception':ex})
    print(json.dumps({'primitive_mean_and_rms_checks':tests,'shifted_grid_count_checks':tests2,
        'fft_crosschecks':output,'exact_gcd_classes':gs},indent=2))
    print('PASS; finite checks do not assert asymptotic minor-form constants.')
if __name__=='__main__':main()
