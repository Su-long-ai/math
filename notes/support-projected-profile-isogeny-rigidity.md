# The actual ternary profile recovers its normal from its elliptic pole divisor

**Unrestricted scalar fifth-power bound OPEN.** This strengthens [the exact shared-offset rational-graph price](https://github.com/Su-long-ai/math/blob/8b10a03a9aa79ef2cc06d5143a5cbd33e98813b4/notes/support-fixed-projected-shared-offset-rational-graph.md). It concerns the literal characteristic-zero profiles of actual signed raw triples. It does not assume or supply a rational correspondence on the original positive stock.

Let \(f(X)=X^3+\kappa X\), \(\kappa\in\mathbb Q\) fixed, and \(F(P)=\sum_{i=1}^3 f(P_i)\). For a signed normal \(v\in\mathbb Q^3\) with three distinct nonzero entries, let \(C_v(s,K)\) be the smooth generic plane cubic given by \(v\cdot P=s,\ F(P)=K\). Think of \(P\) as the ordered complement of a true raw head, \(s\) its actual hyperplane value and \(K\) its actual cubic subtotal. In what follows there is no replacement of \(P\) by independent probability coordinates.

**Rigidity.** Let \(v'\) be another such normal and prescribe the triangular affine transport
\[
                s'=u s+E,\qquad K'=hK+\lambda s+D,\qquad u h\ne0
\]
with rational coefficients. The two generic Jacobians are geometrically isogenous if and only if, up to a permutation of the three raw roles,
\[
 v'=r v,\quad r\in\mathbb Q^\times,\qquad
 E=D=\lambda=0,\qquad h=(u/r)^3,\qquad
 \kappa\big((u/r)^3-u/r\big)=0.                         \tag{1}
\]
In this event the actual raw dilation by \(u/r\), with the role permutation, is already an isomorphism of the profiles. Even a genus-one correspondence with nonconstant projections to both curves is impossible outside (1).

## 1. The genuine nodal pole divisor, including the drift

Choose \(\alpha_i=\sqrt{v_i/3}\). For the four sign vectors up to simultaneous negation set
\[
 c_\epsilon=\sum_i \epsilon_i v_i\alpha_i,\qquad
 e_\epsilon=\sum_i\epsilon_i\alpha_i,\qquad
 q_\epsilon=\frac1{3c_\epsilon^2},\qquad
 \nu_\epsilon=\frac{e_\epsilon}{c_\epsilon}.
\]
Each \(c_\epsilon\ne0\). Indeed the squares of the three summands are rational; if their sum is zero then their pairwise products, hence their ratios, are rational. The vector \((\epsilon_i\alpha_i)\) would then give a rational point at infinity of \(\sum_i P_i^3=0\) with all three coordinates nonzero (use \(3\alpha_i^2=v_i\)), contradicting Fermat for exponent three. The four squares \(c_\epsilon^2\) are distinct: representatives of two different sign classes may be changed by an overall sign to differ in exactly one slot. Equality of their squares would force the two complementary summands to cancel, incompatible with \(v_j^3\ne v_k^3\). The numbers \(\nu_\epsilon\) are not all equal, since a common \(\nu\) would imply \(\sum\epsilon_i(1-\nu v_i)\alpha_i=0\) for every sign vector, hence \(1-\nu v_i=0\) in each slot.

At a finite singular point of a profile the Lagrange multiplier is \(3P_i^2+\kappa=\eta v_i\). Write \(t^2=\eta\). At large \(t\) the signs above give
\[
  P_i=\epsilon_i\alpha_i\left(t-\frac{\kappa}{2v_i t}+O(t^{-3})\right),\quad
  s=c_\epsilon t-\frac{\kappa e_\epsilon}{2t}+O(t^{-3}),\quad
  K=\frac{c_\epsilon}{3}t^3+\frac{\kappa e_\epsilon}{2}t+O(t^{-1}).
\]
Consequently the four critical values as Puiseux branches over \(s=\infty\) are exactly
\[
                  K=q_\epsilon s^3+\kappa\nu_\epsilon s+O(s^{-1}). \tag{2}
\]
To verify completeness, the critical conditions on the affine plane are two quadratic equations. Their leading quadratics have no common projective direction: such a direction has \(P_i^2\) proportional to \(v_i\) and \(v\cdot P=0\), contradicting \(c_\epsilon\ne0\). Thus Bézout bounds the length by four; the four nonzero \(c_\epsilon\)'s give four solutions by inversion at infinity and their cubic leading critical values are distinct. The same leading-direction exclusion ensures that all three points at infinity of the profile are smooth and distinct for every finite \(s,K\).

At the four critical points the affine plane Hessian is generically nondegenerate. With all \(P_i\ne0\), degeneracy of the restricted diagonal Hessian is equivalent to \(\sum_i v_i^2/P_i=0\), whose leading term is \(3c_\epsilon/t\ne0\). Thus, over geometric generic \(s\), each of the four singular fibres has one ordinary node and is integral. For a reducible cubic a line/conic decomposition either gives two singular intersections or a nonordinary tangency; three lines or a multiple component cannot give just one node. In the family varying \(K\) the smoothing direction at this node is a unit (derivative \(-1\) in affine coordinates), so the Jacobian has multiplicative reduction, and \(j\) has a pole. These are exactly its finite \(K\)-poles over geometric generic \(s\), as the other finite fibres are smooth. We use this assertion only in the generic profile plane, not a hypothesis about special actual integer levels.

## 2. Recover the normal and the permitted transport

Geometric isogeny preserves the support of \(j\)-poles at every discrete valuation: after a finite extension use Tate uniformization and the rational proportionality of the two negative valuations (or integrality of the modular polynomials). See [Dokchitser–Dokchitser, *Local invariants of isogenous elliptic curves*, Proposition 4.10 and Appendix A](https://www.ams.org/tran/2015-367-06/S0002-9947-2014-06271-5/S0002-9947-2014-06271-5.pdf). Apply this to the two profile functions, using the above complete four branches over \(s=\infty\).

Their leading terms must match after the transport, so, as multisets,
\[
                   \{(c'_\epsilon)^2\}=(u^3/h)\{c_\epsilon^2\}.   \tag{3}
\]
In fact the four squared sign sums recover the three normal-coefficient cubes. Put \(A_i=v_i^3/3\); if \(S_j\) are the elementary symmetric polynomials of the \(A_i\), the first three moments of the four squares, normalized by \(1/4\), are
\[
                     S_1,\quad S_1^2+4S_2,\quad
                     S_1^3+12S_1S_2+48S_3.
\]
This follows by expanding the even moments of the three independent signs (simultaneous sign makes no difference). Thus (3) gives \(\{(v'_i)^3\}=(u^3/h)\{v_i^3\}\). Cube roots of rational real numbers are unique as real roots, so \(v'\) is a permutation of \(r v\) for a single nonzero rational \(r\) (read it from any matched ratio). Then \(r^3=u^3/h\). After permuting, the branch matching is unique because the four leading slopes are distinct; on it \(q'_\epsilon=q_\epsilon/r^3,\ \nu'_\epsilon=\nu_\epsilon/r\).

Compare (2) on a matched branch. The coefficient of \(s^2\) on the primed side is \(3q'_\epsilon u^2 E\), whereas the transformed unprimed expansion has none: \(E=0\). Now the constant terms force \(D=0\), and the linear terms say
\[
                       \lambda=\kappa(u/r-h)\nu_\epsilon
\]
for all four branches. Their \(\nu_\epsilon\)'s are not all equal. This proves (1), and the stated raw dilation verifies sufficiency directly in the two genuine equations. A nonconstant map from a smooth genus-one curve to a genus-one curve induces an isogeny on Jacobians. Thus no genus-one simultaneous correspondence exists outside (1); genus zero is excluded by Riemann–Hurwitz.

## 3. No extra rational graph movements on the fixed normal

Here \(B=\mathbb Q(s,K)\) with its genuine two independent profile parameters. For a common \(v\) and a nonzero shared offset \((E,D)\), there is no rational whole-raw map over \(\mathbb Q\) satisfying the two shifted identities, with or without a degree bound. A nonconstant map on the generic plane cubic would induce the forbidden isogeny. A map constant on the generic curve would give a \(B\)-point of the translated genus-one target. The latter is impossible, as also follows directly from valuations: at \(K=\infty\) over \(\mathbb Q(s)\) some affine target coordinate must have a pole (else the score is regular). The maximum pole order is a positive integer \(m\); since \(3m>1\), the leading coordinates give a rational Fermat direction in the plane \(v\cdot P=0\) over the regular constant field \(\mathbb Q(s)\). This finite cubic of directions has no rational point: Fermat's equation forces one coordinate zero and the other two opposite, contrary to distinct \(v_i\). A \(B\)-point at projective infinity is excluded by the same argument. The same valuation argument excludes contraction to a rational point for every triangular transport above, since its target score still has a pole of order one in (K).

For **zero offsets and the same normal**, one can classify every self-map without choosing a rational origin on \(C_v\). Over \(k=\overline{\mathbb Q(s)}\) take its plane cubic pencil \((F_s:W^3)\) with parameter \(K\); here \(F_s\) is the homogeneous score polynomial after substituting the genuine affine plane relation. The three simple infinity roots are its only base points. Locally the pencil is \((y:u^3)\) in smooth parameters \((u=W,y=F_s)\), so there are three successive blowups at each root. Let \(H\) be the pullback of a plane line, and \(e_{i1},e_{i2},e_{i3}\) the **total-transform** exceptional basis. The six earlier strict exceptionals and the strict original infinity line are vertical:
\[
                  e_{i1}-e_{i2},\quad e_{i2}-e_{i3},\quad
                  H-\sum_i e_{i1}.
\]
The third exceptionals are the three sections \(O_i\) giving the genuine infinity points. These generate the entire kernel of restriction on divisor classes: all finite fibres are geometrically integral (four nodes and otherwise smooth), hence their classes are the total fibre class, already spanned by the vertical components over infinity. Every generic-fibre divisor extends by closure to the smooth resolved surface; a divisor trivial on the generic fibre can be made vertical by a rational function on that common function field. Thus
\[
             \operatorname{Pic}(C_v/k(K))=\bigoplus_{i=1}^3\mathbb Z[O_i],
             \qquad [H]=[O_1]+[O_2]+[O_3].
\]
This computation uses integral unit pivots in the displayed Picard relations, not merely a rank comparison. The cubic at infinity has no rational root and is irreducible over \(\mathbb Q(s)\); the three sections are transitively permuted by its constant Galois action. The geometric endomorphism ring of the generic Jacobian is \(\mathbb Z\), since its \(j\) is nonconstant by the four poles.

A self map over \(B\) therefore has a scalar multiplier \(m\in\mathbb Z\). After evaluating at the \(O_i\), the classes \([\Phi(O_i)]-m[O_i]\) are equal and Galois-invariant, hence an integral multiple of \(H\) in the above Picard group. Taking degrees yields \(1-m\equiv0\pmod3\). Conversely for \(m\equiv1\pmod3\) the formula
\[
                     [\Phi(P)]=m[P]+(1-m)[H]/3
\]
defines a \(B\)-map, using the canonical genus-one identification with the degree-one Picard torsor and the integer coefficient \((1-m)/3\). This is the complete list; \(m=1\) is identity, \(m=-2\) is the tangent mate, and there are no extra unary translations. The square degree follows on the smooth genus-one fibre. It is a function-field statement; special fibres can have many additional rational points or endomorphisms.

## 4. A bounded specialization price on the true dictionary

For a **fixed** pair of normals and **fixed** triangular transport outside (1), and any fixed bound \(d\), at most \(O_d(n^2)\) true signed input triples \(P\) have a smooth \(C_v(s,K)\) geometrically isogenous in degree at most \(d\) to the smooth transformed target. The same budget covers singular inputs if desired. Indeed a char-zero isogeny after removing its full multiplication part yields a cyclic isogeny of degree \(N\le d\); use [Sutherland's modular-polynomial characterization](https://msp.org/obs/2013/1-1/obs-v1-n1-p26-p.pdf#page=6). Then \(\Phi_N(j_v(s,K),j_{v'}(us+E,hK+\lambda s+D))=0\), a **nonidentically zero** equation by (1). Clear the denominators. The degree is uniform since the \(j\) of a plane cubic is a fixed rational function of its coefficients by [Fisher's ternary cubic invariants, Theorem 4.4](https://arxiv.org/pdf/math/0610318); these coefficients in our model have bounded degree in \(s,K\). Denominators and either discriminant add only a nonzero bounded-degree polynomial zero test. Substituting the real physical \(s=v\cdot P,\ K=F(P)\) preserves nonvanishing because the two functions are algebraically independent. The integer grid bound in the actual three root slots is \(O_d(n^2)\), also for different signed dictionaries per slot. If the two maps from a genus-one correspondence have degrees at most \(d\), the dual-isogeny composition gives \(N\le d^2\), unchanged in this estimate.

This counts genuine source **triples** with the geometric relation, not all opposite triples per source and not a union of independently record-dependent normal or offset labels. On a known rational graph at zero offset the [integer pole receiver](https://github.com/Su-long-ai/math/blob/8b10a03a9aa79ef2cc06d5143a5cbd33e98813b4/notes/support-fixed-projected-shared-offset-rational-graph.md) still supplies its separate \(Ln^2\) budget for a nonidentity map of fixed degree. Neither result shows that a rich original profile supplies any bounded-degree correspondence.

[Exact reproducible checks](https://github.com/Su-long-ai/math/blob/0b0fdb11d2fe526a98c61696ea392084c7236b93/experiments/check_support_projected_profile_isogeny_rigidity.py) verify four distinct affine nodal values at twelve signed normal/deformation samples, the exact pure slope roots, the three symbolic normal moments and the saturated Picard presentation.
