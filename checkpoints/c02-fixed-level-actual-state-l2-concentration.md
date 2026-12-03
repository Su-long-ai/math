# C02 checkpoint — actual-state L2 concentration is the exact fixed-level inverse quantity

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED positive concentration inequality in the genuine fixed-level state populations. Scalar eighth remains OPEN.

The owner routing asks for an inverse stated in the actual state populations,
not in a forgotten code or an alternate normalization.

For one exact nonzero level \(t\), define on two original row dyadics
\[
N_g\asymp G,\qquad N_h\asymp G'
\]
the genuine alternate-score-plane populations
\[
U_C=U_C(t;G),
\qquad
V_D=V_D(t;G').
\]

Put
\[
\boxed{
Q_G(t):=\sum_CU_C^2,
\qquad
Q_{G'}(t):=\sum_DV_D^2.
}
\tag{1}
\]

Then the full positive nonzero product-difference four-state energy on this
fixed level obeys
\[
\boxed{
\mathcal E_t(G,G')
\ll
n^{-8+o(1)}
\frac{
\bigl(Q_G(t)Q_{G'}(t)\bigr)^{3/2}
}{
(GG')^2
}.
}
\tag{2}
\]

This is a direct **same-record concentration inequality**.

It has no \(V_p\), no pair-score reweighting, no new Fourier coordinate and
no forgotten-code multiplicity.  The only inputs are:

1. the actual fixed-\(t\) state populations \(U_C,V_D\);
2. the exact shift relation \(D-C=\tau\);
3. the existing positive point--curve collision bound on one pair of actual
   state planes;
4. the original physical weights \(n^{-2}/G\) and \(n^{-2}/G'\).

Consequently, if one fixed-level block violates the target by a power,
\[
\mathcal E_t(G,G')
\ge
n^{-2+\sigma-o(1)},
\tag{3}
\]
then
\[
\boxed{
Q_G(t)Q_{G'}(t)
\ge
n^{4+2\sigma/3-o(1)}
(GG')^{4/3}.
}
\tag{4}
\]

Thus any live fixed-level failure is genuinely an \(L^2\)-concentration
phenomenon of the **same actual records**.

---

## 1. Dyadic state-plane families

Split the positive populations into dyadic classes
\[
U_C\asymp U,
\qquad
V_D\asymp V.
\]

Let their plane counts be
\[
L_U,\qquad L_V.
\]

From (1),
\[
\boxed{
L_U\ll Q_G/U^2,
\qquad
L_V\ll Q_{G'}/V^2.
}
\tag{5}
\]

For one exact alternate score shift
\[
\tau=D-C,
\]
one \(C\) determines at most one \(D\).  Therefore the number of plane pairs
at this shift is at most
\[
\min(L_U,L_V).
\tag{6}
\]

When the squared \((\tau,c)\)-energy is summed, Cauchy in the score-plane
pairs costs
\[
\min(L_U,L_V)L_UL_V.
\]

Use
\[
\min(a,b)\le\sqrt{ab}.
\]
Then
\[
\boxed{
\min(L_U,L_V)L_UL_V
\le
(L_UL_V)^{3/2}
\ll
\frac{
(Q_GQ_{G'})^{3/2}
}{
U^3V^3
}.
}
\tag{7}
\]

This is the exact point where the same-shift relation is used.  Treating
the two score-plane choices independently would lose this factor.

---

## 2. Fixed-plane collision input

For one actual score-plane pair \(C,D\), the audited point--curve argument
gives
\[
\boxed{
\sum_{c\ne0}I_{C,D}(c)^2
\ll
n^{o(1)}
UV(U+\sqrt U\,V).
}
\tag{8}
\]

If desired, interchange the endpoint roles before applying the asymmetric
version; all estimates below are symmetric up to an absolute factor.

The four state coefficients carry the original weight
\[
\boxed{
n^{-8+o(1)}(GG')^{-2}.
}
\tag{9}
\]

Insert (7)--(9):
\[
\begin{aligned}
\mathcal E_{U,V}
&\ll
n^{-8+o(1)}
\frac{(Q_GQ_{G'})^{3/2}}{(GG')^2}
\frac{
UV(U+\sqrt U\,V)
}{
U^3V^3
}\\
&=
n^{-8+o(1)}
\frac{(Q_GQ_{G'})^{3/2}}{(GG')^2}
\left(
\frac1{UV^2}
+
\frac1{U^{3/2}V}
\right).
\end{aligned}
\tag{10}
\]

Since
\[
U,V\ge1,
\]
the parenthesis is \(O(1)\).

There are only subpower-many dyadic pairs, so summing them proves (2).

---

## 3. Quantitative inverse

Assume (3).

Comparing with (2),
\[
n^{-2+\sigma-o(1)}
\le
n^{-8+o(1)}
\frac{(Q_GQ_{G'})^{3/2}}{(GG')^2}.
\]

Hence
\[
(Q_GQ_{G'})^{3/2}
\ge
n^{6+\sigma-o(1)}(GG')^2.
\]
Raise to the power \(2/3\):
\[
Q_GQ_{G'}
\ge
n^{4+2\sigma/3-o(1)}
(GG')^{4/3},
\]
which is (4).

---

## 4. Absolute fixed-level caps

The preceding C02 checkpoint proves
\[
U_C(t;G)\ll M^{o(1)}d_C.
\]
Since a residue pair-score plane contains at most
\[
d_C\ll nM^{o(1)}
\]
actual ordered root pairs,
\[
\boxed{
\max_CU_C(t;G)\le n^{1+o(1)}.
}
\tag{11}
\]

Also the total fixed-level record count is
\[
\sum_CU_C(t;G)\le n^{2+o(1)}.
\tag{12}
\]

Therefore
\[
\boxed{
Q_G(t)\le n^{3+o(1)},
\qquad
Q_{G'}(t)\le n^{3+o(1)}.
}
\tag{13}
\]

These are genuine physical bounds, not model assumptions.

---

## 5. A large Q forces many broad planes

Let one endpoint satisfy
\[
Q_G(t)\ge n^{2+\kappa-o(1)}
\tag{14}
\]
for some fixed \(\kappa>0\).

Write
\[
A_G=\sum_CU_C\le n^{2+o(1)}.
\]

Set the threshold
\[
H=\frac{Q_G}{2A_G}.
\]
Then
\[
H\ge n^{\kappa-o(1)}.
\tag{15}
\]

The planes with \(U_C<H\) contribute at most
\[
H\sum_CU_C
\le
Q_G/2
\]
to \(Q_G\).

Hence at least half of the state-plane \(L^2\) mass lies on
\[
\boxed{
U_C\ge n^{\kappa-o(1)}.
}
\tag{16}
\]

Because one plane has \(U_C\le n^{1+o(1)}\), the number of such broad planes
needed to carry half the square mass is at least
\[
\boxed{
n^{\kappa-o(1)}.
}
\tag{17}
\]

On the other hand their total state mass is at most \(n^{2+o(1)}\), so
their number is at most
\[
\boxed{
n^{2-\kappa+o(1)}.
}
\tag{18}
\]

Thus a fixed-power state-plane concentration cannot be an isolated
one-plane or two-plane accident.  It necessarily contains a polynomial
family of simultaneous exact-\(t\) broad planes.

This answers the first owner-routing dichotomy at the level of the actual
positive state measure.

---

## 6. Consequences of a scalar power failure

From (4), at least one endpoint obeys
\[
\boxed{
Q_G(t)
\ge
n^{2+\sigma/3-o(1)}
(GG')^{2/3}.
}
\tag{19}
\]

Indeed otherwise the product would contradict (4).

Hence at least one actual state family contains polynomially many broad
planes carrying a fixed positive fraction of its \(L^2\) concentration.

If the two endpoint \(Q\)'s are comparable, both sides satisfy this
conclusion.

The extreme alternative in which one \(Q\) is near its absolute
\(n^3\)-cap and the other much smaller is now a sharply separated
**one-sided plane concentration** branch, rather than a diffuse four-state
obstruction.

---

## 7. Typical-prime compatibility

At a typical critical prime,
\[
U_C\ll M^{o(1)}d_C,
\qquad
\sum_Cd_C^2\le n^{2+o(1)},
\]
so
\[
Q_G,Q_{G'}\le n^{2+o(1)}.
\]

Equation (2) immediately gives target scale.

Thus the only fixed-level use of (4) is on nontypical primes where the
**actual state planes themselves**, not merely unrelated pair-score planes,
have a large \(L^2\) concentration.

---

## 8. Exact successor

Work on the endpoint with large \(Q_G(t)\).

For its polynomial family of broad simultaneous exact-\(t\) score planes,
write each exact pair-score as
\[
S=C+pk.
\]

Because a state at level
\[
t=pK
\]
joins exact pair-scores \(S\) and \(S-t\), each broad plane is a weighted
fixed-shift carry graph
\[
k\longleftrightarrow k-K.
\]

The next positive inverse should distinguish:

1. **many short disjoint carry arcs** across many broad \(C\)-planes; or
2. **long translation chains** inside a smaller set of planes.

This is an exact integer state structure and preserves the original row
weights.  It is the appropriate next C02 object; no new spectral coordinate
is needed.

No global STATUS.md or HANDOFF.md edit is made.
