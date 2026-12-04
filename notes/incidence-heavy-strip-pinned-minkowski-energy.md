# Pinned Minkowski-distance energy gives a \(K^{-2/3}\) rooted gain on every heavy strip

**Branch:** \`research/incidence-closure-no-prime-menu\`  
**Status:** imported/adapted a published finite-field pinned-distance theorem to the genuine \(p\)-potential points. This strengthens the elementary hyperbola KST broadness to a rooted collision-energy estimate. The unrestricted scalar eighth remains **OPEN**.

Let
\[
\mathcal B=\{R_j:1\le j\le K\}
\]
be one root-private synchronized heavy strip on the durable two-native CRT
carrier, after the paid \(p\)-active score-zero branch has been removed.

As in
\`incidence-heavy-strip-exact-switch-code-and-p-transversality.md\`,
attach the physical potential point
\[
P_j=(A_j,B_j)\in\mathbf F_p^2,
\]
where
\[
A_j=3(x_{ij}^2+w_{ij}^2),
\qquad
B_j=3(x_{i'j}^2+w_{i'j}^2).
\]
For an ordered pair of leaves,
\[
W_{jk}
=
-(A_k-A_j)(B_k-B_j).
\tag{1}
\]

The exact cubic identity already proved on this branch implies that the map
\[
R_j\mapsto P_j
\]
has \(O(1)\) physical multiplicity, and each coordinate projection
\[
P_j\mapsto A_j,\qquad P_j\mapsto B_j
\]
also has \(O(1)\) multiplicity.

The elementary translated-hyperbola argument gave only
\[
|\{W_{jk}\}|\gg K^{1/2}.
\]
A published pinned-distance theorem upgrades this to a genuine rooted
\(\ell^2\) saving.

## 1. External theorem

Murphy--Petridis--Pham--Rudnev--Stevens,
[On the pinned distances problem in positive characteristic](https://arxiv.org/abs/2003.00510),
prove the following two facts relevant here.

For a finite set \(E\subset F^2\) over a field of characteristic \(p>0\),
with
\[
|E|\le p^{4/3},
\]
unless \(E\) is contained in one isotropic line,
\[
\Delta_{\rm pin}(E)\gg |E|^{2/3}.
\tag{2}
\]

More importantly, their Theorem 4 gives for the standard quadratic distance
the nondegenerate isosceles-triangle bound
\[
\boxed{
T^*(E)\ll |E|^{7/3}
}
\tag{3}
\]
whenever
\[
|E|<\operatorname{char}(F)^{4/3}.
\]
The latter form is valid over a general field of positive characteristic,
not only over a prime field.

We use (3), since it yields an averaged rooted collision bound rather than
only one good pin.

## 2. Convert the hyperbolic product to the standard quadratic form

Pass from \(\mathbf F_p\) to
\[
F=\mathbf F_{p^2}
\]
and choose
\[
\iota\in F,\qquad \iota^2=-1.
\]

Define the invertible \(F\)-linear map
\[
T(A,B)
=
\left(
\frac{A+B}{2},
\frac{A-B}{2\iota}
\right).
\tag{4}
\]

For two points \(P=(A,B)\), \(P'=(A',B')\),
\[
\begin{aligned}
\|T(P)-T(P')\|^2
&=
\left(\frac{\Delta A+\Delta B}{2}\right)^2
+
\left(\frac{\Delta A-\Delta B}{2\iota}\right)^2\\
&=
\boxed{\Delta A\,\Delta B}.
\end{aligned}
\tag{5}
\]

Therefore the standard quadratic distance of the transformed potential
points is exactly
\[
-W_{jk}.
\tag{6}
\]

The transformed set still has size comparable to \(K\), after choosing one
representative from each bounded physical multiplicity class.

Since one heavy strip has at most one leaf per selected \(q\)-column,
\[
K\ll p
\]
on the root-scale dyad, hence certainly
\[
K<p^{4/3}
\]
for large \(p\). Thus the characteristic condition in (3) is automatic.

## 3. Isotropic degeneracies are physically sparse

For the product quadratic form
\[
Q(A,B)=AB,
\]
an isotropic difference satisfies
\[
(A_k-A_\ell)(B_k-B_\ell)=0.
\]

Hence either
\[
A_k=A_\ell
\quad\text{or}\quad
B_k=B_\ell.
\]

Each coordinate fibre on the selected physical strip has \(O(1)\)
multiplicity. Therefore there are only
\[
O(K)
\tag{7}
\]
ordered distinct leaf pairs with isotropic difference.

After the linear transformation (4), these are exactly the pairs whose
standard quadratic distance is zero.

Similarly, the potential point set cannot be contained in a single
isotropic affine line once \(K\) is polynomially large: an isotropic line
for \(AB\) is \(A=\)constant or \(B=\)constant, while each such coordinate
fibre contains only \(O(1)\) leaves.

Thus neither the exceptional branch of (2) nor a large degenerate part of
(3) is available.

## 4. Rooted \(W\)-collision energy

For one leaf \(j\) and one value \(w\in\mathbf F_p\), put
\[
r_j(w)
=
\#\{k\ne j:W_{jk}=w\}.
\tag{8}
\]

The rooted collision energy is
\[
\mathcal E_W
=
\sum_j\sum_w r_j(w)^2.
\tag{9}
\]

Expanding (9), \(\mathcal E_W\) counts triples
\[
(j,k,\ell)
\]
such that
\[
W_{jk}=W_{j\ell}.
\tag{10}
\]

If
\[
P_k-P_\ell
\]
is nonisotropic and \(k\ne\ell\), then after (4) this is exactly one
nondegenerate isosceles triangle in the sense of the external theorem.

The diagonal \(k=\ell\) contributes only
\[
O(K^2).
\]
By (7), isotropic target pairs \((k,\ell)\) number \(O(K)\); even allowing
all \(K\) choices of the pin \(j\), their contribution is
\[
O(K^2).
\]

The bounded leaf-to-potential multiplicity only changes the external
triangle count by an absolute factor.

Therefore (3) gives
\[
\boxed{
\mathcal E_W
\ll
K^{7/3}+K^2
\ll
K^{7/3}.
}
\tag{11}
\]

On the actual dyadic reciprocal-row weights this becomes
\[
\boxed{
\mathcal E_W^{\rm wt}
\ll
K^{7/3+o(1)}
}
\tag{12}
\]
after normalizing by one typical pair-weight scale; all leaf weights in the
retained \(N_g\asymp G\) class are comparable within a subpower factor.

No new character or projector is inserted.

## 5. Many pins have \(K^{2/3}\) distinct \(W\)-values

For each pin,
\[
\sum_w r_j(w)=K-1.
\]
By Cauchy,
\[
(K-1)^2
\le
|\operatorname{supp}r_j|
\sum_w r_j(w)^2.
\tag{13}
\]

From (11), the average rooted energy is
\[
\frac1K\sum_j\sum_w r_j(w)^2
\ll
K^{4/3}.
\tag{14}
\]

Hence at least a fixed positive fraction of the pins satisfy
\[
\sum_w r_j(w)^2
\ll
K^{4/3},
\]
and for every such pin,
\[
\boxed{
|\{W_{jk}:k\ne j\}|
\gg
K^{2/3}.
}
\tag{15}
\]

This is stronger than the previous global
\[
K^{1/2}
\]
support lower bound.

Equivalently, the rooted aggregation map
\[
(j,k)\mapsto(j,W_{jk})
\]
has effective support at least
\[
\boxed{
K^{5/3}
}
\tag{16}
\]
at the positive \(\ell^2\) scale.

## 6. Relation to the current \(q\)-native code

For a fixed pin \(j\), the \(q\)-switching increment
\[
\tau_{jk}\bmod q
\]
is actually injective in \(k\), because distinct target leaves lie in
distinct \(q\)-columns.

Thus a good pin from (15) simultaneously has

- \(K-1\) distinct \(q\)-increments;
- \(\gg K^{2/3}\) distinct nonzero \(p\)-centered products.

This does not imply a product lower bound for the joint support
\[
(\tau\bmod q,W\bmod p),
\]
because the two coordinates may be correlated. But it proves that any such
correlation must coexist with strong rooted \(p\)-distance delocalization.

## 7. Consequence for the synchronized two-port frontier

The current heavy-strip obstruction is not merely “broad” in a qualitative
sense.

It satisfies the quantitative rooted strictness
\[
\boxed{
\sum_{j,w}r_j(w)^2
\ll
K^{7/3+o(1)}
}
\tag{17}
\]
instead of the support-only critical scale
\[
K^3.
\]

Thus the \(p\)-side physical centered product already contributes a fixed
power \(K^{-2/3}\) in rooted collision energy **before** any signed spectral
upper is invoked.

The remaining task is to transport this legitimate rooted gain through the
same synchronized four-record / common-boundary construction without
turning the \(p\)-label into a post-hoc projector. In particular, one should
test whether the existing true native split-product character or the
fixed-character/shift angular book can retain the \(K^{-2/3}\) collision
gain inside the complete two-port theta reservoir.

This is now a sharper target than another local fibre estimate.

**Main scalar eighth remains OPEN.**
