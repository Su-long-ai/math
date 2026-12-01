#!/usr/bin/env python3
"""Exact phase-class/Gauss-transform and elementary return checks; finite evidence only."""
import numpy as np
import json
from fractions import Fraction
from math import gcd
def run():
    checks=0
    for t in [5,13,17,29,37,41,53,61,73,89,97]:
        r=sorted({j*j%t for j in range(1,t)})
        chi=np.array([0]+[1 if j in r else -1 for j in range(1,t)])
        j=np.arange(1,t); roots=np.exp(2j*np.pi*(np.outer(j,r)%t)/t)
        vals=roots.mean(axis=1)
        np.testing.assert_allclose(vals,(np.sqrt(t)*chi[j]-1)/(t-1),atol=1e-12)
        coeff=(roots*(vals/abs(vals)).conj()[:,None]).mean(axis=0)
        np.testing.assert_allclose(coeff,np.sqrt(t)/(t-1),atol=1e-12)
        z=np.exp(2j*np.pi*np.arange(t)/t);mass=0j
        for a in j:
            for b in j:
                mass+=(z[((a-b)*np.array(r))%t].mean())*chi[a]*chi[b]
        np.testing.assert_allclose(mass/(t-1)**2, t/(t-1)**2,atol=1e-12)
        checks+=len(r)+len(j)+len(j)**2
    # Use a rational proxy with large prime denominator and exact grid distances.
    # Here theta follows an explicit long-period winding, with tested small moduli.
    theta=Fraction(1798,83699); w=Fraction(1,10**7); J=19
    nearest=None; nret=0
    for q in range(2,56):
        for h in range(1,J):
            z=(q*h*theta)%1
            d=min(z,1-z)/q
            nearest=d if nearest is None else min(nearest,d)
            assert d>2*w
            nret+=1
    print(json.dumps({'finite_gauss_and_signed_pairs':checks,'exact_tested_displacements':nret,
        'nearest_nonzero_rational_distance':str(nearest),'twice_slice_width':str(2*w)}))
    print('PASS; finite identities only.')
if __name__=='__main__':run()
