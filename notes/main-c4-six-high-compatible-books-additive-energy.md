# Private \(C_4\): six high scalar edges force six high-compatible rooted books

**Branch:** \`research/main-c4-high-compatible-books-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED coupling reduction. The unrestricted short \(C_4\) count remains OPEN on a scalar popular-difference/additive-energy residual.

This note supplies the coupling explicitly requested by the current main
handoff:

> couple the six-scalar high-\(R\) clique to the six broad rooted proper
> books.

The previous reductions gave these as two parallel facts.  They can be made
the **same fact**.

For a scalar threshold \(V\), retain in each rooted proper book only marks
whose two companion scalar edges are also \(V\)-high.  The standard
\(n^2T^2\) rooted-book pruning remains valid verbatim.  Therefore every
surviving edge of a six-high hollow \(K_4\) may be assumed to have a broad
**high-compatible** rooted book.

Moreover a nonzero cubic scalar has only \(M^{o(1)}\) actual ordered
root-pair lifts.  Summing the rooted-book quadratic count over those lifts
reduces the whole six-high private-\(C_4\) family to the ordinary additive
energy of the high scalar level set.

This is a genuine joint theorem; no neighboring atlas record is read before
the book is defined.

---

## 1. High scalar level set

Write
\[
R_t
\]
for the true positive scalar representation mass at exact nonzero level
\(t\).

Fix a threshold
\[
V>0
\]
and define
\[
\boxed{
\mathcal H_V
=
\{t\ne0:R_t\ge V\}.
}
\tag{1}
\]

No dyadic equality is required in this definition.

On the current switch-closed residual, \(V\) may be taken to be whatever
common lower threshold has already been established for the six pairwise
differences of the high-multiplicity scalar tetrahedron.  In the strongest
minimal-bad subbranch one may set \(V\asymp U\).

---

## 2. Rooted hollow proper book

Fix an actual ordered root pair
\[
(a,b),\qquad a\ne b,
\]
and put
\[
h=P(a)-P(b)\ne0.
\]

Let
\[
\mathcal D^\circ_{a,b}(h)
\]
be the genuine hollow rooted proper book from the existing short-\(C_4\)
reduction: a mark \(q\) belongs to it if there are four additional roots,
all six roots are pairwise distinct, with cubic chord values
\[
q,\qquad q-h,
\]
and the resulting three-position face is genuinely hollow.

Only the integer mark \(q\) is counted.

---

## 3. High-compatible rooted book

Define the **high-compatible** subbook
\[
\boxed{
\mathcal D^{\rm hi}_{a,b}(h;V)
=
\left\{
q\in\mathcal D^\circ_{a,b}(h):
q\in\mathcal H_V,\quad
q-h\in\mathcal H_V
\right\}.
}
\tag{2}
\]

This is prefix-visible from

- the actual anchor root pair \((a,b)\);
- the scalar threshold \(V\);
- and the mark \(q\).

It does not inspect a neighboring \(C_4\) atlas record or choose a menu
after the tetrahedron is known.

---

## 4. Every six-high hollow tetrahedron uses two high-compatible marks on every edge

Take one canonical twelve-score-distinct hollow lift with physical score
positions
\[
v_0,v_1,v_2,v_3.
\]

Fix an oriented edge \(ij\), normalize
\[
v_i=0,\qquad v_j=h.
\]

Let \(k,l\) be the other two physical vertices and put
\[
q_k=v_k-v_i,\qquad q_l=v_l-v_i.
\]

The standard rooted-book argument already gives
\[
q_k,q_l\in\mathcal D^\circ_{a_{ij},b_{ij}}(h).
\tag{3}
\]

Assume now that **all six pairwise scalar differences** of this tetrahedron
belong to \(\mathcal H_V\).

Then
\[
q_k\in\mathcal H_V,
\qquad
q_k-h=v_k-v_j\in\mathcal H_V,
\]
and the same holds for \(q_l\).

Hence
\[
\boxed{
q_k,q_l
\in
\mathcal D^{\rm hi}_{a_{ij},b_{ij}}(h;V).
}
\tag{4}
\]

This holds simultaneously for all six selected actual edge root pairs.

Thus the six-scalar clique and the six rooted books are not independent
pieces of metadata: every actual book mark used by the tetrahedron is itself
a pair of high scalar levels.

---

## 5. The usual \(n^2T^2\) pruning survives unchanged

Fix one ordered root pair \((a,b)\), hence \(h\).

As in the original rooted-book proof, the anchor together with the two
marks
\[
q_k,\ q_l
\]
determines the normalized four physical positions
\[
0,\ h,\ q_k,\ q_l
\]
up to a fixed orientation ambiguity.

The six nonzero physical edge differences are then fixed.  Each has only
\(M^{o(1)}\) actual ordered cubic-chord lifts, so the full canonical hollow
lift has only subpower multiplicity after the normalized positions are
known.

Therefore one anchor with
\[
\left|
\mathcal D^{\rm hi}_{a,b}(h;V)
\right|
\le T
\]
supports at most
\[
M^{o(1)}T^2
\]
six-high canonical hollow lifts.

There are at most \(n(n-1)\) ordered anchors and six edge positions.
Consequently
\[
\boxed{
\#\left\{
\begin{array}{c}
\text{six-high canonical hollow lifts with}\\
\text{some selected edge having }
|\mathcal D^{\rm hi}_{a,b}(h;V)|\le T
\end{array}
\right\}
\le
M^{o(1)}n^2T^2.
}
\tag{5}
\]

At the short-code threshold
\[
T=c\,\frac{U}{\sqrt n},
\tag{6}
\]
the right side is
\[
M^{o(1)}c^2\,nU^2,
\]
exactly the lawful private-\(C_4\) target scale.

Hence on a fixed-power bad six-high core we may assume, simultaneously on
all six actual selected edge pairs,
\[
\boxed{
\left|
\mathcal D^{\rm hi}_{a_{ij},b_{ij}}(v_j-v_i;V)
\right|
>
M^{-o(1)}\frac{U}{\sqrt n}.
}
\tag{7}
\]

This is strictly stronger than the old broad-book statement.

---

## 6. Scalar popular-difference consequence

For a finite scalar set \(H\), put
\[
r_H(h)
=
\#\{q:q\in H,\ q-h\in H\}
=
|H\cap(h+H)|.
\tag{8}
\]

By definition (2),
\[
\mathcal D^{\rm hi}_{a,b}(h;V)
\subset
\mathcal H_V\cap(h+\mathcal H_V).
\]

Therefore
\[
\boxed{
\left|
\mathcal D^{\rm hi}_{a,b}(h;V)
\right|
\le
r_{\mathcal H_V}(h).
}
\tag{9}
\]

Combining (7)--(9), every selected scalar edge in the surviving six-high
core belongs to the popular-difference set
\[
\boxed{
\mathcal P_{V,T}
=
\left\{
h\in\mathcal H_V:
r_{\mathcal H_V}(h)>T
\right\},
\qquad
T=M^{-o(1)}U/\sqrt n.
}
\tag{10}
\]

Thus the residual scalar tetrahedron satisfies
\[
\boxed{
v_j-v_i\in\mathcal P_{V,T}
\quad
\text{for all }0\le i<j\le3.
}
\tag{11}
\]

The four scalar vertices form a \(K_4\) inside the **popular-difference
core of the high scalar set itself**.

This is the promised six-scalar/six-book coupling.

---

## 7. Entire six-high \(C_4\) family is bounded by additive energy of the high-level set

There is a stronger global consequence which does not even require the
lower bound (7).

For one nonzero scalar \(h\), the binary cubic-difference divisor theorem
gives
\[
\boxed{
\#\{(a,b)\in A^2:P(a)-P(b)=h\}
\le
L=M^{o(1)}.
}
\tag{12}
\]

For every such actual anchor,
\[
|\mathcal D^{\rm hi}_{a,b}(h;V)|
\le
r_{\mathcal H_V}(h).
\]

Rooting a six-high hollow tetrahedron at that edge and using its two other
vertices as the two marks gives
\[
\#\{\text{six-high hollow lifts rooted at scalar edge }h\}
\le
L\,r_{\mathcal H_V}(h)^2.
\tag{13}
\]

Sum \(h\).  The additive energy of \(\mathcal H_V\) is
\[
E^+(\mathcal H_V)
=
\sum_h r_{\mathcal H_V}(h)^2.
\tag{14}
\]

Therefore
\[
\boxed{
\#\{\text{canonical hollow lifts whose six scalar edges lie in }
\mathcal H_V\}
\le
M^{o(1)}E^+(\mathcal H_V).
}
\tag{15}
\]

All orientation/lift constants are absorbed in \(M^{o(1)}\).

This is an exact scalar reduction of the six-high private-\(C_4\) residual.

---

## 8. What a bad short branch now forces

If the six-high private-\(C_4\) family exceeds the lawful target
\[
M^{o(1)}nU^2,
\]
then (15) forces
\[
\boxed{
E^+(\mathcal H_V)
\gg
M^{-o(1)}nU^2.
}
\tag{16}
\]

After the pruning (5)--(7), this energy is accompanied by the stronger
pointwise fact that every actual scalar edge used by the bad family has
\[
r_{\mathcal H_V}(h)
>
M^{-o(1)}U/\sqrt n.
\tag{17}
\]

So the remaining obstruction is no longer “six broad rooted books” in an
unstructured sense.  It is:

\[
\boxed{
\text{a high scalar level set with large additive energy and a
six-edge popular-difference }K_4.
}
\tag{18}
\]

---

## 9. Basic ledger for the popular-difference core

From
\[
\sum_h r_{\mathcal H_V}(h)=|\mathcal H_V|^2,
\]
we have
\[
\boxed{
|\mathcal P_{V,T}|
\le
\frac{|\mathcal H_V|^2}{T}.
}
\tag{19}
\]

Also
\[
E^+(\mathcal H_V)
\ge
T^2
\#\{h:r_{\mathcal H_V}(h)>T\}
\]
on any specified subset of popular differences.

The scalar first moment gives
\[
\sum_tR_t
=
M^{o(1)}n^4,
\]
so
\[
\boxed{
|\mathcal H_V|
\le
M^{o(1)}\frac{n^4}{V}.
}
\tag{20}
\]

These elementary estimates do not yet close the critical range, but they
give a fully scalar ledger for the residual.

---

## 10. Exact successor

The next private-\(C_4\) theorem can now forget the six separate rooted
books and attack one of two equivalent scalar objects:

1. **high-level additive energy**
   \[
   E^+(\mathcal H_V);
   \]
2. **popular-difference \(K_4\)**
   \[
   \{0,t_0,t_1,t_2\}
   \quad\text{with all six differences in }\mathcal P_{V,T}.
   \]

A sufficient target is
\[
\boxed{
E^+(\mathcal H_V)
\ll
M^{o(1)}nU^2
}
\tag{21}
\]
in the threshold regime supplied by the switch-closed bad core.

If (21) fails, the failure is a genuine second-order additive inverse
statement about the set of large scalar cubic autocorrelation levels.  One
may then use Balog--Szemerédi type structure, a weighted Fourier inverse, or
a cubic-score-specific restriction theorem on that scalar set.

What is no longer necessary:

- another one-book cap;
- another switch;
- a generic vertex-gradient equation;
- or a curl menu chosen after reading neighboring atlas records.

**Main scalar theorem remains OPEN.**
