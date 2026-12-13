# Four pencils: true three-slot surface avoidance above excess \(C_0/12\)

**Proved conditional transfer; scalar eighth moment OPEN.** Let \(f\) be any fixed integral cubic, \(A\subset[1,M]\cap\mathbb Z,\ n=|A|,\ M\le n^{C_0}\), and \(T=T_8\). Use arbitrary fixed signs on the four owner slots. For a true signed four-score \(H\) write \(r_H\) for its multiplicity, so \(\sum_H r_H^2=T\). Suppose
\[
                              T\ge n^{5+\delta},\qquad \delta>C_0/12 .
\]
Then for some \(c=c(f,C_0,\delta)>0\), every choice of a nonzero real or complex polynomial per \(H\), of degree at most \(n^c\) in any three physical slots, satisfies
\[
 \sum_H r_H\, \#\{\text{owners at }H\text{ on its zero set}\}
                                  \ll_{f,C_0,\delta} T n^{-c}.       \tag{1}
\]
Thus the unmarked boundary required in [the old marked partition](original-three-slot-marked-boundary-and-jacobian.md) holds already for \(\delta>1/6\) at \(M=n^{2+o(1)}\). For larger heights one can still use [two crossings](original-two-crossings-real-paired-root.md) above excess \(1/4\). The two arguments are complementary. Neither exponent is asserted as a bound on \(T\).

**Separate all-height conclusion.** At **every** fixed \(\delta>0\) in polynomial height, (1) holds for a genuine affine hyperplane in all **four raw coordinates** chosen separately per true level. The point is to include four active coefficients. A two-coordinate parallel-line test after fixing one root does not by itself handle this case.

## 1. Physical normalization and a transfer ledger

Write \(f(X)=aX^3+bX^2+c_1X+e\), \(g(u)=u^3+\kappa u,\ \kappa=9ac_1-3b^2\).
Then \(g(3aX+b)=27a^2 f(X)+9abc_1-2b^3-27a^2e\). Reflect all roots simultaneously if needed, then absorb each prescribed sign into the corresponding transformed root, using oddness of \(g\). Thus each slot runs on the same positive set or its negative after omitting a bounded prefix; its height is \(O_f(M)\). Continue to denote the transformed total by \(H\), and its slots by \(x,y,z,w\), so that
\[
                 H=g(x)+g(y)+g(z)+g(w),\qquad K=H-g(x).
\]
Omit words containing a prefix root or two equal original roots. As in [two crossings, §3](original-two-crossings-real-paired-root.md), the weighted cost is
\(L(T^{7/8}+n^2\sqrt T)\), with \(L=n^{o(1)}\) denoting subpower losses. On the remaining words there is no zero binary sum, \(g\) is injective on the chosen tails, every binary score sum has \(\le L\) actual representations and every nonzero score difference has \(\le L\) representations, by the corresponding divisor factors. We use \(r_H\le Ln^2\) **before** deletions.

Here and below suppose a hit stock costs at least \(T n^{-c}\); write \(\mathcal E=L n^{O(c)}\), allowing a bounded number of changes with absolute exponents. Set \(D=\max(1,\lfloor n^c\rfloor)\). Fix a multiplicity dyad \(R\le r_H<2R\) carrying at least \(T/(\mathcal E R)\) unweighted hits on \(Q\) levels. Then
\[
            T/(\mathcal E n^4)\le R\le Ln^2,\qquad Q\le T/R^2 .      \tag{2}
\]
One may select one of \(D^{O(1)}\) possibilities per level and group the levels by a bounded choice of distinguished slot \(x\), paying only another \(\mathcal E\) loss. Exceptional \(D^{O(1)}\) anchors per level cost at most \(L D^{O(1)}Q n\) hits, negligible by (2); similarly \(L D^{O(1)}\) points per anchor are harmless.

We record a consequence of [two crossings, §§2–4](original-two-crossings-real-paired-root.md) for this argument. Suppose each level has an algebraic constraint \(P_H(x,y,z)=0\) of degree \(D^{O(1)}\), and after fixing the anchor \(x\), hits are assigned to at most \(D^{O(1)}\) irreducible space curves of degree \(D^{O(1)}\) on the true ternary surface of score \(K\). Their \((y,z)\)-projections must be nonconstant and lie on the displayed constraint at that anchor. This is also available for an affine four-slot plane by eliminating \(w\). Discard anchors where the projected constraint specializes identically to zero or has the leading-degree exceptions of that proof. Then one may take
\[
 \begin{gathered}
 Nrs\ge T/(\mathcal E R),\qquad Nr\le n^3,\qquad
 n^{\delta/2}/2\le r\le Ln,\qquad s\le n,\\
 B_1=Nr^3/n^4\le\mathcal E,\qquad B_2=Ns^3/Q^2\le\mathcal E.           \tag{3}
 \end{gathered}
\]
Here the \(N\) distinct true \(K\)'s have ternary multiplicity \(\asymp r\) and \(\asymp s\) possible anchors in this level dyad. Each has **one** selected space curve carrying at least \(r/\mathcal E\) true words and occurring on at least \(s/\mathcal E\) actual anchors. Indeed low ternary multiplicities cost at most \(Qn^{1+\delta/2}\). The total available ternary words times their anchor counts is \(\le T/R\); after the dyadic choices a reciprocal-\(\mathcal E\) fraction consists of hits. Distinct space curves intersect in \(D^{O(1)}\) points by Bézout, so the same second-moment packing used there gives the selection directly on space curves. Project each selected curve to its original \((y,z)\)-plane: \(w\) is unique on true points and the irreducible image divides the specialized \(P_H\) on every retained occurrence. The two drawings there give (3). None of these steps uses \(\delta>1/4\); that condition was only used for the final contradiction in the earlier theorem.

In particular,
\[
 B_1B_2=\frac{(Nrs)^3}{N n^4 Q^2}\ge
             \frac{TR}{\mathcal E N n^4}\ge \frac{n^{2+2\delta}}{\mathcal E N}.
                                                                    \tag{4}
\]
A family limited to \(\le Ln^2\) ternary totals therefore costs a power less on this roster, for every \(\delta>0\). This conclusion requires the curve-supported roster, not an arbitrary collection of ternary levels.

## 2. Affine hyperplanes: the direction-separated crossing

For (1) with a four-slot affine equation, pass to a nonzero real or imaginary part. With at most two active coefficients there are at most \(Ln\) true owners at each level: one root fixes a second for the two-term case, then the binary bound applies, and the one-term case uses the ternary bound. Otherwise order the slots so the last three coefficients are all nonzero and group by this ordering. Omit the \(\le Ln^2\) exceptional \(K\)'s specified in §3 by (4), using the plane sections, with their at most three components. If \(K\) is singular the affine ternary equation still defines an irreducible surface: its smooth leading projective plane cubic is irreducible, so no whole plane lies in it. The \((y,z)\)-projection is finite since the equation is monic in \(w\), so projection and (4) are valid also on these exceptional levels.

For the retained \(K\)'s an actual plane section containing power-many true words is a single integral plane cubic. Indeed its rationality follows from three noncollinear points, and §3 excludes rationally defined lines and conics (or any rational divisor of degree one or two). An absolute irreducible component with power-many points must be defined over the rationals by the conjugate intersection bound below. Thus the selected curve determines its entire plane, and determines the projective normal of that plane. Normalize that normal to a canonical primitive integer triple \(d=(d_1,d_2,d_3)\) by the three noncollinear integer points. All \(H\)'s at its retained anchors have this same normal in the last three slots. For fixed \(d\), write the equation in the form
\[
                t=d_1 y+d_2 z+d_3 w=\lambda_H-\eta_H x.
\]
There are \(N_d\) selected vertices \((K,t)\), one per selected ternary level in this class, and \(Q_d\) corresponding levels \(H\); \(\sum N_d=N,\ \sum Q_d\le Q\).

The crucial economy is
\[
                 N_d r^2\le \mathcal E n^3 \quad\text{for every }d. \tag{5}
\]
Indeed, the sum of the squared ternary multiplicities at joint \((K,t)\) for this **fixed** \(d\) is the integral over the two-torus of the three squared moduli of the one-slot sums with phases \(\theta g(u)+\phi d_i u\). Apply Hölder with three equal exponents. Since \(d_i\ne0\), multiplication by \(d_i\) preserves Haar measure. Reflection has no effect on the absolute value, so each required sixth moment is the ordinary joint sixth moment for the positive root set. Prescribing \(u+v+w=s_0\) and \(g(u)+g(v)+g(w)\) prescribes the nonzero product
\[
                   3(u+v)(v+w)(w+u)=s_0^3-u^3-v^3-w^3 .
\]
Its integer factors give at most \(L\) possible triples. This proves (5), with no height cost for the normal.

In the \((K,t)\)-plane for \(d\), draw a label \(K+g((\lambda_H-t)/\eta_H)=H\) if \(\eta_H\ne0\), and the horizontal line \(t=\lambda_H\) otherwise. The \(Ns/\mathcal E\) or more **actual** marks have pair-codegree \(\le L\) within each plane, since two distinct \(K\)'s determine a nonzero anchor-score difference. For any repeated component its marked vertex budget is \(O(\mathcal E n^2/r)\): substitute \((K,t)=(g(y)+g(z)+g(w),d_1y+d_2z+d_3w)\) into the label. This is a nonzero polynomial, by the mixed cubic terms in the nonhorizontal case and trivially in the other. Apply the grid bound and the richness \(r/\mathcal E\). Now [the marked drawing with repetitions](original-two-crossings-real-paired-root.md) and Hölder give
\[
 \begin{split}
    Ns &\le \mathcal E\left(N+Q+\sqrt{N n^2 Q/r}
                                    +\sum_d N_d^{2/3} Q_d^{2/3}\right),\\
    \sum_d N_d^{2/3}Q_d^{2/3}
          &\le (\sum_d N_d^2)^{1/3}Q^{2/3}
           \le \mathcal E (N n^3/r^2)^{1/3}Q^{2/3}.
 \end{split}
\]
The first three terms are negligible as in the second drawing of (3): \(s\ge T/(\mathcal E R n^3)\), \(r/R\le \mathcal E n^{-\delta}\), and \(n^2/(Rs)\le\mathcal E n^{-\delta}\). The last would require
\[
        \mathcal E\ge\frac{N^2s^3r^2}{n^3 Q^2}
                  \ge\frac{R^2s}{\mathcal E n^3}
                  \ge\frac{T^2}{\mathcal E n^{10}}.
\]
This is impossible for sufficiently small \(c\). This establishes the separate all-excess affine conclusion. In particular the proof did **not** assume that fixing one root turns an affine relation with four active raw coefficients into a two-root parallel-line test.

## 3. The rational ternary cut, including nonpure cubics

Write \(S_K\) for the projective ternary surface
\[
             y^3+z^3+w^3+\kappa t^2(y+z+w)=Kt^3 .
\]
We may exclude finitely many fixed levels and \(K\in g(\mathbb Z)\) in (4). Indeed if \(g(y)+g(z)+g(w)=g(D_0)\) on a retained word, then \(g(D_0)-g(w)=g(y)+g(z)\ne0\), so fixing \(y,z\) gives at most \(L\) pairs \((D_0,w)\) by the difference factor, also for signed roots. All these integers have polynomial height.

At all other levels the surface is smooth and
\[
 \operatorname{Pic}(S_{K,\overline{\mathbb Q}})^
 {\operatorname{Gal}(\overline{\mathbb Q}/\mathbb Q)}=\mathbb Z H_0,
                    \qquad H_0=\mathcal O_{S_K}(1).                    \tag{6}
\]
Here \(H_0\) denotes the hyperplane class, not a true four-score. For \(\kappa=0\) and \(K\ne0\) not a cube, the cubic rotation of \(K^{1/3}\) over \(\mathbb Q(\zeta_3)\) permutes all 27 lines in triples \(\{y+\zeta_3^a z=0,\ w=\zeta_3^b K^{1/3}t\}_{b=0,1,2}\) and their coordinate permutations. Each triple sums to \(H_0\). Since the line classes span the geometric Picard space this proves (6) over the rationals; integrality is discussed below. The standard blowup and line description is recalled in [Debarre, Chapter 3](https://perso.imj-prg.fr/wp-content/uploads/debarre-pub/CIMPA2014.pdf#page=20).

For \(\kappa\ne0\), here is the arithmetic check for using the *specialized*, not only generic,
line action in
[H. Uppal, Integral points on symmetric affine cubic surfaces](https://link.springer.com/article/10.1007/s00229-023-01498-z),
Propositions 5.6 and 5.11 and Remark 5.14. In that paper put
\(a=\kappa,b=0,n=K\). Outside its displayed exceptional denominator, the field
of definition of the 27 lines is the compositum of the splitting fields of
\[
 F_1(U)=U^3+\kappa U-K,\qquad
 F_2(U)=U^3-12\kappa U^2+36\kappa^2U+27K^2+4\kappa^3.
\]
The first is irreducible exactly when \(K\notin g(\mathbb Z)\): a rational
root of this monic integer cubic is integral. The second can be reducible for
only finitely many \(K\). A rational root is integral, and shifting it by
\(4\kappa\) gives the affine curve
\[
 V^3-12\kappa^2V+20\kappa^3=-27K^2.
\]
Its cubic in \(V\) has discriminant \(-3888\kappa^6\ne0\), so it gives a
genus-one curve with only finitely many integer points by Siegel's theorem
(also the paper's §6.2).

The discriminants are \(-\bigl(4\kappa^3+27K^2\bigr)\) and
\(-243(4\kappa^3+27K^2)(4\kappa^3+3K^2)\), hence both are negative outside a
finite set. Their ratio is \(81((3K)^2+12\kappa^3)\). If it is a rational
square, the integer \((3K)^2+12\kappa^3\) is an integer square, so a
factorization of the fixed nonzero integer \(12\kappa^3\) gives only finitely
many possibilities. Thus both splitting fields have group \(S_3\), their
quadratic subfields differ, and the intersection of the splitting fields
is trivial: any nontrivial common quotient of these two \(S_3\) groups is
\(C_2\) or \(S_3\), in either case giving the same quadratic subfield.
There are also only finitely many singular \(K\), since there are no
singularities at \(t=0\), and the affine gradient forces
\(3y^2=3z^2=3w^2=-\kappa\). These are only fixed finite exclusions.

The cited Remark 5.14 gives orbit type \([3,3,3,18]\) when the line field
has group \(S_3\times S_3\): specialization embeds the action into the
generic line action, the group orders agree, and the generic orbit type is
computed there by subgroup enumeration and one Magma specialization.
Each of the three size-three orbits is a hyperplane section as a divisor
(for example \(y+z=0\)), and has class \(H_0\). The total of all 27 geometric
line classes is \(9H_0\): in the blowup basis \(B,E_1,\ldots,E_6\) sum
\(E_i\), \(B-E_i-E_j\) and \(2B-\sum_{j\ne i}E_j\). The size-eighteen
orbit therefore has sum \(6H_0\). The lines generate the rational Picard
space, and averaging over the finite line action leaves only the span of
\(H_0\). Finally \(H_0\) is primitive in the free integral Picard lattice
since it intersects a geometric line in 1. This proves (6). A curve of
class \(H_0\) is the cut of a plane, by the hypersurface restriction
sequence for \(\mathcal O_{\mathbf P^3}(1)\). The same reasoning shows
the first remaining class, degree six, is a quadric section (use
\(\mathcal O_{\mathbf P^3}(2)\)).

In particular any rationally defined geometrically integral curve on these surfaces has degree divisible by three, and degree three forces a plane section. A geometric curve of degree \(D^{O(1)}\) with power-many points as in (3) is automatically rationally defined: otherwise some automorphism of \(\mathbb C\) fixing \(\mathbb Q\) would move it, so its rational points are on the intersection with its distinct conjugate, of size \(D^{O(1)}\). This argument applies even to initial complex polynomials of unrestricted coefficient height: use a normalized defining ideal basis, or its Chow point, and the fixed field \(\mathbb Q\).

### The singular plane sections

A rational irreducible singular plane cubic with more than nine actual points has a polynomial-height model. Three noncollinear points give its plane, and in two independent affine coordinates the points determine the cubic up to scaling by Bézout, hence by bounded-size integer linear algebra its coefficients have polynomial height. The unique geometric singularity is rational, of polynomial height: eliminate between two general combinations of the projective partials with no common curve and use the rational-root bound in an affine patch. All linear coordinate changes below may likewise use rational numbers of polynomial height. Move the singularity to \((0:0:1)\), giving a plane model \(tQ_2(u,v)+Q_3(u,v)=0\) with coprime homogeneous forms. The normalization map \([u:v]\mapsto[uQ_2:vQ_2:-Q_3]\), returned to the original coordinates, gives four integral binary cubics \([G_0:G_1:G_2:G_3]\) with no common projective zero, with \(G_0\) the original affine-chart denominator. Apart from the singularity each true point yields a primitive pair \((u,v)\) of polynomial height, by projection from that singularity.

Take two bounded integral combinations of the \(G_i\) with nonzero homogeneous resultant \(R_0\) (choose the second avoiding all roots of the first). For an actual integral point \(G_0(u,v)\mid G_i(u,v)\) for all \(i\), hence \(G_0(u,v)\mid R_0\) by the resultant identities for \(R_0u^j,R_0v^j\) and primitivity. This leaves \(L\) nonzero denominator values. If \(G_0\) has at least two distinct geometric roots, each such value has at most \(L\) relevant primitive representations. In the reducible case a rational linear factor takes a divisor value and the remaining nonparallel factor is nonconstant on that affine line. For the irreducible case let \(a_0\) be the leading coefficient of \(G_0(X,1)\) and \(\lambda\) a root. In the cubic field the algebraic integer \(a_0(u-\lambda v)\) has norm \(a_0^2G_0(u,v)\). There are \(L\) possible principal ideals, by factoring the integer norm into prime ideals. All conjugates of our generators and their reciprocals are polynomially bounded, by the coefficient heights and nonzero integral norm. Generators of one ideal differ by units; their log-absolute-embedding vectors lie in an \(O(\log M)\) box and are uniformly separated except for bounded torsion. Indeed algebraic integer units of degree at most three with all conjugates bounded by 2 form a finite set by their coefficients, and a unit with all conjugates of modulus 1 is torsion by applying the same finiteness to its powers. This gives only a logarithmic power of possibilities per ideal, uniformly in the field. The encoding in the cubic field is injective.

If \(G_0\) has a single geometric root, the line of the plane at infinity cuts the Fermat cubic at a rational flex with multiplicity three. The Hessian is proportional to \(yzw\); up to permutation this point is \([1:-1:0]\). Thus the affine plane is \(y+z=h\), where the actual signed roots never give \(h=0\) after the deletions. The section is smooth at infinity since its plane is not the tangent plane \(y+z=0\) of \(S_K\) there. Its affine singularity must satisfy \(y=z=h/2,\ 3w^2+\kappa=0\). Thus \(K=2g(h/2)+g(w)\) at that singularity. As \(h\) is the sum of two actual signed roots, this case involves at most \(O(n^2)\) different \(K\)'s across all planes and levels. It is disposed of by (4), with no sign restriction.

All remaining rich components are therefore smooth plane cubics or have degree at least six. For an integral space curve of degree \(d\) the affine [Binyamini–Cluckers–Novikov bound, Theorem 2, (27)](https://arxiv.org/html/2302.04209v2#Thmtheorem2) is \(O(d^2M^{1/d}\log^{O(1)} M)\) for the indicated integer coordinates, harmlessly rescaling the box by \(O_f(1)\).

## 4. Four generic planar-pencil classification

Work in characteristic zero on one irreducible surface \(W\subset\{g(x)+g(y)+g(z)+g(w)=H\}\), with all coordinate functions nonconstant. Assume every coordinate pencil has as geometric generic connected fibres **smooth plane cubics**. For coordinate \(i\), let \(B_i\) be the smooth projective curve of the algebraic closure of \(\mathbb C(x_i)\) in \(\mathbb C(W)\), so the projection factors rationally as \(W\dashrightarrow B_i\to\mathbb P^1\). The finite degree \(b_i\) of the second arrow counts the generic plane components. Pick any algebraically independent pair, call it \(x,y\); some pair exists since the four coordinates generate a field of transcendence degree two.

The map \(W\dashrightarrow B_x\times B_y\) is dominant. For generic \(x,y\) and a branch on each base, the two planes intersect the fixed-\((x,y)\) affine \((z,w)\)-plane in two lines. Neither constraint is vacuous: a plane with coefficients only in the other pinned coordinate would make that coordinate algebraically dependent, and the cubic is not a line. If those lines are generally distinct, their unique intersection makes the dominant map degree one. Therefore \(W\) is birational to \(B_x\times B_y\), and both bases have genus one, since the two fixed-base generic fibres are the stated smooth elliptic cubics.

On the resulting abelian surface every other coordinate fibration has its generic connected fibres translates of an elliptic subgroup: a smooth projective elliptic curve mapping nonconstantly to an abelian surface maps by a translated homomorphism, so its image is such a translate. The closures of general fibres are algebraically equivalent (take the graph closure over the base and restrict to a flat open set); each has self-intersection zero since another translate of the same subgroup is disjoint from it. Translates of distinct elliptic subgroups have strictly positive intersection, so the direction is fixed. The associated coordinate function thus factors through the elliptic quotient by that subgroup. The same holds for \(x,y\). A pole of any coordinate on this abelian surface is an entire translate of its subgroup, and a pole in its cubic score in \(g(x)+g(y)+g(z)+g(w)=H\) must be matched by another coordinate with the same subgroup direction. Since \(x,y\) are independent, the four coordinates partition into two pairs of directions. The sum of scores in each pair is constant, by independence of the two quotient functions. At actual retained points these constants are nonzero integers by the no-repeat deletion. The two binary sum bounds give only \(L\) such points on this surface. The identities extend from the generic chart to all affine points by polynomial vanishing.

Otherwise suppose every algebraically independent pair has coincident generic residual lines. For \(x,y\) independent this first implies \(b_x=b_y=1\): fix a generic \(y\) and two putative distinct \(y\)-branches. For a generic \(x\) the plane on any chosen \(x\)-branch has, by dominance on the product, the same \((z,w)\)-line as each of those two planes. Varying \(x\) then makes those two \(y\)-branch planes equal, a contradiction since a plane section cannot contain two distinct integral cubics. Reverse for \(b_x\). The two planes' common residual normal is simultaneously a rational function of \(x\) and of \(y\), hence constant; their intercept is simultaneously affine in \(x\) and affine in \(y\). Thus on \(W\)
\[
                  b z+c w=\alpha xy+\beta x+\gamma y+\lambda,\quad
                              (b,c)\ne(0,0).                              \tag{7}
\]
For example, the intercept identity \(d(x)-a(x)y=D(y)-A(y)x\) in independent \(x,y\) proves the bilinear expression by separately taking two distinct scalars for each variable. If \(x,z\) are dependent, at fixed general \(x\) the irreducible plane cubic has constant \(z\); (7) then cannot be a further line in \(y,w\). It follows that \(c=0\) and \(\alpha=\gamma=0\). If \(x,z\) are independent apply the same residual-line argument to that pair, giving \(B y+C w=G'(x,z)\) with \(G'\) bilinear. If \(c\ne0\), eliminate \(w\) using (7). A line in \(y,z\) for fixed \(x\) cannot contain the planar cubic (the projection eliminating \(w\) is an affine linear isomorphism), so the resulting line vanishes identically. In particular \(C\ne0\) and its \(y\)-coefficient forces \(\alpha=0\). If \(c=0\) and \(\alpha\ne0\), (7) expresses \(z\) as an affine function of \(y\) with nonzero slope \((\alpha x+\gamma)/b\). At fixed \(x\), \(C\ne0\) would impose a line in \(y,w\), impossible. For \(C=0\), the \(z\)-coefficient of \(G'\) must be \(B b/(\alpha x+\gamma)\), which cannot be affine in \(x\). Therefore \(\alpha=0\) here too.

The coincident-line alternative is thus a genuine global affine row in four **raw** coordinates, paid by §2 (including the four-nonzero proof). The classification uses no false implication from sharing a single marked point to sharing a true plane.

## 5. From actual sections to the four generic pencils

Start now with the arbitrary polynomial of (1). The affine four-score hypersurface is irreducible, since its top cubic is smooth in projective three-space. No nonzero polynomial on just three slots vanishes identically on it, by monicity in the omitted slot. Its intersection with the chosen polynomial therefore has only surface components, of total degree \(O(D)\) (or is empty). Dominant hit stock lets us select a single irreducible geometric surface \(W_H\) per level. If a projected defining equation has complex coefficients, take its product with its conjugate when entering the real drawings. A constant coordinate on \(W_H\) costs \(Ln\) words for that level, harmless by (2). We use **the same** \(W_H\) when discussing all four pencils, not separate selections after each head.

We explain why, outside polynomially many exceptional anchors, finding just one smooth plane cubic in the actual fibre for one head implies that *all* geometric generic components for that head are smooth plane cubics. Take a generic real linear projection of the other three coordinates onto two coordinates \((Y,Z)\). At any fixed specified anchor this can preserve the degree and be birational on each individual curve component, keeping distinct components distinct. Indeed take the projection direction off the cubic at infinity. For each pair of components (also for the same component with the diagonal omitted), the direction map on pairs of different affine points has domain dimension at most two and target the projective plane; its generic fibre is finite or empty. This gives the asserted properties by the degree formula for projection from a point outside a projective curve. Make this choice simultaneously for the finitely many actual anchors and the geometric generic fibre over \(\overline{\mathbb C(x)}\), avoiding also any direction in the planes of the actual plane cubics. A finite family of proper algebraic exclusions, even over this extension, cannot exhaust the real directions.

The image closure of \(W_H\) in \((x,Y,Z)\) is an irreducible surface defined by one polynomial \(F\) of degree \(d=O(D)\). Indeed a generic projection here has finite fibres, and linear projection does not increase degree. Over \(\mathbb C(x)\), \(F\) is irreducible by primitivity; its distinct absolute factors form one Galois orbit. They are exactly the geometric generic image components. After one further generic change in \((Y,Z)\), the leading coefficient \(a(x)\) in \(Y\) is independent of \(Z\), and the degree in \(Y\) is the total degree in \(Y,Z\). Normalize \(F/a(x)\) and all its absolute factors to be monic in \(Y\).

Here are explicit polynomial-complexity specialization details. Each monic absolute factor has coefficient field of degree at most \(d\) over \(\mathbb C(x)\), since its distinct conjugates are among those factors. On the smooth projective curve of this field all its coefficients have a **common** pole divisor of degree \(O(d^2)\): at any place the nonarchimedean Gauss norm is multiplicative, and every monic factor has norm at least one. Thus each is bounded by the norm of \(F/a\), whose coefficients on the base have common pole divisor bounded by the zeros of \(a\) and \(d[\infty]\); pull this back to the field curve. For an absolute factor of degree \(j\ge2\), one [Ruppert–Noether form, Theorem 1](https://arxiv.org/pdf/0906.2925) of degree at most \(j^2-1\) is nonzero on its coefficients (apply over an algebraic closure in characteristic zero). This value has pole divisor of degree \(O(d^4)\), hence at most \(O(d^4)\) zero places. Remove their base values for each factor and the zeros of \(a\). Linear factors need no form. These are \(O(d^5)\) exceptions. At any other anchor specialize the entire normalized product at one place of a common splitting field, so the factors all remain absolutely irreducible of the same degrees. The degree of this common field does not enter the exception count. No assertion that different factors stay distinct is needed.

Consequently a smooth plane cubic present at any retained anchor projects to a smooth plane cubic that is an entire specialized factor. The degree-three discriminant of that factor was therefore generically nonzero; the single Galois orbit shows that every generic projected component is a smooth cubic. Birationality and degree preservation give genus one and degree three for every generic space curve. Such a curve is planar: on the genus-one normalization a line bundle of degree three has only three independent sections by Riemann–Roch. Its plane cubic model is necessarily smooth. This proves the implication.

## 6. Final count and range

If all four pencils are as in §4, that section pays \(W_H\) either by its two constant binary sums or by the all-excess affine result of §2. Partition all remaining levels by **one** head whose geometric generic components fail the conclusion of §5. At any nonexceptional anchor for this head there is no smooth plane cubic among the actual components. Each fibre with true hits is one-dimensional with total degree \(O(D)\), by the proper hyperplane cut on \(W_H\). For the count (3) project again, this time to the **original** \((x,y,z)\). The omitted \(w\) is integral over those coordinates by its monic equation, so projection is finite, and the image is a surface of degree \(O(D)\). Every fibre curve projects to a curve. This is not the auxiliary generic projection from §5.

Apply (3). Formula (4) and §3 remove the exceptional ternary levels, including the single-place singular alternative. The other singular cubics have only \(L\) points each. Thus the rich \(C_K\)'s remaining must have degree at least six, and (27) in the cited curve theorem gives \(r\le\mathcal E M^{1/6}\). But
\[
 B_2=\frac{N s^3}{Q^2}
   \ge\frac{T R}{\mathcal E r n^6}
   \ge\frac{T^2}{\mathcal E r n^{10}}
   \ge\frac{n^{2\delta-C_0/6}}{\mathcal E},
\]
since \(Ns\ge T/(\mathcal E R r)\) and \(s\ge T/(\mathcal E R n^3)\). This contradicts (3) for sufficiently small fixed \(c\), proving (1).

Consequently the three-slot marked bound, auxiliary-prime smoothness and triple true swap reading results of [the partition and Jacobian proof, §§3–6](original-three-slot-marked-boundary-and-jacobian.md) hold also here: keep \(0<\beta<1+\delta\) and use any \(0<\rho\le\min(c,1+\delta-\beta,1)\) in their degree and prime scales. The reading conclusion uses the four-positive orientation as there. The auxiliary prime is not the old matched prime.

A first remaining test at critical height and \(1/9<\delta\le1/6\): an anchor with only rich components of degree at least nine is paid by the same last inequality with \(1/9\) in place of \(1/6\). Can one rule out enough true degree-six components (quadric sections by (6)) when *the same surface* must work in four pencils? This is not just a count on all cubic surfaces. Even a positive answer here would still require a supply argument or a different global bound.

**Provenance and validation.** Integrated from the [four-pencil working branch](https://github.com/Su-long-ai/math/blob/58fd932ba48912e03a7f3130f02975d23044c1b0/notes/support-astra63-four-pencils-sixth-excess.md) and [nonpure Picard calculation](https://github.com/Su-long-ai/math/blob/12f5847f7727c3aa9b122e378cd7610118324bf4/checkpoints/original-nonpure-picard-and-four-pencils.md), adding the signed transfer and avoiding an unsupported deletion for four active raw coefficients in an earlier draft. The [exact regression](../experiments/original_four_pencils.py) includes genuine signed words, joint sixth moments, a singular normalization and both pencil alternatives. It illustrates identities; it does not prove the Galois, geometric or asymptotic assertions.