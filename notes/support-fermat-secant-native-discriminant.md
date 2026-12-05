# The actual Fermat secant sign at the old prime, and a complete Geiser Gram estimate

**Restricted pure-cube result, unrestricted E8 still open.** The six actual geometric line directions at a full-support third point of a true pure-cube secant have a rational discriminant class. Its old-\(p\) character, when \(p\mid t\) in the original nonzero level, equals the quadratic character of the product of the four actual reduced secant coordinates. On the whole regular projective cubic surface at this same \(p\), distinct complete row correlations of that sign are \(O(p)\), with only \(O(1)\) projective row exceptions for each row. This gives a signed upper even with arbitrary nonnegative projected weights, **when the effective projective populations are larger than \(p\)**. It is not the literal unreversed \(V\) or B09 phase, does not supply a matching signed lower, and does not establish that the projected positive stock meets the needed weight condition.

## 1. The exact sign class, including irreducible sextics

On a diagonal Fermat chart put \(c_i\) equal to the signed cubes of the five homogeneous coordinates (the last is \(-t z^3\) in the original level chart). Thus \(\sum_{i=1}^5 c_i=0\). On the open with all \(c_i\ne0\) and all \(c_i+c_j\ne0\), write a line direction by its coordinate ratios \(y_i\) relative to the point, modulo simultaneous affine change of all \(y_i\). The equations for it are
\[
          \sum_i c_i y_i^k=0,\qquad k=0,1,2,3.
\]
If some of the \(y_i\)'s coincide, aggregate by the at most four distinct values. The four moment equations and the Vandermonde matrix force every grouped residue sum to vanish, which is impossible on this open unless all \(y_i\) are equal (the zero direction). Thus every nonzero direction lies in the normalized chart \(y_1=0,y_2=1\). The projective quadratic in the tangent-direction plane is nonsingular: the full diagonal quadratic form in the ratios is nondegenerate, the tangent hyperplane is orthogonal to the isotropic all-ones vector, and the quotient by that radical is nondegenerate. Non-simple intersection with the cubic would force \(2\alpha y_i+3\beta y_i^2=\gamma\) for all \(i\), by comparing derivatives modulo the first moment, with some \((\alpha,\beta)\ne(0,0)\). This would allow only two ratio values. Two groups with both residue sums zero imply one canceled pair, which was excluded. There are consequently six simple directions, equally given by the quadratic–cubic intersection or a separating sextic projection. The sign is the discriminant square class of this six-point étale algebra, not a requirement that its algebra split over \(\mathbb Q\).

The class over the universal rational residue space is
\[
        \boxed{\quad \operatorname{disc}_{\rm dirs}\ \equiv\
        -\prod_{i<j}(c_i+c_j)\quad\bmod \mathbb Q^{\times2}.\quad}          \tag{1}
\]
Here the universal statement is in the rational function field; on the stated rational open it specializes as an equality of étale quadratic sign covers even if a particular scalar projection has a repeated image coordinate.

For clarity, the only divisorial sign branching is as follows. Let a generic pair wall be \(\sum_{i\in I}c_i=h=0\) with \(|I|=2\); the other three residues sum to \(-h\). The one possible non-simple direction has its ratios 0 on \(I\) and 1 on the complement, and is unique by the derivative criterion above. Fix one coordinate in each group to 0 or 1, write \(x\) for the second coordinate in the first group and \(1+y,1+z\) for the remaining two in the other group. Relabel so the nonfixed residues are \(c_2,c_4,c_5\). The first moment eliminates \(c_4 y+c_5 z=h-c_2 x\). The second moment then solves \(x\) with leading coefficient \(-2c_2\), and the third has leading transverse term \(h/2\) and quadratic term \(\tfrac32 c_4(1+c_4/c_5)y^2\). Both are nonzero at a generic wall point. This is one simple transposition. At a generic singleton wall \(c_5=0\) the first four residues have two simple four-residue directions (only the first two nonconstant moments). Set \(c_5=\tau^3\) and \(y_5=w/\tau\). The zeroth-order third moment is \(w^3=-\sum_{i<5}c_i y_i^3\), whose right side is nonzero by the four-coordinate Vandermonde test. Each of the two solutions gives three simple expansions by the implicit function theorem. Cycling \(\tau\) cycles each of those triples, so this wall has even permutation sign. These local computations also follow from the corresponding generator formulas in [Gendron–Tahar, Prop. 5.1 and Prop. 5.3](https://arxiv.org/pdf/2007.14872), after identifying the moment coordinates with the residues of a one-zero, five-simple-pole differential. No general monodromy assertion is used. There is no other branch on the open just proved.

Use the factorial affine chart of the rational residue projective space, normalizing one \(c_i\) to 1. Factoring valuations in its polynomial UFD shows that the sign class is a rational constant times the product in (1); this homogeneous product has even total degree. To determine the constant, at \(c=(1,2,3,5,-11)\) fix \(y_1=0,y_2=1\), eliminate \(y_5\) with the first moment and take the Sylvester resultant of the second and third in \(y_4\). The primitive polynomial in \(y_3\), in increasing degree order, is
\[
           (-336,1512,-3237,4096,-3456,1728,-432).
\]
It has discriminant \(-5018112000^2\cdot87091200\), and the product in (1) is \(87091200\). This gives constant \(-1\) up to squares (normality identifies the two generically isomorphic finite étale sign covers before any special scalar projection).

## 2. The true old-p character and one physical diagnostic

For actual rows \(E,F\) at the same exact \(t\) let their coordinates have signs \(\epsilon=(1,-1,-1,1)\) in the cubic level equation. Put
\[
 A=\sum_i\epsilon_i E_i^2F_i,\qquad B=\sum_i\epsilon_i E_iF_i^2,\qquad
 (P,z)=((B-t)E-(A-t)F,\ B-A).
\]
By expanding the original homogeneous cubic on the secant line, this is its literal third point. No target already on a line is replaced by an auxiliary source. Fix an original old \(p\mid t\), and suppose the raw third-point coordinates and their signed pair sums are units. In (1), modulo \(p\), the four factors involving \(c_5=-t z^3\) give \(\prod_{1\le i\le4}c_i\). The six others come in three opposite complementary pairs, since \(\sum_{i\le4}c_i=0\bmod p\). Thus the leading minus in (1) cancels the three signs and
\[
 \chi_p(\operatorname{disc}_{\rm dirs}^{\rm unit})
       =\chi_p\left(\prod_{i=1}^4 P_i\right),\qquad
 P\bmod p=BE-AF.                                                       \tag{2}
\]
Here the left means the unit representative of a square class whose \(p\)-adic valuation is even; not the discriminant of a naively reduced polynomial at this ramified singleton. The sign product of the four \(\epsilon_i\) is \(1\), and cubing has no effect on a quadratic character. At \(v_p(t)=1\) and \(p\nmid z\), the implicit-function argument at the singleton works over an unramified local extension after adjoining \(\tau^3=c_5\). It exhibits two three-element tame inertia clusters. Their residual order-two interchange is the square root of \(\prod_{i\le4}c_i\): at \(c_5=0\) the two four-residue configurations are the isotropic directions of the rank-two quotient of the four-coordinate diagonal form by a hyperbolic plane, whose isotropic discriminant is \(\prod_{i\le4}c_i\) modulo squares. None of this makes the sextic reducible over the rational field.

The [exact regression](../experiments/check_support_fermat_secant_native_discriminant.js) checks the Sylvester determinant and the class on bona fide integers from the [fixed-roster family](support-fixed-roster-horizontal-prime-menu.md). Use \(s=22\), the fixed native level \(t=16193601074364269985793\), the old \(p=79\), and the same complete \(E\) with target parameters \(u=9,14\). All 11 real palette roots have injective signed raw and cubic-score residues modulo \(p\). The respective reduced third coordinates are \((42,43,75,32)\) and \((48,56,35,4)\); both are on the clean chart and their products are 65 and 43, of distinct quadratic signs. Both original full angular quotients \(V\) are nonsquares in this orientation. Thus a literal original \(V\) character cannot be replaced by (2) even on a genuine common old level.

## 3. Finite-field Gram on the actual cubic surface

Let \(S:\sum_{i=1}^4\epsilon_i X_i^3=0\) in \(\mathbb P^3_{\mathbb F_p}\), for sufficiently large \(p\). Call a projective source \(E\) regular if it has no zero coordinate and lies on none of the 27 geometric lines of \(S\). For \(E\) regular and any projective \(F\in S(\mathbb F_p)\), put
\[
 Z_i(E,F)=E_i \sum_j\epsilon_j E_j F_j^2
              -F_i \sum_j\epsilon_j E_j^2F_j,\qquad
 K(E,F)=\chi_p\left(\prod_i Z_i(E,F)\right),                             \tag{3}
\]
with \(\chi_p(0)=0\). This agrees with the actual (2) wherever the original chart is live. It is homogeneous in each projective variable (the weights in the product are even). For each fixed regular \(E\), for all but \(O(1)\) other regular projective sources \(E'\),
\[
             \bigg|\sum_{F\in S(\mathbb F_p)}
                     K(E,F)K(E',F)\bigg|\ll p .                      \tag{4}
\]
The constants are absolute, including the finite exceptional menu of **points**, not just curves.

### Branches and exceptional points

The reduced strict zero divisor \(D_i=\{F_i=0\}\cap S\) is a smooth plane cubic. Its intersection with \(D_j\), \(i\ne j\), consists of three transverse geometric points; no three meet. At any of these points \(T\), exactly two coordinates are nonzero, so its tangent-plane section is the union of three surface lines. This follows at once by using the tangent equation to cancel the two nonzero-coordinate cube terms. The polar quadratic \(Q_T(X)=\sum \epsilon_i T_i X_i^2\) also splits as the product of two linear forms over the algebraic closure.

Projection from a regular \(E\) gives the Geiser involution \(\iota_E\) of \(S\): blow up \(E\), and use the deck involution of the degree-two projection to \(\mathbb P^2\). The resulting surface is del Pezzo of degree two because \(E\) lies on no line. Its anticanonical class is \(H-\mathcal E\), with \(H\) the pullback of the original plane section and \(\mathcal E\) the exceptional divisor. The Geiser image of \(D_i\), whose class is \(H\) before applying the involution because \(E\notin D_i\), has class \(3(H-\mathcal E)-H=2H-3\mathcal E\). Indeed the sum of the divisor and its deck image is the pullback of its projected plane curve, whose degree is \(H\cdot(H-\mathcal E)=3\); deck invariance would contradict these classes. Accordingly the zero locus of \(Z_i(E,\cdot)\) is an irreducible sextic \(C_i(E)\) with exact multiplicity three at \(E\); its strict transform is a smooth elliptic curve, and the four transforms form a simple normal crossings arrangement without triple intersections. There can be no shared \(C_i(E)=C_j(E')\) for different regular centres: the arithmetic genus of \(2H\) is four, whereas two multiplicity-three singularities would account for at least six in the genus drop.

For fixed \(E\), exclude \(E'=E\) and the finitely many \(E'\) whose third point with \(E\) has at least two zero coordinates. The latter are the \(\iota_E\) images of the finitely many two-zero \(T\). As \(E\) is on no surface line, \(\iota_E\) is well defined away from the centre. To prevent a fourfold branch meeting away from the two centers, take any of the at most 18 intersections \(R\) of two distinct \(C_i(E)\) away from \(E\). If two \(E'\)-branches go through \(R\), then \(\iota_{E'}(R)=T\) for a two-zero \(T\). For \(R\ne T\), \(E'\) lies on \(RT\) and has at most three choices unless \(RT\subset S\), in which case there is no regular \(E'\). If \(R=T\), \(E'\) would be in the tangent-plane section at that two-zero point, a union of surface lines, again impossible.

It remains essential to allow \(E'\) on a curve \(C_i(E)\) when the actual third point has **exactly one** zero coordinate. In this case \(E\in C_i(E')\) as well, by the same third point. At each centre the total branch multiplicity is \(4\cdot3+1=13\). After blowing both up the exceptional curves are included in the reduced branch. At the varying \(E'\), exclude possible pair-intersections of its own two strict branches on its exceptional curve: these would mean some two-zero \(T\) lies on its tangent-plane section, so \(Q_T(E')=0\). This is a split quadratic and meets the irreducible \(C_i(E)\) in only finitely many geometric points. At the fixed \(E\), its own strict family may have two curves crossing on the exceptional divisor; this gives only finitely many tangent directions \(v\) at \(E\). The extra strict transform of \(C_i(E')\) must not hit one of them there. By the symmetry \(Z_i(E',E)=-Z_i(E,E')\), failure is the extra quadratic equation
\[
                d_E[Z_i(E,E')](v)=0.
\]
It cannot contain \(C_i(E)\): otherwise it would be proportional to the quadratic \(Z_i(E,E')\) (the surface has degree three and the irreducible sextic is a \(2H\) section). Comparing the monomials \(X_j^2\) and \(X_iX_j\), \(j\ne i\), whose respective coefficients are \(\epsilon_j E_iE_j\) and \(-\epsilon_j E_j^2\), makes proportionality force all ratios \(v_j/E_j\) equal, the zero projective direction. Thus each of these exceptions is also boundedly finite. In particular one must not discard the entire single-zero centre curve from the Gram estimate.

### The double cover and its \(O(p)\) discrepancy

Blow up the two distinct centers and call the resulting smooth surface \(Y\). The branch consists of the proper transforms of the eight curves, with exceptional curves included just in the odd-multiplicity case above. The half-branch line bundle is
\[
                   L=8H-6(\mathcal E+\mathcal E').
\]
It is ample: \(L^2=120>0\), it is positive on both exceptional curves, and any other integral curve of degree \(d\) has \(m_E+m_{E'}\le d\) by intersecting a general plane through the secant \(EE'\). That plane can be chosen not to contain the curve; a curve equal to the line \(EE'\) is impossible. Thus \(L\) has intersection at least \(2d>0\) on all other curves.

After the stated finite exclusions the reduced branch has at most three smooth local components anywhere, and if three occur, two are transverse (outside the centers there is a same-family pair; at an exceptional curve this also follows from the single-zero exclusions and transversality of the extra smoothly pulled-back branch with the exceptional). Two branch germs, even when tangent, give an \(A\)-type rational double point in the double cover: complete the square to get \(UV=x^{2a}\) up to units. Three smooth germs with a transverse pair are \(D\)-type: taking two transverse axes gives \(w^2=xy(y-h(x))\) with nonzero order \(a\) for \(h\), up to units and choosing the axis at which any tangency occurs. Completing the square makes \(D_{2a+2}\); there is no need to resolve an elliptic fourfold crossing. These are rational double points in the stated characteristic. The cover is geometrically integral and normal, since it is branched with simple order along distinct curves on a smooth base. Its minimal resolution \(\widetilde Z\) changes only the finitely many bounded-complexity singular fibres.

The diagonal cubic and its two smooth point centers lift to Witt length two, hence \(Y\) does as well. By [Deligne–Illusie, Cor. 2.8](https://math.uchicago.edu/~emerton/prismatic/Deligne-Illusie.pdf), \(H^1(Y,\mathcal O_Y(-L))=0\), since \(\dim Y=2<p\). Also \(H^1(Y,\mathcal O_Y)=0\) by geometric rationality. The double cover has structure-sheaf pushforward \(\mathcal O_Y\oplus\mathcal O_Y(-L)\) and the rational singularities do not change \(H^1\). Thus \(b_1=b_3=0\) for \(\widetilde Z\); the Betti numbers are uniformly bounded, for instance \(K_{\widetilde Z}^2=194\), \(\chi(\mathcal O_{\widetilde Z})=56\) from the double cover and crepant resolution, giving \(b_2=476\). Comparing the point counts of \(Y,\widetilde Z\), and \(S\) changes the raw weighted character sum by \(O(p)\) for the exceptional divisors. The Weil bounds with vanishing odd cohomology give \(p^2+O(p)\) for both smooth projective surfaces, proving (4). This is a complete raw finite-field correlation, not a claim about a single-parameter Weil sum or a scarce real portal surface.

## 4. Weighted meaning, and the unresolved actual normalization

For arbitrary weights \(a_E,b_F\) supported on regular projective points (the second shore may also be any subset of \(S\)), applying Cauchy in \(F\) and (4) in the complete Gram gives
\[
 \left|\sum_{E,F}a_E b_F K(E,F)\right|^2
 \ \ll\ \|b\|_2^2\left(p\|a\|_1^2+p^2\|a\|_2^2\right).
\]
The diagonal and the \(O(1)\) exceptional partners per row are handled by the \(O(p^2)\) trivial correlation and \(|a_Ea_{E'}|\le (|a_E|^2+|a_{E'}|^2)/2\); take as the exceptional relation the actual symmetric motifs: common diagonal, a double-zero third point, or an actual fourfold branch intersection on the blown-up base. The above sufficient exclusions prove that for every fixed centre these actual motifs have only finitely many partners. Do not symmetrize the overinclusive polar exclusion without imposing the actual coincidence condition. For effective sizes \(R_a=\|a\|_1^2/\|a\|_2^2\) and \(R_b=\|b\|_1^2/\|b\|_2^2\), the normalized bound is \(\ll(p/R_b+p^2/(R_aR_b))^{1/2}\). Thus on two actual well-dispersed projective shores with effective widths \(R_a,R_b\gg p^{1+\eta}\), this is a genuine power saving for the new sign observable at the same old \(p\).

Those effective widths are not automatic on the original scalar rosters. Distinct signed raw residues can still project to one point by different radial multiples. With the entire first real row, the old \(p\), and one real target root given, a projective clone is read in the signed-injective dictionary; this gives only \(M^{o(1)}n^5\) global true clone pairs by the elementary five-root count. That bound does not by itself force the effective projective widths needed above at every tiny excess. Nor does the positive scalar lower force a nonprincipal lower in (2). The \(p=79\) example explicitly prevents identifying it with the literal existing \(V\) multiplier. No step here closes the unrestricted eighth moment.
