# C04 checkpoint 53 — native A03 product plus literal graph voltage has uniform constant fibre on a fixed target plane

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED type-safe transverse fibre theorem for the actual A03 native character and the literal graph voltage. Scalar eighth remains OPEN at global placement/source synthesis.

Main's newest C01 theorem proves a one-sided Bessel estimate in the **actual**
A03 native product variable
\[
W_\square(q,d)
=
-(A_d-A_q)(B_d-B_q),
\]
without substituting any B09 quotient phase.

For fixed source record \(q\), target alternate score plane \(D\), and fixed
nonzero native product
\[
w=(A_d-A_q)(B_d-B_q)\ne0,
\]
C01 currently has an \(O(n)\) physical target fibre.

This checkpoint shows that retaining the already-typed literal graph voltage
\[
H_{\rm gr}
\]
cuts that entire one-parameter fibre to absolute algebraic size:

\[
\boxed{
q,\ D,\ w\ne0,\ H_{\rm gr}=H_0
\Longrightarrow
O_P(1)
\text{ clean target residues}.
}
\tag{1}
\]

For the depressed cubic normalization a crude saturated Bézout bound is
\[
\boxed{180}.
\tag{2}
\]

There is **no exceptional positive-dimensional label fibre** in (1).

This is stronger than checkpoint 52 because the native product itself is a
separable product of the two same-sign pair potentials.  Every
positive-dimensional fixed-\(w\) component must run to infinity in one
pair-score factor, and the literal graph voltage then has an unavoidable
cubic pole.

No new multiplicative character is introduced: \(w\) is exactly the A03
character argument already used by C01.

---

## 1. Depressed-cubic three-code

Work after the standard affine normalization
\[
P(X)=X^3+\kappa X.
\]

A01's genuine pair potential is
\[
\phi(u)=3u^2
\]
(up to the harmless original affine normalization).

For a target conditional record
\[
d=(a,b,c,d_0)
\]
use the same-sign pair vertices
\[
U=(a,d_0),
\qquad
V=(b,c).
\]

Fix the target alternate pair-score plane
\[
D.
\]
Then
\[
\boxed{
P(a)+P(d_0)=D,
\qquad
P(b)+P(c)=D.
}
\tag{3}
\]

Put
\[
A(U)=3(a^2+d_0^2),
\qquad
B(V)=3(b^2+c^2).
\tag{4}
\]

For the fixed source record \(q\), write its native potentials as
\[
A_q,\qquad B_q.
\]

The prescribed nonzero native product is
\[
\boxed{
(A(U)-A_q)(B(V)-B_q)=w,
\qquad w\ne0.
}
\tag{5}
\]

The target surface before (5) is the product of two pair-score curves:
\[
\mathcal S_D
=
\mathcal C_D^{(U)}
\times
\mathcal C_D^{(V)}.
\]

---

## 2. Every positive-dimensional fixed-product component moves in both pair factors

Let
\[
\mathcal Z_w
\subset
\mathcal S_D
\]
be the algebraic locus (5), and let \(\mathcal C\) be an irreducible
positive-dimensional component.

The projection of \(\mathcal C\) to the \(U\)-factor cannot be constant.

Indeed, if
\[
U=U_0
\]
were fixed, then \(w\ne0\) gives
\[
A(U_0)-A_q\ne0
\]
and hence
\[
B(V)-B_q
=
\frac{w}{A(U_0)-A_q}
\]
is fixed.

But on the pair-score curve
\[
P(b)+P(c)=D
\]
the pair potential
\[
B(V)=3(b^2+c^2)
\]
is nonconstant and every fixed \((D,B)\) pair-code fibre has absolute bounded
degree.  Therefore \(V\) would have only finitely many choices, contradicting
that \(\mathcal C\) is a curve.

Thus both projections of \(\mathcal C\) are nonconstant.

---

## 3. The pair potential has a genuine quadratic pole at every infinity branch

Projectivize
\[
P(a)+P(d_0)=D.
\]

At infinity the leading equation is
\[
a^3+d_0^3=0.
\]
On every infinity branch,
\[
d_0\sim \rho a,
\qquad
\rho^3=-1.
\tag{6}
\]

The pair potential satisfies
\[
A(U)
=
3(a^2+d_0^2)
\sim
3(1+\rho^2)a^2.
\tag{7}
\]

For every root
\[
\rho^3=-1
\]
in characteristic \(p>3\),
\[
1+\rho^2\ne0.
\]
Indeed \(1+\rho^2=0\) would give \(\rho^4=1\), incompatible with
\(\rho^3=-1\) when \(p>3\).

Hence
\[
\boxed{
A(U)-A_q
\text{ has a pole of order }2
\text{ on every }U\text{-infinity branch}.
}
\tag{8}
\]

The same is true for \(B(V)-B_q\) on every \(V\)-infinity branch.

Because the \(U\)-projection of \(\mathcal C\) is nonconstant, the
normalization of the projective closure of \(\mathcal C\) has a place at
which \(U\) tends to an infinity point.

At that place (5) forces
\[
B(V)-B_q
=
\frac{w}{A(U)-A_q}
\longrightarrow0.
\tag{9}
\]

Thus \(V\) tends to a **finite** point
\[
V_0=(b_0,c_0)
\]
with
\[
B(V_0)=B_q.
\tag{10}
\]

It cannot simultaneously go to infinity, because \(B(V)-B_q\) has a pole at
every infinity branch.

---

## 4. Literal graph voltage has an unavoidable cubic pole there

Write the fixed source record in original-row chord form
\[
q_{\rm rec}=(c_1,c_2),
\qquad
c_1=(x,y),\quad c_2=(z,w_0).
\]

Its two chord scores agree modulo the first prime; write the clean nonzero
source row score as \(g\).

The target record has crossed chords
\[
d_1=(a,b),
\qquad
d_2=(c,d_0).
\]

From (3),
\[
h
:=
P(a)-P(b)
=
P(c)-P(d_0).
\tag{11}
\]

At the place from Section 3, let \(a=R\) be a local large parameter.  Then
\[
d_0\sim\rho R,
\qquad
b\to b_0,
\qquad
c\to c_0,
\]
and therefore
\[
h
=
R^3+O(R^2).
\tag{12}
\]

For the first crossed leg,
\[
W_{\rm gr}(c_1,d_1)
=
\frac{(a-x)(g-h)}
{(x-y)-(a-b)}.
\]
Using (12),
\[
\boxed{
W_{\rm gr}(c_1,d_1)
=
R^3+O(R^2).
}
\tag{13}
\]

For the second crossed leg,
\[
W_{\rm gr}(c_2,d_2)
=
\frac{(c-z)(g-h)}
{(z-w_0)-(c-d_0)}.
\]
Here \(c-z=O(1)\), while the denominator is
\[
\rho R+O(1).
\]
Hence
\[
\boxed{
W_{\rm gr}(c_2,d_2)
=
O(R^2).
}
\tag{14}
\]

Therefore the literal signed record-block voltage
\[
H_{\rm gr}
=
W_{\rm gr}(c_1,d_1)
-
W_{\rm gr}(c_2,d_2)
\]
satisfies
\[
\boxed{
H_{\rm gr}
=
R^3+O(R^2).
}
\tag{15}
\]

In particular it has a genuine pole on \(\mathcal C\).

So \(H_{\rm gr}\) cannot be constant on any positive-dimensional component
of the fixed-native-product locus (5).

The same argument, with the two pair factors interchanged, handles a place
where the \(V\)-factor goes to infinity first.

---

## 5. Uniform zero-dimensional clean fibre

Fix
\[
H_{\rm gr}=H_0.
\]

By Section 4, no irreducible positive-dimensional component of (5) can lie
inside this graph-voltage level on the finite-voltage chart.

Thus the saturated clean fibre is zero-dimensional.

After clearing denominators its equations have degrees

- target pair-score equation for \(U\): \(3\);
- target pair-score equation for \(V\): \(3\);
- native product equation (5): \(4\);
- graph-voltage equation \(H_{\rm gr}=H_0\): at most \(5\).

Saturate by the two graph-voltage denominators
\[
j(c_1)-j(d_1),
\qquad
j(c_2)-j(d_2).
\]
Saturation can only remove components/points from the cleared complete
intersection.

Therefore Bézout gives the crude absolute bound
\[
\boxed{
\deg(\text{clean fibre})
\le
3\cdot3\cdot4\cdot5
=
180.
}
\tag{16}
\]

Hence (1) follows.

The excluded equal-gap graph-voltage pole lanes are already handled
independently by C04 checkpoint 51.

---

## 6. Physical weighted consequence

The standard exact-lift/provenance multiplicity above one residue record is
\(M^{o(1)}\).

Every physical target conditional record has the genuine scalar mass
\[
b_d
=
\frac1{n^2N_{g(d)}}
\le
n^{-2}.
\tag{17}
\]

Therefore
\[
\boxed{
\sup_{q,D,w\ne0,H_0}
\sum_{\substack{
d:\ C_d=D,\\
(A_d-A_q)(B_d-B_q)=w,\\
H_{\rm gr}(q,d)=H_0
}}
b_d
\le
n^{-2+o(1)}
}
\tag{18}
\]
on the clean finite-voltage branch.

Compare C01's native-product-only cap
\[
n^{-1+o(1)}.
\]
The literal graph voltage supplies one full additional physical-root factor
**at the cell-fibre level**.

---

## 7. Exact compatibility with the current main frontier

This theorem is typed in the two genuinely available physical coordinates:

1. the A03 native product
   \[
   w=(A_d-A_q)(B_d-B_q),
   \]
   seen by the **actual one multiplicative character**;
2. the C04 literal graph voltage
   \[
   H_{\rm gr},
   \]
   whose signed two-leg placement and reversal ledger are proved in
   checkpoint 47.

No identity
\[
W_\square
=
\text{gauge}\times
(\text{B09 quotient phases})
\]
is used; the main no-go against such a substitution is fully respected.

Equation (18) is a geometric/weighted cell theorem.  It does **not** by
itself claim a second independent \(p^{-1}\) spectral saving.

To exploit it globally, the graph-voltage coordinate must be retained in a
proof order where its partition/projector is already legitimate, as in
checkpoint 47, or used as a deterministic Hilbert decoration without later
charging an uncontrolled synthesis norm.

This also respects C02's Sidon-threshold warning: no second gain is counted
merely from reusing the same two-coordinate label space.

---

## 8. Successor

The highest-value next operator question is now exact:

> Insert the fixed-\((D,w,H)\) mass cap (18) into C01's genuine native forward
> Bessel factorization **on the branch where checkpoint 47 has already
> retained the literal graph-voltage cell**.  Determine whether source-side
> coherent synthesis has \(M^{o(1)}\) norm or identify its first copy factor.

If the \(H_{\rm gr}\)-retaining synthesis is bounded, the target replication
cap improves from \(n^{-1}\) to \(n^{-2}\) without any fake character
recoupling.

If synthesis costs back one full \(n\), record that norm exactly; do not
count (18) as an independent spectral saving.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
