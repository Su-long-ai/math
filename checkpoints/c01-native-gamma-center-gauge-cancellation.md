# C01 checkpoint — native additive \(\gamma\) survives the first Cauchy only as an outer-pair gauge

**Status: PROVED exact operator-placement correction. The algebraic generic rank theorem for \((C,Z,Q)\) remains valid, but the current symmetric two-port amplification cannot use \(C_{\rm center}\) as its third center-sensitive spectral coordinate. Scalar eighth remains OPEN.**

The preceding placement audit noted that the integrated two-port operators are
written only in the physical Mellin character \(\chi\), or in
\((\xi_{\rm voltage},\chi)\).

One might try to repair this by simply retaining the native additive
frequency \(\gamma\) from the A01/A03 difference-state formula throughout
C04 checkpoint 35.

This can indeed be done.

But the exact calculation gives the opposite of the hoped-for conclusion:

> after the first centerwise Cauchy/wedge amplification, the center score
> \(C_r\) is a pure diagonal gauge and cancels identically.  The surviving
> \(\gamma\)-phase depends only on the **two outer records**.

Thus the already-legitimate native \(\gamma\) does not make the current
two-port center map \((C_r,Z_r,Q_r)\) spectrally visible.

---

## 1. Exact native \((\gamma,\chi)\) atom phase

The exact nonprincipal A01 block is
\[
\mathcal Q_{\rm np}
=
\frac1{q(q-1)}
\sum_{\gamma}
\sum_{\chi\ne1}
\left|
\sum_{r,s}
f_rf_s\,
e_q\!\bigl(-\gamma(C_r-C_s)\bigr)
\chi\!\bigl(W_\square(r,s)\bigr)
\right|^2.
\tag{1}
\]

Here
\[
W_\square(r,s)
=
\bigl(A_r-A_s\bigr)\bigl(B_r-B_s\bigr)
\]
up to the fixed repository sign convention.

Therefore on one same-level physical covariance atom \((r,s)\) the complete
native unit phase may be written
\[
\boxed{
\phi_{\gamma,\chi}(r,s)
=
e_q\!\bigl(-\gamma(C_r-C_s)\bigr)
\psi_\chi(r,s),
}
\tag{2}
\]
where
\[
|\psi_\chi(r,s)|\le1
\]
contains the one physical multiplicative/B09 character and every remaining
unit gauge.

The original reciprocal-row amplitude is unaffected.

---

## 2. Retaining \(\gamma\) through the first C04 Cauchy is legal

At one center record \(r\), define
\[
L_{\gamma,\chi}(r)
=
\sum_s
\frac{\phi_{\gamma,\chi}(r,s)}
{N_{g(s)}}.
\tag{3}
\]

Then
\[
L_{\gamma,\chi}(r)
=
e_q(-\gamma C_r)
\sum_s
\frac{
e_q(\gamma C_s)\psi_\chi(r,s)
}{
N_{g(s)}
}.
\tag{4}
\]

So the same Cauchy step used in C04 checkpoint 35 works for every
\((\gamma,\chi)\):
\[
|\mathcal S_{\gamma,\chi}|^2
\le
Dn^2\,
\mathcal P_{\gamma,\chi},
\]
with
\[
\mathcal P_{\gamma,\chi}
=
\sum_r
\frac{|L_{\gamma,\chi}(r)|^2}{N_{g(r)}^2}.
\tag{5}
\]

Averaging over both genuine frequency families introduces no extra field-size
loss.

Thus the issue is **not** that \(\gamma\) cannot be carried through the first
amplification.

---

## 3. The center score cancels exactly in the wedge

Expand one centerwise square:
\[
\begin{aligned}
|L_{\gamma,\chi}(r)|^2
={}&
\sum_{s,u}
\frac{
\phi_{\gamma,\chi}(r,s)
\overline{\phi_{\gamma,\chi}(r,u)}
}{
N_{g(s)}N_{g(u)}
}.
\end{aligned}
\]

Insert (2):
\[
\begin{aligned}
\phi_{\gamma,\chi}(r,s)
\overline{\phi_{\gamma,\chi}(r,u)}
={}&
e_q\!\left(
-\gamma(C_r-C_s)
+\gamma(C_r-C_u)
\right)\\
&\times
\psi_\chi(r,s)
\overline{\psi_\chi(r,u)}.
\end{aligned}
\]

The center score cancels:
\[
\boxed{
\phi_{\gamma,\chi}(r,s)
\overline{\phi_{\gamma,\chi}(r,u)}
=
e_q\!\bigl(\gamma(C_s-C_u)\bigr)
\psi_\chi(r,s)
\overline{\psi_\chi(r,u)}.
}
\tag{6}
\]

Equation (6) is exact.

Therefore every two-port wedge through the same center carries native
additive phase
\[
\boxed{
e_q\!\bigl(\gamma(C_s-C_u)\bigr),
}
\tag{7}
\]
which depends only on the ordered outer pair \((s,u)\).

For fixed outers, it is constant as the center \(r\) varies.

---

## 4. Cross-code refinement does not restore \(C_r\)

Resolve the two atom edges by the exact C02 codes
\[
\sigma=\lambda(r,s),
\qquad
\tau=\lambda(r,u).
\]

On one fixed exact level, C01 checkpoint
\`4aac4475...\` gives
\[
\lambda(r,s)
=
\mathcal C(s)-\mathcal C(r),
\]
\[
\lambda(r,u)
=
\mathcal C(u)-\mathcal C(r).
\]

Hence
\[
\tau-\sigma
=
\mathcal C(u)-\mathcal C(s),
\]
again independent of \(r\).

This is the code-theoretic version of the same cancellation in (6).

So retaining the exact cross-code as a deterministic HBL decoration does not
turn the native \(\gamma\) into a center-sensitive frequency.

---

## 5. Port splitting and common-boundary amplification preserve the gauge cancellation

The random/deterministic port split only deletes terms from the wedge
expansion.  It does not change (6).

For a retained two-port walk
\[
W=(s-r-u),
\]
the native additive factor is therefore
\[
\boxed{
\Gamma_\gamma(W)
=
e_q\!\bigl(\gamma(C_s-C_u)\bigr).
}
\tag{8}
\]

If two walks \(W,W'\) are paired in the common-boundary HS square, the
relative native additive factor is
\[
\Gamma_\gamma(W)
\overline{\Gamma_\gamma(W')}
=
e_q\!\left(
\gamma[
C_s-C_u-C_{s'}+C_{u'}
]
\right).
\tag{9}
\]

No center score occurs.

In particular, on the synchronized CRT subfamily where one fixes the same
outer pair \((s,u)\) and varies the center, (9) is identically \(1\).

Thus native score orthogonality cannot distinguish those centers.

---

## 6. Adding the genuine voltage frequency does not change this conclusion

C08 checkpoint 20 legitimately twists one walk by
\[
e_q(\xi Z(W))\chi(Q(W)).
\]

Retaining the native additive factor as well would give
\[
e_q\!\bigl(
\gamma(C_s-C_u)+\xi Z(W)
\bigr)
\chi(Q(W)).
\tag{10}
\]

The voltage \(Z(W)\) and quotient phase \(Q(W)\) remain center-sensitive.

The native score factor in (10) does not.

Therefore the actual center-sensitive spectral state is still only
\[
\boxed{
(Z,Q)
}
\]
for fixed outers.

The coordinate
\[
C_r
\]
from the algebraic map
\[
(X,j_1,j_2)\mapsto(C_r,Z,Q)
\]
is not supplied by the current \(\gamma\)-frequency after the symmetric
wedge is formed.

---

## 7. Exact implication for the generic rank-three theorem

Main checkpoint \`dec6f6b\` proves
\[
(C_r,Z,Q)
\]
generically determines the center up to bounded degree.

That remains a useful algebraic theorem.

But the current signed two-port operator sees, for fixed outers,
\[
(Z,Q)
\]
together with a \(\gamma\)-gauge independent of the center.

Hence the present operator has the old 3-to-2 center geometry.

One cannot infer an aggregate center codegree from the rank-three theorem
without adding a new, non-gauge center-sensitive observable or changing the
operator order.

Formally:
\[
\boxed{
\text{native }\gamma
\text{ is present}
\quad\text{but}\quad
\partial_{C_r}\Gamma_\gamma(W)=0
}
\tag{11}
\]
on the two-port wedge.

This is stronger than saying that \(\gamma\) was omitted from notation.

---

## 8. Why an asymmetric one-port use of \(\gamma\) would be a new theorem

Before forming
\[
|L_{\gamma,\chi}(r)|^2,
\]
one factor does contain
\[
e_q(-\gamma C_r).
\]

So one could ask for an **asymmetric** factorization which applies a
center-sensitive theorem to one port before conjugate multiplication.

But this is not the current C04/C08 two-port HS operator.

A valid asymmetric route must prove:

1. the original scalar lower remains large in that asymmetric norm;
2. the unused/conjugate port may be synthesized without undoing the gain;
3. the reciprocal-row normalization is preserved.

No such theorem is presently integrated.

Therefore it must be treated as a new successor, not as an interpretation of
the existing symmetric two-port construction.

---

## 9. Corrected live frontier

The following are now exact.

### Proved
- native \((\gamma,\chi)\) may be retained through the first Cauchy;
- in the centerwise wedge, \(C_r\) cancels identically;
- cross-code diagonal-translation structure exhibits the same cancellation;
- voltage \(Z\) and quotient phase \(Q\) remain genuine center-sensitive
  two-port coordinates.

### Consequently
- classifying the Jacobian rank-drop locus of
  \((C_r,Z,Q)\) is **not yet** the next operator bottleneck;
- the current symmetric two-port carrier still has the genuine 3-to-2
  \((Z,Q)\) center dimension.

### Valid successors
1. prove an asymmetric one-port native-score Bessel/TT* estimate before the
   center gauge cancels;
2. exploit the exact-code diagonal-translation structure to control center
   synthesis without Fourierizing \(C_r\);
3. prove synchronized two-port strictness directly in \((Z,Q)\).

No additional fixed-\((Z,Q)\) pointwise fibre theorem is required.
