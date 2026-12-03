# A third-source saving on balanced-infinity components of the literal relative trace

**Proved for an explicit part of the native carrier.** A genuine relative \(H,Q\) fibre component having a simple, balanced nondegenerate infinity direction admits only boundedly many additional source rows whose literal relative labels stay constant along that component. The contribution of those components to the original common-frequency trace collision count is \(O(N^{7/2})\), before the unchanged physical dyadic scaling. No assertion is made that a positive proportion of the original excess lies in this part.

## 1. True labels and the pole condition

Use the full pair-of-records \(H,Q\) and its fixed actual reversal on the second port from the [relative quintic receiver](support-inert-relative-quintic-native-receiver.md). Write target ports \((a,b),(c,d)\), with actual score relation
\[
 [f(a)-f(b)]-[f(c)-f(d)]=t_0,\qquad f(X)=X^3+\kappa X.
\]
The geometric residue \(t_0\) can be zero, as on the original \(p\mid t\). Each oriented source \(i\) has two honest chords \(P_i,P'_i\) with score difference \(t_0\). At fixed \(i,j\) and fixed actual target record \(s\), consider the literal algebraic fibre corresponding to equality with its actual \((H_i-H_j,Q_i/Q_j)(s)\). Only unit live charts are retained; all rational equations have degrees bounded independently of the inputs. We work over the algebraic closure of a field of characteristic zero or sufficiently large characteristic; no estimate here relies on a rational choice of geometric points at infinity.

The projective boundary of the target level is the smooth cubic surface
\(A^3-B^3=C^3-D^3\) in \(\mathbf P^3\). At a balanced boundary direction pick coefficients \((A,B,C,D)\) with
\[
 ABCD\ne0,\quad E=A^3-B^3=C^3-D^3\ne0,\quad q=A-B,\quad r=C-D.
\]
Put \(a_1=3q^2(A+B), b_1=3q^3\), \(a_2=3r^2(C+D), b_2=3r^3\), and \(K=(A+B)q/(AB), K'=(C+D)r/(CD)\). Call this direction nondegenerate if
\[
 b_1-b_2,\ b_1+b_2,\ b_1^2+b_2^2 \ne0,\qquad
 F(w_*)\ne0,
\]
\[
 w_*=(a_2-a_1)/(b_1-b_2),\qquad
 F(w)=(K+K')w-2-\frac{(a_1+a_2)w+(b_1+b_2)w^2}{E}.
\tag{1}
\]
This excludes only a proper fixed locus of directions: for instance \((12,10,9,1)\) has \(E=728\) and \(F(w_*)=-1057771/92610\). Exclude finitely many small characteristics when using this witness for properness.

For a source first chord \((x,y)\) define the direction coordinates \((u,l)\) by
\[
 x=uA+ql,\quad y=uB+ql,\quad u=(x-y)/q,\qquad l=(Ay-Bx)/q^2 ;
\]
define \((v,l')\) for its second chord using \((C,D,r)\). Their exact scores as residue variables are
\[
 G=Eu^3+a_1u^2l+b_1ul^2+\kappa qu,\qquad
 G'=Ev^3+a_2v^2l'+b_2v(l')^2+\kappa rv,\qquad G-G'=t_0.
\tag{2}
\]

## 2. The actual two-source leading equations and first jet

At a balanced boundary choose the scale \(T\) by one nonzero target coordinate, and let \(T\) have a pole. Ignoring universal target coefficients that cancel in relative differences, the first source chord slope has expansion
\[
 z_P=-A/q+T^{-1}l+T^{-2}\{ul+\partial_{\rm dir}l\}+O(T^{-3}).
\]
Here the derivative is along the chosen target first direction jet; it is linear in \((u,l)\). More precisely the displayed coefficients are source-dependent parts only, so arbitrary second target direction jets contribute only to the cancelled part. Multiplying by \(G_i-[f(a)-f(b)]\) and subtracting the second port gives a relative pole of order two with coefficient proportional to \(\Delta(l-l')\), and order-one term proportional to
\(\Delta(ul-vl'+\partial_{\rm dir}(l-l'))\) once the order-two term is zero. The derivative of the common leading factor \(E\) then disappears. No determinant dimension argument is used to discard these two terms.

For the true quotient write \(c_P=G_P/j_P^2,\ j_P=x-y\). Its moving denominator is \(ab(b-a)+(a+b)(ay-bx)\) in degrees three and two in the target roots; its cofactor numerator is \(S(a,b)-c_P(a-b)\), with \(S(a,b)=a^2+ab+b^2+\kappa\). The unary cubic vertical factor does not contribute a source term at relative order \(T^{-1}\). Consequently, after dividing out the genuine constant source gauge \(j_P/G_P\) and the common target leading term, the source-dependent first normalized coefficient of the literal port is
\[
 K l-\frac{q^2 c_P}{E}=K l-\frac{G}{Eu^2}.
\]
For the full literal product the two port log coefficients add. The extra CP47 prefactor in the **relative** quotient has no target variation; at residue \(t_0=0\) it is \(G_i/G_j\), and at nonzero \(t_0\) use the original \((G_i-t_0)/(G_j-t_0)\). In either case the full relative \(Q\) has one prescribed leading gauge ratio at this balanced infinity, and the first variation of the relative quotient is exactly the difference of the two source expressions
\[
 K l+K'l'-(G/u^2+G'/v^2)/E.
\tag{3}
\]
These are tests on the original \((H,Q)\) labels with the original scores and moving denominator.

For source pair \(i,j\), the vanishing of the leading relative \(H\) coefficient and the relative \(Q\) first variation gives two rational equations \(H_0=Q_1=0\) on the smooth boundary surface, precisely the differences just found. We require an isolated **simple** direction: after clearing the live factors, their differentials in two local boundary coordinates are independent. The degree is bounded, so there are only boundedly many simple directions for a pair, irrespective of other boundary components. There is then one target first Taylor jet at that direction if the true fibre reaches it. Indeed write \(w=1/T\), multiply the relative additive equation by \(w^2\), and divide the relative quotient equation minus its forced leading value by \(w\). Their restrictions at \(w=0\) are exactly \(H_0,Q_1\). The formal implicit function theorem over the local smooth target model gives a unique branch with fixed \(w\) (also after passing to any finite extension at that place). The first jet cannot depend on the fixed value of relative \(H\), which first enters at \(w^2\). If the fixed \(Q\) value differs from the forced leading ratio, this branch does not occur.

## 3. Finite third-source capture at any such direction

Keep a fixed good direction and the first target jet supplied by a true fibre component. If a third source \(k\) has constant relative \(H,Q\) against \(i\) on that same component, its variables obey (2) and
\[
 l-l'=d_0,\qquad
 (u-v+\beta)l+\alpha u+\alpha'v=\gamma,\qquad
 K l+K'l'-(G/u^2+G'/v^2)/E=\nu.
\tag{4}
\]
The first relation is the \(H\) order-two equation, the second the \(H\) order-one equation (substitute \(l'=l-d_0\), absorbing the linear direction derivative), and the last is (3). The constants are arbitrary fixed data of the direction, first jet and reference source. We claim that their solution set on \(uv\ne0\) is always zero-dimensional under (1).

Otherwise choose a place on an irreducible component's completed curve at which at least one nonconstant function among \(u,v,l\) has a pole. Limits below mean leading coefficients in its valuation field.

* If exactly one of \(u,v\) dominates the other, the middle relation of (4) gives bounded \(l\). Then the cubics \(Eu^3,Ev^3\) in (2) cannot cancel. If both are unbounded with the same order but leading ratio \(v/u\ne1\), \(l\) is again bounded; (2) forces \((v/u)^3\to1\), while (3) forces \(v/u\to-1\). This is impossible in odd characteristic.
* If \(v/u\to1\) with both unbounded, \(l=o(u)\) is impossible by the leading \(u+v\) in (3). If \(l/u\) has a pole, the terms \(b_1ul^2\) and \(b_2v(l')^2\) dominate (2), requiring \(b_1=b_2\). Otherwise \(l/u\to w\ne0\). Dividing (2) by \(u^3\) forces \(w=w_*\), and dividing (3) by \(u\) requires \(F(w_*)=0\). Each alternative contradicts (1).
* If \(u,v\) are bounded and \(l\) has a pole, the leading reciprocal terms in (3) need \(v/u\to-b_2/b_1\), whether or not \(u,v\to0\). In (2), \(G-G'\) has unique leading term \((b_1+b_2^2/b_1)ul^2\) with nonzero coefficient. If \(u,v\) have nonzero limits this cannot equal the fixed \(t_0\); if they tend to zero and \(t_0=0\), a nonzero unique leading term is again impossible regardless of its valuation. Otherwise \(t_0\ne0\) forces \(u,v\) to vanish to twice the pole order of \(l\). The middle equation of (4) first gives \(\beta=\gamma=0\), and division by \(u\) then forces \(v/u\to1\), contrary to \(b_1+b_2\ne0\).

Thus no pole on a solution curve is possible. Equations (2), (4) have bounded degree after clearing the two nonzero gaps. Bézout gives a uniform \(O(1)\) number of geometric candidate sources, and the true old raw dictionary reads actual roots from such a tuple. We have used neither rationality of the infinity direction nor a supply of generic sources.

## 4. Original trace contribution, partially resolved

Take either original fixed-\(p,t\) population with an injective physical residue dictionary, at most \(N\) records per side, and any phase-independent actual edge mask. For each source pair \(i,j\) and fixed actual target \(s\), retain closing targets \(s'\) on zero-dimensional fibre components or on one-dimensional components having one of the good simple directions just proved. Higher-dimensional components and one-dimensional components with only defective directions are not included. The old equations have bounded complexity, so the number and degrees of all retained components are bounded. Each retained curve contains \(O(n)\) actual target records by choosing any one nonconstant raw coordinate among the \(n\) true roots, then using its bounded geometric fibre and the old injective dictionary. This step does not compare \(p\) with \(n\).

For every such curve and each third source \(k\) outside the bounded menu from §3, at least one of the extra relative equations fails to be an identity, so it leaves \(O(1)\) targets on the curve. Exceptional \(k\)'s are charged the \(O(n)\) true targets. Thus the three-source count summed over \(k,s'\) is \(O(N+n)\) per \(i,j,s\), including the zero-dimensional components. On thick populations \(N\ge n\) this is \(O(N)\).

For each pair of actual targets bucket their common source rows by the literal label \((H_i(s)-H_i(s'),Q_i(s)/Q_i(s'))\). If a bucket has \(m\) sources and \(e\) ordered source pairs retained in the preceding calculation, the three-source count is precisely the aggregate of \(em\) (up to counting a pair only once if it lies on several components). Thus \(\sum em\ll N^4\). Also \(e\le m^2\) and \(\sum m\le N^3\). It follows that
\[
 \sum e\ \le\ (\sum em)^{1/2}(\sum e/m)^{1/2}\ \ll N^{7/2}.
\]
The weights on a comparable original reciprocal-row dyad give the factor \(b_*^4\), and domination also covers unit edge gauges and arbitrary fixed old masks. The complete native common-frequency normalization is unchanged. This is below the general \(nN^3 b_*^4\) scale by \(\sqrt N/n\) when \(N\ll n^2\) by a fixed power. It is a **partial** trace estimate, not a new upper for the whole trace.

**Remaining.** The source data have not been shown to concentrate on these live simple directions. Since the leading relative \(Q\) gauge is forced at any fully balanced nondegenerate infinity, fibres at a different relative \(Q\) necessarily use other types of poles or non-simple boundaries. The latter include one finite target root, close-gap pairs where the denominator has a different leading order, and off-diagonal cube tangencies where the quadratic numerator changes order. No claim is made that the result supplies the matching original signed lower or resolves the unrestricted scalar eighth.

[Regression](../experiments/check_support_native_balanced_third_source_jets.py) tests 2,250 exact relative Laurent identities by independent polynomial arithmetic, the nonzero rational directional obstruction at \((12,10,9,1)\), and a small residue census for (2), (4) (maximum four candidate sources in the tested systems).