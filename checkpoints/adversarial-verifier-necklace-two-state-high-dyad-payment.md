# Adversarial verifier — two-state derivative walks are globally sixth-scale and paid on the high long-necklace dyads

**Audited main:** cross-anchor compression through main \`db6a11bf2d15a63c1866d25e3b60fa5454320375\`, together with the partial-sum scalar-clique refinement on this verifier branch.

**Status:** PROVED paid sector.  On every fixed \(2\ell\)-necklace length, \(\ell\ge3\), the derivative words whose cross-anchor partial sums visit at most two distinct states contribute only
\[
M^{o(1)}n^6
\]
normalized private codes in total.  Hence they are target-scale whenever
\[
(U/n)^{2\ell-2}\ge n^3.
\]
The remaining high-\(U\) heavy-word residual necessarily contains a genuine high-\(R\) triangle on three distinct partial-sum states.

---

## 1. One-state words

For one derivative word put
\[
p_0=0,\qquad
p_i=\sum_{j<i}\delta_j.
\]

If
\[
|\{p_0,\ldots,p_{\ell-1}\}|=1,
\]
then every \(p_i=0\), hence
\[
\delta_i=0
\qquad\forall i.
\]

There is only one such derivative word.

The cross-anchor theorem already gives
\[
N(\boldsymbol 0)\le M^{o(1)}n^4.
\tag{1}
\]

So this sector is smaller than the two-state estimate below.

---

## 2. Two-state words have one numerical parameter

Assume
\[
P(\boldsymbol\delta)
=
\{0,D\},
\qquad
D\ne0.
\]

Then the cyclic partial-sum walk moves only between \(0\) and \(D\).  Therefore every derivative increment belongs to
\[
\{0,D,-D\}.
\]

For fixed \(\ell\) and fixed \(D\), the entire derivative word is determined by one cyclic binary state pattern.  Hence there are only
\[
O_\ell(1)
\]
such words for each numerical value \(D\).

No \((\ell-1)\)-fold support entropy remains.

---

## 3. Fixed two-state word costs \(n^2R_D\)

For a fixed derivative word the cross-anchor roster count is
\[
N(\boldsymbol\delta)
\le
n^2
\sum_s
\prod_i r(s+p_i).
\tag{2}
\]

Since both states \(0,D\) occur, choose indices \(i,j\) with
\[
p_i=0,\qquad p_j=D.
\]

Every other nonzero score fibre satisfies the cubic divisor bound
\[
r(v)\le M^{o(1)}.
\]

Thus
\[
\sum_s\prod_i r(s+p_i)
\le
M^{o(1)}
\sum_s r(s)r(s+D)
=
M^{o(1)}R_D.
\]

Therefore
\[
\boxed{
N(\boldsymbol\delta)
\le
M^{o(1)}n^2R_D.
}
\tag{3}
\]

This uses the original scalar autocorrelation and no surrogate graph degree.

---

## 4. Sum all two-state words

The original scalar weights satisfy
\[
\sum_D R_D
=
\left(\sum_v r(v)\right)^2
\le n^4.
\tag{4}
\]

There are only \(O_\ell(1)\) binary patterns for each \(D\).  Summing (3),
\[
\boxed{
\#\{\text{private codes with at most two partial-sum states}\}
\le
M^{o(1)}n^2\sum_D R_D
\le
M^{o(1)}n^6.
}
\tag{5}
\]

This is a global bound: no derivative menu and no dyadic \(R_D\)-cut is required.

---

## 5. High-dyad payment

Write
\[
d=U/n.
\]

The desired long-necklace code budget is
\[
M^{o(1)}n^3d^{2\ell-2}.
\tag{6}
\]

Equation (5) is already within (6) whenever
\[
n^6
\le
n^3d^{2\ell-2},
\]
i.e.
\[
\boxed{
d^{2\ell-2}\ge n^3.
}
\tag{7}
\]

Equivalently,
\[
\boxed{
U
\ge
n^{1+\frac{3}{2\ell-2}}.
}
\tag{8}
\]

For example:

- \(\ell=3\): \(U\ge n^{7/4}\);
- \(\ell=4\): \(U\ge n^{3/2}\);
- larger fixed \(\ell\): the threshold decreases toward \(n\).

Thus on the genuinely high hard dyads, the entire one-/two-state derivative sector is paid absolutely.

---

## 6. What remains after this deletion

Any surviving derivative word on the high-dyad branch has at least three distinct partial-sum states
\[
0,D,E.
\]

If its multiplicity is \(L\), the partial-sum clique theorem gives
\[
R_D,\quad R_E,\quad R_{D-E}
\ge
M^{-o(1)}L/n^2.
\tag{9}
\]

So every heavy surviving word carries a genuine original-scalar triangle.

With four or more distinct states it carries the corresponding complete high-\(R\) clique.

Therefore the high-\(U\) long-necklace residual can now be stated as:

\[
\boxed{
\text{two-shore high rooted books}
+
\text{hollow turns}
+
\text{heavy derivative words}
+
\text{high-}R\text{ triangles/cliques on cross-anchor states}.
}
\]

This is the correct interface to the private-\(C_4\) six-scalar machinery.

---

## 7. Scope

Equation (5) does not pay the two-state sector on every lower hard dyad.  Below (7), further use of the hard level, rooted books or hollow constraints may still be needed.

Likewise (9) is an inverse statement, not a count of scalar triangles.

What is removed is the possibility that a high-\(U\) counterexample is carried by derivative words which merely shuttle between one or two cross-anchor states.

**Main theorem remains OPEN.**
