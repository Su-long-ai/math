# Four actual planar pencils and the one-sixth excess boundary for fixed cubics

**Supporting proof candidate, not the unrestricted scalar moment.** Take a fixed integral cubic \(f\), \(A\subset[1,M]\), \(n=|A|\), \(M\le n^{C_0}\), \(r_H=r_4(H)\), and \(T=\sum_Hr_H^2\). Write \(L=n^{o(1)}\) for arbitrarily small fixed-power losses. If \(\delta_0>C_0/12\) and \(T\ge n^{5+\delta_0}\), there is \(c>0\) such that every choice of real nonzero polynomials \(P_H\) of degree at most \(n^c\), one in any fixed three target coordinates per true total \(H\), has
\[
 \sum_H r_H\,\#\{(x_1,\ldots,x_4)\in A^4:\ \sum f(x_i)=H,\ P_H(x_1,x_2,x_3)=0\}
       \ll_{f,C_0,\delta_0} Tn^{-c}.
 \tag{1}
\]
The physical square-root scale \(M=n^{2+o(1)}\) therefore needs \(\delta_0>1/6\), not \(1/4\). A bounded head costs \(O_f(T^{7/8})\). Change sign if necessary and use the fixed integral affine variable \(u=3Ax+B\) for \(f(x)=Ax^3+Bx^2+Cx+D\); then \(27A^2 f(x)=u^3+(9AC-3B^2)u+(27A^2D-9ABC+2B^3)\). Thus it suffices to use the depressed polynomial \(g(u)=u^3+\kappa u\) on a positive monotonic tail, with integral fixed \(\kappa\).

## 1. A real extra affine row in the **raw** coordinates

The true [parallel-sections receiver](../checkpoints/original-parallel-sections-and-a-fifth-scale-receiver.md), §§2–3, only needs its directional squared count of *actual equal-ternary-score* pairs with distinct third score. That directional count holds for the raw reading \((u,v)\) as well, for every fixed integral cubic \(f\), with no raw additive-energy hypothesis.

Indeed let \(D=f(c)-f(c')\ne0\) be the third score difference. For a non-axis actual raw direction let \((a,b)\) be its primitive integer generator, and write \(u-u'=at,v-v'=bt\), with \(t\ne0\). We have \(\max(|a|,|b|,|t|)\ll M\) and \(t\mid D\). Completing the square in each finite difference gives, after fixed denominator clearing,
\[
    aU^2+bV^2 = N(D,t;a,b),\qquad
 U=c_f(2u'+at)+e_f,\quad V=c_f(2v'+bt)+e_f,\qquad c_f\ne0 .
\]
For example the identity behind it for \(f(x)=Ax^3+Bx^2+Cx+D_0\) is
\[
 f(x+h)-f(x)=h\left[\frac{3A}{4}
       \left(2x+h+\frac{2B}{3A}\right)^2+\frac{Ah^2}{4}
                              +C-\frac{B^2}{3A}\right].
\]
At nonzero \(N\), for fixed \(c,c'\) there are \(L\) choices of \(t\), and \(L\) solutions for \(U,V\): factor in the split case, or use the norm of \(aU+\sqrt{-ab}\,V\), namely \(aN\), in the quadratic field. Prime-ideal factorization gives at most a fixed power of the divisor count of \(aN\). Within an ideal any two generators are related by a unit; the absolute values at both real embeddings are polynomial-height (and the nonzero integral norm is at least one), so there are \(O(\log M)\) possibilities, uniformly since a nontrivial real quadratic unit has a uniform positive logarithmic lower bound. The imaginary case has bounded unit group. This contribution is \(Ln^2\).

If \(N=0\), for each \(t\) the required \(D\) is uniquely determined. When \(D\ne0\) the binary cubic difference cap gives \(L\) choices of the actual \((c,c')\). For each actual \((u,u')\) of difference \(at\), there are at most two \(V\)'s from the displayed equation and thus at most two \((v,v')\). Sum over \(t\) using the \(n^2\) actual \((u,u')\)'s. This is again \(Ln^2\). Raw axes are thin by the binary sum cap; the raw reading at fixed ternary score has bounded fibre. Repeated third score within a line is bounded by the two-score sum divisor bound as in the parallel-sections proof.

Apply its propagation inequality (7) and adjust the intercept after fixing one target, using one direction per true \(H\). Irrational slopes cannot admit two distinct integer pairs on a line. **This argument applies when at least one of the four raw coefficients vanishes.** Place one zero coefficient in the unused third slot and fix the fourth raw slot to leave the other two coefficients. Thus that stratum of one genuine affine row per true \(H\) contributes at most
\[
                       L(n^5+\sqrt{nT_6T})\ll L(n^5+nT^{3/4})             \tag{2}
\]
to the original octets. This includes rows with only one nonzero coefficient (directly \(Ln\) four-owners per \(H\)).

**Four nonzero coefficients: a separate direction-marked incidence.** This does not follow by eliminating the third raw variable on a true score. We give the needed proof. Use the weighted and dyadic notation of §4 (same proof of the dyadic statements applies without any curve-degree assumption); assume the hit fraction is at least \(n^{-c}\), so \(Nrs\ge T/(\mathcal E R)\), \(Nr\le n^3\), \(Q\le LT/R^2\), \(R\ge T/(\mathcal E n^4)\) and \(r\ge n^{\delta_0/2}\).

After fixing anchor \(x\) on a given \(H\), the other three variables lie on a plane in the true ternary fibre at \(K=H-g(x)\). Every affine line contains at most three positive-tail ternary points at one score. For otherwise its direction can be taken rational from two genuine integer points; the cubic polynomial \(g(y)+g(z)+g(w)-K\) would vanish identically on it. The leading coefficient gives a sum of three rational cubes equal to zero, so by Fermat's classical exponent-three result exactly one direction is zero and the other two are opposite. The quadratic coefficient is then three times the square of the nonzero direction times the sum of the two positive raw coordinates, a contradiction. Thus distinct planes in one fibre have at most three shared true points. By the same rich-object packing as in the two-crossing argument, select for each retained \(K\) one plane with \(\ge r/\mathcal E\) marks at \(\ge s/\mathcal E\) true anchors after losses. The rich plane contains three noncollinear integer points. Its direction is therefore a primitive integer normal \(J=(a,b,c)\) with a fixed sign convention, and its affine equation is \(a y+b z+c w=e_K\) with integral \(e_K\). Each \(K\) belongs to one \(J\), and each \(H\) to one \(J\) because its prescribed row has fixed remaining coefficients. Denote the counts by \(N_J,Q_J\).

Let \(r_{3,J}(K,e)\) count triple owners with score \(K\) and \(a y+b z+c w=e\). For four nonzero original coefficients all three entries of \(J\) are nonzero. Then
\[
 \sum_{K,e}r_{3,J}(K,e)^2
   =\int_{\mathbb T^2}|F(\theta,a\beta)F(\theta,b\beta)F(\theta,c\beta)|^2
                  \,d\theta\,d\beta
   \ \le\ L n^3,\qquad
 F(\theta,\beta)=\sum_{v\in A}e(\theta g(v)+\beta v).
\]
Hölder and the nonzero integer multiplications of the \(\beta\)-circle reduce this to \(\int|F|^6\). At a fixed ordinary sum and fixed cubic score, the depressed linear term is constant and the three pair-sums have a fixed nonzero product by Newton's identity \((u+v)(u+w)(v+w)=((u+v+w)^3-(u^3+v^3+w^3))/3\). Divisor counting gives \(L\) fibres, proving the bound. Hence \(N_J r^2\le\mathcal E n^3\).

For direction \(J\), use the true vertices \((K,e_K)\), and one curve per relevant \(H\):
\[
                     K=H-g((b_H-e)/a_H),\qquad a_H\ne0.
\]
Indeed the original four-variable row after normalization is \(a_H x+(a y+b z+c w)=b_H\). The cubic and quadratic coefficients in \(e\) determine \(a_H,b_H\), and the constant then determines \(H\). Distinct \(H\)'s give distinct physical curves. Two marked vertices of different \(K\)'s determine a nonzero difference of the two actual anchor scores, so pair codegree is at most \(L\). Mark only true anchors, not arbitrary incidences. Formula (2) of the two-crossing note with no repeated curves now gives
\[
 Ns/\mathcal E \ll L \bigl(N+Q+\sum_J N_J^{2/3}Q_J^{2/3}\bigr)
      \ll L\bigl(N+Q+(N\mathcal En^3/r^2)^{1/3}Q^{2/3}\bigr).
\]
The linear terms are negligible: \(s\ge T/(\mathcal E Rn^3)\), and \(Q/(Ns)\le \mathcal E r/R\ll\mathcal E n^{-\delta_0}\). The remaining term would imply \(N^2s^3r^2/(n^3Q^2)\le\mathcal E\). In fact
\[
 \frac{N^2s^3r^2}{n^3Q^2}
   =\frac{(Nrs)^2s}{n^3Q^2}
      \ge\frac{R^2s}{\mathcal E n^3}
      \ge\frac{TR}{\mathcal E n^6}
      \ge\frac{T^2}{\mathcal E n^{10}}\ge\frac{n^{2\delta_0}}{\mathcal E}.
\]
This is impossible for small fixed \(c\). Thus any prescribed global four-raw affine hyperplane per true \(H\) is power-small on a true excess \(T\ge n^{5+\delta_0}\) for **every** \(\delta_0>0\), with polynomial height. The four-nonzero case uses this separate mixed-sixth argument, not the earlier two-dimensional projection.

## 2. Which rich actual ternary curves can have small degree?

Let \(K>0\) be a true ternary score, and consider the projective cubic surface
\[
 X_K:\quad y^3+z^3+w^3+\kappa(y+z+w)t^2=K t^3 .
\]
Discard the fixed finite exceptional \(K\)'s below and all \(K\) for which the monic cubic \(g(v)-K\) is reducible. In the latter case it has an integer root \(m\); except for a bounded set of \(K\), \(m\) is on the positive monotonic tail. Thus \(H=g(x)+g(m)\) has \(L\) actual positive pairs, by the binary sum cap on the full integer tail. Given the head \(x\), its true ternary fibre contains at most \(Ln\) points. A fixed exceptional \(K\) has at most one \(x\) per \(H\). The total deletion at each head is consequently \(Ln^5\).

For every remaining \(K\), the Galois-invariant geometric Picard group has rank one. When \(\kappa=0\), over \(\mathbb Q(\zeta_3)\) the remaining cubic rotation of \(K^{1/3}\) groups the 27 lines into orbits of three. Each orbit comprises exactly the three lines in a plane section \(y+\zeta_3^j z=0\), or its cyclic coordinate permutations. When \(\kappa\ne0\), use [*Integral points on symmetric affine cubic surfaces*, Remark 5.14, Lemma 5.17 and §6.2](https://link.springer.com/article/10.1007/s00229-023-01498-z): beyond a fixed finite set (the singular levels, three square-discriminant exceptions and reducibility of their second cubic), the additional irreducibility of \(g(v)-K\) gives the full \(S_3\times S_3\) action of type \([3,3,3,18]\). The three triples are the explicit Eckardt plane sections of Remark 5.4. The remaining 18 lines sum to \(6\) hyperplane classes, since all 27 sum to \(9\) hyperplane classes (intersect with each line: ten positive incidences and self-intersection \(-1\)). See also the independent [nonpure Picard audit](https://github.com/Su-long-ai/math/blob/7a9b59bcac02fcb47ac2781be9ecedc3292f93f8/checkpoints/original-nonpure-picard-and-four-pencils.md). In either case the lines span the geometric Picard group over \(\mathbb Q\), and the orbit sums span the rational invariant subspace. The integral Picard lattice is free and its hyperplane class primitive (intersection with a geometric line is one). Consequently a rationally defined irreducible curve has geometric degree divisible by three. A degree-three curve has the hyperplane class and is a plane section, by the hypersurface exact sequence for \(\mathcal O_{X_K}(1)\).

A geometric component of degree at most \(D^{O(1)}\) that is not rationally defined meets one distinct conjugate, so it has at most \(D^{O(1)}\) true integer points. One may take a \(\mathbb Q\)-automorphism of \(\mathbb C\), even for initially transcendental real equations; its fixed field is \(\mathbb Q\). Thus any component with power-many marks is rationally defined.

**Singular plane sections of degree three are also dispensable.** If there are at most nine integer points there is nothing to prove. Otherwise the plane and its irreducible cubic can be recovered with coefficients of height \(M^{O(1)}\): three noncollinear actual points determine the plane, and more than nine points determine the projective cubic by Bézout and a bounded-size coefficient linear system in two independent original affine coordinates. Its unique projective singular point is rational of height \(M^{O(1)}\), by bounded-degree elimination on the partial derivatives (choose two combinations with no common factor; in a nonvanishing affine coordinate patch the coordinate eliminants and rational-root bound give the stated height). Move that point to \((0:0:1)\). Then the cubic is \(tQ_2(u,v)+Q_3(u,v)=0\), with coprime homogeneous \(Q_2,Q_3\). The standard normalization through the lines at the singular point uses \([uQ_2:vQ_2:-Q_3]\). Composing with the linear changes gives integer cubic forms \([G_0:G_1:G_2:G_3]\) of polynomial height, with no common projective zero, where \(G_0\) is the original affine-chart denominator.

Choose two bounded-coefficient linear combinations of the four forms with no common projective zero and nonzero homogeneous resultant \(R_0\) (choose the second to avoid the finitely many zeros of the first). For an actual integral point the primitive \((u,v)\) has \(G_0(u,v)\mid G_i(u,v)\) for all \(i\), hence \(G_0(u,v)\mid R_0\). This follows from the homogeneous Bézout identities for \(R_0 u^j,R_0 v^j\) and \(\gcd(u,v)=1\). Also \(R_0=M^{O(1)}\). If \(G_0\) has two or more geometric roots, a fixed nonzero divisor value gives \(L\) primitive representations by the [Bombieri–Schmidt bound for cubic Thue equations](https://doi.org/10.1007/BF01405092) when irreducible; otherwise fix one linear-factor divisor and use that a remaining nonparallel factor is nonconstant on that affine line. If \(G_0\) has only one root, the plane meets the smooth Fermat cubic at infinity at a single point with intersection multiplicity three. This is a rational flex: the Hessian of the Fermat cubic is a multiple of \(yzw\), so rational flex tangents are \(y+z=0\) or cyclic permutations. The actual affine plane is therefore \(y+z=c\). If it contains positive marks then \(c>0\); its point at infinity is smooth on the plane cubic (the quadratic coefficient in \(y\) is \(3c\)). Thus its unique singular point is affine and must have \(y=z=c/2,\ w=q\) with \(3q^2+\kappa=0\). At the singular score the equation is
\[
 3c(y-c/2)^2+(w-q)^2(w+2q)=0 .
\]
There are no points on a sufficiently far positive tail, for \(q\) is bounded in terms of the fixed \(\kappa\). The singular point itself in the multi-place case costs at most one per fibre component.

Hence a rich true ternary component is either a smooth plane cubic or has degree at least six, after the stated absolute deletions. In the latter case the affine high-degree curve bound of [Binyamini–Cluckers–Novikov, Theorem 2, (27)](https://arxiv.org/html/2302.04209v2#Thmtheorem2) (polynomial dependence on degree) gives at most \(D^{O(1)}M^{1/6+o(1)}\) true points.

## 3. Four generic planar-pencil classification

Work in characteristic zero on one irreducible surface \(W\subset\{g(x)+g(y)+g(z)+g(w)=H\}\), with all coordinate functions nonconstant. Assume every coordinate pencil has as geometric generic connected fibres **smooth plane cubics**. For coordinate \(i\), let \(B_i\) be the smooth projective curve of the algebraic closure of \(\mathbb C(x_i)\) in \(\mathbb C(W)\), so the projection factors rationally as \(W\dashrightarrow B_i\to\mathbb P^1\). The finite degree \(b_i\) of the second arrow counts the generic plane components. Pick any algebraically independent pair, call it \(x,y\); some pair exists since the four coordinates generate a field of transcendence degree two.

The map \(W\dashrightarrow B_x\times B_y\) is dominant. For generic \(x,y\) and a branch on each base, the two planes intersect the fixed-\((x,y)\) affine \((z,w)\)-plane in two lines. Neither constraint is vacuous: a plane with coefficients only in the other pinned coordinate would make that coordinate algebraically dependent, and the cubic is not a line. If those lines are generally distinct, their unique intersection makes the dominant map degree one. Therefore \(W\) is birational to \(B_x\times B_y\), and both bases have genus one, since the two fixed-base generic fibres are the stated smooth elliptic cubics.

On the resulting abelian surface every other coordinate fibration has its generic connected fibres translates of an elliptic subgroup: a smooth projective elliptic curve mapping nonconstantly to an abelian surface maps by a translated homomorphism, so its image is such a translate. A moving algebraic family has a fixed numerical curve class with self-intersection zero; translates of distinct elliptic subgroups have strictly positive intersection, so the direction is fixed. The associated coordinate function thus factors through the elliptic quotient by that subgroup. The same holds for \(x,y\). A pole of any coordinate on this abelian surface is an entire translate of its subgroup, and a pole in its cubic score in \(g(x)+g(y)+g(z)+g(w)=H\) must be matched by another coordinate with the same subgroup direction. Since \(x,y\) are independent, the four coordinates partition into two pairs of directions. The sum of scores in each pair is constant, by independence of the two quotient functions. For actual positive integer points these constants, if represented, are positive integers. The two binary sum bounds give only \(L\) points per such \(H\).

Otherwise suppose every algebraically independent pair has coincident generic residual lines. For \(x,y\) independent this first implies \(b_x=b_y=1\): fix a generic \(y\) and two putative distinct \(y\)-branches. For a generic \(x\) the plane on any chosen \(x\)-branch has, by dominance on the product, the same \((z,w)\)-line as each of those two planes. Varying \(x\) then makes those two \(y\)-branch planes equal, a contradiction. Reverse for \(b_x\). The two planes' common residual normal is simultaneously a rational function of \(x\) and of \(y\), hence constant; their intercept is simultaneously affine in \(x\) and affine in \(y\). Thus on \(W\)
\[
                  b z+c w=\alpha xy+\beta x+\gamma y+\lambda,\quad
                              (b,c)\ne(0,0).                              \tag{3}
\]
For example, the intercept identity \(d(x)-a(x)y=D(y)-A(y)x\) in independent \(x,y\) proves the bilinear expression by separately taking two distinct scalars for each variable. If \(x,z\) are dependent, at fixed general \(x\) the irreducible plane cubic has constant \(z\); (3) then cannot be a further line in \(y,w\). It follows that \(c=0\) and \(\alpha=\gamma=0\). If \(x,z\) are independent apply the same residual-line argument to that pair, giving \(B y+C w=G'(x,z)\) with \(G'\) bilinear. If \(c\ne0\), eliminate \(w\) using (3). A line in \(y,z\) for fixed \(x\) cannot contain the planar cubic (the projection eliminating \(w\) is an affine linear isomorphism), so the resulting line vanishes identically. In particular \(C\ne0\) and its \(y\)-coefficient forces \(\alpha=0\). If \(c=0\) and \(\alpha\ne0\), (3) expresses \(z\) as an affine function of \(y\) with nonzero slope \((\alpha x+\gamma)/b\). At fixed \(x\), \(C\ne0\) would impose a line in \(y,w\), impossible. For \(C=0\), the \(z\)-coefficient of \(G'\) must be \(B b/(\alpha x+\gamma)\), which cannot be affine in \(x\). Therefore \(\alpha=0\) here too.

The coincident-line alternative is thus a genuine global affine row in four **raw** coordinates, paid by §1 (including the four-nonzero proof). The classification uses no false implication from sharing a single marked point to sharing a true plane.

## 4. Marked chart and the threshold arithmetic

Argue as in [the two-crossing note](support-astra63-two-crossings-quarter-excess.md), setting \(\mathcal E=L n^{O(c)}\). Among irreducible geometric surface components of \(X_H\cap\{P_H=0\}\) select one \(W_H\) per \(H\), at polynomial loss in \(D\). Components with any constant raw coordinate contribute \(Ln^5\) overall. If a component is not rationally defined, its true points are on the intersection with a distinct conjugate, a curve of degree \(D^{O(1)}\) with \(D^{O(1)}n\) grid points (choose a nonconstant coordinate per component and count the bounded fibre by Bézout); this is also negligible. For each of four heads \(x=x_i\), take a generic real linear projection of the other three coordinates to a pair. It preserves the degree and is birational separately on each actual fibre component for the finitely many anchored \(x\), as well as on the geometric generic fibre, and keeps distinct components distinct. A generic projective projection of an integral space curve from an infinity point has these properties: choose a centre away from the curve, and use the general secant projection; finite unions of proper algebraic exclusions can be avoided. The image closure of \(W_H\) in \((x,Y,Z)\) has a nonzero irreducible defining polynomial of degree \(D^{O(1)}\). Use its absolute generic-factor specialization with only \(D^{O(1)}\) bad \(x\), as proved in [the coefficient-field convention](https://github.com/Su-long-ai/math/blob/fadd11e044eecda60bb0912417e1dd0131d18b5d/notes/support-astra63-two-crossings-quarter-excess.md#2-good-factorizations-and-coefficient-charts). Its generic factors form one Galois orbit and have the same degree. The actual projected components are among those factors at every remaining anchor. If one actual component there is a smooth plane cubic, its projection is a linear plane isomorphism, and the corresponding degree-three discriminant is nonzero there. Thus no generic conjugate factor is singular. By degree-preserving birationality, all generic space components have genus one and degree three, hence are planar (a nondegenerate space cubic is rational).

Surfaces with four smooth planar pencils are already paid by §3. Partition all remaining \(H\)'s according to one bad head. In that head every nonexceptional rich true ternary component has degree at least six, by §2. The \(D^{O(1)}\) exceptional anchors per \(H\), and any \(Ln^{O(c)}\) marks per anchor, are power-small at the \(H\)-dyad \(r_H\asymp R\) with \(R\ge T/(\mathcal E n^4)\); explicitly \(Q\le LT/R^2\) so the former contribute at most \(QD^{O(1)}Ln\) and the latter \(Qn^{1+O(c)}L\), both negligible versus \(T/(\mathcal E R)\). The same dyads from the two-crossing note give \(Nrs\ge T/(\mathcal E R)\), \(Nr\le n^3\), \(Q\le LT/R^2\), where \(N\) counts true ternary scores, \(r\) their ternary multiplicity and \(s\) their number of true anchors. Choose for each \(K\) one actual space component \(C_K\) that is rich on the true ternary roster and occurs at at least \(s/\mathcal E\) distinct anchors, by the same Bézout packing, now on the space curves themselves. The large-\(r\) cutoff \(r\ge n^{\delta_0/2}\) and pair intersections \(D^{O(1)}\) justify the packing. Its original-\((y,z)\) projection \(E_K\) is an irreducible curve and every true point counted injects into that projection, by monotonicity of the omitted cubic. Use this \(E_K\) in the second crossing with a raw \(P_{H,i}(x,y,z)\) defining the closure of that projection of \(W_H\) (one can take this original-coordinate projection separately from the generic one used to check geometric genus and degree). The chosen \(E_K\) divides its specialization or that specialization vanishes at a deleted exceptional anchor; actual marks and the repeated-chart bound are unchanged.

Since \(C_K\) is rich and of degree at least six, \(r\le \mathcal E M^{1/6+o(1)}\). Only the *second* crossing is needed now. Its linear and repeated-chart terms are paid as in (7) of the two-crossing note, while its genuine gain is
\[
 B_2=\frac{Ns^3}{Q^2}\ \ge\
 \frac{T R}{\mathcal E r n^6}\ \ge\
 \frac{T^2}{\mathcal E r n^{10}}\ \ge\
 \frac{n^{\,2\delta_0-C_0/6}}{\mathcal E}.
\]
The first inequality uses \(Ns\ge T/(\mathcal E Rr)\) and \(s\ge T/(\mathcal E R n^3)\). For \(\delta_0>C_0/12\) and small fixed \(c\), this contradicts the marked plane estimate. This proves the candidate stated in (1).

## Scope and open next step

This supplies only a bound **conditional on what is being counted consisting of one real algebraic surface per true four-score**; it does not supply such a surface from an excess or prove an unconditional \(n^5\) moment. It improves the real-H boundary for every fixed cubic in the critical regime. The existing \(1/4\) estimate is independent of the fixed height exponent. For \(\delta_0\le1/6\) at \(C_0=2\), the unsolved first obstruction in this argument is a generic family of true degree-six ternary fibres, not the repeated plane-section stratum.

## Finite calibration

[Actions 49133619784](https://github.com/Su-long-ai/math/actions/runs/49133619784), [job 151142230871](https://github.com/Su-long-ai/math/actions/runs/49133619784/job/151142230871), tested the original pure-cube draft: exact raw-direction square completions for pure and two nonpure cubics, a genuine six-distinct zero-norm case, an actual singular tangent-chart resultant and its integer specializations, two genuine binary-cubic product factors, affine-plane owners, and the dyadic exponent arithmetic. It does not establish the Picard claim or the geometric classification.
