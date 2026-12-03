# C02 checkpoint — absolute additive voltage plus literal gap recovers a target chord modulo q with fibre at most two

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED native root-state recovery on the generic complementary-derivative lane.

Work with
\[
P_\kappa(T)=T^3+\kappa T
\]
over the live native field \(\mathbf F_q\).

Fix one physical source chord
\[
c=(x,y),
\qquad
j=x-y\ne0.
\]

Let one target chord be
\[
d=(z,w),
\qquad
r=z-w\ne0,
\]
with
\[
j-r\ne0.
\]

Let the genuine additive B04 voltage be
\[
\boxed{
\zeta
=
\frac{rD}{j-r},
}
\tag{1}
\]
where
\[
\boxed{
D
=
P_\kappa(x)-P_\kappa(y)
-
P_\kappa(z)+P_\kappa(w)
}
\tag{2}
\]
is the exact source-target score defect reduced modulo \(q\).

Then fixed
\[
\boxed{
(x,y),\ r,\ \zeta
}
\tag{3}
\]
determines the ordered target chord \((z,w)\) with fibre at most two over \(\mathbf F_q\).

Indeed,
\[
\boxed{
D
=
\zeta\frac{j-r}{r},
}
\tag{4}
\]
so the target score difference
\[
G_t
=
P_\kappa(z)-P_\kappa(w)
\]
is fixed:
\[
\boxed{
G_t
=
P_\kappa(x)-P_\kappa(y)-D.
}
\tag{5}
\]

Writing
\[
z=w+r,
\]
we get
\[
G_t
=
r\bigl(
3w^2+3rw+r^2+\kappa
\bigr).
\]

Since \(r\ne0\),
\[
\boxed{
3w^2+3rw+r^2+\kappa
=
G_t/r
}
\tag{6}
\]
is a quadratic equation in \(w\).

Therefore
\[
\boxed{
\#\{(z,w)\in\mathbf F_q^2:
z-w=r,\ \zeta(c,d)=\zeta\}
\le2.
}
\tag{7}
\]

This uses only the genuine additive voltage and literal target gap; no B09 quotient phase is needed.

---

## 1. Application to the complementary derivative split

Use the notation of
c02-complementary-derivative-absolute-voltage-or-qdiv.md.

For two translated outer records, suppose
\[
\mathcal R\not\equiv\mathcal R'\pmod q.
\]

Then the derivative pair
\[
B=\Delta\zeta_1,
\qquad
C=\Delta\zeta_2
\]
recovers
\[
\zeta_1,\zeta_2,\zeta_1',\zeta_2'
\]
absolutely in \(\mathbf F_q\).

The exact 16-factor chart already contains the literal complementary target gaps
\[
r_1,r_2,r_1',r_2',
\]
all q-units.

Apply (7) separately to each port.

Each target chord of the first record has at most two possible residue realizations, and each target chord of the translated record has at most two.

Thus, after the fixed finite role/orientation split,
\[
\boxed{
\text{generic complementary additive derivative data}
+
\text{literal gap data}
\Longrightarrow
O_P(1)
\text{ target-root residue states.}
}
\tag{8}
\]

If the two complementary target ports cover the four outer-record root roles, the full outer record modulo \(q\) is recovered with an absolute bounded fibre.

Even without using that final role identification, each individual target port is already a bounded native fibre.

---

## 2. Exact formula for the target quadratic

Substitute
\[
z=w+r.
\]

Then
\[
\begin{aligned}
P_\kappa(w+r)-P_\kappa(w)
&=
(w+r)^3-w^3+\kappa r\\
&=
3rw^2+3r^2w+r^3+\kappa r\\
&=
r(3w^2+3rw+r^2+\kappa).
\end{aligned}
\]

This proves (6).

The only possible loss of degree is when
\[
3=0
\]
in the native field. The active root-scale primes are large and exclude the finite bad-prime set, including \(q=3\).

So the bound two is uniform on the live prime range.

---

## 3. Relation to the all-target 32-fibre theorem

The integrated all-target theorem says fixed
\[
c,\ \zeta,\ \theta
\]
gives \(O_P(1)\) target chords across all boundaries.

The present result is different and stronger in the current exact-gap chart:

> if the literal target gap \(r\) is already retained, then the additive voltage \(\zeta\) alone gives fibre at most two.

So in the mixed exact/native P0, the multiplicative B09 coordinate is not needed merely to recover the target chord residue once the exact factor/gap coordinate survives.

This is precisely why the 16-factor exact chart should be kept until after the derivative equations are used.

---

## 4. Remaining projective-collision lane

If
\[
\mathcal R\equiv\mathcal R'\pmod q,
\]
the previous checkpoint does not recover the absolute voltages, so (7) cannot yet be applied.

That lane remains exactly:
\[
q\mid\mathcal N_{\rm proj}.
\]

Thus the current additive routing is:

### Generic
\[
q\nmid\mathcal N_{\rm proj}.
\]
Absolute voltages recovered, then each target chord residue has fibre \(\le2\).

### Exact projective collision
\[
\mathcal N_{\rm proj}=0.
\]
Characteristic-zero bounded-degree relation.

### Native-only projective collision
\[
0\ne\mathcal N_{\rm proj},
\qquad
q\mid\mathcal N_{\rm proj}.
\]
Explicit q-divisibility obstruction.

No operator-placement claim is made.

No global status or handoff file is edited.
