# Regular native short C4: true horizontal cross-power-class and private-prime cuts

**Status:** proved exact arithmetic pruning for the clean transition graph, plus two true regular double-principal fixtures. This does not prove that a typical regular principal edge lies in a prunable branch. Main scalar eighth remains **OPEN**.

This follows [corrected opposite-pair enumeration](integrator-c4-opposite-pair-enumeration-correction.md), [native repair reciprocity](c4-b09-native-repair-reciprocity.md) and the [J7 edge bound](support-c4-fixed-transition-rank-drop-edge-count.md). It only uses actual roots and exact integer nonzero scores. It neither uses a second high book nor promotes native principal holonomy to an integer identity.

## 1. Exact target horizontal scores and the repair reading

Write \(P(X)=X^3+\kappa X\) with fixed integral \(\kappa\); a fixed original integral cubic can be put in this chart by a fixed integral affine change and a fixed score scaling. For one opposite pairing write
\[
E=((a_0,a_2),(x,y)),\qquad F=((a_1,a_3),(z,w)),
\]
and put \(D=t_0\neq0\). The exact transition equality is
\[
P(w)-P(z)-P(a_3)+P(a_1)=D.
\]
The repaired scores of \(F\) are
\[
q=P(z)-P(a_1),\qquad q+D=P(w)-P(a_3).
\]
The exact target-horizontal heads, tails and ordinary gaps are
\[
A=P(z)-P(x),\qquad B=P(w)-P(y),\qquad g=z-x,\qquad k=w-y .
\]
On the native clean chart (in fact wherever the expressions are defined over characteristic zero too),
\[
\mu((x,y),(z,w))=(B/A)\,g/k-k/g .
\]
For the \(02|13\) and \(03|12\) pairings respectively,
\[
(A_1,B_1)=(h-t_1,h_{23}-t_1),\qquad
(A_2,B_2)=(h-t_2,-h_{23}-t_2),
\]
where \(h=P(a_1)-P(a_0)\), \(h_{23}=P(a_3)-P(a_2)\) and the sign of the switch uses \(t_i=q(E)-q(F)\). Thus \(A_1+A_2-B_1-B_2=2h\) exactly. This is a relation among integer scores, not among their power classes.

If \(z,w\) are known then the source pair of \(F\) is paid by the fixed **integer** nonzero chord score \(P(w)-P(z)-D\). If \(a_1,z\) are known, the complementary pair \((a_3,w)\) is paid by the fixed **integer** nonzero score \(q+D\). The same holds on reversing the roles, using \(q\). Each payment costs \(M^{o(1)}\) by the factorization of a nonzero cubic difference into its ordinary gap and a quadratic cofactor. Once \(E,F\) are known, either pair of auxiliary target chords is also paid by its exact integer score, never by a finite-cover assertion about its algebraic score curve.

## 2. Anchored shifted-score class lemma

Let \(y\) be a true anchor of polynomial height and write
\[
S_y(u)=P(u)-P(y)=(u-y)Q(u,y),\quad
Q(u,y)=u^2+uy+y^2+\kappa,
\]
\[
C_y=3y^2+\kappa,\qquad \Delta_y=-3y^2-4\kappa .
\]
Exclude \(C_y\Delta_y=0\), and consider only \(S_y(u)\ne0\). There are at most four such exceptional raw anchors for each fixed cubic. For any fixed nonzero power class in \(\mathbf Q^\times/\mathbf Q^{\times m}\) and polynomial-height integer \(u\), the number of \(u\) with \(S_y(u)\) in that class is

- \(M^{o(1)}\) for \(m=2\), for any fixed cubic;
- \(M^{o(1)}\) for any fixed \(m\ge3\) in the pure case;
- more generally \(M^{o(1)}|\operatorname{Cl}(\mathbf Q(\sqrt{\Delta_y}))[m]|\) for nonsquare \(\Delta_y\) and fixed \(m\ge3\), and \(M^{o(1)}\) for square nonzero \(\Delta_y\).

The claim is uniform in the actual class: its representative may have polynomial height. Indeed, if the class contains any admissible score then it has a signed integer \(m\)-power-free representative \(b\) of polynomial height obtained by reducing all valuations modulo \(m\), and \(S_y(u)=b r^m\) with integer \(r\). If it does not contain such a score the fibre is empty.

### Squareclass proof

Outside primes dividing \(C_y\), the two integer factors \(u-y\) and \(Q(u,y)\) are coprime, since \(Q(u,y)\equiv C_y\bmod (u-y)\). If \(S_y(u)\) belongs to a fixed signed squareclass then the signed squarefree part of \(Q(u,y)\) is supported on primes dividing \(bC_y\). There are \(M^{o(1)}\) choices of that signed squarefree part \(d\). Now
\[
Q(u,y)=d v^2
\quad\Longrightarrow\quad
(2u+y)^2-d(2v)^2=\Delta_y\ne0.
\]
In the split case this is an integer factorization of a fixed nonzero integer. Otherwise the algebraic integer \(2u+y+2v\sqrt d\) generates an ideal dividing \((\Delta_y)\), with \(M^{o(1)}\) possibilities even in the varying quadratic field. The two embedding sizes are between \(M^{-O(1)}\) and \(M^{O(1)}\) because their product is \(\Delta_y\ne0\) and the coordinates are polynomial-height. In one fixed ideal, generators differ by units: the imaginary case has bounded roots of unity, and real quadratic nontrivial units have a uniform positive logarithmic step (the smallest possible fundamental absolute eigenvalue is at least \((1+\sqrt5)/2\)). Thus there are \(O(\log(2M))\) feasible unit multiples per ideal, yielding the stated bound.

If \(C_y=0\), the squareclass statement need not hold: for example \(\kappa=-3,y=1\) gives \(P(u)-P(1)=(u-1)^2(u+2)\). If \(\Delta_y=0\), the norm equation is no longer a nonzero norm. In the graph application any such exceptional raw endpoint is already affordable: choose the fixed endpoint, then its chord's second root in \(O(n)\) ways and recover the other chord from its exact nonzero shifted score.

### Higher-power Thue proof

Suppose \(\Delta_y\) is nonsquare and put \(K=\mathbf Q(\sqrt{\Delta_y})\). Set
\[
\alpha=2u+y+\sqrt{\Delta_y}\in\mathcal O_K,\qquad
\alpha\overline\alpha=4Q(u,y),\qquad \alpha-\bar\alpha=2\sqrt{\Delta_y}.
\]
At every prime ideal not lying above \(2b C_y\Delta_y\), the conjugates are coprime and the norm relation (with the integer gap factor separated outside \(C_y\)) forces the valuation of \(\alpha\) to be a multiple of \(m\). Hence
\[
(\alpha)=\mathfrak a\mathfrak b^m
\]
with only \(M^{o(1)}\) choices of \(\mathfrak a\), from taking valuations in \(0,\ldots,m-1\) on that bounded-support integer prime set. For each such \(\mathfrak a\), \([\mathfrak b]\) has at most \(|\operatorname{Cl}(K)[m]|\) choices. Choose an integral ideal \(\mathfrak c\) in the inverse class of \(\mathfrak b\), with norm \(\ll |\operatorname{disc}K|^{1/2}\) by Minkowski. Then \(\mathfrak b\mathfrak c=(\beta)\) with \(\beta\) integral and \(\mathfrak a\mathfrak c^{-m}=(\gamma)\). Absorb the unit into \(\gamma\) modulo \(m\)th powers at constant cost (quadratic unit rank at most one). Thus \(\alpha=\gamma\beta^m\). The rational integer \(c=\operatorname{Norm}(\mathfrak c)^m\) clears the denominator of \(\gamma\), since \(\operatorname{Norm}(\mathfrak c)\mathcal O_K\subseteq\mathfrak c\).

In an integral basis \(1,\omega_K\), write \(\beta=U+V\omega_K\). Fixing the coefficient of \(\omega_K\) in \(c\alpha\) gives a binary form equation
\[
\frac{c\gamma(U+V\omega_K)^m-c\bar\gamma(U+V\bar\omega_K)^m}
{\omega_K-\bar\omega_K}
=
\frac{2c\sqrt{\Delta_y}}{\omega_K-\bar\omega_K}\ne0.
\]
Its coefficients are integral and its RHS is a polynomial-height nonzero integer. The binary form has \(m\) distinct geometric linear factors because its numerator is the difference of two nonzero \(m\)th powers of independent linear forms. By [Stewart, *On the number of solutions of polynomial congruences and Thue equations*, Theorem 1 and p.796](https://uwaterloo.ca/pure-mathematics/sites/default/files/uploads/documents/s0894-0347-1991-1119199-x_0.pdf#page=4), the primitive solution count is \(\ll_m m^{\omega(R)}\) for nonzero RHS \(R\), uniformly in form coefficients with nonzero discriminant. Divide out content if necessary; a nonprimitive pair can be divided by its gcd whose \(m\)th power divides \(R\), at divisor-many cost. For each solution \(u\) is read from \(\alpha\). When \(\Delta_y\) is a nonzero square the two integer factors \(2u+y\pm\sqrt{\Delta_y}\) each have, off the same set, valuations divisible by \(m\). Their fixed nonzero difference gives the same Thue estimate directly, with finitely many signed \(m\)-power-free coefficient choices.

For the pure cubic and \(y\ne0\), the nonsplit field is always \(\mathbf Q(\sqrt{-3})\), whose class group is trivial. No variable-field torsion bound is silently used for nonpure odd powers.

## 3. True edge count, including a prime-support version

Write \(\operatorname{rad}_m(V)=\prod_{v_\ell(V)\not\equiv0\bmod m}\ell\) for a nonzero integer. Consider a fixed complete \(E\). On the target-horizontal side, if the exact class of \(B/A\) belongs to a menu of \(J\) classes, **even depending on \(E,z\)**, fix \(z\), which fixes \(A\). The lemma leaves \(J M^{o(1)}\) exact choices of \(w\), then the original source pair has divisor-many lifts. Hence the actual degree is at most \(J n M^{o(1)}\) in the unconditional scopes above. The same proof works in reverse with \(w\) fixed. For two numbers \(A\) and \(q\) on the repair/target seam, fix \(z\) and use \(P(z)-P(a_1)\) with true anchor \(z\); the remaining pair \((a_3,w)\) is read off from the exact score \(q+D\). In any application of this latter form, a critical or vanishing-discriminant anchor \(z\) is one of boundedly many fixed raw vertices, which is again graph-cheap.

There is a useful unconditional **private-prime prune**:
\[
\operatorname{rad}_m(B)\mid \operatorname{rad}(A\,L(E,z)),
\]
for any pre-chosen nonzero integer \(L(E,z)\) of polynomial height, is an \(n M^{o(1)}\)-degree condition. Indeed, once \(z\) is fixed, the allowed prime support gives at most \(m^{\omega(A L)}=M^{o(1)}\) classes. The symmetric statement for \(A\) holds with a menu depending on \(E,w\). Thus away from the sum of these genuinely cheap branches, each arm has a prime to valuation nonzero modulo \(m\) absent from the other arm and from its appropriate attached integer. The same one-way conclusion for \(q\) outside \(A L(E,z)\) uses the repair reading just described.

For the other direction, one can rule out \(A\) supported on the **entire two-score repair pair** \(q(q+D)\) times \(L(E,a_1)\). With \(a_1\) fixed, using \(q=P(z)-P(a_1)\),
\[
\gcd\big(A,q(q+D)\big)
 \mid \big(P(x)-P(a_1)\big)\big(P(x)-P(a_1)+D\big).
\]
The two integer constants are nonzero, except for at most six possible \(a_1\), whose full transition degree is directly \(M^{o(1)}n\) by choosing \(z\) and finishing the opposite pair. Now the class menu for \(A\) is fixed already at \(a_1\); use the anchored lemma at \(x\) for the unknown \(z\), then read \(a_3,w\) exactly. More generally any fixed polynomial-height list of polynomial contaminants \(G_j(P(z))\) depending on \(E,a_1\) and satisfying \(G_j(P(x))\ne0\) can be excluded at once: clear bounded denominators and take the product of the exact resultant values \(G_j(P(x))\). This does not permit adding \(B\) to this latter list, since \(B\) still depends on another unread root.

For either pairing, multiplying the per-fixed-edge count by \(N_D\) and allowing only the divisor-many true auxiliary completions gives an \(M^{o(1)}nN_D\) count for each stated private-support failure. The raw sum is \(M^{o(1)}n^5\) over all exact levels. The argument makes no assertion that a modular Kummer value forces these exact power classes: an exact native prime mark does not make an integer class relation.

## 4. Regular native double-principal does not impose an exact power-class relation

Here are two pure-cube signed depressed fixtures. Both can be regarded as positive original roots by translating the inputs and using the corresponding fixed shifted cubic; they are **not** examples with a single sign in the depressed variable.

| \(p\) | \(t_0\) | \((a_0,a_1,a_2,a_3)\) | \(e_{02}\) | \(e_{13}\) | \(e_{03}\) | \(e_{12}\) |
|---|---:|---|---|---|---|---|
| 17 | -52360 | (30,-27,32,44) | (-40,-48) | (-43,-30) | (-16,12) | (5,6) |
| 29 | -199143 | (-55,33,48,-4) | (-40,24) | (-30,-64) | (30,-18) | (-8,-50) |

In both fixtures, the exact switches, all twelve genuine holes, the raw and score injectivity at the measuring prime, nonzero charts, both principal holonomies and the nonzero selected target derivatives are checked by [the exact independent regression](../experiments/c4_regular_target_cross_power_classes.mjs). Neither fixture is on the selected rank-drop locus. Their eight integer cross/repair scores
\[
(A_1,B_1,A_2,B_2,q_{02},q_{13},q_{03},q_{12})
\]
have rank eight in both \(\mathbf Q^\times/\mathbf Q^{\times2}\) and \(\mathbf Q^\times/\mathbf Q^{\times3}\). In the \(p=17\) fixture they in fact have an integral valuation minor of determinant \(\pm1\) at primes \(1723,43,67,7,13,3739,23,619\), so the same holds modulo every prime exponent. This is a finite counterexample to any universal nontrivial exact power-class relation among these eight scores based solely on regular native double principal on this clean chart. It does not refute an implication using wide hard-level or high-book population hypotheses, for which these finite examples provide no supply.

**What remains:** use extra original topology or arithmetic to force a sufficiently restrictive exact cross relation on the actual excess-carrying family; bare native double principal plus the already-known circuit score equalities cannot force a universal power-class identity.
