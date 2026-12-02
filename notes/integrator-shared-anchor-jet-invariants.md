# Integrator — shared-anchor return-map jet obstruction

**Status: exact formal-jet identities proved.** The arithmetic task is to show that the actual A05 shared-anchor family cannot concentrate on the resulting low-dimensional commuting loci.

## 1. A large common-anchor family is forced

A05's maximal-band graph has at most \(n\) physical vertices and \(E\ge n^{1+\gamma-o(1)}\) edges, \(\gamma=\delta_*/4>0\). Repeated Janzer extraction yields
\[
\mathcal C\gg n^{1+\gamma-o(1)}
\]
edge-disjoint cycles of one fixed length \(L=2k\). Every cycle is individually simple and rainbow in the common native \((p,t,T)\) cell, the lifted shift, and the retained arithmetic labels. Since
\[
\sum_{v\in V(G)}\#\{C\in\mathcal C:v\in C\}=L|\mathcal C|,
\]
some physical vertex \(v_*\) lies on \(\gg n^{\gamma-o(1)}\) cycles. These cycles need not be vertex-disjoint away from \(v_*\).

On a smooth unramified B04 chart, every such cycle defines a local return germ at the same physical anchor. Traversing a native bipartite edge backwards means using the inverse correspondence; the signed exact level alternates \(t,-t\). The modular switch curve is unchanged because \(p\mid t\), but exact lift identities must retain the sign.

## 2. Second-order commutator invariant

Let
\[
F(x)=\lambda_Fx+a_Fx^2+O(x^3),\quad
G(x)=\lambda_Gx+a_Gx^2+O(x^3),
\]
with \(\lambda_F\lambda_G\ne0\). For the convention
\[
[F,G]=F^{-1}\circ G^{-1}\circ F\circ G,
\]
formal composition gives
\[
[F,G](x)=x+\kappa_2(F,G)x^2+O(x^3),
\]
where
\[
\kappa_2(F,G)
=\frac{a_G(1-\lambda_F)}{\lambda_G}
+\frac{a_F(\lambda_G-1)}{\lambda_F}.
\]
If both multipliers are nontrivial, define
\[
\chi(F)=\frac{a_F}{\lambda_F(\lambda_F-1)}.
\]
Then
\[
\kappa_2(F,G)
=(\lambda_G-1)(1-\lambda_F)(\chi(G)-\chi(F)).
\]
Consequently, if two cycles with \(\lambda_F,\lambda_G\ne1\) have different \(\chi\), their return germs do not commute to second order. If \(\lambda_F=1\ne\lambda_G\), the coefficient is \(a_F(\lambda_G-1)\); the symmetric case is \(a_G(1-\lambda_F)\).

This gives a sharp first dichotomy for the \(\gg n^\gamma\) return germs at \(v_*\): either a nonzero second-order commutator exists, or all nontrivial-multiplier cycles share one \(\chi\), while any multiplier-one cycle must have zero quadratic coefficient to commute with them at this order.

## 3. Tangent-to-identity branch

If \(\lambda_F=\lambda_G=1\), write
\[
F=x+ax^2+bx^3+O(x^4),\qquad
G=x+cx^2+dx^3+O(x^4).
\]
The \(x^2\) and \(x^3\) commutator coefficients vanish, and the first possible term is
\[
[F,G](x)=x+\kappa_4(F,G)x^4+O(x^5),
\]
\[
\kappa_4(F,G)=ac(c-a)+bc-ad.
\]
When \(a,c\ne0\), put \(\psi(F)=b/a-a\). Then
\[
\kappa_4(F,G)=ac(\psi(F)-\psi(G)).
\]
If \(a=0,c\ne0\), fourth-order commutation forces \(b=0\). If all quadratic coefficients vanish, this test is silent and higher jets are necessary.

## 4. Three paths with common endpoints

Suppose three path germs share source and target coordinates and
\[
H_i(x)=\mu x+\nu_i x^2+\kappa_i x^3+O(x^4),\qquad \mu\ne0.
\]
Set \(C_{1j}=H_1^{-1}\circ H_j\), \(j=2,3\). Both are tangent to the identity. With
\[
\zeta_i=\mu\kappa_i-\nu_i^2,
\]
their fourth-order commutator coefficient is
\[
\kappa_4(C_{12},C_{13})
=-\mu^{-3}
\det\begin{pmatrix}
1&\nu_1&\zeta_1\\
1&\nu_2&\zeta_2\\
1&\nu_3&\zeta_3
\end{pmatrix}.
\]
Thus noncollinearity of the three path-jet points is exactly the noncommutativity test at this order.

For distinct path multipliers \(\mu_i\), let \(s_i=\nu_i/\mu_i^2\). The cycle \(C_{ij}=H_i^{-1}H_j\) has
\[
\lambda_{ij}=\mu_j/\mu_i,\qquad
\chi(C_{ij})=
\frac{\mu_i\mu_j(s_j-s_i)}{\mu_j-\mu_i}
\]
when \(\mu_i\ne\mu_j\). This converts the second-order commuting condition into an explicit divided-difference constraint on the path jets.

## 5. Arithmetic interface and exact next target

The support-integration branch proves:
- a prescribed \(m\le n^{\gamma-\epsilon}\) can be imposed on every actual companion turn by cloning the native graph;
- a traversal-signed three-edge path is encoded up to \(M^{o(1)}\) by its two exact midpoint half-increments;
- the realized pair of turn cofactors modulo \(p\) can avoid a pre-supplied subpower menu of bounded-degree plane curves.

The unresolved bridge is to express \(\chi,\psi\), or the determinant in the three-path formula, as bounded-degree algebraic functions of an exact turn-code on the **same** common-\((p,t,T)\) support. The existing two-increment theorem does not by itself do this for an entire long cycle. No such elimination or scalar-eighth saving is claimed.

## 6. Exact regression

Run python experiments/integrator_shared_anchor_jet_checks.py. It uses rational arithmetic only and checks:
1. the general second-order commutator formula;
2. the first nonzero fourth-order coefficient for two tangent-to-identity germs;
3. the determinant formula for three common-multiplier path germs;
4. the divided-difference formula for distinct path multipliers.

The regression verifies the formal identities; it is not evidence for the missing arithmetic variation theorem.
