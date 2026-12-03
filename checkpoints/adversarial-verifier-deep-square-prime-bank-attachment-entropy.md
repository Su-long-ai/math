# Adversarial verifier — deep-square prime-bank richness does not imply a common scalar-attached pair

**Audited frontier:** common-depth-two / deep-square root richness followed by the scalar attachment gate
\[
q^2s^2\mid t.
\]

**Status:** exact entropy obstruction. The local deep-square and singular-lift theorems survive. What is false is to infer a power-dense fixed prime pair from a large bank of locally rich square primes without a coupling theorem on the original scalar weights.

Let
\[
\mathcal P=\{q_1,\ldots,q_B\}
\]
be a bank of comparable primes in the deep-square band.

Suppose local root structure says many \(q\in\mathcal P\) are useful at square depth \(q^2\). This is a statement about the root set / residue cells.

The deep-square scalar theorem, however, needs one fixed pair
\[
(q,s)
\]
and one original scalar family on which
\[
\boxed{q^2s^2\mid t.}
\tag{1}
\]

These are different quantifiers.

## 1. Exact abstract countermodel

For every unordered pair
\[
1\le i<j\le B
\]
define
\[
\boxed{
t_{ij}:=q_i^2q_j^2.
}
\tag{2}
\]

Give all \(t_{ij}\)'s the same positive scalar weight.

Then every scalar has a perfectly valid depth-two attached pair:
\[
q_i^2q_j^2\mid t_{ij}.
\]

But a fixed pair \((q_i,q_j)\) occurs on exactly one scalar in the family.

Thus the total scalar mass is spread over
\[
\binom B2
\]
different attached pairs, and the largest fixed-pair mass fraction is only
\[
\boxed{
\asymp B^{-2}.
}
\tag{3}
\]

Nothing about the fact that every prime in the bank is locally rich changes this.

The model also respects the scalar height in the natural range. If
\[
q\asymp n^{1/2+\beta},
\]
then
\[
t_{ij}\asymp n^{2+4\beta}.
\]
For the cubic scalar height
\[
|t|\ll M^3\asymp n^6,
\]
all fixed \(\beta\le1\) are admissible.

So this is not an artifact of impossible divisor size.

## 2. Divisor budget gives only bounded pairs per scalar, not concentration of one pair

Let
\[
\omega_2(t;\mathcal P)
=
\#\{q\in\mathcal P:q^2\mid t\}.
\]

If all \(q\) lie in
\[
q\asymp n^{1/2+\beta}
\]
and
\[
|t|\ll n^6,
\]
then
\[
q^{2r}\mid t
\]
for \(r=\omega_2(t;\mathcal P)\), hence
\[
n^{(1+2\beta)r}\ll n^6.
\]
Therefore
\[
\boxed{
\omega_2(t;\mathcal P)
\le
\frac{6+o(1)}{1+2\beta}.
}
\tag{4}
\]

So each fixed scalar supports only \(O_\beta(1)\) attached square primes and
only \(O_\beta(1)\) attached prime pairs.

This is useful, but it is an **upper** multiplicity statement. It does not
select one pair which carries a large fraction of the scalar family.

Indeed the countermodel (2) already has exactly two attached primes per
scalar and still spreads mass uniformly over \(B^2\) pairs.

## 3. Weighted incidence ledger

For the true scalar weights \(A_t\), define
\[
W_{q,s}
=
\sum_{\substack{t\\q^2s^2\mid t}}A_t.
\tag{5}
\]

The depth-two scalar route needs one pair with large \(W_{q,s}\).

The divisor budget (4) gives
\[
\sum_{q<s}W_{q,s}
\ll_\beta
\sum_tA_t.
\tag{6}
\]

If every relevant scalar has at least one attached pair, then also
\[
\sum_{q<s}W_{q,s}
\ge
\sum_tA_t.
\tag{7}
\]

Hence plain averaging yields only
\[
\boxed{
\max_{q<s}W_{q,s}
\gtrsim
\frac{\sum_tA_t}{B^2}.
}
\tag{8}
\]

So a polynomial-size prime bank creates a polynomial pair-selection entropy.

One cannot erase this loss by saying the primes were already “rich” on the root side.

## 4. Correct scalar-attachment gate

A valid continuation must supply one of the following.

### A. Prefix/common-selector compression

Before the scalar completion, reduce the admissible attached prime-pair menu to
\[
M^{o(1)}
\]
possibilities.

Then the averaging loss in (8) is harmless.

### B. Direct weighted pair concentration

Prove for some fixed pair
\[
\boxed{
W_{q,s}\ge n^{-o(1)}\sum_tA_t.
}
\tag{9}
\]

This is exactly the missing scalar attachment theorem.

### C. Target-selected common integer selector

Let \((q,s)\) depend on the completed target, but require all selected factors to divide one exact low-height selector for that same completion. Then product forcing can be used without pretending the pair was prefix-known.

### D. Pair-dependent operator with no global fixing

Carry \((q,s)\) as an honest orthogonal/direct-sum state throughout the scalar transform and pay its multiplicity in the norm. This is legal only if the resulting operator theorem actually absorbs the bank size.

## 5. Verifier verdict

**SURVIVES**

- deep-square root-cell inverse;
- local \(q^2\) / \(s^2\) modular factors;
- the singular lift count once a fixed scalar-attached pair is already supplied;
- derivative-regular \(O(M/q^2+s)\) lift bound;
- bounded number of square-prime divisors per fixed scalar.

**FALSE SHORTCUT**

\[
\boxed{
\text{many locally rich square primes}
\Longrightarrow
\text{one fixed pair }(q,s)\text{ with power-dense }q^2s^2\mid t.
}
\]

**LIVE P0**

Prove a weighted scalar-attachment / pair-menu compression theorem. Until then, the deep-square lift theorem is a conditional terminal rather than a global closure.

No scalar-eighth closure is claimed.
