# C02 checkpoint — critical saturation yields overwhelmingly outer-disjoint two-neighbor wedges

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED transfer from the physical \(n^4\) critical line to genuine root-private multi-level B04 length-two paths. Scalar eighth remains OPEN.

The near-critical pair graph has two fixed-\(t\) record blocks
\[
\mathcal R_G,\qquad \mathcal R_H,
\]
and endpoint-disjoint live pair count
\[
N=N_{G,H}.
\]

Assume
\[
\boxed{
\frac{N^2}{R_GR_H}\ge n^{4-\varepsilon},
\qquad
R_G=|\mathcal R_G|,
\quad
R_H=|\mathcal R_H|.
}
\tag{1}
\]

Then, for every sufficiently small fixed
\[
\varepsilon<\frac14,
\]
there is a family
\[
\mathcal C\subset\mathcal R_G
\]
of
\[
\boxed{
|\mathcal C|\ge n^{2-\varepsilon-o(1)}
}
\tag{2}
\]
centers such that each \(q\in\mathcal C\) has endpoint-disjoint
\(H\)-neighbor degree
\[
\boxed{
d_H(q)\ge n^{2-2\varepsilon}.
}
\tag{3}
\]

For every such center, all but a power-small fraction of ordered neighbor
pairs
\[
(s,u)\in N_H(q)^2
\]
are endpoint-disjoint from each other.

Consequently each \(q\in\mathcal C\) supports
\[
\boxed{
n^{4-4\varepsilon-o(1)}
}
\tag{4}
\]
outer-disjoint Cartesian wedges
\[
s-q-u,
\]
and C02 checkpoint 22 maps every one of them, with bounded charge and the
original row weight preserved, to a genuine root-private length-two
**multi-level B04 physical path**.

Thus the P0-A critical pair-saturation branch cannot remain a phase-blind
near-\(n^4\) pair cloud: it forces a polynomially enormous family of actual
B04 paths before any boundary-pair pigeonhole.

---

## 1. Near-criticality gives near-maximal average endpoint-disjoint degree

As in the previous stability checkpoint,
\[
N\ge n^{4-\varepsilon}.
\tag{5}
\]

Also
\[
R_G\le n^{2+o(1)}.
\]
Hence the average \(H\)-degree on \(\mathcal R_G\) is
\[
\frac{N}{R_G}
\ge
n^{2-\varepsilon-o(1)}.
\tag{6}
\]

Let
\[
\mathcal C
=
\{q\in\mathcal R_G:
d_H(q)\ge n^{2-2\varepsilon}\}.
\]

The low-degree centers contribute at most
\[
R_G n^{2-2\varepsilon}
\le
n^{4-2\varepsilon+o(1)},
\]
which is lower order than (5).

Therefore
\[
\sum_{q\in\mathcal C}d_H(q)
\ge
n^{4-\varepsilon-o(1)}.
\tag{7}
\]

Since every center has
\[
d_H(q)\le R_H\le n^{2+o(1)},
\]
we obtain
\[
\boxed{
|\mathcal C|
\ge n^{2-\varepsilon-o(1)}.
}
\tag{8}
\]

This proves (2)--(3).

---

## 2. Fixed physical root degree in one fixed-\(t\) record block

Let
\[
\mathcal S\subseteq\mathcal R_H
\]
be any subset.

For a physical root \(x\), let
\[
d_{\mathcal S}(x)
=
\#\{s\in\mathcal S:x\in V(s)\}.
\]

At one fixed nonzero exact level \(t\), fixing \(x\) in one record role and
choosing one additional root freely leaves one prescribed nonzero binary
cubic sum/difference fibre for the last two roots.

Hence
\[
\boxed{
d_{\mathcal R_H}(x)
\le nM^{o(1)}
}
\tag{9}
\]
after summing the four role choices.

Therefore the same bound holds for every subset:
\[
d_{\mathcal S}(x)\le nM^{o(1)}.
\tag{10}
\]

Also
\[
\sum_x d_{\mathcal S}(x)=4|\mathcal S|.
\tag{11}
\]

---

## 3. Outer-overlap pairs inside one neighbor set are sparse

Fix a center
\[
q\in\mathcal C
\]
and put
\[
\mathcal S=N_H(q),
\qquad
D=|\mathcal S|=d_H(q).
\]

Every record in \(\mathcal S\) is already endpoint-disjoint from \(q\).

Count ordered pairs
\[
(s,u)\in\mathcal S^2
\]
with
\[
V(s)\cap V(u)\ne\varnothing.
\]

Using (10)--(11),
\[
\begin{aligned}
\#\{(s,u):V(s)\cap V(u)\ne\varnothing\}
&\le
\sum_x d_{\mathcal S}(x)^2\\
&\le
\left(\max_xd_{\mathcal S}(x)\right)
\sum_xd_{\mathcal S}(x)\\
&\le
\boxed{
4nM^{o(1)}D.
}
\end{aligned}
\tag{12}
\]

The total ordered-pair count is
\[
D^2.
\]

By (3),
\[
D\ge n^{2-2\varepsilon},
\]
so the bad fraction is at most
\[
\boxed{
\frac{4nM^{o(1)}}D
\le
n^{-1+2\varepsilon+o(1)}.
}
\tag{13}
\]

For every fixed
\[
\varepsilon<1/4
\]
this is power-small.

Therefore
\[
\boxed{
\#\{(s,u)\in N_H(q)^2:
s\cap u=\varnothing\}
=
(1-o(1))D^2.
}
\tag{14}
\]

In particular it is
\[
\ge n^{4-4\varepsilon-o(1)}.
\]

---

## 4. Every good wedge is exactly in C02 checkpoint 22's role-switch domain

For a pair counted in (14),
\[
s\cap q=\varnothing,
\qquad
u\cap q=\varnothing,
\qquad
s\cap u=\varnothing.
\tag{15}
\]

Thus
\[
s-q-u
\]
is an **outer-disjoint Cartesian wedge** in the terminology of
\`c02-cartesian-good-wedge-role-switch.md\`.

Checkpoint 22 supplies, after only a fixed finite role choice, a deterministic
cross-record re-pairing to a native B04 path
\[
e_s^{-1}e_u
\]
such that:

- the two B04 edges share exactly one graph root;
- every other physical root on the two edges is distinct;
- both crossed exact levels are nonzero;
- both B04 defects are nonzero;
- the levels are allowed to differ;
- the original center/outer records and row colours remain as external
  Hilbert decoration;
- the exact original wedge weight is unchanged.

Therefore every good wedge in (14) yields a genuine root-private
**multi-level** length-two B04 physical path.

---

## 5. Weighted dyadic mass

Suppose the center block has row scale \(G\) and both neighbor records lie
in the \(H\)-block.

Every original wedge has product weight comparable to
\[
\frac1{G^2H^2}
\]
up to the fixed convention for which record is repeated as center.

Checkpoint 22 keeps this weight exactly as external provenance.

Hence for one high-degree center the good-wedge weighted mass is
\[
\boxed{
M^{-o(1)}
\frac{d_H(q)^2}{G^2H^2}.
}
\tag{16}
\]

Summing over \(\mathcal C\),
\[
\boxed{
\mathcal P_{\rm good}
\ge
M^{-o(1)}
\sum_{q\in\mathcal C}
\frac{d_H(q)^2}{G^2H^2}.
}
\tag{17}
\]

Using (7) and Cauchy,
\[
\sum_{q\in\mathcal C}d_H(q)^2
\ge
\frac{
\left(\sum_{q\in\mathcal C}d_H(q)\right)^2
}{
|\mathcal C|
}
\ge
n^{6-2\varepsilon-o(1)},
\tag{18}
\]
where \(|\mathcal C|\le n^{2+o(1)}\).

Thus
\[
\boxed{
\mathcal P_{\rm good}
\ge
\frac{n^{6-2\varepsilon-o(1)}}{G^2H^2}.
}
\tag{19}
\]

This is a genuine row-normalized multi-level B04 path mass.

---

## 6. Why this materially changes P0-A

The previous critical-line ledger ended at
\[
\rho S_{G,H}GH\asymp n^4
\]
and said that another bounded local fibre theorem cannot improve it.

The present theorem does something different:

\[
\boxed{
\text{near equality at }n^4
\Longrightarrow
\text{enormous genuine root-private B04 path mass}.
}
\]

The transfer uses the **second moment of endpoint-disjoint degrees** and the
fixed-root \(n^{1+o(1)}\) cap; it is a stability inverse, not a pointwise
fibre saving.

So the edge-uniform critical branch is now routed into the nonlinear
multi-level path machinery requested by the main handoff.

---

## 7. Successor

Do not pigeonhole an ordered boundary pair.

On the length-two path family from (17), retain:

- the two exact crossed levels;
- the exact multilevel B04 voltage
  \[
  \mathcal V
  =
  -t_1\frac{r_1}{h_1}
  +
  t_2\frac{r_2}{h_2};
  \]
- the original first-prime / row / B09 phase decorations;
- C02's exact turn code.

The next target is a weighted path-label collision bound:
\[
\sum_\lambda
\mathcal P_\lambda^2
\]
for a genuine non-coboundary label \(\lambda\), preferably the
multilevel voltage together with the physical one-character quotient phase.

A fixed-label collision theorem now acts on a mass of size (19), so it can
produce a strict power saving; no additional \(n^2\) boundary pigeonhole is
allowed.

No global STATUS.md or HANDOFF.md edit is made.
