# C03 checkpoint 18 — integration audit of the three-code Kloosterman theorem: all nonzero switching frequencies close, exactly the gamma=0 projection remains

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED independent normalization/integration audit of current C01 checkpoint 14. Scalar eighth remains OPEN.

C01 now proves the harmonic theorem that A01's modular three-code residual was missing:

\[
E_{\rm joint}(\Delta C,\Delta A\Delta B)
\ll n^{-1+o(1)}
\]

per genuine first prime at \(p=n^{2+o(1)}\), including all nonzero dual-hyperbola blocks and the coordinate axes.

This checkpoint checks how that theorem attaches to the original scalar collision target

\[
\sum_{p,t}W_p(t)^2.
\]

The answer is exact:

- retaining the switching residue \(\Delta C\) is already at the correct global exponent after summing the first-prime pool;
- summing over \(\Delta C\) projects to the single Fourier slice \(\gamma=0\);
- that projection loses exactly one factor \(n\);
- all \(\gamma\ne0\) switching modes, collectively, are no longer part of the residual.

Thus the current C01 harmonic theorem is valid and substantial, but it is not a scalar closure. The last normalization gap is now one explicit zero-score projection.

## 1. Genuine first-prime three-code measure

For one retained good first prime \(p\), the positive conditional four-root records push forward to

\[
f_p(C,A,B)\ge0,
\]

where

\[
C=T(U)=T(V)\pmod p,
\]

\[
A=\Phi(U),\qquad B=\Phi(V),
\]

and

\[
\Phi(x,y)=\phi(x)+\phi(y),\qquad
\phi(X)=3a_3X^2+2a_2X.
\]

The true physical atom weight is

\[
\lambda_r=\frac1{n^2N_g}.
\]

A01's finite-field three-code theorem gives physical fibre at most \(36\), so

\[
\boxed{
\|f_p\|_2^2\ll \frac p{n^4}.
}
\tag{1}
\]

At the genuine first-prime scale \(p=n^{2+o(1)}\), this is

\[
n^{-2+o(1)}.
\]

The two one-coordinate projections satisfy

\[
\boxed{
\left\|\sum_Cf_p(C,A,B)\right\|_2^2\ll \frac1n,
}
\tag{2}
\]

and similarly after forgetting \(A\) or \(B\) with \(C\) retained.

These are genuine row-normalized bounds; no artificial counting measure is substituted.

## 2. Joint modular difference label

For two records, the current nondegenerate switching label is

\[
\delta=\Delta C,
\qquad
w=\Delta A\,\Delta B,
\]

with

\[
\delta,w,\Delta A,\Delta B\ne0
\]

on the cleaned sector.

Let

\[
\widehat f(\gamma,r,s)
=
\sum_{C,A,B}
f(C,A,B)e_p(-\gamma C-rA-sB).
\]

For

\[
\kappa\in\mathbf F_p^\times
\]

put

\[
S_{\gamma,\kappa}
=
\sum_{\substack{r,s\ne0\\rs=\kappa}}
|\widehat f(\gamma,r,s)|^2.
\]

A01's exact hyperbola Gram identity makes the positive nonzero-frequency part

\[
\frac1{p^3}
\sum_{\gamma,\kappa}S_{\gamma,\kappa}^2
\]

up to a subtractive term.

C01's projection-flatness + Weil argument proves

\[
\boxed{
\frac1{p^3}
\sum_{\gamma,\kappa\ne0}
S_{\gamma,\kappa}^2
\ll
\frac{p^2}{n^5}
+
\frac{p^{3/2}}{n^4}.
}
\tag{3}
\]

At \(p=n^{2+o(1)}\),

\[
\boxed{
E_{\rm joint,p}\ll n^{-1+o(1)}.
}
\tag{4}
\]

The coordinate-axis Fourier blocks are smaller:

\[
\boxed{
E_{\rm axis,p}\ll p^{-1}+(pn)^{-1}
=
n^{-2+o(1)}.
}
\tag{5}
\]

The normalization in (3)--(5) is internally consistent.

## 3. Summing the genuine first-prime pool is at the scalar target scale

The live first-prime pool contains

\[
|\mathcal P|
=
n^{2+o(1)}
\]

primes at fixed ratio, or the corresponding \(\lambda\)-dependent number on an upper band.

If the scalar lower retained the joint switching label \(\delta=\Delta C\), then (4) would give

\[
\sum_{p\in\mathcal P}E_{\rm joint,p}
\ll
n^{1+o(1)}.
\tag{6}
\]

This is exactly the normalized target scale from A01:

\[
\boxed{
\sum_{p,t}W_p(t)^2
\ll
n^{1+o(1)}.
}
\tag{7}
\]

So there is no hidden prime-pool factor left in the joint-label theorem.

## 4. The scalar same-level energy does not retain the switching label

For one exact level \(t\),

\[
W_p(t)
\]

is the total positive mass of records with that exact carry.

Squaring gives pairs of same-\(t\) records, but their switching offset

\[
\Delta C=C_1-C_0
\]

is free.

Hence the scalar collision sums over all switching offsets:

\[
\sum_{\Delta C}.
\]

Fourier duality in the \(C\)-coordinate gives the exact identity

\[
\boxed{
\sum_{\Delta C}
\quad\Longleftrightarrow\quad
\gamma=0.
}
\tag{8}
\]

Thus the scalar lower does not average the \(\gamma\)-slices in (3).

It selects one slice.

This is the irreversible projection.

## 5. The projected measure has exactly the old one-power loss

Put

\[
m(A,B)=\sum_Cf(C,A,B).
\]

Then

\[
h_0(A,B)=m(A,B),
\]

and (2) gives only

\[
\boxed{
\|m\|_2^2\ll n^{-1},
\qquad
\|m\|_1\le1.
}
\tag{9}
\]

Run the same dual-hyperbola Weil estimate with \(\gamma=0\).

The positive product-fibre term is now normalized as

\[
\boxed{
p^{-2}\sum_{\kappa\ne0}S_{0,\kappa}^2.
}
\tag{10}
\]

The pointwise restriction estimate has scale

\[
S_{0,\kappa}
\ll
p\|m\|_2^2+\sqrt p\,\|m\|_1^2
\ll
p/n+\sqrt p.
\tag{11}
\]

At

\[
p\asymp n^2,
\]

both terms are of scale \(n\).

Using total Fourier mass

\[
\sum_\kappa S_{0,\kappa}
\le
p^2\|m\|_2^2
\ll
p^2/n,
\]

the resulting product energy is only

\[
\boxed{
E_{\gamma=0,p}\ll 1
}
\tag{12}
\]

up to subpower factors.

The desired per-prime scale is

\[
n^{-1+o(1)}.
\]

So the projection loses exactly one power of \(n\).

## 6. Agreement with the independent positive-row obstruction

C03 checkpoint 10 constructed a real cubic row regression showing that after the global positive row collapse the normalized one-transition energy can remain at constant scale even when

- the score-row map is injective modulo the prime;
- exact-zero transitions are removed;
- the true \(1/N_g^2\) normalization is retained.

That positive barrier is precisely the physical manifestation of (12).

The two calculations are the same missing power in different coordinates:

\[
\boxed{
\text{positive row collapse}
\quad\leftrightarrow\quad
\gamma=0\text{ switching projection}.
}
\tag{13}
\]

Thus the latest harmonic theorem and the earlier normalization obstruction are fully consistent.

## 7. What is now closed

The following are no longer live scalar obstructions:

1. nonzero switching Fourier frequencies \(\gamma\ne0\);
2. dual-hyperbola concentration after \(C\) is retained;
3. coordinate-axis Fourier blocks;
4. cross-row coherence inside the retained three-code joint label;
5. summation over the genuine first-prime pool for that joint-label block.

All of them are at or below target scale.

## 8. Exact remaining object

The live harmonic residual is

\[
\boxed{
m(A,B)=\sum_C f(C,A,B)
}
\]

and its nonzero product-difference energy on

\[
\Delta A\Delta B=w.
\]

Equivalently, one must break the zero-score mode by retaining a coordinate that is not annihilated by summing \(\Delta C\).

A01's exact identity

\[
\boxed{
W_\square
=
-6L(\Delta_{\rm sw}-\Theta)
}
\tag{14}
\]

shows that the affine-center coordinate

\[
(L,\Theta)
\]

is the natural next recoding: once \(\Delta_{\rm sw}\) is summed, the centered variable still couples the product phase to a physical non-coboundary quantity.

The cofactor/cycle-voltage coordinates found by C01/B01 are equivalent candidate carriers.

## 9. Updated C03 frontier

The normalization frontier is now one line:

\[
\boxed{
\text{destroy the }\gamma=0\text{ switching mode before the positive }C\text{-projection}.
}
\]

Any successor theorem that can be proved using only the projected positive measure \(m(A,B)\) cannot supply the missing power, because (9)--(12) saturate at constant scale.

Therefore the successor must retain at least one of:

- affine center \((L,\Theta)\);
- cofactor determinant / Jacobi phase;
- canonical first lift;
- a cycle-voltage coordinate

**before** summing the switching coordinate.

No further fixed-\(\Delta C\) estimate is needed.