# C07 checkpoint 04 — fixed symplectic-area incidence is too late on the hard level

**Status: PROVED external-theorem no-go / scope correction.**  
Issue: #28. Branch: `research/c07-external-theorems`.

The canonical C01 lift code gives the exact identity
[
K=t/p=det(L_0,L_1).
]
This originally suggested importing determinant/symplectic-energy theorems.

After the newest C01 hard-level reduction, this lane must be scoped much more
carefully.  The only scalar branch still requiring closure is already localized
to one **exact nonzero level**
[
t=t_*.
]
Therefore on one genuine first-prime cell
[
oxed{K=K_*:=t_*/p}
]
is fixed.

This checkpoint checks the strongest standard symplectic tools against that
fixed-(K) carrier.  None gives the missing global saving.

## 1. Distinct-area theorems act on the wrong pairs

Murphy--Petridis--Roche-Newton--Rudnev--Shkredov prove, for a non-collinear
point set (Psubset mathbf F_p^2) of suitable size, a power lower bound for
the number of symplectic values
[
omega(P)={det(x,y):x,yin P}setminus{0}.
]

This is a genuine threshold-breaking theorem for **all cross-pairs**
((x,y)in P^2).

The physical C01 code is different.  One transition produces one correlated
ordered pair
[
(L_0(r),L_1(r))
]
satisfying
[
det(L_0(r),L_1(r))=K_*.
]
The cross-pair
[
(L_0(r),L_1(r'))
qquad(r
e r')
]
is generally not a physical transition and need not satisfy any original
row, carry, A02/B03, endpoint-disjoint, or record-provenance condition.

Hence a theorem saying that the union of lift vectors determines many
symplectic values does **not** say that the physical transition family
occupies many exact carries.  On the surviving hard branch it cannot:
every physical transition already has the same (K_*).

This rules out direct use of distinct-area growth on the current carrier.

## 2. Fixed nonzero area is just a point-line incidence graph

Reduce the lift vectors modulo a finite field and suppose first that
[
K_*
otequiv0pmod p.
]
For every nonzero (xinmathbf F_p^2), the equation
[
det(x,y)=K_*
]
is an affine line in (y), not passing through the origin.

Moreover (xmapsto ell_x) is injective: if
[
det(x,y)=K_*=det(x',y)
]
define the same affine line with (K_*
e0), their normalized linear
functionals agree and hence (x=x').

Thus for arbitrary lift endpoint sets (P_0,P_1),
[
#{(x,y)in P_0	imes P_1:det(x,y)=K_*}
]
is exactly a point-line incidence count.

Vinh's spectral incidence theorem gives
[
oxed{
I_{K_*}(P_0,P_1)
=
rac{|P_0||P_1|}{p}
+
O!left(sqrt p,sqrt{|P_0||P_1|}ight).
}
	ag{1}
]

The same estimate has the standard weighted (ell^2) form for
**vertex-product weights**.

## 3. The Vinh error is above the present sparse scale

On the critical first-prime scale used by C01,
[
p=n^{2+o(1)}.
]
Hence
[
sqrt p=n^{1+o(1)}.
]

Let (R) be the number of physical canonical lift edges in one hard-level
subfamily.  In the worst case
[
|P_0|,|P_1|asymp R,
]
and (1) gives
[
I_{K_*}
ll
R^2/p+sqrt p,R.
]
The error term is
[
n^{1+o(1)}R,
]
which is larger than the trivial physical edge count (R).

So the Vinh-scale spectral theorem is not merely slightly weak; on the
actual sparse incidence graph it gives no improvement at all unless one
first proves additional endpoint compression of a full power.

The newer threshold-breaking distinct-value theorem does not repair this,
because it addresses cross-pair support rather than the fixed-value sparse
edge graph.

## 4. The physical reciprocal-row weight is an edge weight, not a vertex product

There is a second, independent typing obstruction.

One physical transition (r) carries its original row/record provenance and
weight.  After the normalized covariance split this is ultimately derived
from quantities such as
[
1/N_g
quad	ext{or}quad
b_r=rac1{n^2N_g}.
]

Under the canonical lift map this becomes a weight on the **physical edge**
[
e_r=(L_0(r),L_1(r)).
]

A weighted Vinh theorem controls sums of the form
[
sum_{det(x,y)=K_*}alpha(x)eta(y).
]
There is no canonical factorization
[
b_r=alpha(L_0(r))eta(L_1(r))
]
that preserves the original record weight.

Aggregating incident record mass into endpoint functions and then taking the
product creates nonphysical cross-edges.  Keeping record provenance by
decorating the endpoints instead makes the incidence graph essentially a
private-edge/matching lift, eliminating the geometric gain.

Thus even in a range where (1) were numerically useful, a direct weighted
import would still need a new record-to-vertex factorization theorem.

## 5. Exact integer (K) is finer than finite-field area

The determinant identity is an **integer** identity
[
K=t/p.
]
The canonical lift coordinates can have polynomial height substantially
larger than (p); in particular the second lift is built from divided
differences of a cubic.

Reducing
[
det(L_0,L_1)=K
]
modulo (p) forgets the exact (K)-coordinate.  Before the maximal-band
single-carry reduction this could merge polynomially many exact carries in
one residue class, precisely the replication that C01 is not allowed to
hide.

The current hard level avoids that particular aggregation only because
(K=K_*) is already fixed.  But then Sections 1--4 apply and the
determinant-value route has no remaining spread to exploit.

If
[
K_*equiv0pmod p
]
the finite-field relation degenerates further to radial collinearity, making
a Vinh nonzero-area import unavailable altogether.

## 6. Cartesian symplectic-energy bounds do not match the canonical lift set

A useful special theorem in Murphy et al. gives, for
(Tsubsetmathbf F_p), (|T|le p^{2/3}),
[
sum_s r_{TT-TT}(s)^2ll |T|^{13/2},
]
where this is the symplectic energy of the Cartesian set (T	imes T).

The canonical lift points are not known to form a Cartesian product, nor a
bounded union of products.  Their two coordinates are coupled by the
physical cubic transition and by the canonical slope/lift equations.

Replacing them by coordinate projections and taking their full Cartesian
product again creates nonphysical lift pairs and loses the constant physical
fibre that makes the code useful.

So this stronger energy theorem also does not type-check.

## 7. External-theorem decision

For the **current fixed exact hard level**, stop pursuing:

- distinct symplectic-value growth;
- Vinh fixed-area incidence without a new endpoint-compression theorem;
- Cartesian determinant-energy estimates;
- finite-field reduction of exact (K) as a substitute for the physical
  carry label.

The determinant identity remains structurally valuable inside C01, but its
current role is algebraic/provenance, not an external incidence theorem.

The external route that can still affect the live frontier must act on the
object that remains genuinely variable on the fixed-(t_*) theta:
the **single physical B09 character / non-coboundary voltage trace before
positivity**.

Accordingly C07's next task is to audit whether character Parseval,
Hausdorff--Young, or Schatten interpolation lets the scalar/Mellin inversion
use the already-proved character-averaged or one-character (S_4) bounds
without first pigeonholing/absolute-valuing the character.

## References

- L. A. Vinh, point-line incidence over finite fields:
  [
  |I(P,L)-|P||L|/p|lesqrt psqrt{|P||L|}.
  ]
- B. Murphy, G. Petridis, O. Roche-Newton, M. Rudnev, I. D. Shkredov,
  *New results on sum-product type growth over fields*, in particular
  Theorem 5 and Lemma 18 on symplectic values/energy.

No global STATUS.md or HANDOFF.md edit is made.
