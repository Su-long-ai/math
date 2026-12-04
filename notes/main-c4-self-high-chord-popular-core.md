# Private \(C_4\): the true residual is the self-high chord set

**Branch:** \`research/main-c4-high-compatible-books-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED sharper scalar normal form and exact moment barriers. Main scalar theorem remains OPEN.

This strengthens both

- \`main-c4-six-high-compatible-books-additive-energy.md\`, and
- \`main-c4-high-level-energy-sixteenth-moment.md\`.

A high-compatible rooted-book mark \(q\) is not an arbitrary high scalar
level.  By definition it is itself an **actual two-root cubic chord score**,
and so is \(q-h\).

Therefore the correct scalar residual is the intersection
\[
\boxed{
\mathcal K_V
=
\{q\ne0:r(q)>0,\ R_q\ge V\},
}
\]
where \(r(q)\) is the genuine two-root chord multiplicity.

Every six-high private \(C_4\) uses only differences in \(\mathcal K_V\), and
every broad high-compatible book is a popular-translation book inside
\(\mathcal K_V\).

This gives three complementary global bounds for the residual energy.  At
the critical height \(M\asymp n^2\), \(V\asymp U\asymp n^2\), all three
meet the same \(n^6\) scale, while the private-\(C_4\) target is \(n^5\).
Thus the remaining problem is now seen to require **one genuine extra factor
\(n^{-1}\)** from the six-edge compatibility / raw-curl / physical-root
geometry.  Scalar moment technology alone is normalization-sharp at the
top scale.

---

## 1. Chord and scalar autocorrelations

Let
\[
f(s)
\]
be the bounded-multiplicity score function of \(S=P(A)\), with
\[
\sum_s f(s)=n
\]
up to the standard subpower convention.

Define
\[
\boxed{
r(q)=\sum_s f(s)f(s-q).
}
\tag{1}
\]

For every nonzero \(q\),
\[
\boxed{
r(q)\le L=M^{o(1)}
}
\tag{2}
\]
by the binary cubic-difference divisor theorem.

The scalar four-root level count is
\[
\boxed{
R_t
=
\sum_q r(q)r(q-t).
}
\tag{3}
\]

With
\[
F(\alpha)=\sum_{a\in A}e(\alpha P(a)),
\]
we have
\[
\widehat r=|F|^2,
\qquad
\widehat R=|F|^4.
\tag{4}
\]

---

## 2. Self-high chord set

For a scalar threshold \(V\), define
\[
\boxed{
\mathcal K_V
=
\{q\ne0:r(q)>0,\ R_q\ge V\}.
}
\tag{5}
\]

This is a subset of the high-level set
\[
\mathcal H_V=\{t\ne0:R_t\ge V\}.
\]

The extra condition \(r(q)>0\) is not cosmetic: it records that the scalar
level \(q\) is also an actual physical two-root chord value.

---

## 3. High-compatible books live inside \(\mathcal K_V\)

Fix an actual anchor root pair
\[
(a,b),
\qquad
h=P(a)-P(b),
\]
and one high-compatible hollow rooted-book mark
\[
q\in\mathcal D^{\rm hi}_{a,b}(h;V).
\]

By the actual proper-book witness,
\[
q=P(c_1)-P(c_2),
\qquad
q-h=P(c_3)-P(c_4)
\]
for genuine roots.

Hence
\[
r(q)>0,\qquad r(q-h)>0.
\]

High compatibility also gives
\[
R_q\ge V,\qquad R_{q-h}\ge V.
\]

Therefore
\[
\boxed{
q,\ q-h\in\mathcal K_V.
}
\tag{6}
\]

If the anchor is one edge of a six-high hollow tetrahedron, then also
\[
h\in\mathcal K_V.
\]

Consequently
\[
\boxed{
\mathcal D^{\rm hi}_{a,b}(h;V)
\subset
\mathcal K_V\cap(h+\mathcal K_V).
}
\tag{7}
\]

This improves the previous inclusion into
\(\mathcal H_V\cap(h+\mathcal H_V)\).

---

## 4. Six-edge popular-difference core in \(\mathcal K_V\)

Put
\[
r_{\mathcal K_V}(h)
=
|\mathcal K_V\cap(h+\mathcal K_V)|.
\]

The rooted-book pruning therefore implies that after paying
\(M^{o(1)}nU^2\), every selected scalar edge in a surviving six-high core
satisfies
\[
\boxed{
r_{\mathcal K_V}(h)
>
T,
\qquad
T=M^{-o(1)}U/\sqrt n.
}
\tag{8}
\]

Thus all six differences of the scalar tetrahedron
\[
\{0,t_0,t_1,t_2\}
\]
belong to
\[
\boxed{
\mathcal P^{\rm self}_{V,T}
=
\{h\in\mathcal K_V:r_{\mathcal K_V}(h)>T\}.
}
\tag{9}
\]

The residual is therefore a \(K_4\) in the **popular-difference core of the
self-high chord set**.

---

## 5. Global six-high count reduces to \(E^+(\mathcal K_V)\)

Root a six-high hollow tetrahedron at one selected scalar edge \(h\).

There are only \(L\) actual ordered root-pair anchors with cubic score
difference \(h\).

For one such anchor, its two other vertices are two marks in
\[
\mathcal K_V\cap(h+\mathcal K_V).
\]

Hence
\[
\boxed{
\#\{\text{six-high hollow lifts}\}
\le
L\sum_h r_{\mathcal K_V}(h)^2
=
M^{o(1)}E^+(\mathcal K_V).
}
\tag{10}
\]

This is strictly stronger than the earlier
\(E^+(\mathcal H_V)\) reduction.

---

## 6. First energy bound: the scalar eighth itself

Because \(r(q)\) is a nonnegative integer,
\[
{\bf1}_{\mathcal K_V}(q)\le r(q).
\]

Therefore pointwise in \(h\),
\[
\begin{aligned}
r_{\mathcal K_V}(h)
&=
\sum_q
{\bf1}_{\mathcal K_V}(q)
{\bf1}_{\mathcal K_V}(q-h)\\
&\le
\sum_qr(q)r(q-h)
=
R_h.
\end{aligned}
\tag{11}
\]

Squaring and summing,
\[
\boxed{
E^+(\mathcal K_V)
\le
\sum_hR_h^2
=
\int_{\mathbb T}|F(\alpha)|^8\,d\alpha.
}
\tag{12}
\]

Hughes--Wooley gives
\[
\boxed{
E^+(\mathcal K_V)
\ll
M^{1+o(1)}n^4.
}
\tag{13}
\]

This is threshold-independent.

It also identifies a circular barrier: after forgetting the six-edge
compatibility, the residual is bounded by exactly the scalar eighth object
whose fifth-scale improvement is the global theorem being sought.

---

## 7. Second bound: the self-high support is controlled by the scalar sixth moment

On \(\mathcal K_V\),
\[
R_q\ge V
\]
and
\[
r(q)\ge1.
\]

Hence
\[
\begin{aligned}
V|\mathcal K_V|
&\le
\sum_{q\in\mathcal K_V}R_q\\
&\le
\sum_qr(q)R_q.
\end{aligned}
\tag{14}
\]

By Fourier orthogonality and (4),
\[
\boxed{
\sum_qr(q)R_q
=
\int_{\mathbb T}|F(\alpha)|^6\,d\alpha.
}
\tag{15}
\]

Hughes--Wooley Theorem 4.1 also gives
\[
\int|F|^4\ll M^{o(1)}n^2,
\qquad
\int|F|^8\ll M^{1+o(1)}n^4.
\]

Interpolation yields
\[
\boxed{
\int|F|^6
\le
\left(\int|F|^4\right)^{1/2}
\left(\int|F|^8\right)^{1/2}
\ll
M^{1/2+o(1)}n^3.
}
\tag{16}
\]

Therefore
\[
\boxed{
|\mathcal K_V|
\ll
M^{1/2+o(1)}
\frac{n^3}{V}.
}
\tag{17}
\]

Using the trivial additive-energy bound
\[
E^+(X)\le |X|^3,
\]
we get
\[
\boxed{
E^+(\mathcal K_V)
\ll
M^{3/2+o(1)}
\frac{n^9}{V^3}.
}
\tag{18}
\]

---

## 8. Third bound: inherit the high-level sixteenth-moment estimate

Since
\[
\mathcal K_V\subset\mathcal H_V,
\]
the preceding sixteenth-moment theorem gives
\[
\boxed{
E^+(\mathcal K_V)
\le
E^+(\mathcal H_V)
\ll
M^{1+o(1)}
\frac{n^{12}}{V^4}.
}
\tag{19}
\]

Combining (13), (18), and (19),
\[
\boxed{
E^+(\mathcal K_V)
\ll
M^{o(1)}
\min\left\{
Mn^4,\,
M^{3/2}\frac{n^9}{V^3},\,
M\frac{n^{12}}{V^4}
\right\}.
}
\tag{20}
\]

This is the strongest current pure-scalar upper for the self-high residual.

---

## 9. Critical-height normalization barrier

For exponent diagnosis take the strongest optimistic common threshold
\[
V\asymp U
\]
and the top hard scale
\[
U\asymp n^2.
\]

At
\[
M\asymp n^2,
\]
all three terms in (20) are
\[
\asymp n^6
\]
up to subpower factors:
\[
Mn^4=n^6,
\]
\[
M^{3/2}n^9/U^3=n^6,
\]
\[
Mn^{12}/U^4=n^6.
\]

But the private-\(C_4\) target is
\[
\boxed{
nU^2\asymp n^5.
}
\tag{21}
\]

Therefore the entire scalar-moment package is short by exactly one root
factor:
\[
\boxed{
n^{-1}.
}
\tag{22}
\]

This is a much sharper frontier than “the additive energy is still too
large”.

---

## 10. Consequence for the next theorem

A successful private-\(C_4\) closure cannot come merely from another global
scalar moment estimate of the same type.

It must exploit information discarded by (10)--(12), namely that

1. **all six** scalar differences of one tetrahedron lie in the popular core
   (9);
2. each such difference has an actual selected root-pair anchor;
3. each edge carries \(>T\) high-compatible **hollow** rooted marks;
4. those marks retain ordinary/quadratic raw moment coordinates;
5. the three switch atlases and Hamiltonian curls couple the six edge
   witnesses.

The missing \(n^{-1}\) is therefore naturally a physical-root / raw-curl /
six-edge compatibility gain.

The next useful route is to transport the popular-core condition (9) into
one of the existing joint ordinary/quadratic curl terminals, rather than
to prove a fourth scalar moment inequality.

**Main scalar theorem remains OPEN.**
