# C03 checkpoint 46 — the latest single-character trace removes the long-theta/full-series frontier

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED integration update / frontier replacement. Scalar eighth remains OPEN.

C03 checkpoint 45 transferred the C08 hard exact level into a polynomial-arm common-boundary theta, but warned that for an arbitrarily small fixed excess exponent \(\gamma>0\), the required arm length
\[
k>1/\gamma
\]
may be large. Therefore one could not infer a contradiction from any prescribed finite list of return jets without additional arithmetic input, and checkpoint 45 proposed an exact/full-series B04 correspondence as the safe successor.

The latest C01 single-character fourth-trace theorem changes the quantitative regime completely.

On every exact level \(t\), write
\[
A_t=\sum_g \frac{C_g(t)}{N_g}.
\]

C01 now proves that the actual physical one-character fourth trace is already target-safe whenever
\[
\boxed{
A_t\le n^{5/3+o(1)}.
}
\tag{1}
\]

Therefore every exact level that genuinely survives the signed trace must satisfy
\[
\boxed{
A_t\ge n^{5/3-o(1)}.
}
\tag{2}
\]

Using the uniform fixed-translation bound
\[
C_g(t)/N_g\le M^{o(1)},
\]
this forces
\[
\boxed{
R_t:=\#\{g:C_g(t)>0\}
\ge n^{5/3-o(1)}.
}
\tag{3}
\]

Hence the surviving physical row-rainbow graph lies above the \(C_4\) threshold by a fixed power:
\[
e(G)\ge n^{5/3-o(1)}.
\]

The quantitative theta theorem may now be used with
\[
\boxed{k=2}
\]
and gives a root-private common-boundary
\[
\boxed{
\theta_{2,L},\qquad L=n^{\chi+o(1)}
}
\tag{4}
\]
for every fixed
\[
0<\chi<1/12.
\]

Thus the long-arm/full-series issue from checkpoint 45 is no longer the live frontier on the actual surviving scalar branch.

## 1. Why the quantifier warning in checkpoint 45 was correct

Checkpoint 45 considered only the earlier consequence
\[
A_t\ge n^{1+\gamma-o(1)}
\]
for an arbitrary fixed \(\gamma>0\).

At that stage, the theta extraction required
\[
k>1/\gamma,
\]
so \(k\) could be arbitrarily large as \(\gamma\to0\).

The finite-jet warning was therefore legitimate: no universal fixed jet order can be declared sufficient merely from the existence of a long bounded cycle.

Nothing in the present checkpoint retracts that logical warning.

What changed is the **input branch**: C01 now pays all levels below \(n^{5/3}\), so the branch on which a structural theta argument is still needed has a fixed exponent
\[
\gamma=2/3.
\]

## 2. The shortest theta is available

On the surviving branch,
\[
R_t\ge n^{5/3-o(1)}.
\]

Choose one generic exact-\(t\) record per active row and the standard physical graph chord role. The existing A05/A07/B03 conflict palette has local parameter
\[
s=n^{o(1)}.
\]

For \(k=2\), the quantitative theta criterion is
\[
e(G)\gg sL^2 n^{3/2}.
\]

Take
\[
L=n^\chi,\qquad 0<\chi<1/12.
\]

Then
\[
sL^2n^{3/2}
\le
n^{3/2+2\chi+o(1)}
=
o(n^{5/3-o(1)}),
\]
so the same exact level contains a conflict-free \(\theta_{2,L}\).

Every arm is a length-two physical path
\[
x_*\to z_i\to y_*,
\]
and any two arms form a root-private physical \(C_4\).

All arms retain the same exact-level/first-prime provenance and the finite already-paid arithmetic palette.

## 3. Full-series B04 composition is no longer required for this branch

A length-two theta uses only \(C_4\) return geometry.

The repository already has coordinate-correct \(C_4\)-level tools:

- C02/C08 genuine weighted-voltage + one-character local rigidity;
- C04 fixed-boundary one-character \(S_4\);
- C04 single-character two-port closing;
- C01/C05 fixed-row / fixed-voltage physical trace bounds.

Therefore the safe successor is no longer:

> construct the exact composed B04 correspondence for arbitrary long arms.

It is now:

> retain the true row-normalized mass on the \(\theta_{2,L}\) / common-boundary \(C_4\) carrier until the existing one-character fourth-trace theorem is applied.

This is a proof-order/weighted-transfer problem, not a new return-algebra problem.

## 4. The long-arm C05 results remain useful but are no longer necessary for the surviving branch

C05 has independently supplied the extra arithmetic input that checkpoint 45 lacked:

1. all-unity path voltage is nonconstant on every generic fixed-length long-arm component and has bounded closing fibre at fixed voltage;
2. every prescribed nontrivial leading multiplier has bounded closing fibre;
3. long-arm hypersurface avoidance therefore chooses two common-boundary arms whose exact return correspondence has no identity component.

Those results show that even the former long-arm route is no longer blocked by return identity.

But after (1)--(4), the scalar proof need not pay the complexity of that route: the only level not already closed by the one-character trace has a \(C_4\)-dense carrier.

## 5. Exact remaining quantitative object

The crucial distinction is now between:

- **existence/support:** already enough to produce \(\theta_{2,L}\);
- **weighted scalar mass:** still tied to
  \[
  a_g(t)=\frac{C_g(t)}{N_g}
  \]
  and to the original
  \[
  \frac1{N_gN_h}
  \]
  covariance weights.

C01's matching-colour synthesis shows that the exact-\(t\) crossed-chord operator has row-block majorant
\[
\boxed{
n^{-2+o(1)}\sqrt{a_g(t)a_h(t)}.
}
\tag{5}
\]

Thus choosing one record per active row is sufficient to prove structural \(C_4\)-density, but it is **not** sufficient to transfer the scalar lower bound.

The next proof must keep the amplitudes \(a_g(t)\) or an equivalent record majorant \(b_q\) through the common-boundary fourth trace.

## 6. The correct next audit

Let
\[
0\le b_q\le \beta=n^{-2+o(1)},
\qquad
\mu_t=\sum_q b_q=\frac{A_t}{n^2}.
\]

The current fixed-boundary/one-character theorems should be tested in the following order:

1. form the actual weighted common-boundary \(C_4\) trace before any positive row collapse;
2. average the **single physical B09 character**;
3. use multiplicative orthogonality to impose the genuine quotient holonomy;
4. apply the existing fixed-boundary closing/codegree theorem;
5. only then sum the row/exact-level coordinates.

The target is an estimate at the natural fourth-trace scale
\[
n^{-2+o(1)}
\]
on the survivor \(A_t\ge n^{5/3-o(1)}\), with no replacement of \(b_q\) by unweighted support.

## 7. Verdict

**SUPERSEDED as live frontier:** arbitrary-long-arm full-series correspondence construction from C03 checkpoint 45.

**CURRENT SURVIVOR:** \(A_t\ge n^{5/3-o(1)}\), hence a root-private polynomial \(C_4\)-theta exists on the same exact level.

**ONLY LIVE C03 ISSUE:** weighted/proof-order transfer of the original row-normalized bad mass into the already-developed single-character common-boundary \(C_4\) trace.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
