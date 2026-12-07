# Complete same-native mixed H′–Jacobi operator on the genuine full crossed raw states

**Unrestricted scalar eighth moment OPEN.** On the exact old \(C\) crossing and the original same-prime \(p\mid t\) common score box \(a\), a genuine alternate physical additive phase \(H'\), together with the old literal Mellin port \(Hks\), has complete raw-state operator norm \(O(p^{7/4})\). The proof uses a simple pole on one true target chord curve for each distinct pair of raw horizontal-difference profiles. It does not absorb \(H'\) into the old \(\sqrt p\) two-coordinate Jacobi folding, which is [actually impossible as a unary-factor identity](https://github.com/Su-long-ai/math/blob/d90ea389cb5b4becb53ca93e6240869844fcfb54/notes/support-native-hks-alternate-additive-not-old-fold.md). The \(p^{7/4}\) theorem gives an original-weight power saving if the *full raw-state folds* have the required cap. It does not supply an excess-sensitive signed lower, and it is not a statement about the integrality or irreducibility of a two-dimensional curl-zero variety.

## 1. Exact charts and statement

Fix \(p>3\), reduce \(f(z)=z^3+\kappa z\) at \(p\), and assume \(a(a-C)C\ne0\bmod p\). Here \(C\) is the genuine **exact nonzero integer** crossed lag; the co-bin \(a\) is \(G=h\bmod p\) in the [original literal crossed Jacobi chart](https://github.com/Su-long-ai/math/blob/cec6df5bd4271d2e2a0f34f825e049a89cbbc03b/notes/support-native-h-gap-crossed-jacobi.md), hence \(p\mid t\). The legitimate complete raw state space for each crossed shore is
\[
 {\cal X}=\{(x,y;X,Y): f(x)-f(y)=a,\quad f(X)-f(Y)=a-C\}.
\]
These are congruences on physical crossed rows, not synthetic ratio points. There are \(O(p^2)\) raw states (each binary curve has at most \(3p\) points). Gap ratios on the two crossed shores are \(A=(X-Y)/(x-y), B=(U-V)/(u-v)\); zero gap is already excluded by the two nonzero scores. Use the old unary puncture \(A,B\ne1\), and define the kernel to be zero at the genuine nonlive \(AB=1\).

For first raw row \(E=(x,y;X,Y)\), define its horizontal differences \(d_1=x-X,\ d_2=y-Y\). Keep \(d_1,d_2\ne0\bmod p\) as unary source masks, and the same additional mask on the target if desired. For \(F=(u,v;U,V)\), put
\[
 \begin{split}
 H'_E(F)&=\big(f(x)-f(X)-f(u)+f(U)\big)
       \left[\frac{x-u}{U-u+d_1}
                   +\frac{y-v}{V-v+d_2}-1\right],\\
 H/C&=(1-A)^{-1}+(1-B)^{-1}-1.
 \end{split}                                                      \tag{1}
\]
The first is the literal alternate physical recut of the same two original \(t\)-rows, and the second is the old \(H\). At alternate denominator zeros use the original nonlive convention of extending by zero on that displayed chart. For \(\xi_1\ne0\bmod p\), arbitrary \(\xi_0\), and multiplicative \(\chi\), consider on the complete raw states the kernel
\[
               e_p(\xi_1 H'+\xi_0 H)\,\chi(Hks).
\]
Its counting-measure \(\ell^2\) norm is \(O(p^{7/4})\). The harmless unary factors from \(H\) and from \(Hks\), except \(\chi(1-AB)\), can be retained or gauged away. This applies to arbitrary admissible crossed-unary input/output weights, not arbitrary products in the original E/F partition before crossing.

More generally we may multiply by finitely many bounded-degree native rational Kummer factors, with any multiplicative character orders, provided each is evaluated on its actual designated nonzero numerator/denominator chart. We may also add fixed-degree polynomial additive terms on the two raw states. Neither change affects the proof except for the degree constant. This permits a genuine rational full \(V\) Mellin companion **if its native chart and factorization as a rational word on these same roots have been verified and retained**; it does not assert a signed lower or equality to an existing different phase. Additional rational additive factors are not permitted if they can cancel the simple pole proved below.

## 2. The actual simple pole for two distinct reference profiles

For any \(b\ne0\) the chord curve \(C_b:f(U)-f(V)=b\) is geometrically integral of degree three. Indeed with \(J=U-V\ne0\), \(S=U+V\), its equation is
\[
             3S^2=4b/J-J^2-4\kappa ,
\]
whose right side has a simple pole at \(J=0\), hence is not a square over the algebraic closure. The normalization has genus at most one. Only a bounded number of singular points or points at infinity ever need to be excluded.

Fix two complete source states \(E,E_*\), and first assume their first horizontal differences \(d_1,d_{1*}\) are unequal. In their Gram sum, freeze the first target chord \((u,v)\in C_a(\mathbb F_p)\); vary its second chord \((U,V)\in C_{a-C}\). Consider \(U_0=u-d_1\). Except for \(O(1)\) first chord states, \(f(V)=f(U_0)-(a-C)\) has three distinct geometric roots and the coefficient
\[
        (x-u)[f(x)-f(X)-f(u)+f(u-d_1)]
\tag{2}
\]
is nonzero. The cubic discriminant has only a bounded number of exceptional \(u\), and the bracket is a quadratic in \(u\) of leading coefficient \(-3d_1\ne0\); \(u=x\) is one more. Each fixed \(u\) occurs in at most three \(C_a\) states.

On the three smooth branches at \(U_0\), \(U-U_0\) is a local parameter by the nonzero derivative in \(V\). The other \(U\)-denominator, from \(E_*\), is a unit because \(d_1\ne d_{1*}\). At most two \(V\) values can hit either of the two possible \(V\)-denominator zeros \(V=v-d_2,\ v-d_{2*}\). One geometric branch remains at which (2) gives a genuine simple pole of \(H'_E-H'_{E_*}\). This argument needs a branch over the algebraic closure, not a rational point at the pole. A polynomial additive companion is regular there and does not affect the pole.

If the first difference is equal and the second differs, instead use \(V_0=v-d_2\). On the second chord curve, the numerator in (1) is equally
\[
              f(y)-f(Y)-f(v)+f(V).
\]
Indeed \(f(x)-f(X)-f(y)+f(Y)=C\), \(f(u)-f(v)=a\), and \(f(U)-f(V)=a-C\). So its analogous bracket has leading coefficient \(-3d_2\) as a polynomial in \(v\). Now three simple \(U\)-branches at \(V_0\) have at most two exclusions from the \(U\)-denominators, giving the same relative simple pole.

For either case, after freezing a good first chord, use the compactly supported trace formula on the normalized second chord curve. The rank-one Artin–Schreier factor of nontrivial \(\xi_1\) has Swan conductor one at the simple pole. The Kummer ratio in the Gram, including any allowed literal companions, is tame and cannot cancel it. If an allowed auxiliary numerator/denominator vanishes identically on the frozen irreducible curve, the corresponding original chart is dead on that slice, so it contributes zero. Otherwise each such bounded-degree numerator or denominator contributes only boundedly many punctures. All additive pole orders, genus and tame punctures are bounded by fixed degrees, so the Euler characteristic / Grothendieck–Ogg–Shafarevich formula bounds \(\dim H_c^1\). The relative sheaf has no geometric invariants by the wild simple pole, so \(H_c^2=0\); \(H_c^0=0\) on the connected affine open. Frobenius eigenvalues for \(H_c^1\) have weights \(\le1\) by [Deligne, *La conjecture de Weil II*, Corollary 3.3.4](https://archive.numdam.org/item/PMIHES_1980__52__137_0.pdf). The slice bound is therefore \(O(\sqrt p)\), uniformly in the good frozen first chord and the two source states. The finitely many exceptional first chords are bounded trivially by \(O(p)\); adding \(O(p)\) good first chords yields \(O(p^{3/2})\) for each Gram entry with unequal difference profiles.

If both differences coincide, there are at most six possible complete raw states for that prescribed profile: write \(X=x-d_1,Y=y-d_2\) and meet the irreducible cubic \(C_a\) with
\[
               [f(x)-f(x-d_1)]-[f(y)-f(y-d_2)]=C .
\]
The latter is a nonconstant polynomial of degree two (at least one difference nonzero, in fact both), so Bézout applies; there is no common component. These partners, including each raw diagonal itself, can be bounded trivially by \(O(p^2)\) per Gram entry. Schur on the Hermitian Gram, with \(O(p^2)\) potential states, proves \(\|MM^*\|_{\rm op}\ll p^{7/2}\), hence \(\|M\|_{\rm op}\ll p^{7/4}\). The proof deliberately uses one-curve bounds, not a cancellation estimate in two dimensions.

Optional alternate \(C'=0,H'=0\) exclusions remove boundedly many states on each generic frozen second-chord curve: \(C'\) is a nonconstant cubic in \(U\), and the other numerator is a genuine quadratic in \((U,V)\), with nonzero \(UV\) coefficient. Alternate gap/point-equality masks within a frozen first chord are handled by the bounded exceptional slices \(u,v\) equal to listed source coordinates; the remaining linear exclusions on \(U,V\) remove boundedly many points. Arbitrary unilateral restrictions on complete raw states are just matrix restrictions. For arbitrary additional coupled edge masks there is no assertion.

## 3. Same-prime actual mass comparison and its explicit missing premise

Let \(m_C\) be the real number or absolute weight of genuine crossed rows at fixed exact nonzero \(C\), \(T=\sum_C m_C^2\). At a true old prime \(p\), write \(m_{C,a}\) for its retained symmetric absolute common-score box and let
\[
        b_C=\max_{a,\ {\bf z}\in{\cal X}_{a,C}}
               \sum_{\substack{\text{actual physical crossed rows }E\\
                                 E\bmod p={\bf z}}} w(E).
\]
This is the **full four raw residue state** cap, not just a cap on the two residues \((G,R)\). Fold operators from the actual row Hilbert spaces to the complete raw states have norm at most \(\sqrt{b_C}\); arbitrary crossed-unilateral phase weights are allowed. In particular the sum of absolute actual bilateral signed masses over the same old \(C,a\) satisfies
\[
      \sum_{C,a}|S_{C,a}|
           \ll p^{7/4}\sum_C b_C\sum_a m_{C,a}
           \le p^{7/4}\sum_C b_C m_C.
\tag{3}
\]
Different left and right restrictions can be dominated by the same symmetric absolute stock, using the geometric mean of masses or the same one-side bound. No signed normalization or new prime name is inserted.

In particular a true raw cap \(b_C\le B^2 m_C/p^3\) gives \(O(B^2 T p^{-5/4})\), power-small relative to the actual positive unmasked \(T/p\) at this same prime if \(B^2\le p^{1/4-\varepsilon}\). The independently proved joint \((G,R)\) cap \(m_C p^{-2+\eta}\) alone instead gives only \(T p^{-1/4+\eta}\), **not** a saving at \(T/p\). An actual raw-state supplier at this \(p\), or its explicit low-dimensional alternative, must be established separately. The two raw horizontal differences are unilateral native gates; exact repeated-root rows can be paid on the original stock, and for nonzero true raw differences bad constituent primes can only be dropped by the usual original divisor averages. Likewise \(a=0,a-C=0,p\mid C\) are real gates, not assumed negligible at an arbitrary chosen \(p\). An actual pay of \(Ln^5\) for further coupled pair deletions can be used only as an absolute comparison, and is negligible against (3) on \(T\ge n^{5+\delta}\) with sufficiently small \(p\asymp n^\beta\).

This genuinely attaches a power-saving upper to a mixed **alternate** additive port on the raw-diffuse same-prime branch. The [positive individual mixed rectangles](https://github.com/Su-long-ai/math/blob/d90ea389cb5b4becb53ca93e6240869844fcfb54/notes/support-native-hks-alternate-additive-not-old-fold.md#3-a-real-off-ratio-positive-joint-test-without-a-matching-upper) have not been turned into a sufficient lower on the unchanged actual stock. The signed aggregate gap remains.

[Regression](https://github.com/Su-long-ai/math/blob/e923d5e44e1b7b3b4c9858b909283577e053db3e/experiments/native-hks-alternate-mixed-gram-check.js): 54 native cubic grids, 63,847 complete horizontal-difference state checks, 17,831 first and 17,545 second polar certificates, 31,528 rational surviving branches inside those certificates, and 1,188 sampled mixed Gram entries with a genuine extra rational Kummer word and additive polynomial companion. These are finite checks of the formulas and flags, not replacements for the geometric pole and Weil argument.
