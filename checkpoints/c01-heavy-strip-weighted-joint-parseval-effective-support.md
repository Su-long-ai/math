# C01 checkpoint — weighted joint Parseval, effective support, and the exact \(P\to Q\) normalization barrier

**Status: PROVED exact weighted positive-to-signed identity. Scalar eighth remains OPEN.**

This is the weighted version of
\`c01-heavy-strip-joint-nonprincipal-parseval-lower.md\`.

It answers the normalization question exactly:

> the genuine joint \((\gamma,\chi,\xi_H)\) transform recovers the
> **pair-atom \(\ell^2\) mass** with no field-size loss whenever the effective
> pair support is \(<q\); it does not in general recover the positive linear
> pair mass.

Thus any remaining loss is typed as a physical \(P\to Q\) concentration
problem, not as a character/projector problem.

---

## 1. Weighted pair atoms

Work on one canonical root-private same-\(h\) strip.

Let \(\mathcal P\) be its retained nonzero-product ordered leaf pairs.
Give each pair atom \(e\in\mathcal P\) a nonnegative physical coefficient
\[
a_e\ge0.
\]

For the genuine labels
\[
x(e)=(\tau_e,H_e,c_e)
\in
\mathbf F_q\times\mathbf F_q\times\mathbf F_q^\times
\]
define the cell mass
\[
M_{\tau,H,c}
=
\sum_{\substack{e\in\mathcal P\\x(e)=(\tau,H,c)}}a_e.
\tag{1}
\]

Also put
\[
M_{\tau,H}
=
\sum_{c\ne0}M_{\tau,H,c}.
\tag{2}
\]

Define the two basic positive quantities
\[
\boxed{
P:=\sum_{e\in\mathcal P}a_e
}
\tag{3}
\]
and
\[
\boxed{
Q:=\sum_{e\in\mathcal P}a_e^2.
}
\tag{4}
\]

The effective number of pair atoms is
\[
\boxed{
N_{\rm eff}
:=
\frac{P^2}{Q}
}
\tag{5}
\]
when \(Q>0\).

---

## 2. Exact joint spectral identity

For
\[
\gamma,\xi\in\mathbf F_q,
\qquad
\chi\in\widehat{\mathbf F_q^\times},
\]
set
\[
S_{\gamma,\xi,\chi}
=
\sum_{e\in\mathcal P}
a_e\,
e_q(\gamma\tau_e+\xi H_e)\,
\chi(c_e).
\tag{6}
\]

Orthogonality gives
\[
\frac1{q^2(q-1)}
\sum_{\gamma,\xi,\chi}
|S_{\gamma,\xi,\chi}|^2
=
\sum_{\tau,H,c}M_{\tau,H,c}^2.
\tag{7}
\]

The principal multiplicative character contributes
\[
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
|S_{\gamma,\xi,1}|^2
=
\frac1{q-1}
\sum_{\tau,H}M_{\tau,H}^2.
\tag{8}
\]

Hence the exact nonprincipal joint spectral mass is
\[
\boxed{
\mathcal V_{\rm np}
:=
\frac1{q^2(q-1)}
\sum_{\gamma,\xi}
\sum_{\chi\ne1}
|S_{\gamma,\xi,\chi}|^2
=
\sum_{\tau,H,c}M_{\tau,H,c}^2
-
\frac1{q-1}
\sum_{\tau,H}M_{\tau,H}^2.
}
\tag{9}
\]

No approximation has occurred.

---

## 3. Universal weighted lower

Inside every cell,
\[
\left(\sum_{e\in{\rm cell}}a_e\right)^2
\ge
\sum_{e\in{\rm cell}}a_e^2
\]
because the coefficients are nonnegative.

Summing cells,
\[
\boxed{
\sum_{\tau,H,c}M_{\tau,H,c}^2
\ge
Q.
}
\tag{10}
\]

Also
\[
\sum_{\tau,H}M_{\tau,H}=P,
\]
so
\[
\sum_{\tau,H}M_{\tau,H}^2
\le
P^2.
\tag{11}
\]

Therefore
\[
\boxed{
\mathcal V_{\rm np}
\ge
Q-\frac{P^2}{q-1}
=
Q\left(
1-\frac{N_{\rm eff}}{q-1}
\right).
}
\tag{12}
\]

This is the exact weighted bridge.

In particular, if
\[
\boxed{
N_{\rm eff}\le\frac{q-1}{2},
}
\tag{13}
\]
then
\[
\boxed{
\mathcal V_{\rm np}\ge\frac Q2.
}
\tag{14}
\]

Thus the normalized joint average contains a genuine nonprincipal mode at
the pair-\(\ell^2\) scale \(Q\), with no \(q\)-pigeonhole loss.

---

## 4. Sharpness of the \(P\to Q\) loss

The lower (12) cannot be upgraded from \(Q\) to \(P\) in general.

Take \(T<q\) pair atoms with equal coefficient
\[
a_e=\alpha
\]
and all triples
\[
(\tau_e,H_e,c_e)
\]
distinct.

Then
\[
P=\alpha T,
\qquad
Q=\alpha^2T,
\qquad
N_{\rm eff}=T.
\]

The joint spectral variance is
\[
\mathcal V_{\rm np}
=
\alpha^2T
-
O(\alpha^2T^2/q)
\asymp Q.
\]

So even in the maximally dispersed physical-label model,
\[
\boxed{
\mathcal V_{\rm np}\asymp Q,
}
\]
while
\[
P/Q=1/\alpha
\]
may be arbitrarily large.

This is the weighted version of the projection-order warning: joint
orthogonality removes the field-size loss, but it cannot change the
homogeneity of the coefficients.

---

## 5. Product leaf weights

A common physical situation is that the pair atom
\[
e=(j,k)
\]
has coefficient
\[
a_{jk}=w_jw_k,
\qquad j\ne k,
\tag{15}
\]
for nonnegative leaf weights \(w_j\).

Put
\[
W_1=\sum_j w_j,
\qquad
W_2=\sum_j w_j^2,
\qquad
W_4=\sum_j w_j^4.
\tag{16}
\]

Then, before the nonzero-axis deletion,
\[
\boxed{
P
=
W_1^2-W_2,
}
\tag{17}
\]
and
\[
\boxed{
Q
=
W_2^2-W_4.
}
\tag{18}
\]

Hence the effective pair support is
\[
\boxed{
N_{\rm eff}
=
\frac{(W_1^2-W_2)^2}
{W_2^2-W_4}.
}
\tag{19}
\]

On a diffuse leaf-weight block where
\[
W_2=o(W_1^2),
\qquad
W_4=o(W_2^2),
\]
this is
\[
\boxed{
N_{\rm eff}
\asymp
\left(\frac{W_1^2}{W_2}\right)^2.
}
\tag{20}
\]

Thus the pair-support square-root threshold
\[
N_{\rm eff}\lesssim q
\]
is equivalently the leaf effective-support condition
\[
\boxed{
\frac{W_1^2}{W_2}
\lesssim
q^{1/2}.
}
\tag{21}
\]

For equal leaf weights this reduces to
\[
m\lesssim q^{1/2},
\]
exactly the unweighted theorem.

---

## 6. What the relative-native-frame upper must now beat

The recent 84-target relative-frame theorem is an **upper** input for the
same \((\chi,\xi_H)\) geometry.

Checkpoint (14) shows the lower supplied by the positive strip is
\[
\asymp Q,
\]
not \(\asymp P\).

Therefore there are only two possibilities.

### A. \(Q\) is already above the scalar target

Then the genuine relative-\(H\) TT\(^*\) upper can potentially contradict
the strip directly.  All character/projector placement is now legitimate.

### B. \(Q\) is below target while \(P\) is large

Then the remaining obstruction is exactly
\[
\boxed{
P\gg Q^{1/2}
}
\]
or, in leaf variables, a large effective support
\[
W_1^2/W_2.
\]

That is a **positive weight-dispersion problem**.  No sharper fixed-mode
target fibre can recover the missing \(P/Q\) factor.

This is the normalization gate requested by the current handoff.

---

## 7. Dyadic leaf block

If
\[
\beta\le w_j<2\beta
\]
on a block of \(m\) leaves, then
\[
W_1\asymp\beta m,
\qquad
W_2\asymp\beta^2m,
\qquad
W_4\asymp\beta^4m.
\]

Therefore
\[
P\asymp\beta^2m^2,
\qquad
Q\asymp\beta^4m^2,
\qquad
N_{\rm eff}\asymp m^2.
\tag{22}
\]

The joint signed lower is
\[
\mathcal V_{\rm np}\gg\beta^4m^2
\tag{23}
\]
throughout
\[
m^2\ll q.
\]

The positive pair mass is
\[
P\asymp\beta^2m^2.
\]

So the unavoidable normalization gap is exactly
\[
\boxed{
\frac{P}{\mathcal V_{\rm np}}
\asymp
\beta^{-2}.
}
\tag{24}
\]

Any global closure must account for this factor from the original scalar
normalization; it cannot be attributed to \(q\)-character or
relative-\(H\) projection.

---

## 8. Strategic consequence

The synchronized heavy-strip route is now separated into two independent
questions:

1. **spectral placement:** solved at the lower-bound level by (9)--(14);
2. **weight homogeneity:** does the original scalar excess force pair
   \(\ell^2\) mass \(Q\) at the needed scale?

The next C01/main audit should therefore write the actual frozen CRT cell
coefficient \(w_{ij}\), the induced strip leaf weight, and the pair
coefficient \(a_{jk}\) explicitly, then evaluate (17)--(18) in those exact
units.

If \(Q\) is target-large, apply the relative-frame TT\(^*\) upper.
If \(Q\) is target-small, route the resulting large effective support to the
positive broad-code / carrier branch.

No additional character, voltage projector, or fixed-\(h\) fibre theorem is
needed.
