# C06 checkpoint — original-row / exact-level synthesis has a sharp square-root replication loss

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED sharp abstract normalization obstruction. The scalar eighth remains open.

The newest integrator theorem
\`notes/integrator-shared-character-voltage-paired-b09-plancherel.md\`
proves the correct local spectral estimate
\[
\sum_{c,\chi,\xi}\|\widetilde B_{\chi,\xi}(c)\|^2
\le \frac{12}{p}\sum_{c,d}\|a_{c,d}\|^2
\]
at fixed original source row \(g\) and fixed modular B09 level
\(q=\delta/g\).

The remaining issue is global: place these local Hilbert blocks back into
the original A01 cross-row covariance without losing the
\(1/(N_gN_h)\) normalization or copying one exact level across many rows.

This checkpoint gives a sharp abstract model of that remaining map.

It proves that unique ownership of every physical atom by one original row
does **not** make the row/exact-level synthesis an isometry; the true
reciprocal row weights alone do **not** pay endpoint-disjoint
synchronization; and the synthesis loss can equal the number of active rows.

## 1. Exact first-prime row model

Let \(p\) be prime. Choose
\[
1\le R<p,\qquad N\ge2.
\]

For each row color \(g\in\{1,\ldots,R\}\subset\mathbf F_p\), create \(N\)
abstract physical chords
\[
c_{g,i},\qquad 0\le i<N,
\]
with exact score
\[
\boxed{\omega(c_{g,i})=g+pi.}
\tag{1}
\]

Thus every chord lies in the genuine residue row \(g\):
\[
\omega(c_{g,i})\equiv g\pmod p,
\qquad
\boxed{N_g=N.}
\tag{2}
\]

Give every chord two private formal endpoints. All different chords are
therefore endpoint-disjoint. This model is not claimed to arise from one
cubic root set; it tests the row/level bookkeeping and normalization alone.

## 2. Every row has the same exact-level profile

For nonzero \(k\) with \(|k|<N\), the exact carry \(t=pk\) occurs inside
every row with multiplicity
\[
\boxed{C_g(pk)=N-|k|.}
\tag{3}
\]
For all other nonzero exact levels, \(C_g(t)=0\).

Hence
\[
x_{g,t}:=\frac{C_g(t)}{N_g}
\]
is independent of \(g\):
\[
\boxed{x_{g,pk}=\frac{N-|k|}{N}.}
\tag{4}
\]

Every atom still has a unique original row. Coherence appears only when the
common exact-level coordinate \(t\) synthesizes the rows.

## 3. The genuine cross-row covariance is super-target

The raw endpoint-disjoint A01 covariance is
\[
\mathcal Q
=
\sum_{g\ne h}\sum_{t\ne0}
\frac{C_g(t)C_h(t)}{N_gN_h}.
\tag{5}
\]
By (3),
\[
\boxed{
\mathcal Q
=
R(R-1)\frac{(N-1)(2N-1)}{3N}.
}
\tag{6}
\]
Thus
\[
\mathcal Q
=
\left(\frac23+o(1)\right)R^2N.
\tag{7}
\]

Impose the physical chord-count scale
\[
RN=n^2.
\tag{8}
\]
For fixed \(0<\varepsilon<1\), take
\[
N=n^{1-\varepsilon+o(1)},
\qquad
R=n^{1+\varepsilon+o(1)}.
\tag{9}
\]
Then \(N<n\), exactly the medium/small-row regime, while \(R<p\) is
compatible with \(p=n^{2+o(1)}\).

Equation (7) becomes
\[
\boxed{\mathcal Q=n^{3+\varepsilon-o(1)}.}
\tag{10}
\]
C03's audited raw target is \(n^{3+o(1)}\), before the displayed outer
\(n^{-4}\). The model therefore misses the target by \(n^\varepsilon\).
After \(n^{-4}\), it gives \(n^{-1+\varepsilon-o(1)}\).

## 4. The exact synthesis norm is \(\sqrt R\)

Let
\[
f_k=\frac{N-|k|}{N},\qquad 0<|k|<N.
\]
Before row contraction,
\[
F=(f_k)_{g,k}
\in \ell^2(\{1,\ldots,R\}\times\{k\}),
\]
so
\[
\|F\|_2^2=R\sum_k|f_k|^2.
\tag{11}
\]

Define exact-level synthesis
\[
\mathcal S(F)_k=\sum_{g=1}^R F_{g,k}.
\tag{12}
\]
Then
\[
\|\mathcal SF\|_2^2
=
R^2\sum_k|f_k|^2,
\]
hence
\[
\boxed{
\frac{\|\mathcal SF\|_2^2}{\|F\|_2^2}=R,
\qquad
\|\mathcal S\|=\sqrt R.
}
\tag{13}
\]

The off-diagonal covariance is exactly
\[
\mathcal Q
=
\|\mathcal SF\|_2^2-\|F\|_2^2.
\tag{14}
\]

Unique row ownership of every atom does not affect (13).

## 5. Reciprocal row weights do not remove the obstruction

The weights in (5) are the original
\[
1/(N_gN_h)=1/N^2.
\]
They have already been fully spent in (4)--(7). Synchronization survives
because the same exact-level profile is repeated coherently across \(R\)
different rows.

This contrasts with the paid shared-root sector: there the physical root
supplies an extra anchor and
\[
\sum_{g,t}\frac{D_{g,t}(x)}{N_g}\ll n.
\]
There is no analogous anchor here.

Thus row normalization pays shared-root reuse, but not arbitrary
endpoint-disjoint exact-level synchronization.

## 6. Relation to the new voltage/character Plancherel theorem

The integrator theorem is intentionally local in \((g,q)\), retaining the
source chord \(c\) as an orthogonal Hilbert coordinate.

The present model does not contradict that theorem. It shows what can go
wrong if, after a fixed-row estimate, one forgets the row coordinate and
reconstructs the positive exact-level covariance only by triangle/Cauchy.

One may decorate every abstract transition with a unique source chord,
singleton paired-phase cell, and arbitrary lifts/codes without changing
(6). All local bounded-fibre assertions can be trivially true while the
row synthesis still has norm \(\sqrt R\).

So the global proof needs an input coupling the spectral coordinate to row
placement itself.

## 7. Exact physical statement exposed

The model is generated by \(R\) parallel exact-score progressions
\[
\boxed{\Omega_g=\{g,g+p,\ldots,g+p(N-1)\}.}
\tag{15}
\]
All rows have the same difference multiset.

A physical closure theorem must rule out, cancel, or charge this phenomenon
for cubic chord scores
\[
\omega(x,y)=P(x)-P(y).
\]

Equivalent useful targets are:

1. a weighted correlation theorem for different first-prime rows,
   \[
   \sum_{t\ne0}\frac{C_g(t)C_h(t)}{N_gN_h};
   \]
2. a row-sensitive spectral label retained before exact-level synthesis;
3. an inverse theorem saying that \(n^{1+\varepsilon}\) rows each carrying
   an \(n^{1-\varepsilon}\)-sized near-common exact-difference profile force
   a paid affine/resultant structure.

A theorem saying only that every transition has a unique \((g,\delta)\)
label is insufficient.

## 8. Successor

The highest-value C06 stress question is:

> Can a genuine cubic root set \(A\) realize a polynomial fraction of the
> parallel-row model (15), with \(RN\asymp n^2\), \(N<n\), and endpoint
> privacy?

If yes, it is a serious extremizer for the live global placement theorem.
If no, the obstruction theorem excluding it is itself almost exactly the
missing C01/main input.

The next pass attacks the arithmetic realization of (15), rather than
another local paired-phase fibre.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
