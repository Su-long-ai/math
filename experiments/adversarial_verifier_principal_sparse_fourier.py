# Sharp finite-group Fourier regression for the principal-mass guardrail.

import cmath

def characters_cyclic(m):
    # identify G with Z/mZ; principal label is exponent 0
    for k in range(m):
        yield [cmath.exp(2j*cmath.pi*k*x/m) for x in range(m)]

for m in (4, 6, 10):
    Omega = 1.0
    W = [0.0] + [Omega/(m-1)]*(m-1)
    coeffs = []
    for chi in characters_cyclic(m):
        coeffs.append(sum(w*z for w,z in zip(W, chi)))
    assert abs(coeffs[0] - Omega) < 1e-10
    for s in coeffs[1:]:
        assert abs(abs(s) - Omega/(m-1)) < 1e-10
    energy = sum(abs(s)**2 for s in coeffs[1:])
    assert abs(energy - Omega**2/(m-1)) < 1e-10
    print({"group_size":m, "principal_mass":0.0,
           "nonprincipal_coeff_abs":Omega/(m-1),
           "nonprincipal_energy":energy})
