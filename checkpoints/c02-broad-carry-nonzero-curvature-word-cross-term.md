# C02 checkpoint — broad exact carry makes the zero-curvature part of one word-heavy matching power-small

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact decomposition linking C02 broad-carry matching criticality to C03 nonzero second-lift curvature. Scalar eighth remains OPEN only on the cross-\(D\) word correlations in this branch.

C02
\[
\texttt{c02-word-heavy-exact-carry-dichotomy.md}
\]
reduces one no-saving branch to a genuine word-heavy native shift
\[
\tau_*
\]
with

\[
m_{\tau_*}=K^{1-o(1)},
\qquad
A_{\tau_*}=K^{3-o(1)},
\]
and power-large effective support
\[
R_{\tau_*}
=
\frac{m_{\tau_*}^2}
{\sum_D r_{\tau_*,D}^2}
\ge
K^{\eta-o(1)}
\]
among the true exact horizontal differences
\[
D=d_{\tau_*}+pq\,\kappa.
\]

This checkpoint shows that the broadness already pays the entire **same-\(D\)** part of the word collision energy.

For the genuine center-pair word measures
\[
\sigma_e(H,\nu),
\]
group center edges at fixed \(\tau\) by their exact difference:
\[
\Sigma_{\tau,D}
=
\sum_{\substack{e:\tau(e)=\tau\\D(e)=D}}\sigma_e.
\]

Then, without inserting any projector,
\[
\boxed{
\left\|
\sum_D\Sigma_{\tau,D}
\right\|_2^2
=
\sum_D\|\Sigma_{\tau,D}\|_2^2
+
\sum_{D\ne D'}
\langle\Sigma_{\tau,D},\Sigma_{\tau,D'}\rangle.
}
\tag{1}
\]

On the regular dense word-mass graph, every retained center edge satisfies
\[
A_e=|L_e||R_e|=K^{2+o(1)}
\]
and the all-boundary Young theorem gives
\[
\|\sigma_e\|_2^2
\le
M^{o(1)}K A_eG^{-16}
=
M^{o(1)}K^3G^{-16}.
\]

Therefore
\[
\boxed{
\sum_D\|\Sigma_{\tau,D}\|_2^2
\le
M^{o(1)}
K^3
\left(\sum_Dr_{\tau,D}^2\right)
G^{-16}
=
M^{o(1)}
\frac{K^3m_\tau^2}{R_\tau}
G^{-16}.
}
\tag{2}
\]

For a word-heavy popular shift
\[
m_\tau=K^{1-o(1)},
\]
this is
\[
\boxed{
\sum_D\|\Sigma_{\tau,D}\|_2^2
\le
M^{o(1)}
\frac{K^5}{R_\tau}
G^{-16}.
}
\tag{3}
\]

The full fixed-\(\tau\) Cauchy-critical scale is
\[
K^{5+o(1)}G^{-16}.
\]

Hence if
\[
R_\tau\ge K^\eta,
\]
the entire same-exact-\(D\) / zero-curvature contribution is already smaller by
\[
K^{-\eta+o(1)}.
\]

So a broad-carry matching can remain critical **only if its collision energy is power-dominated by cross-\(D\) terms**.

For two center edges
\[
e=(r,r'),
\qquad
f=(s,s')
\]
with the same native shift
\[
C_{r'}-C_r=C_{s'}-C_s=\tau
\]
but
\[
D(e)\ne D(f),
\]
the four center columns form a q-additive quadruple and its exact upper-row score defect is
\[
\boxed{
s_{r'}-s_r-s_{s'}+s_s
=
D(e)-D(f)
=
pq\,m
\ne0.
}
\tag{4}
\]

This is exactly C03 checkpoint 110's **nonzero second-lift cocycle**.

Thus the broad-carry branch is now reduced to one precise theorem:

> bound the genuine word-label inner product
> \[
> \langle\sigma_e,\sigma_f\rangle
> \]
> when the center quadruple has nonzero characteristic-zero defect
> \[
> pq\,m\ne0.
> \]

No finite-field-only local fibre theorem can see this defect, and no exact-\(D\) Fourier projector is being assumed.

---

## 1. Setup on the regular word-heavy graph

Work after the regularization in
\[
\texttt{c02-word-matching-weighted-popular-shift-stability.md}.
\]

Let
\[
\mathcal G
\]
be the retained directed center graph.  For every
\[
e=(r,r')\in\mathcal G
\]
write
\[
\tau(e)=C_{r'}-C_r
\]
and
\[
D(e)=s_{r'}-s_r
\]
for the actual exact horizontal score difference on the upper p-row.

The lower p-row gives the identical exact difference because the two shores differ pointwise by the fixed literal level \(h\).

For a fixed shift \(\tau\), put
\[
\mathcal M_\tau
=
\{e\in\mathcal G:\tau(e)=\tau\},
\qquad
m_\tau=|\mathcal M_\tau|.
\]

Refine by exact difference:
\[
\mathcal M_{\tau,D}
=
\{e\in\mathcal M_\tau:D(e)=D\},
\qquad
r_{\tau,D}=|\mathcal M_{\tau,D}|.
\]

Then
\[
m_\tau=\sum_Dr_{\tau,D}.
\tag{5}
\]

The C01/C02 effective exact-lift count is
\[
R_\tau
=
\frac{m_\tau^2}{\sum_Dr_{\tau,D}^2}.
\tag{6}
\]

---

## 2. The full word energy splits exactly, not spectrally

For one center edge define its actual positive word-label measure
\[
\sigma_e
\in
\ell^2(
\mathbf F_q\times\mathbf F_q^\times
).
\]

Set
\[
\Sigma_{\tau,D}
=
\sum_{e\in\mathcal M_{\tau,D}}\sigma_e,
\]
and
\[
\Sigma_\tau
=
\sum_D\Sigma_{\tau,D}.
\]

Because these are ordinary vectors in the same word-label Hilbert space,
\[
\|\Sigma_\tau\|_2^2
=
\sum_D\|\Sigma_{\tau,D}\|_2^2
+
\sum_{D\ne D'}
\langle\Sigma_{\tau,D},\Sigma_{\tau,D'}\rangle.
\]

This is merely expansion of the square.

We are **not** declaring different \(D\)'s orthogonal.

Indeed all \(\sigma_e\) are nonnegative measures, so the cross terms are nonnegative and are exactly the residual which must still be controlled.

This avoids the C05 common-level zero-mode mistake.

---

## 3. Same-\(D\) energy is bounded by exact bucket multiplicity

For one bucket,
\[
\|\Sigma_{\tau,D}\|_2^2
=
\left\|
\sum_{e\in\mathcal M_{\tau,D}}\sigma_e
\right\|_2^2.
\]

Cauchy over the
\[
r_{\tau,D}
\]
center edges gives
\[
\|\Sigma_{\tau,D}\|_2^2
\le
r_{\tau,D}
\sum_{e\in\mathcal M_{\tau,D}}
\|\sigma_e\|_2^2.
\tag{7}
\]

The corrected all-boundary center-pair Young theorem gives
\[
\|\sigma_e\|_2^2
\ll
M^{o(1)}
K A_eG^{-16}.
\tag{8}
\]

On the regular dense graph,
\[
A_e=K^{2+o(1)}.
\tag{9}
\]

Thus
\[
\|\sigma_e\|_2^2
\le
M^{o(1)}K^3G^{-16}.
\tag{10}
\]

Insert (10) into (7):
\[
\|\Sigma_{\tau,D}\|_2^2
\le
M^{o(1)}
K^3
r_{\tau,D}^2
G^{-16}.
\]

Sum \(D\):
\[
\boxed{
\mathcal E_\tau^{(0)}
:=
\sum_D\|\Sigma_{\tau,D}\|_2^2
\le
M^{o(1)}
K^3
e_\tau
G^{-16},
}
\tag{11}
\]
where
\[
e_\tau
=
\sum_Dr_{\tau,D}^2
=
\frac{m_\tau^2}{R_\tau}.
\]

This proves (2).

---

## 4. Broad exact carry gives a fixed-power saving on the zero-cocycle piece

On the word-heavy broad-carry branch,
\[
m_\tau=K^{1-o(1)}
\]
and
\[
R_\tau\ge K^\eta.
\]

Then (11) becomes
\[
\boxed{
\mathcal E_\tau^{(0)}
\le
M^{o(1)}
K^{5-\eta}
G^{-16}.
}
\tag{12}
\]

By contrast, the black-box fixed-\(\tau\) matching Cauchy scale is
\[
K^{5+o(1)}G^{-16}.
\]

So same-\(D\) collisions cannot be responsible for criticality.

If
\[
\|\Sigma_\tau\|_2^2
\ge
K^{5-o(1)}G^{-16},
\tag{13}
\]
then (1) and (12) force
\[
\boxed{
\sum_{D\ne D'}
\langle\Sigma_{\tau,D},\Sigma_{\tau,D'}\rangle
=
K^{5-o(1)}G^{-16}.
}
\tag{14}
\]

Thus virtually all exponent-scale critical mass lies on **different exact horizontal lifts**.

---

## 5. Cross-\(D\) terms are exactly nonzero second-lift curvature

Take
\[
e=(r,r'),
\qquad
f=(s,s')
\]
from the same fixed-\(\tau\) matching.

Then
\[
C_{r'}-C_r
=
C_{s'}-C_s.
\]

Equivalently
\[
C_{r'}+C_s=C_r+C_{s'}
\quad
\text{in }\mathbf F_q.
\tag{15}
\]

So the four center columns form a q-additive quadruple.

Its exact upper-row defect is
\[
\begin{aligned}
\Delta_{\mathbf Z}
&=
s_{r'}+s_s-s_r-s_{s'}
\\
&=
(s_{r'}-s_r)
-
(s_{s'}-s_s)
\\
&=
D(e)-D(f).
\end{aligned}
\tag{16}
\]

C03 checkpoint 110 writes every q-additive quadruple defect as
\[
\Delta_{\mathbf Z}
=
pq(\omega+\Delta_2L).
\tag{17}
\]

Therefore
\[
D(e)\ne D(f)
\iff
\boxed{
\omega+\Delta_2L\ne0.
}
\tag{18}
\]

Moreover
\[
D(e)-D(f)
=
pq\,m
\]
with
\[
m=\omega+\Delta_2L.
\]

The companion p-row has the identical defect, so the curvature is synchronized on both shores.

---

## 6. Exact new residual

Define
\[
\mathcal E_\tau^{(\ne0)}
=
\sum_{D\ne D'}
\langle\Sigma_{\tau,D},\Sigma_{\tau,D'}\rangle.
\]

Then
\[
\boxed{
\|\Sigma_\tau\|_2^2
=
\mathcal E_\tau^{(0)}
+
\mathcal E_\tau^{(\ne0)}.
}
\tag{19}
\]

On the broad-carry branch,
\[
\mathcal E_\tau^{(0)}
\le
K^{-\eta+o(1)}
\times
\text{critical scale}.
\]

Hence the only remaining possible critical term is
\[
\boxed{
\mathcal E_\tau^{(\ne0)}.
}
\tag{20}
\]

Every atom in (20) consists of two word measures whose four centers have a genuine nonzero exact defect
\[
pq\,m.
\]

This is the first point in the C02 chain where the C03 characteristic-zero curvature variable enters the **actual word-collision cross term** without being introduced as a fictitious spectral coordinate.

---

## 7. Correct successor

The broad-carry branch is now a single falsifiable theorem.

For one word-heavy fixed native shift \(\tau\), prove a power saving in
\[
\boxed{
\sum_{\substack{e,f\in\mathcal M_\tau\\
D(e)\ne D(f)}}
\langle\sigma_e,\sigma_f\rangle.
}
\tag{21}
\]

Allowed physical inputs:

- the exact defect
  \[
  D(e)-D(f)=pq\,m\ne0;
  \]
- the same defect on both p-row shores;
- global root privacy;
- actual companion chords;
- the fixed literal vertical level \(h\);
- smooth elliptic p-score rows on the power-dominant branch.

A bounded-degree exact carrier extracted from a critical family may be routed to the existing genus-one/higher-genus split.

What does **not** suffice:

- another q-only target fibre;
- the C05 equality Fourier variable;
- the native additive \(\gamma\) gauge;
- or treating different \(D\) buckets as orthogonal.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
