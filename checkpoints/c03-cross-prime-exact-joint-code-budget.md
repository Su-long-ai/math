# C03 checkpoint 84 — cross-prime divisor budget for the exact switching-centered joint label

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED weighted all-prime collision identity for the exact \((\tau,W_\square)\) code. Scalar eighth remains OPEN at exact normalization / summation over hard levels.

A single-prime pair-score energy
\[
V_p=E_+(P(A)\bmod p)
\]
can genuinely be large for an arbitrary root set; there is no legitimate
uniform subcubic polynomial-image theorem available in this generality.

The correct global organization is therefore not to estimate every
nontypical \(V_p\) separately.

Fix one exact nonzero scalar level \(t\), and let
\[
\mathcal T_t
\]
be any surviving collection of ordered same-level physical record
transitions after the already-paid zero-coordinate / exceptional pair-score
deletions.

Every transition \(e\in\mathcal T_t\) carries the exact integer joint code
\[
\boxed{
L(e)=(\tau(e),W_\square(e)),
}
\tag{1}
\]
where
\[
\tau=\Delta T(U)
\]
is the exact switching score difference and
\[
W_\square=-\xi\zeta
\]
is the exact centered switching product.

Let \(a_e\ge0\) be arbitrary physical weights and put
\[
S_t=\sum_{e\in\mathcal T_t}a_e,
\qquad
\beta_t=\max_e a_e.
\]

For a prime \(p\), define the modular joint collision energy
\[
\mathcal E_{p,t}
=
\sum_{\bar\tau,\bar W}
\left(
\sum_{\substack{e\in\mathcal T_t\\
\tau(e)\equiv\bar\tau\ (p)\\
W_\square(e)\equiv\bar W\ (p)}}
a_e
\right)^2.
\tag{2}
\]

Let \(\mathcal P\) be a critical large-prime pool. Then
\[
\boxed{
\sum_{p\in\mathcal P}\mathcal E_{p,t}
\ll
M^{o(1)}
\left(
S_t^2
+
|\mathcal P|\,n\,\beta_t S_t
\right).
}
\tag{3}
\]

The first term pays every exact-label off-diagonal transition pair by the
integer divisor budget.  The second term is the only all-prime diagonal and
uses the proved exact fibre
\[
\boxed{
N(t,\tau,W_\square)\ll M^{o(1)}n.
}
\tag{4}
\]

Thus no nontypical single-prime \(V_p^3\) amplification is needed at the
global prime-summed level.

## 1. Expand the modular collision energy

For one prime,
\[
\mathcal E_{p,t}
=
\sum_{e,e'\in\mathcal T_t}
a_ea_{e'}\,
1_{p\mid \tau(e)-\tau(e')}\,
1_{p\mid W_\square(e)-W_\square(e')}.
\tag{5}
\]

Summing over \(p\in\mathcal P\),
\[
\sum_p\mathcal E_{p,t}
=
\sum_{e,e'}
a_ea_{e'}\,
m(e,e'),
\tag{6}
\]
where
\[
m(e,e')
=
\#\left\{
p\in\mathcal P:
p\mid\Delta\tau,\quad
p\mid\Delta W
\right\}.
\tag{7}
\]

Split according to whether
\[
L(e)=L(e')
\]
as exact integer pairs.

## 2. Exact-label off-diagonal pairs have only subpower prime multiplicity

Suppose
\[
(\Delta\tau,\Delta W)\ne(0,0).
\]

Both exact integers have polynomial height in \(M\):

- \(|\tau|\ll_P M^3\);
- the derivative/potential differences satisfy \(|\xi|,|\zeta|\ll_P M^2\);
- hence
  \[
  |W_\square|\ll_P M^4.
  \]

If both differences are nonzero, every contributing prime divides
\[
\gcd(\Delta\tau,\Delta W).
\]

If exactly one difference is zero, every contributing prime divides the
other nonzero integer.

In either case a polynomial-height nonzero integer has only
\[
M^{o(1)}
\]
prime divisors in any polynomial critical band.

Therefore
\[
\boxed{
m(e,e')\le M^{o(1)}
\qquad
\text{whenever }L(e)\ne L(e').
}
\tag{8}
\]

The total weighted off-diagonal contribution is at most
\[
\boxed{
M^{o(1)}S_t^2.
}
\tag{9}
\]

No prime count appears.

## 3. Exact-label diagonal is the only all-prime term

If
\[
L(e)=L(e'),
\]
then both exact differences vanish and every prime in \(\mathcal P\) satisfies
the modular equalities.

Thus the exact-label diagonal contributes
\[
|\mathcal P|
\sum_{\tau,W}
A_t(\tau,W)^2,
\tag{10}
\]
where
\[
A_t(\tau,W)
=
\sum_{\substack{e\in\mathcal T_t\\
L(e)=(\tau,W)}}a_e.
\tag{11}
\]

## 4. Exact joint fibre controls the weighted diagonal

The switching-centered exact fibre theorem gives, uniformly on every
surviving subset,
\[
\#\{e:L(e)=(\tau,W)\}
\le
M^{o(1)}n.
\tag{12}
\]

Hence
\[
A_t(\tau,W)
\le
M^{o(1)}n\,\beta_t.
\tag{13}
\]

Therefore
\[
\begin{aligned}
\sum_{\tau,W}A_t(\tau,W)^2
&\le
(\max_{\tau,W}A_t(\tau,W))
\sum_{\tau,W}A_t(\tau,W)\\
&\le
\boxed{
M^{o(1)}n\,\beta_t S_t.
}
\end{aligned}
\tag{14}
\]

Multiplying by \(|\mathcal P|\) yields the second term in (3).

## 5. Exact weighted identity

Combining (9) and (14):
\[
\boxed{
\sum_{p\in\mathcal P}\mathcal E_{p,t}
\ll
M^{o(1)}
S_t^2
+
M^{o(1)}
|\mathcal P|n\beta_tS_t.
}
\tag{15}
\]

This is valid for arbitrary nonnegative transition weights.

The statement is hereditary under all physical deletions and deterministic
code refinements.

## 6. Comparison with the single-prime \(V_p\) route

C02's fixed-level point--curve argument gives, for one prime,
\[
\mathcal E_{p,t}^{\rm four-state}
\ll
n^{-8+o(1)}
\frac{V_p^3}{(GG')^2}.
\]

That is excellent when
\[
V_p\le n^{2+o(1)}
\]
but amplifies a nontypical prime cubically.

Checkpoint 84 instead sums the genuine modular **joint code** over the prime
pool before taking a worst-case \(V_p\).

Every off-diagonal physical pair is then charged to prime divisors of an
exact integer pair and costs only \(M^{o(1)}\).

So the nontypical-prime problem is converted to the exact-code diagonal
term
\[
|\mathcal P|n\beta_tS_t,
\]
where the true physical atom scale is visible.

## 7. Critical-scale ledger

At
\[
M=n^{2+o(1)},
\qquad
|\mathcal P|=n^{2+o(1)},
\]
equation (15) becomes
\[
\boxed{
\sum_p\mathcal E_{p,t}
\ll
M^{o(1)}
\left(
S_t^2+n^3\beta_tS_t
\right).
}
\tag{16}
\]

Thus whenever the transition atom cap obeys
\[
n^3\beta_t\le S_t
\]
the entire prime-summed modular collision is simply
\[
\boxed{
\sum_p\mathcal E_{p,t}
\ll
M^{o(1)}S_t^2.
}
\tag{17}
\]

Even when this inequality fails, the only exceptional term is linear in the
total transition mass and explicitly tied to the exact-label fibre.

## 8. Exact-equal code is a structural, not modular, obstruction

The diagonal term corresponds to two physical transitions with the same
exact
\[
(\tau,W_\square).
\]

It is independent of the choice of prime.

Therefore if the diagonal is too large after the true atom normalization,
one should attack it using:

- the exact \((\tau,W)\) fibre;
- C02's exact \(J,\tau\) refinements;
- B03/B04 full-series return codes;

not with another finite-field prime-average estimate.

This cleanly separates arithmetic prime replication from physical exact-code
replication.

## 9. Relation to the first-moment \(V_p\) budget

Checkpoint 83 proves
\[
\sum_pV_p\ll n^{4+o(1)}.
\]

Checkpoint 84 is stronger for the actual switching-centered problem because
it keeps the exact joint code before prime summation.

The two statements are consistent:

- CP83 controls the one-coordinate pair-score collision population;
- CP84 controls the actual two-coordinate modular collision used by the
  A01/A03 residual.

The latter should be preferred whenever the exact \((\tau,W)\) code has not
yet been projected away.

## 10. Exact successor

Insert the genuine transition weights from the hard scalar inverse into
(15), with no dyadic replacement of the original row factors.

Then compare:

1. the off-diagonal term \(S_t^2\);
2. the exact-code diagonal \( |\mathcal P|n\beta_tS_t\);

against the normalized scalar target before summing exact levels.

If the exact-code diagonal is still too large, refine it by the already
proved
\[
(J,\tau,W)
\]
or full B03/B04 path code rather than returning to \(V_p\).

No higher single-prime pair-score moment is required for the off-diagonal
prime aggregation.
