# Adversarial closure verifier — B04-voltage zero-curl rectangles have only \(M^{o(1)}pN\) source pairs

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** proved a direct physical payment for the B04-voltage zero-curl carrier. This replaces the invalid attempt to identify B04 voltage curl with the frozen CRT score-lift curl. The unrestricted scalar eighth remains OPEN.

The spectral common-rank-one theorem forces, on an exact repeated-frequency fibre,

\[
\Delta\zeta_{\rm B04}=0
\]

on every live moving-center rectangle.

The existing absolute-voltage fibre theorem is strong enough to pay this carrier directly.

Fix two distinct live physical target chords

\[
d_1=(a_1,v_1),
\qquad
d_2=(a_2,v_2).
\]

For a source chord \(c\), put

\[
B(c)
=
\zeta(c,d_2)-\zeta(c,d_1).
\]

Then every fixed \(B\)-fibre contains only

\[
\boxed{M^{o(1)}p}
\]

physical source centers on a globally root-injective prime-\(p\) carrier.

Consequently, among \(N\) source centers, the number of ordered B04-voltage-zero source pairs for this target pair is at most

\[
\boxed{M^{o(1)}pN}.
\]

At root scale \(p=n^{1+o(1)}\), any superwide \(N\ge n^{1+\eta}\) source has a fixed-power zero-curl deficit.

---

## 1. Literal B04 voltage

Work over the clean prime field with

\[
P_\kappa(X)=X^3+\kappa X.
\]

Let the source chord be

\[
c=(x,y),
\qquad
j=x-y\ne0,
\qquad
s=x+y,
\]

and

\[
Q_c
=
x^2+xy+y^2+\kappa
=
\frac{j^2+3s^2}{4}+\kappa.
\tag{1}
\]

For the two fixed target chords write

\[
r_i=a_i-v_i\ne0,
\qquad
q_i=a_i^2+a_iv_i+v_i^2+\kappa.
\]

On the live chart

\[
j\ne r_i,
\]

the genuine B04 voltage is

\[
\boxed{
\zeta_i(c)
=
r_i\frac{jQ_c-r_iq_i}{j-r_i}.
}
\tag{2}
\]

Define

\[
B(c)=\zeta_2(c)-\zeta_1(c).
\tag{3}
\]

---

## 2. Unequal target gaps: fixed \(B\) gives at most two source residues per gap

Assume

\[
r_1\ne r_2.
\]

From (2),

\[
B
=
jQ_c
\left(
\frac{r_2}{j-r_2}
-
\frac{r_1}{j-r_1}
\right)
-
\left(
\frac{r_2^2q_2}{j-r_2}
-
\frac{r_1^2q_1}{j-r_1}
\right).
\tag{4}
\]

The coefficient of \(Q_c\) is

\[
\frac{
j^2(r_2-r_1)
}{
(j-r_1)(j-r_2)
}.
\tag{5}
\]

On the clean chart

\[
j\ne0,r_1,r_2
\]

this is nonzero.

Therefore fixed

\[
(B,j)
\]

determines \(Q_c\) uniquely.

Equation (1) then determines

\[
s^2
=
\frac{4(Q_c-\kappa)-j^2}{3},
\]

so there are at most two values of \(s\), hence at most two source chord residues \((x,y)\).

There are at most \(p-1\) possible nonzero gaps \(j\).

Thus

\[
\boxed{
\#\{c\bmod p:B(c)=B\}
\le
2p
}
\tag{6}
\]

on this branch.

---

## 3. Equal target gaps: fixed \(B\) gives at most one gap and \(O(p)\) source residues

Assume

\[
r_1=r_2=r.
\]

The existing exact calculation gives

\[
-\frac Br\,j
=
r(q_2-q_1)-B.
\tag{7}
\]

For distinct live target chords with the same nonzero gap,

\[
q_1\ne q_2.
\]

If

\[
B=0,
\]

equation (7) has no live solution.

If

\[
B\ne0,
\]

equation (7) fixes the source gap \(j\) uniquely.

For one fixed nonzero residue gap \(j\), there are at most \(p\) ordered source chord residues

\[
(x,y)
\in\mathbf F_p^2
\]

with \(x-y=j\).

Hence again

\[
\boxed{
\#\{c\bmod p:B(c)=B\}
\le
p.
}
\tag{8}
\]

---

## 4. Root injectivity and center completion

On the bank-first globally root-injective carrier, each residue root has at most one retained physical lift.

Thus the residue bounds (6)--(8) are also bounds for physical source chords.

The high-center physical convention may require completion of one selected source chord to a full source record/center.

The existing binary cubic-difference theorem gives only

\[
M^{o(1)}
\]

such completions.

Therefore uniformly in the fixed live target pair and \(B\),

\[
\boxed{
\#\{\text{physical centers }c:B(c)=B\}
\le
M^{o(1)}p.
}
\tag{9}
\]

No absolute voltage \(z_1\) is disclosed here.

This is weaker than the \(M^{o(1)}\) \((z_1,B)\)-fibre theorem, but it is exactly the fibre needed for zero-curl rectangles.

---

## 5. B04-voltage zero curl is equality of the derivative colour

Take two physical source centers \(c,c'\).

The additive rectangle curl against fixed targets \(d_1,d_2\) is

\[
\Delta\zeta
=
\zeta(c,d_1)
+
\zeta(c',d_2)
-
\zeta(c,d_2)
-
\zeta(c',d_1).
\]

Rearrange:

\[
\Delta\zeta
=
B(c')-B(c).
\tag{10}
\]

Hence

\[
\boxed{
\Delta\zeta=0
\iff
B(c)=B(c').
}
\tag{11}
\]

So the zero-curl relation is exactly a same-fibre collision of the genuine additive derivative colour.

---

## 6. Zero-curl pair count

Let \(\mathcal C\) be any physical source-center set of size

\[
N.
\]

For one fixed target pair define

\[
n_B
=
\#\{c\in\mathcal C:B(c)=B\}.
\]

By (9),

\[
n_B\le M^{o(1)}p.
\]

The number of ordered zero-curl source pairs is

\[
\sum_B n_B^2.
\]

Using

\[
\sum_Bn_B=N,
\]

\[
\boxed{
\sum_Bn_B^2
\le
(\max_Bn_B)N
\le
M^{o(1)}pN.
}
\tag{12}
\]

This is a direct physical count.

---

## 7. Superwide consequence

At a root-scale prime

\[
p=n^{1+o(1)},
\]

suppose

\[
N\ge n^{1+\eta}
\]

for fixed \(\eta>0\).

The complete ordered source-pair scale is \(N^2\).

Equation (12) gives zero-curl fraction

\[
\boxed{
\frac{
\#\{(c,c'):\Delta\zeta=0\}
}{
N^2
}
\le
n^{-\eta+o(1)}.
}
\tag{13}
\]

Thus a superwide moving-center physical matrix cannot have B04-voltage zero curl on more than a power-small fraction of its source pairs for any fixed distinct target pair.

---

## 8. Exact spectral extremizer is therefore excluded on a superwide moving-center carrier

The verifier's exact common-rank-one theorem says:

if the same multiplicative character supports two distinct additive frequencies at exact rank one, then

\[
\Delta\zeta=0
\]

on **every** live \(2\times2\) rectangle of the physical matrix.

Fix any two target columns.

If the source side has

\[
N\ge n^{1+\eta},
\]

then all \(N^2\) source pairs would be zero-curl.

But (12) allows only

\[
M^{o(1)}pN
=
n^{1+o(1)}N.
\]

For \(N\gg pM^{o(1)}\), this is impossible.

Therefore:

\[
\boxed{
\text{a superwide moving-center physical port matrix cannot be exactly rank one at two distinct }\xi
\text{ for the same }\chi.
}
\tag{14}
\]

This removes the exact spectral extremizer directly, without passing through the CRT heavy-strip inverse.

---

## 9. Weighted version

Let nonnegative source weights be

\[
u_c.
\]

For one derivative-colour fibre,

\[
\left(
\sum_{c:B(c)=B}u_c
\right)^2
\le
n_B
\sum_{c:B(c)=B}u_c^2.
\]

Using (9) and summing \(B\),

\[
\boxed{
\sum_B
\left(
\sum_{c:B(c)=B}u_c
\right)^2
\le
M^{o(1)}p
\sum_cu_c^2.
}
\tag{15}
\]

This is the natural Hilbert-form collision bound for the B04 additive derivative.

It preserves arbitrary source weights; no uniformization is required.

---

## 10. Relation to the quantitative near-rank theorem

The repeated-frequency minor estimate proves that, for \(L\) additive frequencies at one \(\chi\),

\[
\text{nonzero B04-curl four-amplitude mass}
\le
3\rho(p/L)^2H^2.
\]

Equation (15) controls the complementary **zero-curl** collision sector.

Thus the exact next quantitative splice is now properly typed:

\[
\boxed{
\text{small minor energy}
+
\text{B04 derivative-fibre collision bound}.
}
\]

No CRT score-curl identification is needed.

What remains is to express the spectral four-amplitude measure in the source-weight form of (15), or to dyadically regularize it without losing the target power.

---

## 11. Verifier verdict

**PROVED**

For fixed live targets \(d_1,d_2\),

\[
\boxed{
\#\{c:B(c)=B\}
\le
M^{o(1)}p.
}
\]

Hence

\[
\boxed{
\#\{\text{B04-voltage-zero source pairs}\}
\le
M^{o(1)}pN.
}
\]

**CONSEQUENCE**

The exact common-rank-one spectral extremizer is impossible on any root-scale superwide moving-center source \(N\gg pM^{o(1)}\).

**LIVE P0**

Combine the quantitative nonzero-curl minor-energy estimate with the weighted derivative-fibre collision inequality (15) on the actual moving-center amplitude measure.

The unrestricted scalar eighth remains OPEN.
