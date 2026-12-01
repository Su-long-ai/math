# A05 checkpoint — fixed-ratio excess forces a fully cleaned monochromatic rainbow matching

**PROVED.**

Use the current same-first-prime, same-level collision reservoir
[
sum_{p,t}m_{p,t}^2=n^{5+delta/2-o(1)}.
]

Inside each ((p,t)) class, declare two records conflicting if they:

- share a physical endpoint;
- have equal (h_-) or equal (h_+);
- have (|R-R'|le n) or reduced resultant ratio (le n);
- satisfy cross-gap (mid) partner-resultant;
- have (|Omega-Omega'|le n) or reduced determinant ratio (le n);
- have A02 tangent excess (le n^{4/3});
- lie in either A03 pair-code degeneracy (u=0) or (v=0).

Every one of these pair sets has global size (O(M^eta n^5)).  Hence the union of conflicts does too.

Caro--Wei/Turán gives
[
alpha_{p,t}gg rac{m_{p,t}^2}{m_{p,t}+e_{p,t}}.
]
Therefore the collision energy in classes with
[
alpha_{p,t}<n^{delta/2-arepsilon}
]
is only
[
n^{5+delta/2-arepsilon+o(1)}.
]

So almost all super-fifth colored energy is carried by ((p,t)) classes containing an independent set of size
[
oxed{n^{delta/2-arepsilon}}.
]

Each such set is a same-prime, same-level, endpoint-disjoint matching with pairwise distinct (h_-,h_+), separated resultant and determinant, no cross-gap divisibility, large tangent excess, and nonzero A03 pair-code coordinates.

## IMPACT

A05/A08's adversary is now sharply specified.  Existing A08 examples do not realize this full package: the strongest nonlinear example still fixes (h_-).

**NEXT:** attack this cleaned monochromatic rainbow matching directly.  The first candidate is to combine its pairwise (h_-) diversity with A01's row-normalized ((p,Omega)) code and A07's three-product fixed-level coordinates; avoid any return to label-only DRC or isolated local exclusions.
