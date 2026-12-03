# C08 checkpoint 10 — the \(p^{-1}\) voltage normalization is not yet a physical projector in the A01/A04 covariance

**Status: PROVED normalization gap / exact counterexample.**

Checkpoint 09 closes the row/exact-level placement problem **assuming** the
normalized transform in main
\`c594b06396abd63568b3f8d3d6583f1e96d8cfc7\`
is already a physical component of the scalar identity.

This checkpoint audits that assumption.

The conclusion is:

> the Hilbert transform
> \[
> B_{\chi,\xi}(c)
> =
> \sum_d a_{c,d}\chi(\theta(c,d))
> e_p(\xi v(\alpha(c,d)))
> \]
> is valid, and its double Parseval formula is valid, but the extra
> \(p^{-1}\) **amplitude** normalization used to define
> \[
> \widetilde B=B/[p\sqrt{p-1}]
> \]
> is not supplied merely by the A01/A04 covariance switch.

The A04 covariance atom forces opposite crossed exact levels and zero-sum
quotient lifts.  It does **not** force the B04 voltage to vanish, nor does it
force the two crossed transition voltages to coincide.

Therefore the \(12/p\) energy factor from \`c594b06\` is a valid
**conditional spectral estimate if a genuine voltage projector is present**,
but it is not yet an unconditional estimate for the full endpoint-disjoint
A01 covariance.

This is the first unresolved normalization arrow after checkpoint 09.

---

## 1. What the Fourier calculation actually proves

For one fixed source \(c\), group physical target edges by
\[
v=v(\alpha)=\frac1{\alpha-1}.
\]
Suppress the multiplicative character for the moment and write
\[
f_v
=
\sum_{d:\,v(\alpha(c,d))=v}a_{c,d}.
\]

The voltage transform is
\[
B_\xi
=
\sum_v f_v e_p(\xi v).
\tag{1}
\]

Parseval gives
\[
\boxed{
\sum_{\xi}|B_\xi|^2
=
p\sum_v|f_v|^2.
}
\tag{2}
\]

The natural **unitary** Fourier normalization is therefore
\[
p^{-1/2}B_\xi.
\tag{3}
\]

Main instead uses
\[
p^{-1}B_\xi
\tag{4}
\]
because it interprets \(p^{-1}\) as the Fourier coefficient of a modular
voltage projector.

Indeed, if the physical formula already contains
\[
1_{\{\mathcal V=0\}}
=
\frac1p\sum_\xi e_p(\xi\mathcal V),
\tag{5}
\]
then (4) is the right amplitude normalization for that projector.

But without (5), the extra factor \(p^{-1/2}\) in (4) is only a rescaling of
the Fourier modes.  It is not a physical saving.

---

## 2. Inverse synthesis cancels the apparent \(p^{-1}\) energy gain

The point is visible in the one-coordinate test.

Take
\[
f_{v_0}=a,\qquad
f_v=0\quad(v\ne v_0).
\]
Then
\[
B_\xi=a\,e_p(\xi v_0).
\]

Hence
\[
\sum_\xi
\left|\frac{B_\xi}{p}\right|^2
=
\frac{|a|^2}{p}.
\tag{6}
\]

This is exactly the apparent \(p^{-1}\) squared-energy gain.

But inverse Fourier synthesis is
\[
a
=
\sum_\xi
\frac{B_\xi}{p}
e_p(-\xi v_0).
\tag{7}
\]
Cauchy gives
\[
|a|^2
\le
p
\sum_\xi
\left|\frac{B_\xi}{p}\right|^2
=
|a|^2.
\tag{8}
\]

So the factor \(p^{-1}\) in (6) is exactly cancelled when one reconstructs
an unprojected physical voltage coordinate.

This is why C02 checkpoint 35 correctly stated its conclusion conditionally:

> **if** the modular B04 voltage constraint supplies its exact
> \(p^{-1}\) Fourier factor.

The transform alone cannot supply that factor.

The character axis has no analogous problem: the physical A03/B09
expansion really does contain one multiplicative-character inversion.
C04 checkpoint 23 audits that index explicitly.

The unresolved point is only the additive voltage projector.

---

## 3. What A04 actually forces on one covariance atom

Take original row transitions
\[
(c,c')\in\mathcal R_g^2,
\qquad
(d,d')\in\mathcal R_h^2
\]
with equal nonzero quotient-lift carry
\[
k(c)-k(c')
=
k(d)-k(d')
=
K.
\tag{9}
\]

A04 switches them to
\[
(c,d),
\qquad
(d',c').
\]

If
\[
\delta=\rho_p(g-h),
\]
their exact crossed levels are
\[
t_+=\delta+pk_+,
\qquad
t_-=-\delta+pk_-,
\]
with
\[
\boxed{
k_++k_-=0,
\qquad
t_-=-t_+.
}
\tag{10}
\]

This is the exact covariance constraint.

For one crossed transition, if its source and target chord gaps are
\(j,r\), the B04 voltage coordinate used in C02/main is
\[
\boxed{
v=\frac r{j-r}
=
\frac1{\alpha-1},
\qquad
\alpha=j/r.
}
\tag{11}
\]

Nothing in (9)--(10) forces the two crossed voltage coordinates to be equal
or opposite.

Likewise, the genuine multi-level B04 all-unity voltage of a two-edge path
would contain
\[
t_+v_+\pm t_-v_-.
\tag{12}
\]
Because \(t_-=-t_+\), its two natural orientations reduce to multiples of
\[
v_+-v_-,
\qquad
v_++v_-.
\tag{13}
\]

Neither relation follows from the covariance identity.

---

## 4. Exact fully generic eight-endpoint counterexample

Take
\[
P(X)=X^3+X,
\qquad
p=11.
\]

Use four physical directed chords:

\[
c=(22,25),
\qquad
c'=(9,18),
\]
\[
d=(8,7),
\qquad
d'=(4,3).
\]

Their exact scores are
\[
\omega(c)=-4980,
\qquad
\omega(c')=-5112,
\]
\[
\omega(d)=170,
\qquad
\omega(d')=38.
\]

With centered residues modulo \(11\),

\[
g(c)=g(c')=3,
\qquad
g(d)=g(d')=5.
\]

Their quotient lifts are
\[
k(c)=-453,
\qquad
k(c')=-465,
\]
\[
k(d)=15,
\qquad
k(d')=3.
\]

Hence
\[
\boxed{
k(c)-k(c')
=
k(d)-k(d')
=
12.
}
\tag{14}
\]

All eight physical endpoints
\[
22,25,9,18,8,7,4,3
\]
are distinct.

The A04 crossed transitions are
\[
(c,d),
\qquad
(d',c').
\]

Their exact levels are
\[
\boxed{
t_+=-5150,
\qquad
t_-=5150.
}
\tag{15}
\]

The centered modular residue is
\[
\delta=3-5=-2,
\]
and the crossed quotient lifts are
\[
k_+=-468,
\qquad
k_-=468,
\]
so (10) holds exactly.

Thus this is a genuine endpoint-disjoint A01/A04 covariance atom.

---

## 5. Both crossed transitions are on the nonzero paired-B09 phase chart

For the first crossed transition \((c,d)\),
the exact finite-field data are

\[
\boxed{
\alpha_+=8,
\qquad
\lambda_+=10,
\qquad
\mu_+=2,
\qquad
\delta_+=9,
}
\tag{16}
\]
and the paired three-factor sum is
\[
S_+=2\ne0.
\]

For the second crossed transition \((d',c')\),

\[
\boxed{
\alpha_-=6,
\qquad
\lambda_-=6,
\qquad
\mu_-=4,
\qquad
\delta_-=2,
}
\tag{17}
\]
with
\[
S_-=9\ne0.
\]

So neither transition lies in the \(\lambda=0\), \(\mu=0\), repeated-root,
or paired-sum degeneracy lanes.

This is inside the same fully generic phase regime for which the current
local spectral theorem is intended.

---

## 6. The physical voltages are not constrained

Using (11),

\[
\boxed{
v_+=8,
\qquad
v_-=9
\quad\text{in }\mathbf F_{11}.
}
\tag{18}
\]

Therefore
\[
v_+\ne v_-,
\qquad
v_++v_-\ne0.
\tag{19}
\]

Moreover,
\[
t_+v_+ + t_-v_-
\not\equiv0\pmod{11},
\tag{20}
\]
and
\[
t_+v_+ - t_-v_-
\not\equiv0\pmod{11}.
\tag{21}
\]

So the atom does not lie on either natural two-edge all-unity
zero-voltage relation.

The exact standard-library regression is

\[
\texttt{experiments/c08\_voltage\_projector\_counterexample.py}
\]

(commit
\`a9c8288e84773c48edee8f6ac7bf6d64b3793e01\`).

---

## 7. Consequence for the current main spectral baseline

Main \`c594b06\` proves the Hilbert inequality
\[
\sum_{c,\chi,\xi}
\|B_{\chi,\xi}(c)\|^2
\le
12p(p-1)
\sum_{c,d}\|a_{c,d}\|^2.
\tag{22}
\]

That statement is correct.

After defining
\[
\widetilde B_{\chi,\xi}
=
\frac{B_{\chi,\xi}}{p\sqrt{p-1}},
\]
one gets algebraically
\[
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
\le
\frac{12}{p}
\sum_{c,d}\|a_{c,d}\|^2.
\tag{23}
\]

Equation (23) is also algebraically correct.

What is **not yet proved** is the physical comparison
\[
\boxed{
\text{A01 endpoint-disjoint covariance}
\ \lesssim\
\sum_{c,\chi,\xi}
\|\widetilde B_{\chi,\xi}(c)\|^2
}
\tag{24}
\]
with no factor \(p\).

For (24), one must exhibit an actual voltage projector/synthesis identity in
the scalar expansion which contains the \(p^{-1}\) amplitude factor before
squaring and whose surrounding orthogonality makes the voltage modes
diagonal.

A04's row-covariance switch alone does not provide it.

Checkpoint 09 proves that rows and exact levels cause no additional loss
**once (24) is available**.  It does not prove (24).

---

## 8. Why the existing B04 zero-voltage theory does not automatically fix this

C02's earlier B04 work explicitly distinguishes:

- zero-voltage cycles, for which a closing direction is forced;
- nonzero-voltage cycles, which remain physically possible and require a
  return-germ / terminal-cofactor argument.

Thus B04 voltage is a genuine non-coboundary invariant.

If every A01 covariance atom automatically had zero voltage, that entire
split would collapse.  The exact atom in Sections 4--6 shows directly that
it does not.

A future proof may still extract or project a zero-voltage subfamily, but
that would be a new structural theorem and must pay the complementary
nonzero-voltage branch.

---

## 9. Corrected dependency ledger

| Arrow | C08 verdict |
|---|---|
| shared single-character transform \(B_{\chi,\xi}\) | PROVED |
| voltage Parseval in \(\xi\) | PROVED |
| fixed source + paired phase cell size \(\le12\) | PROVED |
| row/exact-level placement if normalized modes are physical | PROVED in checkpoint 09 |
| A01/A04 covariance forces B04 zero voltage | **FALSE** |
| A01/A04 covariance forces equal crossed voltages | **FALSE** |
| \(p^{-1}\) voltage amplitude factor already present in scalar identity | **UNPROVED** |
| \(12/p\) local spectral energy is directly a bound for full covariance | **CONDITIONAL** |
| remaining missing theorem | genuine voltage projector/synthesis identity, or treatment of nonzero-voltage branch |

---

## 10. Highest-value successor

Do **not** reopen row counting, exact-level counting, or paired-phase fibres.

The next task is now binary.

### Route A — find the missing physical projector

Derive, from the exact B09 paired-Bessel / B04 representation of the
eight-root covariance, an identity of the form
\[
\mathcal A
=
\frac1p
\sum_{\xi}
\mathcal A_\xi
\tag{25}
\]
where the physical scalar \(L^2\) structure makes the different \(\xi\)
modes orthogonal **before** Cauchy.  Then checkpoint 09 and main
\`c594b06\` apply with no further global loss.

### Route B — split by actual B04 voltage

If no identity (25) exists, separate the covariance into genuine
zero-voltage and nonzero-voltage sectors.

- zero voltage: use the existing voltage projector and checkpoint 09;
- nonzero voltage: keep the nontrivial return coefficient and attack it with
  B04's exact return-germ / terminal-cofactor machinery.

A bare Fourier transform of an unconstrained voltage coordinate cannot be
counted as the missing \(p^{-1}\) saving.

No scalar-eighth closure is claimed.
