# C01 checkpoint — the simultaneous two-port center pencil is generically finite after retaining vertex rho and the two physical port labels

**Status: PROVED ambient generic pencil theorem. Scalar eighth remains OPEN.**

C02's center-synthesis sharpness result shows that two separate one-port n^-1 Gram gains cannot be multiplied abstractly through the center: many centers may share one ordered boundary pair and one total walk label.

The physical two-port walk has a finer state before the two port labels are convolved. Fix target boundaries A,B and write
\[
c_1=(X,X-j_1),\qquad c_2=(X,X-j_2),
\]
\[
d_1=(A,v),\qquad d_2=(B,w).
\]
Let \((\zeta_i,\theta_i)\) be the genuine one-port voltage and quotient-phase label of \(c_i\to d_i\), and retain the vertex-attached normalized row coordinate
\[
\rho=\frac{P_\kappa(X)-P_\kappa(X-j_1)}{j_1^2}.
\]

Then, for every fixed rational depressed-cubic coefficient \(\kappa\), the map
\[
\boxed{
(X,j_1,j_2,v,w)
\longmapsto
(\rho,\zeta_1,\theta_1,\zeta_2,\theta_2)
}
\tag{1}
\]
is generically finite on the live p-unit chart.

Consequently, away from one bounded-degree Jacobian exceptional locus,
\[
\boxed{
A,B,\rho,(\zeta_1,\theta_1),(\zeta_2,\theta_2)
\text{ fixed}
\Longrightarrow O_P(1)
\text{ residue walk states}.
}
\tag{2}
\]
After restoring the exact center level and fixed-t outer-record provenance, the physical fibre is \(M^{o(1)}\).

If the total walk label
\[
Z=-\zeta_1+\zeta_2,\qquad Q=\theta_2/\theta_1
\tag{3}
\]
is fixed, then retaining \(\rho\) and only the first individual label already fixes the second:
\[
\zeta_2=Z+\zeta_1,\qquad \theta_2=Q\theta_1.
\tag{4}
\]
Thus
\[
\boxed{
A,B,\rho,(Z,Q),(\zeta_1,\theta_1)
\text{ fixed}
\Longrightarrow M^{o(1)}
\text{ full physical walks}.
}
\tag{5}
\]

So a power-size physical simultaneous center pencil with one boundary pair and one total \((Z,Q)\) cannot hide in center-completion multiplicity. It must spread in at least one of the already-present states
\[
\boxed{\rho,\quad(\zeta_1,\theta_1).}
\tag{6}
\]

## 1. Physical formulas

For \(P_\kappa(U)=U^3+\kappa U\) and
\[
Q_\kappa(a,b)=a^2+ab+b^2+\kappa,
\]
a source chord \(c=(X,X-j)\) and target chord \(d=(T,u)\), with target gap \(r=T-u\), have
\[
\zeta(c,d)=
\left[
P_\kappa(X)-P_\kappa(X-j)-P_\kappa(T)+P_\kappa(u)
\right]\frac{r}{j-r},
\tag{7}
\]
\[
\lambda(c,d)=
\frac{Q_\kappa(T,u)}{Q_\kappa(X,X-j)}-\frac rj,
\tag{8}
\]
\[
\mu(c,d)=
\frac{Q_\kappa(u,X-j)}{Q_\kappa(T,X)}
-\frac{u-(X-j)}{T-X},
\tag{9}
\]
\[
\theta(c,d)=\lambda(c,d)/\mu(c,d).
\tag{10}
\]
All deleted denominators are precisely the already-separated non-live charts.

## 2. Five-by-five Jacobian

Put
\[
\mathfrak J_\kappa=
\det\frac{\partial(\rho,\zeta_1,\theta_1,\zeta_2,\theta_2)}
{\partial(X,j_1,j_2,v,w)}.
\tag{11}
\]

Two exact specializations prove that the cleared numerator is not identically zero for any fixed rational \(\kappa\).

For
\[
(X,j_1,j_2,A,B,v,w)=(5,2,3,11,13,7,9),
\]
\[
\mathfrak J_\kappa=
-\frac{N_1(\kappa)}
{9(\kappa-989)^2(\kappa-165)^2(\kappa+39)^2(\kappa+49)},
\tag{12}
\]
where
\[
\begin{aligned}
N_1(T)={}&
(T+259)
(T^4-5015T^3+6526239T^2-2889868653T-37717944732)\\
&\times
(T^5+29T^4-59638T^3-5164358T^2
+2510013237T-228986952471).
\end{aligned}
\tag{13}
\]

For
\[
(X,j_1,j_2,A,B,v,w)=(4,1,2,9,12,6,8),
\]
\[
\mathfrak J_\kappa=
-\frac{N_2(\kappa)}
{(\kappa-288)^2(\kappa-42)^2(\kappa+28)^2(\kappa+37)},
\tag{14}
\]
where
\[
\begin{aligned}
N_2(T)={}&
2(T+208)
(T^4-728T^3+124944T^2-18333952T-315320320)\\
&\times
(T^5+316T^4+29850T^3-818359T^2
-66508006T-170827440).
\end{aligned}
\tag{15}
\]

Exact Euclidean division gives
\[
\boxed{\gcd_{\mathbf Q[T]}(N_1,N_2)=1.}
\tag{16}
\]

The denominator root sets
\[
\{989,165,-39,-49\},\qquad
\{288,42,-28,-37\}
\]
are disjoint. At every denominator root of the first specialization the second numerator is nonzero, and conversely:
\[
\begin{array}{c|r}
989&-1088686548673449735728006004780\\
165&841694277517594379842500\\
-39&-10394564994137540580\\
-49&263218259543240443680
\end{array}
\tag{17}
\]
for \(N_2\), while
\[
\begin{array}{c|r}
288&198509398203513036717495252\\
42&-6095338073106299871213402\\
-28&3378341895262815214597248\\
-37&5672420469657145894781952
\end{array}
\tag{18}
\]
for \(N_1\).

Therefore for every rational \(\kappa_0\), at least one live specialization has nonzero Jacobian. Hence
\[
\boxed{\mathfrak J_{\kappa}\not\equiv0}
\tag{19}
\]
for every fixed rational cubic.

## 3. Generic finite physical fibre

On \(\mathfrak J_\kappa\ne0\), (1) has full rank five. Bézout therefore gives \(O_P(1)\) residue solutions after the five outputs are prescribed.

Once \(X,j_1,j_2\) are fixed, the fourth center root \(X_2\) is recovered from the fixed exact level:
\[
P_\kappa(X_2)
=
t-P_\kappa(X)+P_\kappa(X-j_1)+P_\kappa(X-j_2),
\tag{20}
\]
so it has at most three residue values.

Each target chord \((A,v)\), \((B,w)\) has only \(M^{o(1)}\) full fixed-t outer-record provenance by C02. This proves (2) and (5).

## 4. Meaning for the simultaneous-pencil obstruction

The abstract sharpness model keeps only the total walk label and can therefore place many centers on one label cell. Equation (5) shows that the true cubic walk cannot additionally keep both the vertex state \(\rho\) and one physical port-split label fixed.

A heavy physical pencil must spread polynomially in the refined state
\[
(\rho,\zeta_1,\theta_1).
\tag{21}
\]

This is structurally useful because both coordinates already exist before center synthesis:

- fixed \(\rho\) has C05's genuine row-normalized mass \(n^{-1+o(1)}\);
- \((\zeta_1,\theta_1)\) is the genuine one-port additive/multiplicative spectral label and has constant fixed-source physical fibre.

Thus the sharp abstract center-pencil example is no longer a faithful model once both true states are retained.

## 5. Exceptional locus and exact successor

Every positive-dimensional refined-pencil fibre lies in
\[
\boxed{\mathfrak J_\kappa=0.}
\tag{22}
\]

No claim is made that the actual root set cannot concentrate there. The critical locus is bounded-degree and lives on the same physical walk variables as the existing pole-cancel/alignment cleanup.

The remaining operator task is now exact:

1. keep one individual port label inside the one-port spectral Hilbert space;
2. keep \(\rho\) on the center vertex until after the \(XDY\) contraction;
3. use (5) as the synthesis fibre;
4. verify that the fixed-\(\rho\) \(n^{-1+o(1)}\) mass and one-port spectral gain are not charged twice.

If this typing is valid, it removes the simultaneous-pencil model that currently prevents the two one-port gains from multiplying.

No global STATUS.md or HANDOFF.md edit is made.
