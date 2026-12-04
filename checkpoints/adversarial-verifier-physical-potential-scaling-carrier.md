# Adversarial verifier v3 — the affine potential-line port extremizer is realized by genuine cubic p-row scaling

**Status:** exact finite-field physical strengthening of the potential-line sharpness model.

The preceding verifier checkpoint showed that a non-isotropic affine potential line
\[
B=mA+b
\]
can have essentially minimal rooted \(W\)-collision energy while retaining
\[
K^{3+o(1)}
\]
multiplicative port rectangles.

This note shows that the most important case
\[
b=0
\]
is not an artificial potential-label construction.

For the pure cube, it is an exact symmetry of the genuine fixed-score binary-pair geometry.

Hence no theorem using only one \(p\)-row, bounded potential fibres and the cubic potential formula can eliminate the port \(S_4\) extremizer.

The missing rigidity must use the exact integer lift / second native prime / fixed exact scalar level.

---

## 1. Pure-cube p-row scaling symmetry

Take
\[
P(x)=x^3
\]
over \(\mathbf F_p\).

Let an unordered binary pair
\[
U=\{x,w\}
\]
have pair score
\[
x^3+w^3=c.
\]

Its genuine heavy-strip potential is
\[
\boxed{
A(U)=3(x^2+w^2).
}
\tag{1}
\]

Fix
\[
\lambda\in\mathbf F_p^\times
\]
and define the scaled pair
\[
\lambda U=\{\lambda x,\lambda w\}.
\]

Then
\[
(\lambda x)^3+(\lambda w)^3
=
\lambda^3c,
\tag{2}
\]
while
\[
A(\lambda U)
=
3\lambda^2(x^2+w^2)
=
\boxed{\lambda^2 A(U).}
\tag{3}
\]

Therefore if
\[
d=\lambda^3c,
\]
the genuine upper/lower fixed-score rows
\[
c,\qquad d
\]
contain the exact potential correspondence
\[
\boxed{
B=\lambda^2A.
}
\tag{4}
\]

This is precisely the non-isotropic affine-line carrier from the port sharpness model.

---

## 2. Every scaled leaf is a genuine four-root fixed-level record mod p

For every upper pair \(U_j=\{x_j,w_j\}\) of score \(c\), put
\[
V_j=\lambda U_j.
\]

Then
\[
R_j=(U_j,V_j)
\]
is a four-root record with fixed modular scalar level
\[
\boxed{
h\equiv c-d=(1-\lambda^3)c\pmod p.
}
\tag{5}
\]

On every selected leaf,
\[
A_j=A(U_j),
\qquad
B_j=A(V_j)=\lambda^2A_j.
\]

So for two leaves,
\[
\begin{aligned}
W_{jk}
&=
-(A_k-A_j)(B_k-B_j)\\
&=
-\lambda^2(A_k-A_j)^2.
\end{aligned}
\tag{6}
\]

Hence the rooted \(W\)-fibres are bounded by the square map, while the cross-center port rectangle has the harmonic \(K^3\)-scale family from the previous checkpoint.

---

## 3. Concrete root-private fixture at p=101

Take
\[
p=101,
\qquad
c=1,
\qquad
\lambda=26.
\]

Then
\[
\boxed{
26^3\equiv2\pmod{101},
\qquad
26^2\equiv70\pmod{101}.
}
\tag{7}
\]

Thus the lower row has score
\[
d=2
\]
and every scaled leaf satisfies
\[
\boxed{
B=70A\pmod{101}.
}
\tag{8}
\]

There are \(48\) clean upper score-\(1\) pairs for which the upper pair and its scaled lower pair have four distinct roots.

A deterministic minimum-conflict greedy selection gives **21 leaves** whose total \(84\) physical roots are pairwise distinct.

One exact selected list is:

\[
\begin{array}{c|c|c}
U_j & V_j=26U_j & A_j\\
\hline
(26,100)&(70,75)&11\\
(13,83)&(35,37)&65\\
(8,36)&(6,27)&40\\
(3,18)&(64,78)&90\\
(88,96)&(66,72)&77\\
(47,65)&(10,74)&11\\
(5,56)&(29,42)&90\\
(55,98)&(16,23)&12\\
(45,92)&(59,69)&56\\
(68,90)&(17,51)&95\\
(33,43)&(7,50)&27\\
(20,58)&(15,94)&81\\
(31,54)&(91,99)&16\\
(25,80)&(44,60)&67\\
(21,39)&(4,41)&28\\
(11,87)&(40,84)&42\\
(30,62)&(73,97)&92\\
(2,93)&(52,95)&2\\
(63,76)&(22,57)&46\\
(38,46)&(79,85)&75\\
(9,81)&(32,86)&29
\end{array}
\]

Every upper pair satisfies
\[
x^3+w^3\equiv1\pmod{101},
\]
every lower pair satisfies
\[
y^3+z^3\equiv2\pmod{101},
\]
and all \(84\) roots are distinct.

So this is a genuinely root-private fixed-p-score physical family, not only a potential-point fixture.

---

## 4. Rooted W collision is tiny on the physical fixture

From (6), for fixed leaf \(j\),
\[
W_{jk}
=
-70(A_k-A_j)^2.
\]

Therefore one nonzero \(W\)-value has at most twice the multiplicity of one \(A\)-value.

The fixed-score potential theorem already gives bounded \(A\)-fibres; in the explicit selected fixture they are uniformly small.

Thus the pinned-rooted collision energy is at the expected strongly delocalized scale.

Nothing in the p-side fixed-score geometry forbids the affine potential carrier.

---

## 5. Port rectangles remain the harmonic obstruction

Because
\[
B_j=70A_j,
\]
the multiplicative port condition becomes
\[
\bigl[(A_s-A_r)(A_{s'}-A_{r'})\bigr]^2
=
\bigl[(A_{s'}-A_r)(A_s-A_{r'})\bigr]^2.
\tag{9}
\]

Whenever the selected potential set is dense enough in a projective interval/subset, the nondegenerate harmonic branch survives exactly as in the full-field affine-line model.

So the p-side physical pullback does not supply the missing port strictness.

---

## 6. What breaks the scaling model in the actual heavy strip

The real heavy CRT strip contains more than the fixed p-row geometry.

For one leaf,
\[
C_{ij}-C_{i'j}=h
\]
is one **exact integer** independent of \(j\), not merely a fixed residue mod \(p\).

The scaling construction above only guarantees
\[
C_{i'j}
\equiv
\lambda^3C_{ij}
\pmod p.
\]

Over the integers, literal scaling would give
\[
C_{i'j}=\lambda^3C_{ij}
\]
and therefore
\[
h=(1-\lambda^3)C_{ij},
\]
which cannot remain fixed while the upper exact scores vary polynomially.

Thus the scaling extremizer is naturally a **one-prime modular carrier**.

The exact scalar level and the transverse q-column are exactly the extra data capable of destroying it.

---

## 7. Sharp successor

A useful strict port theorem should not try to improve the p-side pinned-distance geometry further.

It should prove:

> if a root-private synchronized heavy strip has \(K^{1-o(1)}\) leaves whose p-potentials lie on one affine/Möbius carrier producing near-maximal port rectangles, then the exact integer score relation
> \[
> C_{ij}-C_{i'j}=h
> \]
> and the q-column injectivity force either
> - a bounded-degree characteristic-zero carrier already paid elsewhere, or
> - a power-small leaf set.

Equivalently, one must show that the modular scaling symmetry
\[
V_j\equiv\lambda U_j\pmod p
\]
cannot persist through the same exact-\(h\), two-native CRT strip at polynomial density unless it exactifies to a paid integer relation.

This is now the right cross-prime/exact-lift inverse.

---

## 8. Verifier verdict

**PHYSICAL COUNTERMODEL**

The affine potential-line extremizer is realized by genuine pure-cube fixed-p-score records with full root privacy.

Therefore:

\[
\boxed{
\text{p-side cubic potential geometry alone}
\not\Rightarrow
\text{strict port }S_4.
}
\]

**LIVE**

Use the exact integer scalar level and second native q-coordinate to break or exactify the modular scaling carrier.

The unrestricted scalar eighth remains OPEN.
