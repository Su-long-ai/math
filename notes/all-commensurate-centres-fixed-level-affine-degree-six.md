# Fixed scalar levels in all critical commensurate centre templates

**Theorem.** Let \(P\in\mathbf Z[X]\) be fixed of degree three and \(\epsilon=(+,+,-,-)\). For arbitrary supplied positive integer multipliers \(r_i\), write the four actual roots \(x_i=r_iG+t_i\) with \(G\ge1\), \(|t_i|\le H\le G\). Let \(n\) bound the sizes of their actual banks, \(M\) bound physical roots, and \(R=\max r_i\). If the multipliers are pairwise distinct, then for every prescribed exact scalar defect \(d=\sum_i\epsilon_i P(x_i)\) the number of true records is
\[
 O_{P,\eta}\bigl((1+R H^2/G)\,(H+H^3/G)^{1+\eta}\bigr).       \tag{1}
\]
In particular when \(H\ll\sqrt G\), \(H\ll n\), and \(R=M^{o(1)}\) this is \(O_{P,\eta}(M^\eta n)\). Bounded \(R\) is the original commensurate-centre setting; the bound treats all scalar levels, not only small/nonzero first-moment values or taxicab centres. At nonzero \(d\) repeated multipliers obey the same target in the critical window by the old repeated-linear-weight divisor lemma. Thus the entire four-role critical commensurate family, including the formerly open four distinct centres, is paid. No such template is inferred for generic input.

## An integral lift which raises the degree from three to six

Write \(P(x)=a x^3+b x^2+c x+e\), \(a\ne0\), and define
\[
 D_0=\sum_i\epsilon_i P(r_iG),\qquad
 L(t)=\sum_i\epsilon_i r_i^2t_i,\qquad
 Q(t)=\sum_i\epsilon_i(3ar_i t_i^2+2br_i t_i),\qquad
 C(t)=\sum_i\epsilon_i(at_i^3+bt_i^2+ct_i).
\]
The actual equation is
\[
 d-D_0=3aG^2 L(t)+GQ(t)+C(t).
\]
Since \(|Q|\ll_P R H^2\), \(|C|\ll_P H^3\), and \(H\le G\), \(L(t)\) has \(O_P(1+R H^2/G)\) possibilities. For each fixed \(k=L(t)\), put \(A=d-D_0-3aG^2 k\) and \(q_0=\lfloor A/G\rfloor\), both fixed. Introduce an integral coordinate \(z=Q(t)-q_0\). Every actual root record injects as an integral point of the affine variety
\[
 L(t)=k,\qquad Q(t)-q_0=z,\qquad C(t)+Gz=A-Gq_0.            \tag{2}
\]
Its native coordinates are \(t_1,\ldots,t_4,z\); unlike the unshifted Q, the last coordinate has \(|z|\ll_P 1+H^3/G\). This is an honest rectangular integral box, with no varying denominators hidden in the coordinate change. The original cubic equation is not replaced by an arbitrary congruence. The scalar defect \(d\), first moment \(k\) and coefficients may have arbitrary allowed values.

On the affine three-dimensional hyperplane \(L(t)=k\), view (2) as the graph of \(Q-q_0\) over \(F(t)=C(t)+GQ(t)-A=0\). The next checks are precisely those required by the affine dimension growth theorem.

## Irreducibility of the inherited ternary cubic

The directional hyperplane is \(L(t)=0\). Its homogeneous cubic is
\[
 C_3(t)=a\sum_i\epsilon_i t_i^3\quad\text{restricted to }L(t)=0.
\]
It is absolutely irreducible for distinct positive \(r_i\), even when it is singular. A reducible ternary homogeneous cubic over \(\mathbf C\) has a line in its plane zero locus. Any projective line in the four-coordinate Fermat cubic \(\sum\epsilon_i t_i^3=0\) is represented by four binary linear forms \(\ell_i(u,v)\) spanning a two-dimensional space. Distinct proportionality classes of at most four nonzero binary linear forms have linearly independent cubes (change coordinates to have nonzero first coefficients, then use the four monomial coefficient rows and Vandermonde at the distinct slopes). Hence the weighted identity \(\sum\epsilon_i\ell_i^3=0\) must cancel separately in each class. Each nonzero class has at least two elements; spanning dimension two requires at least two classes. Thus there are exactly two disjoint pairs, each involving a ratio of absolute value one. If the same line lay in \(L=0\), then cancellation in the two independent linear forms would require equality of the absolute coefficients \(r_i^2=r_j^2\) in each pair, contrary to distinct positive multipliers. This also excludes identically zero restriction. It proves the claim without requiring six transverse infinity points or absence of taxicab relations.

Since the highest homogeneous part of F is this irreducible \(C_3\), F is absolutely irreducible on its affine three-space. Thus (2) is an absolutely irreducible reduced affine surface, isomorphic to \(F=0\). The top defining form of Q restricted to \(L=0\) is nonzero: otherwise the diagonal quadratic of rank four \(3a\sum_i\epsilon_i r_i t_i^2\) would be divisible by L and have rank at most two. Its degree-two restriction \(Q_2\) is coprime to the irreducible degree-three \(C_3\).

## Exact degree and the noncylinder condition

Identify the affine hyperplane \(L(t)=k\) with \(\mathbb A^3\) over \(\mathbb Q\), retaining the original integral coordinates in (2) for the count. The degree is unchanged by this affine linear identification. In \(\mathbb P^4\) homogenize the two graph equations with a new homogenizing variable \(w\): degrees 2 and 3, with terms \(zw\) and \(Gzw^2\), respectively. At \(w=0\) the two equations become \(Q_2=C_3=0\) in the three directional coordinates, and the extra z coordinate is free. This is the projective cone over a finite intersection in \(\mathbb P^2\), hence of dimension at most one (including its vertex); transversality of the conic-cubic intersection is not assumed. The projective complete intersection therefore has no two-dimensional component at infinity, is generically reduced on its unique surface component by the affine graph, and has degree exactly \(2\cdot3=6\) by Bézout. The degree does not drop to 3 even though the lift is an affine isomorphism to the original cubic.

The three-coordinate hypersurface \(F=0\) has no constant tangent direction: a constant vector tangent at every smooth point has directional derivative of F vanishing on \(F=0\), hence identically by irreducibility and smaller degree. In a nonzero such direction its highest form \(C_3\) would be independent of one coordinate, hence a binary homogeneous cubic and reducible over \(\mathbf C\), contradiction.

## An explicit small projection to an affine 3-space hypersurface

We use only the surface case, Proposition 5.1 of Vermeulen, and construct the required projection rather than assuming that an arbitrary linear projection preserves noncylindricity. Use three of the original integral t-coordinates (eliminate the fourth using the nonzero coefficient in \(L=k\)). Choose a uniformly bounded integer vector \(v\) in these three coordinates such that \(C_3(v)Q_2(v)\ne0\); the nonzero degree-five product cannot vanish on the whole grid \(\{0,\ldots,5\}^3\). Choose bounded integer forms \((y_1,y_2,s)\), with the y's independent and vanishing on v and \(s(v)\ne0\), e.g. \(s=t_j\), \(y_i=v_j t_i-v_i t_j\) for \(i\ne j\), where \(v_j\ne0\). Retain z as the *short shifted integer* graph coordinate above. Consider the seven integral linear projections
\[
 \pi_\lambda=(y_1,y_2,s+\lambda z),\qquad 1\le \lambda\le7.
\]

For every nonzero \(\lambda\) the projective projection centre is not on the graph's closure: its t-direction is along v and \(Q_2(v)\ne0\). Thus projection from that point is finite. Ignoring z, the equation \(F(y,s)\) is an absolutely irreducible cubic in s with constant nonzero leading coefficient because \(C_3(v)\ne0\). It has degree three over \(\mathbf Q(y_1,y_2)\) by Gauss's lemma. In this cubic field, \(s+\lambda z=s+\lambda[Q(y,s)-q_0]\) is represented by a genuine quadratic in s, since \(Q_2(v)\ne0\). It does not lie in the ground field and hence generates the whole cubic extension. Thus \(\pi_\lambda\) is birational. Its image is an irreducible hypersurface of degree six, since it is the image under that finite degree-one projective linear projection. For the count every image point has at most three source points, directly from the cubic F in s, and all projected integral coordinates have size \(O_P(H+H^3/G)\) with absolute projection multiplier.

It remains to select one \(\lambda\) whose image is not cylindrical. At \(\lambda=0\) the affine image is the original F in the y,s coordinates and is noncylindrical by the constant tangent argument above. Its smooth-point normals span \(\mathbf C^3\) (otherwise there would be a nonzero constant tangent). Take three smooth complex points of the source where these normals are independent, and fix two tangent vectors forming a basis at each. For variable \(\lambda\) take the cross products of the two images of each pair of tangent vectors under \(\pi_\lambda\). The determinant of these three projected normals is a polynomial in \(\lambda\) of degree at most six, nonzero at zero. At least one of the seven allowed nonzero integers gives nonzero determinant. If its image were cylindrical, a nonzero constant direction would lie in the image tangent plane at every smooth point, and hence in the projected tangent plane on a dense open of the source (the projection is finite birational in characteristic zero). Orthogonality to that constant direction persists to each chosen smooth source point by the regular tangent bundle, including if the image happens to be singular there. This contradicts the three independent projected normals.

Apply [Floris Vermeulen, *Dimension Growth for Affine Varieties*, Proposition 5.1](https://arxiv.org/html/2311.05433v2#S5.SS1) to this integral-box count on the noncylindrical degree-six hypersurface in \(\mathbb A^3\). It gives \(O_\eta(B^{1+\eta})\), uniformly in all coefficients; the bounded source fibres do not change this. Here \(B\ll_P H+H^3/G\), so summing k proves (1). We did not use a general higher-dimensional projection-preservation lemma. The proof does not need smoothness of the entire cubic, good reduction, a nondegenerate restricted quadratic, or six distinct infinity directions.

## Repeated multipliers and an abstract first-moment version

When \(r_i\) repeat, the prescribed \(L=k\) gives an exact four-slot ordinary linear label with a repeated nonzero weight, in the signed coordinates of the original argument. For \(d\ne0\), the repeated-weight proof in `fixed-level-short-cluster-bounds.md` gives \(O_{P,\eta}(M^\eta n)\) per k. For a general P, depress it by the integer affine coordinate and retain the ordinary linear label (only an additive constant changes); this is covered by the odd cubic version of that lemma. Opposite-sign repetitions cost the same by one binary cubic divisor. All constants may be uniform on polynomial-height weights. The repeated-multiplier route does not assert a linear bound at the zero level.

More generally nothing above requires that the bounded/rescaled carry actually comes from exact commensurate centres once the identity is supplied: an exact scalar equation \(A_1 L(t)+A_2 Q(t)+C(t)=d'\), with \(L\) linear integral, \(Q\) quadratic integral, \(C\) cubic integral, is covered by the same graph proof after pinning \(L=k\) if the restriction of the top cubic to \(\ker L\) is absolutely irreducible and that of the top quadratic is nonzero. The extra coordinate is \(Q-\lfloor(d'-A_1 k)/A_2\rfloor\), of range \(O(1+\sup |C|/|A_2|)\) for nonzero \(A_2\). The significant condition is that this coordinate is *both integral and short*. Merely bounding an approximate rational first moment or writing a new residue digit does not supply these hypotheses.
