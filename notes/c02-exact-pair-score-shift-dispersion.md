# C02 checkpoint 03 — fixed exact pair-score shift is fourth scale

Issue: #23  
Branch: \`research/c02-projected-fiber-energy\`

The previous checkpoints paid \(J=0\) and proved a power saving for every fixed nonzero \(J\). This checkpoint supplies a second, independent dispersion coordinate for the broad-\(J\) remainder.

## 1. Same-level records as pair-pair transitions

After affine normalization let
\[
P(z)=z^3+\kappa z
\]
on the retained injective tail. Write a four-root record as
\[
q=(U,V),\qquad
U=(x_1,x_2),\quad V=(y_1,y_2),
\]
and define the same-sign pair score
\[
T(U)=P(x_1)+P(x_2),\qquad T(V)=P(y_1)+P(y_2).
\]
The scalar record level is
\[
D(q)=T(U)-T(V).
\]

For two records \(q_0=(U_0,V_0)\), \(q_1=(U_1,V_1)\) on the same scalar level,
\[
D(q_0)=D(q_1),
\]
the two pair-score increments are exactly equal:
\[
\boxed{
\tau:=T(U_1)-T(U_0)=T(V_1)-T(V_0).
}
\tag{1}
\]

This \(\tau\) is the exact switching frequency used in the A02 hybrid theorem, but the counting statement below needs no prime color and no signed weight.

## 2. Uniform binary two-sum input

The repository's uniform binary cubic two-sum theorem gives, for every attained integer \(S\),
\[
\boxed{
\#\{(a,b)\in A^2:T(a,b)=S\}
\ll_{P,\varepsilon}M^\varepsilon.
}
\tag{2}
\]

The same statement survives any endpoint-distinct, row, color, or other restriction by monotonicity.

## 3. Fixed exact shift has bounded degree per base record

Fix one record
\[
q_0=(U_0,V_0)
\]
and one exact integer \(\tau\).

A target record \(q_1=(U_1,V_1)\) satisfying (1) must obey
\[
T(U_1)=T(U_0)+\tau,
\qquad
T(V_1)=T(V_0)+\tau.
\tag{3}
\]

By (2), each equation has only \(M^\varepsilon\) ordered physical pair solutions. Therefore
\[
\boxed{
\deg_\tau(q_0)
:=
\#\{q_1:D(q_1)=D(q_0),\ \Delta T_{\rm outer}=\tau\}
\ll_{P,\varepsilon}M^\varepsilon.
}
\tag{4}
\]

This is a global exact-integer statement. It does not require fixing the scalar level in advance; the base record already fixes it.

## 4. Global fourth-scale bound for one tau

There are at most \(n^4\) ordered base records. Summing (4),
\[
\boxed{
\mathcal E_\tau
:=
\#\{(q_0,q_1):D(q_0)=D(q_1),\ \Delta T_{\rm outer}=\tau\}
\ll_{P,\varepsilon}M^\varepsilon n^4.
}
\tag{5}
\]

Every C02 restriction only decreases this positive count. Hence (5) applies directly to the endpoint-disjoint projected-fiber off-diagonal remainder, including after the \(J=0\) deletion.

Consequently any menu \(\mathcal T\) of exact shifts satisfies
\[
\sum_{\tau\in\mathcal T}\mathcal E_\tau
\ll
M^\varepsilon |\mathcal T|n^4.
\tag{6}
\]
In particular every family supported on at most \(n^{1-o(1)}\) exact \(\tau\)-values is already fifth scale.

## 5. Quantitative dispersion forced by a counterexample

If a C02 subfamily has size
\[
n^{5+\delta-o(1)},
\]
then (6) forces
\[
\boxed{
\#\operatorname{supp}(\tau)
\ge n^{1+\delta-o(1)}.
}
\tag{7}
\]

Together with checkpoint 02, the same hypothetical excess must therefore be broad in two independent exact coordinates:
\[
\boxed{
\#\operatorname{supp}(\tau)\ge n^{1+\delta-o(1)},
\qquad
\#\operatorname{supp}(J)\ge n^{\sigma+\delta-o(1)},
\quad
\sigma=\frac1{23750}.
}
\tag{8}
\]

The two statements arise from different mechanisms:
- \(\tau\): binary cubic two-sum rigidity gives bounded degree per base record;
- \(J\): the divisor relation \(h-h'\mid3J\) transfers Lai--Wu's 2D diagonal saving.

Thus the remaining obstruction cannot be a fixed-frequency, few-frequency, fixed-potential, or few-potential family.

## 6. Stronger local interpretation

Let \(\mathcal F\) be any C02 family with \(E\) ordered record pairs and let \(N\le n^4\) be the number of base records that occur. The average graph degree is \(E/N\).

Equation (4) says that at every base record, one exact \(\tau\)-value accounts for only \(M^{o(1)}\) target records. Therefore a dense subfamily with local degree \(d(q)\) uses at least
\[
d(q)M^{-o(1)}
\]
different exact switching frequencies at that base.

In particular, after the standard pruning of vertices below half the average degree, an \(n^{5+\delta-o(1)}\) counterexample contains a positive fraction of its pair mass on base records each seeing
\[
n^{1+\delta-o(1)}
\]
different exact \(\tau\)-values.

This is the useful interface to A02's exact-shift / centered-phase code: broadness is local, not merely global.

## 7. Live successor

A successful next step must exploit the simultaneous broadness in
\[
(\tau,J)
\]
rather than try another pointwise fibre estimate.

The strongest existing interfaces are:
1. A02: for fixed outer pair-pair, the same-level code
   \((b,\Delta_\square R,W_\square)\) has absolute fibre at most \(8\);
2. A02: retaining exact \(\tau\) with the assigned centered residue reaches the correct row-normalized \(n^{-2}\) energy before the physical \(\beta=0\) evaluation;
3. B03: an exact lift-pair label has constant rooted multiplicity;
4. checkpoint 02 here: fixing nonzero \(J\) makes the ordinary-defect displacement divisor-sparse.

The next C02 target is a joint incidence theorem showing that a base record cannot simultaneously support \(n^{1+\delta}\) exact \(\tau\)'s and the required broad \(J\)-profile without producing one of the paid A02/B03 degeneracies.

No scalar-eighth closure is claimed.
