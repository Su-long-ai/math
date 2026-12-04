# Fixed quadratic signs of a literal pure-cubic denominator: Mellin blocks of norm \(O(p^{5/4})\)

This result concerns one **literal** horizontal \(D\) factor, not a substitute in which its additive unary center was dropped. It gives a new fixed-character component of [the old-prime sign-pattern theorem](https://github.com/Su-long-ai/math/blob/938b00cf35c69563b201de8db28c20268da31820/notes/original-small-state-statistical-conductor-boundary.md) for pure cubes on sufficiently wide original bins. It does not prove a fixed-character bound for the coupled product of the two \(D\)'s, for \(U N/D\), or for the full scalar eighth moment. The argument below is uniform in the radial Mellin characters; it uses neither averaging the old quadratic character nor choosing the auxiliary state's small prime as the conductor.

Let \(p\) be odd and sufficiently large, \(\chi\) its quadratic character extended by zero, \(Q(x,y)=x^2+xy+y^2\), and
\[
 D(x,y;u,v)=(u-x)Q(v,y)-(v-y)Q(u,x).
\]
Let \(S_p\subset\mathbb F_p\setminus\{0,1\}\) exclude a bounded number of explicitly defined bad ratios below. On the actual field chord domain \(x,y\ne0,\ y/x\in S_p\), with counting \(\ell^2\) on both shores, we prove
\[
                  \big\|(\chi(D(x,y;u,v)))\big\|_{2\to2}\ll p^{5/4}.       \tag{1}
\]
A complete domain without the stated ratios excluded is not needed. This estimate is for the pure form and does not automatically extend to a fixed nonzero linear coefficient.

## 1. The exact Mellin blocks and discriminant conditions

Put \(x=b,y=bz,u=bh,v=bhw\), and write
\[
 \begin{split}
 P_{z,w}(h)&=D(1,z;h,hw)\\
 &=w(w-1)h^3-(1+w)(w-z)h^2-(1+z)(w-z)h-z(z-1).
 \end{split}                                                               \tag{2}
\]
Homogeneity gives \(D(b,bz;bh,bhw)=b^3P_{z,w}(h)\). The multiplicative Mellin subspace on which a vector has radial factor \(\psi(u)\) maps to the radial character \(\psi\chi\); on the ratio variable, its matrix is
\[
                   B_\psi(z,w)=\sum_{h\ne0}\psi(h)\chi(P_{z,w}(h)).          \tag{3}
\]
The factors \(1/\sqrt{p-1}\) of the unitary Mellin bases cancel. Distinct input characters still map to distinct output characters. Thus the operator norm is the maximum of the block norms.

Let \(\Delta(z,w)=\operatorname{disc}_h P_{z,w}\). It has degree at most six in each variable. Its exact specializations at \(z=2,3\), in ascending powers of \(w\), are
\[
 (208,1392,-2964,1820,-327,-30,1),\qquad
 (1944,12960,-18468,6840,-516,-192,-8).
\]
Modulo 101 the first is squarefree of degree six, is nonzero at \(w=0,1\), and is coprime to the second. This exact certificate proves two assertions over all but finitely many primes. First, outside a bounded set of \(z\), \(\Delta(z,\cdot)\) has degree six and six simple roots, none \(0,1\). Second, there is no constant \(w_*\) over the algebraic closure with \(\Delta(z,w_*)\equiv0\) as a polynomial in \(z\); otherwise the two displayed specializations would have a common root. Hence for each retained \(z\), only \(O(1)\) ratios \(z'\) can share a finite discriminant root with it. Also remove \(z\) with \(1+6z-3z^2=0\), needed at infinity in section 2. These and \(z=0,1\) define the excluded set. Degree and primeness are the only dependencies.

For retained ratios \(z,w\), even at a simple zero of \(\Delta(z,w)\), one has \(|B_\psi(z,w)|\ll\sqrt p\) uniformly. Indeed \(w\ne0,1\), the polynomial still has degree three and nonzero constant; a simple discriminant zero has one double root and one different simple root. In every case the integrand in (3) has a nontrivial quadratic Kummer factor at at least one finite nonzero root, so the one-variable curve estimate, with bounded number of punctures, applies independently of the order of \(\psi\).

## 2. The radial cohomology and the three exact boundary spectra

Fix a retained \(z\) and first suppose \(\psi\notin\{1,\chi\}\). Let \(\mathcal F_{z,\psi}\) be the radial \(R^1_!\) of the Kummer sheaf \(\mathcal L_\psi(h)\otimes\mathcal L_\chi(P_{z,w}(h))\) over the \(w\)-line away from \(0,1,\infty\) and the six discriminant points. The radial punctures \(0,\infty\) and the three distinct cubic roots all have nontrivial characters: \(\psi,\psi^{-1}\chi,\chi,\chi,\chi\). Thus \(H^1_c=H^1\) on a fibre, it has rank three, and it is the appropriate eigenspace in \(H^1\) of the smooth proper cyclic Kummer cover. This proves purity of weight one and geometric semisimplicity; see [Deligne, Weil II, 3.3.9 and 3.4.9](https://publications.ias.edu/sites/default/files/Number40.pdf). The trace in the smooth range is minus (3).

Here are the full tame inertia spectra (notations \(\psi\) on inertia refer to the same fixed Kummer convention as in \(\mathcal L_\psi\)):
\[
 \begin{array}{c|ccc}
  w=0 & 1&1&\psi^{-1}\\
  w=1 & 1&1&\psi^{-1}\\
  w=\infty &1&\psi&\psi .
 \end{array}                                                               \tag{4}
\]
These three actions are semisimple for the present \(\psi\). To verify this algebraically, at \(w=w_0=0,1\) put \(t=w-w_0\). One moving root tends simply to infinity. In the blowup chart \(h=H/t\), \(t^2 P\) reduces to
\[
           (2w_0-1)H^3-(1+w_0)(w_0-z)H^2 .
\]
Its one nonzero root is simple. The other two roots stay finite, distinct and nonzero because the binary cubic discriminant at \(w_0\) is nonzero. On the main component the sheaf has scalar inertia \(1\). On the exceptional component the \(t^{-2}\) factor of \(P\) is a square and \(\psi(H/t)\) contributes scalar \(\psi^{-1}\). The node has nontrivial radial character \(\psi^{-1}\) on the main side and inverse on the other side. Main and exceptional components have respectively four and three nontrivial radial punctures, counting the node, and thus dimensions two and one.

At \(w=\infty\), put \(t=1/w\). In the inner chart \(h=tH\), \(P\) has reduction
\[
                  -H^2-(1+z)H-z(z-1).
\]
The two roots are nonzero and distinct by the exclusion above. The remaining root stays at \(h=1\), as the outer chart \(t^2P\) has reduction \(h^2(h-1)\). Inner inertia is scalar \(\psi\), outer inertia scalar \(1\) because the corresponding \(t^{-2}\) factor is again a square. The cluster node has nontrivial radial character \(\psi\) on the outer side and inverse on the inner side. The dimensions are one outside and two inside.

For clarity, the use of semistable curve cohomology in this calculation is the following local property, not a topological generation claim in positive characteristic. Separate the clustered marked sections by the single indicated blowup. On this model a tame cyclic Kummer cover, after adjoining a base root of order divisible by the cover degree, is the normalization of a normal-crossings Kummer model. Near a node the local model is a cover of \(XY=t\) by a root of a unit times \(X^aY^b\). After the base change \(t=s^N\), a local unit has an \(N\)-th root on the strict henselization and the node equation normalizes, with \(d=\gcd(N,a-b)\), to \(X=U^{N/d},\ Y=V^{N/d},\ UV=s^d\) in each branch (up to units). Thus the resulting chains in a regular semistable resolution are rational; the stabilizer of an edge has order \(N/d\), the cluster radial inertia. In the standard nearby-cycle description of \(H^1\) for a semistable curve, the terms other than the \(H^1\)'s of normalized components come from the component/edge graph and its Tate dual. The edge representation is a permutation representation on the points above the node, whose stabilizer contains the cyclic radial inertia there. Its relevant character eigenspace is zero if the radial character at that node is nontrivial; the rational resolving chains do not change this eigenspace of the graph. Hence the \(H^1\) here is the direct sum of component \(H^1\)'s with the scalar inertias read from their two Kummer formulas; in particular no further unipotent block occurs in (4). This is the semistable nearby-cycle calculation of [SGA 7, Exposé I §§3 and 5](https://grothendiecksga.com/read/sga7/fr/1-5.html) applied in the stated Kummer charts. At a simple finite discriminant point the colliding pair separates after a quadratic tame base change and one blowup. The same Kummer semistable model gives tameness, even though that node can have trivial local character and its unipotent contribution need not vanish. Thus all conductors in this argument are bounded independently of the order of \(\psi\).

## 3. Common constituents at disjoint branch loci, including the possible rank-one twists

For two retained \(z,z'\) with disjoint finite discriminant root sets, a common geometric irreducible constituent of \(\mathcal F_{z,\psi}\) and \(\mathcal F_{z',\psi}\) is unramified at all finite discriminant points of either. It is a tame system on the thrice punctured \(w\)-line. At every remaining puncture its local eigenvalues are a sub-multiset of (4).

Here the rigidity index of a geometrically irreducible tame rank \(r\) local system on that line is at most two, by duality and \(H^0(\operatorname{End})=\mathbb Q_\ell\). Its Euler–Poincaré expression is \(-r^2\) plus the three inertia centralizer dimensions; see, for example, the local formula in [Jakob, Proposition 2.4](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/blms.12881). Rank three is impossible: all three centralizers have dimension five. In rank two, a scalar local monodromy at any puncture gives index at least four. If both \(0,1\) are nonscalar their determinants are both \(\psi^{-1}\). The determinant is a **rank-one tame character**, so its three exponents must add to zero. As \(\psi\) has order at least three, the determinant at infinity must be \(\psi^2\), not \(1\) or \(\psi\). Its local monodromy is then scalar by the semisimplicity of (4), again impossible. This proof does not presume topological generators for a positive-characteristic fundamental group. In rank one the only possibilities are
\[
                         1,\qquad \mathcal L_\psi(w)^{-1},\qquad
                                      \mathcal L_\psi(w-1)^{-1}.            \tag{5}
\]
Here a tame rank-one character with prescribed inertias on the three punctures has the displayed Kummer form uniquely over the algebraic closure, since \(\mathbb P^1\) has no nontrivial unramified rank-one local system.

We now exclude (5) from \(\mathcal F_{z,\psi}\) individually, without claiming that every other constituent is irreducible. Twisting by the inverse of one of (5) replaces the radial factor \(\psi(h)\) by \(\psi(L(u,v))\) on the true affine target plane \((u,v)=(h,hw)\), for one of the three linear forms
\[
                        L(u,v)=u,\quad v,\quad v-u .
\]
Let \(X=\mathbb A^2\setminus\{D(1,z;u,v)L(u,v)=0\}\) and \(\mathcal L=\mathcal L_\chi(D)\otimes\mathcal L_\psi(L)\). The projection to \(L\) has a quadratic \(D\) in its transverse coordinate with respective leading coefficient
\[
                        u-1,\qquad -(v-z),\qquad (v-u)-2(1-z).
\]
In each case it is an affine function of \(L\) with a nonzero simple root. The quadratic is generically separable: otherwise \(D\) would have a repeated geometric component. Such a component would give a multiple root on the generic radial line by (2), unless that component were an entire radial line, impossible because \(D(1,z;0,0)=-z(z-1)\ne0\). The generic \(R^1_!\) along \(L\) of the quadratic Kummer factor is the rank-one character of its leading coefficient. One can see this directly from the anti-invariant part of the two points at infinity on the smooth projective double cover of the generic quadratic: it is a conic, so there is no \(H^1\) of the projective curve or anti-invariant \(H^0\) at the two ramification points. Twisting by \(\psi(L)\) or \(\psi^{-1}(L)\) leaves this generic \(R^1_!\) nontrivial, at its nonzero leading-coefficient root. The generic \(R^2_!\) is zero and any special \(R^2_!\) is supported at finitely many \(L\)'s. By the compactly supported Leray spectral sequence for the \(L\)-projection, \(H_c^3(X,\mathcal L^\vee)=0\): the only terms potentially contributing are \(H_c^2\) of the nontrivial generic rank-one sheaf (zero by duality) and \(H_c^1\) of punctual \(R^2_!\) (zero). Therefore \(H^1(X,\mathcal L)=0\).

The actual smooth radial family after the twist is obtained by deleting finitely many radial lines from \(X\) and projecting to slope. The removed pieces are disjoint smooth divisors in \(X\), since their common origin was already removed by \(L\ne0\). On every deleted radial line that is not already outside \(X\), the restriction of \(\mathcal L\) has nontrivial inertia \(\psi\) at the missing radial origin: \(D(1,z;0,0)\) is a unit and \(L\) is a nonzero scalar times the radial coordinate. Thus \(H^0\) of every such restriction is zero. Gysin shows that the smooth radial open still has zero \(H^1\) with these coefficients. On its fibres the radial \(R^0\) is zero and \(R^1_!=R^1_*\) as above; Leray identifies its \(H^1\) with global invariant sections of the twisted \(\mathcal F_{z,\psi}\). There are none, excluding (5) by semisimplicity.

For the two omitted radial characters \(\psi=1,\chi\), (3) is respectively the trace of the elliptic \(H^1\) of \(Y^2=P_{z,w}(h)\) or \(Y^2=hP_{z,w}(h)\), up to an overall minus sign and an \(O(1)\) boundary correction from \(h=0\) or infinity. At any of the six simple finite discriminant points the family has a nodal multiplicative degeneration, since a single double root forms away from \(0,\infty\) while the other roots stay distinct. Thus its pure, geometrically semisimple rank-two local system has a nontrivial unipotent Picard–Lefschetz action there, which precludes splitting geometrically into rank-one systems. (Equivalently one can use its nonconstant \(j\) and [the Igusa theorem as proved by Bandini–Longhi–Vigni, Theorems 1.3–1.4](https://arxiv.org/pdf/0804.1425).) The rank-two systems from ratios with disjoint branch sets are consequently nonisomorphic. The bounded correction per entry contributes at most \(O(p)\) to the final block operator norm.

## 4. Gram bound and original physical use

For a good pair \(z,z'\) with no common finite discriminant root, the weight-zero normalized tensor of the radial systems has zero geometric invariants by section 3. Its \(H_c^2\) vanishes, its conductor and \(H_c^1\) dimension are bounded by the tame Euler–Poincaré formula, and the trace formula with [Weil II, 3.3.1/3.3.4](https://publications.ias.edu/sites/default/files/Number40.pdf) gives \(O(\sqrt p)\) for the normalized covariance sum. Undoing the normalization means precisely
\[
                 \left|\sum_{w\in S_p}B_\psi(z,w)
                          \overline{B_\psi(z',w)}\right|\ll p^{3/2}.
\]
Indeed for weight-one eigenvalues complex conjugation is \(p\) times the inverse eigenvalue, and the omitted \(O(1)\) \(w\)'s for this pair, including the common bounded ratio exclusions \(S_p^c\), cost only \(O(p)\) by the entry bound. Exceptional \(z'\) per \(z\) are \(O(1)\) by section 1 and cost \(O(p^2)\) each. In the two elliptic cases apply this to the pure trace matrices first and then add their \(O(p)\) correction. Thus the absolute row sum of the Gram matrix is \(O(p^{5/2})\), uniformly in \(\psi\). Taking the square root and using (3) proves (1).

On an actual old \((p,t)\) roster, any full pure chord in one port has at most \(L=M^{o(1)}\) copies: its true complementary score is nonzero and \(t\) fixes it exactly. Old raw injection maps each native chord to at most one actual chord. Pulling (1) back by this actual incidence matrix costs at most \(L\), never a free copy of a lower unknown chord. The \(O(1)\) forbidden old ratio states cost \(Ln\) real rows per \((p,t)\): choose a real head, read the mate by the raw-injective map, then lift the complementary score at divisor cost.

On any retained positive auxiliary bin with \(b\) dyadically comparable true rows, an auxiliary-state test of rank \(R\) and arbitrary independent full-row gauges give relative error
\[
                           \ll L p^{5/4}\sqrt R/b .
\]
This is Schatten duality against (1), not a claim that arbitrary physical Schur masks preserve its spectral norm. In particular a one-key \(q\)-state test has \(R\le q^2\). Any fixed simple pattern of old D-signs, at most one chosen port factor on each edge, may be spliced into positive tests on the unchanged auxiliary states by expanding the indicators as in [the old head-pattern argument](https://github.com/Su-long-ai/math/blob/938b00cf35c69563b201de8db28c20268da31820/notes/original-small-state-statistical-conductor-boundary.md). D-zero cases are \(O(Ln/b)\) relative per edge: fix the true source chord and an actual target head; \(D\) is a quadratic in the native target mate with nonzero leading coefficient unless the target head equals the source head, in which case it is a nonzero linear polynomial because the source head is a unit and \(p>3\). The target mate and the other true score are decoded as above. Further arbitrary old pair exclusions must be paid by their actual erased mass.

If \(b\gg U n^{-\varepsilon}/Q\), \(p\asymp n^{1+\beta}\), \(Q=n^\sigma\), and \(U\ge n^{1+\delta-o(1)}\), the relative bound is power-small when \((5/4)(1+\beta)+2\sigma+\varepsilon<1+\delta\). This thus reaches sufficiently wide dyads, including a choice of small \(\beta,\sigma\) for \(\delta>1/4\). It does not give a typical or prescribed lower of the full coupled old \(V\). Multiplying by the second unknown denominator or by the other factors on the **same edge** would require a new bound and is not part of the sign-pattern conclusion.

[Exact algebraic regression](../experiments/support-pure-denominator-quadratic-mellin.js) checks the discriminant certificate modulo 101 and 2,197 physical-coordinate, quadratic-leading and local boundary identities. The regression does not serve as a monodromy proof.


## 5. The same bound after adding the literal head-score factor to this one port

For pure cubes set \(U(x;u)=u^3-x^3\). The bound (1) also holds for the literal \(\chi(U/D)=\chi(UD)\) where the ratio is defined, with zero extension of \(\chi(UD)\) to the unused charts. This remains **one** port; the curvature numerator \(N\) and a second simultaneous port are not included. As an original physical sign-pattern factor, one may therefore choose this combined \(U/D\) on an edge instead of bare \(D\) in section 4, with the same breadth requirement. One may not infer the joint distribution of the two separate signs on that same edge by testing only their product.

The same radial decomposition gives (3) with the extra factor \(J(h)=h^3-1\) inside \(\chi\). The output radial character is now \(\psi\), since \(U D\) has degree six. The smooth radial base now also excludes the moving collisions where \(P_{z,w}(\alpha)=0\) with \(\alpha^3=1\). The extra finite branch loci, together with the old discriminant, can be assumed disjoint for all but \(O(1)\) partners \(z'\) per retained \(z\). Indeed \(P_{z,w}(1)=-3(w-z)\). For \(\alpha\ne1\), the coefficient of \(z^2\) in \(P_{z,w}(\alpha)\) is \(\alpha-1\), independent of \(w\) and nonzero, so there is again no horizontal constant branch component. Exclude the bounded added set of \(z\) for which any of \(P_{z,0}(\alpha),P_{z,1}(\alpha)\) is zero. A radial character sum can exceed the bounded-conductor square-root estimate only when the polynomial \(J P\) is square up to a scalar (and the remaining Kummer character trivial). This would require all three roots of \(J\) also to be roots of \(P\), so \(w=z\) by evaluating at 1. That exact diagonal is an operator of norm \(O(p)\) and can be removed. At all other finite collisions the entry bound remains \(O(\sqrt p)\), regardless of orders of the remaining nontrivial branch characters.

For \(\psi\ne1\) the rank of the smooth weight-one radial system is six, from the three moving roots, three fixed cube roots, and radial \(0,\infty\) both nontrivial. The extra potential ramification at any finite moving branch is tame. Indeed the cubic roots split after a local extension of degree dividing six (prime to \(p>3\)); the remaining points are fixed. Separating their clusters and normalizing the tame cyclic Kummer cover gives the same local semistable models as in section 2 after a prime-to-\(p\) base change. Degrees bound the number of base punctures; tame cohomological rank is fixed. In particular this use does not require each collision to be simple or isolated.

The boundary local actions follow from the same two rescalings as in section 2 with the following changes.
* At \(w=0,1\), the additional factor \(J(H/t)\) contributes the scalar \(\chi\) from its \(t^{-3}\) factor. For \(\psi\ne1,\chi\) the exceptional one-dimensional character is now \(\chi\psi^{-1}\), and the other five eigenvalues are 1. If \(\psi=\chi\), the nearby node instead has trivial character, and the double cover has the collision of two branch points (the fixed infinity and the single approaching \(P\) root). Its local action is unipotent with \(\operatorname{rank}(T-1)\le1\) by the one-node Picard–Lefschetz calculation. If \(\psi=1\), infinity was not a branch point: the binary sextic has one simple branch at infinity and all the other five simple and finite at the boundary. Hence the pure proper genus-two system is unramified at both \(0,1\).
* At \(w=\infty\) for \(\psi\ne1\), the inner component has the scalar character \(\psi\) twice, as before, because \(J(tH)\) is a unit there. On the outer component there is a further collision at \(h=1\), which must not be ignored: \(t^2P(1)=-3t+3zt^2\). One moving root meets the fixed \(J\) root at 1 transversely; the other two fixed \(J\) roots are distinct from it. Thus the eigenvalue 1 outer summand of dimension four can have a single rank-one unipotent block. The inner eigenvalue-\(\psi\) summand is still semisimple. The radial node between outer and inner has nontrivial character \(\psi\). For \(\psi=1\), both collisions remain tame; their precise unipotent ranks are not needed.

Consider a common irreducible constituent after removing the disjoint moving branch loci. For \(\psi\ne1\), at \(0,1\) its inertia is either scalar or a rank-one change of the identity, so each of the two centralizers has dimension at least \((r-1)^2+1\). At infinity at most two eigenvalues differ from 1, happen to be equal when both present, and the eigenvalue-1 space has at most one rank-one unipotent block. For \(r=3,4,5,6\), the possible minimum centralizer bounds at infinity are respectively \(3,6,9,14\): if the \(\psi\)-space has dimension \(a\le2\) it contributes \(a^2\), and dimension \(r-a\ge2\) with one unipotent rank-one block contributes \((r-a-1)^2+1\). It follows by the same rigidity inequality that rank \(r\ge3\) is impossible.

In rank two a scalar at either finite puncture already gives rigidity index at least four. For \(\psi\ne1,\chi\), if both finite actions are nonscalar their determinant product is \((\chi\psi^{-1})^2=\psi^{-2}\); hence the infinity restriction must have both eigenvalues \(\psi\) and is scalar there. For \(\psi=\chi\), the remaining case instead has unipotent restrictions at all three points (the rank-two determinant at infinity is 1, and choosing both \(\psi\) would be scalar). It is also impossible: the Euler characteristic of \(j_* W\) for such an irreducible \(W\), not of its endomorphisms, would be \(-2+\sum\dim W^{I_s}\ge1\), whereas \(H^0,H^2\) vanish if \(W\) is irreducible of rank two. In rank one, for \(\psi\ne1,\chi\) the finite values are \(1,\chi\psi^{-1}\), the infinity possibilities \(1,\psi\); the product relation gives only the trivial character (a single nontrivial finite choice times \(\psi\) gives \(\chi\), and two choices cannot multiply to \(1\) or \(\psi^{-1}\) since the order of \(\psi\) is at least three). For \(\psi=\chi\) the same trivial conclusion follows because the finite eigenvalues are both 1. Finally, when \(\psi=1\) use the pure rank-four genus-two part. A common constituent is tame, unramified at 0 and 1 and all moving finite branches, so it is geometrically trivial: there is no connected tame cover of \(\mathbb P^1\) ramified only at infinity of degree greater than one, by Riemann–Hurwitz.

We exclude even the trivial constituent uniformly, taking care of the extra open-curve terms when \(\psi=1\). On the affine target open with \(u\ne0\) and \(U(1;u)D(1,z;u,v)\ne0\), project to \(u\). The generic quadratic \(D\) in \(v\) has leading coefficient \(u-1\). The generic \(R^1_!\) for this projection, now twisted by \(\chi(J(u))\psi(u)\), is the Kummer factor
\[
       \chi((u-1)(u^3-1))\psi(u)=\chi(u^2+u+1)\psi(u).
\]
It is geometrically nontrivial, since the two primitive cube roots are distinct and nonzero. The same compact Leray argument gives zero \(H^1\) of this total affine open. Removing all bad radial lines and using Gysin gives an injection of \(H^1\) of the radial smooth open into the sum of \(H^0\)'s of the removed pieces with Tate twist \((-1)\). For \(\psi\ne1\), their \(H^0\) is zero by inertia at the origin as before, now with both \(P(0)\) and \(J(0)\) units. For \(\psi=1\), a trivial removed line **can** occur, for example \(w=z\). Its \(H^0\) with the twisted coefficient is of weight two, after the \((-1)\) twist. Over a finite field extension splitting the removed lines, all such possible residue terms are pure weight two. By radial Leray, a trivial geometric constituent of the pure weight-one proper genus-two part would give a weight-one invariant in \(H^1\) of the smooth radial open: the proper double-cover \(H^1\) injects into the ordinary punctured-fibre \(H^1\), and radial \(R^0\) is zero. Such an invariant cannot inject into these weight-two residue terms. This excludes the remaining trivial constituent, without declaring the deleted diagonal to have nontrivial local coefficients.

Consequently the pure radial blocks again have no common geometric constituent for good pairs of ratio rows. Use section 4 exactly as before, with bounded corrections for the removed diagonal and the \(O(1)\) boundary term of the rank-four genus-two trace. This proves \(O(p^{5/4})\) for the literal one-port \(\chi(U/D)\). The extra regression checks the exact exceptional diagonal and the two nonidentity-cube-root algebraic collision tests; it does not test the cohomological deductions.
