# Rooted finite critical values of the exact pure cubic switch

**Proved on distinct positive physical roots for the pure affine cubic, with exact native level retained.** This supplies a rooted divisor bound for an arbitrary specified nontrivial finite critical value of the exact B04 correspondence. The local estimate does not force every long native cycle to avoid transported branch collisions.

## 1. The actual degree-three covers in the cubic coordinate

On a true stored-oriented edge write \(X,Y,A,B\) for the four exact positive pure-cube coordinates, all distinct, with native exact score
\[
     t=A^3-B^3-Y^3+X^3\ne0.
\]
Put \(h=Y-X,\ \alpha=(A-B)/h,\ L=(B-X)/h\), and as in [B04's exact cubic lift](https://github.com/Su-long-ai/math/blob/db4b4fe3b2bc8209db5c532312be7b67013b4bc9/auxiliary/B04/CHECKPOINT-11-EXACT-CUBIC-HIGH-HIGH-C10-NO-IDENTITY.md) set
\[
 A_1=2\alpha L+\alpha^2-1,\qquad
 A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\]
(The B04 source is on its owner branch; the formula here is the positive pure case, with linear term zero.) Writing \(s=\Delta/W,\ Z=W^3\) yields the exact cover of the pair of cube coordinates:
\[
 f(s)=3(\alpha-1)s+3A_1s^2+A_2s^3,\qquad
       Z=t/f(s),\qquad Z'=t(1+s)^3/f(s).
\]
Both maps from \(\mathbb P^1_s\) have degree exactly 3. Indeed \(A_2h^3=(A-X)^3-(B-X)^3-(Y-X)^3\ne0\) by Fermat for the three nonzero signed integer differences. Likewise \(f(-1)h^3=(Y-A)^3-(Y-B)^3+(Y-X)^3\ne0\) by the same test rooted at \(Y\), so no factor cancels at \(s=-1\). Their respective preimages of the target zero are \(s=\infty\) and \(s=-1\), each totally ramified.

The pair is primitive: \(K(Z,Z')=K(s)\) over any constant field \(K\) of characteristic zero containing the coefficients, since the first map has prime degree. Otherwise \(Z'\) would be a rational degree-one function of \(Z\) (their degrees are both 3); its triple zero at \(s=-1\) would require the first map to be totally ramified there. This forces \(f(s)=A_2[(1+s)^3-1]\) by \(f(0)=0\). Comparing gives \(A_1=A_2=\alpha-1\), and since \(\alpha\ne0\), \(2L=1-\alpha\) and \(\alpha^3=\alpha\). The \(\alpha=1\) case would have \(A_2=0\); \(\alpha=-1,L=1\) gives \(A=X,B=Y\). Neither is a genuine edge. This same exclusion rules out an apparent Möbius/cube-coordinate group branch, without a monodromy heuristic.

## 2. A rooted divisor bound for a fixed algebraic target

Fix the **actual** physical root \(X\) and exact native \(t\). For each candidate edge set
\[
 F(T)=(X+T(A-X))^3-(X+T(B-X))^3-(X+T(Y-X))^3+X^3 .
\]
This integral cubic satisfies \(F(0)=0,\ F(1)=t,\ F'(0)=3X^2(A-B-Y+X)\). Its coefficients have polynomial height in the actual ambient bound. It is exactly \(X^3 f(Th/X)\).

Given a prescribed finite nonzero critical value \(b\) of the first projection in cube coordinates, put \(b_* = t X^3/b\). Then some \(r\) satisfies \(F(r)=b_*, F'(r)=0\). Assume first \(b_*\notin\{0,t\}\), equivalently the finite branch target is not the actual physical \(X^3\). If any candidate edge exists, \(b_*\) has degree at most 2 because it is a cubic value at a root of the quadratic derivative; it also has polynomial height, or the supplied target cannot occur. Let \(K=\mathbb Q(b_*)\). The repeated root \(r\) of \(F(T)-b_*\) lies in \(K\): every conjugate is repeated, and degree three cannot have two distinct repeated roots.

Choose a nonzero rational integer \(D\) clearing the algebraic integral denominator of \(b_*\), with polynomial height, and write \(B_*=D b_*\). Use the ring of integers of \(K\), not an assumption of element unique factorization. Since \(r\ne0,1\), both numerator ideals of \(r\) and \(1-r\) are nonzero, with the **same** denominator ideal. If a prime ideal has \(v(r)>0\), Taylor at the double root gives \(v(B_*)\ge2v(r)\); similarly \(v(Dt-B_*)\ge 2v(1-r)\). Therefore the two numerator ideals have only divisor-many possibilities (their squares divide the two indicated fixed nonzero ideals). The fractional principal ideal of \(r/(1-r)\) is the quotient of those two numerator ideals. For any one choice compare one actual generator with the others. Since \(r\) is a root of a bounded-degree polynomial of polynomial height, in every embedding both \(r\), \(1-r\) and their nonzero reciprocals have polynomial upper bounds. The generators differ by units with logarithmic vectors in an \(O(\log M)\) box. Bounded degree and Northcott for quotient units give uniform positive spacing apart from a bounded torsion group; hence these vectors cost only polylogarithmically many. Thus there are \(M^{o(1)}\) possible \(r\)'s, uniformly without a field discriminant or regulator loss.

The four Hermite conditions \(F(0)=0,F(1)=t,F(r)=b_*,F'(r)=0\) determine \(F\) uniquely, since a cubic difference cannot have four zeros counted with multiplicity at the distinct \(0,1,r\). In particular the true ordinary defect \(H=A-B-Y+X\) is fixed. With actual \(X,H,t\) fixed there are only divisor-many records: the signed triple \(A,-B,-Y\) has exact ordinary sum \(H-X\) and cube sum \(t-X^3\), so the product of its three pairwise sums is fixed by the cubic identity. All those factors are nonzero on distinct positive roots. Therefore each arbitrary supplied non-special critical value \(b\) costs \(M^{o(1)}\) **rooted actual edges**. The same conclusion holds at the opposite endpoint by using the reverse traversal with level \(-t\) and swapping the two companions.

There is also a field-capture version: for fixed \(b_*\notin\{0,t\}\) and any fixed field \(K\ni b_*\) of bounded degree, a **nonrational** \(r\in K\) satisfying \(F(r)=b_*\) costs divisor-many rooted actual edges, even if not critical. The same Taylor argument without the derivative just gives first powers of the numerator ideals, enough for the unit-logarithm count. The rational coefficients of \(F\) give the same equality at the conjugate roots with the conjugate values of \(b_*\). Since \(r\) has at least two distinct conjugate images, neither equal to 0 or 1, uniqueness follows from four distinct interpolation conditions. This stronger version does not assume that a bounded-degree capture field is initially supplied by the arithmetic source.

## 3. All-special branch sets are already rooted-thin

One may first delete \(H=0\) by the fixed rooted ordinary/cube triple argument. The automatic branch at \(Z=0\) is not involved in the following statement. A finite critical parameter can give \(Z=\infty\) (when its value under \(F\) is 0), the literal physical target \(Z=X^3\) (when its value is \(t\)), or a further finite nonzero non-special target. Suppose **all** finite critical parameters have values in \(\{0,t\}\).

If the two critical parameters are distinct, their values are distinct for a genuine cubic (their difference is a nonzero multiple of their separation cubed). The one at value 0 must then be a rational double root \(r\ne0\), since 0 itself is simple by \(H\ne0\). Hence \(F(T)=W T(T-r)^2\), its other critical point is \(r/3\), and \(F(1)=F(r/3)=t\) gives
\[
        (1-r)^2=4r^3/27,\qquad (r-3)^2(4r-3)=0.
\]
Thus \(r\in\{3,3/4\}\) and \(F\) is fixed at each choice. If the critical point is double, \(F(T)=W[(T-r)^3+r^3]\). Its critical value 0 gives \(r=0,H=0\), already deleted. Its critical value \(t\) together with \(F(1)=t\) gives \(r=1\), again a fixed polynomial. So having no finite non-special critical value costs \(M^{o(1)}\) rooted edges, at either endpoint. In particular a prescribed bounded menu containing **all** finite nonzero branch values has the same rooted cost, allowing the literal and zero targets separately without any field restriction.

## 4. What already transfers to the true native cycle packing

On a fixed superlinear genuine A05 pure-cube graph, the rooted all-special exceptions and \(H=0\) remove only \(nM^{o(1)}\) actual edges. Keep each actual edge's non-special critical labels at each endpoint. Two native edges sharing a physical vertex are declared conflicting when their lists **at that shared vertex** intersect. This is a genuine bounded rooted conflict for the existing [native cycle packing](integrator-two-transition-cycle-code.md): fixing one actual edge and a tested incidence vertex, if the latter is the common vertex the rooted result charges \(M^{o(1)}\) for each of its finite labels; otherwise a conflicting candidate must connect the tested vertex to an endpoint of the fixed edge, at most two by physical graph simplicity. This does not control a collision of arbitrary opposite-endpoint labels when the tested vertex is not the common vertex.

Thus actual edge-disjoint native cycles can retain no such adjacent collision, along with their old rainbow palette. At a shared vertex, the two neighboring covers then have an outgoing finite non-special branch value not in the incoming branch set: the latter's only ignored special values are \(0,\infty\) and the same literal vertex cube. Over an algebraic closure the second cubic extension could factor after pullback only if its degree-three field embeds in the first one (a reducible degree-three polynomial has a root). That is impossible at a branch point unramified in the first extension. Hence the true **two-edge** fibre product is irreducible, and its final cube coordinate does not belong to the earlier first-edge function field by primitivity of the second pair. This excludes immediate algebraic cancellation, not a transported collision several edges away.

More generally a composed path cover's branch set at its final variable is contained in the final edge's target branch set plus the target images of source preimages of the earlier path branch set. This follows by base-changing the earlier extension where unramified and then composing the finite covers. A bounded path has a finite list with bounded degrees and polynomial heights in the actual data. At each rooted vertex, finding a next edge with a non-special branch outside this propagated list costs at most a divisor-thin set of exclusions. This yields many actual **open** branch-innovating paths, and would show irreducibility of a closed path all of whose steps were so chosen. However a prefix-dependent local rule can forbid precisely a closing edge without violating a bound on its rooted list size. Ordinary pairwise-conflict Janzer extraction is not enough for full-cycle branch avoidance.

## 5. Kummer information on transported nonzero finite values

Every nonzero finite transport across a genuine pure edge has \(b'/b=(1+s)^3\). If the start and end values are specified in a fixed base \(K\supset\mathbb Q(\omega)\), a single edge cannot introduce a new cubic class relating them. Indeed if \(b'/b\) were not a cube in \(K\), \(s\) would have minimal polynomial \((1+s)^3-b'/b\) of degree three. This must be proportional to \(f(s)-t/b\), forcing \(A_1=A_2=\alpha-1\), the excluded Möbius branch of §1. Hence \(b'/b\) is already a cube in \(K\).

For a longer chosen path of nonzero finite transport, if the start and end are known and \(b'/b\) is not a cube in that base, some first step adjoins the prescribed cyclic field \(K((b'/b)^{1/3})\) to the previously exposed tower. That step must have degree exactly three and its new field is precisely the compositum of the old field and that prescribed cyclic field. (A proper first adjunction of that cubic extension has degree three.) In the exact rooted model it has nonrational parameter and automatically \(b_*\notin\{0,t\}\), because in those special cases the defining cubic \(F(T)-b_*\) has its rational root \(0\) or \(1\), allowing only degree 1 or 2 for a specialization. With the incoming path data and target class fixed, this is a divisor-thin rooted continuation by the field-capture version. This does not bound the aggregate paths in which the target value is supplied by an unexposed edge, nor does it apply across the extra seam at zero/infinity.

[Finite regression](../experiments/support-pure-rooted-branch-values.py) extracts 264 fully real native fixed-level records at \(t=8253\), verifies their exact positive-root coefficients and the noncancellation of the projections, and audits the rational critical divisibility tests on 12 genuine instances. Main target remains open.
