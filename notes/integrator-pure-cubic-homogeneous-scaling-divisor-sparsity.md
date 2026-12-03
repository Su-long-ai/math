# Integrator checkpoint — pure-cubic homogeneous row isomorphisms are divisor-sparse at fixed exact level

**Status: PROVED exact characteristic-zero payment for the homogeneous graph lane.**  
This does **not** classify arbitrary elliptic translations/isogenies/correspondences.

Consider the pure cubic
\[
P(x)=x^3
\]
after the standard affine normalization, and fix one nonzero exact record level
\[
h\ne0.
\]

For an exact upper pair score \(S\), the companion lower pair score is
\[
S-h.
\]
Write
\[
\mathcal C_S:\ x^3+y^3=S,
\qquad
\mathcal C_{S-h}:\ x^3+y^3=S-h.
\]

The most obvious \(j=0\) correspondence is the homogeneous plane scaling
\[
(x,y)\longmapsto c(x,y)
\]
or the same map followed by the coordinate swap.

If \(c=a/b\in\mathbf Q^\times\) is in lowest terms and this scaling maps
\(\mathcal C_S\) to \(\mathcal C_{S-h}\), then
\[
\boxed{
\frac{S-h}{S}
=
\left(\frac ab\right)^3.
}
\tag{1}
\]

Equation (1) forces
\[
\boxed{
b^3-a^3\mid h.
}
\tag{2}
\]

Consequently the total number of possible rational homogeneous scaling
ratios, and hence the total number of exact score values \(S\), is
\[
\boxed{|h|^{o(1)}}
\]
uniformly for polynomial-height \(h\).

Thus a polynomial-size synchronized exact-\(h\) book cannot be explained by
many different characteristic-zero homogeneous row scalings.  This pays the
literal lift of the finite-field pure-cubic row-scaling symmetry once the
correspondence has been upgraded to a rational homogeneous graph.

The statement is deliberately narrow: an arbitrary graph of an elliptic
translation or higher-degree isogeny is not assumed to be a coordinate
homothety and is not paid here.

---

## 1. Exact divisibility

Suppose
\[
c=\frac ab,
\qquad
a,b\in\mathbf Z,
\qquad
\gcd(a,b)=1,
\qquad
b\ne0.
\]

Mapping
\[
(x,y)\mapsto (cx,cy)
\]
multiplies the pure-cubic pair score by \(c^3\).  Therefore
\[
S-h=c^3S.
\]
Equivalently
\[
S(b^3-a^3)=hb^3.
\tag{3}
\]

Because
\[
\gcd(a,b)=1,
\]
we have
\[
\gcd(b^3-a^3,b)=1,
\]
hence
\[
\gcd(b^3-a^3,b^3)=1.
\]
From (3),
\[
\boxed{
b^3-a^3\mid h.
}
\]

The coordinate swap does not change \(x^3+y^3\), so the same conclusion
holds for
\[
(x,y)\mapsto c(y,x).
\]

---

## 2. Number of scaling ratios

Put
\[
d=b^3-a^3.
\]
For every admissible ratio,
\[
d\mid h,
\qquad d\ne0.
\]

Fix one divisor \(d\) of \(h\).  Factor
\[
d=(b-a)(b^2+ab+a^2).
\tag{4}
\]

Let
\[
r=b-a.
\]
Then
\[
r\mid d
\]
and
\[
a=b-r.
\]
Substitute into the second factor:
\[
b^2+b(b-r)+(b-r)^2
=
3b^2-3br+r^2
=
d/r.
\tag{5}
\]

For fixed \((d,r)\), equation (5) is quadratic in \(b\), hence has at most
two integer solutions.

Therefore
\[
\#\{(a,b):\gcd(a,b)=1,\ b^3-a^3=d\}
\le
2\tau(|d|).
\tag{6}
\]

Summing over signed divisors \(d\mid h\),
\[
\#\{a/b:\ b^3-a^3\mid h\}
\ll
\sum_{d\mid h}\tau(|d|)
\ll
\tau_3(|h|).
\tag{7}
\]

For \(|h|\le M^{O(1)}\),
\[
\tau_3(|h|)=M^{o(1)}.
\]

Hence there are only
\[
\boxed{M^{o(1)}}
\]
rational homogeneous scaling ratios.

---

## 3. Exact score is then determined

Once \((a,b)\) is fixed, (3) determines
\[
\boxed{
S=\frac{hb^3}{b^3-a^3}.
}
\tag{8}
\]

Thus the exact upper score also belongs to an \(M^{o(1)}\)-sized menu.

For every fixed nonzero exact pair score \(S\), the integer equation
\[
x^3+y^3=S
\]
has only \(M^{o(1)}\) ordered physical solutions by the standard factorization
\[
(x+y)(x^2-xy+y^2)=S
\]
and divisor/Eisenstein-norm bounds.

Therefore the entire characteristic-zero homogeneous graph lane contributes
only subpower many physical pair states per exact \(h\), before any
root-private or row restriction.

---

## 4. Relation to the finite-field pure-cubic exception

Modulo a retained prime
\[
p\equiv2\pmod3,
\]
the cube map on \(\mathbf F_p^\times\) is bijective.  Consequently every two
nonzero residue rows
\[
x^3+y^3=\Lambda_1,
\qquad
x^3+y^3=\Lambda_2
\]
are related by a unique residue scaling
\[
c_p^3=\Lambda_2/\Lambda_1.
\]

This explains why finite-field \(j\)-invariant/isogeny sparsity completely
fails when \(\kappa=0\).

The present theorem shows that the failure is much smaller after an **exact
integer lift** is supplied: a rational homogeneous scaling compatible with
one fixed literal difference \(h\) has only divisor-subpower possibilities.

Thus the finite-field scaling symmetry is not by itself a physical
polynomial-size exact-\(h\) extremizer.

---

## 5. Scope correction

This theorem does **not** prove that every graph-type isomorphism between
\(\mathcal C_S\) and \(\mathcal C_{S-h}\) is a coordinate homothety.

After choosing origins, isomorphisms of genus-one curves may be composed with
translations, and higher-degree isogenies are also possible.  Moreover a
general correspondence in
\[
\mathcal C_S\times\mathcal C_{S-h}
\]
need not be a graph at all.

Therefore the correct conclusion is only:

\[
\boxed{
\text{pure-cubic homogeneous plane-scaling lane is paid.}
}
\]

The remaining pure-cubic inverse must show either that the physical
synchronized correspondence is forced into this homogeneous graph class, or
classify the genuinely elliptic translation/isogeny/correspondence lanes.

No scalar-eighth closure is claimed.
