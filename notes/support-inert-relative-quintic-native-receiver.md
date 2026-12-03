# The original common-frequency relative (H,Q) receiver at an inert first prime

**Proved, with the actual common-frequency orientation.** Fix two true old first-prime source records \(i,j\), outside explicit \(O(nD_0)\)-degree conflicts, and impose one relative label \((H_i-H_j,Q_i/Q_j)\) on the true target record. There are at most \(O(p)\) possible physical targets at the same exact old \(t\) on the live inert prime, with no supplementary target score plane or weight change. This bounds the same-frequency fourth Schatten average by the original weighted \(pN^3\) scale. It does not provide the matching primitive first-prime signed lower, and it is distinct from the [stronger but absolute double-label incidence](support-inert-two-source-absolute-native-fibres.md).

## 1. Actual native charts and degree-five relative functions

Let \(p>5,\ p\equiv2\bmod3,\ p\asymp n\) be the genuine old first prime with \(p\mid t\ne0\). Use the original fixed cubic after its good affine normalization, \(f(X)=X^3+\kappa X\). The old raw and signed-score dictionary is injective, and all ordered old ports and denominator/score flags are live. As in [the native absolute-label identity](support-inert-two-source-absolute-native-fibres.md#1-original-coordinates-flags-and-scope), source \(i=(x_i,u_i;y_i,v_i)\) gives directed centres \(P_i=(x_i,y_i)\), \(P_i'=(v_i,u_i)\), both of score \(G_i\), with gaps \(j_i,j_i'\). Use \(P_j,P'_j\) analogously. The true target has two directed native chord points \(T_1=(A,V),T_2=(B,W)\) at the same \(D\) on the smooth projective closure of
\[
 E_D:\quad f(a)-f(b)=D.
\]
Finite singular \(D\)'s are removed, including zero. These and any bounded menu of native residue scores cost \(O(nD_0)\) targets per source in the raw dictionary: choose one real root on the first chord, its mate has at most three residues, and the other chord's exact score is known and nonzero. Likewise remove \(D=G_i\) or \(D=G_j\) on the corresponding actual edges as the original active score-zero exclusion. Throughout, \(D_0=M^{o(1)}\) is the previously established exact binary lift.

Write
\[
 z_P(a,b)=\frac{a-x}{b-a+x-y},
 \quad \theta_P(a,b)=
  \frac{(f(a)-f(x))\,[jS(a,b)-(a-b)S(x,y)]}
  {G\,[(a-x)S(b,y)-(b-y)S(a,x)]},
 \quad S(a,b)=a^2+ab+b^2+\kappa .
\]
The full original directed expressions are \(H_i=(G_i-D)(z_{P_i}(T_1)-z_{P'_i}(T_2))\) and \(Q_i=-(G_i/D)\theta_{P_i}(T_1)\theta_{P'_i}(T_2)\). Hence
\[
 H_i-H_j=\mathcal A_D(T_1)-\mathcal B_D(T_2),\qquad
 Q_i/Q_j=(G_i/G_j)\eta_D(T_1)\eta'_D(T_2),
\]
\[
 \mathcal A_D=(G_i-D)z_{P_i}-(G_j-D)z_{P_j},\qquad
 \eta_D=\theta_{P_i}/\theta_{P_j},
\]
with the primed centres for \(\mathcal B_D,\eta'_D\). These are relative labels, not two additive and two multiplicative equations with the rows separately fixed.

Trim source conflicts \(j_i=j_j\), \(j'_i=j'_j\), or \(j_i=j'_j\) at \(p\), plus repeated actual raw source roots. Each costs \(O(nD_0)\) other sources per actual \(i\) at fixed exact \(t\): one prescribed gap residue reads the other endpoint after choosing the first, then the remaining true nonzero exact score is known. Within one real record \(j_i=j'_i\) is impossible here: it makes the two positive/negative ordinary pair sums equal modulo \(p\); that sum cannot be zero by signed raw privacy, so equal cubic score fixes the product and makes the raw unordered pairs identical. We will not use a first-prime population assumption \(p\asymp M\), where the final power estimate would generally be different.

There is a common flex \(O=[1:1:0]\) on each smooth \(E_D\), with tangent \(X=Y\) meeting only at \(O\). Each \(z_{P_i}\) has two finite poles on \(a-b=j_i\) (the remaining intersections of its parallel line with \(E_D\)), and a simple pole at \(O\); those finite poles have multiplicity one outside a bounded menu of \(D\)'s from a quadratic discriminant. They cannot cancel with its finite numerator since the unique point with numerator zero on that line is \(P_i\), which is not on \(E_D\) for \(D\ne G_i\). The two centers of \(\mathcal A_D\) have different gaps, so their finite pole lines are distinct. At \(O\) the leading coefficient of \(\mathcal A_D\) in the parameter \(a\) is
\((G_i-D)/j_i-(G_j-D)/j_j\), nonzero generically and zero for at most one \(D\). Thus \(\mathcal A_D\) and \(\mathcal B_D\) each have generic degree five. Their respective pole divisors in the generic fibre are both linearly equivalent to \(5O\): each of the two lines contributes \(3O\), with its common \(O\) counted once, and the actual pole divisor retains \(O\) once.

## 2. A group fact about degree-five covers

Two separable degree-five extensions over the same field can fail to be linearly disjoint only if they are isomorphic as extensions. To see it, take the Galois closure \(M/K\) of the first and put the other \(L/K\) in a common algebraic closure. If \(M\cap L=K\), the group of \(ML/L\) restricts to the original transitive group \(G\le S_5\), and the first degree-five polynomial stays irreducible. Otherwise \(L\subseteq M\) since \([L:K]=5\), and \(L\) corresponds to an index-five subgroup \(H\le G\). Such an \(H\) always fixes a point in the natural five-point action. Otherwise it cannot act transitively (\(|H|\) is not divisible by 5), and must have orbits of sizes 2 and 3. Then its order is a multiple of six and divides twelve, forcing \(|G|=30\) or 60. There is no order-30 subgroup of \(S_5\): if it lies in \(A_5\) it has impossible index two in the simple group \(A_5\); otherwise it has order-15 intersection with \(A_5\), which Sylow forces cyclic and \(S_5\) has no element of order 15. The only order-60 subgroup is \(A_5\), and its stabilizer of a fixed 2+3 partition has order six, not twelve. This proves the fixed-point assertion, making every index-five subgroup a point stabilizer by equality of orders, and all such subgroups conjugate. Thus the quintic subfields are isomorphic. This is valid for our separable degree-five functions because \(p>5\).

## 3. The two relative quintics cannot be isomorphic at generic D

Work geometrically with \(D\) indeterminate. For any proposed match of the two maps up to **any additive translate** on the base, a smooth isomorphism \(g:E_D\to E_D\) carries the pole divisor of \(\mathcal A_D\) to that of \(\mathcal B_D\). Both have class \(5O\), so \(g(O)-O\) is a 5-torsion point. Put \(\varpi=D^{-1/3}\), and scale both affine coordinates by \(\varpi\). The model specializes smoothly to the Fermat cubic
\[
 X^3-Y^3+\kappa\varpi^2(X-Y)Z^2=Z^3.
\]
Every pole of either function specializes to \(O\): the four finite poles lie on two lines \(X-Y=\varpi jZ\), each of which tends to \(X=Y\). Finite étale 5-torsion specializes injectively over the complete henselian trait (also after finite extension), so \(g(O)=O\). It follows that \(g\) is projective for the plane embedding \(\mathcal O(1)=3O\).

The projective map has matrix \(g_0+O(\varpi^2)\) in a projective frame. Indeed on the limiting Fermat cubic the nine flexes are the transverse intersection with the Hessian \(XYZ=0\). Their sections are unique and constant modulo \(\varpi^2\). Collinearity of the labelled flexes is unchanged in the smooth family, since with flex \(O\) as origin it means sum zero in the finite étale 3-torsion. Hence a projective frame chosen among flexes stays a frame under any permitted permutation, on both the generic and special fibres. The matrix is determined by those four points. The reduction \(g_0\) is monomial by the three Hessian lines. It fixes \(O=[1:1:0]\), so after scale it is \((X,Y,Z)\mapsto(\zeta X,\zeta Y,Z)\) or \((-\zeta Y,-\zeta X,Z)\), with \(\zeta^3=1\).

On the scaled line \(X-Y=\varpi jZ\) at a finite pole, use \(X=1\). Substitution \(Y=1-\varpi j Z\) into the Fermat deformation and division by the known \(O\)-factor \(Z\) give
\[
 3\varpi j-3\varpi^2 j^2Z+
 \bigl(\varpi^3j^3+\kappa\varpi^3j-1\bigr)Z^2=0,
\]
hence \(Z^2/\varpi\to3j\) on both finite branches of that line. Under \(g_0+O(\varpi^2)\) this quantity is multiplied by \(\zeta^{-2}=\zeta\); the \(O(\varpi^2)\) entries are negligible at the \(\sqrt{\varpi}\)-scale. Thus matching the whole pole sets forces the unordered target gap list \(\{j_i',j_j'\}=\{\zeta j_i,\zeta j_j\}\). All actual gaps are nonzero in \(\mathbf F_p\), so inertness forces \(\zeta=1\). Within-source equality of the two gaps was impossible and cross equality \(j_i=j'_j\) was pretrimmed. Therefore no generic match exists.

The exceptional live \(D\)'s are uniformly bounded, not merely finite for fixed data. One may first exclude the \(D\)'s where a finite pole on either side is nontrivial 5-torsion, by the bounded-degree condition \(q=j\), \([5]P=O\) on the smooth cubics. Multiplication by 5 is given in fixed-degree algebraic charts by a fixed number of chord-and-tangent additions; the condition has no generic point by the degeneration just proved. At other \(D\) any possible matching automorphism fixes \(O\), so is projective. The incidence of a projective matrix preserving the cubic and \(O\) and pairing the four finite poles has bounded-degree equations and a bounded number of variables (including an inverse for its determinant), and no dominating component. In each incidence the projection has dimension zero in \(D\); Bézout bounds the number of components and hence the number of possible \(D\)'s. The resulting exceptional menu is independent of the affine H offset.

## 4. The relative quotient does not descend to either quintic coordinate

At the actual flex \(O\) on the fixed-\(D\) curve, \(q=a-b\to0\) and \(a\to\infty\). The ratio \(\eta_D=\theta_{P_i}/\theta_{P_j}\) extends to \(G_j/G_i\) there. For comparison take a finite pole of \(\mathcal A_D\) on \(q=j_i\), with \(a\to\infty\) as \(D\to\infty\) along that line. For any fixed gap \(q\) and fixed source \(P\) the denominator bracket in \(\theta_P(a,a-q)\) has leading \(a^2\) coefficient \(-q-2j\), while the numerator bracket has leading coefficient \(3j\) and the score factor leading \(a^3\). Thus the limit of the quotient along \(q=j_i\) as \(a\to\infty\) is
\[
  \frac{G_j}{G_i}\frac{j_i+2j_j}{3j_j},
\]
with the value 0 if \(j_i+2j_j=0\) (the second denominator leading degree drops; equivalently use the cleared expression for the ratio). This differs from \(G_j/G_i\) since the gaps are distinct.

This is also a uniform finite exception test: \(\eta(a,a-j_i)\) is a bounded-degree univariate rational function independent of \(D\); the preceding distinct limit shows its difference from \(G_j/G_i\) is not identically zero. Away from its finite zero/pole menu it is not equal to \(\eta(O)\), with \(D\) read as \(f(a)-f(a-j_i)\). Since both these points lie over \(\mathcal A_D=\infty\), the quotient cannot lie in \(k(\mathcal A_D)\) for generic \(D\) and for all but boundedly many special \(D\)'s. The same holds for \(\eta'_D\) and \(\mathcal B_D\).

For every nonexceptional \(D\) and any prescribed relative \(H\) value, the fibre product of the two shifted quintic maps is geometrically irreducible by §§2–3. In its compositum field the two degree-five subfields intersect only in the common rational-coordinate field. If \(\eta_D(T_1)\eta'_D(T_2)\) were a nonzero constant on the live curve, either factor would belong to that common field, contrary to the pole test. Hence the relative \(Q\) equation cuts only \(O(1)\) residue targets there, uniformly by Bézout on the bounded-degree live equations. Any special live \(D\) costs at most \(O(p)\) choices using H alone: \(\mathcal A_D,\mathcal B_D\) remain nonconstant because of their distinct finite pole lines and the nonzero factors \(G_i-D,G_j-D\), and at fixed first chord there are only boundedly many second chord residues. Singular \(D\)'s and old zero factors were pretrimmed. Summing over all \(p\) native D labels thus gives \(O(p)\) full relative residue targets; the actual raw dictionary reads their literal integer lifts without a new q condition.

## 5. Same old weighted common-frequency trace and limits

For the genuine fixed old \(p,t\) cell let \(N\) bound its vertex count and let \(b_i\) be the actual weights, comparable to \(n^{-3+o(1)}\) on the original padded dyadic band. Any old selected second-prime subgraph and any phase-independent edge deletions only decrease the following averaged count. Orthogonality over the **same** \((\xi,\chi)\in \mathbf F_p\times\widehat{\mathbf F_p^\times}\) on every row of
\[
 M_{\xi,\chi}(i,s)=\sqrt{b_i b_s}\,1_{\rm old/live}(i,s)
              e_p(\xi H_i(s))\chi(Q_i(s))
\]
imposes exactly equality of \((H_i-H_j,Q_i/Q_j)\) at the two target columns. For each first three vertices \(i,j,s\), the cleaned relative fibre gives \(O(p)\) choices for the fourth. The \(O(nD_0)\)-degree source conflicts contribute \(O(nD_0 N^3)\) terms even untrimmed, with the same actual weights; bounded native target D menus and physical chart failures have the earlier same-degree cost. Thus in the genuine root-scale \(p\asymp n\) regime the fully normalized frequency average of the literal fourth Schatten trace is
\[
  \ll_{P,\varepsilon} M^\varepsilon p N^3 \max_i b_i^4.
\]
The bound holds with the full denominator \(p(p-1)\) for any restricted frequency subset as well, since each Schatten fourth power is nonnegative. Its relative saving against the unsigned full-cell fourth scale is \(p/N\) up to subpower losses when \(N\gg n^{1+\alpha}\); an actual surviving edge density \(n^{-o(1)}\) does not consume this power. This analysis does not transfer that exponent to a different normalization \(p\asymp M\) with no comparable thickness. For use on a hypothetical true excess, the prime bank must supply inert \(p\)'s on the relevant initial positive data.

**Unresolved:** a lower at this same original first prime for a large enough nonprincipal shared \((H,Q)\) phase average, under its same old edge selector. The proved small-\(R\) primitive action is a different measuring modulus and cannot simply be substituted. The result is not a scalar-eighth proof.

[Exact replay](../experiments/check_support_inert_relative_quintic_receiver.py) checks the literal old relative gauge at two true targets at \(p=101,t=1999800\) with four distinctly live inter-source gap labels, giving \((60,39),(87,21)\); it also checks the formal finite-pole/actual-flex quotient limit discrepancy and the double-root pole jet \(Z^2\sim3\varpi j\) exactly.
