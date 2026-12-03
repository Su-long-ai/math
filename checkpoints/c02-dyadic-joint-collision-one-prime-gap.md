# C02 checkpoint — dyadic joint-collision ledger isolates one missing first-prime factor

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED dyadic weighted upper bound + quantitative no-closure ledger. Scalar eighth remains OPEN.

The current global joint-collision upper
\[
\mathcal E_{H,\nu}
\ll
M^{o(1)}B_t^2J_t^6
\]
forgets the original row sizes.

On one dyadic center/outer row block the exact two-port weights give a
sharper factorization.  If center records have
\[
N_g\asymp G
\]
and all four outer records have
\[
N_h\asymp H,
\]
then
\[
\boxed{
\mathcal E_{H,\nu}^{G,H}
\ll
M^{o(1)}
B_H^2J_G^4J_H^2
\ll
M^{o(1)}
n^2J_G^4J_H^4.
}
\tag{1}
\]

Equivalently, with
\[
A_G=\sum_{q:N_{g(q)}\asymp G}\frac1{N_{g(q)}},
\qquad
A_H=\sum_{q:N_{g(q)}\asymp H}\frac1{N_{g(q)}},
\]
\[
\boxed{
\mathcal E_{H,\nu}^{G,H}
\ll
M^{o(1)}
n^2
\left(
\frac{A_GA_H}{GH}
\right)^4.
}
\tag{2}
\]

The only explicit positive power outside the dyadic row-normalized masses is
the factor \(n^2\).  It comes from two physical boundary-root loads.

Comparing (2) with the exact C08 lower chain shows that, at this level of
information, the remaining gap is precisely one first-prime scale
\[
p=n^{2+o(1)}.
\]
A genuine \(p^{-1}\) gain in the same-frequency two-port aggregation would
reach the physical maximal-pair threshold; another static fibre theorem
cannot.

---

## 1. Dyadic record masses

Fix the jointly selected exact nonzero level \(t\).

For a dyadic scale \(G\), let
\[
\mathcal R_G(t)
=
\{q:C_q(t)>0,\ G\le N_{g(q)}<2G\}.
\]

Write
\[
m_q=\frac1{N_{g(q)}}.
\]
Define
\[
A_G=\sum_{q\in\mathcal R_G(t)}m_q,
\qquad
J_G=\sum_{q\in\mathcal R_G(t)}m_q^2.
\tag{3}
\]

Since \(m_q\le G^{-1}\),
\[
\boxed{
J_G\le\frac{A_G}{G}.
}
\tag{4}
\]
The same notation is used for the outer scale \(H\).

There are only \(O(\log n)\) row scales, so restricting any fixed-power
carrier to one ordered scale tuple costs only \(n^{o(1)}\).

---

## 2. Rooted H-block mass satisfies \(B_H\ll nJ_H\)

For a physical root \(x\), put
\[
A_{x,H}
=
\sum_{\substack{q\in\mathcal R_H(t)\\x\in V(q)}}m_q,
\qquad
B_H=\sum_x A_{x,H}^2.
\tag{5}
\]

Fix one root \(x\), one of its four record roles, and the exact nonzero level
\(t\).

Choose one other root of the same-sign pair.  There are at most \(n\)
choices.  The opposite same-sign pair then has one prescribed exact binary
cubic score.  The uniform binary cubic two-sum/difference theorem gives only
\(M^{o(1)}\) completions.

Hence
\[
\#\{q\text{ at level }t:x\in V(q)\}
\le M^{o(1)}n.
\tag{6}
\]

On the H-block every record weight is at most \(H^{-1}\), so
\[
\boxed{
A_{x,H}
\le
M^{o(1)}\frac nH.
}
\tag{7}
\]

Every record has four physical roots, therefore
\[
\sum_xA_{x,H}=4A_H.
\tag{8}
\]
Using (7),
\[
B_H
\le
\left(\max_xA_{x,H}\right)\sum_xA_{x,H}
\ll
M^{o(1)}
\frac nH A_H.
\]
By (4),
\[
\boxed{
B_H
\ll
M^{o(1)}nJ_H.
}
\tag{9}
\]

This is the dyadic form of the fixed-root load bound.

---

## 3. Joint spectral second moment on one G/H block

Restrict the genuine two-port operator to

- both center records in \(\mathcal R_G(t)\);
- all four outer records in \(\mathcal R_H(t)\).

Let
\[
K_{\xi,\chi}^{G,H}
\]
be the corresponding genuine voltage/one-character twisted boundary matrix.

The fixed-center joint half-invariant theorem proved in
\`c02-fixed-center-walk-half-invariant-fibre.md\` gives subpower pair-state
degree after the ordered graph boundary and \((Z,Q)\) are fixed.

For fixed center records \(r,\bar r\), Schur therefore gives
\[
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}^{G,H}(r,\bar r)\|_{HS}^2
\ll
M^{o(1)}J_H^2.
\tag{10}
\]

The exact repeated-center weight is
\[
m_r^2m_{\bar r}^2.
\]
Summing both centers,
\[
\sum_{r,\bar r\in\mathcal R_G}
m_r^2m_{\bar r}^2
=
J_G^2.
\]
Hence
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}^{G,H}\|_{HS}^2
\ll
M^{o(1)}J_G^2J_H^2.
}
\tag{11}
\]

No \(n\)-scale free companion remains.

---

## 4. Pointwise positive two-port norm on one G/H block

For fixed center records \(r,\bar r\), ignore all phases.

Let the two port boundary loads from \(r\) be
\[
L_r(a),\qquad R_r(b),
\]
formed only from H-block outer records.

As in C03/C02,
\[
L_r(a),R_r(a)
\ll A_{a,H}.
\tag{12}
\]

The total positive common-boundary outer mass for the center pair is at most
\[
\begin{aligned}
&\sum_{a,b}
L_r(a)R_r(b)L_{\bar r}(a)R_{\bar r}(b)
\\
&=
\left(\sum_aL_r(a)L_{\bar r}(a)\right)
\left(\sum_bR_r(b)R_{\bar r}(b)\right)
\\
&\ll
B_H^2.
\end{aligned}
\tag{13}
\]

Multiply by \(m_r^2m_{\bar r}^2\) and sum the centers:
\[
\boxed{
\sup_{\xi,\chi}
\|K_{\xi,\chi}^{G,H}\|_{HS}^2
\ll
M^{o(1)}J_G^2B_H^2.
}
\tag{14}
\]

This is only positivity; no spectral saving is claimed here.

---

## 5. Dyadic joint collision upper

By the exact joint Plancherel identity,
\[
\mathcal E_{H,\nu}^{G,H}
=
\frac1{p(p-1)}
\sum_{\xi,\chi}
\|K_{\xi,\chi}^{G,H}\|_{HS}^4.
\]

Use
\[
\operatorname{avg} X^2
\le
(\sup X)(\operatorname{avg} X)
\]
with (11),(14):
\[
\boxed{
\mathcal E_{H,\nu}^{G,H}
\ll
M^{o(1)}
B_H^2J_G^4J_H^2.
}
\tag{15}
\]

Insert (9):
\[
\boxed{
\mathcal E_{H,\nu}^{G,H}
\ll
M^{o(1)}
n^2J_G^4J_H^4.
}
\tag{16}
\]

Finally (4) gives
\[
\boxed{
\mathcal E_{H,\nu}^{G,H}
\ll
M^{o(1)}
n^2
\left(
\frac{A_GA_H}{GH}
\right)^4.
}
\tag{17}
\]

This proves (1)--(2).

---

## 6. Compare with one dyadic endpoint-disjoint block

Let
\[
S_{G,H}
\]
be the original endpoint-disjoint different-row mass between the G and H
record blocks:
\[
S_{G,H}
=
\sum_{\substack{r\in\mathcal R_G,\ s\in\mathcal R_H\\
r\cap s=\varnothing}}
m_rm_s.
\tag{18}
\]
Then
\[
S_{G,H}\le A_GA_H.
\tag{19}
\]

Write the block density
\[
\rho
=
\frac{S_{G,H}}{A_GA_H}
\le1.
\tag{20}
\]

If a fixed-power scalar failure is localized to this block, the existing
C04/C08 lower chain, with only dyadic-logarithmic loss, gives
\[
\mathcal E_{H,\nu}^{G,H}
\gg
M^{-o(1)}
\frac{S_{G,H}^8}{n^{16}}.
\tag{21}
\]

Combining (17),(21),
\[
\frac{S^8}{n^{16}}
\ll
n^{2}
\left(\frac{A_GA_H}{GH}\right)^4
=
n^2
\left(\frac{S}{\rho GH}\right)^4.
\]
Therefore every surviving block must satisfy
\[
\boxed{
\rho\,S_{G,H}\,GH
\ll
n^{9/2+o(1)}.
}
\tag{22}
\]

Now
\[
S_{G,H}GH
\]
is, up to the dyadic factor \(4\), the physical number of retained ordered
endpoint-disjoint record pairs in the block.  Also
\[
\rho\le1.
\]

The absolute physical maximum is \(n^{4+o(1)}\) ordered record pairs.
Consequently (22) is automatically compatible with the trivial maximum by
a factor
\[
n^{1/2+o(1)}.
\]

This proves an important no-go:

> the current positive supremum + joint second-moment method cannot close
> the scalar problem even after exact dyadic row localization.  It misses
> the physical maximal-pair threshold.

---

## 7. Exactly one first-prime factor would reach the critical line

Suppose (16) could be improved by one genuine first-prime factor
\[
p^{-1}=n^{-2+o(1)}:
\]
\[
\mathcal E_{H,\nu}^{G,H}
\ll
M^{o(1)}
\frac{n^2}{p}
J_G^4J_H^4
=
M^{o(1)}J_G^4J_H^4.
\tag{23}
\]

Then the comparison above would become
\[
\boxed{
\rho\,S_{G,H}\,GH
\ll
n^{4+o(1)},
}
\tag{24}
\]
exactly the physical maximal-pair scale.

Any fixed power improvement beyond \(p^{-1}\), or any independent strict
saving below the maximal pair count on the live clean block, would then
contradict a scalar power failure.

Thus the remaining analytic target is quantitatively sharp:

\[
\boxed{
\text{gain one genuine }p^{-1}
\text{ in the same-frequency two-port aggregation.}
}
\tag{25}
\]

This is precisely the scale already present in C02's legal
voltage-frequency Parseval theorem for one original row.  The only missing
step is its **cross-row two-port placement**, not another physical
completion/fibre theorem.

---

## 8. Strategic consequence

The following tasks are now exhausted as sources of a power gain:

- fixed \(J\), fixed \(\tau\), fixed joint code;
- fixed-center companion completion;
- joint voltage/one-character label fibre;
- dyadic row localization;
- rooted physical endpoint load.

All of them are already reflected in (17).

The next theorem must be spectral and weight-preserving:

> place one legal \(p^{-1}\) voltage-frequency average inside the
> same-frequency two-port product on a fixed G/H row block, while retaining
> the true \(1/(N_gN_h)\) atom factors.

C02 checkpoint 36 already supplies the exact local double-Plancherel
identity at scale \(N_g/p\).  What remains is to tensor/direct-integrate that
rowwise transform across the two ports without replacing the same-frequency
product by a supremum.

No scalar-eighth closure is claimed.
