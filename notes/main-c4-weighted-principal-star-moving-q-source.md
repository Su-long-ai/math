# Weighted principal star blocks retain a full-mass moving-\(q\) pair source

**Branch:** \`research/c4-three-switch-star-kernel-20261204\`  
**Date:** 2026-12-04  
**Status:** PROVED weighted/rank-one upgrade of the moving-\(q\) star
supplier.  A scalar-principal block with polynomial exact-base effective
support sends a subpower fraction of its **actual positive rank-one pair
mass** into the independent \(q\)-torus pair space.

This is the form needed by the scalar-principal × label-centered cross
term.  The earlier unweighted theorem remains useful as the counting
special case.

---

## 1. Positive principal weights on one tangent-label block

Keep the fixed bank-first tangent-label star block

\[
\mathscr S_\ell
\]

with exact score offsets

\[
0,\ r,\ s
\]

as in
\`main-c4-tangent-star-moving-q-torus-supplier.md\`.

Give every physical star state a nonnegative weight

\[
w_\sigma\ge0.
\]

For one exact base score \(h\), aggregate

\[
\boxed{
\omega_h
=
\sum_{\substack{\sigma\in\mathscr S_\ell\\h(\sigma)=h}}
w_\sigma.
}
\tag{1}
\]

Put

\[
W=\sum_h\omega_h,
\]

and define the exact-base collision mass

\[
D_0=\sum_h\omega_h^2.
\tag{2}
\]

The natural effective support is

\[
\boxed{
K_{\rm eff}
=
{W^2\over D_0}.
}
\tag{3}
\]

Thus

\[
1\le K_{\rm eff}
\le
\#\{h:\omega_h>0\}.
\]

Assume

\[
\boxed{
K_{\rm eff}\ge n^\kappa
}
\tag{4}
\]

for one fixed \(\kappa>0\).

No comparability of the individual \(w_\sigma\) is assumed.

---

## 2. Moving prime scale from the weighted support

Choose

\[
0<\eta<\kappa/4
\]

and put

\[
\boxed{
Q=K_{\rm eff}n^{-\eta}.
}
\tag{5}
\]

Then \(Q\) is a fixed-power scale.

Choose the same positive-density prime bank

\[
\mathcal Q\subset[Q,2Q]
\]

avoiding

- the bank-first native prime \(p_0\);
- coefficient-bad primes;
- the prime divisors of
  \[
  r\,s\,(s-r).
  \]

The bank has

\[
\#\mathcal Q=Q^{1-o(1)}.
\tag{6}
\]

---

## 3. Weighted Cauchy on base-score residues

For one \(q\in\mathcal Q\), define the residue-class weights

\[
W_a(q)
=
\sum_{\substack{h\\h\equiv a\pmod q}}
\omega_h.
\]

Then

\[
\sum_aW_a(q)=W.
\]

Weighted Cauchy gives

\[
\boxed{
E_q
:=
\sum_aW_a(q)^2
\ge
{W^2\over q}.
}
\tag{7}
\]

The exact-equal-base contribution is \(D_0=W^2/K_{\rm eff}\).

Therefore the nonzero vertical-displacement mass at \(q\) is

\[
E_q-D_0
\ge
{W^2\over 2Q}
-
{W^2\over K_{\rm eff}}
\]

for \(q\le2Q\).

By (5),

\[
{K_{\rm eff}\over Q}=n^\eta,
\]

so for large \(n\),

\[
\boxed{
E_q-D_0
\ge
M^{-o(1)}{W^2\over Q}.
}
\tag{8}
\]

This counts the genuine positive rank-one pair weights

\[
w_\sigma w_{\sigma'}
\]

over ordered pairs with

\[
\delta=h(\sigma')-h(\sigma)\ne0,
\qquad
q\mid\delta.
\]

---

## 4. The whole q-bank refunds the residue cost

Sum (8) over the bank.

Since

\[
\sum_{q\in\mathcal Q}{1\over q}
=
Q^{-o(1)},
\]

we obtain

\[
\boxed{
\sum_{q\in\mathcal Q}
\sum_{\substack{\sigma,\sigma'\\
\delta\ne0,\ q\mid\delta}}
w_\sigma w_{\sigma'}
\ge
W^2M^{-o(1)}.
}
\tag{9}
\]

A fixed nonzero polynomial-height \(\delta\) has only \(M^{o(1)}\) prime
divisors in the fixed-power bank.

Thus the marked multiplicity in (9) is subpower.

So (9) is a true full-mass positive supplier, not merely a count of
unweighted pairs.

---

## 5. Weighted score-degenerate states

For one \(q\), let

\[
B_q
=
\sum_{\substack{\sigma:\\
q\mid h(\sigma)+c_j
\text{ for some }c_j\in\{0,r,s\}}}
w_\sigma.
\tag{10}
\]

Every state has only three nonzero polynomial-height exact scores.
Each score has \(M^{o(1)}\) prime divisors in the moving bank.

Therefore

\[
\boxed{
\sum_{q\in\mathcal Q}B_q
\le
W M^{o(1)}.
}
\tag{11}
\]

Fix

\[
0<\theta<1/4
\]

and call \(q\) regular if

\[
\boxed{
B_q
\le
WQ^{-1/2-\theta}.
}
\tag{12}
\]

The number of nonregular primes is at most

\[
M^{o(1)}Q^{1/2+\theta},
\tag{13}
\]

a fixed-power smaller subset of the bank.

The Cauchy lower (9) therefore survives on the regular primes.

---

## 6. Weighted degenerate marked pairs are negligible

If

\[
q\mid\delta,
\]

then all three source/target exact scores are pairwise congruent mod \(q\).

Hence if either state is \(q\)-score-degenerate, both lie in the weighted
bad set (10).

The total bad marked pair mass for one regular prime is at most

\[
B_q^2
\le
W^2Q^{-1-2\theta}.
\tag{14}
\]

Summing over the \(Q^{1-o(1)}\) regular primes,

\[
\boxed{
\sum_{q\text{ regular}}
\text{bad marked pair mass}
\le
W^2Q^{-2\theta+o(1)}.
}
\tag{15}
\]

This is fixed-power smaller than (9).

Therefore

\[
\boxed{
W^{2-o(1)}
}
\tag{16}
\]

of the positive principal pair mass, counted over marked prime attachments,
survives with

\[
\delta\ne0,
\qquad
q\mid\delta,
\qquad
q\nmid d_jd'_j
\quad(j=0,1,2).
\tag{17}
\]

---

## 7. Weighted q-torus source

On every surviving marked pair define

\[
\lambda_j
=
{j'_j\over j_j}
=
{Q_j\over Q'_j}
\in\mathbf F_q^\times.
\tag{18}
\]

Then the same positive rank-one source from (16) lies on the genuine
three-position torus relation

\[
\boxed{
{j'_j\over j_j}
{Q'_j\over Q_j}
=
1
\pmod q,
\qquad j=0,1,2.
}
\tag{19}
\]

The same pair retains the original bank-first tangent labels at \(p_0\).

Thus the scalar-principal source has been moved, at subpower loss, into a
two-prime physical pair space.

---

## 8. Effective-support dichotomy

The result can be stated as an exact routing dichotomy.

For one fixed tangent-label block:

### Concentrated base-score branch

\[
\boxed{
K_{\rm eff}<n^\kappa.
}
\tag{20}
\]

The principal rank-one vector is concentrated on fewer than a fixed-power
number of effective exact base scores.

This is a one-state / score-menu problem and should be routed separately.

### Diffuse base-score branch

\[
\boxed{
K_{\rm eff}\ge n^\kappa.
}
\tag{21}
\]

Then a subpower fraction of the **actual positive rank-one pair mass**
carries an independent moving-scale prime

\[
q\asymp
K_{\rm eff}n^{-\eta}
\]

and the three q-torus relations (19).

There is no unit-weight or comparable-weight hypothesis.

---

## 9. Relation to the centered Ceva cross term

The open scalar-principal × label-centered block uses a positive
rank-one scalar source before the \(PGL_2\) centered label operator.

The present theorem acts at exactly that proof order.

It does not claim that the centered label sign survives automatically after
the q-selection.  What it proves is the missing positive-source fact:

> whenever the principal vector is not already score-concentrated, its
> positive pair mass has an exponent-full two-prime physical refinement.

So a closing theorem may now work on the same marked pair source with both

\[
p_0\text{-tangent/Ceva labels}
\]

and

\[
q\text{-torus ratios}.
\]

This is the lawful place to seek a mixed-character or mixed-incidence
saving.

---

## 10. Updated successor

The diffuse principal branch now has two exact subcases.

### Constant q-torus

A positive fraction of marked mass has

\[
\lambda_0=\lambda_1=\lambda_2.
\]

Prove a target-scale occupancy bound for the common-dilation carrier while
retaining the native tangent labels at \(p_0\).

### Varying q-torus

A positive fraction has

\[
\omega_j=\lambda_{j+1}/\lambda_j\ne1
\]

for at least one adjacent position.

Use this genuine q-multiplicative transition coordinate together with the
native \(p_0\)-centered Ceva label before the positive pair source is
collapsed.

The remaining scalar-principal obstruction is therefore no longer a
one-prime label problem.

**Main scalar eighth remains OPEN on these two mixed-prime branches and on
the concentrated exact-base branch.**
