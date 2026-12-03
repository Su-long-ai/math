# Adversarial verifier — the solved PGL2 Ceva spectrum is normalization-sharp one factor \(n\) above the scalar target

**Audited frontier:** the PGL\(_2(\mathbf F_p)\) involution-class model for the
genuine Ceva label graph and the latest switch-weighted score--Ceva proposal.

**Status:** exponent ledger.  Even in the best collision-pruned label model,
the centered PGL\(_2\) singular value
\[
\lambda_{\rm nt}\le p\asymp n
\]
combined only with the exact score hexagon gives a natural \(n^6\) error
scale.  The private-\(C_4\) target is \(n^5\).

Therefore the common integer base \(h\) and the three genuine switched-level
weights must supply **one full additional factor \(n\)**.  The finite-field
label spectrum alone cannot close the branch.

---

## 1. Score/label decomposition

Write one genuine Ceva configuration as six role-separated chord states with
exact scores
\[
(h,A),\quad
(h+r,B),\quad
(h+s,C),
\]
on the star side and
\[
(r,X),\quad
(s,Y),\quad
(s-r,Z)
\]
on the companion side.

Here \(A,B,C,X,Y,Z\in\mathbf P^1(\mathbf F_p)\) are the physical Cayley
self-labels.

For ordered distinct label triples, identify
\[
(A,B,C)\leftrightarrow g\in G=PGL_2(\mathbf F_p),
\]
\[
(X,Y,Z)\leftrightarrow k\in G.
\]

The Ceva adjacency operator \(\mathcal C\) is regular of degree
\[
p^2
\]
and its centered part satisfies
\[
\boxed{
\|\mathcal C_0\|_{2\to2}\le p.
}
\tag{1}
\]

At the root-scale split prime,
\[
p=n^{1+o(1)}.
\tag{2}
\]

---

## 2. Companion score triples have \(n^4\) natural mass

There are at most
\[
n^2
\]
actual directed physical chord states in one role.

Choose the first two companion states, of exact scores \(r,s\).
Their exact score difference fixes
\[
s-r.
\]

For a fixed nonzero exact cubic score, the binary chord fibre is
\(M^{o(1)}\).  Hence the third companion state has only subpower choices.

Therefore the number of actual companion triples
\[
(r,X),\ (s,Y),\ (s-r,Z)
\]
is at most
\[
\boxed{
M^{o(1)}n^4.
}
\tag{3}
\]

On the collision-pruned support, one may treat the corresponding label-score
incidence vector \(V\) as having unit/subpower cells.  Thus the natural
Hilbert scale is
\[
\boxed{
\|V\|_2\lesssim M^{o(1)}n^2.
}
\tag{4}
\]

This is already the strongest scale obtainable from exact-score
divisor-thinness alone.

---

## 3. The star side has an unavoidable \(n^3\) diagonal scale

Before using switched levels, three star chord states may be chosen
independently:
\[
(h,A),\quad
(h+r,B),\quad
(h+s,C).
\]

There are at most
\[
n^6
\]
ordered physical star triples.

Even under the optimistic clean assumption that the map to the retained
score-difference/label state
\[
(r,s,g)
\]
has only subpower fibres, the corresponding incidence vector \(U\) has
\[
\asymp n^6
\]
unit-scale atoms on a maximally broad family.

Hence its \(L^2\) diagonal floor is
\[
\boxed{
\|U\|_2\asymp n^3
}
\tag{5}
\]
at exponent level.

No finite-field label expander can remove this diagonal contribution.

If score/label fibres are larger, (5) only becomes worse.

---

## 4. Centered PGL2 mixing stops at \(n^6\)

The centered Ceva contribution has the schematic form
\[
\langle U,\mathcal C_0 V\rangle
\]
after retaining the score-difference coordinates.

Using (1), (4), (5),
\[
\begin{aligned}
|\langle U,\mathcal C_0V\rangle|
&\le
\|\mathcal C_0\|\,
\|U\|_2\,
\|V\|_2\\
&\le
M^{o(1)}
\,
n\cdot n^3\cdot n^2.
\end{aligned}
\]

Thus
\[
\boxed{
|\mathrm{Ceva}_{\rm centered}|
\lesssim
M^{o(1)}n^6.
}
\tag{6}
\]

The required private-\(C_4\) code scale is
\[
\boxed{
M^{o(1)}n^5.
}
\tag{7}
\]

So the solved label spectrum is exactly **one factor \(n\) short**.

This is the same exponent gap which repeatedly appears in the physical
positive/signed interfaces: a good local spectral theorem does not pay the
one remaining global base coordinate.

---

## 5. The principal term has the correct density but does not fix the centered error

The Ceva graph has density
\[
{p^2\over |PGL_2(\mathbf F_p)|}
=
p^{-1+o(1)}
=
n^{-1+o(1)}.
\]

Applied to an \(n^6\)-scale broad star family, this is the correct heuristic
\(n^5\) principal scale.

The problem is not the principal mode.

It is precisely the centered error (6).

Therefore another generic finite-field incidence theorem on the same labels
cannot help unless it improves the already-sharp nontrivial singular value
below \(p\), which the explicit representation theory forbids.

The missing power must come from the **integer score side**.

---

## 6. Exact role of the switched levels

The latest main identity writes
\[
\boxed{
t_i=h+\alpha_i,
\qquad i=0,1,2,
}
\tag{8}
\]
where the offsets \(\alpha_i\) are base-free functions of the six edge
states.

Thus the switch weights are the only currently identified data which see
the forgotten common score base \(h\) after the PGL\(_2\) label reduction.

A successful switch-weighted transfer must improve the effective star
Hilbert scale from
\[
n^3
\]
to at most
\[
n^2
\]
on average, or produce an equivalent factor \(n^{-1}\) elsewhere before
(1) is applied.

Schematically the needed theorem is
\[
\boxed{
\text{common-}h\text{ switch-weighted }L^2
\quad\text{gains }n^{-1}
}
\tag{9}
\]
relative to the raw star diagonal.

---

## 7. Three switched weights cannot be charged independently

The verifier fixture
\[
\texttt{adversarial-verifier-c4-equal-switched-levels.md}
\]
gives a fully private/hollow twelve-root pure-cube object with
\[
(t_0,t_1,t_2)
=
(-271360,24353,24353).
\]

So the gain in (9) cannot be justified by multiplying three independent
high-level probabilities.

At least two switched reads may coincide exactly on the clean physical
locus.

The switch-weighted theorem must therefore treat
\[
h\mapsto
W_0(h+\alpha_0)
W_1(h+\alpha_1)
W_2(h+\alpha_2)
\]
as one genuinely joint one-dimensional object, including diagonal
\(\alpha_i=\alpha_j\) strata.

---

## 8. Verifier acceptance gate

A proposed C4 closure now has to exhibit one of the following:

1. an \(L^2\) / additive-energy bound for the common-\(h\) three-shift scalar
   weight gaining a full \(n^{-1}\);
2. an exact transversality theorem showing the centered PGL\(_2\) eigenmodes
   cannot align with the physical \(h\)-fibres;
3. a characteristic-zero carrier which pays every family saturating the
   \(n^3\) star diagonal.

The following are insufficient:

- the already-solved \(PGL_2\) spectrum by itself;
- another count of Cayley label triples;
- treating \(t_0,t_1,t_2\) as independent scalar choices.

**Verifier verdict:** finite-field Ceva is solved; the remaining C4 P0 is
numerically one full \(n\)-saving in the common exact score base.

The scalar theorem remains OPEN.
