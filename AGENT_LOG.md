# A07 Agent Log

Issue: https://github.com/Su-long-ai/math/issues/8

Branch: research/a07-generic-fixed-level

Workstream: Generic nonzero fixed-level target

## CLAIM

**PROVED branch-local structural theorem; full target OPEN.**

For every fixed cubic and every nonzero balanced scalar level, after the integral depressed-coordinate change:

1. the level hypersurface contains no rational affine two-plane;
2. after the already-paid two-moving cancellation/reflection degeneracies, every fixed rational direction supports at most six affine lines on that level;
3. the only directions where the generic Bézout argument can degenerate are the paired-square families
   \[
   (p,q,p,q),\quad(p,q,q,p),\quad(p,-p,q,-q),
   \]
   and each of these supports at most three line classes at a nonzero level.

This is a no-affine-plane / no-parallel-cylinder theorem. It does not yet sum over all changing directions and therefore does not prove \(c_t\ll M^\eta n\).

## IMPACT

A hypothetical superlinear generic nonzero fibre cannot be explained by an \(H^2\)-sized affine plane or by a cylinder containing many parallel rational lines. Together with the existing pure-cube pointwise line theorem, the affine-linear obstruction is completely paid for pure cubes. For a general shifted cubic the remaining obstruction is direction-dispersed and nonlinear.

The conclusion is independent of commensurate centres, common pitch, ordinary defect and resultant. It therefore advances the genuinely generic part of Issue #8 rather than enlarging a supplied-template sector.

## PROOF / MECHANISM

Depress the cubic with \(z=3ax+b\), obtaining
\[
\Phi(z)=f(z_1)+f(z_2)-f(z_3)-f(z_4)=D\ne0,\qquad f(z)=z^3+\kappa z.
\]

For an affine two-plane, its direction plane gives a rational projective line on
\[
v_1^3+v_2^3-v_3^3-v_4^3=0.
\]
A binary-linear-form Vandermonde argument classifies the rational Fermat lines into the three pairings. In each pairing, constancy of the cubic level forces both transverse offsets to vanish, hence \(D=0\), contradiction.

For a line \(z=u+sv\), constancy is exactly
\[
C_3(v)=0,\quad
L_v(u)=\sum\epsilon_i v_i^2u_i=0,\quad
Q_v(u)=3\sum\epsilon_i v_i u_i^2+\kappa\sum\epsilon_i v_i=0,\quad
\Phi(u)=D.
\]
If the plane section \(C_3|_{L_v=0}\) is irreducible, a positive-dimensional family of parallel lines would sweep out a common surface component of the quadratic and cubic equations in \(L_v=0\); their top forms would then have a common factor, impossible. Bézout leaves at most six line classes.

Reducibility forces \(L_v=0\) to contain a rational Fermat line, giving the three paired-square direction families above. In those families a transverse class parameter \(A\) satisfies
\[
D=
-\frac{A(p^2-q^2)}{4q^6}
\left(A^2(p^4+p^2q^2+q^4)+4\kappa q^4\right),
\]
so \(D\ne0\) leaves at most three classes.

## EXPONENT LEDGER

No density exponent is spent in this local theorem.

* affine-plane obstruction: exact algebraic exclusion;
* generic fixed direction: at most 6 line classes;
* paired-square exceptional direction: at most 3 line classes;
* existing two-moving degeneracies remain at the previously proved target scale \(O(M^\eta n)\) pointwise when invoked.

No new \(n^\delta\), \(M^\theta\), or \(\lambda\)-loss is introduced.

## OBSTRUCTIONS / FAILED CANDIDATES

* **Universal rational-line covering is false.** The existing witness in affine-line-cubic-fibre-cut.md gives nonzero integer fibre points with no rational line direction.
* **A fixed direction is not the whole problem.** The cubic threefold has many changing directions over the algebraic closure; bounding six lines per direction does not bound the number of directions.
* **Latest main first-prime smooth-secant theorem does not directly solve fixed levels.** It strengthens the heavy Fourier inverse, but the one-prime inverse still requires a sufficiently large Fourier-amplitude band; merely assuming one \(c_t\) is superlinear does not automatically supply that hypothesis.
* **Short-carry forcing is the wrong global shape on the genuine heavy branch.** Main's heavy-level defect/resultant dispersion forces broad ordinary-defect and resultant support.

Strongest surviving route: use exact changing-direction/chord invariants and the broad resultant geometry, not a short menu of commensurate carries.

## DURABLE FILES

* notes/generic-fixed-level-linear-obstructions.md
* experiments/generic_fixed_level_linear_obstruction_checks.py
* checkpoints/generic-fixed-level-linear-obstructions.md

The regression checks 222 primitive all-nonzero small integer Fermat directions and verifies that reducible paired-square directions are exactly the three exceptional families in the tested range; it also checks the exceptional fixed-level formula exactly over rationals.

Main results explicitly absorbed into the successor:
* notes/generic-first-prime-smooth-secants.md
* notes/heavy-level-defect-resultant-dispersion.md
* notes/affine-line-cubic-fibre-cut.md

## NEXT

Highest-yield successor: attack the direction-dispersed nonlinear remainder.

First target: combine
\[
\Delta^2=D_0(D_0h^2+4R),\qquad D_0=(x-y)(z-w),
\]
with the quartic resultant identity and the latest smooth first-prime secant mark. Determine whether fixed nonzero scalar level plus a low-complexity chord-product / direction invariant has divisor-many fibres, and then quantify how many such invariants a superlinear fibre must occupy.

If that fails, record the exact countermodel and pass to changing-direction Fano/resultant incidence rather than reverting to commensurate-centre forcing.

## Integration rule

Do not edit global STATUS.md or HANDOFF.md from this branch. Keep Issue #8 active while the successor remains open; expose substantive checkpoints to the integrator through the branch and Issue thread.


## UPDATE — three-product fixed-level dispersion

A second branch-local theorem is now proved in notes/fixed-level-chord-product-fibres.md.

After the depressed-coordinate change, for the chord product \(J=(u_1-u_2)(u_3-u_4)\), every nonresonant fixed \((\tau,J)\)-fibre has \(O(M^\eta)\) records.  The homogeneous norm resonance is pointwise target-sized because
\[
16\tau=h(3g^2+h^2+16\kappa),
\]
so \(h\mid16\tau\) and only divisor-many resonant gap pairs occur.

The same proof applies to both opposite-sign matchings and to the same-sign side grouping.  After deleting \(O(M^\eta n)\) records from one nonzero level,
\[
A=(u_1-u_2)(u_4-u_3),\quad
B=(u_1-u_3)(u_4-u_2),\quad
C=(u_1+u_4)(u_2+u_3)
\]
all have \(O(M^\eta)\) fixed-value fibres.  Since \(R=AB\), a superlinear level is simultaneously broad in both resultant factors and in the absolute side-centre product \(C\).

This supersedes the previous NEXT item "determine whether a low-complexity chord-product invariant has divisor-many fibres": that target is now PROVED.

### Current NEXT

Exploit the joint three-product image rather than prove another one-coordinate fibre lemma.  In particular:
1. derive exact algebraic relations among \(A,B,C,\tau\) and a minimal extra sign/centre parameter;
2. test whether fixing two of \(A,B,C\) leaves only divisor-many records, and whether low additive/multiplicative energy in the three projected supports follows;
3. absorb main's latest free secant-slope cleanup when a prime mark exists, but keep an integer route valid for \(\tau=\pm1\) and other levels with no useful large prime divisor.


## UPDATE — rooted factorization, corrected tangent cut, and bad-level pair normal form

Three further A07 reductions are now proved.

### Rooted row factorization

After depressing the cubic,
\[
\tau-[f(x)-f(x-h)]
=
3(u_2+u_3)(u_2-x+h)(u_3-x+h).
\]
Hence for four-distinct records
\[
d_{\tau,h}(x)\ll M^\eta
\]
in every slot.  A high-degree physical root must therefore spread over \(M^{-o(1)}d_\tau(x)\) ordinary defects.

The same root-level conclusion holds for both internal resultant factors:
\[
d_{\tau,A}(x),\ d_{\tau,B}(x)\ll M^\eta.
\]
Thus a high-degree root must be simultaneously broad in \(h,A,B\).

### General-cubic corrected tangent excess

For the depressed cubic the fixed-level resultant surface is
\[
12R=h^4+4\kappa h^2+3q^2-4\tau h.
\]
Subtracting the exact quadratic correction \(4\kappa(H-h)^2\) from the raw tangent excess restores
\[
\mathcal E^\sharp
=
(H-h)^2(H^2+2hH+3h^2)+3(Q-q)^2.
\]
Therefore the A02 \(K^{3/4}\) near-tangent cut holds for every fixed cubic.

### Quadratically abundant generic pairs

If one nonzero level has \(m\ge n^{1+\delta}\) records, then after target-sized one-record deletions there remain \((1-o(1))m^2\) ordered pairs that are simultaneously:
- eight-root-distinct;
- outside all three one-product resonances;
- separated by \(>m^{1-\rho}\) in each of \(A,B,C,R\);
- corrected tangent excess \(>m^{4/3-\rho}\);
- nondegenerate in A03's quartic row coordinate \(C_\tau(h)-C_\tau(h')\).

This is the preferred counterexample normal form.  A08's isolated generic pairs are no longer the right adversary; a true bad level must produce this structure at quadratic abundance.

### Durable additions

- notes/a07-rooted-fixed-level-factorization.md
- experiments/a07_rooted_fixed_level_factorization.py
- checkpoints/a07-rooted-fixed-level-factorization.md
- notes/a07-corrected-tangent-excess.md
- experiments/a07_corrected_tangent_excess.py
- checkpoints/a07-corrected-tangent-excess.md
- notes/a07-bad-level-generic-pair-extraction.md
- checkpoints/a07-bad-level-generic-pair-extraction.md

### Current NEXT

Attack the abundant generic pair reservoir, not isolated records.

Highest-yield interfaces:
1. try to make A03's second pair-code coordinate \(X^2-X'^2\) pointwise negligible or sparse on the A07 pair reservoir;
2. combine rooted \(h,A,B\)-dispersion with A04's actual root-pair rectangle reservoir;
3. use the pairwise low-codegree \((A,B,C)\) projections to force a root-provenance configuration that A02/A03 can bound.

Do not search for another universal algebraic relation among \(A,B,C\): the finite-fibre theorem proves their fixed-level image is full-dimensional.


## UPDATE — fixed-level side potentials and large centered label

A further pointwise theorem is proved in
`notes/a07-fixed-level-side-potential-fibres.md`.

On every prescribed nonzero level, the three coordinates
[
S_+=f(u_1)+f(u_4),qquad
Q_+=u_1^2+u_4^2,qquad
Q_-=u_2^2+u_3^2
]
have fixed-value fibres (O(M^eta)).  The proof is elementary and
integer-valued: binary same-sign cubic sums factor as
[
f(u)+f(v)=(u+v)(u^2-uv+v^2+kappa),
]
while fixed square sum uses the two-squares divisor bound.

Hence if a bad level has (mge n^{1+delta}), then after deleting
(o(m^2)) pairs one may simultaneously require
[
|Delta S_+|, |Delta Q_+|, |Delta Q_-|>m^{1-ho}.
]
In the depressed normalization A03's centered label is
[
W_square=-9,Delta Q_+,Delta Q_-,
]
so almost every remaining pair has
[
|W_square|>9m^{2-2ho}.
]

Moreover every exact centered value has only
[
N_{	au,W}(W)ll M^eta m
]
ordered pairs on this one level, including (W=0).  Thus
[
sum_WN_{	au,W}(W)^2ll M^eta m^3,
qquad
|operatorname{supp}W_square|gg M^{-eta}m.
]

This is stronger than merely deleting the global zero-shift sector and,
crucially, works for (	au=pm1) and other levels with no useful large
prime divisor.

### Durable additions

- notes/a07-fixed-level-side-potential-fibres.md
- experiments/a07_fixed_level_side_potential_checks.py
- checkpoints/a07-fixed-level-side-potential-fibres.md

### Current NEXT

Use the enlarged bad-level reservoir in which
[
A,B,C,R,U,V,Delta S_+,Delta Q_+,Delta Q_-,W_square
]
are all simultaneously nondegenerate / separated.  The highest-value
remaining interface is assigned-prime modular correlation: determine
whether these polynomially large exact centered products can collapse
modulo their own first-prime colors without violating the nearly simple A03
pair code.  Keep an integer fallback for fixed levels with no useful prime.


## UPDATE — almost-injective outer/inner moment shifts on one fixed level

A further fixed-level theorem is now durable in
`notes/a07-fixed-level-moment-shift-code.md`.

For one record define the outer pair moment
[
Phi_+(r)=
left(
u_1+u_4,;
u_1^2+u_4^2,;
f(u_1)+f(u_4)
ight).
]
For two records on the same nonzero level, write
[
sigma_+=Phi_+(r_1)-Phi_+(r_0)=(alpha,eta,delta).
]

Whenever (delta
e0),
[
N_{	au,sigma_+}(alpha,eta,delta)ll M^eta.
]
Indeed ((alpha,eta,delta)) fixes the ordinary, square and scalar
defects of the four outer endpoints, hence fixes their resultant through
[
12R=alpha^4+4kappaalpha^2+3eta^2-4alphadelta.
]
The (R
e0) branch is divisor-sized by the fixed-resultant theorem; the
(R=0) cross-equality branch is (O(1)) for (delta
e0).  Each outer
pair-pair then has only divisor-many compatible inner pair-pairs because
both inner same-sign cubic sums are fixed exactly.

The same theorem holds for the inner shift (sigma_-).

The zero-score-shift sector has only (O(M^eta m)) pairs on a fixed level,
so a bad level of size (mge n^{1+delta_0}) has
[
#operatorname{supp}sigma_+gg M^{-eta}m^2,
qquad
sum_{sigma_+}N(sigma_+)^2ll M^eta m^2,
]
and identically for (sigma_-).

Thus the bad fixed level is nearly Sidon in the **full exact same-sign
three-coordinate moment shift** on each side separately.

### Durable additions

- notes/a07-fixed-level-moment-shift-code.md
- experiments/a07_fixed_level_moment_shift_checks.py
- checkpoints/a07-fixed-level-moment-shift-code.md

### Current NEXT

Exploit the synchronization
[
Delta S_+=Delta S_-
]
between two individually near-Sidon outer/inner shift families.  Combine it
with the already-large centered product
[
W_square=-9,Delta Q_+,Delta Q_-
]
and the nearly-simple A03 ((U,V)) pair code.  Repeated exact shifts are no
longer a viable obstruction.


## UPDATE — line-free fixed-level compressed-cell energy

A third near-Sidon pair code is now proved in
`notes/a07-fixed-level-compressed-cell-energy.md`.

On one fixed depressed scalar level,
[
12R=h^4+4kappa h^2+3q^2-4	au h.
]
The resulting irreducible quartic graph surface in ((h,q,R)) contains no
nonconstant affine line: the line parameter's (t^4), then (t^2), then
(t) coefficients successively force the (h,q,R) directions to vanish.

Therefore the Jing--Wu surface-energy theorem already audited by A09 applies
with line occupancy factor (1).  If (m) actual records lie on this fixed
level and (M_	au(d)) counts record pairs with raw compressed shift
[
d=(Delta h,Delta q,Delta R),
]
then fixed-cell multiplicity plus Jing--Wu gives
[
sum_dM_	au(d)^2ll M^eta m^{2+arepsilon}.
]
Consequently
[
#operatorname{supp}(Delta h,Delta q,Delta R)
gg M^{-eta}m^{2-arepsilon}.
]

On a bad level, after deleting (o(m^2)) pairs, every surviving compressed
shift can also be required to have multiplicity at most (m^ho).

### Durable additions

- notes/a07-fixed-level-compressed-cell-energy.md
- experiments/a07_fixed_level_compressed_cell_energy_checks.py
- checkpoints/a07-fixed-level-compressed-cell-energy.md

### Current NEXT

Repeated exact labels are now eliminated in three different pair coordinate
systems.  The next useful gain must exploit compatibility, or the
multi-star/root-provenance structure of a superlinear level; another
single-code energy theorem is unlikely to move the exponent.


## UPDATE — rooted-colored cycle amplification and A02 exact-frequency absorption

The single-star obstruction has now been converted into a genuine cycle
obligation.

Using the existing endpoint-disjoint cycle transfer plus A07's rooted
(h,A,B) fibre bounds, a bad fixed level of size (m) yields, for every
fixed (k) above the density threshold,
[
Z^{hAB}_{k,	au}
gg
left(rac{M^{-o(1)}m}{n}ight)^{2k}
]
true (2k)-cycles with all (6k) roots distinct and with the (2k)
edge-values of each of (h,A,B) pairwise distinct.  At
(Masymp n^2, mge n^{1+delta}), choose (1/k<delta) to get
[
Z^{hAB}_{k,	au}ge n^{2kdelta-o(1)}.
]

Durable:
- notes/a07-fixed-level-colored-cycle-amplification.md
- checkpoints/a07-fixed-level-colored-cycle-amplification.md

This is the correct replacement for trying to prove a sublinear maximum
root degree: A05's one-star family is real, but fixed-power excess forces
many bounded-length cycles outside that model.

A02 has simultaneously proved a stronger cross-workstream interface that
A07 should use:
for two records on one exact scalar level, with exact common outer/inner
score shift (delta) and centered label (W_square),
[
N_t(delta,W_square)ll M^eta n
qquad(delta W_square
e0).
]
Thus the A07 fixed-level pair reservoir has exact
[
(delta,W_square)
]
support at least
[
M^{-eta}m^2/n,
]
and (delta) is the genuine real Fourier frequency before any modular
folding.  This supersedes the weaker use of the one-coordinate (W)
energy whenever (mgg n).

Cross-workstream source:
- A02 notes/a02-fixed-exact-shift-centered-linear-fibre.md
- A02 checkpoint a02-fixed-exact-shift-centered-linear-fibre.md

### Current NEXT

There are now two live, genuinely different routes:

1. **fixed-level cycle route:** upper-bound the rooted-colored cycles using
   their exact parity-string transitions; arbitrary ternary equalities are
   too weak because the signed trace has no forced sign correlation;
2. **exact-frequency route:** retain exact (delta)-orthogonality first,
   then use (W_square) / A03 pair-code arithmetic.  Do not fold
   (delta) modulo a prime prematurely.

The second route is currently higher-value because A01/A02 have just
removed the fixed-(delta) character-operator obstruction.


## UPDATE — exact switching-frequency / centered-label code

A02's latest fixed-exact-shift theorem is now absorbed pointwise into A07.

For two records on one fixed nonzero level, put
\[
\delta=\Delta T_{\rm outer}=\Delta T_{\rm inner},
\qquad
W_\square=-\xi\zeta.
\]
A07's side-score and side-potential fibre theorems already give
\[
\#\{\delta=0\}+\#\{W_\square=0\}\ll M^\eta m.
\]
A02 proves
\[
N_t(\delta,W_\square)\ll M^\eta n
\qquad(\delta W_\square\ne0).
\]
Hence
\[
\#\operatorname{supp}_{\mathbf Z^2}(\delta,W_\square)
\gg M^{-\eta}m^2/n,
\]
and
\[
\sum_{\delta W\ne0}N_t(\delta,W)^2
\ll M^\eta n\,m^2.
\]

For \(m\ge n^{1+\delta_0}\), exact \((\delta,W)\)-support is at least
\(n^{1+2\delta_0-o(1)}\).

The key interface is analytic: \(\delta\) is the genuine real Fourier
frequency.  A first-prime/signed argument should keep it exact through
real Fourier orthogonality and only Mellin-transform the centered coordinate
modulo its assigned prime.

This still does not prove the positive pointwise fibre: A01's useful coupled
operator uses the real conditional first-prime weights, while A07 must also
cover levels such as \(t=\pm1\).

Durable:
- notes/a07-exact-switch-centered-code.md
- checkpoints/a07-exact-switch-centered-code.md

### Current NEXT

Try to couple \((\delta,W)\) with A07's exact raw compressed shift and
outer/inner near-Sidon codes.  If no pointwise fibre improvement appears,
continue the rooted-colored cycle route rather than accumulating another
one-coordinate support theorem.


## UPDATE — rainbow-cycle girth shortcut refuted

The rooted-colored cycle reduction does **not** imply high girth.

Exact pure-cube \(C_4\) witness at common nonzero level \(-7120\):
\[
(14,22,10,6),\quad
(7,22,17,12),\quad
(7,16,2,15),\quad
(14,16,4,18).
\]
The twelve physical roots are all distinct after accounting for the four
required graph-vertex reuses, and the four edge triples
\[
(h,A,B)
\]
are
\[
(-4,-32,-96),\quad
(-10,-75,25),\quad
(-22,117,112),\quad
(-16,28,48),
\]
so the \(h\)-values, \(A\)-values and \(B\)-values are each separately
pairwise distinct.

Therefore proper/rainbow rooted arithmetic colors cannot be converted into
a \(C_4\)-free or high-girth graph hypothesis.  A pure Zarankiewicz shortcut
is invalid.

Durable:
- notes/a07-rainbow-c4-obstruction.md
- experiments/a07_rainbow_c4_obstruction.py

The live cycle route must exploit arithmetic relations between successive
edge triples / shared roots, not only color distinctness.

### Current NEXT

Two genuinely live mechanisms remain:

1. use exact-\(\delta\) signed/cross-prime inputs when available (A01/A02
   continue to strengthen this route);
2. for the all-integer fallback, derive a turn-level arithmetic upper beyond
   rainbow/girth.  The first promising physical coordinate is the curved
   chord center norm \(N=h_1S_1^2+h_2S_2^2\), because fixed nonzero
   \((t,N)\) has divisor-sized lifts by the existing curved-gap chord theorem.


## UPDATE — curved center norm and subpower two-frequency code

Two further exact fixed-level reductions are now durable.

### Curved center norm

For one record split into two actual chords
\[
j=x-y,\ S=x+y,\qquad k=c-d,\ T=c+d
\]
and put
\[
N=jS^2+kT^2.
\]
Then
\[
3N=4t-h^3+3Ah-4\kappa h,
\qquad h=j+k,\ A=jk,
\]
and
\[
hN-q^2=Ah^2-4R.
\]

By main's curved-gap chord theorem, every fixed
\[
(t,N\ne0)
\]
has \(M^{o(1)}\) actual record lifts.

The exceptional \(N=0\) sector is target-sized:
\[
4t=h(h^2-3A+4\kappa),
\]
so \(h\mid4t\), then \(A\) and the two gaps are fixed up to \(O(1)\), and
the homogeneous center norm contributes at most \(O(n)\) actual lifts.
Thus
\[
m_{t,N=0}\ll M^\eta n.
\]

Hence every genuinely bad level, after deleting a target-sized sector, is
almost injective in the nonzero exact curved norm \(N\).

Durable:
- notes/a07-fixed-level-curved-center-norm.md
- experiments/a07_fixed_level_curved_center_norm_checks.py
- checkpoints/a07-fixed-level-curved-center-norm.md

### Subpower \((\delta,W,\alpha)\) fibre

Retain the outer ordinary-sum switch
\[
\alpha=\Delta(u_1+u_4)
\]
in addition to exact cubic switch \(\delta\) and centered label
\(W_\square\).

For \(\delta W_\square\ne0\),
\[
N_t(\delta,W_\square,\alpha)\ll M^\eta.
\]
Indeed factor \(W_\square=-\xi\zeta\); for one \(\xi\), the outer
three-coordinate moment shift
\[
(\Delta s,\Delta Q,\Delta T)
=
(\alpha,\xi/3,\delta)
\]
is fixed, and the earlier A07 moment-shift theorem has subpower full
record-pair fibre.

The same holds with the inner ordinary shift
\[
\beta=\Delta(u_2+u_3).
\]

Equivalently
\[
\alpha=(\Delta\Sigma+\Delta h)/2,\qquad
\beta=(\Delta\Sigma-\Delta h)/2.
\]

Therefore a bad \(m\)-record level has
\[
M^{-o(1)}m^2
\]
distinct exact triples \((\delta,W_\square,\alpha)\), and likewise with
\(\beta\).  This removes the final linear exposed-root factor from A02's
\(N_t(\delta,W)\ll M^\eta n\) once one ordinary switching frequency is
retained.

Durable:
- notes/a07-two-frequency-centered-code.md
- checkpoints/a07-two-frequency-centered-code.md

### Current NEXT

For the signed/colored route, preserve the **two exact real Fourier
frequencies** \((\delta,\alpha)\) before modular/Mellin treatment of
\(W_\square\).  This is strictly stronger than the exact-\(\delta\) code
alone.

For the no-prime integer route, continue with the nonzero curved norm and
rooted-colored cycles.  Do not return to:
- high-girth/rainbow-only graph bounds (explicitly refuted);
- another isolated one-coordinate support theorem;
- A08's affine square-product Diophantine subproblem, whose entire line
  stratum is already target-sized for A07.


## UPDATE — primitive determinant / derivative-conductor normal form

The canonical shifted two-sum residual now has a fixed-determinant integer
normal form that is not merely another pair-code injectivity theorem.

For one retained same-level record write
\[
f(x)+f(w)=sa,\qquad f(y)+f(z)=rb,
\]
with
\[
s=x+w,\quad a=x^2-xw+w^2+\kappa,
\qquad
r=y+z,\quad b=y^2-yz+z^2+\kappa.
\]
Then
\[
\tau=sa-rb.
\]

Let
\[
g=(s,r),\qquad h=(a,b),
\]
and divide
\[
s=gs_0, r=gr_0, a=ha_0, b=hb_0.
\]
Then
\[
gh\mid\tau,qquad
(s_0,r_0)=(a_0,b_0)=1,
\]
and
\[
s_0a_0-r_0b_0=\tau/(gh).
\]
The two cross gcds
\[
(s_0,b_0),\ (r_0,a_0)
\]
also divide this reduced determinant.

The internal physical-pair gcds are exactly derivative conductors:
\[
(s,a)=(s,f'(x))=(s,f'(w)),
\qquad
(r,b)=(r,f'(y))=(r,f'(z)).
\]
Their common part satisfies
\[
\gcd((s,a),(r,b))^2\mid\tau.
\]
Thus for every prime (p\nmid\tau), if (p) divides two of
(s,r,a,b), those entries must be the same physical-pair corner
((s,a)) or ((r,b)).  Off-level shared primes have unique physical
provenance, and double divisibility is exactly derivative-conductor
divisibility.

There is also a quantitative primitive-strip cut.  For (K\ge1),
\[
\#\{\min(|s_0|,|r_0|,|a_0|,|b_0|)\le K\}
\ll M^\eta K n.
\]
Hence a bad (m\ge n^{1+\delta}) level can be trimmed at (o(m)) cost
so that all four primitive factors exceed (n^{\delta/2}).

Finally
\[
\#\{(s,a)\ge C\}
+
\#\{(r,b)\ge C\}
\ll M^\eta n(1+M/C),
\]
so at (M\asymp n^2) almost-maximal derivative conductors are also
negligible on a bad fixed-power level.

Durable:
- notes/a07-primitive-determinant-conductor-normal-form.md
- experiments/a07_primitive_determinant_conductor_checks.py
- checkpoints/a07-primitive-determinant-conductor-normal-form.md

### Current NEXT

Split the canonical shifted two-sum intersection by reusable internal
derivative conductor.

- conductor-rich records should be fed into main's composite-prefix /
  ordinary-root-row machinery;
- the complementary primitive records retain a fixed nonzero determinant
  with all four primitive factors large and off-level primes uniquely
  assigned to one physical pair.

For (\tau=\pm1) this becomes a genuinely unimodular all-integer regime,
so it is the preferred no-prime fallback.


## UPDATE — short-crossing cut and critical-window / long-gap dichotomy

A new physical fixed-level reduction is durable.

Let
\[
\mu_A(H)=\max_{|I|\le2H+1}|A\cap I|.
\]
On one nonzero four-distinct level, the records containing any
positive-negative pair at physical distance at most (H) satisfy
\[
c_\tau^{\rm short}(H)
\ll M^\eta n\mu_A(H).
\]
Indeed, choose the short actual cross pair in at most
(n\mu_A(H)) ways.  The remaining opposite-sign pair has a prescribed
nonzero cubic difference; zero would force a repeated root on the standard
one-sign tail.  Binary cubic-difference factorization gives only
(M^\eta) completions.

At (M\asymp n^2), if a hypothetical bad level has
(m\ge n^{1+\delta}), take (H\asymp n).

- If (mu_A(H)\le n^{\delta/2}), the whole short-cross sector is
  (o(m)).  Every surviving record has all four cross gaps (>n), hence
  [
  |A_1|,|B_1|>n^{2-o(1)},\qquad |R|>n^{4-o(1)}.
  ]
- Otherwise an actual (O(n))-width critical window contains at least
  (n^{\delta/2}) roots.

Thus every fixed-power counterexample forces either genuine critical-window
concentration or a long-cross-gap residual with absolute factor/resultant
lower bounds.

This also places A08's new critical-height affine taxicab model correctly:
it occupies finitely many dense (O(n))-width bands and, for the pure cube,
lies in the already-paid rational-line / commensurate-template sector.  It
shows the linear target is sharp but does not enter the superlinear generic
residual.

Durable:
- notes/a07-short-crossing-critical-window-dichotomy.md
- experiments/a07_short_crossing_fixed_level_checks.py
- checkpoints/a07-short-crossing-critical-window-dichotomy.md

### Current NEXT

Use this as the first physical split.

1. Concentrated side: force reuse of a bounded menu of critical windows,
   then invoke the sharp cluster/commensurate theorems.
2. Long-gap side: combine the absolute (A_1,B_1,R) lower bounds with the
   primitive determinant normal form and A03 fixed-power gcd/quotient cuts.

The A08 affine model is no longer a candidate obstruction on the second
branch.


## UPDATE — short-crossing \(L^2\) concentration and heavy-window reuse

The physical short-crossing cut has been sharpened from a max-occupancy
bound to an actual critical-bin energy bound.

Partition the physical line into length-\(H\) bins with occupancies \(m_j\).
Every ordered root pair with distance at most \(H\) lies in one bin or two
adjacent bins, so
\[
\#\{(u,v):|u-v|\le H\}\le3\sum_jm_j^2.
\]
Consequently, on one fixed nonzero level,
\[
\boxed{
c_\tau^{\rm short}(H)
\ll M^\eta\sum_jm_j^2.
}
\]

At \(M\asymp n^2,\ H\asymp n\), if a positive fraction of a bad
\(m\ge n^{1+\delta}\) level is short-crossing, then
\[
\sum_jm_j^2\ge n^{1+\delta-o(1)}.
\]
For every fixed \(\xi>0\), after deleting only \(o(m)\) records, every
remaining short chord touches a critical bin of occupancy at least
\[
n^{\delta-\xi}.
\]
There are at most
\[
n^{1-\delta+\xi}
\]
such heavy bins; the other endpoint is in that bin or an adjacent one.

Thus the concentrated branch is now an actual **bad-level window-reuse**
statement rather than the existence of an unrelated dense interval.

The complementary branch remains the long-gap regime:
after \(o(m)\) deletion all four cross gaps exceed \(n\), so
\[
|A_1|,|B_1|>n^{2-o(1)},\qquad |R|>n^{4-o(1)}.
\]

Durable strengthening:
- notes/a07-short-crossing-critical-window-dichotomy.md
- checkpoints/a07-short-crossing-critical-window-dichotomy.md
- experiments/a07_short_crossing_fixed_level_checks.py

GitHub Actions run 46734890636 passed the upgraded critical-bin \(L^2\)
regression.

### Current NEXT

On the concentrated side, either compress the
\(n^{1-\delta+\xi}\)-window menu further or prove an occupancy-weighted
cluster bound that sums over it directly. On the long-gap side, combine the
absolute factor/resultant lower bounds with the primitive determinant /
derivative-conductor normal form and A03 gcd/quotient dispersion.


## UPDATE — self-scaled physical inverse

The short-crossing \(L^2\) theorem is now used at the scale of the bad level
itself.

For fixed \(\xi>0\) and bad-level mass \(m>n\), set
\[
H_\xi=m n^{-\xi}.
\]
At \(M\asymp n^2\), either at least half the records are short-crossing and
\[
\sum_jm_j(H_\xi)^2
\ge M^{-o(1)}m
=
n^{\xi-o(1)}H_\xi,
\]
which is an \(n^{\xi-o(1)}\) physical \(L^2\)-density increment over the
uniform baseline at that scale; or at least half the records satisfy
\[
\min_{\rm four\ cross\ gaps}|g|>H_\xi,
\]
hence
\[
|A_1|,|B_1|>H_\xi^2,\qquad |R|>H_\xi^4.
\]

For \(m=n^{1+\delta}\), the concentrated alternative supplies a window of
width \(n^{1+\delta-\xi}\) containing \(n^{\delta-o(1)}\) roots, while the
long alternative gives
\[
|R|>n^{4+4\delta-4\xi}.
\]

This converts the actual fixed-level excess exponent into either a
same-scale physical density increment or a stronger absolute resultant
lower bound, and is suitable for multiscale iteration.


## UPDATE — first-prime p-adic depth collapses to three layers

On the A02-cleaned genuine first-prime branch, fix a divisor slice
\[
g=(s,r),\qquad h=(a,b),
\]
and put
\[
D=s_0a_0-r_0b_0=\tau/(gh).
\]
Because \(p\nmid gh\), the determinant depth is exactly
\[
e=v_p(D)=v_p(\tau).
\]
The physical height bound \(|D|\ll M^3\) and
\(p=M^{1-o(1)}\) force
\[
e\in\{1,2,3\}.
\]

All four primitive entries are p-units. Therefore the row slopes have exact
contact depth e:
\[
s_0/r_0\equiv b_0/a_0\pmod{p^e},
\qquad
s_0/r_0\not\equiv b_0/a_0\pmod{p^{e+1}}.
\]
Writing \(D=p^eD_*\), the first transverse digit is
\[
p^{-e}(s_0/r_0-b_0/a_0)
\equiv D_*(r_0a_0)^{-1}\pmod p.
\]

A primitive lattice count gives, at fixed projective residue \(\lambda\),
\[
\#\{(s_0,r_0):s_0/r_0\equiv\lambda\pmod{p^e}\}
\ll
1+\frac{M^2}{g^2p^e}.
\]
After the already-paid homogeneous pair-sum norm resonance,
\[
e\ge2
\Longrightarrow
m_{\tau,g,h,\lambda}\ll M^\eta.
\]
At depth one the remaining possible loss is only
\[
M^{o(1)}(1+M/g^2).
\]

Thus the only branch in which one p-adic projective slope can itself carry a
power-sized physical fibre is
\[
v_p(\tau)=1,\qquad g\ll M^{1/2+o(1)}.
\]

Durable:
- notes/a07-first-prime-padic-depth.md
- checkpoints/a07-first-prime-padic-depth.md
- experiments/a07_first_prime_padic_depth_checks.py

### Current NEXT

First-prime external/p-adic work should focus on the simple-valuation,
small-\(g\) branch. Depth 2/3 are already projectively dispersed and only
need signed aggregation across many near-injective slopes.

The unconditional all-integer branch continues independently through the
self-scaled physical density / long-gap split.


## UPDATE — physical split upgraded from four cross gaps to all six distances

The short-pair \(L^2\) theorem now pays the two same-sign pairs as well as
the four cross pairs.

For a close same-sign pair, its exact binary cubic sum is fixed and the
opposite same-sign pair has one prescribed binary sum score.  The canonical
two-sum divisor theorem gives only \(M^{o(1)}\) completions.  Hence
\[
c_\tau^{\rm any\text{-}short}(H)
\ll M^\eta\sum_jm_j^2.
\]

The long alternative may therefore retain a positive-mass family in which
**all six pairwise distances among the four roots exceed \(H\)**.

Besides
\[
|R|>H^4,
\]
the same-sign quadratic cofactors satisfy
\[
4(a-\kappa)=s^2+3(x-w)^2,\qquad
4(b-\kappa)=r^2+3(y-z)^2,
\]
so
\[
a-\kappa,\ b-\kappa>\frac34H^2.
\]
The full four-root Vandermonde is \(>H^6\).

This strengthens the interface with the primitive determinant normal form:
the long physical residual is now away from low-height geometry in both
quadratic-norm rows, not only in the resultant crosses.


### p-adic depth height refinement

The depth split also controls the divisor slice itself:
\[
gh\ll M^3/p^e.
\]
Hence
\[
e=3\Rightarrow gh=M^{o(1)},\qquad
e=2\Rightarrow gh\le M^{1+o(1)}.
\]
So depth three has neither projective slope concentration nor a polynomial
common gcd rescaling; its remaining obstruction is purely aggregation across
many primitive slopes.


## UPDATE — unconditional excess-to-separation conversion

The all-six short-pair theorem gives a baseline physical inverse with no
density assumption.

For distinct integer roots,
\[
\#\{(u,v):0<|u-v|\le H\}\ll n(1+H),
\]
hence on one fixed nonzero level
\[
c_\tau^{\rm any\text{-}short}(H)
\ll M^\eta n(1+H).
\]

If the level has \(m\) records, choose
\[
H_*\asymp m/(M^\eta n).
\]
After deleting at most half the records, every two roots in a surviving
record are farther than \(H_*\).

Thus at critical height, a bad
\[
m\ge n^{1+\delta}
\]
level has a positive-mass subfamily with
\[
\min_{i<j}|u_i-u_j|>n^{\delta-o(1)}.
\]
On the one-sign tail this implies
\[
|s|,|r|>n^{\delta-o(1)},
\]
\[
|a|,|b|,|A_1|,|B_1|>n^{2\delta-o(1)},
\]
and
\[
|R|>n^{4\delta-o(1)},\qquad
\prod_{i<j}|u_i-u_j|>n^{6\delta-o(1)}.
\]

So superlinearity itself already creates a polynomial physical scale.  The
earlier self-scaled density alternative remains a stronger upgrade when the
root distribution is locally uniform.


## UPDATE — reciprocal two-scale annulus for every bad level

The unconditional integer residual now has a simultaneous excess-scale
normal form.

For one bad level of mass \(m\), choose
\[
H=\frac{m}{M^\varepsilon n},
\qquad
U=\frac{M}{H}.
\]
After \(o(m)\) deletion one may impose at once:
\[
\min_{i<j}|u_i-u_j|>H,
\]
\[
|s|,|r|>H,\qquad
|a|,|b|,|A_1|,|B_1|\gg H^2,
\]
\[
|s_0|,|r_0|,|a_0|,|b_0|>H,
\]
\[
g=(s,r)<U,\qquad
(s,a),(r,b)<U,
\]
and
\[
|R|>H^4.
\]

The only new tail needed to combine the previous theorems is
\[
\#\{g=(s,r)\ge G\}
\ll M^\eta n(1+M/G),
\]
proved by \(g\mid\tau\), one residue class for the partner root modulo \(g\),
and binary same-sign completion.

At \(M\asymp n^2\), \(m\ge n^{1+\delta}\),
\[
H=n^{\delta-o(1)},\qquad
U=n^{2-\delta+o(1)},\qquad HU=M.
\]

Durable:
- notes/a07-excess-scale-balanced-normal-form.md
- checkpoints/a07-excess-scale-balanced-normal-form.md

### Current NEXT

The no-prime branch is now genuinely narrow.  In particular for
\(\tau=\pm1\),
\[
g=h=1,\qquad
s a-r b=\pm1,
\]
with all four primitive entries \(>H\), all six physical root distances
\(>H\), and both derivative conductors \(<U=M/H\).

Attack this unimodular annulus directly; do not revert to another
near-injective label.


## UPDATE — dyadically homogeneous separated cycle normal form

The bad-level cycle reduction now preserves one common physical scale profile.

Starting from the excess-scale annulus, dyadically pigeonhole the six
labelled root gaps, \(|s|,|r|,|a|,|b|\), and the labelled root order type.
This costs only \(M^{o(1)}\).  Then apply the existing proper-color thinning
in
\[
c,d,h,A,B
\]
and Janzer extraction.

For every fixed \(k>1/\delta\), a bad
\[
m\ge n^{1+\delta}
\]
level forces
\[
Z^{\rm hom}_{k,\tau}\ge n^{2k\delta-o(1)}
\]
genuine \(2k\)-cycles such that:

- all \(6k\) physical roots are distinct;
- \(h,A,B\) are rainbow around the cycle;
- every edge has the same labelled-root order type;
- each of the six role gaps lies in one fixed dyadic interval
  \([G_{ij},2G_{ij})\) with \(G_{ij}\ge n^{\delta-o(1)}\);
- \(|s|,|r|,|a|,|b|\) also have common dyadic scales;
- the exact complementary-score transition identities persist.

On the stronger no-density-increment branch the common gap scales upgrade
to \(G_{ij}\ge m n^{-\xi}\).

Main's carry-cycle no-go is explicitly absorbed: no cancellation claim here
uses a carry-only phase.  Any future upper must retain a genuinely mixed
physical observable such as \(A,B\), a centered/mixed resultant coordinate,
or a cofactor chirp.

Durable:
- notes/a07-homogeneous-separated-cycles.md
- checkpoints/a07-homogeneous-separated-cycles.md


## UPDATE — double-unimodular structure at \(\tau=\pm1\)

On the canonical one-sign tail, sort four distinct roots
\[
a<b<c<d.
\]
A unit level can only have the outer-inner sign pattern
\[
+\;-\;-\;+
\]
or its negative: all other sign patterns are sums of two nonzero integer
score gaps and have absolute defect at least two.

Orient
\[
\epsilon=f(a)+f(d)-f(b)-f(c)\in\{\pm1\}.
\]
Then the same record satisfies two independent unimodular factorizations.

Same-sign sums:
\[
S=a+d,\quad T=b+c,
\]
\[
A=a^2-ad+d^2+\kappa,\quad
B=b^2-bc+c^2+\kappa,
\]
with
\[
SA-TB=\epsilon.
\]

Exterior adjacent chords:
\[
p=b-a,\quad r=d-c,
\]
\[
L=a^2+ab+b^2+\kappa,\quad
R=c^2+cd+d^2+\kappa,
\]
with
\[
rR-pL=\epsilon.
\]

Therefore both associated \(2\times2\) matrices have determinant
\(\epsilon\).  In particular
\[
(S,T)=(A,B)=(S,B)=(T,A)=1,
\]
\[
(r,p)=(R,L)=(r,L)=(p,R)=1.
\]

The ordinary defect is
\[
h=S-T=r-p\ne0,
\]
and hence
\[
(h,STpr)=1.
\]

Each determinant also carries a pair of internal derivative conductors,
and each conductor pair is coprime.  This gives reciprocal square-modulus
congruences such as
\[
TB\equiv-\epsilon\pmod{(S,A)^2},
\qquad
pL\equiv-\epsilon\pmod{(r,R)^2}.
\]

Durable:
- notes/a07-double-unimodular-unit-level.md
- checkpoints/a07-double-unimodular-unit-level.md
- experiments/a07_double_unimodular_unit_level_checks.py

### Current NEXT

Exploit the **simultaneous** two-matrix structure.  Either determinant alone
is just another presentation of the same hard fixed-level problem; the new
information is their shared physical provenance, the four derivative
conductors, and \((h,STpr)=1\).


### Unit-level primitive lower-moment sector

The double-unimodular form also forces complete coprimality of the ordinary
defect with the A03 lower-moment coordinates.

For adjacent gaps \(p,q,r\) and \(h=r-p\),
\[
\mathcal R=p\,r\,(p+q)(q+r).
\]
A prime dividing both \(h\) and \(p+q\) would give
\(c\equiv a,\ d\equiv b\) modulo that prime and hence kill the unit scalar
defect.  Thus
\[
(h,\mathcal R)=1.
\]

For the ordinary square defect \(\mathfrak q\),
\[
\mathfrak q\equiv2p(p+q)\pmod h,
\qquad
\mathcal R\equiv p^2(p+q)^2\pmod h.
\]
Also \((h,6)=1\) from \(u^3\equiv u\pmod{2,3}\).  Hence
\[
(h,\mathfrak q)=1.
\]

So \(\tau=\pm1\) lives in a genuinely primitive \((h,q,R)\) sector; common
ordinary/resultant gcd cannot be its obstruction.


## UPDATE — outer-inner adjacent-gap norm fibres

A new pointwise low-codegree coordinate is proved for every nonzero
outer-inner fixed level.

With ordered roots
\[
a<b<c<d,
\]
adjacent gaps
\[
p=b-a,\quad q=c-b,\quad r=d-c,
\]
ordinary defect
\[
h=r-p,
\]
and
\[
X=2p+h,\qquad Y=2(p+q)+h,
\]
the resultant factorization and lower-moment identity give
\[
3(X^2-h^2)Y^2-12\mathfrak q^2
=
h(3hX^2+h^3+16\kappa h-16\tau).
\]

For fixed \((\tau,h,p)\), a nonzero right side is a binary quadratic norm
in \((Y,\mathfrak q)\), so
\[
m_{\tau,h,p}\ll M^\eta.
\]

The homogeneous resonance is target-sized.  If \(h=0\),
\[
\tau=3p(c-a)(c+a+p),
\]
so the whole sector is divisor-sized.  If \(h\ne0\), resonance requires
\[
h(3X^2+h^2+16\kappa)=16\tau,
\]
leaving only divisor-many \((h,p)\) pairs; each has at most \(O(n)\)
records.

Thus after deleting \(M^\eta n\) records, every exact ordered gap code
\[
(h,p)
\]
has subpower multiplicity.

Durable:
- notes/a07-outer-inner-gap-norm-fibres.md
- checkpoints/a07-outer-inner-gap-norm-fibres.md
- experiments/a07_outer_inner_gap_norm_checks.py

### Current NEXT

On unit levels every record is outer-inner, so this theorem applies to the
entire residual.  Add \(p\) as another proper cycle color and combine its
near-injectivity with the double-unimodular / primitive \((h,q,R)\) sector.


### Unit-level gap orientation

The double-unimodular unit sector has a fixed physical orientation:
\[
r<p,\qquad h=r-p<0.
\]
If \(r\ge p\), the right cubic chord increment dominates the equal-length
\(p\)-chord at the later base point, and that equal-length increment already
exceeds the left chord by
\[
3p(c-a)(c+a+p)\ge3.
\]
Thus defect \(\pm1\) is impossible.

Together with the adjacent-gap norm resonance equation and the unit
coprimalities, the only possible nonzero homogeneous resonance has
\(h=-1\), with \(p\) fixed by one coefficient-dependent square equation.


### Absolute escape of A/B/C and the resultant

The reciprocal annulus now also uses the previously proved single-coordinate
near-injectivity quantitatively, not only as support information.

After the target-sized \(A/B/C\) resonant deletion, every exact value has
subpower fibre.  Hence at a bad level of mass \(m\), deleting all records
with
\[
0<|A|,\ |B|,\text{ or }|C|\le mM^{-\varepsilon}
\]
costs only \(o(m)\).

The survivor satisfies
\[
|A|,|B|,|C|>mM^{-\varepsilon}
\]
and therefore
\[
|R|=|AB|>m^2M^{-2\varepsilon}.
\]

At \(M\asymp n^2,\ m\ge n^{1+\delta}\),
\[
|A|,|B|,|C|>n^{1+\delta-o(1)},
\qquad
|R|>n^{2+2\delta-o(1)}.
\]

In the outer-inner unit sector this says directly
\[
pr,\ (p+q)(q+r)>n^{1+\delta-o(1)}.
\]


### Lower-moment escape at the excess scale

The balanced annulus now also removes small ordinary and square defects.

The existing fixed-row estimates
\[
m_{\tau,h},\ m_{\tau,q_0}\ll M^\eta n
\]
imply that deleting all records with
\[
|h|\le H
\quad\text{or}\quad
|q|\le H,
\qquad
H=m/(M^\varepsilon n),
\]
costs only \(o(m)\).

Thus the annulus may simultaneously impose
\[
|h|,|q|>H.
\]

For \(\tau=\pm1\), since the double-unimodular theorem gives \(h=r-p<0\),
the exterior gaps satisfy the stronger asymmetry
\[
p-r=|h|>H.
\]


## UPDATE — unit-level signed A03 pair-code annulus

The unit sector now has fixed signs in both lower-moment coordinates.

With outer-inner ordered roots and
\[
k=p-r=-h>0,\quad
T=a+b+c+d,\quad
X=p+r,\quad
Y=p+r+2q_{\rm mid},
\]
the Hadamard identities are
\[
2Q=XY-kT
\]
and
\[
16\epsilon
=
-k(3T^2+k^2+16\kappa+3X^2+3Y^2)+6TXY.
\]
Since \(T>X+Y+k\), the assumption \(Q\ge0\) would force the unit scalar
defect past the \(\pm1\) scale on the canonical tail.  Hence
\[
h<0,\qquad Q<0
\]
for every surviving unit record.

At a bad unit level of mass \(m\), with
\[
H=m/(M^\varepsilon n),
\]
the balanced annulus already gives
\[
h,Q<-H.
\]
Using the fixed-\(h\) and fixed-\(Q\) row bounds, all but \(o(m^2)\)
ordered record pairs may additionally satisfy
\[
|h-h'|>H,\qquad |Q-Q'|>H.
\]

For A03's exact pair code,
\[
V=9(Q^2-Q'^2),
\]
so
\[
|V|>18H^2.
\]
Also
\[
U=C_\tau(h)-C_\tau(h'),
\qquad
C_\tau(x)=3x^4+12\kappa x^2-12\tau x,
\]
and on the negative \(H\)-tail,
\[
|U|\gg_P H^4.
\]

Thus the near-\(m^2\) exact A03 code forced by a bad unit level lies
polynomially far from **both** coordinate axes.  The old
\(Q'=-Q\) resonance is impossible because both square defects are negative.

Durable:
- notes/a07-unit-signed-pair-code.md
- checkpoints/a07-unit-signed-pair-code.md
- experiments/a07_unit_signed_pair_code_checks.py

### Current NEXT

Combine this signed \((U,V)\) annulus with the double-unimodular reciprocal
gap congruences and the physical provenance of the four derivative
conductors.  Do not spend another round merely proving nonzero pair-code
coordinates.


### Unique physical provenance of unit-level conductor primes

The two unimodular matrices carry four derivative conductors
\[
C_{ad}=(S,A),\ C_{bc}=(T,B),\ D_{ab}=(p,L),\ D_{cd}=(r,R).
\]
Within each determinant the two conductors are coprime.

Their four cross gcds
\[
G_a=(C_{ad},D_{ab}),\quad
G_b=(C_{bc},D_{ab}),\quad
G_c=(C_{bc},D_{cd}),\quad
G_d=(C_{ad},D_{cd})
\]
are pairwise coprime, and
\[
G_x\mid f'(x)
\]
for the corresponding physical endpoint.

Thus every prime shared by two conductor lanes has exactly one endpoint
provenance.  After deleting the full shared prime-primary parts, the four
private conductor supports are pairwise disjoint.  This supplies the
correct CRT decomposition for the four reciprocal square-modulus
congruences.

The exterior conductor tails also satisfy
\[
\#\{D_{ab}\ge C\}+\#\{D_{cd}\ge C\}
\ll M^\eta n(1+M/C),
\]
so a bad unit level may impose all four conductor lanes simultaneously:
\[
C_{ad},C_{bc},D_{ab},D_{cd}<U=M/H.
\]


## UPDATE — complete unit three-matching / six-conductor skeleton

The unit-level all-integer normal form now uses all three perfect matchings of
the sorted roots, not only the previous same-sign and exterior-adjacent
presentations.

For
[
a<b<c<d,qquad
epsilon=f(a)+f(d)-f(b)-f(c)=pm1,
]
the three complementary pairings satisfy
[
S(a,d)Q^+(a,d)-S(b,c)Q^+(b,c)=epsilon,
]
[
D(c,d)Q^-(c,d)-D(a,b)Q^-(a,b)=epsilon,
]
and the new exact identity
[
D(b,d)Q^-(b,d)-D(a,c)Q^-(a,c)=epsilon.
]

Thus every one of the six unordered physical pairs belongs to a
determinant-one complementary pair.

For each edge (e={x,y}), its conductor
[
C_e=(L_e,Q_e)
]
satisfies
[
C_e=(L_e,f'(x))=(L_e,f'(y)).
]
Complementary/disjoint edges have coprime conductors.  Hence one prime can
only occupy an intersecting family of edges of (K_4).

- every non-triangular shared prime has a unique physical endpoint
  provenance;
- an odd conductor triangle forces its three roots to be (0modell)
  and therefore (ellmidkappa);
- so for (kappa
e0), all triangle-prime support is fixed finite
  (inside (2kappa));
- for the pure cube, conductor triangles are a genuine separate branch.

Every one of the six lanes gives a reciprocal congruence modulo (C_e^2)
and has the uniform tail
[
#{C_ege C}ll M^eta n(1+M/C).
]
Therefore the excess-scale unit annulus may impose all six conductors
(<U=M/H) simultaneously.

A second theorem comes from the third matching.  With
[
u=c-a=p+q,quad
Y=2u+h,quad X=2p+h,
]
the resultant surface has the symmetric norm form
[
3(Y^2-h^2)X^2-12mathfrak q^2
=
h(3hY^2+h^3+16kappa h-16	au).
]
Hence, outside a target-sized resonance,
[
m_{	au,h,u}ll M^eta.
]
So a bad unit level is simultaneously near-injective in
[
(h,p)quad	ext{and}quad(h,u=p+q).
]

Durable:
- notes/a07-complete-unit-matching-conductor-skeleton.md
- checkpoints/a07-complete-unit-matching-conductor-skeleton.md
- experiments/a07_complete_unit_matching_checks.py

### Current NEXT

For (kappa
e0), exploit the star/private six-lane CRT after deleting the
fixed finite triangle support.  For (kappa=0), isolate the genuine
conductor-triangle branch and test whether it can carry superlinear unit
mass at critical height.  In both cases retain the signed A03 ((U,V))
annulus and the two gap codes; do not regress to one-coordinate support
arguments.


## UPDATE — large pure-cube conductor triangles are target-sized

The only genuinely non-star conductor branch in the six-lane unit skeleton
can now be cut at large primes.

For the pure cube, if an odd prime (ell) supports a conductor triangle,
the three triangle roots are all (0modell).  The missing root (x)
therefore satisfies
[
x^3equivpm1pmod{ell^3}.
]

Writing
[
N_ell=#(Acapellmathbf Z),
]
one fixed triangle prime carries at most
[
T_ellll M^eta N_ell(1+M/ell^3)
]
unit records: choose the missing root from at most three lifted cube-root
classes, expose one (ell)-divisible triangle root, and complete the other
two by a fixed binary cubic sum/difference divisor bound.

Since
[
sum_ell N_ellll M^eta n,
]
for every (Lge5),
[
T_{m tri,ge L}
ll M^eta n(1+M/L^3).
]

Thus all triangle primes
[
ellge M^{1/3}
]
are target-sized globally.

More sharply, if (Masymp n^2) and a bad unit level has
[
mge n^{1+delta},
]
then after (o(m)) deletion every surviving pure-cube triangle prime obeys
[
ell
le
n^{(2-delta)/3+o(1)}
=
M^{1/3-delta/6+o(1)}.
]

Hence every large surviving conductor prime now has star/private endpoint
provenance even for the pure cube.  Only genuinely small triangle primes
remain exceptional.

Durable:
- notes/a07-pure-cube-triangle-conductor-cut.md
- checkpoints/a07-pure-cube-triangle-conductor-cut.md
- experiments/a07_pure_cube_triangle_checks.py

### Current NEXT

Factor the six conductor lanes into:
1. small triangle-prime support;
2. vertex-star prime-primary parts;
3. edge-private prime-primary parts.

The large star/private parts are pairwise endpoint-organized and carry the
six reciprocal square-modulus congruences.  The next test is whether their
combined modulus must either exceed the physical height (giving CRT
rigidity) or leave a genuinely small total conductor product that can be
absorbed by the primitive/signed A03 annulus.


## UPDATE — pure-cube triangle overlap compressed to one small composite modulus

The remaining small-prime triangle exception is now controlled at the full
prime-primary level.

For any physical triangle (Delta), let
[
G_Delta=gcd{u:uinDelta}.
]
The missing fourth root satisfies
[
x^3equivpm1pmod{G_Delta^3}.
]
Using the binary cubic completion after exposing one (G_Delta)-divisible
triangle root gives, uniformly for (Lge1),
[
#{max_Delta G_Deltage L}
ll M^eta n(1+M/L^3).
]

Hence on a bad critical unit level
[
mge n^{1+delta},qquad Masymp n^2,
]
after (o(m)) deletion every three-root gcd satisfies
[
G_Delta
le
M^{1/3-delta/6+o(1)}.
]

Now define the genuinely non-star common triangle conductor
[
J_Delta=gcd(C_{e_1},C_{e_2},C_{e_3}).
]
For the pure cube (f'(x)=3x^2), so valuation by valuation
[
J_Deltamid3G_Delta^2.
]
Therefore
[
J_Delta
le
M^{2/3-delta/3+o(1)}
]
on the trimmed bad level.

After removing the common depth (J_Delta), every higher prime-power layer
is supported on at most two incident edges and is automatically
star/private with unique endpoint provenance.

Thus the pure-cube non-star obstruction is no longer an uncontrolled cloud
of small primes: it is compressed into four explicit small composite moduli
(J_Delta), while all remaining large conductor depth is endpoint-based.

Durable:
- notes/a07-pure-cube-composite-triangle-modulus.md
- checkpoints/a07-pure-cube-composite-triangle-modulus.md
- experiments/a07_pure_cube_composite_triangle_checks.py

### Current NEXT

Audit whether a bad family can make the small (J_Delta)'s vary too freely.
If not, freeze/reuse one composite triangle modulus and attach it to the
existing derivative-conductor/composite-prefix machinery.  If yes, record
the exact modulus-entropy obstruction and continue on the star/private
reciprocal lanes.


## UPDATE — superlinear pure-cube triangle mass forces rich modulus reuse

The record-dependent composite triangle modulus does not need to be frozen
one value at a time.

For exact triangle gcd (G), define
[
N_G=#{xin A:Gmid x},
qquad
C_G=#{xin A:x^3equivpm1pmod{G^3}}.
]
The triangle cell satisfies
[
m_Gll M^eta N_GC_G,
]
and both divisor-incidence marginals have only linear total mass:
[
sum_GN_G, sum_GC_Gll M^eta n.
]

Thus if a retained triangle branch has total mass (T), dyadic
pigeonholing yields a modulus family (mathcal G) with
[
N_Gasymp U,quad C_Gasymp V,
]
such that
[
|mathcal G|UVgg M^{-eta}T,
]
and therefore
[
U,Vgg M^{-eta}T/n,
qquad
|mathcal G|ll M^eta n^2/T.
]

For a superlinear
[
Tge n^{1+delta},
]
this becomes
[
N_G,C_Gge n^{delta-o(1)},
qquad
|mathcal G|le n^{1-delta+o(1)}.
]
Combining with the triple-gcd cutoff also gives
[
Gle n^{(2-delta)/3+o(1)}.
]

So the remaining pure-cube triangle obstruction is not arbitrary
record-by-record modulus entropy.  It is a sublinear family of small
composite moduli, each simultaneously rich in:
- zero roots modulo (G);
- cubic unit-root classes modulo (G^3).

This also proves that directly freezing one modulus is the wrong use of
main's composite-prefix theorem.  The correct successor is an aggregated
modulus incidence / large-sieve theorem on this rich family.

Durable:
- notes/a07-rich-triangle-modulus-reuse.md
- checkpoints/a07-rich-triangle-modulus-reuse.md

### Current NEXT

Test the rich family
[
|mathcal G|le n^{1-delta+o(1)},quad
N_G,C_Gge n^{delta-o(1)}
]
against existing sparse-moduli/large-sieve inputs from A04/A09.  The
modulus here is genuinely physical ((G) and (G^3)), so unlike the old
achieved-resultant attempt there is no denominator mismatch.


## UPDATE — A04 cubic-moduli large sieve audited on the rich triangle family

A04's full exact residue-class large sieve attaches perfectly to the A07
triangle moduli (G^3).

For one dyadic family
[
mathcal Gsubset[R,2R],qquad K=|mathcal G|,
]
with coefficient interval ([1,M]), it gives
[
sum_{Ginmathcal G}C_G^2
ll
rac{M}{R^3}K^{1/2+o(1)}
left[
1+left(1+rac{R^6}{M}ight)^{1/4}
ight]n.
]

This already includes zero and imprimitive characters, and the denominator
is the genuine physical modulus (G^3).  There is no old
resultant-denominator mismatch.

However the exponent ledger shows it is still insufficient by itself.

On the balanced critical rich profile
[
M=n^2,quad
T=n^{1+delta},quad
K=n^{1-delta},quad
N_Gasymp C_Gasymp n^delta,quad
R^3asymp n^{2-delta},
]
the A04 upper is
[
n^{2+o(1)},
]
whereas the forced lower is only
[
K C_G^2=n^{1+delta}.
]
The exact deficit is
[
n^{1-delta},
]
the modulus-family entropy.

Thus one-sided cubic-modulus large sieve is now ruled out as a complete
successor.  The missing theorem must use the simultaneous same-modulus
coupling
[
Gmid y,qquad x^3equivpm1pmod{G^3},
]
and preferably the final binary cubic completion as well.

Durable:
- notes/a07-triangle-cubic-large-sieve-audit.md
- checkpoints/a07-triangle-cubic-large-sieve-audit.md
- experiments/a07_triangle_large_sieve_exponents.py

### Current NEXT

Hand this exact bilinear-modulus target to A09.  A07 itself should next test
whether the final binary cubic completion converts the positive
(N_GC_G) incidence into a lower-dimensional determinant/curve incidence;
do not spend more time on a one-sided BMS refinement.


## UPDATE — triangle common conductor is exactly the physical gcd up to 2

The previous bound
\[
J_\Delta\mid3G_\Delta^2
\]
was correct but far from sharp.  The triangle linear factors alone give the
right scale.

For one physical triangle \(\Delta\), let
\[
G_\Delta=\gcd\{\text{its three roots}\},
\qquad
J_\Delta=\gcd(C_{e_1},C_{e_2},C_{e_3}).
\]

In the pure cube, every triangle edge has linear factor divisible by
\(G_\Delta\) and homogeneous quadratic cofactor divisible by
\(G_\Delta^2\), so
\[
G_\Delta\mid J_\Delta.
\]

Conversely \(J_\Delta\) divides all three triangle linear factors.  After
dividing the roots by \(G_\Delta\), these factors are two differences and
one sum of a primitive triple.  Their common gcd divides \(2\).  Therefore
\[
\boxed{
G_\Delta\mid J_\Delta\mid2G_\Delta.
}
\]
Hence
\[
J_\Delta/G_\Delta\in\{1,2\}.
\]

The genuinely non-star conductor modulus is therefore not a new
\(G^2\)-scale object: it is exactly the same physical triangle-gcd modulus,
up to one 2-adic bit.

On a critical bad unit level
\[
m\ge n^{1+\delta},
\]
the existing gcd cutoff now gives
\[
J_\Delta
\le
2M^{1/3-\delta/6+o(1)}.
\]

This strengthens the same-modulus interpretation of the rich triangle
family: the modulus controlling the three zero-class roots, the missing-root
cubic congruence modulo \(G^3\), and the entire non-star conductor overlap
is one and the same \(G\) up to factor two.

Updated durable files:
- notes/a07-pure-cube-composite-triangle-modulus.md
- checkpoints/a07-pure-cube-composite-triangle-modulus.md
- experiments/a07_pure_cube_composite_triangle_checks.py

### Current NEXT

Exploit this single-modulus identity in the final cubic completion.  There
is no longer a separate conductor-modulus entropy to account for.


## UPDATE — physical pair gcds give cubic CRT, stronger than conductor squares

On the pure-cube unit branch, let (g_e) be the gcd of the two physical
roots on edge (e), and (P_e) its positive cubic sum/difference score.

For every complementary perfect-matching pair (e,ar e),
[
(g_e,g_{ar e})=1,
]
and
[
g_e^3mid P_e,qquad
g_{ar e}^3mid P_{ar e},qquad
P_e-P_{ar e}=pm1.
]
Thus one score lies in one exact CRT class modulo
[
(g_eg_{ar e})^3.
]

Consequently, fixing exact pair gcds (g,h) on one matching gives
[
oxed{
m_{pm1;g,h}^{m(match)}
ll
M^eta
left(1+rac{M^3}{(gh)^3}ight).
}
]
In particular (gh>M^{1+o(1)}) makes the fixed gcd-pair fibre subpower.

The prime support is also exact.  A prime divides pair gcds on:
- one private edge if exactly two roots are divisible by it;
- one full triangle if exactly three roots are divisible by it.
Four roots are impossible on a unit level.  There is no non-triangular
pair-gcd star.

After deleting all triangle-prime support from the six edge gcds, the
remaining private gcds (gamma_e) are pairwise coprime.  At each root the
product of its incident private gcds divides that root, so
[
oxed{
prod_egamma_e^2mid abcd,
qquad
prod_egamma_ele M^2.
}
]

Thus the pure-cube non-triangle arithmetic is six pairwise-coprime
edge-private **cubic** moduli with total product budget (M^2), while the
triangle part is the single physical gcd modulus already isolated above.

Durable:
- notes/a07-unit-pair-gcd-cubic-crt.md
- checkpoints/a07-unit-pair-gcd-cubic-crt.md
- experiments/a07_unit_pair_gcd_cubic_crt_checks.py

### Current NEXT

Dyadically split the three complementary products
[
g_{ad}g_{bc},quad g_{cd}g_{ab},quad g_{bd}g_{ac}.
]
Pay any sector where the cubic CRT modulus pins a score; the genuine hard
core is now the pairwise-primitive / small-gcd sector, where the signed A03
annulus and both gap codes remain active.


## UPDATE — aggregate pair-gcd CRT audit isolates the primitive hard core

The new pair-gcd³ CRT is a strong fixed-cell theorem but does not close a
superlinear unit level after summing cells.

For one perfect matching and dyadic pair gcds
[
gasymp G,qquad hasymp H,
]
two independent bounds are
[
T_{G,H}
ll
M^eta nleft(1+rac{M}{max(G,H)}ight)
]
and
[
T_{G,H}
ll
M^eta
left(
GH+rac{M^3}{G^2H^2}
ight).
]

At (M=n^2), writing (G=n^x,H=n^y), the CRT-cell-sum exponent is
[
max(x+y,6-2x-2y).
]
To put both terms below a hypothetical (n^{1+delta}) would require
simultaneously
[
x+y<1+delta,
qquad
x+y>rac{5-delta}{2},
]
which is impossible for every fixed (0<delta<1).

Thus the cubic CRT alone never pays a whole dyadic gcd box below the
quadratic endpoint.  The physical tail does pay the extreme region
[
max(G,H)>n^{2-delta+o(1)}.
]

Moreover, after triangle support is removed,
[
prod_egamma_ele M^2,
]
so one of the three complementary matching products is always at most
(M^{2/3}).  The three matching CRT moduli therefore cannot be multiplied
as independent large gains.

This makes the strategic split explicit: pair-gcd³ CRT is a gcd-rich
cleanup, while the genuine hard core includes the all-pairwise-primitive
case.

Durable:
- notes/a07-pair-gcd-cubic-crt-aggregate-audit.md
- checkpoints/a07-pair-gcd-cubic-crt-aggregate-audit.md
- experiments/a07_pair_gcd_crt_aggregate_exponents.py

### Current NEXT

Return to the coprime physical-gap determinant
[
rR-pL=pm1,qquad (p,r)=1,
]
where the moduli (p,r) remain present even when all physical pair gcds
equal one.  Use the reciprocal quadratic congruences and the already
near-injective ((h,p)), ((h,u)) codes; do not spend another round on
unweighted gcd-cell summation.
