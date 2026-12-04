# B09/A02 centered scalar covariance — exact Hilbert insertion before literal Mellin holonomy

**Branch:** \`research/b09-a02-all-holonomy-mellin-energy-20261204\`  
**Status:** PROVED exact placement of the centered hard-level scalar kernel inside the literal B09 one-character transform, with arbitrary original physical coefficients retained. The remaining generic issues are weighted effective support and the lower/inverse size of the centered component; the nongeneric issue is the rich modular rank-one B09 correspondence.

Main already proves that the correct hard-level scalar centering is
\[
K^\circ(t,t')
=
R_{t'-t}
-
\frac{R_tR_{t'}}{R_0}.
\tag{1}
\]

It also identifies the exact probability measure
\[
d\mu(\alpha)
=
\frac{|S(\alpha)|^4}{R_0}\,d\alpha
\tag{2}
\]
and the centered phase
\[
\boxed{
\psi_t(\alpha)
=
e(-\alpha t)-m_t,
\qquad
m_t=\frac{R_t}{R_0},
}
\tag{3}
\]
for which
\[
\boxed{
\frac{K^\circ(t,t')}{R_0}
=
\langle \psi_t,\psi_{t'}\rangle_{L^2(\mu)}.
}
\tag{4}
\]

The purpose of this note is to place (4) on the **same physical ladder atoms** as the literal B09 character, without changing any row weight and without taking a positive square first.

---

## 1. Physical ladder atoms and original coefficient Hilbert space

Fix one bank-first root-injective marked hard cell and one retained parallel-ladder/full-label cell.

Let
\[
\mathcal E
\]
be its actual transition-distinct physical atoms.

For every
\[
e\in\mathcal E
\]
retain:

- its actual roots and chord states;
- its original exact hard scalar label
  \[
  t(e);
  \]
- its original row/pad coefficient;
- exact lift and full-label provenance;
- all A02/B03 selectors;
- every nondistinguished physical coordinate needed to realize the full ladder.

Put all data other than the scalar frequency variable \(\alpha\) in a Hilbert space
\[
\mathcal H_{\rm phys}.
\]

Let
\[
h_e\in\mathcal H_{\rm phys}
\]
be the **actual coefficient vector** of \(e\).  No assumption of equal coefficients is made.

In particular, if the source carries original reciprocal row factors, they remain inside \(h_e\); if one works on the legal bank-padded sub-source, its predeclared \(H_g\)-coefficient remains inside \(h_e\).  Nothing below replaces one by the other.

---

## 2. Tensor the exact centered scalar phase onto the same atom

Define
\[
\boxed{
A_e
=
\psi_{t(e)}
\otimes h_e
\in
L^2(\mu)\otimes\mathcal H_{\rm phys}.
}
\tag{5}
\]

Then for any two physical atoms \(e,f\),
\[
\begin{aligned}
\langle A_e,A_f\rangle
&=
\langle\psi_{t(e)},\psi_{t(f)}\rangle_{L^2(\mu)}
\,
\langle h_e,h_f\rangle_{\rm phys}\\
&=
\boxed{
\frac{K^\circ(t(e),t(f))}{R_0}
\,
\langle h_e,h_f\rangle_{\rm phys}.
}
\end{aligned}
\tag{6}
\]

Thus the centered scalar covariance is not inserted by a formal subtraction in a positive count.  It is an honest Hilbert inner product on the original physical atoms.

Cauchy gives the exact coefficient majorant
\[
\boxed{
|\langle A_e,A_f\rangle|
\le
\|A_e\|\,\|A_f\|.
}
\tag{7}
\]

The natural weighted-KST vertex weight is therefore
\[
\boxed{
w_e=\|A_e\|
=
\|\psi_{t(e)}\|_{L^2(\mu)}\,
\|h_e\|_{\rm phys}.
}
\tag{8}
\]

No physical row factor has been removed.

---

## 3. The B09 holonomy is independent of the scalar Fourier variable

For two ladder transitions \(e,f\), the literal holonomy
\[
H_{\rm B09}(e,f)
\in\mathbf F_p^\times
\]
is a rational function only of the physical chord states modulo the genuine B09 prime.

It does not depend on
\[
\alpha\in\mathbb T
\]
from the scalar switch measure (2).

Therefore multiplication by
\[
\chi(H_{\rm B09}(e,f))
\]
commutes with the \(L^2(\mu)\) tensor factor.

This is the exact placement statement:
\[
\boxed{
\text{scalar centering in }L^2(\mu)
\quad\text{and}\quad
\text{literal B09 Mellin twisting}
\text{ may be performed in either order}.
}
\tag{9}
\]

There is no projection-order loss.

---

## 4. Centering is exact before the one-character sum

For a multiplicative character \(\chi\), define the centered physical holonomy contraction
\[
\boxed{
\mathcal B_\chi^\circ
=
\sum_{(e,f)\in\mathcal G}
\langle A_e,A_f\rangle\,
\chi(H_{\rm B09}(e,f)),
}
\tag{10}
\]
where \(\mathcal G\) is any retained good-pair family.

Using (6),
\[
\mathcal B_\chi^\circ
=
\frac1{R_0}
\sum_{(e,f)\in\mathcal G}
K^\circ(t(e),t(f))
\,
\langle h_e,h_f\rangle
\chi(H_{\rm B09}(e,f)).
\tag{11}
\]

Equation (10) is already a literal one-character signed object.  No positive-to-signed inference has been made.

The all-holonomy weighted Mellin theorem applies directly with pair coefficients
\[
c_{e,f}=\langle A_e,A_f\rangle
\]
and vertex weights (8).

---

## 5. Exact principal-plus-centered split on the same physical contraction

Before centering, use the raw scalar phase
\[
e(-\alpha t)
=
m_t+\psi_t(\alpha).
\tag{12}
\]

Because
\[
\mathbb E_\mu\psi_t=0,
\]
the scalar Gram splits orthogonally:
\[
\boxed{
\frac{R_{t'-t}}{R_0}
=
m_t\overline{m_{t'}}
+
\langle\psi_t,\psi_{t'}\rangle.
}
\tag{13}
\]

Tensoring with the same physical coefficient and the same B09 character gives an exact decomposition
\[
\boxed{
\mathcal B_\chi^{\rm raw}
=
\mathcal B_\chi^{\rm rank1}
+
\mathcal B_\chi^\circ.
}
\tag{14}
\]

Here
\[
\mathcal B_\chi^{\rm rank1}
=
\sum_{e,f}
m_{t(e)}\overline{m_{t(f)}}
\,
\langle h_e,h_f\rangle
\chi(H(e,f)),
\tag{15}
\]
and \(\mathcal B_\chi^\circ\) is (10).

There are no mixed terms: the rank-one scalar direction and the centered \(L^2(\mu)\) direction are orthogonal **before** the physical B09 contraction is synthesized.

This is the lawful version of “subtract the hard-level principal mode”.

---

## 6. Generic all-holonomy energy upper with the centered coefficient

On the uniform generic all-holonomy codegree branch from the companion checkpoint, put
\[
W_\circ
=
\sum_{e\in\mathcal E}\|A_e\|,
\qquad
\beta_\circ
=
\max_e\|A_e\|,
\qquad
R_{\infty,\circ}
=
W_\circ/\beta_\circ.
\tag{16}
\]

The all-holonomy weighted Mellin theorem gives
\[
\boxed{
\frac1{p-1}
\sum_\chi
|\mathcal B_\chi^\circ|^2
\ll_P
\left(
R_{\infty,\circ}^{-1}
+
\sqrt{\frac n{R_{\infty,\circ}}}
\right)
W_\circ^4.
}
\tag{17}
\]

The same bound holds with the principal multiplicative character deleted.

Equation (17) is now genuinely a bound on the **centered scalar source twisted by the literal moving-denominator B09 phase**.

It uses:

- the real scalar \(K^\circ\);
- the real physical B09 denominator;
- the real B09 prime;
- the same actual ladder roots;
- and the same original coefficient Hilbert vectors.

---

## 7. What small centered effective support means

There are two independent reasons why
\[
R_{\infty,\circ}
\]
could be small.

### A. Physical coefficient concentration

The original
\[
\|h_e\|
\]
may concentrate on a short heavy-transition set.  This is an original row-weight inverse and must be attacked with row arithmetic, not by replacing \(N_g\) by a common pad.

### B. Scalar centering degeneracy

Even if the physical coefficients are spread,
\[
\|\psi_{t(e)}\|_{L^2(\mu)}
\]
could be very small on a heavy set.

Since
\[
\boxed{
\|\psi_t\|_{L^2(\mu)}^2
=
1-\left|\frac{R_t}{R_0}\right|^2,
}
\tag{18}
\]
this means
\[
R_t
=
(1-o(1))R_0
\]
on many relevant nonzero shifts.

That is a genuine near-translation-invariance inverse for the original chord multiplicity vector
\[
r(s),
\]
not a normalization artefact.

Thus the small-\(R_{\infty,\circ}\) branch has an explicit arithmetic meaning and should not be silently dyadicized away.

---

## 8. Relation to the top-word support

On an excess-carrying top full-label word, main gives
\[
K
\ge
n^{1+\Delta/2-o(1)}.
\tag{19}
\]

If neither concentration inverse in Section 7 occurs, so that
\[
R_{\infty,\circ}
\ge
K\,M^{-o(1)},
\tag{20}
\]
then (17) becomes
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}
|\mathcal B_\chi^\circ|^2
\ll
n^{-\Delta/4+o(1)}
W_\circ^4.
}
\tag{21}
\]

Thus the generic top-word centered B09 energy has the same fixed-power deficit as the combinatorial principal graph, now with correct scalar centering and correct row weights.

No extra denominator menu or row-count factor appears.

---

## 9. Remaining inverse branches

After the bank-first root-injective placement and this centered Hilbert insertion, a large generic centered B09 contribution can survive only through one of:

1. **rich modular B09 correspondence:** some \((e_1,e_2,\rho)\) has \(>C_Pn\) actual common neighbours on the modular rank-one component;
2. **heavy original physical coefficient:** \(R_{\infty,\circ}\) is small because \(\|h_e\|\) concentrates;
3. **near-translation-invariant scalar source:** \(R_{\infty,\circ}\) is small because \(\|\psi_t\|\) is small;
4. **centered lower-transfer gap:** the original scalar excess may fail to force a large \(\mathcal B_\chi^\circ\) after the separately-paid rank-one scalar term is removed.

These are now typed alternatives.  “moving denominator” is no longer one of them.

---

## 10. Guardrails

This checkpoint never:

- inserts \(K^\circ\) inside a positive path count;
- freezes the moving B09 denominator;
- replaces the literal B09 phase by a bare resultant;
- replaces \(N_g\) by crossed-row populations;
- promotes one-prime congruence to an integer equation;
- counts the scalar rank-one projection a second time.

**Main scalar theorem remains OPEN.**
