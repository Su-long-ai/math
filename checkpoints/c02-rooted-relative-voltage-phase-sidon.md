# C02 checkpoint — fixed-center relative voltage/phase is a weighted Sidon colour across all target rows

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED rooted all-row relative-label codegree and weighted Sidon energy. Scalar eighth remains OPEN because the voltage coordinate is used here only as a deterministic physical path colour unless a genuine projector is already present.

Use the rooted physical fan/path carrier from
\`c02-zero-mode-rooted-phase-path-richness.md\`.

Fix the full base state
\[
q_*
\]
and one of the finite physical B09/B04 role conventions.  Then one selected
source chord
\[
c
\]
is fixed.

For every live leaf \(r\), let

- \(\theta_r=\theta(c,d_r)\in\mathbf F_p^\times\) be the actual one-character
  B09 quotient phase of the selected crossed transition;
- \(\zeta_r=\zeta(c,d_r)\in\mathbf F_p\) be its genuine level-weighted B04
  edge voltage coordinate.

For an ordered leaf pair \((r,s)\), define the physical relative label
\[
\boxed{
L(r,s)
=
(H,\nu)
:=
(\zeta_s-\zeta_r,\ \theta_s\theta_r^{-1}).
}
\tag{1}
\]

Then on the live generic chart:

> fixing one leaf \(r\) and one prescribed relative label
> \[
> (H,\nu)
> \]
> leaves only
> \[
> \boxed{M^{o(1)}}
> \]
> possible second leaves \(s\), uniformly across **all target rows and all
> target boundary roots**.

The reverse rooted degree is also \(M^{o(1)}\).

Therefore every fixed relative label \((H,\nu)\) defines a bipartite graph
on the leaf set with two-sided degree \(M^{o(1)}\).

For arbitrary nonnegative leaf weights \(w_r\), put
\[
P=\sum_rw_r
\]
and
\[
\rho(H,\nu)
=
\sum_{L(r,s)=(H,\nu)}w_rw_s.
\tag{2}
\]

Then
\[
\boxed{
\sum_{H,\nu}\rho(H,\nu)^2
\le
M^{o(1)}
\left(\sum_rw_r^2\right)P^2.
}
\tag{3}
\]

On a comparable-weight \(K\)-leaf rooted book,
\[
\boxed{
\sum_{H,\nu}\rho(H,\nu)^2
\le
M^{o(1)}K^{-1}P^4.
}
\tag{4}
\]

Thus a near-quadratic rooted book
\[
K=n^{2-o(1)}
\]
has a full
\[
n^{-2+o(1)}
\]
joint relative-label collision saving **without fixing any target row
triple**.

This is a deterministic physical colour theorem.  Equation (4) does not by
itself authorize a new additive voltage Fourier projector in the scalar
lower.

---

## 1. Relative labels fix the second leaf's absolute labels

Fix the first leaf \(r\).

Then
\[
\zeta_r,\qquad \theta_r
\]
are fixed physical values.

Prescribe
\[
(H,\nu).
\]

Any second leaf \(s\) must satisfy
\[
\boxed{
\zeta_s=\zeta_r+H,
\qquad
\theta_s=\nu\theta_r.
}
\tag{5}
\]

So a relative-label fibre is exactly one one-port absolute
\((\zeta,\theta)\)-fibre.

---

## 2. C07 all-boundary one-port theorem

C07 checkpoint 09 proves:

> fix one live source chord \(c\), one prescribed physical voltage value
> \(Z\), and one prescribed quotient phase \(T\).  Then the target chord
> has only \(O(1)\) residue realizations across **all target boundary
> roots**.

The elimination gives a degree-16 polynomial in the target gap whose leading
coefficient is the nonzero source-score square and is independent of
\[
(Z,T).
\]

Hence there is no special live voltage value, including
\[
Z=0,
\]
that creates a positive-dimensional target fibre.

Apply that theorem to (5):
\[
\boxed{
\#\{\text{selected target chords }d_s:
L(r,s)=(H,\nu)\}
=O(1)
}
\tag{6}
\]
over the residue field.

---

## 3. Restore full target-record provenance

The rooted carrier lies at one genuine exact original level \(t\), and the
full base state / selected port is retained.

For one selected target chord \(d_s\), C02's fixed selected-chord
provenance theorem gives only
\[
M^{o(1)}
\]
full target records \(s\).

Therefore
\[
\boxed{
\deg^+_{H,\nu}(r)\le M^{o(1)}.
}
\tag{7}
\]

Reverse source/target orientation changes the physical labels only by the
already-audited row-diagonal gauge/sign convention.  The reverse one-port
fibre is the same bounded algebraic problem.

Thus
\[
\boxed{
\deg^-_{H,\nu}(s)\le M^{o(1)}.
}
\tag{8}
\]

This is the all-row rooted relative-label codegree.

---

## 4. Weighted Schur bound for one label

Let \(A_{H,\nu}\) be the \(0/1\) adjacency matrix on leaves defined by
\[
L(r,s)=(H,\nu).
\]

By (7)--(8),
\[
\|A_{H,\nu}\|_{2\to2}\le M^{o(1)}.
\tag{9}
\]

For the weight vector
\[
w=(w_r),
\]
\[
\rho(H,\nu)
=
\langle w,A_{H,\nu}w\rangle.
\]

Therefore
\[
\boxed{
\rho(H,\nu)
\le
M^{o(1)}\|w\|_2^2.
}
\tag{10}
\]

Every ordered live leaf pair has one deterministic relative label, so
\[
\boxed{
\sum_{H,\nu}\rho(H,\nu)\le P^2.
}
\tag{11}
\]

Multiply (10) by (11):
\[
\sum_{H,\nu}\rho(H,\nu)^2
\le
\left(\max_{H,\nu}\rho(H,\nu)\right)
\sum_{H,\nu}\rho(H,\nu)
\le
M^{o(1)}\|w\|_2^2P^2.
\]

This proves (3).

---

## 5. Comparable-weight book

Suppose
\[
w_r\asymp\beta
\]
on \(K\) leaves.

Then
\[
P\asymp K\beta,
\qquad
\|w\|_2^2\asymp K\beta^2
=
K^{-1}P^2.
\]

Substitute into (3):
\[
\sum_{H,\nu}\rho(H,\nu)^2
\le
M^{o(1)}K^{-1}P^4.
\]

This proves (4).

---

## 6. Relation to the older two-port weighted Sidon theorem

C02 checkpoint
\`c02-two-port-voltage-phase-weighted-sidon.md\`
proves a universal finite-field Sidon inequality for the normalized
voltage/phase curve on one fixed original row triple.

Its final integration gap is row-triple placement.

The present theorem is different.

The common physical base state \(q_*\) is already fixed by the beta-zero
rooted inverse.  Therefore:

- the source chord is fixed;
- no source coefficient is copied into several row-triple states;
- C07's all-boundary theorem sums all target rows directly;
- the relative label is converted to one absolute one-port label by (5).

Thus the rooted theorem has no row-triple placement loss.

---

## 7. Spectral scope

The multiplicative coordinate
\[
\nu=\theta_s/\theta_r
\]
is seen by the existing one physical B09 character.

The additive coordinate
\[
H=\zeta_s-\zeta_r
\]
is a genuine B04 path-return colour of the two selected leaves.

However the scalar beta-zero covariance does not automatically contain an
independent Fourier projector in \(H\).

Therefore (3)--(4) may be used:

- as a deterministic collision bound;
- inside a physical path/cycle trace where the voltage selector is already
  present;
- in a matching-cover / HBL argument on the rooted book.

It must **not** be interpreted as a fresh \(p^{-1}\) Fourier gain on the
one-edge scalar covariance.

---

## 8. Consequence for a phase-equal rooted pair family

The character average of one rooted fan retains pairs with
\[
\nu=1.
\]

Equation (7) says that, for fixed first leaf \(r\) and fixed path voltage
\(H\), only \(M^{o(1)}\) second leaves \(s\) can satisfy simultaneously
\[
\theta_s=\theta_r,
\qquad
\zeta_s-\zeta_r=H.
\]

Hence any large phase-equal rooted pair family must realize many genuinely
different B04 path-voltage values.

Quantitatively, if the phase-equal ordered pair count is \(E_{\rm ph}\),
then
\[
\boxed{
|\operatorname{supp}H|
\ge
M^{-o(1)}
\frac{E_{\rm ph}}{K}.
}
\tag{12}
\]

So the remaining character-zero-mode coherence automatically creates
non-coboundary voltage diversity on the same physical rooted book.

---

## 9. Successor

Use (12) in the character-preserving common-boundary amplification.

The next exact question is no longer local fibre geometry:

> does a power-large phase-equal rooted pair family with polynomially many
> distinct path voltages force a common-boundary theta/cycle family on which
> the existing genuine B04 voltage selector is present before positivity?

If yes, the weighted Sidon estimate (3) becomes spectral and gives the
missing power.

If no, the failure to close paths at common boundary is the precise
remaining combinatorial obstruction.

No global STATUS.md or HANDOFF.md edit is made.
