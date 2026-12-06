# Quantitative original-row bound for nonsplit two-boundary \((2,2)\) carriers

This is an unconditional fixed-level quantitative consequence of the [original variable-coefficient boundary section test](https://github.com/Su-long-ai/math/blob/b627ff959a0e91109ef5c62ea54ba2e49fc998a5/notes/support-two-boundary-section-norm.md) and [the constant-square elliptic exclusion](https://github.com/Su-long-ai/math/blob/16577d5b6b7221694ad7005d98fcc0397a27c6c6/notes/support-two-boundary-shifted-elliptic.md). It keeps the entire literal four-root carrier, rather than counting \((j,k,g)\) with score-height boxes; it needs neither smoothness nor canonical singularities of that carrier.

Fix \(f(x)=x^3+\kappa x\), true nonzero \(t\), \(n=|A|\), \( |x|\le M\), and original private nonzero gaps and scores
\[
 j=x-y,\quad k=u-v,\quad g=f(x)-f(y),\quad g-t=f(u)-f(v).
\]
Work on a smooth original projective cubic level \(V_t\). The finitely many singular original levels can be removed upstream in \(M^{o(1)}n^4\) squared units as in [the raw divisor cut](https://github.com/Su-long-ai/math/blob/08571ea8e0274235c7e1055637e15e73c041a935/notes/original-critical-height-raw-cubic-divisor-cut.md). No singular level is silently included in the following fixed-level assertion.

Let \(F(J,K,G)\) be geometrically irreducible of fixed degree \(D\), bidegree at most \((2,2)\) in \(J,K\), containing both original boundaries, and with two physical Newton slopes in each of the two gap directions. Write \(w\) for its degree for weights \(\operatorname{wt}(J,K,G)=(1,1,3)\). For every \(\varepsilon>0\),
\[
             \#\{\hbox{original rows on }F\}
                    \ll_{D,\varepsilon} n M^{1/[3(w-2)]+\varepsilon}.       \tag{1}
\]
At critical height \(M\le n^{2+o(1)}\), this gives \(n^{4/3+o(1)}\) uniformly in this class, and \(n^{7/6+o(1)}\) for \(w\ge6\). It pays rows in a sufficiently thick host roster without a fixed coefficient menu, but does not preclude a carrier of size \(n^{1+\delta}\) for arbitrarily small fixed \(\delta\).

## 1. The genuine raw divisor has degree exactly \(3(w-2)\)

If a component is not rational, or its coefficient height has not been stipulated, the recovery argument is the one in the linked section theorem: a proper intersection with a distinct same-degree equation lifts to a bounded-degree raw curve and costs \(O_D(n)\) original rows. Above that threshold finite monomial minors recover the rational equation at polynomial height; a nonrational conjugate component itself had only \(O_D(n)\) actual points. Use the original missing-axis or one-slope count separately on components not subject to the stated assumptions.

The linked section theorem either pays \(M^{o(1)}n\) rows already, or shows that the raw lifted curve at a generic actual first head is geometrically integral of degree four over the actual first mate. In particular the live raw carrier has one dominant geometrically integral surface \(S\). It has multiplicity one in the pullback of \(F\): on \(JK\ne0\) the projection is given by adjoining the two raw midpoint square roots, and is generically étale at their units. Neither midpoint square can vanish identically on the irreducible \(F\), since its raw zero numerator would be the irreducible equation \(4G-J^3-4\kappa J=0\) or \(4(G-t)-K^3-4\kappa K=0\), incompatible with the bidegree and two slopes.

Homogenize the raw pullback of \(F\) at degree \(w\) on \(V_t\); its leading part comes from \(G_{\rm top}=x^3-y^3\). It does not contain an infinity divisor, as verified in §2. Its only possible additional affine surface divisors are the literal \(j=0\) and \(k=0\). Indeed on \(jk\ne0\) projection to \((j,k,g)\) is finite, and the intersection of \(F\) with \(G=0\) or \(G=t\) is at most a curve; an entire irreducible \(F\) cannot equal either score plane. The two gap-zero divisors are irreducible hyperplane sections of the raw level because their remaining binary score is nonzero (the plane cubic with fixed nonzero score has no line component, as proved in the section note).

Both gap boundaries occur with multiplicity **one**. At the literal \(j=0\) side write the original equation as
\[
   F=G a(K,G)+J b(K,G)+J^2 c(K,G),\qquad a(K,0)\not\equiv0.
\]
The two distinct slope condition in this direction gives this last nonzero normalized constant coefficient. In raw coordinates \(G=jQ(x,y)\), \(Q(x,y)=x^2+xy+y^2+\kappa\). Dividing by \(j\) and restricting to \(j=0\) yields
\[
                      (3x^2+\kappa)a(k,0)+b(k,0).
\]
It is not identically zero because the genuine head \(x=y\) is free on that boundary, independently of the lower chord of score \(-t\); \(k\) is nonconstant on the latter curve. The other boundary is the same calculation after exchanging the true chords and using \(G-t=kQ(u,v)\). Thus the raw Cartier divisor is \(S+\{j=0\}+\{k=0\}\), of class \(wH\) for the projective hyperplane class \(H\) of \(V_t\). It follows that \(S\sim(w-2)H\) and \(\deg S=3(w-2)\). This argument determines the class directly from the two actual gap boundaries, even if \(S\) itself is singular.

## 2. A true head slice loses no infinity curve

A fixed-first-head projective hyperplane \(x=x_0W\) meets the common infinity plane \(x=W=0\) in the smooth plane cubic \(D_\infty\) on \(V_t\). On \(D_\infty\) we have \(G_{\rm top}=(-y)^3=J^3\), and the projective ratio \((J:K)\) is nonconstant: a constant ratio would put the irreducible plane cubic in a line. The weighted top term of \(F\), when \(G=J^3\), is a nonzero homogeneous polynomial in \(J,K\). Distinct monomials remain distinct because
\[
       J^a K^bG^c\ \mapsto\ J^{a+3c}K^b,\qquad 0\le a\le2.
\]
It cannot vanish on the nonconstant \((J:K)\) image. Thus the whole raw pullback does not contain \(D_\infty\). This also certifies the absence of an entire \(W=0\) surface divisor used in §1. The same check works at the genuine lower head infinity plane using \(G_{\rm top}=K^3\), since the exact carry vanishes on \(W=0\).

The generic actual first-head slice of \(S\) therefore has no fixed infinity curve. An additional affine curve supported over the dead chart cannot persist at generic heads without giving a two-dimensional component contained in that dead chart, contrary to the definition of \(S\). Its unique generically geometrically integral affine raw curve has projective degree \(d=3(w-2)\). After excluding \(O_D(1)\) actual first heads, both its geometric integrality and its degree persist. This standard specialization statement can be made coefficient-uniform by Noether forms on a generic bounded-coefficient primitive-element plane projection, or by constructibility and bounded degree in the fixed finite-type coefficient family. The number of geometrically exceptional \(x_0\) is bounded in terms of original degrees, not coefficient sizes. Each excluded true head costs \(M^{o(1)}n\) by exposing its actual mate and using the nonzero binary divisor bound. The same applies in the second orientation. Since the projection to the actual first mate has geometric degree four, \(d\ge4\); being a positive multiple of three, it is at least six.

## 3. Integral curve count after a bounded literal projection

At a good fixed actual \(x_0\), use the coordinates \(j,k,m\), \(m=u+v\), on the raw curve; they are true integers of height \(O(M)\). The projection
\[
                     (j,k,m)\longmapsto (j,k+c m)
\]
is birational for all but at most six \(c\)'s: over the rational function field in \(j\), each pair of the four separable embeddings forbids at most one \(c\), since \(k,m\) together distinguish the four branches. Its projective center is \([0:-c:1:0]\) in the raw slice \([J:K:m:W]\); at most \(d\) more \(c\)'s give a center on its finite infinity section. Choose an integer \(1\le c\le d+7\) off both menus. This is a bounded-degree auxiliary projection, not a selection of a prime or a missing raw root. Its image is an absolutely irreducible affine plane curve of the **same degree** \(d\), by the generic degree-one map and the disjoint linear projection center. Fibres of the projected map over true points have bounded degree (already \(j\) itself is nonconstant), and the projected actual integers still have height \(O_D(M)\).

Apply [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) to that true affine integer box, obtaining \(O_{D,\varepsilon}(M^{1/d+\varepsilon})\) per actual head. The coefficient-uniform ordinary integer exponent \(1/d\) is used, not the rational projective exponent \(2/d\). Summing over the at most \(n\) actual heads plus their physically paid bounded exceptions proves (1). In the original weighted eight-root product the row bound is multiplied by the real opposite roster size, without a new free head label.

## 4. A real obstruction to a blanket 2-group upgrade

Even at the minimum weighted degree four, the one-head **gap discriminant** can have Galois group \(S_4\); the raw degree-four count above is not a disguised uniform apply of the 2-group norm theorem. Take
\[
 F=J(G-t)+KG+JK(-1186+J+K+JK),\qquad
 (x,y;u,v)=(8,2;16,23),\ \kappa=-4,\ t=8523.
\]
This is a genuine physical row and the carrier has both two-slope boundary profiles. For its actual first head \(x=8\), the quadratic gap discriminant after the common raw \(J^2\) is removed is
\[
          -3J^4+46J^3-2123J^2+79248J+1030096 .
\]
It is irreducible modulo \(7\) and has type \(3+1\) modulo \(5\), both squarefree. Thus its transitive characteristic-zero Galois group contains a 4-cycle and a 3-cycle, hence is \(S_4\) (a possible index-two subgroup would be \(A_4\), which has no 4-cycle). The carrier itself is irreducible: its specialized discriminant is not a square and the coefficients in \(K\) have no common nonconstant factor in \(\mathbb Q[J,G]\). Its exact gap-slope and factorization verification is [reproducible here](https://github.com/Su-long-ai/math/blob/9834b611c3d491ba3c5b677569a8785a41507f27/experiments/support-two-boundary-fixed-head-s4.js).

This fixture is not a rich counterexample or a counterexample to a possible stronger integer count. It shows that the use of bounded 2-group splitting fields in the former *boundary norm* argument cannot be extended as such to the entire arbitrary gap discriminant. The tiny-excess nonsplit case and the unrestricted scalar eighth moment remain open.
