# C02 checkpoint — cross-center companion collision closes the fixed heavy-derivative terminal locally

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED local closure dichotomy for the strongest fixed heavy-derivative terminal at the already-existing joint two-port Fourier layer. Scalar eighth remains OPEN only at any upstream/global normalization step that would prevent applying this fixed-block dichotomy before synthesis.

Use:

- main \`notes/integrator-heavy-discrete-derivative-fibre.md\`;
- C04 CP94 companion dichotomy;
- \`c02-companion-dispersion-joint-fourier-typing.md\`;
- the CP91/C08 two-record curve-scale dimension theorem;
- \`c02-terminal-curve-cross-prime-threshold.md\`.

The integrator supplies two fixed physical centers
\[
e_0,\qquad f,
\]
one fixed nonzero canonical translation
\[
d_*\ne0,
\]
and one fixed first-port derivative value
\[
b_*\in G
\]
such that
\[
A_0
=
\{s:\partial_{d_*}\ell_{e_0}(s)=b_*\},
\]
\[
A_f
=
\{t:\partial_{d_*}\ell_f(t)=b_*\}
\]
both have
\[
|A_0|,|A_f|=K^{1-o(1)}.
\tag{1}
\]

On the same ordered physical record pair define the genuine companion
derivatives
\[
c_0(s)=\partial_{d_*}\rho_{e_0}(s),
\qquad
c_f(t)=\partial_{d_*}\rho_f(t).
\]

Write their multiplicities as
\[
n_0(c)=\#\{s\in A_0:c_0(s)=c\},
\]
\[
n_f(c)=\#\{t\in A_f:c_f(t)=c\}.
\]

For the actual complete two-port half-word orientation,
\[
W_e(s)
=
\ell_e(s)^{\varepsilon_L}
\rho_e(s)^{\varepsilon_R},
\qquad
\varepsilon_L,\varepsilon_R\in\{\pm1\}.
\]

Since the first derivative value is the **same** \(b_*\) on both centers,
\[
\partial_{d_*}W_{e_0}(s)
=
b_*^{\varepsilon_L}
c_0(s)^{\varepsilon_R},
\]
\[
\partial_{d_*}W_f(t)
=
b_*^{\varepsilon_L}
c_f(t)^{\varepsilon_R}.
\]

Therefore
\[
\boxed{
\partial_{d_*}W_{e_0}(s)
=
\partial_{d_*}W_f(t)
\iff
c_0(s)=c_f(t).
}
\tag{2}
\]

So the genuine complete-label cross-collision count on this already-fixed
two-center terminal block is exactly
\[
\boxed{
\mathcal C
=
\sum_c n_0(c)n_f(c).
}
\tag{3}
\]

Fix any sufficiently small
\[
\eta>0.
\]

Then exactly one of the following holds.

### Branch I — genuine complete-label saving
\[
\boxed{
\mathcal C
\le
K^{-\eta}|A_0||A_f|.
}
\tag{4}
\]

By the existing joint additive-voltage × single-B09-character Parseval
typing, this is a real \(K^{-\eta}\) spectral saving at the already-present
complete two-port Fourier layer.

### Branch II — common companion concentration
There is one **common** companion value
\[
c_*
\]
such that
\[
\boxed{
n_0(c_*)
\ge
K^{-3\eta}|A_0|,
}
\tag{5}
\]
and
\[
\boxed{
n_f(c_*)
\ge
K^{-2\eta}|A_f|.
}
\tag{6}
\]

Thus both fixed centers carry a power-rich two-record fibre with the same
complete derivative data
\[
\boxed{
(d_*,b_*,c_*).
}
\tag{7}
\]

For \(\eta<1/10\), both fibres have size
\[
>K^{1/2+\Omega(1)}.
\]
CP91/C08 show that fixed
\[
(h,d_*,b_*,c_*)
\]
is characteristic-zero curve-scale, and the terminal-curve / cross-prime
theorem pays every such power-rich physical curve.

Hence:

\[
\boxed{
\text{fixed heavy derivative terminal}
\Longrightarrow
\text{joint spectral saving}
\ \text{or}\ 
\text{paid exact curve}.
}
\tag{8}
\]

There is no third local arithmetic branch.

---

## 1. Complete-label equality is exactly companion equality

On \(A_0\),
\[
\partial_{d_*}\ell_{e_0}=b_*.
\]
On \(A_f\),
\[
\partial_{d_*}\ell_f=b_*.
\]

The complete derivative is
\[
\partial_dW_e
=
(\partial_d\ell_e)^{\varepsilon_L}
(\partial_d\rho_e)^{\varepsilon_R}.
\]

Thus
\[
\partial_{d_*}W_{e_0}(s)
=
b_*^{\varepsilon_L}
c_0(s)^{\varepsilon_R},
\]
and similarly for \(f\).

Multiplication by the same fixed
\[
b_*^{\varepsilon_L}
\]
and the map
\[
c\mapsto c^{\varepsilon_R}
\]
are bijections of the physical abelian label group.

Therefore the complete labels agree iff the companion labels agree, proving
(2).

No second character or new projector is introduced.

---

## 2. Threshold lemma for the cross-collision

Put
\[
A=|A_0|,
\qquad
B=|A_f|.
\]

Suppose Branch I fails:
\[
\mathcal C
>
K^{-\eta}AB.
\tag{9}
\]

Define the high-\(f\) companion set
\[
H
=
\left\{
c:
n_f(c)\ge B K^{-2\eta}
\right\}.
\]

Because
\[
\sum_c n_f(c)=B,
\]
we have
\[
\boxed{
|H|\le K^{2\eta}.
}
\tag{10}
\]

The contribution of \(c\notin H\) to (3) is at most
\[
B K^{-2\eta}
\sum_c n_0(c)
=
AB K^{-2\eta}.
\]

For large \(K\), this is
\[
o(K^{-\eta}AB).
\]

Hence the high set contributes
\[
\sum_{c\in H}n_0(c)n_f(c)
\ge
\frac12K^{-\eta}AB
\tag{11}
\]
after harmless exponent slack.

Using
\[
n_f(c)\le B,
\]
equation (11) gives
\[
\sum_{c\in H}n_0(c)
\ge
\frac12A K^{-\eta}.
\]

By (10), one
\[
c_*\in H
\]
satisfies
\[
n_0(c_*)
\ge
\frac12A K^{-3\eta}.
\]

Membership in \(H\) gives
\[
n_f(c_*)
\ge
B K^{-2\eta}.
\]

This proves (5)--(6).

The asymmetric exponents are irrelevant; one may run the same argument with
the two centers reversed if a symmetric presentation is preferred.

---

## 3. The concentrated fibre is the CP91/C08 curve-scale object

Fix one center \(e\).

Two exact-\(h\) outer records
\[
s,\qquad s+d_*
\]
with one fixed literal exact score translation have characteristic-zero
source dimension five.

Prescribing both physical one-port derivatives
\[
\partial_{d_*}\ell_e=b_*,
\qquad
\partial_{d_*}\rho_e=c_*
\]
supplies four scalar equations.

Therefore every nonempty clean component has dimension at least one, and
the generic component is curve-scale.

C08's dimension split shows that the only way the two-record source can
avoid this curve-scale description is through the already-routed
diagonal/backtrack/reflection/standard-degenerate lanes.

Thus Branch II is exactly the legitimate terminal-curve object which CP91
was designed to expose.

---

## 4. Curve payment threshold

The main heavy derivative theorem gives
\[
A,B=K^{1-o(1)}.
\]

Under Branch II,
\[
n_0(c_*)
\ge
K^{1-3\eta-o(1)},
\]
\[
n_f(c_*)
\ge
K^{1-2\eta-o(1)}.
\]

Choose
\[
\eta<1/10.
\]

Then both exponents exceed \(1/2\) by a fixed amount.

The integrated cross-prime terminal-curve theorem pays every bounded-degree
characteristic-zero curve carrying more than
\[
K^{1/2+\delta_0}
\]
physical strip points, after the standard fixed role/denominator
refinements.

Hence either center already gives the required paid carrier.

---

## 5. Weighted dyadic form

On one retained reciprocal-row dyadic class, let the physical pair weights
satisfy
\[
w_{\min}\le w_s\le w_{\max},
\qquad
w_{\max}/w_{\min}=K^{o(1)}.
\]

Define
\[
N_0(c)
=
\sum_{\substack{s\in A_0\\c_0(s)=c}}w_s,
\]
\[
N_f(c)
=
\sum_{\substack{t\in A_f\\c_f(t)=c}}w_t.
\]

The same threshold proof gives:

either
\[
\boxed{
\sum_cN_0(c)N_f(c)
\le
K^{-\eta+o(1)}
\left(\sum_{A_0}w_s\right)
\left(\sum_{A_f}w_t\right),
}
\tag{12}
\]
or one common \(c_*\) carries
\[
K^{-3\eta-o(1)}
\]
and
\[
K^{-2\eta-o(1)}
\]
fractions of the two dyadic masses.

Dyadic comparability converts the latter mass concentration back to the
cardinality bounds required by the curve theorem.

So the dichotomy is stable under the original reciprocal-row weights.

---

## 6. What this does and does not close globally

This checkpoint closes the **local fixed-block arithmetic/operator
alternative**.

It says that once the integrator has reached the actual fixed pair
\[
(e_0,f,d_*,b_*),
\]
there is no further local P0:

- companion dispersion gives a genuine existing-spectrum saving;
- companion concentration gives a paid exact curve.

What may still require a main-integrator bookkeeping line is only whether a
global synthesis/compression is performed **before** this fixed-block joint
Fourier comparison is allowed.

That is an ordering/normalization question, not a missing local arithmetic
theorem.

In particular, no further factorization of the one-port derivative
numerators is required for this fixed heavy terminal unless the global
operator provably forgets the complete two-port label before the block can
be charged.

---

## 7. Updated strongest-P0 routing

The heavy derivative theorem should now be used as follows:

1. fix the two centers \(e_0,f\), the canonical direction \(d_*\), and the
   common heavy first-port derivative \(b_*\);
2. retain the companion derivative because it is already part of the
   physical complete two-port label;
3. evaluate the actual cross-center complete-label collision (3);
4. if it has a fixed-power deficit, take the joint Fourier saving;
5. otherwise extract the common \(c_*\) and route to the terminal curve.

Thus the strongest fixed-heavy-derivative branch is locally exhausted.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
