# C01 checkpoint — the same-carry scalar linear mass is exactly the principal native product-character mode

**Status: PROVED normalization/typing no-go for the current native S4 route. Scalar eighth remains OPEN.**

This checkpoint answers the latest main decision gate.

Let
\[
H_0(\tau,z)
\]
be the actual physical four-state array at zero exact carry difference from
the fixed-carry-difference support theorem:
\[
H_0(\tau,z)
=
\sum_{\substack{e,e':\,t_{e'}=t_e\\
C_{e'}-C_e=\tau\\
-(A_{e'}-A_e)(B_{e'}-B_e)=z}}
\omega_e\omega_{e'}\zeta_{e,e'},
\qquad |\zeta_{e,e'}|\le1.
\tag{1}
\]

All original pads/rows are already inside
\[
\omega_e=\frac{n^{-2}}{N_{g_e}}
\]
(or the frozen padded analogue).

The fixed-difference theorem proves
\[
\sum_{\tau,z}|H_0(\tau,z)|^2
\ll M^{o(1)}n^{-2}
\tag{2}
\]
on a typical critical prime, and the smaller-prime theorem proves the corresponding full untrimmed four-state ell-2 upper.

However, the original scalar Fourier integration at one prime produces the **linear same-carry pairing**
\[
\boxed{
\mathcal L_0
:=
\sum_{\substack{e,e'\\t_{e'}=t_e}}
\omega_e\omega_{e'}\zeta_{e,e'}
=
\sum_{\tau,z}H_0(\tau,z).
}
\tag{3}
\]

Equation (3) is an exact partition by the native four-state labels. It is
not the squared ell-2 norm in (2).

The main result is that the nonzero-product part of (3) is exactly the
**principal multiplicative-character coefficient** of the native product
variable z. Therefore every nonprincipal product-character C4 estimate is
orthogonal to the principal scalar mode unless one proves an additional
centered lower.

## 1. Separate the zero-product axis

Write
\[
\mathcal L_0
=
\mathcal L_0^{\times}
+
\mathcal L_0^{(0)},
\]
where
\[
\mathcal L_0^{\times}
=
\sum_{\tau}\sum_{z\in\mathbf F_p^\times}H_0(\tau,z),
\qquad
\mathcal L_0^{(0)}
=
\sum_{\tau}H_0(\tau,0).
\tag{4}
\]

The z=0 axis is the already-separate rank-one/coordinate-axis sector of
the A01 dual-hyperbola decomposition. Nothing below silently includes it
in multiplicative character orthogonality.

For z nonzero define the normalized Mellin transform
\[
\widehat H_0(\tau,\chi)
=
\sum_{z\ne0}H_0(\tau,z)\chi(z),
\qquad
\chi\in\widehat{\mathbf F_p^\times}.
\tag{5}
\]

Let 1 denote the principal character. Then identically
\[
\boxed{
\widehat H_0(\tau,1)
=
\sum_{z\ne0}H_0(\tau,z).
}
\tag{6}
\]

Summing tau,
\[
\boxed{
\mathcal L_0^{\times}
=
\sum_\tau
\widehat H_0(\tau,1).
}
\tag{7}
\]

Thus the scalar same-carry nonzero-product mass is not merely compatible
with the principal Mellin mode; it **is** that mode.

## 2. Exact centered decomposition

For each tau, put
\[
m_\tau
=
\frac{1}{p-1}
\widehat H_0(\tau,1)
=
\frac1{p-1}
\sum_{z\ne0}H_0(\tau,z),
\]
and
\[
H_0^\circ(\tau,z)
=
H_0(\tau,z)-m_\tau
\qquad(z\ne0).
\tag{8}
\]

Then
\[
\sum_{z\ne0}H_0^\circ(\tau,z)=0,
\]
and multiplicative Parseval gives
\[
\boxed{
\sum_{z\ne0}|H_0(\tau,z)|^2
=
\frac{|\widehat H_0(\tau,1)|^2}{p-1}
+
\frac1{p-1}
\sum_{\chi\ne1}
|\widehat H_0(\tau,\chi)|^2.
}
\tag{9}
\]

After summing tau,
\[
\boxed{
\|H_0\|_{\ell^2_{\tau,z\ne0}}^2
=
\frac1{p-1}\sum_\tau
|\widehat H_0(\tau,1)|^2
+
\|H_0^\circ\|_2^2.
}
\tag{10}
\]

The first term is the **principal spectral floor**. The second is the
only part on which nonprincipal product-character cancellation can act.

## 3. The current scalar lower does not force centered Mellin mass

The original Fourier integration in the physical carry variable gives a
same-carry quantity of the form
\[
\sum_t |b_{p,t}|^2,
\]
which, after expanding the same physical records and partitioning by
\((\tau,z)\), is (3) with the genuine phases.

Equation (7) shows that a lower bound for this quantity can be supported
entirely on
\[
\chi=1.
\]

There is no algebraic implication
\[
|\mathcal L_0^\times|\ \text{large}
\quad\Longrightarrow\quad
\sum_{\tau,\chi\ne1}
|\widehat H_0(\tau,\chi)|^2\ \text{large}.
\tag{11}
\]

Indeed a label-flat array
\[
H_0(\tau,z)=a_\tau
\qquad(z\ne0)
\tag{12}
\]
has
\[
\widehat H_0(\tau,\chi)=0
\quad(\chi\ne1),
\]
while
\[
\widehat H_0(\tau,1)=(p-1)a_\tau
\]
and the scalar linear mass is maximal for its ell-2 size.

This is an exact spectral countermodel to the inference (11). It is not
claimed to be a physical extremizer; none is needed to show that the
current lower-to-upper comparison is unjustified without extra physical
input.

## 4. Quantitative norm mismatch at the critical prime scale

Let
\[
N_{\rm lab}
=
p(p-1)
\asymp p^2
\]
be the number of nonzero \((\tau,z)\) labels.

Cauchy gives only
\[
\boxed{
|\mathcal L_0^\times|
\le
\sqrt{N_{\rm lab}}\,
\|H_0\|_2
\asymp
p\,\|H_0\|_2.
}
\tag{13}
\]

At critical primes
\[
p=n^{2+o(1)}
\]
and the proved four-state upper
\[
\|H_0\|_2^2\ll n^{-2+o(1)}
\]
gives merely
\[
|\mathcal L_0^\times|
\ll
n^{1+o(1)}.
\tag{14}
\]

So the n^-2 quartic energy target is **not** numerically strong enough to
control the scalar linear same-carry quantity by a blind label Cauchy.

The same mismatch remains at the smaller padded prime bank unless the
supplier is rerun with a lower bound for the actual split-code array rather
than only the same-carry scalar pairing.

## 5. Why the native product-character C4 theorem does not fix this

The new native product-character C4 checkpoint proves a strong theorem for
\[
\frac1{p-1}\sum_\chi\|M_\chi\|_{S_4}^4
\]
and reduces its only positive-dimensional holonomy branch to parallel
potential lines.

That is a legitimate theorem about the native Mellin decomposition of the
quartic label energy.

But the scalar linear lower (7) sits exactly at
\[
\chi=1.
\]

For the principal character,
\[
\chi(c)\equiv1
\]
on c nonzero, so every signed product-character holonomy disappears.
The K=1 parallel-line analysis is irrelevant to this principal mode:
the whole nonzero-product carrier is already zero-frequency.

Therefore one may not use the nonprincipal C4 gain to contradict the
existing scalar lower unless a new argument first proves that a fixed
power of the scalar excess survives in
\[
\chi\ne1.
\tag{15}
\]

No such transfer is currently proved.

## 6. Correct C01 decision after the audit

The first unjustified comparison in the tempting closure chain is now
explicit:
\[
\boxed{
\text{large same-carry scalar linear mass}
\not\Rightarrow
\text{large centered/native product-character energy}.
}
\tag{16}
\]

So the next C01 target should **not** be another sharper estimate for
\(\sum_{\tau,z}|H_0|^2\) or for nonprincipal \(\chi(c)\).

There are only two legitimate successors.

### A. Principal-mode upper

Bound directly
\[
\boxed{
\mathcal L_0^\times
=
\sum_{\substack{e,e':\,t_e=t_{e'}\\
c(e,e')\ne0}}
\omega_e\omega_{e'}\zeta_{e,e'}.
}
\tag{17}
\]
This is the actual same-carry signed walk / native linear mass.

Any B09/cofactor character used here must already be present in the
original scalar coefficient before the product-label Mellin split; it may
not be introduced as an independent average.

### B. Centered lower transfer

Prove from the scalar counterexample that
\[
\sum_{\tau,\chi\ne1}
|\widehat H_0(\tau,\chi)|^2
\]
(or another existing nontrivial physical spectral coordinate) is itself
power-large.

Only after such a theorem may the native product-character C4 machinery
be invoked against the scalar lower.

At present route A is the more direct owner assignment.

## 7. Relation to the physical-state cycle inverse

The heavy-cell physical-state cycle theorem and the arbitrary-cycle
cofactor-character trace remain valid, but they concern a **power-heavy
individual \((\tau,c)\) cell** or an already-retained B09 character.

They do not prove that the global same-carry principal mass must contain
such a cell at power scale: a large linear mass can be spread over
\(p(p-1)\) labels at individually small amplitude.

Thus those results remain successor tools after a concentration/inverse
step for (17), not a replacement for that step.

No global STATUS.md or HANDOFF edit is made.
