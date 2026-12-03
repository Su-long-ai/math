# C04 checkpoint 93 — the common heavy derivative value on two centers cannot be intersected unless the physical target pairs coincide

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED typing correction for the newest integrator P0. Scalar eighth remains OPEN at a genuine strip-incidence bound or same-pair companion/two-center synchronization.

The integrator's strongest flat-branch reduction now fixes

- two distinct physical center states \(e_0,f\);
- one nonzero canonical CRT translation \(d_*\);
- one genuine physical derivative value \(b_*\in G_q\);

such that
\[
\partial_{d_*}F_{e_0}(s)=b_*
\]
on
\[
K^{1-o(1)}
\]
physical strip states \(s\), and simultaneously
\[
\partial_{d_*}F_f(t)=b_*
\]
on
\[
K^{1-o(1)}
\]
physical strip states \(t\).

Checkpoint 91 proves that for one center the corresponding characteristic-zero fibre is generically at least three-dimensional.

The new fact that the **same** \((d_*,b_*)\) is heavy for two centers does not, by itself, allow one to intersect the two algebraic ideals.

The two heavy physical sets are allowed to use different target-record pairs.

Only a same-pair system
\[
\partial_{d_*}F_{e_0}(s)=
\partial_{d_*}F_f(s)=b_*
\tag{1}
\]
would supply four scalar label equations on the same five-dimensional fixed-translation record-pair variety and hence become curve-scale.

The present theorem gives instead
\[
s\in A_0,\qquad t\in A_f,
\]
with
\[
|A_0|,|A_f|=K^{1-o(1)},
\]
and no assertion
\[
A_0\cap A_f\ne\varnothing.
\]

Indeed two \(K^{1-o(1)}\)-sized subsets of a \(K\)-point strip may be disjoint when their densities are only \(K^{-o(1)}\).

Therefore the newest P0 must be read as an **arithmetic strip-incidence problem inside a three-dimensional one-center fibre**, not as a finite list of positive-dimensional algebraic components produced by intersecting the two center equations.

---

## 1. One-center source dimension

Use the notation of checkpoint 91.

For two exact-\(h\) target records with one fixed exact score translation \(U_*\), the ambient pair-record variety
\[
X_{h,U_*}
\]
has
\[
\dim X_{h,U_*}=5.
\tag{2}
\]

For one fixed center \(e\), the derivative map
\[
\Phi_e:
X_{h,U_*}\dashrightarrow G_q,
\qquad
\Phi_e(s,s')
=
F_e(s')F_e(s)^{-1}
\tag{3}
\]
has a two-dimensional target.

Thus every nonempty fixed derivative fibre satisfies
\[
\boxed{
\dim \Phi_e^{-1}(b_*)\ge3.
}
\tag{4}
\]

This remains true for \(e=e_0\) and \(e=f\).

---

## 2. What would happen on the same physical pair

If one physical pair
\[
(s,s+d_*)
\]
were required to satisfy both center equations, define
\[
\Phi_{e_0,f}
=
(\Phi_{e_0},\Phi_f):
X_{h,U_*}
\dashrightarrow
G_q\times G_q.
\tag{5}
\]

The target has dimension four.

Dimensionally, a fixed common value
\[
(b_*,b_*)
\]
may therefore have
\[
\boxed{
5-4=1
}
\tag{6}
\]
dimensional generic fibre.

This is precisely the terminal curve scale.

A generic rank-four theorem for (5), followed by factor classification, would be a legitimate C04 successor **if a polynomial physical same-pair intersection were first supplied**.

---

## 3. The current integrator theorem does not supply that intersection

Let
\[
A_0
=
\{s\in\mathcal B:
s+d_*\in\mathcal B,\
\Phi_{e_0}(s,s+d_*)=b_*\},
\]
\[
A_f
=
\{t\in\mathcal B:
t+d_*\in\mathcal B,\
\Phi_f(t,t+d_*)=b_*\}.
\tag{7}
\]

The integrator proves
\[
|A_0|,|A_f|
=
K^{1-o(1)}.
\tag{8}
\]

But if
\[
|A_0|=|A_f|=K/L,
\qquad
L=K^{o(1)}\to\infty,
\]
then
\[
|A_0|+|A_f|-K
=
K(2/L-1)
\]
is negative for large \(K\).

So inclusion-exclusion gives no common element at all.

A formal synchronized-strip model may place the two heavy fibres on disjoint subsets.

Hence:
\[
\boxed{
\text{same derivative value for two centers}
\not\Rightarrow
\text{same-pair two-center algebraic fibre}.
}
\tag{9}
\]

---

## 4. Cross-collision also does not identify the physical pairs

The predecessor derivative theorem first produced
\[
K^{2-o(1)}
\]
ordered pairs
\[
(s,t)
\]
with
\[
\partial_{d_*}F_{e_0}(s)
=
\partial_{d_*}F_f(t).
\tag{10}
\]

The heavy-bucket argument then fixed \(b_*\).

Equation (10) is a **cross-collision**:
the left derivative is evaluated at \(s\), the right at a generally different \(t\).

It is not the diagonal equation
\[
s=t.
\]

Therefore the \(K^{2-o(1)}\) count cannot be inserted into the same-pair ideal (5) without an additional diagonalization theorem.

---

## 5. Low doubling can align by a translation, but that is a four-record problem

Checkpoint 92 uses
\[
|\Gamma-\Gamma|=K^{1+o(1)}
\]
to find one fixed translation \(\tau\) and a near-linear set of \(s\) such that
\[
s\in A_0,
\qquad
s+\tau\in A_f.
\tag{11}
\]

This is a valid synchronization, but it yields
\[
\Phi_{e_0}(s,s+d_*)=b_*,
\]
\[
\Phi_f(s+\tau,s+\tau+d_*)=b_*.
\tag{12}
\]

The second center is now evaluated on a **translated physical record pair**.

So (12) lives on four target records with fixed score translations
\[
S,\quad S+U_*,\quad S+T(\tau),\quad S+T(\tau)+U_*.
\]

It is not the same five-dimensional source (2), and the curve dimension (6) cannot be claimed.

This translated four-record object is a genuine arithmetic successor, not a shortcut to the same-pair resultant.

---

## 6. Correct interpretation of the integrator's “positive-dimensional component” target

Under the equations explicitly listed in the integrator handoff:

1. two exact level equations;
2. one literal exact score/lift translation;
3. two one-port derivative equations;

positive-dimensional characteristic-zero fibres are not exceptional.

They are forced by dimension:
\[
\dim\ge3.
\]

Therefore a deliverable of the form

> factor every positive-dimensional component and show it is a terminal curve

is impossible unless additional equations from the synchronized strip are first made algebraic.

The actual alternatives are:

### A. Strip incidence saving

Prove directly that a three-dimensional fixed-\((e,d,b)\) algebraic fibre contains at most
\[
K^{1-c}
\]
points from the synchronized exact-\(h\), fixed-p-row, root-private CRT strip.

### B. Same-pair synchronization

Show that a polynomial subset of physical pairs belongs to both heavy derivative fibres; then (5) is curve-scale.

### C. Companion completion

Attach a second physical port or two genuine companion-root coordinates to one heavy fibre at subpower loss; checkpoint 91 then becomes curve-scale.

### D. Translated four-record carrier

Use checkpoint 92's fixed base translation and classify the simultaneous four-record equations (12) arithmetically.

---

## 7. What the cross-prime terminal-curve theorem can actually pay

The integrated terminal theorem pays a bounded-degree characteristic-zero curve with a nonconstant physical endpoint projection once its physical occupancy exceeds the square-root threshold.

It cannot be applied to the generic threefold (4).

Thus before invoking that theorem one must first produce either:

- two more independent physical equations on the same record pair; or
- a genuine one-dimensional exact carrier by arithmetic elimination.

The words “heavy fixed derivative fibre” alone do not provide this.

---

## 8. Successor

The most economical next target is not another one-center resultant.

Use one of:

1. checkpoint 92's translated two-center/four-record synchronization;
2. a new same-pair overlap theorem for \(A_0,A_f\);
3. a companion-port state carried on one of the heavy one-center matchings.

Any of these adds the missing physical coupling.

Until then, the correct C04 statement is:
\[
\boxed{
\text{fixed }(e,d,b)\text{ is a rich strip-incidence problem inside a 3D fibre, not an exact curve-classification problem.}
}
\]

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
