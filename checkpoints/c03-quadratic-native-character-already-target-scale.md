# C03 checkpoint 95 — the quadratic native-character exception is real but already target-scale

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED dependency/normalization integration. The quadratic native-character branch is removed from the live P0 frontier.

Two recent results must be read together.

C08 proves that the native A03 product
\[
c=\Delta A\,\Delta B
\]
is invariant under the natural record swap/reversal symmetries. Therefore,
for
\[
p\equiv3\pmod4,
\]
the quadratic character
\[
\chi_2
\]
is **not** killed by an orientation pairing.

That no-go is correct.

C01 then proves a stronger global statement: there is only one nonprincipal
quadratic character, and the exact A01 Mellin decomposition averages every
character with weight
\[
\frac1{p-1}.
\]

For the genuine nonnegative matched-label masses
\[
N_{\tau,c},
\]
put
\[
m_\tau=\sum_{c\ne0}N_{\tau,c}.
\]
The true three-code normalization gives
\[
\sum_\tau m_\tau\le1.
\]

Hence
\[
\left|
\sum_{c\ne0}\chi_2(c)N_{\tau,c}
\right|
\le m_\tau
\]
and
\[
\sum_\tau
\left|
\sum_{c\ne0}\chi_2(c)N_{\tau,c}
\right|^2
\le1.
\]

Therefore the *entire* quadratic contribution is
\[
\boxed{
\mathcal Q_{\chi_2}
\le
\frac1{p-1}
=
n^{-2+o(1)}.
}
\tag{1}
\]

So the correct integration conclusion is:

\[
\boxed{
\text{quadratic coherence survives algebraically, but is already scalar-target-safe.}
}
\tag{2}
\]

No graph-voltage projector, B09 replacement, or orientation cancellation is
needed to pay it.

## 1. Why the C08 no-go remains useful

C08's symmetry audit rules out the false identity
\[
c\mapsto-c
\]
under physical record symmetries.

Thus one may **not** justify (1) by saying
\[
\chi_2(c)+\chi_2(-c)=0.
\]

Indeed that cancellation is false.

Equation (1) comes from a different source:
the exact global Mellin normalization and the fact that there is only one
quadratic character.

This distinction matters because the same argument does not pay a
polynomial family of nonquadratic characters.

## 2. Principal and quadratic modes are both separated

The principal product-character mode is already handled separately by
A01's principal/rank-one correction theorem.

Checkpoint 95 adds the nonprincipal quadratic mode to the paid ledger.

Hence every fixed-power excess in the live centered native block may be
assumed to satisfy
\[
\boxed{
\chi\ne1,\qquad
\chi\ne\chi_2,
}
\tag{3}
\]
equivalently
\[
\boxed{
\chi^2\ne1.
}
\tag{4}
\]

This is exactly the branch on which the rooted native-hyperbola
petal-petal kernel is a true Paley/Gauss kernel with complete norm
\[
\sqrt p.
\]

## 3. Consequence for the recent graph-voltage repair

C04 proves that literal graph voltage distinguishes the m=5 reflection
sheet and, together with native product, gives a constant target fibre.

Those theorems remain valuable on their own graph-voltage branch.

But they are **not needed merely to kill the quadratic native character**.
Using them for that purpose would add a genuine additive-frequency
normalization to solve a branch which (1) already pays for free at target
scale.

Thus the current priority should not be

> find another physical label to destroy \(\chi_2\).

It should be

> control the many nonquadratic characters / critical near-saturation
> structure where \(\chi^2\ne1\).

## 4. Interface with the critical-saturation fan

C02's P0-A inverse produces, under near-critical physical pair saturation, a
root-private defect-rainbow fan of
\[
n^{1-o(1)}
\]
petals and related huge fixed-center books.

On a single rooted native-product cell, C01 gives the exact petal kernel
\[
K_\chi(a_i,a_j)
=
\chi^2(a_j-a_i)
\]
up to diagonal units.

Checkpoint 95 says the rank-one case
\[
\chi^2=1
\]
has already been removed from the scalar counterexample.

Therefore every live character on such a rooted cell is in the genuine
Gauss regime.

The remaining difficulty is quantitative/global:
a fan of size at most about
\[
\sqrt p\asymp n
\]
does not automatically gain a fixed power from the complete
\(\sqrt p\)-norm.  The next theorem must exploit the **collection** of
critical fans/books or additional cross-cell structure.

That is the real P0-A obstruction.

## 5. Updated ledger

**PAID**

- principal native product character;
- unique nonprincipal quadratic character;
- false orientation-cancellation shortcut;
- need to invent a graph-voltage repair solely for \(\chi_2\).

**LIVE**

- nonquadratic \(\chi\), hence \(\chi^2\ne1\);
- critical pair saturation / huge fixed-center books;
- cross-cell or multi-fan aggregation beyond the one-fan \(\sqrt p\) bound.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
