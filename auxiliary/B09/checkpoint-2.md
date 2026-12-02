# B09 checkpoint 2 — exact carry interface and new theorem audit

Date: 2026-12-02  
Owner: B09 / anchored conic incidence  
Target branch: research/aux-b09-anchored-conic-incidence  
Status: the modular conic problem is identified exactly with cubic-image difference energy; two further primary theorem families have been audited; the first-prime carry is isolated algebraically and regression-tested. No closing theorem is claimed.

## 1. Exact dictionary: conic incidence is cubic-image difference energy

Let
\[
P(T)=aT^3+bT^2+cT+d,\qquad a\ne0,
\]
over a prime field of characteristic \(p>3\), and define
\[
q(u,v)=a(u^2+uv+v^2)+b(u+v)+c.
\]
Then
\[
P(u)-P(v)=(u-v)q(u,v).
\]

For a physical quadruple \((x,y,z,w)\), put
\[
j=x-y,\qquad j'=z-w.
\]
When \(j'\ne0\pmod p\), define \(\alpha=j/j'\in\mathbb F_p\). The modular score equality is exactly
\[
P(x)-P(y)=P(z)-P(w)
\quad\Longleftrightarrow\quad
\alpha q(x,y)=q(z,w).
\]
With the physical parametrization
\[
x=Y+\alpha(Z-W),\quad y=Y,\quad z=Z,\quad w=W,
\]
the right-hand side is the anchored conic \(G_{Z,Y}(W,\alpha)=0\) already recorded in checkpoint 1. In depressed coordinates \(P(T)=T^3+KT+\mathrm{constant}\), its exact polynomial identity is
\[
G_{Z,Y}(W,\alpha)
=\alpha q(Y+\alpha(Z-W),Y)-q(Z,W).
\]
Consequently
\[
P(Y+\alpha(Z-W))-P(Y)-P(Z)+P(W)
=(Z-W)G_{Z,Y}(W,\alpha).
\]
This is an identity over the field, not merely a degree comparison.

Equivalently, if
\[
r(g)=\#\{(x,y)\in A_p^2:P(x)-P(y)=g\},
\]
then the total uncolored modular four-root count is
\[
\sum_{g\in\mathbb F_p}r(g)^2
\]
after the zero-gap/repeated-root exclusions are imposed. Each admissible four-root record has a unique \(\alpha=j/j'\), so the conic representation neither creates nor loses records. Since \(P\) has degree three, \(r(g)\le3n\), while \(\sum_g r(g)=n^2\), giving the universal \(O(n^3)\) bound. Checkpoint 1 constructs \(\gg n^3\) four-distinct records on nonsingular conics with nonzero exact integer defect and \(M\le7p\), so this exponent is sharp.

**Consequence.** A theorem whose input is only the uncolored set \(A_p\), the conic coefficients, and the condition \(G=0\) cannot yield a power saving over \(n^3\) in the target scale. The obstruction is not a weak choice of point-conic theorem: the incidence count itself is the additive energy of the cubic image \(P(A_p)\), and that image can be additively concentrated even when the physical root set is sparse.

## 2. What the modular conic forgets: exact p-adic carry

Write each physical root as
\[
x_i=r_i+pk_i,\qquad 0\le r_i<p.
\]
For a cubic polynomial,
\[
P(r+pk)=P(r)+pkP'(r)+p^2k^2(3ar+b)+ap^3k^3.
\]
If
\[
t=P(x)-P(y)-P(z)+P(w)
\]
and the residue-level conic condition gives \(p\mid t\), then
\[
\frac tp\equiv
\frac{t_0}{p}
+k_xP'(r_x)-k_yP'(r_y)-k_zP'(r_z)+k_wP'(r_w)
\pmod p,
\]
where
\[
t_0=P(r_x)-P(r_y)-P(r_z)+P(r_w).
\]
Thus the first carry digit is affine in the four physical lift digits \(k_i\). The mod-\(p\) conic sees only \(r_i\) and is blind to this digit.

For the depressed cubic, the main integrator bridge gives a stronger exact identity. Choose an integer representative \(\alpha_0\) of the residue slope and write
\[
j-\alpha_0j'=pu,\qquad q(z,w)-\alpha_0q(x,y)=pv.
\]
Then
\[
\boxed{\frac tp=uq(x,y)-j'v.}
\]
This retains the exact integer quotient rather than only its residue. It is an interface to the main fixed-\(T\) primitive-matrix problem, not a new B09 proof; see the current integrator cofactor/row-color Jacobi bridge.

At \(M\asymp p\), a cubic defect satisfies \(|t|=O(p^3)\), so \(t/p=O(p^2)\). A congruence modulo \(p^2\) for \(t/p\) leaves only \(O(1)\) possible exact quotients, but the first-prime condition \(P^-(t)=p\) is still an integer roughness condition, not a finite-field condition. A useful lifted theorem must retain the exact quotient (or split the bounded number of exact representatives) and then retain its least-prime label. Merely passing from \(\mathbb F_p\) to \(\mathbb Z/p^2\mathbb Z\) does not encode the arithmetic sieve automatically.

The regression script now checks both the exact identity \(t/p=uq-j'v\) and the first carry-digit formula on all 336 records in the \(p=101\) sparse-root example. Both checks pass.

## 3. New primary theorem audit: p-adic point-line incidence

Yuhan Chu, *Point-Line Incidence Estimates in \((\mathbb Z/p^k\mathbb Z)^2\)*, arXiv:2510.20104 (v1 dated 23 October 2025; HTML version dated 22 March 2026). Theorems 1.1–1.3 are the relevant statements.

- Theorem 1.1: if \(|\mathcal P|,|\mathcal L|\le N=p^\gamma\), \(0<\gamma<2\), and every two lines are 1-separated in direction or distance, then \(I(\mathcal P,\mathcal L)\ll N^{3/2-\varepsilon(\gamma)}\).
- Theorem 1.2: the unbalanced Stevens–de Zeeuw exponent \(I\ll |\mathcal P|^{11/15}|\mathcal L|^{11/15}+|\mathcal P|+|\mathcal L|\) under \(|\mathcal L|^{7/8}<|\mathcal P|<|\mathcal L|^{8/7}\) and \(|\mathcal P|^{-2}|\mathcal L|^{13}\ll p^{15}\), again requiring separated lines.
- Theorem 1.3: for non-separated weighted point/line sets with dimensional spacing exponents \(\gamma,\delta\), put \(c^{-1}=\max(\gamma+\delta-1,2)\). Its bound is
  \[
  I_w\le C(p,\varepsilon)p^{k(c+\varepsilon)}
  (K_\gamma K_\delta)^c
  |\mathcal P|_w^{1-c}|\mathcal L|_w^{1-c}.
  \]
  The implicit constant is stated as \(C(p,\varepsilon)\), so its dependence on the prime must be retained in any numerical exponent comparison.

### Test against the actual two-anchor line

Subtracting the two conic equations for the same \(\alpha\) and distinct anchors \(W,W'\) gives
\[
(2\alpha^3+1)Z+3\alpha^2Y
=(\alpha^3-1)(W+W').
\]
For \(\alpha^3\ne1\), these are parallel lines in the \((Z,Y)\)-plane, indexed by \(S=W+W'\). Their physical multiplicity is
\[
r_{A+A}(S)=\#\{(W,W')\in A^2:W+W'=S\}.
\]
This is the correct weighted line family; replacing it by the unweighted support of \(A+A\) discards the physical anchor-pair multiplicity.

For fixed \(\alpha\), every point \((Z,Y)\) determines at most one offset \(S\) in this parallel family. Thus the unweighted distinct-line incidence count is already at most \(|A_p\times A_p|=p\); applying Theorem 1.1 or 1.2 to the separated support cannot improve that elementary bound. The issue is entirely the weight \(r_{A+A}(S)\), which can be as large as \(n\). When \(\alpha^3=1\), the coefficient of \(S\) vanishes and the anchor-pair line family collapses; those exceptional slopes are already separately handled.

The separation split is exact:
- distinct offsets \(S\pmod p\) give 1-separated parallel lines;
- lines with the same offset modulo \(p\) but different higher digits are not 1-separated in distance, so the non-separated weighted theorem is the only candidate without additional structure.

The point set has \(|A_p\times A_p|=n^2\asymp p\). For the unweighted support of the lifted offsets in \(R_3\), the natural scale dimension is \(\delta=1/3\): there are \(p\) offsets, at most \(n=p^{1/2}\) distinct lifts in a fixed residue class modulo \(p\), and at most one offset in a fixed class modulo \(p^2\) once \(p\gg1\). But the physical weight at one exact offset can be \(n\), so the weighted spacing constant \(K_\delta\) is not \(O(1)\); it can be as large as \(n\). Even under the optimistic false assumption \(K_\delta=O(1)\), taking \(\gamma=\delta=1/3\), \(c=1/2\), \(|\mathcal P|_w=|\mathcal L|_w=p\), Theorem 1.3 gives only
\[
I_w\le C(p,\varepsilon)\,p^{3/2+3\varepsilon}\,p=C(p,\varepsilon)p^{5/2+3\varepsilon},
\]
which is already worse than the elementary \(p^{3/2}=n^3\) weighted scale. The actual \(K_\delta\) can be as large as \(n\), which adds another factor \(n^{1/2}=p^{1/4}\); the prime-dependent constant must also be carried explicitly. Splitting into multiplicity layers does not restore the missing physical pairing. This is a quantitative mismatch, not a theorem application.

There is a more basic scope obstruction: the two-anchor subtraction counts points common to two conics. A one-record conic incidence need not have a second anchor at the same point. Since for fixed \((Z,Y,\alpha)\) the anchor equation is quadratic in \(W\), at most two anchors occur; the common-point line method sees only the two-anchor part and cannot bound the one-anchor records. Theorem 1.3 cannot repair this missing implication.

**Decision:** retain Chu as a possible tool for a future genuinely lifted, weighted line reduction, but do not claim it controls the original one-record conic count. A valid reduction must prove that the exact quotient and first-prime mark are encoded by the point/line weights and that the separated/non-separated hypotheses hold for those weights.

## 4. New primary theorem audit: quadratic VMVT / Möbius hyperbolae

Sam Mansfield and Akshat Mudgal, *A Quadratic Vinogradov Mean Value Theorem in Finite Fields*, arXiv:2310.02950v2; published in *The Quarterly Journal of Mathematics* 75 (2024), 1007–1029, DOI 10.1093/qmath/haae041.

Theorem 1.3 states that for \(s\ge3\) and \(A\subset\mathbb F_p\) with \(|A|\ll p^{1/2}\),
\[
J_s(A):=\#\left\{
\sum_{i=1}^s x_i=\sum_{i=1}^s x_{i+s},\
\sum_{i=1}^s x_i^2=\sum_{i=1}^s x_{i+s}^2
\right\}
\ll |A|^{2s-2-1/9}.
\]
The proof uses a special family of modular hyperbolae and Möbius transformations on the Cartesian product \(A\times A\).

The size hypothesis is exactly the sparse-root scale \(n\ll\sqrt p\), so this is a serious nearby theorem. However the actual fixed-slope system is
\[
x-y=\alpha(z-w),\qquad q(z,w)=\alpha q(x,y).
\]
Under the natural scaling \((z,w)\mapsto(\alpha z,\alpha w)\), the gap scales by \(\alpha\), while the homogeneous quadratic part of the cofactor scales by \(\alpha^2\). Thus the second relation has an \(\alpha^3\) mismatch in its leading quadratic part. In depressed coordinates the full cofactor is \(q(u,v)=u^2+uv+v^2+K\), so the scaled relation also retains the lower-order term \((1-\alpha^2)K\). The two equations therefore do not become equality of first and second moments of tuples from a set of size \(O(n)\). The only coefficient-level alignments with an untwisted quadratic-moment system occur in already-paid exceptional cases: for \(K=0\), cube roots \(\alpha^3=1\); for \(K\ne0\), matching both the quadratic and constant coefficients also requires \(\alpha^2=1\), hence \(\alpha=1\).

There is also a geometric obstruction to applying the Möbius-hyperbola incidence lemma directly. For fixed \(\alpha\), diagonalizing the quadratic part \(Q_\alpha(Z,Y)\) requires a linear transformation mixing \(Z\) and \(Y\). The image of \(A\times A\) is then a rotated grid, not a Cartesian product. More strongly, for generic \(\alpha\), both the \(Z^2\) and \(Y^2\) coefficients of \(G_{Z,Y}(W,\alpha)\) are nonzero; separate coordinate-wise Möbius changes preserve the bidegree and cannot turn this conic into the bilinear graph \((U-a)(V-b)=c\). The required mixing is precisely what destroys the Cartesian-product hypothesis.

**Decision:** Theorem 1.3 is not a direct bound for the present conic. A mixed/twisted quadratic VMVT with the same physical root set and the \(\alpha^3\) scaling retained would be a genuinely new theorem; do not cite Mansfield–Mudgal as if it already supplies it.

## 5. Cross-ratio support against the live main obstruction

The current integrator bridge gives
\[
\lambda=\Omega/g\equiv j/j'-j'/j=\alpha-\alpha^{-1}\pmod p.
\]
Thus fixing \(\lambda\) leaves at most two conic slopes \(\alpha\). But A08's affine critical-height family realizes one fixed \(\alpha=211\), hence one fixed \(\lambda\), with \(\gg n\) records, distinct first-prime row colors, and distinct integer \(\Omega\). It survives the fixed-\(T\)/common-lift selections at linear scale but its physical graph is only a root-disjoint matching, with no cycle.

Therefore:
- any claim that a fixed \(\lambda\)-fibre is \(o(n)\) is false;
- distinct row colors and distinct integer \(\Omega\) alone are insufficient;
- the viable target is to exclude superlinear reuse or control a signed aggregate across many \(\lambda\)-classes while retaining the exact lift and the rainbow-cycle structure.

This is consistent with the latest main synthesis; it does not close the scalar eighth.

## 6. Current decision and successor

### Rejected as direct closures

1. Generic point-conic incidence (MPW) and generic Möbius-hyperbola incidence (Rudnev–Wheeler): already audited in checkpoint 1; the full uncolored \(n^3\) target is sharp.
2. Mansfield–Mudgal quadratic VMVT: correct sparse cardinality range, wrong moment system and wrong coordinate product after the required slope-dependent diagonalization.
3. Chu p-adic point-line incidence: the two-anchor reduction is weighted and only sees common-point pairs; its non-separated bound has no saving at the natural \(k=3\), mass-\(p\) scale.
4. Do not repeat A09's sparse-moduli large sieve or weighted cross-code searches; those are already owned and audited by A09.

### Next active subclaim

Search for a theorem or prove a restricted lemma for the **lifted, colored conic incidence** in which:
- the residue conic \(G=0\) is retained;
- the exact carry \(t/p\) (equivalently the integer \(u,v\) in the cofactor identity) is retained;
- the first-prime row color is retained;
- the physical third root \(X\in A\) is retained;
- the result is tested against the \(\gg n^3\) uncolored construction and the A08 linear fixed-\(\lambda\) matching.

A candidate theorem that only sees the residue conic, only counts two-anchor intersections, or averages away the integer lift is not an attachment. Continue by searching for an arithmetic incidence theorem on the actual lift variables, not another unweighted finite-field point-conic bound.
