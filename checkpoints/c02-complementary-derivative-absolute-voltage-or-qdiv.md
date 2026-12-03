# C02 checkpoint — complementary derivative data recovers absolute voltages or produces one explicit q-divisibility obstruction

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED mixed native/exact reduction. Scalar eighth remains OPEN on the explicit projective-collision divisibility lane and on the remaining quotient-phase constraints.

Use the corrected complementary-port voltage identity from C01.

Fix one physical center record with its two source-port gaps
\[
j_1,\qquad j_2.
\]

For one outer record let the two complementary target gaps be
\[
r_1,\qquad r_2,
\]
and let the two genuine additive B04 voltages be
\[
\zeta_1,\qquad \zeta_2.
\]

On the live chart all four gaps and the two denominator differences are native \(q\)-units, and
\[
\boxed{
-\frac{\zeta_2}{\zeta_1}
=
\mathcal R(r_1,r_2)
:=
\frac{r_2(j_1-r_1)}
{r_1(j_2-r_2)}.
}
\tag{1}
\]

Now take a translated outer record with target gaps
\[
r_1',\qquad r_2'
\]
and voltages
\[
\zeta_1',\qquad \zeta_2'.
\]

Suppose the two additive derivative values are fixed:
\[
\boxed{
B=\zeta_1'-\zeta_1,
\qquad
C=\zeta_2'-\zeta_2.
}
\tag{2}
\]

Put
\[
\mathcal R=\mathcal R(r_1,r_2),
\qquad
\mathcal R'=\mathcal R(r_1',r_2').
\]

Then
\[
\boxed{
C
=
(\mathcal R-\mathcal R')\zeta_1
-
\mathcal R'B.
}
\tag{3}
\]

Hence there is an exact dichotomy.

### Nonprojective-collision lane

If
\[
\boxed{
\mathcal R-\mathcal R'\ne0
\quad\text{in }\mathbf F_q,
}
\tag{4}
\]
then
\[
\boxed{
\zeta_1
=
\frac{C+\mathcal R'B}
{\mathcal R-\mathcal R'}.
}
\tag{5}
\]

Therefore all four absolute additive voltages are uniquely recovered:
\[
\boxed{
\begin{aligned}
\zeta_1&=\frac{C+\mathcal R'B}{\mathcal R-\mathcal R'},\\
\zeta_1'&=\zeta_1+B,\\
\zeta_2&=-\mathcal R\,\zeta_1,\\
\zeta_2'&=-\mathcal R'\,\zeta_1'.
\end{aligned}
}
\tag{6}
\]

No auxiliary projector or spectral coordinate is introduced.

### Projective-collision lane

If
\[
\boxed{
\mathcal R\equiv\mathcal R'\pmod q,
}
\tag{7}
\]
then necessarily
\[
\boxed{
C=-\mathcal R B.
}
\tag{8}
\]

Because all denominator factors are \(q\)-units, (7) is equivalent to one explicit literal integer divisibility
\[
\boxed{
q\mid \mathcal N_{\rm proj},
}
\tag{9}
\]
where
\[
\boxed{
\begin{aligned}
\mathcal N_{\rm proj}
={}&
r_2(j_1-r_1)\,r_1'(j_2-r_2')\\
&-
r_2'(j_1-r_1')\,r_1(j_2-r_2).
\end{aligned}
}
\tag{10}
\]

Thus the only failure of absolute-voltage recovery is no longer an opaque native-field collision. It is one concrete \(q\)-divisibility condition on the literal physical gaps.

This is exactly the kind of mixed exact/native obstruction required by the current P0.

---

## 1. Derivation

From the complementary-port identity (1),
\[
\zeta_2=-\mathcal R\zeta_1,
\qquad
\zeta_2'=-\mathcal R'\zeta_1'.
\]

Using
\[
\zeta_1'=\zeta_1+B,
\]
we obtain
\[
\begin{aligned}
C
&=
\zeta_2'-\zeta_2\\
&=
-\mathcal R'(\zeta_1+B)
+\mathcal R\zeta_1\\
&=
(\mathcal R-\mathcal R')\zeta_1
-\mathcal R'B.
\end{aligned}
\]

This is (3).

If the coefficient is nonzero in \(\mathbf F_q\), solve for \(\zeta_1\), proving (5)--(6).

If it vanishes, (8) follows immediately.

---

## 2. Exact numerator of the projective collision

Write
\[
\mathcal R
=
\frac{
r_2(j_1-r_1)
}{
r_1(j_2-r_2)
},
\]
\[
\mathcal R'
=
\frac{
r_2'(j_1-r_1')
}{
r_1'(j_2-r_2')
}.
\]

The integrated q-unit cleanup removes
\[
r_1,\quad r_1',\quad
j_2-r_2,\quad j_2-r_2'
\]
from the zero-divisor ledger.

Therefore
\[
\mathcal R\equiv\mathcal R'\pmod q
\]
iff the cross-multiplied numerator (10) is divisible by \(q\).

The quantity \(\mathcal N_{\rm proj}\) is a genuine integer polynomial in literal root gaps.

No reduction of private integer primes modulo \(q\) is used.

---

## 3. Exact collision versus native-only collision

The projective-collision lane itself splits again.

### Characteristic-zero collision

If
\[
\boxed{
\mathcal N_{\rm proj}=0
}
\tag{11}
\]
as an integer, then the two exact projective gap factors agree in characteristic zero:
\[
\mathcal R=\mathcal R'.
\]

This is a bounded-degree algebraic relation among the literal cross gaps.

### Native-only collision

If
\[
\boxed{
\mathcal N_{\rm proj}\ne0,
\qquad
q\mid\mathcal N_{\rm proj},
}
\tag{12}
\]
then the failure is genuinely q-arithmetic.

This branch cannot be replaced by the characteristic-zero equation
\[
\mathcal N_{\rm proj}=0.
\]

Any further use must come from a legitimate cross-prime / divisor-incidence argument or from additional exact constraints.

This distinction is essential.

---

## 4. Fixed cross-gap-sum specialization

Let
\[
s=r_1+r_2,
\qquad
s'=r_1'+r_2'.
\]

If, on a subfamily,
\[
s'=s,
\]
then the exact collision numerator factors:
\[
\boxed{
\mathcal N_{\rm proj}
=
(r_1-r_1')
\,
\mathcal L,
}
\tag{13}
\]
where
\[
\boxed{
\mathcal L
=
j_1j_2s
+j_1r_1s
-j_1r_1r_1'
-j_1s^2
+j_1sr_1'
-j_2r_1r_1'.
}
\tag{14}
\]

Thus an exact projective collision at fixed cross-gap sum has only two algebraic lanes:

1. literal same split
   \[
   r_1=r_1';
   \]
2. one explicit bilinear reflection-type relation
   \[
   \mathcal L=0.
   \]

This specialization is not assumed globally; it is recorded for later exact-sum refinements.

---

## 5. Interaction with the exact defect

For each record the two complementary additive voltages share the same exact source-target defect \(D\):
\[
\zeta_1
=
\frac{r_1D}{j_1-r_1},
\qquad
\zeta_2
=
-\frac{r_2D}{j_2-r_2}.
\tag{15}
\]

Therefore in the noncollision lane, once (6) recovers \(\zeta_1\), the native residue of the exact defect is also recovered:
\[
\boxed{
D
\equiv
\zeta_1
\frac{j_1-r_1}{r_1}
\pmod q.
}
\tag{16}
\]

The same holds for the translated record:
\[
\boxed{
D'
\equiv
\zeta_1'
\frac{j_1-r_1'}{r_1'}
\pmod q.
}
\tag{17}
\]

So complete additive derivative data plus literal gap split recovers not merely absolute voltage labels but the two defect residues.

This is the first direct bridge from the heavy derivative state back to the exact score-defect layer.

---

## 6. Relation to the 16-factor exact chart

C01's current exact chart assigns the two records sixteen literal factor coordinates, all q-units and pairwise separated outside the fixed integer mask.

The cross gaps
\[
r_1,r_2,r_1',r_2'
\]
and the source gaps
\[
j_1,j_2
\]
are literal integer differences of those physical roots.

Hence \(\mathcal N_{\rm proj}\) in (10) is a bounded-degree integer polynomial on the 16-factor exact chart.

The new routing is therefore:

### Generic lane
\[
q\nmid\mathcal N_{\rm proj}.
\]
Recover the four absolute additive voltages and both defect residues by (6), (16), (17).

### Exact projective carrier
\[
\mathcal N_{\rm proj}=0.
\]
Use it as one genuine characteristic-zero bounded-degree relation before any projection.

### Native divisibility lane
\[
0\ne\mathcal N_{\rm proj}\equiv0\pmod q.
\]
Keep the explicit nonzero integer polynomial and seek a legal cross-prime/divisor-incidence payment.

This is strictly sharper than retaining only the native derivative collision.

---

## 7. Degenerate cross-gap diagonal

The complementary voltage ratio itself has the already-integrated pair-sum-gap degeneracy
\[
\sigma=\tau
\]
when the recovery quadratic loses rank.

C01 has already paid this lane absolutely via the exact identity
\[
\sigma(X-Z)(X+Z-\sigma)=9a^2h
\]
and divisor counting.

Therefore the present theorem is used only after deleting that \(M^{o(1)}\) degeneracy.

---

## 8. Updated P0

The additive part of a companion-complete heavy derivative fibre no longer leaves an arbitrary two-port native relation.

It yields one of:

1. **absolute voltage recovery**, with exact defect residues recovered;
2. **one exact characteristic-zero projective-gap relation**;
3. **one explicit nonzero q-divisibility polynomial**.

The remaining work is to combine this with:

- the multiplicative B09 derivative coordinates;
- the 16-factor outside-mask support;
- and/or the many-prime global supply.

No operator-placement claim is made.

No global status or handoff file is edited.
