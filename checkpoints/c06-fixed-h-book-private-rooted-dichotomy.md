# C06 checkpoint — a high-load fixed-\(H\) book contains a private 3-edge theta or a rooted/copy concentration

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED weighted carrier dichotomy. Scalar eighth remains open.

C01 now has a genuine physical fixed-voltage carrier.  After selecting one
actual modular multi-level voltage
\[
H\in\mathbf F_p,
\]
the high-prefix-load alternative gives one fixed physical crossed B04 edge
\(e_*\) whose total weighted occurrence load is
\[
\Lambda>0.
\]

This checkpoint isolates the geometry of that high-load branch without
assuming uniform cycle weights or injectivity of the original-record
decorations.

After a fixed finite role/orientation split, every word containing \(e_*\)
may be cut at that occurrence.  The complement is a physical path with at
most three crossed B04 edges, joining the same two graph boundary roots and
having one fixed **multi-level path voltage**
\[
H_* = H-\varepsilon_*\zeta(e_*),
\qquad
\zeta(e)=t_e\,\frac{r_e}{h_e}.
\]

For every threshold \(D>0\), one of three things happens:

1. one fixed physical 3-edge prefix itself carries aggregate weight at least
   \(D\);
2. one extra physical root carries prefix weight at least \(D\);
3. there are at least
   \[
   \Lambda/(13D)
   \]
   distinct prefixes which are pairwise root-disjoint outside the two
   required boundary roots.

Thus with \(D=\sqrt{\Lambda}\), any polynomial high-load book produces either
a polynomial fixed-prefix/rooted concentration or a polynomial
common-boundary root-private \(\theta_{3,L}\) on the **true multi-level**
voltage coordinate.

The theorem is deliberately multi-level: it does not identify these prefixes
with A05's same-\(t\) native theta.

---

## 1. Fix one closing-edge role and orientation

Let \(\mathscr C_H(e_*)\) be the fixed-\(H\) closed-word family counted in
the high-load branch, with positive genuine weights \(w(C)\), and suppose
\[
\sum_{C\in\mathscr C_H(e_*)}w(C)\ge\Lambda.
\tag{1}
\]

The physical common-boundary words have at most four crossed-edge roles.
Split the occurrences of \(e_*\) by:

- its position in the ordered four-edge word;
- its traversal orientation.

There are only \(O(1)\) possibilities.  Retaining one class loses only an
absolute constant.  Absorb that constant into \(\Lambda\), and henceforth
assume every word uses the same oriented occurrence
\[
\varepsilon_* e_*.
\]

Cutting the word at this occurrence leaves an oriented physical prefix
\[
P
\]
of length at most three connecting the same ordered graph boundary pair
\[
(s,t).
\]

Because every original closed word has the same true modular voltage \(H\),
\[
\boxed{
\mathcal V_{\rm ml}(P)
=
H-\varepsilon_*\zeta(e_*)
=:H_*
}
\tag{2}
\]
for every prefix.

No Fourier transform is used in (2); this is an exact physical identity.

---

## 2. Aggregate identical physical prefixes before counting

Different original row/code decorations may map to the same ordered physical
crossed-edge prefix.  Do not assume injectivity.

Let \(\mathscr P\) be the set of distinct physical prefixes after the cut and
define their aggregate weights
\[
\boxed{
q(P)
=
\sum_{\substack{C\in\mathscr C_H(e_*)\\
C\setminus e_*=P}}
w(C).
}
\tag{3}
\]

Then
\[
\boxed{
\sum_{P\in\mathscr P}q(P)=\Lambda.
}
\tag{4}
\]

Thus any hidden multiplicity of the original-record-to-crossed-edge map is
kept explicitly in \(q(P)\).

---

## 3. Extra-root loads

Let \(s,t\) be the two graph endpoints forced by the cut.

For a prefix \(P\), let
\[
V^\circ(P)
\]
be the set of all physical roots appearing in its crossed B04 records,
excluding only the two required graph boundary roots \(s,t\).

A three-edge prefix contains at most three four-root B04 records, so
\[
\boxed{|V^\circ(P)|\le12.}
\tag{5}
\]

In particular, companion roots belonging to the fixed edge \(e_*\) are
**not** automatically exempt: if they reappear in many prefixes, that is a
real rooted concentration and is counted below.

For one physical root \(x\notin\{s,t\}\), define
\[
\boxed{
R(x)
=
\sum_{\substack{P\in\mathscr P\\x\in V^\circ(P)}}q(P).
}
\tag{6}
\]

---

## 4. Weighted greedy extraction

Fix \(D>0\).

If
\[
\max_Pq(P)\ge D,
\]
we are in the fixed-prefix copy branch and are done.

Assume instead
\[
q(P)<D
\quad\text{for all }P.
\tag{7}
\]

If
\[
\max_xR(x)\ge D,
\]
we are in the rooted physical concentration branch and are done.

Assume also
\[
R(x)<D
\quad\text{for every }x\notin\{s,t\}.
\tag{8}
\]

Run a greedy algorithm on the remaining distinct physical prefixes:

1. choose one prefix \(P\);
2. retain it;
3. delete \(P\) and every prefix \(Q\) with
   \[
   V^\circ(Q)\cap V^\circ(P)\ne\varnothing;
   \]
4. repeat.

At the step selecting \(P\), the total aggregate weight deleted is at most
\[
q(P)
+
\sum_{x\in V^\circ(P)}R(x).
\]
By (5), (7), and (8),
\[
\boxed{
\text{deleted weight}<13D.
}
\tag{9}
\]

The deleted batches partition the original prefix mass \(\Lambda\).
Therefore if \(L\) prefixes are retained,
\[
\Lambda<13DL,
\]
and hence
\[
\boxed{
L\ge\frac{\Lambda}{13D}.
}
\tag{10}
\]

By construction, the retained prefixes are pairwise root-disjoint outside
the common graph boundary \(\{s,t\}\).

Every retained prefix still satisfies the same physical multi-level voltage
identity (2).

---

## 5. Square-root threshold

Choose
\[
D=\sqrt{\Lambda}.
\]

Then one of the following holds:

### A. fixed physical prefix copy
\[
\boxed{
q(P_*)\ge\sqrt{\Lambda};
}
\tag{11}
\]

### B. fixed extra-root concentration
\[
\boxed{
R(x_*)\ge\sqrt{\Lambda};
}
\tag{12}
\]

### C. root-private common-boundary family
\[
\boxed{
L\ge\frac{\sqrt{\Lambda}}{13}.
}
\tag{13}
\]

On branch C, all prefixes:

- have the same ordered graph boundary;
- have length at most three;
- are pairwise root-disjoint outside that boundary;
- have the same true multi-level voltage \(H_*\).

If the degenerate shorter prefixes carry a polynomial fraction of the mass,
they may be split off as an even more rigid bounded-length book.  Otherwise
a constant fraction of (13) has one common length, and in the generic
four-edge application that length is three.

Thus a polynomial high-load book produces a polynomial
\[
\boxed{\theta_{3,L}}
\]
after only rooted/copy alternatives are removed.

---

## 6. Multi-level graph potential on the private branch

The equal-voltage cohomology argument is purely graph-theoretic and does not
require all edge levels to equal one common \(t\).

For one oriented crossed edge \(e:D\to C\), use the **true local voltage**
\[
\zeta(e)
=
t_e\,\frac{C-D}{h_e}.
\tag{14}
\]

On branch C, define \(G(s)=0\).  Along each internally disjoint prefix, set
\(G(v)\) to the accumulated oriented \(\zeta\)-voltage from \(s\) to \(v\).

Because all prefixes have the same total voltage \(H_*\),
\[
G(t)=H_*
\]
is independent of the arm.  Hence \(G\) is well-defined on the whole
private theta and
\[
\boxed{
\zeta(D\to C)=G(C)-G(D)
}
\tag{15}
\]
on every theta edge.

This is the correct multi-level analogue of C01's native
\(\rho=r/h\) vertex-potential model.

Crucially, however,
\[
\zeta=t_e\,\rho,
\]
and the exact levels \(t_e\) vary from edge to edge.  Therefore one must
**not** import the old same-level Jacobi formula
\[
\alpha=1+\rho^{-1}
\]
unchanged.

Instead,
\[
\boxed{
\alpha
=
1+\frac{h_e}{r_e}
=
1+\frac{t_e}{\zeta(e)}
=
1+\frac{t_e}{G(C)-G(D)}.
}
\tag{16}
\]

Any paired-B09 phase used on this theta must retain the actual edge level (or
the corresponding modular quotient label) together with the potential
difference.

---

## 7. Why this advances the fixed-\(H\) route

The high-load branch previously said only:

> one crossed edge belongs to many fixed-\(H\) closed words.

Equations (11)--(13) replace that with three concrete physical successors.

- **Fixed-prefix copy** attacks the residual multiplicity of the
  original-record \(\to\) crossed-edge map.
- **Rooted concentration** is the exact place to use A05/C03 rooted
  row-load/shared-root or two-center book structure, after checking the
  physical roles.
- **Private \(\theta_3\)** removes replication altogether and upgrades the
  fixed-\(H\) book to the shortest possible common-boundary multi-level
  return carrier.

There is no fourth diffuse high-load mechanism.

---

## 8. Highest-value successor

The private \(\theta_3\) branch now has the exact vertex potential (15) and
the edge relation (16).

The next calculation should use the *actual paired-B09 quotient phase*
\[
\nu=\lambda/\mu
\]
and express it in the variables
\[
(t_e,\ G(C)-G(D),\ \text{one physical endpoint code}).
\]

C01/C05 already prove that fixed source \(+\)(true local voltage
\(\zeta\))+\(\nu\) has \(O(1)\) target fibre across all rows.  The goal is
to determine whether, on a common-boundary \(\theta_3\), the varying exact
levels \(t_e\) give a genuine non-power cycle holonomy or whether an explicit
multi-level identity component survives.

Do not replace \(\zeta=t_er/h\) by the same-level voltage \(r/h\).

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
