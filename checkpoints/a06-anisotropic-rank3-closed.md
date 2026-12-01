# A06 checkpoint — anisotropic residual sharply reduced; curve-level audit OPEN

**CORRECTED STATUS after a curve-level audit.**

The branch has proved several substantial sector closures, but Issue #7 is
**not yet ready for integrator review**.

## Proved

1. The old short-axis exit is exactly (b>3u); every remaining shape has
   (uge1/4).
2. Conditioning on the genuine cubic root class removes an arbitrary
   polynomial face gcd from the short-face determinant.  Hence
   (1/4le ule7/20) is closed without a
   (q_{m face}=n^{o(1)}) hypothesis.
3. In the high-(u) residual the primitive face score
   (a k_b+c k_v) is injective on the whole coefficient rectangle.
4. The common sampled weight-16 subsidiary curve has coefficient degree
   six, root degree two, and genus at most two.
5. Genus two forces an independent canonical auxiliary of weight at most
   three.
6. Genus one forces an independent canonical auxiliary of weight at most
   four.
7. The exposed weight-3/4 **surfaces** have a uniform anisotropic endpoint
   staircase; exact Fraction regressions are committed.

## Important correction

The last item is a **surface-level determinant route**, not automatically a
smaller point count for an already-produced degree-six subsidiary curve.

If a weight-16 curve (C) lies on a curve-specific low-weight surface
(G), a good determinant on (G) may produce another surface whose
intersection still contains (C).  The generic curve charge can therefore
remain
[
                         n^{b/6+o(1)}.
]
Consequently the implication

> low-weight auxiliary surface is paid (Rightarrow) the weight-16
> degree-six curve is paid

has **not** been proved.

The durable low-weight certificates remain correct for what they state; only
the stronger curve-level interpretation is withdrawn.

## Exact remaining blocker

The hard curve can be reduced to explicit low-pole normal forms.

For genus two,
[
 k_i=A_i(x)+c_ipsi,qquad psi^2=F_6(x),
]
and in the (r=2) shortest-coordinate branch
(k_u=alpha x+eta).  After normalizing the face direction
(d_b=q a,d_v=q c,(a,c)=1), the anti-invariant face vector is proportional
to ((c,-a)).

For genus one,
[
 k_i=A_i(x)+(b_i+c_i x)psi
]
with a two-dimensional anti-invariant space.

The next theorem must use these explicit equations together with the genuine
face arithmetic to improve the **per-curve** exponent below (b/6), at
least on the narrow high-(u), near-(b=v) ridge.  Merely running another
surface determinant is insufficient.

A useful arithmetic dichotomy is already visible: on the (r=2) genus-two
branch, modulo a primitive face stride one face coordinate is a short
rational window for a cubic polynomial, while the opposite normalization is
the same hyperelliptic double cover.  Any modular gain must be shown not to
be just the carrier denominator counted twice.

## Global coverage still to audit afterward

The previous finite scan also reported isolated near-diagonal weight-15
((5,4,2)) and weight-18 ((6,5,3)) cells.  Even after the weight-16
curve-level bound is repaired, those cells require an exact full-parameter
coverage audit rather than a sampled-grid assertion.

Therefore the current state is
[
oxed{	ext{A06 OPEN: low-}u	ext{ closed; high-}u	ext{ reduced to a
curve-level low-genus estimate plus final weight-15/18 coverage.}}
]

The unrestricted scalar eighth remains OPEN independently: no theorem here
forces an arbitrary counterexample into a rank-three carrier.
