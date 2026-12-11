# A full three-coordinate rational chart on the same native cubic fibre

**Scope.** For any fixed cubic and any clean actual original quartet, its *exact old cubic gap* has a rational companion chart whose derivative has full rank three at the actual base vertex over every selected good ordinary native prime. Thus one can prescribe three genuinely independent next raw digits on that same prime, keep every old gap prime power in all four raw coordinates, and make arbitrarily small fixed-polynomial real changes on the same old angle. This is a controlled rational **recut**, not additional representatives in the original physical alphabet or an unrestricted eighth-moment upper. In particular it does not assert unchanged normalized real-frequency fourth-order weights for the new scores.

Use the constant integral depression to \(f(z)=z^3+\kappa z\), then use four signed slots in which \(F(x)=\sum_{i=1}^4 f(x_i)=c\) and \(b(x)=\sum_i x_i\). Clean at \(p>3\) means all \(x_i\pm x_j\) for \(i\ne j\) are units. Thus \(g_i=f'(x_i)\) are pairwise distinct mod \(p\), no more than one \(x_i\) is zero mod \(p\), and \(F=c\) and the slice \(F=c,b=\text{constant}\) are smooth at \(x\) mod \(p\). Except a fixed finite list of primes depending only on the absolute parameterization below, no other condition on \(p\) is needed. The intended selected primes are genuine \(p\mid c\); the local chart works without that divisibility.

## 1. Three true horizontal directions, spanning the two-dimensional slice

For a pairing \((i,j)|(k,l)\) of the signed slots, put \(r=x_i+x_j,\ s=x_k+x_l,\ X=x_i-x_j,\ Y=x_k-x_l\) and \(K=rX^2+sY^2\). The two-chord formula
\[
 D(t)=1-2rXt+rKt^2,\qquad U=-sY^2t/D(t),\qquad V=Y(rXt-rKt^2)/D(t)
\]
moves the four slots by \((U,-U,V,-V)\) in that order. It exactly preserves \(b\) and \(c\): a pair changes by \(3rU(X+U)\) and the two changes sum to zero. It is rational, is the identity at \(t=0\), and has unit denominator for a small \(p\)-adic \(t\). No smoothness of an entire horizontal level or nonzero \(K\) is needed in this particular local calculation.

Writing \(\delta_{ij}=g_i-g_j\), its initial tangent, up to the unit \(-Y/3\), has \(\delta_{kl},-\delta_{kl},-\delta_{ij},\delta_{ij}\) in the matched order. For the first two matchings \(12|34,13|24\) these vectors in fixed slot order are
\[
 d_1=(\delta_{34},-\delta_{34},-\delta_{12},\delta_{12}),
 \qquad d_2=(\delta_{24},-\delta_{13},-\delta_{24},\delta_{13}).
\]
If dependent they satisfy \(\delta_{24}=\delta_{13}\) and \(\delta_{34}=\delta_{12}\) by comparing slots. Then \(d_{1,1}+d_{1,4}=2\delta_{12}\ne0\), whereas the vector for matching \(14|23\) has these slots summing to zero. Thus at every clean prime, these three **actual conservative motions** span the horizontal space
\(T_{\rm hor}=\{h:\sum h_i=\sum g_i h_i=0\}\).

## 2. An exact secant reflection produces the missing direction

Take an actual rational point \(u\) on the smooth Fermat direction surface \(\mathcal S:\sum_i u_i^3=0\). Write
\[
 \sigma=\sum_i u_i,\quad A=\sum g_i u_i,\quad B=3\sum_i x_i u_i^2,\qquad
 R_u(x)=x-(A/B)u .
\]
On \(B\ne0\) this is a rational involution that exactly preserves \(F\): along \(x+t u\) the gap changes by \(t A+t^2B\), \(B\) is unchanged and \(A\) becomes \(-A\) at the second root. This includes \(A=0\), where the involution fixes the basepoint but can have a nontrivial derivative. Let \(x^*=R_u(x)\).

For each clean \(x\bmod p\), one can choose a rational \(u\) for which \(\sigma,B\) are units, \(x^*\) is clean, and \(d(b\circ R_u)\) does not vanish on the actual \(T_{\rm hor}\). Here is a uniform nonidentity certificate on the Fermat surface. Choose a horizontal vector \(h\) with \(h_i=0\) at one slot \(i\) where \(x_i\ne0\bmod p\). Since the \(g_i\)'s are pairwise distinct, the one-dimensional solution on the other three slots has every other \(h_j\ne0\). Pick \(j\ne i\) where \(x_j\ne0\bmod p\). The derivative of \(A/B\) in this direction has numerator, after dropping a constant factor of 3,
\[
  6(\textstyle\sum_k x_k u_k^2)(\textstyle\sum_k x_k h_k u_k)
       -(\textstyle\sum_k g_k u_k)(\textstyle\sum_k h_k u_k^2).
\]
Its mixed \(u_i^2u_j\) coefficient is \(6x_i x_j h_j-g_j h_i\ne0\). A cubic multiple of the Fermat equation could have no such coefficient. The other requirements are also nonzero on \(\mathcal S\): \(\sigma\) and \(B\) have smaller degree, and each cleanliness numerator
\[
                       (x_i\pm x_j)B-(u_i\pm u_j)A
\]
has a nonzero \(u_k^2\) coefficient \(3(x_i\pm x_j)x_k\) at some \(k\notin\{i,j\}\). Those quadratics are therefore nonzero on the surface. The product of these requirements is a nonzero homogeneous degree-30 polynomial on the geometrically integral Fermat surface. This also proves transversality at arbitrarily specified clean residues, not only at one sampled original point.

For actual simultaneous rational choices use [Elkies's explicit cubic parameterization of the Fermat surface](https://people.math.harvard.edu/~elkies/4cubes.html), in its \(r=1\) chart \((s,t)\). The given homogeneous cubic formulas are dominant over \(\mathbb Q\); hence pullback is injective on the finite degree-30 space of polynomials modulo the Fermat equation. Use the integral basis of monomials of degree 30 with fourth exponent \(<3\) (plain division by the monic Fermat equation). A fixed nonzero maximal minor of its integral pullback-coefficient matrix proves the same injectivity modulo all but finitely many fixed primes. Thus the nonzero required product pulls back over a good prime to a nonzero two-variable polynomial of degree at most 90, so for \(p>90\) there is an actual residue choice of the parameters avoiding all zeros. For a finite list of selected good primes at that same physical \(x\), choose such residues separately and use ordinary CRT in the two integer parameters. The single resulting rational direction \(u\) realizes **all** those choices simultaneously, has polynomial height if the product of the chosen primes is polynomial in the raw height, and is nonzero at each prime because \(\sigma\) is a unit. It is not necessary to switch reflection charts over the different primes.

Now \(d(b\circ R_u)\) and \(db\) on the three-dimensional \(T_x\{F=c\}\) are independent, since the former is nonzero on the kernel of the latter. By the involution and the chain rule, the pullback of the horizontal 2-plane at \(x^*\) is therefore different from the horizontal 2-plane at \(x\). At least one of the three honest motions
\[
                 x\mapsto R_u\bigl(C_j(R_u(x),t)\bigr),
\]
where \(C_j\) is the corresponding exact conic of §1, has tangent outside \(T_{\rm hor}\). The two ordinary horizontal directions and one conjugated direction give full rank three. Every constituent preserves the same literal \(F=c\) exactly over \(\mathbb Q\).

## 3. Independent native digits and the joint real/old-prime constraints

For a fixed selected \(p\), one can measure \(b\) and **any two designated actual raw slots**. Restricted to \(T_{\rm hor}\) those two coordinates have invertible projection, since the two remaining \(g_i\) differ; the extra direction supplies the \(b\) readout. Alternatively any three designated raw slots give invertible projection if the omitted \(g_i\) is a unit. If using unary score readings instead of raw readings in a designated slot, multiply its derivative by that slot's \(g_i\); require those \(g_i\) units as well. On the cleaned actual domain \(p\mid c\), a failed fixed derivative-unit gate costs at most \(O(n^2)\) original vertices: the affected actual root has at most two residues with bounded physical lift multiplicity, two other true roots can be selected in \(n^2\) ways, and the last actual root is prescribed by a cubic modulo \(p\). As elsewhere its actual exact-score opposing population is \(\le Ln^2\), giving \(Ln^4\) original octets per native prime. The \(b\)-plus-two-raw reading has no such extra derivative gate.

For simultaneous supply, compose a fixed stack of six rational operations: all three ordinary conics and all three reflected conics, with independent parameters. Each operation is the identity at parameter zero as a rational map on its base domain. At an active selected prime their denominators are units near the actual original vertex and reflected vertex, and the derivative in the six parameters is exactly their six tangents (the chain derivatives of the other zero-parameter operations are identity). For each active \(p\), choose the three independent local parameters and set the other three to zero modulo the requested depth; the local choices can vary with \(p\). For any \(e\ge1\), in the small sphere \(p^e\mathbb Z_p\) the three-parameter normalized measured increments, after division by \(p^e\), have a fixed invertible Jacobian modulo \(p\). Elementary successive lifting solves **any** desired three increment residues modulo \(p^k\), for every \(k\): at each step solve the same invertible linear system for the next three parameter digits. The other original scores are not falsely treated as a fourth independent reading.

For every active \(p\mid c\) take \(e=v_p(c)\) or a greater prescribed depth. For other prime powers \(q^e\mid c\), the same rational stack is defined at its rational basepoint \(\mathbf t=0\) and equals \(x\) there, even if some base denominator is not a \(q\)-unit. Clear its bounded-degree rational formulas to integer numerators and a denominator \(D_0(\mathbf t)\) with \(D_0(0)\ne0\). Choosing all parameters in \(q^{e+v_q(D_0(0))+1}\mathbb Z_q\) makes the output reduce to the actual original \(x\bmod q^e\): the numerator of its difference from \(x\) vanishes at the origin and the denominator keeps its original valuation. The fixed stack and polynomial-height input give polynomial height for the base denominator. The product of these additional powers, including the old \(q^e\)'s, is polynomial. The original un-depressed coordinates are also preserved by taking the harmless further fixed depth at primes dividing the depression scale.

Finally choose one enormous auxiliary prime \(H\), avoiding these finite actual old primes, and write all six parameters as integers divided by \(H\). The CRT prescriptions on their numerators include this unit denominator; the least representatives plus arbitrary bounded-grid multiples of the CRT moduli remain polynomial height. Pick \(H\) after bounding the grid size and all precision moduli, so every real change is as small as a prescribed fixed inverse power of the raw height. This works uniformly over any polynomial-size chosen original roster. The rational denominators in the real chart stay nonzero in a polynomially small neighborhood by the fixed-degree integral formulas and their nonzero evaluations at the base. Actual old angle agreement on polynomial scales, all chosen native digits and the whole old integer gap therefore hold at once.

## 4. Distinction from the one-parameter conic and the original count

The rank-three Jacobian also makes the chart dominant on its local exact-gap fibre over \(\mathbb Q\). On the (dense) real subchart where the four unary derivatives are nonzero, signed unary scores are local coordinates subject only to their one old linear relation. Thus a fixed linear combination of the four changed unary scores can be constant on this chart only if its coefficient vector is proportional to the actual sign vector in ordinary raw coordinates. This recovers, for arbitrary CRT-constrained charts on separate vertices, the usual nonidentity tests for avoiding unintended integer aliases: restricting independent parameters to arithmetic progressions by affine substitution does not make a nonzero polynomial vanish identically. In particular positive-frequency combinations with new roots have no nonzero constant case, and after subtracting a named lower binary score the unchanged upper/lower binary pair alternatives are the only same-column constant cases. This is compatible with deliberately prescribed *residue* aliases at old primes. It does not change the existing binary-versus-quartic numerator distinction, and it supplies no new exact equality **among the unperturbed** original roots.


For pure cubes, any bounded roster of these recuts can also be put on a literal integer alphabet **after a common scale change**: choose a common multiple of its finitely many rational raw denominators, and then a further multiplier so the scale is \(1\bmod\prod p^{e+k}\) at the selected primes (include all other old residue depths desired). The denominators are units at all preserved primes, including the auxiliary old ones by construction. The scaled old and new scores have exactly the common cubic scaling and the tested old real angle is divided by its cube. This does not give a common bounded-height scale for a growing unrestricted roster or preserve the fixed nonzero linear term of a nonpure cubic.

[Exact GitHub regression](https://github.com/Su-long-ai/math/actions/runs/48873105018/job/150294572949): genuine original pure roots \((2,44;1,130)\) at \(c=-2111809\) and genuinely nonpure \(f(x)=x^3+2x\) roots \((3,76;2,13)\) at \(c=436926\). For each, the same reflected rational chart at old \(p=101,103\) hits the independent target triples \((13,28,77)\), \((88,57,42)\) through two extra digits; the unselected old \(7\)-divisibility is preserved in each raw coordinate. The exact old integer \(c\) is invariant and every real root changes by less than \(10^{-9}\). The large realized rational denominators are not a small-alphabet or original integer lift.


## 5. Generic prescribed charts do not create new thick eighth-moment stock

This extends the [private-prime group balance](support-conservative-star-denominator-prime-support.md#5-exact-old-fourier-weights-and-no-substantial-scalar-eighth-moment-creation) from a small independently private-denominator star to an arbitrary polynomial-size chosen roster, without requiring any disjoint denominator supports. It is an existence/selection result for the **alias-generic** companions after prescribed native measurements, not an upper for all deliberately resonant rational recuts.

Choose \(s\) actual original vertices, fix all their permitted native digit targets, and use independent restricted parameter grids for the \(s\) charts. Write \(v_{i,1},\ldots,v_{i,4}\) for the resulting unary scores in the ordinary physical signs of companion group \(i\), so \(\sum_j\epsilon_{i,j}v_{i,j}=c_i\in\mathbb Z\), with two plus and two minus signs. One can ensure simultaneously that all \(4s\) new roots are physically distinct from one another and all old roots, and that for every integer vector of total coefficient mass at most eight,
\[
      \sum_{i,j}a_{i,j}v_{i,j}\in\mathbb Z
   \quad\Longleftrightarrow\quad
      (a_{i,1},\ldots,a_{i,4})\in\mathbb Z\epsilon_i
       \quad\hbox{for every }i.                                      \tag{6}
\]
Indeed if a column coefficient is not proportional to its actual sign vector, the linear expression is nonconstant by dominance of that group's chart and independence of all other charts. At the uniformly small real aperture its only possible integer value is its known value at the old physical basepoint. After clearing the fixed-degree rational expressions, avoiding this value removes the zeros of a nonzero polynomial in a bounded number of groups. Restriction to the already prescribed residue classes is a nonsingular affine change of parameters, preserving nonidentity. There are only polynomially many coefficient words of length at most eight and raw coincidence checks; independent sufficiently large polynomial grids leave one simultaneous choice of their complements. Coordinates are individually nonconstant at full-rank charts so the raw coincidence tests are also genuine. The converse in (6) is exactly conservation of the old integer gaps. The same proof works if some columns have different exact \(c_i\).

Write \(A^\sharp\) for the rational alphabet of old plus these \(4s\) new roots. Every exact eighth-moment equality has the same **number** of roots from each new group on its two sides, by (6) and \(\sum_j\epsilon_{i,j}=0\). If there are \(m\ge1\) new roots on each side, their positive labels have \(O(s^m)\) choices and the other side has only a bounded number of choices once the group labels are given. The remaining \(4-m\) old roots on each side obey a single exact scalar defect, their count at most \(T_{8-2m}(A)\) by Fourier absolute comparison (zero if the defect is not integral). Thus
\[
   0\le T_8(A^\sharp)-T_8(A)
       \ll sT_6(A)+s^2 T_4(A)+s^3 n+s^4 .
\]
For \(s\le n\) and \(T_8(A)\ge n^{5+\delta}/L\), this is \(O(L n^{-(1+\delta)/2}T_8(A))\) by \(T_6\le\sqrt{T_4T_8}\) and the original \(T_4\le Ln^2\) (in the intended exponent range \(0<\delta\le1\)). Even more locally, every original positive integer quartet score has exactly its old normalized-band numerator and multiplicity, since (6) excludes any positive alias involving a new root. Every noninteger positive quartet score has at most \(Ln\) true representations: fixing one representation reads its finite list of new group counts from (6), all new raw choices are then bounded in number, and at most three old terms remain with a fixed score. For three old terms choose one root and use the binary divisor bound, with at most a bounded number of possible choices of that first root for the binary zero-score centre. None of these new scores can enter an original \(n^{1+\delta}/L\) thick four-root layer.

There is an exact band formulation not requiring private rotations at primes. Let \(D\) be a common denominator of the cubic scores, and average the rational frequencies at the actual angles \(\theta+j\), \(j=0,\ldots,D-1\), over any old subset of real \(\theta\bmod 1\). For degree at most eight the average in \(j\), at each fixed \(\theta\), is exactly the same as multiplying the four new phases of each group by their own independent Haar vector on the relation torus \(\prod_j\zeta_{i,j}^{\epsilon_{i,j}}=1\). Both averages accept the same character coefficients by (6); the primitive sign vector generates the annihilator of this torus. Each individual new phase multiplier has mean zero. Jensen thus gives a nonnegative pointwise increase of the averaged eighth moment, and retaining group balance in the same expansion bounds the increase by
\[
                         O\!\left(\sum_{m=1}^4 s^m |F_A(\theta)|^{8-2m}\right).
\]
On an original high band \(|F_A|\asymp V\) with \(V^2\gg s\), this is relatively \(O(s/V^2)\). The finite common angle period can be huge for a large roster: the rational identities do not give a polynomial-height common integer rescaling there. This is a quantitative obstruction to a *generic* conservative-augmentation route; deliberately forcing additional resonances or proving an upper on the unchanged adversarial inputs remains a separate task.
