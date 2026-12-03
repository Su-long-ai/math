# C06 checkpoint — B03 hypersurface avoidance extends uniformly to the middle graph anchor

**Issue:** #27  
**Branch:** \`research/c06-counterexample-stress\`  
**Status:** PROVED anchor-augmented avoidance theorem. Scalar eighth remains open.

B03 checkpoint 03 proves hypersurface avoidance for a pre-supplied menu of
bounded-degree polynomials in the four internal turn coordinates
\[
(D_1,Q_1,D_2,Q_2),
\]
working separately at each fixed middle graph anchor.

For the common-boundary theta / return-germ interface, different arms have
different internal graph roots by design.  Therefore one must not
pigeonhole to a common middle anchor.

This checkpoint proves that such a pigeonhole is unnecessary.

One may allow every forbidden polynomial to depend algebraically on the
middle graph anchor itself:
\[
\boxed{
F(X_2,D_1,Q_1,D_2,Q_2).
}
\]

After deleting only a subcritical set of anchor vertices whose entire
four-code slice is exceptional, the original B03 sequential avoidance
applies uniformly.

This turns the middle anchor into a legitimate fifth algebraic code
coordinate.

---

## 1. Input

Work in the A05 properized exact-selector graph used by B03.

Its simple physical graph has
\[
E\ge n^{1+\gamma-o(1)}
\tag{1}
\]
edges for fixed \(\gamma>0\).

The B03 root-private extension hypotheses apply: after the standard
low-degree pruning, every step used in the three-edge path construction has
\[
n^{\gamma-o(1)}
\]
available physical extensions after deleting any subpower local conflict
palette.

Let
\[
\mathscr F=\{F_1,\ldots,F_S\}
\]
be nonzero polynomials
\[
F_j\in
\mathbf F_p[X,D_1,Q_1,D_2,Q_2]
\]
of total degree at most a fixed \(d=O(1)\), with
\[
S\le n^{\gamma-\varepsilon}
\tag{2}
\]
for fixed \(\varepsilon>0\).

The target is to retain the B03-size path family while imposing
\[
F_j(X_2,D_1,Q_1,D_2,Q_2)\ne0
\]
for every retained path and every \(j\).

---

## 2. Only \(O(d)\) anchors can make one polynomial identically zero in the four-code variables

Fix one nonzero
\[
F(X,D_1,Q_1,D_2,Q_2).
\]

Expand it in the four code variables:
\[
F
=
\sum_{\nu}
f_\nu(X)
D_1^{\nu_1}Q_1^{\nu_2}
D_2^{\nu_3}Q_2^{\nu_4}.
\tag{3}
\]

Because \(F\ne0\), at least one coefficient polynomial
\[
f_{\nu_0}(X)
\]
is nonzero.

If the anchor slice
\[
F(x,\cdot,\cdot,\cdot,\cdot)
\]
is the zero polynomial, then in particular
\[
f_{\nu_0}(x)=0.
\]

Since
\[
\deg f_{\nu_0}\le d,
\]
there are at most
\[
\boxed{d}
\tag{4}
\]
such anchor values \(x\).

Thus one bounded-degree five-variable condition has only an absolute-size
menu of completely exceptional middle anchors.

---

## 3. A whole menu removes only a subcritical number of graph vertices

For the menu \(\mathscr F\), let
\[
\mathcal X_{\rm bad}
=
\{x:
F_j(x,\cdot)\equiv0
\text{ for at least one }j\}.
\]

By (4),
\[
\boxed{
|\mathcal X_{\rm bad}|
\le dS
\le
n^{\gamma-\varepsilon+o(1)}.
}
\tag{5}
\]

Delete these physical graph vertices before running the B03 path extraction.

The A05 graph is simple on at most \(n\) graph vertices, so one deleted
vertex removes at most \(n\) edges.  Hence the total edge loss is
\[
\le
|\mathcal X_{\rm bad}|\,n
\le
n^{1+\gamma-\varepsilon+o(1)}
=
o(E).
\tag{6}
\]

Therefore after deletion and the standard degree re-pruning, one still has
\[
\boxed{
E'=n^{1+\gamma-o(1)}
}
\tag{7}
\]
edges and the same extension exponent \(\gamma\).

This is the key point: no path-count pigeonhole over the middle anchor is
needed.

---

## 4. Apply B03 checkpoint 03 on every surviving anchor slice

For a surviving middle anchor
\[
X_2=x\notin\mathcal X_{\rm bad},
\]
every sliced polynomial
\[
F_{j,x}(D_1,Q_1,D_2,Q_2)
:=
F_j(x,D_1,Q_1,D_2,Q_2)
\tag{8}
\]
is nonzero and has degree at most \(d\).

Thus the entire menu
\[
\{F_{j,x}:1\le j\le S\}
\]
satisfies the hypotheses of B03 Theorem 2 uniformly in \(x\).

Run its sequential first-turn / second-turn avoidance at every surviving
middle anchor.

The forbidden endpoint cost remains
\[
O(Sd)n^{o(1)}
=
o(n^\gamma)
\]
at each extension.

Therefore the original root-private path count survives:
\[
\boxed{
\#\mathcal P_{\rm good}
\ge
n^{1+3\gamma-o(1)}.
}
\tag{9}
\]

Every retained path satisfies simultaneously
\[
\boxed{
F_j(X_2,D_1,Q_1,D_2,Q_2)\ne0
\quad
(1\le j\le S).
}
\tag{10}
\]

---

## 5. Anchor-augmented code

Equations (5)--(10) justify treating
\[
\boxed{
(X_2,D_1,Q_1,D_2,Q_2)
}
\tag{11}
\]
as one algebraic avoidance code for the three-edge path family.

This does **not** mean that one fixed augmented code has small global
multiplicity.  It means:

> every bounded-degree level condition in these five variables may be
> excluded from the large physical path family, unless it is a genuine
> algebraic identity on the physical code variety.

That is exactly the quantifier needed for a return-germ nonconstancy test.

---

## 6. Interface with the C06 108-branch decoding theorem

C06 previously proved that after fixing the graph boundary
\[
(X_1,X_4),
\]
the augmented code
\[
(X_2,D_1,Q_1,D_2,Q_2)
\]
determines the entire length-three path modulo \(p\) up to at most
\[
108
\]
residue realizations.

Therefore on a **common-boundary length-three path family**, every
fixed-order B04 return-germ coefficient is an algebraic function of the
five-variable augmented code with uniformly bounded branching.

A prescribed return-germ level can consequently be pushed down by a bounded
degree norm/resultant to a polynomial
\[
F(X_2,D_1,Q_1,D_2,Q_2)=0.
\]

If that polynomial is nonzero, the anchor-augmented avoidance theorem removes
any pre-supplied
\[
n^{\gamma-\varepsilon}
\]
menu of such return-germ levels while preserving the full path exponent.

This is a genuine mechanism for forcing path-germ dispersion across
**different** middle anchors.

---

## 7. Scope: why this is not yet the A05-theta closure

A05's polynomial-arm theta has fixed arm length \(k\) chosen with
\[
1/k<\gamma.
\]
For small \(\gamma\), one cannot take \(k=3\).

The theorem above therefore closes the anchor issue for three-edge paths,
but a length-\(k\) theta arm still contains outer segments not encoded by one
four-turn block.

One must either:

1. extend the decoding/avoidance statement to a bounded long turn vector for
   fixed \(k\); or
2. prove a telescoping/common-boundary identity reducing one arm return
   coefficient to a bounded number of consecutive three-edge augmented
   codes.

The middle-anchor variation itself is no longer an obstruction.

---

## 8. Highest-value successor

Read B03 checkpoint 04's long-path exact turn vector and determine whether a
fixed-length \(k\) arm with common graph boundary is algebraic over:

- its \(k-1\) exact turn codes;
- one internal graph anchor;
- the common exact level.

If yes, because \(k\) is fixed, the same finite-branch + anchor-augmented
avoidance argument extends to the actual A05 theta arms.

If not, isolate the first genuinely free outer companion coordinate.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
