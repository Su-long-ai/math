# Private odd support of each actual projective direction and every two/four-direction subset

**Unrestricted scalar eighth moment OPEN.** The [physical projective action](https://github.com/Su-long-ai/math/blob/ed35c1e97304cbb410daf018cd0a7659669d8bea/notes/original-projective-action-and-mutual-splitting-banks.md) already supplies superlinear squarefree support for two whole split quartics on the original octets. This note shows how that support must be distributed among the *literal* rational directions. In particular no individual branch can carry only a subpower odd radical, and all four-subsets of a fixed direction list contribute superlinear support. It does not produce a short menu of the actual prime names.

Work on that note's original nonzero, nonresonant determinant stock (its omitted original mass is \(Ln^5\)), with level \(s\), real row weights in \([0,1]\), \(U_s,W=\sum U_s,T=\sum U_s^2\), \(M\le n^C\), \(L=M^{o(1)}\). Both genuine matrices \(C_E,C_F\) have determinant \(s\). Keep a **common** primitive integer input \(v\) of polynomial height, e.g. \(v=(1,0)\). It can be fixed separately at each level or selected from a predetermined subpower list common to that level at the corresponding union cost. The proof does not permit a freely chosen different input for every source. Let \(z\) range over distinct prescribed polynomial-height rational projective directions, written as primitive integer pairs. Put
\[
        (r,t)=\operatorname{prim}(\operatorname{adj}(C_E)C_Fv),\qquad
        L_z(E,F)=\det((r,t),z).
\]
Signs of the primitive pair may be chosen consistently or included in the squareclass menu. An arbitrary early prime list \(\mathcal P_E\) of size \((\log M)^{1+o(1)}\), allowed to depend on the whole actual \(E\), must include the primes of \(s\). For a nonzero integer \(a\), write \(\rho_E(a)\) for the product of primes outside this list at which \(a\) has odd valuation.

For any fixed subset \(Z_0\) of \(m\in\{1,2,4\}\) of those directions and any \(H\ge1\), the original mass of
\[
               \rho_E\!\left(\prod_{z\in Z_0} L_z(E,F)\right)\le H
\]
on the live stock is at most
\[
       \boxed{\quad L W+L H\,W^{m/4}T^{1-m/4}.\quad}                   \tag{1}
\]
The \(LW\) term allows the exact zero letters. More generally the same bound holds if the signed squareclass outside the early list is in an arbitrary source-dependent menu of at most \(H\) names at polynomial height. No class prediction is allowed to depend on the unseen target. If \(T\ge n^{5+\delta}\), \(W\le n^4\), simultaneous application to the fixed list's subsets excludes a power-small portion where a 1-, 2-, or 4-subset has outside odd radical below \(n^{(1+\delta)m/4-\eta}\) for any fixed \(\eta>0\). A polylogarithmic global list also works, provided its primes added to the early lists remain within the stated size bound. For example consecutive integral directions \(1,\ldots,\lfloor\log n\rfloor\) have all direction-determinant primes \(\le\log n\).

## 1. Primitive content genuinely pays no new prime names

Put \(V_F=\operatorname{prim}(C_F v)\) and \(g_F=\gcd((C_Fv)_1,(C_Fv)_2)\). The adjugate identity and primitive input imply \(g_F\mid s\). Likewise if \(g=\gcd((\operatorname{adj}(C_E)C_Fv)_1,(\operatorname{adj}(C_E)C_Fv)_2)\), then \(g_F\mid g\) and \(g/g_F\mid s\), by applying \(C_E\) to \(\operatorname{adj}(C_E)V_F\). In particular all new content is early. The exact determinant identity is
\[
    \det(V_F,C_E z)=(g/g_F)\,L_z(E,F).                               \tag{2}
\]
This may change rational squareclasses at primes dividing \(s\), but changes none of the outside odd support. The new formula is a genuinely homogeneous linear form in the **same** primitive two coordinates \(V_F\) across all source rows at the level. Using the separate affine ratios \(r/t-z\) would introduce a changing denominator and is not the same class condition for an odd number of factors.

The linked projective correspondence bound gives at most \(L\) target rows for each projective \([V_F]\) at fixed \(s,v\). Each zero letter, for fixed \(E,z\), prescribes just the one target projective direction \([C_E z]\), costing \(L\); the finite union gives \(LW\). Also, for any source \(E\) and fixed \(z,z'\), at most \(L\) other source rows \(E'\) have \([C_{E'}z']=[C_Ez]\), by the same one-projective-point receipt, now applied on the source side. These are actual uniform integer bounds at the known determinant, not finite-field estimates. The hypotheses are exactly the existing nonzero and resonance screens of the linked note.

A small outside odd radical gives at most \(LH\) complete admissible squareclasses of the product in (2), at fixed \(E\). Indeed there are \(O(H)\) possible squarefree outside parts, and only \(L\) polynomial-height integer squarefree parts supported in a fixed early prime list of size \((\log M)^{1+o(1)}\). For the latter, a Rankin bound at any fixed small exponent uses \(\sum_{i\le|\mathcal P_E|}p_i^{-\epsilon}=o(\log M)\), even when the earliest possible primes are used. The signs cost a fixed factor. All scales and all coordinates in (2) have polynomial height.

## 2. The four-branch arithmetic receipt and the original weighted codegree

Suppose four genuine homogeneous linear forms \(\ell_i(X,Y)\) have finite polynomial-height rational coefficients and pairwise distinct projective zero sites. One prescribed nonzero rational squareclass of the product of their values at a primitive rational projective point \((R,T_0)\) of polynomial height admits only \(L\) such projective points. To check the uniformity, take a rational linear form \(J\) independent of \(\ell_4\). Set \(u=J(R,T_0)/\ell_4(R,T_0)\) on the live chart. Then
\[
       \frac{\prod_i\ell_i(R,T_0)}{\ell_4(R,T_0)^4}
                    =\prod_{i=1}^3(A_i u+B_i),
\]
where \(A_i\ne0\) and the three affine roots are distinct rational numbers. A fixed squareclass \(\sigma\) yields the curve
\[
                  y^2=\sigma\prod_{i=1}^3(A_i u+B_i).
\]
The omitted branch points cost only boundedly many projective values. Usual rational scaling by the cubic leading coefficient makes this monic, then clearing denominators and translating makes a polynomial-height Weierstrass curve with rational nonzero 2-torsion. Its entire relevant point set has polynomial Weil height, since both the class representatives and normalized coordinates have this bound. Choose one sufficiently large fixed polynomial \(B(M)\) exceeding both the actual point bound and the model requirement \(B\ge\max(e^e,(eH(E_{\rm curve}))^{c_0})\) in [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032). Its \(B^{C/\log\log B}\) estimate is \(L\), uniformly across the actual curves. The fractional-linear inverse determines at most one \([R:T_0]\) for each \(u\). This proof applies also if one original projective branch is infinity and does not treat three homogeneous factors alone as a twist of a split cubic.

Now let \(r_0=4/m\) and at a fixed level take \(r_0\) source rows in the \(r_0\)-th weighted moment of target degrees. If their total four output sites \([C_E z]\) for \(z\in Z_0\) are distinct, each source has at most \(LH\) admissible product squareclasses, so altogether at most \(LH^{r_0}\) product classes. The four-branch receipt and the original \(L\)-fiber of \([V_F]\) give at most \(LH^{r_0}\) common target rows, hence at most this actual target weight. Repeated output sites can occur only between different sources in the tuple, since each matrix is invertible at \(s\ne0\) over \(\mathbb Q\). From (2)'s projective receipt the sum of such source-tuple weights is at most \(L U_s^{r_0-1}\): choose the other sources freely and use the one projective correspondence for a colliding pair and roles. On this exceptional part the common target weight is simply at most \(U_s\). For \(r_0=1\) the exceptional term is absent.

If \(D_s(F)\) denotes the total true matched source weight at \(F\), this proves
\[
    \sum_F w_F D_s(F)^{r_0}\ll L H^{r_0}U_s^{r_0},\qquad
    I_s\ll L H U_s^{2-1/r_0}.
\]
Use actual target weights in Hölder, then \(\sum U_s^{2-1/r_0}\le W^{1/r_0}T^{1-1/r_0}\) to obtain (1). Pair masks may only decrease this bound, and the \(W,T\) here are the original weights before the added branch conditions. There is no independent label draw or other frequency model in this argument.

## 3. Actual disjoint branch conductors on the same octets

For primitive \((r,t)\), two different letters \(L_z,L_{z'}\) cannot both be multiples of a prime not dividing \(\det(z,z')\): invert their two independent linear forms at that prime. Include these fixed primes in the early list. Thus the actual individual odd radicals \(R_z=\rho_E(L_z)\) are pairwise coprime and the radical in (1) for each subset is the **product** of its actual \(R_z\)'s. On all but a power-small fraction of the original screened excess, at a common input the same physical octet therefore has simultaneously:
\[
  R_z>n^{(1+\delta)/4-\eta},\qquad
  R_zR_{z'}>n^{(1+\delta)/2-\eta},\qquad
  \prod_{z\in Z_0}R_z>n^{1+\delta-\eta}\quad (|Z_0|=4).
\]
This includes all chosen subgroups of the eight literal roots of the two mutually splitting quartics, not just those two original groups. Mutual splitting across those two original groups is still the exact square-sum identity of the linked main theorem; nothing here claims mutual splitting for unrelated direction subsets. It says that even each actual branch supplies previously unnamed primes outside the prescribed early set. It does not price which ones they are, establish a simultaneous class forecast, or contradict the known positive lower.

[Exact check](../experiments/check_support_projective_private_branch_subsets.py) verifies the actual determinant and primitive scale, pairwise coprimality outside the fixed direction support, two/four-subset products and the four-branch conversion on genuine same-level source rows.
