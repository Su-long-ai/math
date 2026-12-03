# C01 checkpoint — the three B04 spectrum-degenerate one-edge lanes are finite on every fixed physical port

**Status: PROVED cleanup of the remaining local full-series exceptions on the critical fixed-boundary book. Scalar eighth remains OPEN at global signed placement.**

The J-rich synchronized-book theorem leaves three explicit one-edge
spectrum-degeneracy curves:
\[
A_2=0,
\tag{1}
\]
\[
A_2-3A_1+3B_0=0,
\tag{2}
\]
\[
3A_1^2-4A_2B_0=0,
\tag{3}
\]
where
\[
B_0=\alpha-1,
\]
\[
A_1=(L+\alpha)^2-L^2-1,
\]
\[
A_2=(L+\alpha)^3-L^3-1.
\]

On the critical fixed-center, fixed-boundary book these curves cannot carry a
large leaf family.

Fix one physical source chord
\[
(D,C),\qquad r=C-D\ne0,
\]
and one physical target boundary endpoint
\[
A=a.
\]

Write the target chord as
\[
(A,B)=(a,v).
\]

Then
\[
\alpha=\frac{a-v}{r},
\qquad
L=\frac{v-D}{r},
\]
so the combination
\[
\boxed{
q:=L+\alpha=\frac{a-D}{r}
}
\tag{4}
\]
is fixed throughout the port.

Thus the only live variable is \(L\), affinely equivalent to the companion
root \(v\).

Each of (1)--(3) becomes a genuine bounded-degree polynomial in \(L\) with
nonzero leading coefficient:

- (1): degree \(3\), leading coefficient \(-1\);
- (2): degree \(3\), leading coefficient \(-1\);
- (3): degree \(4\), leading coefficient \(-1\).

Hence one fixed physical port contains at most
\[
\boxed{3+3+4=10}
\tag{5}
\]
geometric companion residues on the union of all three spectrum-degenerate
lanes.

At critical integer lift scale this is only \(M^{o(1)}\) physical leaves.

Therefore a polynomial fixed-boundary critical book loses only subpower mass
when all three local spectrum-degeneracy curves are deleted.

---

## 1. First degeneracy curve

Using (4),
\[
A_2=q^3-L^3-1.
\]

Thus
\[
A_2=0
\]
is the cubic
\[
\boxed{
L^3=q^3-1.
}
\tag{6}
\]

It has at most three roots over the algebraic closure.

There is no identity component because the coefficient of \(L^3\) is
\(-1\).

---

## 2. Second degeneracy curve

Substitute
\[
A_1=q^2-L^2-1,
\qquad
A_2=q^3-L^3-1,
\qquad
B_0=q-L-1.
\]

Then
\[
F_2(L)
=
A_2-3A_1+3B_0
\]
is
\[
\boxed{
F_2(L)
=
-L^3+3L^2-3L
+
q^3-3q^2+3q-1.
}
\tag{7}
\]

Its leading coefficient is \(-1\), so
\[
\boxed{
\#\{L:F_2(L)=0\}\le3.
}
\tag{8}
\]

Again no parameter choice can turn the whole fixed port into this
degeneracy curve.

---

## 3. Third degeneracy curve

Put
\[
F_3(L)
=
3A_1^2-4A_2B_0.
\]

As \(L\to\infty\),
\[
A_1=-L^2+O(1),
\]
\[
A_2=-L^3+O(1),
\]
\[
B_0=-L+O(1).
\]

Therefore
\[
3A_1^2
=
3L^4+O(L^2),
\]
while
\[
4A_2B_0
=
4L^4+O(L^3).
\]

Hence
\[
\boxed{
F_3(L)
=
-L^4+O(L^3).
}
\tag{9}
\]

So \(F_3\) is a genuine quartic for every fixed port and
\[
\boxed{
\#\{L:F_3(L)=0\}\le4.
}
\tag{10}
\]

---

## 4. Translation back to physical companion roots

Since
\[
L=\frac{v-D}{r}
\]
and
\[
r\ne0,
\]
the map
\[
v\longleftrightarrow L
\]
is affine bijective over the residue field.

Thus the geometric root counts in Sections 1--3 are exactly companion-root
counts.

The fixed-level / exact-role physical provenance above one residue companion
costs only the already-standard \(M^{o(1)}\).

Consequently
\[
\boxed{
\#\{\text{physical leaves on a fixed port lying on (1)--(3)}\}
\le
M^{o(1)}.
}
\tag{11}
\]

---

## 5. Critical-book consequence

The critical fixed-boundary book has port leaf sets of size
\[
n^{1-o(1)}
\]
on the near-saturation branch.

Equation (11) shows that deleting every spectrum-degenerate one-edge leaf
changes each port by only a negligible subpower number of leaves.

Hence the remaining book still has the same polynomial scale and every
surviving edge lies on the finite, nonzero, simple three-branch spectrum
chart required by the full-series factorization theorem.

Therefore the J-rich full-series conclusion applies without a large local
exception:
\[
\boxed{
K\text{ generic rooted leaves}
\Longrightarrow
K^{2-o(1)}
\text{ distinct full exact two-edge correspondence colours}.
}
\tag{12}
\]

Likewise the weighted full-series collision remains at diagonal/subpower
scale.

---

## 6. Scope

This theorem uses the **fixed physical boundary endpoint**.

Without fixing \(A=a\), the degeneracy equations are genuine algebraic
curves in the two shape variables \((L,\alpha)\) and can support a large
one-dimensional family.

The critical-saturation inverse already supplies exactly the required
fixed-boundary localization, so no extra pigeonhole is introduced here.

---

## 7. Updated successor

On the critical fixed-center/fixed-boundary book, all local algebraic
obstructions are now removed:

1. one-port voltage fibres are absolute;
2. two-port joint \((Z,Q)\) exceptions occupy only \(O(n)\) boundaries;
3. the three full-spectrum one-edge degeneracy lanes contain only
   \(M^{o(1)}\) leaves on the selected fixed boundary;
4. one prescribed full exact two-edge correspondence has subpower physical
   multiplicity.

The remaining obstruction is purely **global signed placement**:

> carry the generic full-series collision colour as a bounded-fibre
> refinement until the already-existing physical voltage/character
> transform acts.

No additional local edge/shape/fibre theorem is needed on this critical
book.

No global STATUS/HANDOFF edit is made.
