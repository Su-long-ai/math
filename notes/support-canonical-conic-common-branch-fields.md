# Common two-sheet tests for canonical cancellation-line conics

This is an arithmetic refinement of [the ubiquitous marked conic construction](support-marked-modular-two-sheet-conics.md), not an exclusion of arbitrary two-sheeted charts. Comparing conics in this note always means comparing quadratic extensions **over the same physical function field in \(z\)**, with no arbitrary Möbius change of that coordinate.

For \(h(z)=z^3+\kappa z+k\), any root \(\gamma\) of \(h\) defines the cancellation line \(X+Y=0,\ z=\gamma W\). Given an actual point with \(s=X_0+Y_0\ne0,\ q=z_0\ne\gamma\), its plane through that line has slope \(\lambda=s/(q-\gamma)\). The residual conic has a two-sheet projection to \(z\) with quadratic square class
\[
 q_{\gamma,\lambda}(z)=A z^2+B z+C_0,\qquad
 A=4-\lambda^3,\ B=2\gamma(2+\lambda^3),\
 C_0=A\gamma^2+4\kappa(1-\lambda).
\]
The factor \(3\lambda\) from the conic equation is a square after extending the constants algebraically, which is the comparison made here. Work away from degeneracy of the residual conics.

## 1. Bounded capacity of one geometric residue sheet

Over any algebraically closed constant field of characteristic different from two and three with \(\kappa\ne0\), a prescribed nontrivial quadratic sheet accommodates at most fifteen pairs \((\gamma,\lambda)\) in this family. In a finite prime residue field the same bound holds for field-rational pairs lying in that geometric sheet.

If \(A\ne0\), then the conic smoothness ensures the two finite branch points are distinct. A common quadratic sheet therefore fixes \(U=B/A,\ V=C_0/A\). For \(2+\lambda^3\ne0\), solve \(\gamma=U A/(2(2+\lambda^3))\). Substitution into \(V\) gives
\[
 [\,4V(2+\lambda^3)^2-U^2(4-\lambda^3)^2\,](4-\lambda^3)
          -16\kappa(1-\lambda)(2+\lambda^3)^2=0.
\]
This is a nonzero polynomial of degree at most nine, since the coefficient of \(\lambda^7\) is \(16\kappa\). Thus there are at most nine \(\lambda\)'s here, with at most one \(\gamma\) each. The at most three exceptional \(\lambda\)'s satisfying \(2+\lambda^3=0\) each give at most two \(\gamma\)'s from the second invariant \(V\). This is the claimed bound.

If \(A=0\), a smooth conic here has \(B=12\gamma\ne0\) and the sheet has infinity as a branch point, distinguishing it from the preceding case. The finite branch point is \(-\kappa(1-\lambda)/(3\gamma)\ne0\). There are only three possible \(\lambda\)'s from \(\lambda^3=4\), and for each the prescribed finite branch point fixes \(\gamma\).

On a native prime mark the real hidden fourth root is \(-\gamma\) modulo \(p\), so a common geometric sheet can feature only boundedly many such true root labels when the root support is injective. It does not bound the number of section points carrying one fixed root label. In particular it does not make existence of some residue two-sheet chart rare.

## 2. True algebraic lifts do not share a sheet after an original-scale cut

Over \(\mathbb Q\) assume \(\kappa\ne0\) and \(h\) irreducible. For any true rational triple with \(s\ne0\) at \(q=z_0\), attach the foregoing canonical conic over the cubic field \(\mathbb Q(\gamma)\); the plane and slope are specified by the true point, not a supplied chart. For these charts, \(A\ne0\): otherwise \(4(q-\gamma)^3=s^3\) would be a rational identity. Reducing it modulo \(\gamma^3+\kappa\gamma+k\), its \(\gamma^2\) coefficient forces \(q=0\) and its \(\gamma\) coefficient then forces \(\kappa=0\), a contradiction. Thus this branch invariant is always available:
\[
 \mathcal U(\gamma)=\frac{2\gamma[\,2(q-\gamma)^3+s^3\,]}
                         {4(q-\gamma)^3-s^3}\ \in\mathbb Q(\gamma).
\]
Unless a small score-free locus of true triples is met, \(\mathcal U(\gamma)\) is not rational. To prove it, suppose \(\mathcal U(\gamma)=U\in\mathbb Q\). With
\[
 (q-\gamma)^3=(q^3+k)+(\kappa-3q^2)\gamma+3q\gamma^2
\]
and the basis \(1,\gamma,\gamma^2\), coefficient comparison gives
\[
\begin{aligned}
 U[4(q^3+k)-s^3]&=-12qk,\\
 4U(\kappa-3q^2)&=4(q^3+k)-12q\kappa+2s^3,\\
 12Uq&=4(\kappa-3q^2).
\end{aligned}
\]
The last equation excludes \(q=0\). When \(\kappa+3q^2\ne0\), this linear system in \(k,s^3\) after determining \(U\) gives
\[
 U=\frac{\kappa-3q^2}{3q},\qquad
 k=\frac{\kappa(\kappa-3q^2)}{9q},\qquad
 9q s^3=4(\kappa+3q^2)^2.
\]
It follows that all triples for which the branch mean is rational satisfy the bounded-degree, nonzero, score-free equation
\[
 (\kappa+3q^2)\,[9q(X_0+Y_0)^3-4(\kappa+3q^2)^2]=0.
\]
Its actual grid count is \(O(n^2)\). In an original collision where this triple is part of a chosen native row, choose its missing actual fourth root in at most \(n\) ways, then the same exact scalar allows at most \(O_\eta(M^\eta n^2)\) opposite rows. Thus the removal costs \(O_\eta(M^\eta n^5)\), no menu and no Chebotarev range assumption.

Now take two true rows at the same nonzero scalar, attach their canonical conics using any algebraic roots \(\gamma_i\) of their respective \(h_i\), and apply the previous cleanup. The [adaptive prescribed quadratic class cut](support-uniform-full-line-galois.md#3-true-same-scalar-rows-adaptive-disjointness-and-honest-prime-scope) allows the splitting fields of the \(h_i\)'s to be taken disjoint at the same original scale; for this test one needs just \(\mathbb Q(\gamma_1)\cap\mathbb Q(\gamma_2)=\mathbb Q\). Equality of the quadratic extensions over \(\overline{\mathbb Q}(z)\) would imply equality of their branch means. This common element of the two root fields would be rational, contradicting the preceding deletion. Therefore on this actual retained pair the two smooth canonical algebraic lifts cannot give the same sheet. This does not treat arbitrary rational bisections of either surface, nor does it forbid the two sheets from accidentally becoming equal at a single residue prime.

## 3. Exact resultant certificate and a depth limit

There is also an explicit integer certificate useful when a proposed mechanism forces common branch data at multiple primes or many exact \(p\)-adic digits. For each actual triple put
\[
 A_i(T)=4(q_i-T)^3-s_i^3,\qquad
 N_i(T)=2T[2(q_i-T)^3+s_i^3],\qquad
 M_i(U)=\operatorname{Res}_T(h_i(T),\,U A_i(T)-N_i(T)).
\]
Since \(h_i\) is monic, \(M_i\) is the product of the three corresponding linear factors over its splitting field. All \(A_i(\gamma)\) are nonzero in characteristic zero. The certificate \(W=\operatorname{Res}_U(M_1,M_2)\in\mathbb Z\) is nonzero by §2 (every root choice was included). Up to sign it is the product of the nine cross terms \(N_1(\gamma_1)A_2(\gamma_2)-N_2(\gamma_2)A_1(\gamma_1)\). Thus if \(|q_i|,|s_i|,|\gamma_i|\ll B\), for example \(B=2+\max_i(|q_i|,|s_i|,\sqrt{|\kappa|},\sqrt[3]{|k_i|})\) up to an absolute constant, then \(|W|\ll B^{63}\).

At a good native mark, the true fourth-root Hensel choices of \(\gamma_i\) (when simple) are \(p\)-integral and their denominators \(A_i\) can be required to be units. Failure of the latter is itself payable, by the nonzero polynomial \(\operatorname{Res}(h_i,A_i)\) and the same true marked-row grid/divisor count as in the previous conic note. If the two resulting branch means are equal modulo \(p^r\), then \(p^r\mid W\), by the resultant identity or the nonarchimedean cross product. Hence
\[
                    r\log p\le 63\log B+O(1).
\]
Equality to arbitrary depth or over \(\mathbb Q_p\) is impossible; for \(p\ge B^a\) at fixed \(a>0\) there is a fixed explicit upper depth. This only controls common branch means of these prescribed Hensel lifts. It does not infer higher digits from a level-one modular collision.

[Exact regression](../experiments/check_support_canonical_conic_branch_fields.py) checks the branch invariant eliminant, the complete coefficient comparison and the score-free rationality obstruction. The main scalar eighth is still open.
