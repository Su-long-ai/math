# C01 checkpoint — B03 hypersurface avoidance may retain both path boundaries and the middle anchor

**Status: PROVED boundary/anchor augmented avoidance lemma for three-edge paths.
Scalar eighth remains OPEN.**

C06 already proves that B03's three-edge hypersurface avoidance remains valid
for polynomials depending on the middle graph anchor:
\[
F(X_2,D_1,Q_1,D_2,Q_2).
\]

For the exact-composite Jacobian route one also needs the two graph boundary
roots, because the pullback of the three-edge Jacobian exceptional locus may
depend on the common boundary.

This checkpoint proves that one may use the full seven-variable code
\[
\boxed{
(X_0,X_3,X_2,D_1,Q_1,D_2,Q_2)
}
\tag{1}
\]
without changing the path exponent.

Let
\[
\mathscr F=\{F_1,\ldots,F_S\}
\]
be a pre-supplied menu of nonzero bounded-degree polynomials in the seven
variables, with
\[
\deg F_j\le d=O(1),
\qquad
S\le n^{\gamma-\varepsilon}.
\tag{2}
\]

Then after deleting a subcritical set of source boundary vertices and making
only a subcritical final-step deletion for boundary pairs, the original B03
sequential avoidance applies to every surviving
\[
(X_0,X_3)
\]
slice.

Consequently the root-private three-edge path family may be retained at its
original exponent while imposing
\[
\boxed{
F_j(X_0,X_3,X_2,D_1,Q_1,D_2,Q_2)\ne0
\quad
(1\le j\le S)
}
\tag{3}
\]
on every selected path.

This is the exact quantifier needed to pull the C01 three-edge
exact-composition Jacobian back to the physical B03 code.

---

## 1. A nonzero seven-variable polynomial has only a bounded boundary
degeneracy per source

Fix one nonzero polynomial
\[
F(X_0,X_3,X_2,D_1,Q_1,D_2,Q_2)
\]
of total degree at most \(d\).

Expand it in the five non-boundary variables:
\[
F
=
\sum_{\nu}
f_\nu(X_0,X_3)
X_2^{\nu_0}
D_1^{\nu_1}Q_1^{\nu_2}
D_2^{\nu_3}Q_2^{\nu_4}.
\tag{4}
\]

Because \(F\ne0\), at least one coefficient
\[
f(X_0,X_3):=f_{\nu_*}(X_0,X_3)
\]
is a nonzero bivariate polynomial of degree at most \(d\).

If the full five-variable slice at a boundary pair
\[
(x_0,x_3)
\]
is the zero polynomial, then necessarily
\[
f(x_0,x_3)=0.
\tag{5}
\]

Now expand
\[
f(X_0,X_3)
=
\sum_{m=0}^d a_m(X_0)X_3^m.
\tag{6}
\]

Choose one nonzero coefficient polynomial
\[
a_{m_*}(X_0).
\]

There are at most
\[
\boxed d
\tag{7}
\]
source values \(x_0\) for which
\[
a_{m_*}(x_0)=0.
\]

For every other source value, the one-variable polynomial
\[
f(x_0,X_3)
\]
is nonzero and has at most
\[
\boxed d
\tag{8}
\]
target roots.

Therefore one nonzero seven-variable condition has:

- at most \(d\) completely bad source boundary vertices;
- for every other source, at most \(d\) boundary targets at which the whole
  five-variable code slice can be identically zero.

No finite-field incidence theorem is used.

---

## 2. A menu deletes only a subcritical set of source vertices

For \(S\) polynomials, let
\[
\mathcal X_{\rm src}
\]
be the union of all completely bad source values from (7).

Then
\[
\boxed{
|\mathcal X_{\rm src}|
\le dS
\le n^{\gamma-\varepsilon+o(1)}.
}
\tag{9}
\]

Delete these graph vertices before the B03 path construction.

The physical graph is simple on at most \(n\) graph roots, so this removes
at most
\[
|\mathcal X_{\rm src}|\,n
\le
n^{1+\gamma-\varepsilon+o(1)}
\tag{10}
\]
edges.

The input graph has
\[
E\ge n^{1+\gamma-o(1)},
\]
so (10) is \(o(E)\).  After the usual re-pruning the same extension exponent
\(\gamma\) remains.

---

## 3. Boundary-pair degeneracy costs only \(O(dS)\) choices at the final
extension

Fix a surviving source root \(x_0\).

For each \(F_j\), Section 1 gives at most \(d\) target roots \(x_3\) for which
the full
\[
(X_2,D_1,Q_1,D_2,Q_2)
\]
slice could be identically zero.

Hence the total bad target menu at this source has size
\[
\boxed{
|\mathcal X_{\rm tar}(x_0)|
\le dS.
}
\tag{11}
\]

During the final graph extension of a three-edge path, the current
penultimate graph root has at most one simple graph edge to each prescribed
target root.

Therefore forbidding all targets in (11) removes at most
\[
dS
\le
n^{\gamma-\varepsilon+o(1)}
=
o(n^{\gamma-o(1)})
\tag{12}
\]
candidate final extensions from every surviving prefix.

This is precisely the same scale as the ordinary B03 sequential
hypersurface deletion.

The target set is allowed to depend on the source boundary \(x_0\); no
global boundary pigeonhole is required.

---

## 4. On every surviving boundary pair, apply the C06 anchor theorem

After Sections 2--3, every retained boundary pair
\[
(x_0,x_3)
\]
has the property that for every menu element
\[
F_j(x_0,x_3,X_2,D_1,Q_1,D_2,Q_2)
\]
is a **nonzero** polynomial in the five anchor/code variables.

Its degree remains at most \(d\).

C06's anchor-augmented avoidance theorem now applies verbatim:

1. for each sliced polynomial, only \(O(d)\) middle-anchor values can make
   its four-code slice identically zero;
2. across the menu, those anchor deletions are subcritical;
3. on every surviving anchor, B03's original sequential turn-code avoidance
   removes only
   \[
   O(Sd)n^{o(1)}
   \]
   extensions.

Therefore the retained path count remains
\[
\boxed{
\#\mathcal P_{\rm good}
\ge
n^{1+3\gamma-o(1)}
}
\tag{13}
\]
at the same exponent as before.

Every retained path satisfies (3).

---

## 5. Full boundary/anchor code

Equations (9)--(13) justify treating
\[
\boxed{
(X_0,X_3,X_2,D_1,Q_1,D_2,Q_2)
}
\tag{14}
\]
as one bounded-degree algebraic avoidance state.

The statement is deliberately about **avoidance**, not injectivity.

A fixed seven-variable code may still have whatever bounded residue
branching is supplied by the decoder.  The point is that every nonzero
bounded-degree condition in these variables can be excluded from the large
root-private path family at subcritical cost.

---

## 6. Interface with the three-edge exact-composition Jacobian

C01's three-edge theorem gives a nonzero bounded-degree Jacobian polynomial
\[
\Delta_3(B_1,L_1,B_2,L_2,B_3,L_3)
\]
whose vanishing contains every positive-dimensional fibre of a prescribed
exact three-edge composite germ.

On each finite C06 decoder branch, the six shape coordinates are algebraic
bounded-degree functions of the boundary/anchor/turn state (14).

After clearing the finite decoder algebra, any branch on which
\[
\Delta_3
\]
is not identically zero produces a nonzero bounded-degree condition
\[
F_{\Delta_3}
(X_0,X_3,X_2,D_1,Q_1,D_2,Q_2)=0.
\tag{15}
\]

The theorem above allows (15) to be removed before the path family is used,
even though its coefficients depend on both eventual graph boundaries.

Thus the only remaining decoder issue is exact and discrete:

\[
\boxed{
\text{classify the finite decoder branches on which the pulled-back }
\Delta_3\text{ vanishes identically.}
}
\tag{16}
\]

There is no longer a boundary-quantifier or middle-anchor-quantifier
obstruction.

---

## 7. Successor

For every finite residue decoder branch, compute the pulled-back
three-edge Jacobian condition.

- Nonzero branch pullbacks are removable by this checkpoint.
- An identically-zero pullback is a genuine algebraic exceptional component.

The next classification should use the exact branch equations rather than a
new counting inequality.  Candidate exceptional factors include the already
separated
\[
\alpha_i=0,1,
\]
ramified B04 branches, and exact turn degeneracies; any new factor should be
recorded explicitly and stress-tested against the A08/B08 controls.

No global STATUS.md or HANDOFF.md edit is made.
