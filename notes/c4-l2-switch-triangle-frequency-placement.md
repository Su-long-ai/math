# C4 / ℓ=2: the two switch frequencies are the physical triangle-measure coordinates

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact root-level placement of the centered two-star triangle measure inside the twelve-root hollow C4. Six specific actual roots carry the three chord factors (h,h-t_1,h-t_2); after adjoining the two physical score offsets and the third switched level, they recover the other six roots with (O_P(1)) multiplicity. The remaining double-centered theorem is therefore an operator-placement problem, not a missing coordinate problem.

This checkpoint connects

- `c4-l2-centered-two-star-kernel.md`;
- `c4-l2-switches-read-ceva-base-score.md`;
- `c4-l2-switch-score-ceva-six-frequency-factorization.md`.

The triangle spectral measure
[
|S(alpha)|^2|S(eta)|^2|S(alpha-eta)|^2
]
is not an abstract Fourier surrogate. It is carried by six literal roots from two adjacent stars of the same twelve-root C4.

---

## 1. Root notation

Normalize the physical score positions by
[
v_0=0,qquad
v_1=h,qquad
v_2=h+r,qquad
v_3=h+s.
	ag{1}
]

For every oriented edge (ij), write
[
(x_{ij},y_{ij})
]
for the selected ordered root pair, with (x_{ij}) at the lower-index physical vertex and
[
P(y_{ij})-P(x_{ij})=v_j-v_i.
]

Thus
[
P(y_{01})-P(x_{01})=h.
	ag{2}
]

The exact switch formulas are
[
t_1=h+P(x_{02})-P(x_{13}),
	ag{3}
]
[
t_2=h+P(x_{03})-P(x_{12}),
	ag{4}
]
and
[
t_0=h+r+P(x_{01})-P(x_{23}).
	ag{5}
]

All twelve roots are pairwise distinct on the retained hollow carrier.

---

## 2. The first two stars give three literal root-disjoint chords

Rearranging (3)--(4),
[
oxed{
h-t_1=P(x_{13})-P(x_{02}),
}
	ag{6}
]
[
oxed{
h-t_2=P(x_{12})-P(x_{03}).
}
	ag{7}
]

Together with (2), the six roots
[
oxed{
x_{01},,y_{01},,
x_{02},,x_{13},,
x_{03},,x_{12}
}
	ag{8}
]
form three pairwise root-disjoint true chords with exact cubic scores
[
oxed{
h,qquad h-t_1,qquad h-t_2.
}
	ag{9}
]

These are exactly the three factors in the two-star identity
[
C(t_1,t_2)
=
sum_h r(h)r(h-t_1)r(h-t_2).
	ag{10}
]

Thus the scalar variable called (d) in the four-star convolution is literally the physical edge score (h=v_1-v_0).

No auxiliary root or synthetic chord is used.

---

## 3. The two switch Fourier variables generate the triangle density exactly

For two torus frequencies (alpha,eta),
[
e(-alpha t_1-eta t_2)
]
equals, by (3)--(4),
[
egin{aligned}
&e(-(alpha+eta)h)\
&quadcdot
e!left(-alpha P(x_{02})+alpha P(x_{13})ight)\
&quadcdot
e!left(-eta P(x_{03})+eta P(x_{12})ight).
end{aligned}
	ag{11}
]

Using (2), the first factor is
[
e!left(
-(alpha+eta)P(y_{01})
+(alpha+eta)P(x_{01})
ight).
	ag{12}
]

Therefore, if only the six roots (8) are summed without further decorations, the two-switch Fourier transform is exactly
[
oxed{
|S(alpha+eta)|^2
|S(alpha)|^2
|S(eta)|^2.
}
	ag{13}
]

After the harmless change (etamapsto-eta), this is the triangle density
[
|S(alpha)|^2|S(eta)|^2|S(alpha-eta)|^2
]
of the centered two-star measure (
u).

Hence the Markov operator (P) from the centered two-star checkpoint is the exact normalized two-switch Fourier operator on these six physical root roles.

---

## 4. Role separation only replaces (S) by fixed role-restricted sums

Under the twelve-role random colouring already used in the proper-Ceva reduction, the six roots in (8) lie in six fixed disjoint role classes.

Equation (11) then produces the corresponding role-restricted exponential sums
[
S_{ho}(	heta)
=
sum_{xin A_ho}e(	heta P(x)).
]

The role recut costs only the fixed constant (12^{-12}).
No score or switch identity changes.

Thus the triangle placement survives the exact root-role separation needed for the genuine C4 operator.

---

## 5. Six triangle roots plus ((r,s,t_0)) recover the full twelve-root state with bounded fibre

The six roots (8) determine
[
h
]
by (2), and determine
[
t_1,t_2
]
by (3)--(4).

Now additionally prescribe the two physical score offsets
[
r,qquad s
]
from (1), and the third switched level
[
t_0.
]

Then every remaining root is boundedly determined.

### Edge (02)

Its score is
[
h+r.
]
The root (x_{02}) is already known, so (y_{02}) solves
[
P(y_{02})=P(x_{02})+h+r.
]
There are at most three algebraic possibilities.

### Edge (13)

Its score is
[
s.
]
The root (x_{13}) is known, so (y_{13}) has at most three possibilities.

### Edge (03)

Its score is
[
h+s.
]
The root (x_{03}) is known, so (y_{03}) has at most three possibilities.

### Edge (12)

Its score is
[
r.
]
The root (x_{12}) is known, so (y_{12}) has at most three possibilities.

### Edge (23)

Equation (5) gives
[
oxed{
P(x_{23})
=
h+r+P(x_{01})-t_0.
}
	ag{14}
]
Hence (x_{23}) has at most three possibilities.

Finally
[
P(y_{23})-P(x_{23})=s-r,
]
so (y_{23}) has at most three possibilities.

Therefore
[
oxed{
	ext{six triangle roots }(8)
+(r,s,t_0)
Longrightarrow
O_P(1)
	ext{ full twelve-root states.}
}
	ag{15}
]

The hollow, private, nonzero-score and derivative-regular requirements only remove possibilities.

---

## 6. Cayley labels become bounded decorations once the score offsets are retained

Every physical edge Cayley label is
[
Z_{ij}=zeta(x_{ij})zeta(y_{ij})
]
on the nonzero-(kappa) chart, with the reciprocal analogue for the pure cube.

By (15), after the six triangle roots and ((r,s,t_0)) are fixed, all six edge labels are determined with (O_P(1)) multiplicity.

Thus the finite-field Ceva label triple is a **bounded decoration** of the triangle-frequency physical state after these three exact scalar coordinates are retained.

This is the precise finite-multiplicity interface needed by any tensor/compression placement theorem.

---

## 7. What remains nontrivial

Equation (15) does not by itself prove that the centered scalar Markov operator and the centered Ceva operator tensorize.

The unresolved issue is operator order:

- the triangle Fourier transform acts on the six roles in (8);
- exact score closure introduces (r,s);
- the third switch carries (t_0);
- the Ceva label operator acts after the bounded completion to all twelve roots.

A correct proof must show that the maps which add ((r,s,t_0)) and complete the remaining roots are bounded operators/partial isometries at the original normalization.  One may not square their fibre sizes independently.

But the old coordinate objection is gone:
[
oxed{
	ext{the scalar triangle variables and the Ceva labels already coexist on one finite-fibre physical state.}
}
]

---

## 8. Updated placement target

Let (P^circ) be the centered positive contraction from the two-star triangle measure, and let
[
mathsf A_{m Ceva}^circ
]
be the normalized centered Ceva operator with norm at most (1/p).

The remaining short-branch theorem can now be phrased as:

> **Physical completion placement.**  
> Insert the exact ((r,s,t_0)) completion map between the six-root triangle state and the full Cayley-labelled twelve-root state, and prove that this map has (M^{o(1)}) operator norm under the original score/switch weights.

If so, the full centered operator is a compression of
[
P^circotimesmathsf A_{m Ceva}^circ
]
up to (M^{o(1)}), and therefore has norm
[
M^{o(1)}p^{-1}.
]

At (pasymp n), this is exactly the missing one power.

**Main scalar theorem remains OPEN.**


---

## 9. The physical completion relation has bounded Schur norm

The finite-fibre statement (15) is stronger at the operator level than a bare counting lemma.

Let (mathscr S) be the seed state space consisting of
[
sigma=
igl(
x_{01},y_{01},x_{02},x_{13},x_{03},x_{12};
r,s,t_0
igr)
	ag{16}
]
on the retained role-separated live chart.

Let (mathscr F) be the full twelve-root physical state space, retaining the six ordered edge pairs, exact score-gradient closure and the three switched levels.  Every
[
Finmathscr F
]
has one unique seed
[
pi(F)inmathscr S
]
obtained by reading the six displayed roots and the exact integers
[
r=d_{12},qquad
s=d_{13},qquad
t_0.
	ag{17}
]

Conversely, Section 5 shows that a fixed seed has at most
[
C_Ple 3^6
	ag{18}
]
algebraic full completions before the hollow/private/live cuts; the actual physical set has no more.

Define the incidence operator
[
oxed{
(Jf)(F)=f(pi(F)),
}
	ag{19}
]
equivalently the (0)-(1) matrix
[
J_{F,sigma}=1_{pi(F)=sigma}.
]

Every full-state row has exactly one nonzero entry and every seed column has at most (C_P) nonzero entries.  Hence
[
|J|_{infty	oinfty}=1,
qquad
|J|_{1	o1}le C_P.
]
Schur interpolation gives
[
oxed{
|J|_{2	o2}le sqrt{C_P}=O_P(1).
}
	ag{20}
]

The adjoint satisfies the same bound.

If bounded score multiplicities or a finite affine-depression denominator are restored, the right side becomes only
[
M^{o(1)}.
	ag{21}
]

Thus the completion requested in Section 8 is already a bounded Hilbert-space embedding.

---

## 10. Exact scalar coordinates and positive masks are diagonal through the completion map

The three integers
[
r,qquad s,qquad t_0
]
are seed coordinates.  Therefore every bounded weight
[
w(r,s,t_0)
]
acts as a diagonal multiplier (D_w) on (ell^2(mathscr S)), and on full states
[
D_{wcircpi},J
=
J,D_w.
	ag{22}
]

In particular:

- the hard-(t_0) dyad indicator;
- the positive majorant (R_{t_0}/U);
- fixed/nonzero (r,s,s-r) score masks;
- any bounded exact-score role selector depending only on these three coordinates

pass through (J) without norm loss.

The hollow/private/twelve-distinct masks live on (mathscr F).  They are diagonal projections of norm at most one and can be inserted after (J):
[
Pi_{m hollow}J.
	ag{23}
]
Hence they also cannot enlarge the operator norm.

This removes the tuple-mask objection for these physical restrictions.

---

## 11. The completion multiplicity is no longer the placement obstruction

Combining (20)--(23), every factor in the route
[
ell^2(mathscr S)
overset{J}{longrightarrow}
ell^2(mathscr F)
overset{Pi_{m hollow}}{longrightarrow}
ell^2(mathscr F)
]
has norm (M^{o(1)}) or (1).

Therefore the missing one-power cannot be lost in

- completing the other six roots;
- restoring the exact score-gradient edges;
- imposing the third switch (t_0);
- imposing hollowness, privacy or twelve-root distinctness.

The remaining placement question is now strictly narrower:

[
oxed{
	ext{do the centered triangle scalar operator }P^circ
	ext{ and the centered Ceva operator act on compatible tensor axes}
}
	ag{24}
]
before the bounded completion (J)?

If yes, then
[
Pi_{m hollow}J
igl(P^circotimesmathsf A_{m Ceva}^circigr)
J^*Pi_{m hollow}
]
has norm
[
ll
M^{o(1)}p^{-1}.
	ag{25}
]

So the finite-completion part of the physical placement theorem is **proved**.  Only the tensor-axis/type compatibility remains open.
