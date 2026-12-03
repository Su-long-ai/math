# C01 checkpoint — the Jacobi character average is in the correct proof order

**Status: PROVED analytic ledger / quantifier repair.**  
This checkpoint resolves the integration question left by
\`checkpoints/c01-character-averaged-holonomy-c4.md\`.

The original A01/A03 multiplicative inversion does **not** require a uniform
operator estimate for each individual nonprincipal character.  The
character family is introduced by exact Fourier inversion and may be retained
as an \(L^2/L^4\) average all the way through the collision estimate.

Therefore C01's character-averaged sparse-mask fourth-trace theorem is in the
correct quantifier order.  There is no need to pigeonhole one exceptional
\(\chi\) before applying the rooted holonomy count.

This closes the **single-character quantifier obstruction** on the
equal-voltage Jacobi branch.  It does not by itself close the full scalar
eighth; the remaining task is the row-normalized amplitude/norm ledger.

## 1. Exact multiplicative inversion comes before character selection

On a fixed genuine first-prime / exact-level cell, A03 writes
\[
W_\square=-\xi\zeta
\]
and for every nonzero residue \(w\in\mathbf F_p^\times\)
\[
\boxed{
1_{\{W_\square=w\}}
=
\frac1{p-1}
\sum_{\chi}
\chi(W_\square)\overline{\chi(w)}.
}
\tag{1}
\]

The true complex collision weight factorizes simultaneously:
\[
E_{00}\overline{E_{11}}\chi(W_\square)
=
\chi(-1)
\bigl[O_{01}\chi(\xi)\bigr]
\bigl[I_{10}\chi(\zeta)\bigr].
\tag{2}
\]

Thus the character sum is an **exact linear decomposition of the physical
selector**.  No character has to be chosen before the physical support or
the row weights are retained.

A03 explicitly states the sufficient remaining target in averaged form:
\[
\boxed{
\sum_{p}
\sum_{\chi\ne1}
|C_p(\chi)|^2
\quad\text{with a power saving over the positive collision mass.}
}
\tag{3}
\]

So an \(L^2\) average over nonprincipal characters is already a legitimate
closing input.

## 2. C01 supplies an \(L^4\) operator average on the actual sparse mask

On the equal-voltage physical theta, let
\[
M_\chi(L,R)
=
A_{LR}\,
\chi\!\left(R(F(R)-F(L))\right),
\tag{4}
\]
where the singular edges are removed and \(A_{LR}\) is the true/dyadically
regularized physical amplitude.

C01's rooted holonomy-one theorem proves, on a block
\[
|A_{LR}|\le\alpha
\]
with \(m\) physical edges,
\[
\boxed{
\frac1{p-1}\sum_{\chi\ne1}
\|M_\chi\|_{S_4}^4
\ll
\alpha^4\,m\,n^{1+o(1)}.
}
\tag{5}
\]

Since
\[
\|M_\chi\|_{\rm op}\le\|M_\chi\|_{S_4},
\]
(5) gives
\[
\boxed{
\frac1{p-1}\sum_{\chi\ne1}
\|M_\chi\|_{\rm op}^4
\ll
\alpha^4\,m\,n^{1+o(1)}.
}
\tag{6}
\]

No complete-field restriction theorem is used; the sparse physical support
has already been counted through rooted holonomy-one rectangles.

## 3. \(L^4_\chi\) automatically gives the \(L^2_\chi\) estimate needed by inversion

For arbitrary coefficient vectors \(f,g\),
\[
B_\chi=\langle f,M_\chi g\rangle.
\]
Then
\[
|B_\chi|
\le
\|M_\chi\|_{\rm op}\|f\|_2\|g\|_2.
\]

By Cauchy in the character variable,
\[
\begin{aligned}
\frac1{p-1}\sum_{\chi\ne1}|B_\chi|^2
&\le
\left(
\frac1{p-1}\sum_{\chi\ne1}\|M_\chi\|_{\rm op}^4
\right)^{1/2}
\|f\|_2^2\|g\|_2^2\\
&\ll
\boxed{
\alpha^2\,(mn)^{1/2}n^{o(1)}
\|f\|_2^2\|g\|_2^2.
}
\end{aligned}
\tag{7}
\]

Equivalently,
\[
\boxed{
\left(
\frac1{p-1}\sum_{\chi\ne1}|B_\chi|^2
\right)^{1/2}
\ll
\alpha\,(mn)^{1/4}n^{o(1)}
\|f\|_2\|g\|_2.
}
\tag{8}
\]

This is exactly the direction required by (3).

## 4. Pointwise residue inversion also uses only the average

For one prescribed nonzero residue \(w\), the nonprincipal part of (1)
contributes
\[
B_w^{\rm np}
=
\frac1{p-1}
\sum_{\chi\ne1}
\overline{\chi(w)}B_\chi.
\]
Cauchy and (7) give
\[
\boxed{
|B_w^{\rm np}|
\le
\left(
\frac1{p-1}\sum_{\chi\ne1}|B_\chi|^2
\right)^{1/2}
\ll
\alpha(mn)^{1/4}n^{o(1)}
\|f\|_2\|g\|_2.
}
\tag{9}
\]

So even a pointwise nonzero-residue selector does not require a uniform
bound for every \(\chi\).

The principal character remains a separate positive/untwisted term, exactly
as in A03; this checkpoint makes no new claim about that already-isolated
branch.

## 5. Why no exceptional-character amplification is needed

The open question at the end of the averaged-holonomy checkpoint was:

> does the proof need a uniform estimate for every nonprincipal \(\chi\), or
> only an average?

Equations (1)--(3) answer it: **the average is sufficient**.

If a small set of characters has a large individual fourth trace, it is
already charged in the left side of (5).  The physical residue inversion
does not single those characters out before the average is applied.

Therefore the proposed successor

> “amplify a large exceptional character to many holonomy-one rectangles”

is unnecessary for the current proof architecture.

## 6. Compatibility with exact switching-frequency decomposition

A01's coupled fixed-switch character operator proves a uniform bound at one
exact switching frequency \(\tau_0\), but leaves the sum over many
\(\tau_0\)'s open.

The character-averaged theta estimate is complementary:

- fixed-\(\tau_0\) analysis removes the true edge-weight coupling locally;
- rooted holonomy averages the nonprincipal character family on the sparse
  multi-edge carrier;
- neither step justifies taking absolute values over all exact shifts.

Thus the remaining exact-shift / \(\beta=0\) aggregation problem is not
silently solved by this checkpoint.

## 7. Correct remaining ledger

The equal-voltage sparse-Jacobi branch no longer has these obstructions:

- complete-field versus sparse physical fourth coordinate;
- uniform-versus-average character quantifier;
- hidden rooted multiplicity at one holonomy-one rectangle.

The remaining question is quantitative and physical:

> after inserting the genuine \(1/(N_gN_h)\) amplitudes into the theta
> matrix and the actual coefficient vectors \(f,g\), does the right side of
> (7) land below the maximal-band target once summed over the legitimate
> dyadic blocks / first-prime cells?

That is an amplitude/norm ledger, not a new character-sum theorem.

No global STATUS.md or HANDOFF.md edit is made.
