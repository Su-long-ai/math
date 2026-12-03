# C03 checkpoint 10 — rank-one anti-diagonal audit and the exact last positive-collapse barrier

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED normalization audit + finite obstruction to any row-only positive closure. Scalar eighth remains OPEN.

C01's newest rank-one refactor changes the preferred C03 frontier.

Earlier endpoint-glued formulations paid an all-\(t\) incidence-copy norm. For the **actual physical rank-one root coefficient**, that local loss can be avoided: keep the two moving alternate pair variables separate, and the exact anti-diagonal is a bounded-degree operator.

After this refactor, the remaining loss is global and exactly one power of \(n\). In the \(\ell^2\)-normalised-root convention,
\[
\boxed{
\mathcal E
=
\sum_{\text{retained }(U,V)}
\frac{|B(U)|^2}{N_{g(U,V)}^2}
}
\tag{1}
\]
is bounded positively by \(n^{o(1)}\), while the scalar closure requires
\[
\boxed{
\mathcal E\ll n^{-1+o(1)}
}
\tag{2}
\]
or an equivalent signed estimate before \(\mathcal E\) is formed.

This checkpoint independently verifies the normalization and records a concrete physical row model showing that **row normalization + partial-permutation geometry + nonzero exact \(p\)-divisible transitions alone cannot prove (2)**. The missing \(n\) must be obtained before the final positive row collapse.

## 1. Exact rank-one factorization

Use the alternate pairing
\[
U_0=(x,y'),\qquad U_1=(u',v),
\]
\[
V_0=(y,x'),\qquad V_1=(v',u).
\]

The exact levels satisfy
\[
T(U_0)-T(V_0)=t,
\qquad
T(U_1)-T(V_1)=-t,
\]
so
\[
\boxed{
T(U_0)+T(U_1)
=
T(V_0)+T(V_1)
=:C.
}
\tag{3}
\]

Let
\[
w_x=u_x/\sqrt n,
\qquad
\sum_x|w_x|^2\le1,
\]
and
\[
B(a,b)=w_aw_b.
\]

The eight-root coefficient factors exactly as
\[
\boxed{
B(U_0)B(U_1)\overline{B(V_0)B(V_1)}.
}
\tag{4}
\]

The original conditional row weight factors as
\[
\boxed{
\frac1{N_gN_h}
=
\frac1{N_g}\frac1{N_h}.
}
\tag{5}
\]

No extra \(n^{-4}\) is present: it has already been absorbed by the eight \(w\)-factors.

## 2. Fixed compressed inner endpoint: the exact anti-diagonal is bounded-degree

Fix
\[
V=(V_0,V_1).
\]

The moving support is
\[
\Gamma_V
=
\{(U_0,U_1):T(U_0)+T(U_1)=C\}.
\]

For fixed \(U_0\), the score \(T(U_1)\) is prescribed. The positive cubic two-sum theorem gives
\[
\#\{U_1:T(U_1)=m\}\le M^{o(1)}.
\]
The same holds with \(U_0,U_1\) reversed.

Therefore every matrix supported on the retained \(\Gamma_V\), with entries of modulus at most one, has
\[
\boxed{
\|K_V\|_{2\to2}\le M^{o(1)}.
}
\tag{6}
\]

Prime selectors, endpoint-disjointness, row inequalities and bounded code/phase refinements only delete physical edges and do not increase (6).

This confirms the latest C01 point:

> for the true rank-one coefficient, the local exact-\(t\) fan need not be paid by copying one glued endpoint vector into many \(t\)-blocks.

C03 checkpoint 07 remains the correct obstruction for an **arbitrary glued endpoint vector**, but it is no longer the preferred physical factorization.

## 3. The remaining global positive energy

For one transition side define
\[
F_V(U)
=
1_{\rm retained}
\frac{B(U)}{N_{g(U,V)}}.
\]

Applying (6) at fixed compressed endpoint and then Cauchy over the inner rank-one coefficient gives
\[
|\mathcal Z|
\ll
M^{o(1)}\mathcal E,
\tag{7}
\]
with \(\mathcal E\) as in (1).

Under the original chord dictionary,
\[
U=(x,y'),\qquad V=(y,x'),
\]
and the two original chords
\[
(x,y),\qquad(x',y')
\]
lie in the same score row \(g\).

Dropping restrictions can only increase the positive quantity, so
\[
\mathcal E_g
\le
\frac1{N_g^2}
\left(
\sum_{(x,y)\in\mathcal R_g}|w_x|^2
\right)
\left(
\sum_{(x',y')\in\mathcal R_g}|w_{y'}|^2
\right).
\tag{8}
\]

On the injective first-prime core one row is a partial permutation. Since
\[
|w_x|^2\le\frac1n,
\]
both factors in parentheses are at most \(N_g/n\). Hence
\[
\boxed{
\mathcal E_g\le n^{-2}.
}
\tag{9}
\]

If as many as \(n^{2+o(1)}\) tiny score rows survive, positive summation gives only
\[
\boxed{
\mathcal E\le n^{o(1)}.
}
\tag{10}
\]

The target (2) is one full power smaller.

## 4. Why the missing factor cannot come from the row inequalities alone

The estimate (9) is not merely crude because of a bad proof technique. At the level of the positive row majorant, constant total mass is genuinely possible.

Take
\[
P(X)=X^3+X,
\qquad
A=\{1,\dots,n\},
\]
choose a prime
\[
p\asymp n^2
\]
for which the residues \(P(A)\bmod p\) are distinct, and form oriented chord rows
\[
\mathcal R_g
=
\{(x,y):x\ne y,\ P(x)-P(y)\equiv g\pmod p\}.
\]

Because \(P(A)\bmod p\) is injective, every \(\mathcal R_g\) is a partial permutation.

Put uniform normalised root weights
\[
|w_x|^2=\frac1n.
\]

For one row of size \(N_g\), retain ordered pairs of **distinct exact chord scores**, so the associated exact transition is nonzero while still divisible by \(p\). Its contribution to the positive one-transition majorant is
\[
\frac{\#\{(c,c')\in\mathcal R_g^2:
\operatorname{score}(c)\ne\operatorname{score}(c')\}}
{N_g^2n^2}.
\tag{11}
\]

The finite regression committed with this checkpoint gives, for example,
\[
n=100,\qquad p=10007,
\]
with \(P(A)\bmod p\) injective and
\[
\boxed{
\mathcal E^{\rm row,+}_p
\approx0.140958,
}
\tag{12}
\]
while
\[
n^{-1}=0.01.
\]

For \(n=40,60,80,100,120\) and the first tested prime above \(n^2\), the same positive quantity stays around \(0.13\)–\(0.14\), rather than decaying like \(1/n\).

This is a finite structural regression, not an asymptotic counterexample to the scalar theorem.

## 5. Scope of the finite obstruction

The regression deliberately keeps only:

- genuine cubic physical chord scores;
- one prime \(p\asymp n^2\);
- injective row geometry;
- exact nonzero score differences divisible by \(p\);
- the true \(1/N_g^2\) row normalization;
- the physical bound \(|w_x|^2=1/n\).

It does **not** impose the full live selector stack:

- deterministic genuine first-prime assignment among the entire prime pool;
- the synchronized opposite transition;
- B09 phase-line information;
- A01 prime-colour signed transform;
- all generic deletions.

Therefore (12) does **not** say the retained \(\mathcal E\) in (1) is always constant.

It proves the narrower and important statement:

\[
\boxed{
\text{no argument using only positive row sizes, partial-permutation geometry,}
\\
\text{and nonzero }p\text{-divisibility can produce the missing }n^{-1}.
}
\tag{13}
\]

Any successful proof must use information discarded before reaching that positive majorant.

## 6. Mutual-Sidon rows do not contradict this conclusion

Main proves that derivative-potential images of any two nonzero score rows are uniformly mutual-Sidon, with the natural mixed Fourier fourth-moment bound
\[
\sum_{r,s}
|L_g(r,s)|^2|L_h(r,s)|^2
\ll
p^2N_gN_h.
\tag{14}
\]

This is a strong pairwise geometric theorem, but its own conclusion already says the remaining problem is multi-row harmonic coherence.

Equation (12) explains why: after taking absolute values and collapsing to (8), all derivative-potential phases have disappeared. Pairwise Sidon geometry cannot reduce a positive sum that has forgotten the displacement/frequency coordinate.

Thus mutual-Sidon must be used **before** the positive row collapse, not as an after-the-fact bound for (1).

## 7. First irreversible step

The rank-one anti-diagonal refactor itself is normalization-safe.

The first step that can lose the final power is the passage from the signed/labelled fixed-\(V\) operator family to the positive scalar energy
\[
\mathcal E
=
\sum_V\|F_V\|_2^2
\]
after taking absolute values / Cauchy and forgetting the row-frequency or canonical phase/lift coordinate.

Once (1) has been replaced by the unrestricted positive row majorant (8), the finite regression shows that the target power is no longer available from the retained positive data.

Therefore the final \(n\)-saving must occur before or during this collapse.

## 8. Updated C03 frontier

The preferred successor is no longer another fixed-\(V\), fixed-\(t\), fixed-label fibre theorem.

The remaining task is:

> retain one genuine signed coordinate across the global score-row sum while keeping the rank-one anti-diagonal factorization and the exact \(1/(N_gN_h)\) weights.

The plausible existing coordinates are:

1. A01's genuine-prime / row Fourier class-sum;
2. B09's cofactor phase-line partial permutation;
3. the canonical single B03 phase/first-lift coordinate;
4. derivative-potential frequencies from the mutual-Sidon theorem.

A candidate estimate must be tested against the positive regression in §4: if its proof remains valid after all phases/labels are erased and only (8) remains, it cannot supply the missing power.

## 9. Verdict

**PROVED**
- the C01 rank-one anti-diagonal refactor removes the local all-\(t\) fan at \(M^{o(1)}\) cost;
- the normalised-root bookkeeping leaves exactly one missing factor \(n\);
- the rowwise positive bound is \(n^{-2}\) per row;
- positive row geometry alone does not imply a global \(n^{-1}\) bound.

**REFUTED AS A STRATEGY**
- “sum the positive row-normalised one-transition energies more carefully, using only row sizes/injectivity.”

**NEXT**
Audit the A01 genuine-prime/row Fourier operator **before** the C01 global Cauchy step. The exact question is whether its Hilbert-valued form accepts the anti-diagonal \(U_1\)-operator as an internal coefficient while preserving the \(n^{1+o(1)}\) class-square gain, rather than applying that gain to the already-positive endpoint energy.