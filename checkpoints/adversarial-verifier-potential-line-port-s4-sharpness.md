# Adversarial verifier v3 — rooted pinned-distance strictness does not imply port \(S_4\) strictness: affine potential-line sharpness

**Status:** exact finite-field countermodel at the physical-potential level.

The current heavy-strip theorem proves a strong rooted collision estimate for
\[
W_{rs}=-(A_s-A_r)(B_s-B_r).
\]

That estimate is real, but it cannot by itself be promoted to a strict fixed-character port \(S_4\) bound.

A non-isotropic affine line of potential points simultaneously has:

- coordinate fibres exactly one;
- essentially minimal rooted \(W\)-collision energy;
- yet \(\asymp K^3\) multiplicative port rectangles.

So the missing bridge from rooted A03 Bessel strictness to the genuine two-port matrices must use more than the potential-point collision theorem.

---

## 1. The model

Work over \(\mathbf F_p\), \(p\) odd.

Fix
\[
m\in\mathbf F_p^\times,
\qquad
b\in\mathbf F_p,
\]
and take the \(K=p\) potential set
\[
\boxed{
P_t=(A_t,B_t)=(t,mt+b),
\qquad
t\in\mathbf F_p.
}
\tag{1}
\]

This line is not isotropic for the product form
\[
Q(A,B)=AB:
\]
the isotropic affine lines are \(A=\)constant or \(B=\)constant.

Both coordinate projections on (1) are injective.

Thus the model satisfies, in the strongest possible form, the bounded-\(A\) and bounded-\(B\) fibre hypotheses used in the pinned-distance theorem.

---

## 2. Rooted \(W\)-fibres are uniformly bounded

For two distinct indices,
\[
\begin{aligned}
W_{rs}
&=
-(A_s-A_r)(B_s-B_r)\\
&=
-\bigl(s-r\bigr)\bigl(m(s-r)\bigr)\\
&=
\boxed{-m(s-r)^2.}
\end{aligned}
\tag{2}
\]

Fix one root \(r\) and one nonzero \(w\).

The equation
\[
-m(s-r)^2=w
\]
has at most two solutions \(s\).

Therefore
\[
\boxed{
r_r(w)\le2.
}
\tag{3}
\]

Consequently
\[
\sum_w r_r(w)^2
\le
2\sum_w r_r(w)
=
2(p-1),
\]
and summing roots,
\[
\boxed{
\mathcal E_W
=
\sum_{r,w}r_r(w)^2
\le
2p(p-1)
=
O(K^2).
}
\tag{4}
\]

This is substantially stronger than the general pinned theorem
\[
\mathcal E_W\ll K^{7/3}.
\]

So the rooted A03 Bessel map is extremely delocalized on this example.

---

## 3. The genuine port fourth trace asks for a different equation

A fixed-character port matrix with entries proportional to
\[
\chi(W_{rs})
\]
has, after multiplicative-character orthogonality, the rectangle condition
\[
\boxed{
W_{rs}W_{r's'}
=
W_{rs'}W_{r's}.
}
\tag{5}
\]

Substitute (2). The common factor \(m^2\) cancels and (5) becomes
\[
\boxed{
\bigl[(s-r)(s'-r')\bigr]^2
=
\bigl[(s'-r)(s-r')\bigr]^2.
}
\tag{6}
\]

On the fully nondegenerate sector
\[
r\ne r',
\qquad
s\ne s',
\qquad
s,s'\notin\{r,r'\},
\tag{7}
\]
the plus-square-root branch
\[
(s-r)(s'-r')
=
(s'-r)(s-r')
\]
reduces to
\[
(r-r')(s-s')=0
\]
and is absent.

The entire nondegenerate rectangle population therefore comes from the harmonic branch
\[
\boxed{
(s-r)(s'-r')
=
-(s'-r)(s-r').
}
\tag{8}
\]

---

## 4. Harmonic branch has cubic-size population

Solve (8) for \(s'\):
\[
\boxed{
s'
=
\frac{
2rr'-rs-r's
}{
r+r'-2s
}
}
\tag{9}
\]
whenever the denominator is nonzero.

For every ordered triple
\[
(r,r',s)
\]
with
\[
r\ne r',
\qquad
s\notin\{r,r'\},
\]
there is exactly one legal nondegenerate \(s'\), except for the single forbidden denominator value; the resulting \(s'\) is automatically distinct from the three already selected points on the generic branch.

Exact enumeration gives
\[
\boxed{
N_{\rm rect}
=
p(p-1)(p-3).
}
\tag{10}
\]

Hence
\[
N_{\rm rect}
=
K^{3+o(1)}.
\]

There is no fixed-power \(K^{-2/3}\) improvement in the genuine multiplicative port fourth trace, despite the rooted collision energy being only \(O(K^2)\).

---

## 5. Exact finite checks

The accompanying regression counts only the fully nondegenerate sector (7).

It gives:

\[
\begin{array}{c|c}
p & N_{\rm rect}\\
\hline
7 & 168\\
11 & 880\\
13 & 1560\\
17 & 3808
\end{array}
\]

and each value equals
\[
p(p-1)(p-3).
\]

Every counted rectangle lies on the harmonic branch (8); the degenerate \(+\) branch contributes zero after (7).

---

## 6. Consequence for the pinned-distance successor

The rooted theorem controls
\[
W_{r,s}=W_{r,s'}
\]
for one fixed root \(r\).

The port \(S_4\) theorem needs to control
\[
W_{r,s}W_{r',s'}
=
W_{r,s'}W_{r',s}
\]
across two different roots.

The affine-line model proves these are genuinely different incidence problems.

Thus the inference
\[
\boxed{
\mathcal E_W\ll K^{7/3}
\Longrightarrow
\frac1{p-1}\sum_\chi\|X_\chi\|_{S_4}^4
\ll K^{7/3}
}
\tag{11}
\]
is false under the current potential-point hypotheses.

---

## 7. What extra structure would kill the model

The sharpness model has a bounded-degree exact carrier:
\[
\boxed{
B=mA+b.
}
\tag{12}
\]

So a useful port inverse can now be stated sharply:

> if the multiplicative port rectangle count remains at \(K^{3-o(1)}\) while rooted \(W\)-collision energy is small, force a large subset of the potential points onto a bounded-degree Möbius/affine carrier.

This is compatible with the project's general philosophy: the pinned theorem supplies delocalization; near-saturation of the cross-center multiplicative rectangle must then be converted to a paid geometric carrier.

A purely Schatten-formal argument cannot do this.

---

## 8. Physical-realizability scope

This note is a countermodel at the **exact potential-label level**:

- \(A\)-fibres bounded;
- \(B\)-fibres bounded;
- no isotropic-line concentration;
- exact physical \(W=\Delta A\,\Delta B\) formula.

It does not yet claim that a polynomial-size synchronized integer cubic strip can realize the whole affine potential line (12).

Therefore the next arithmetic test is exactly:

\[
\boxed{
\text{can the genuine cubic fixed-score potential map occupy }B=mA+b
\text{ on }K^{1-o(1)}\text{ leaves?}
}
\tag{13}
\]

If not, the obstruction to such occupancy is the missing strict port theorem.

---

## 9. Verifier verdict

**COUNTERMODEL**

Rooted pinned-distance \(K^{-2/3}\) strictness alone does not transfer to the genuine port \(S_4\).

**SHARP SUCCESSOR**

Classify near-extremizers of the multiplicative port rectangle equation under the genuine cubic potential pullback.

The unrestricted scalar eighth remains OPEN.
