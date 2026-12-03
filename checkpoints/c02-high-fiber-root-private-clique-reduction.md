# C02 checkpoint 04 — power excess forces a root-private projected-fiber clique

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED inverse reduction; scalar eighth remains open.

This checkpoint starts from
\`checkpoints/c02-effective-support-tail-reduction.md\`.
It turns a failure of the TAIL estimate into a genuinely root-private
combinatorial carrier.  The point is that small scalar fibers are automatically
paid by the global \(L^1\) budget, while a large bad fiber has too few
same-slice and shared-root conflicts to prevent a polynomial root-disjoint
subfamily.

## 1. Effective-support notation

For one scalar four-sum level \(w\), let
\[
q_w(s)=
\#\{(x_1,x_2,x_3,x_4)\in A^4:
      \sum_i P(x_i)=w,\ \sum_i x_i=s\},
\]
\[
F_w=\sum_s q_w(s),\qquad
D_w=\sum_s q_w(s)^2,\qquad
m_{\rm eff}(w)=\frac{F_w^2}{D_w}.
\]

At the critical scale \(M=n^{2+o(1)}\), the earlier checkpoint reduces C02 to
\[
D(K):=
\sum_{\substack{w:K\le m_{\rm eff}(w)<2K}}D_w
\ll \frac{n^{5+o(1)}}K
\qquad(K\ge n^\sigma),
\quad
\sigma=\frac1{23750}.
\tag{1}
\]

The total positive mass is
\[
\sum_wF_w=n^4.
\tag{2}
\]

## 2. Small scalar fibers already satisfy the TAIL budget

Fix a dyadic \(K\ge n^\sigma\) and a threshold \(B\ge1\).
For fibers in the \(K\)-class with \(F_w\le B\),
\[
D_w=\frac{F_w^2}{m_{\rm eff}(w)}
\le \frac{B}{K}F_w.
\]
Therefore
\[
\boxed{
\sum_{\substack{w:K\le m_{\rm eff}(w)<2K\\F_w\le B}}
D_w
\le
\frac{B\,n^4}{K}.
}
\tag{3}
\]

Taking
\[
B=n^{1+o(1)}
\]
shows that every \(K\)-class consisting only of near-\(n\)-sized scalar
fibers already has the required \(n^{5+o(1)}/K\) bound.

Thus the TAIL problem may be restricted to scalar levels with
\[
\boxed{F_w>n^{1+o(1)}.}
\tag{4}
\]

This reduction uses only positivity and the exact effective-support identity.

## 3. Shared-root degree inside one scalar fiber

We need a uniform local conflict bound.

Fix a scalar level \(w\), one physical root \(r\in A\), and one prescribed
slot of a four-tuple.  Count records on level \(w\) having that slot equal
to \(r\).

Choose one of the other roots freely; there are \(n\) choices.  The remaining
two roots must then satisfy one prescribed binary cubic two-sum equation
\[
P(a)+P(b)=S.
\]
The repository's uniform positive binary cubic two-sum theorem gives
\[
O_{P,\varepsilon}(M^\varepsilon)
\]
ordered solutions uniformly in every attained \(S\).  Hence
\[
\boxed{
\#\{\text{level-}w\text{ records containing a fixed root in a fixed slot}\}
\ll_{P,\varepsilon}M^\varepsilon n.
}
\tag{5}
\]

For a fixed base four-tuple there are four choices of its root and four target
slots.  Therefore the number of level-\(w\) records sharing at least one
physical endpoint with it is
\[
\boxed{
\Delta_{\rm root}(w)
\ll_{P,\varepsilon}M^\varepsilon n.
}
\tag{6}
\]

No first-prime color or row normalization is used here.

## 4. Same-root-sum conflicts are small in a high-effective-support fiber

For every occupied \(s\),
\[
q_w(s)^2\le D_w.
\]
Thus
\[
\max_s q_w(s)
\le \sqrt{D_w}
=\frac{F_w}{\sqrt{m_{\rm eff}(w)}}.
\tag{7}
\]

On the dyadic \(K\)-class,
\[
\boxed{
\Delta_{\rm same\text{-}s}(w)
\le
\frac{F_w}{\sqrt K}.
}
\tag{8}
\]

So the large effective support itself prevents one root-sum slice from
creating a large local conflict.

## 5. A dense endpoint-disjoint/off-diagonal graph

On the \(F_w\) ordered four-tuples of one scalar fiber define the conflict
graph by joining two records if either

1. they share a physical root; or
2. they have the same ordinary root sum \(s\).

By (6) and (8), its maximum degree is
\[
\boxed{
\Delta_{\rm conf}(w)
\ll
M^\varepsilon n+\frac{F_w}{\sqrt K}.
}
\tag{9}
\]

Equivalently, the complementary graph whose edges are precisely
endpoint-disjoint, distinct-\(s\) projected-fiber pairs has minimum degree
\[
F_w-O\!\left(M^\varepsilon n+\frac{F_w}{\sqrt K}\right).
\tag{10}
\]

In particular, once
\[
F_w\gg M^\varepsilon n
\quad\text{and}\quad
K\to\infty,
\]
almost every pair in that scalar fiber is already in the genuine C02
endpoint-disjoint off-diagonal sector.

## 6. Root-private clique extracted greedily

A greedy independent-set bound in the conflict graph gives a set
\(\mathcal Q_w\) of four-tuples such that

- all members lie on the same scalar level \(w\);
- their ordinary sums are pairwise distinct;
- their physical root sets are pairwise disjoint;

and
\[
\boxed{
|\mathcal Q_w|
\gg
\frac{F_w}{
M^\varepsilon n+F_w/\sqrt K+1
}
\gg
\min\!\left(
\sqrt K,\,
\frac{F_w}{M^\varepsilon n}
\right).
}
\tag{11}
\]

Every two distinct members of \(\mathcal Q_w\) therefore form a genuine
endpoint-disjoint projected-fiber off-diagonal collision.  In the desired
relation, \(\mathcal Q_w\) is a clique.

This is stronger than merely finding many endpoint-disjoint pairs: all
physical roots are private across the whole selected family.

## 7. Fixed-power inverse theorem

Assume, for some fixed \(\delta>0\),
\[
E_8^{\rm proj,off}\ge n^{5+\delta}.
\tag{12}
\]

The effective-support checkpoint gives a dyadic
\[
K\ge n^{\sigma+\delta-o(1)}
\tag{13}
\]
whose contribution satisfies
\[
K D(K)\ge n^{5+\delta-o(1)}.
\tag{14}
\]

Set
\[
B=n^{1+\delta/2}.
\]
By (3), all fibers in this class with \(F_w\le B\) contribute at most
\[
K\cdot\frac{Bn^4}{K}
=
n^{5+\delta/2},
\tag{15}
\]
which is negligible relative to (14).  Hence at least one surviving bad
fiber has
\[
\boxed{
F_w>n^{1+\delta/2}.
}
\tag{16}
\]

Apply (11), absorb \(M^\varepsilon=n^{o(1)}\), and use (13):
\[
|\mathcal Q_w|
\ge
n^{\min((\sigma+\delta)/2,\delta/2)-o(1)}
=
\boxed{n^{\delta/2-o(1)}}.
\tag{17}
\]

Therefore:

> **Root-private clique inverse theorem.**  
> Any fixed-power violation \(E_8^{\rm proj,off}\ge n^{5+\delta}\)
> forces one exact scalar level containing
> \(n^{\delta/2-o(1)}\) ordered four-root records whose physical root sets
> are mutually disjoint and whose ordinary root sums are all distinct.

This is a substantially more rigid obstruction than a broad effective
support or a linear matching example.

## 8. Interface to the live A02/B03 machinery

Take one base record from \(\mathcal Q_w\) and pair it with every other member.
This produces a root-private star of
\[
n^{\delta/2-o(1)}
\]
genuine eight-endpoint scalar collisions at one exact scalar level, with
distinct projected root-sum coordinates.

Because the entire selected family is root-disjoint, no shared-root branch
can explain its mass.  After any fixed pairing/orientation convention, the
star can be passed to the signed \(2+2\) block coordinates with only constant
multiplicity.

The next highest-value target is therefore:

> show that a root-private same-level star of polynomial size must either
> realize polynomially many A02 exact transition codes / B03 turn labels,
> or lie in one of the bounded-degree exceptional families already paid by
> the A02 resultant-potential geometry.

This is now the clean carrier on which to test the broad-\(J\),
exact-\(\tau\), A02 and B03 labels.  A future transfer to A01/A05 must retain
the original row weights and first-prime colors; no such weighted transfer is
claimed here.

No scalar-eighth closure is claimed.
