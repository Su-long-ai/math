# C04 checkpoint 09 — two-axis replication norm for one canonical full label

**Status.** PROVED by combining two independent fibre theorems:
- C01 checkpoint 11: fixed compressed cross-anchor and one canonical single full label have at most two first-side transitions across **all** exact carries;
- C04 checkpoint 07: fixed exact carry and one canonical single full label on the off-diagonal-capable branch have \(M^{o(1)}\) physical transitions across **all** anchors.

The consequence is a genuine \(\ell^2\) operator bound for exact-carry replication **inside one deterministic full label**. This is stronger than either one-sided count separately and does not use the retracted canonical pair-code state.

## 1. Fixed label incidence graph

Fix:
- a good first prime \(p\);
- one deterministic canonical single full label
  \[
  \ell=(a,U,V);
  \]
- the live branch
  \[
  a\ne1,\qquad U\ne0.
  \]

For a physical transition
\[
r=(x,y,z,w)
\]
carrying \(\ell\), define its C01 compressed cross-anchor
\[
c(r)=(y,z)
\]
and exact carry
\[
t(r)=P(x)-P(y)-P(z)+P(w).
\]

Build the bipartite **record multigraph**
\[
\mathcal G_\ell
\subset
\mathcal C\times\mathcal T
\]
whose edges are the actual physical records \(r\), joining
\[
c(r)\longleftrightarrow t(r).
\]

No ambient solutions are inserted: every edge is one genuine physical transition.

## 2. Anchor-side degree is at most two

C01 checkpoint 11 proves that, for fixed
\[
(y,z,a,U,V)
\]
with \(a\ne1\), the first lift gives the exact affine line
\[
x=c-aw
\]
and the second-lift equation is a genuine quadratic in \(w\), with leading coefficient
\[
A(1-a^3)\ne0
\]
as an integer.

Therefore, **without fixing \(t\)**,
\[
\boxed{
\deg_{\mathcal G_\ell}(c)\le2.
}
\tag{1}
\]

This is an all-carry theorem.

## 3. Carry-side degree is divisor-thin

C04 checkpoint 07 fixes
\[
(p,t,a,U,V)
\]
with \(U\ne0\) and reduces the physical roots to the positive-definite norm
\[
Y^2+3X^2=N_\ell(t).
\]
The representation count is divisor-thin:
\[
\boxed{
\deg_{\mathcal G_\ell}(t)\le D,
\qquad
D=M^{o(1)}.
}
\tag{2}
\]

This bound is global across physical anchors.

## 4. Schur norm of the replication matrix

Let
\[
A_\ell(c,t)
=
\#\{r:
c(r)=c,\ t(r)=t,\ \sigma(r)=\ell\}.
\]
Then
\[
\sup_c\sum_t A_\ell(c,t)\le2,
\tag{3}
\]
and
\[
\sup_t\sum_c A_\ell(c,t)\le D.
\tag{4}
\]

For a nonnegative matrix, the Schur bound gives
\[
\boxed{
\|A_\ell\|_{\ell^2(\mathcal T)\to\ell^2(\mathcal C)}
\le
\sqrt{2D}
=
M^{o(1)}.
}
\tag{5}
\]

The same conclusion holds after arbitrary deletions of records and after multiplying each retained edge by a complex scalar of modulus at most one.

Thus an exact-carry direct sum **inside one fixed canonical full label** does not create a power-size incidence replication norm.

## 5. Weighted version

Suppose each physical transition also carries a nonnegative factor
\[
\omega_r
\]
coming from the genuine C01/A01 row normalization and root coefficient, and assume
\[
|\omega_r|\le W_r
\]
with the row factors kept inside the vector entries rather than absorbed into the graph.

For arbitrary input \(f(t)\),
\[
(T_\ell f)(c)
=
\sum_{r:\,\sigma(r)=\ell,\ c(r)=c}
\omega_r f(t(r)).
\]

If the edge multipliers are normalized by their pointwise envelope,
the graph part of the operator contributes only the factor
\[
M^{o(1)}
\]
from (5). In particular, there is no additional \(n\)-power merely from duplicating one endpoint state over many exact carries **while the full label \(\ell\) is retained**.

This is the correct setting in which exact \(t\) can be a Hilbert/direct-sum coordinate: not globally on an unlabeled endpoint state, but after the deterministic full label has absorbed the all-\(t\) replication.

## 6. Why this does not close the whole fan

Every physical transition has one canonical label, so the edge sets
\[
E(\mathcal G_\ell)
\]
partition the physical transitions.

However a later quadratic/Gram comparison can still couple **different**
labels. Direct-summing the operators \(A_\ell\) is free only while the
label remains an explicit Hilbert coordinate; collapsing the label and
forming cross-\(\ell\) coherent sums can reintroduce the missing power.

Checkpoint 08 identifies exactly those cross-label lanes:
- different slopes / phases;
- same slope but different first lifts \(U\);
- same first line but different second lifts \(V\).

Hence (5) pays the all-carry replication **within** one full label, while the missing global factor can only come from coherence **between** distinct labels.

## 7. Relation to C01's current global frontier

C01's newest rank-one anti-diagonal refactor pays the local fixed-compressed-endpoint fan and leaves the one-transition energy
\[
\mathcal E
=
\sum_{(U,V)\ {\rm retained}}
\frac{|B(U)|^2}{N_{g(U,V)}^2},
\]
one factor \(n\) above target after a positive row sum.

Checkpoint 09 says that re-expanding this energy in exact carries **within a fixed canonical full label** cannot be the source of that factor: the anchor/carry replication norm is subpower.

Therefore the remaining \(n\)-loss is necessarily a cross-label phenomenon. This independently supports C01's conclusion that the next useful estimate must retain:
- genuine first-prime / row color;
- cofactor phase;
- or integer lift frequency
before the positive collapse.

## 8. Impact

\[
\boxed{
\text{fixed full label}
\quad\Longrightarrow\quad
\text{all-carry / all-anchor replication norm }M^{o(1)}.
}
\]

This is a genuine two-axis operator theorem, not a pointwise fibre restatement.

**NEXT.** Use checkpoint 08 to study the cross-label Gram:
1. phase-separated labels;
2. first-lift-separated labels;
3. second-lift-separated labels.

The within-label diagonal is now paid both pointwise and as an all-carry replication operator.
