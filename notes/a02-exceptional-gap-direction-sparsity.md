# A02 — exceptional dual-scaling gap directions are one-power sparse

**Status: PROVED.**

The scaled-potential Gram classification leaves only fixed gap-ratio
directions:

\[
j=k,\qquad j=-k,
\]

and, when \(-1\) is a square modulo the genuine first prime,

\[
j=\pm\sqrt{-1}\,k.
\]

All of these are instances of one elementary estimate.

## 1. Fixed modular gap ratio

Let \(A_p\) be the cleaned first-prime root core.  Main's score-injectivity
cleanup implies that the actual roots in \(A_p\) occupy distinct residue
classes modulo \(p\).

Fix

\[
\mu\in\mathbf F_p^\times.
\]

Count ordered chord pairs

\[
(x,y),\qquad (z,w)\in A_p^2
\]

satisfying

\[
x-y\equiv \mu(z-w)\pmod p.
\tag{1}
\]

Choose \(x,y,z\) freely.  Equation (1) determines \(w\bmod p\) uniquely:

\[
w\equiv z-\mu^{-1}(x-y)\pmod p.
\]

Because \(A_p\) contains at most one actual root in each residue class,
there is at most one admissible \(w\).

Therefore

\[
\boxed{
\#\{(x,y,z,w)\in A_p^4:(1)\}
\le |A_p|^3
\le n^3.
}
\tag{2}
\]

The same estimate holds after imposing nonzero gaps, distinct roots, score
rows, smooth-secant conditions, or any other restriction.

## 2. Apply to the exceptional scaled-Gram directions

A02's previous classification shows that a positive-dimensional
frequency-scaled potential fibre can occur only for:

1. \(\lambda=1,\ j=k\);
2. \(\lambda=1,\ j=-k\);
3. \(\lambda=-1,\ j^2=-k^2\).

Cases 1--2 are (2) with

\[
\mu=1,\ -1.
\]

In case 3, if \(-1\) is nonsquare there is no nonzero gap pair at all.  If it
is square, the two possibilities are

\[
\mu=\pm\sqrt{-1},
\]

and each again has at most \(n^3\) actual chord pairs.

Thus every long-fibre exceptional dual-scaling direction has a full
one-power saving against the \(n^4\) unrestricted chord-pair count.

## 3. Weighted form

If every physical chord carries absolute weight at most \(\beta\), the total
absolute weight of any fixed-ratio chord-pair family is at most

\[
\boxed{
n^3\beta^2.
}
\tag{3}
\]

For the initial normalized pair atoms, \(\beta=n^{-2}\), this becomes

\[
\boxed{
O(n^{-1}).
}
\tag{4}
\]

This is exactly the one-power scale missing from a purely static
row-normalized estimate.

## 4. Scope

Equation (2) pays the **pairwise exceptional direction**.  It does not by
itself finish the dual-hyperbola variance, because after squaring the Mellin
mode the exact first-prime operator contains four coupled score rows and the
reciprocal factors

\[
1/N_g.
\]

A Cauchy step taken too early can turn the pairwise \(n^{-1}\) saving back
into the sharp static \(n^{-1}\) operator barrier.

So the remaining calculation must preserve the fixed-ratio sparsity through
the four-row expansion.

## 5. Direct chirp insertion: exact point of failure

After Gauss expansion, a single oriented chord \((y+j,y)\) carries the
two-frequency phase

\[
\rho\,\phi(y+j)+\sigma\,\phi(y).
\]

Writing

\[
\theta=\frac{\rho+\sigma}{2},\qquad
\psi=\frac{\rho-\sigma}{2},
\]

and \(q_j(y)=(P(y+j)-P(y))/j\), the exact identities

\[
\phi(y+j)+\phi(y)
=
2q_j(y)+aj^2-2c,
\]

\[
\phi(y+j)-\phi(y)
=
j\bigl(3a(2y+j)+2b\bigr)
\]

give

\[
\rho\phi(y+j)+\sigma\phi(y)
=
\theta(2q_j(y)+aj^2-2c)
+
\psi j(3a(2y+j)+2b).
\tag{5}
\]

Thus the phase is a quadratic chirp whose difference across two gaps is
linear.  On the **complete field** this is perfectly orthogonal.

But the actual row-normalized coefficient is supported on

\[
j q_j(y)=g
\]

and carries the reciprocal weight

\[
1/N_g.
\]

Hence the coefficient multiplying the chirp depends on \(y\) through the
physical score row \(g=j q_j(y)\).  A01's complete-field orthogonality theorem
allows scalar coefficients depending on the gap, not arbitrary
\(y\)-dependent reciprocal row weights.

This is the exact reason the tempting one-line insertion of the existing
cofactor-chirp theorem is invalid.

The scaled-Gram classification and (2) show that the failure is now very
specific: generic frequency scalings are finite-fibre and exceptional
scalings are one-power sparse, but one must keep the reciprocal score-row
coupling through the four-row expansion.

## 6. Strongest surviving target

The next useful statement is a **row-coupled** version of (2)/(5):

> after expanding the Mellin square, retain the four reciprocal row factors
> and prove that the generic finite fibres plus the \(n^3\) exceptional
> direction count still save one full factor \(n\).

If this fails, the failure must exhibit a high-multiplicity shared-root /
score-row alignment, which can be sent to A04/A09 rather than treated by
another local marker.
