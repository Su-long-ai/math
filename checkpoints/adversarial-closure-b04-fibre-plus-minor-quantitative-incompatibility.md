# Adversarial closure verifier — B04 derivative fibres plus minor stability exclude common near-rank-one spectra on superwide factor-weight ports

**Branch:** \`research/adversarial-closure-latest-four-route-20261204\`  
**Status:** proved a quantitative incompatibility theorem on physical port matrices with factorized reciprocal-row amplitudes. The unrestricted scalar eighth remains OPEN.

Combine two verifier inputs:

1. repeated additive frequencies at one multiplicative character with small \(2\times2\)-minor energy force nonzero B04-voltage-curl rectangle mass to be small;
2. for fixed target chords, one B04 additive-derivative colour has only \(M^{o(1)}p\) physical source centers.

On a raw/fibre-one physical port, the reciprocal-row amplitude factorizes:

\[
\boxed{
a_{ij}=u_i v_j.
}
\]

Then the total positive four-amplitude rectangle mass is explicit, and the two estimates cover its zero-curl and nonzero-curl parts.

The result is the inequality

\[
\boxed{
(1-R_u^{-1})(1-R_v^{-1})
\ \ll\
M^{o(1)}\frac p{R_u}
+
\rho\left(\frac pL\right)^2,
}
\]

where

\[
R_u
=
\frac{(\sum_i u_i^2)^2}{\sum_i u_i^4},
\qquad
R_v
=
\frac{(\sum_j v_j^2)^2}{\sum_j v_j^4}.
\]

Thus a superwide effective source \(R_u\gg pM^{o(1)}\) cannot support many common near-rank-one additive frequencies once their minor error is smaller than the square of their frequency density.

---

## 1. Factorized physical amplitude

Let source indices be \(i\in I\) and target indices \(j\in J\).

Assume the physical atom coefficient has the exact product form

\[
\boxed{
a_{ij}=u_i v_j,
\qquad
u_i,v_j\ge0.
}
\tag{1}
\]

This is the native form of reciprocal-row atoms such as

\[
\frac1{N_iN_j}.
\]

For one mixed mode,

\[
M_{\xi,\chi}(i,j)
=
u_iv_j
e_p(\xi\zeta_{ij})
\chi(\nu_{ij}).
\tag{2}
\]

Put

\[
S_u=\sum_i u_i^2,
\qquad
Q_u=\sum_i u_i^4,
\]

\[
S_v=\sum_j v_j^2,
\qquad
Q_v=\sum_j v_j^4.
\]

Then

\[
H:=\|M_{\xi,\chi}\|_{HS}^2
=
S_uS_v.
\tag{3}
\]

Define the effective source/target sizes

\[
\boxed{
R_u=\frac{S_u^2}{Q_u},
\qquad
R_v=\frac{S_v^2}{Q_v}.
}
\tag{4}
\]

---

## 2. Exact total rectangle cross-amplitude mass

Use ordered distinct source pairs

\[
i\ne i'
\]

and ordered distinct target pairs

\[
j\ne j'.
\]

For one rectangle,

\[
x_R
=
a_{ij}a_{i'j'}
=
u_iu_{i'}v_jv_{j'},
\]

and because of factorization,

\[
\boxed{
y_R
=
a_{ij'}a_{i'j}
=
x_R.
}
\tag{5}
\]

Hence

\[
x_Ry_R
=
u_i^2u_{i'}^2v_j^2v_{j'}^2.
\]

Summing all ordered distinct rectangles gives

\[
\begin{aligned}
T_{\rm rect}
&=
\sum_{i\ne i'}
\sum_{j\ne j'}
u_i^2u_{i'}^2v_j^2v_{j'}^2\\
&=
(S_u^2-Q_u)(S_v^2-Q_v).
\end{aligned}
\]

Therefore

\[
\boxed{
T_{\rm rect}
=
H^2
(1-R_u^{-1})
(1-R_v^{-1}).
}
\tag{6}
\]

This is the positive four-amplitude mass which any zero/nonzero-curl split must exhaust.

---

## 3. Zero B04-voltage curl sector

Fix one ordered target pair

\[
(j,j'),
\qquad
j\ne j'.
\]

For the corresponding two physical target chords, define

\[
B_{j,j'}(i)
=
\zeta(i,j')-\zeta(i,j).
\]

The B04-voltage curl of a source pair \(i,i'\) is zero exactly when

\[
B_{j,j'}(i)=B_{j,j'}(i').
\tag{7}
\]

The physical derivative-fibre theorem gives, for arbitrary nonnegative source weights \(w_i\),

\[
\sum_B
\left(
\sum_{i:B_{j,j'}(i)=B}w_i
\right)^2
\le
M^{o(1)}p
\sum_iw_i^2.
\tag{8}
\]

Apply (8) with

\[
w_i=u_i^2.
\]

Then the ordered source-pair four-amplitude mass with zero curl is at most

\[
M^{o(1)}pQ_u.
\]

Multiplying by the target factor

\[
v_j^2v_{j'}^2
\]

and summing ordered distinct target pairs,

\[
\boxed{
T_{0}
\le
M^{o(1)}
pQ_uS_v^2.
}
\tag{9}
\]

Using (3)--(4),

\[
\boxed{
T_0
\le
M^{o(1)}
\frac p{R_u}
H^2.
}
\tag{10}
\]

No uniform source weights are assumed.

---

## 4. Nonzero B04-voltage curl sector from repeated-frequency minor energy

Fix one multiplicative character \(\chi\) and a set of distinct additive frequencies

\[
\Xi\subset\mathbf F_p,
\qquad
|\Xi|=L\ge2.
\]

Suppose every mode satisfies the usual unordered minor-energy bound

\[
\sum_{\{i,i'\},\{j,j'\}}
|\det M_{\xi,\chi}[i,i';j,j']|^2
\le
\rho H^2.
\tag{11}
\]

The quantitative repeated-frequency theorem gives, in unordered-rectangle normalization,

\[
\sum_{\Delta\zeta\ne0}
x_Ry_R
\le
3\rho
\left(\frac pL\right)^2
H^2.
\]

Passing to ordered source/target pairs changes only an absolute factor at most four.

Thus

\[
\boxed{
T_{\ne0}
\le
12\rho
\left(\frac pL\right)^2
H^2.
}
\tag{12}
\]

---

## 5. Quantitative incompatibility

Every ordered distinct rectangle lies in exactly one of the two sectors.

Hence by (6), (10), and (12),

\[
H^2
(1-R_u^{-1})(1-R_v^{-1})
\le
M^{o(1)}
\frac p{R_u}
H^2
+
12\rho
\left(\frac pL\right)^2
H^2.
\]

Cancel \(H^2\):

\[
\boxed{
(1-R_u^{-1})(1-R_v^{-1})
\le
M^{o(1)}
\frac p{R_u}
+
12\rho
\left(\frac pL\right)^2.
}
\tag{13}
\]

This is the main theorem.

---

## 6. Superwide corollary

Suppose

\[
R_u,R_v\ge2.
\]

Then

\[
(1-R_u^{-1})(1-R_v^{-1})
\ge\frac14.
\]

Therefore (13) implies

\[
\boxed{
\frac14
\le
M^{o(1)}
\frac p{R_u}
+
12\rho
\left(\frac pL\right)^2.
}
\tag{14}
\]

Consequently, if

\[
R_u\ge p\,n^\eta
\]

for fixed \(\eta>0\), then the first term is power-small.

If in addition

\[
L\ge dp
\]

and

\[
\rho\le c\,d^2
\]

with a sufficiently small absolute \(c\), then the second term is also \(<1/8\), contradicting (14).

So:

\[
\boxed{
R_u\gg pM^{o(1)}
\quad\Longrightarrow\quad
\text{no dense repeated-frequency family can be uniformly near rank one at error }\rho\ll(L/p)^2.
}
\tag{15}
\]

---

## 7. Density form

Let a common near-rank-one mode set have normalized density

\[
d
=
\frac{|\Omega_*|}
{p(p-1)}.
\]

Some fixed multiplicative character occurs on at least

\[
L\ge dp
\]

distinct additive frequencies.

Then (13) becomes

\[
\boxed{
(1-R_u^{-1})(1-R_v^{-1})
\le
M^{o(1)}
\frac p{R_u}
+
12\rho d^{-2}.
}
\tag{16}
\]

Thus on a superwide effective source,

\[
R_u/p\to\infty
\]

at a polynomial rate, the common near-rank-one spectrum must satisfy

\[
\boxed{
\rho\gtrsim d^2.
}
\tag{17}
\]

This is a strict quantitative lower bound on the total minor defect.

---

## 8. Comparison with the exact extremizer theorem

Exact rank one means

\[
\rho=0.
\]

If the common spectrum contains two additive frequencies at one character and

\[
R_u\gg p,
\]

equation (14) is immediately impossible.

So the previous exact normal-form exclusion is recovered, now with a weighted quantitative proof.

No CRT score-curl identification is used.

---

## 9. Scope of the factorized-amplitude hypothesis

The theorem applies directly at a physical atom layer where

\[
a_{ij}=u_iv_j.
\]

For reciprocal-row atoms,

\[
a_{ij}
=
\frac1{N_iN_j}
\]

has exactly this form.

If several outer records are coherently aggregated into one matrix entry **before** the norm is taken, factorization can fail.

Therefore a later application must either

1. work on a fibre-one/root-private port where one physical atom occupies each matrix entry;
2. retain the outer record as an honest matrix/Hilbert coordinate at the near-rank step;
3. or first pay the boundary aggregation map separately.

This is the same projection-order guardrail as in the C08 boundary audit.

---

## 10. Consequence for the spectral near-extremizer route

The near-extremizer theorem has now been sharpened from

\[
\text{“many common modes are near rank one”}
\]

to the falsifiable alternative

\[
\boxed{
\text{either the effective source size is }O(M^{o(1)}p),
\quad\text{or the common modes carry minor defect }\rho\gtrsim d^2.
}
\tag{18}
\]

So the genuinely near-rank-one branch cannot occur on a superwide factor-weight physical source.

The remaining intermediate same-frequency regime is therefore not an arbitrarily close rank-one escape.

It must retain a quantitative amount of \(2\times2\) minor energy.

Whether that minor energy can be fed directly into an existing incidence/full-frequency upper is the next operator question.

---

## 11. Verifier verdict

**PROVED**

\[
\boxed{
(1-R_u^{-1})(1-R_v^{-1})
\le
M^{o(1)}p/R_u
+
12\rho(p/L)^2.
}
\]

**COROLLARY**

On \(R_u\gg p\) sources, a common mode fibre of density \(d\) cannot have

\[
\rho\ll d^2.
\]

**LIVE P0**

Use the forced minor-energy lower in the intermediate spectral regime, or prove that any source with \(R_u=O(p)\) is already target-scale by the existing row/anchor ledgers.

The unrestricted scalar eighth remains OPEN.
