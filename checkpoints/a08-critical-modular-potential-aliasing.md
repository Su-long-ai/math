# A08 checkpoint: standalone modular potential energy is false at critical height

**Status: PROVED critical-height physical-root obstruction.**

For the pure cubic
[
P(x)=x^3,qquad phi(x)=3x^2,
]
take any sufficiently large prime (pequiv2pmod3) and
[
n=lfloorsqrt pfloor.
]

By averaging cyclic intervals of length (3n), choose
[
Ssubset3(mathbf F_p^	imes)^2,qquad |S|=n,
]
inside one interval of length (3n).  Lift one square root (x_s) for
each (sin S).

Then:
- (A={x_s}subset[1,p-1]), so (Masymp pasymp n^2);
- (xmapsto x^3mod p) is injective because (pequiv2pmod3);
- (phi(A)mod p=S);
- (|S+S|<6n), hence
  [
  oxed{E_{mathbf F_p}^+(S)>n^3/6;}
  ]
- but exact integer potential energy satisfies
  [
  oxed{E_{mathbf Z}^+(phi(A))ll p^{o(1)}n^2}
  ]
  by the sum-of-two-squares divisor bound.

So modular carry aliasing can cost a full factor (n^{1-o(1)}) at the
actual critical first-prime scale.

This decisively kills a standalone modular-potential-energy repair of A09's
character estimate.  The potential must remain coupled to exact
pair-score/switching information.

Proof:
[notes/a08-critical-modular-potential-aliasing.md](../notes/a08-critical-modular-potential-aliasing.md)

Regression:
[experiments/a08_critical_modular_potential_aliasing.py](../experiments/a08_critical_modular_potential_aliasing.py)

**NEXT:** try to combine this maximal potential aliasing with a genuine
same-((p,t)) fixed-level / broad-switch family.  Failure should be
converted into a joint score--potential energy theorem.
