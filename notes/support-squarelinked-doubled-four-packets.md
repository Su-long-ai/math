# Square-linked doubled calibrations and four exclusive long prime packets

**Unrestricted \(E_8\) OPEN.** This variant of the [true early common Q/private packet supplier](https://github.com/Su-long-ai/math/blob/e5f4c82b4a0d00bb4cc7ca492738fc9fabe11088/notes/support-cm-complements-paid-small-and-private-long-packets.md) keeps the original symmetric weights but uses two actual **doubled** elliptic abscissae, not the original undoubled \(K_t\)'s. Two calibration integers can be made to have square product, with no extra fixed-power cost. Two more genuine long private packets then divide explicit linear Möbius factors, simultaneously with the original two addition-polynomial packets.

## 1. Actual doubled points and the split integer

At each original level \(s\ne0\), take \(X=L_2(N_E/s)\), \(Y=L_2(N_F/s)\) from the two actual curvature rows on \(E:y^2=x^3-x\). The fixed transformation has degree four; a fixed true \(s,X\) or \(s,Y\) still leaves at most \(L=M^{o(1)}\) physical rows. Write \(X=a_E/b_E,\ Y=a_F/b_F\) in lowest terms with positive denominators and use the actual integers \(S=b_Eb_Fs,\ U=a_E b_Fs,\ V=b_Ea_Fs\) (with \(S\) signed). Let
\[
 K_t=S^4F_{X,Y}(t),\quad
 F_{X,Y}(t)=(X-Y)^2t^2-2(X+Y)(XY-1)t+(XY+1)^2 .
\]
Choose three independent global integers \(\sigma,A,B>0\) in one polynomial-size interval, all fixed after the single averaging step. Set
\[
             t=\sigma A^2,\qquad u=\sigma B^2,\qquad d=\sigma AB,\qquad
             L_\pm=UV+S^2\mp dS(U-V).
\]
Thus \(tu=d^2\) exactly, and the old divided difference becomes
\[
                       uK_t-tK_u=(u-t)L_+L_-.
\]
The signs \(+\) and \(-\) here refer to the two displayed fixed integer factors, not signs selected separately at different primes.

With high-order original reductions, \(S,U,V\) are units at each admissible prime after the usual unary \(s\)-gate (the two doubled abscissae are finite nonbranch). If the true twists of these two points agree, the ordinary roots of \(F_{X,Y}\) are the abscissae of their sums and differences. These group points are themselves doubles, **on the same twist**. Therefore each of the two roots, if unit, has Legendre sign that common twist: \(x([2]P)=(X_0^2+1)^2/(4d_0 Y_0^2)\) on \(d_0Y_0^2=X_0^3-X_0\). This is the physical reason the two calibrations can share the same squarefree multiplier.

Use the usual ordinary conditions \(X\ne Y\), \(XY+1\ne0\), \(X,Y\ne0,\pm1\), and discard possible branch roots of \(F\) in the \(Q,R_1,R_2\) banks. Clearing the denominators, the pair conditions are fixed-degree polynomials of polynomial height. Their exact zeros cost \(Ln^4\): with fixed \(s\) and live \(X\) each restricts \(Y\) to boundedly many rational options, and the transformed row receiver applies; the same is true for unary poles. For any nonzero pair flag, its hostile prime divisors in the positive-power banks are \(O(1)\), so its removal in the reciprocal-weighted source costs a power-small proportion. This is done on the original positive weights, not as an arbitrary mask in a signed operator. Original high-order flags can be screened as in the prior supplier, increasing the starting cutoff by the constant factor two if needed.

## 2. Exact local probabilities, with one global Möbius branch at Q

Write \(Z=(XY+1)/(X-Y)\) on the ordinary chart. The product of the two addition roots is \(Z^2\), whether or not they are rational. If a prime is in the old equal-twist \(Q,R_1,R_2\) rosters, the roots are distinct rational units of the common quadratic sign.

* At \(p\mid Q\), ask for \(t,u\) at the **two different** simple roots, and also \(d=Z\). Choose \(\sigma\) of the common required Legendre sign, a fraction \((p-1)/(2p)\) of residues. For each ordering of the two roots there are four \(A,B\) sign choices; exactly two have \(d=Z\). Thus the joint leading probability is \(2p^{-2}(1-1/p)\). At the lifts require \(v_p(K_t)=v_p(K_u)=v_p(L_+)=1\), which loses \(O(1/p)\) of lifts: the three individual linear derivatives are nonzero (\(t\) in \(A\), \(u\) in \(B\), and \(d\) in \(B\)), so a union bound suffices, without assuming three simultaneous independent derivatives. Here \(L_-\) is a unit.
* At \(p\mid R_1\) require that \(t\) hit one of the two roots with valuation one and that \(u\) avoid both roots; interchange \(t,u\) at \(R_2\). Conditional on the correct \(\sigma\) sign each variable has four leading root residues. The resulting probability is \(2p^{-1}(1+O(1/p))\) per prime, as in the former independent-calibration supplier. Both \(L_\pm\) are units: if \(d^2\) were the product of the roots then \(u=d^2/t\) would be the other root.
* At \(p\mid R_3\) require \(d=Z\), and at \(p\mid R_4\) require \(d=-Z\), with \(K_t,K_u\) both units. No twist equality is needed in these banks. For each fixed prescribed nonzero \(d\) there are \((p-1)^2\) choices of the three units, and \(t=\sigma A^2\) is then uniform in \(\mathbb F_p^\times\) (choose \(A\), set \(\sigma=t/A^2\), then determine \(B\)). Avoid the at most two actual addition roots and the at most two \(t\) for which \(t=u\) (i.e. \(t^2=d^2\)); \(u=d^2/t\) then avoids the roots as well. Require valuation one on just the selected \(L_\pm\) by its nonzero derivative in \(B\), and the other three slots are units. The probability is \(p^{-1}(1+O(1/p))\).

At every genuine \(p\mid Q\) this gives the **same sign** and one global rational map
\[
             Y=\frac{dX-1}{X+d}\pmod p .
\]
The denominator is a unit there: at \(X=-d\), a hit would force \(d^2=-1\); then the ordinary two-root condition and \(XY+1=d(X-Y)\) can be screened by the unary \(X^2+1\ne0\) gate on the high-order doubled point (order four otherwise). Thus \(Q\) fixes the actual global Möbius prediction for the lower abscissa, not a per-prime choice from two rational maps. The **same common Q** is still readable from either full physical shore: \(F_{t,u}(L_2(X))=F_{t,u}(L_2(Y))=0\bmod p\) by the sum/difference identity, with the fixed-degree doubled transformation \(L_2(X)=L_4(N_E/s)\). The numerator of each earlier polynomial is nonzero after the standard exact paid exceptions, and its true positive-power prime supports give \(O(1)\) possible \(Q\)'s. Neither the Möbius relation nor the upper preimage recipe pays a private prime name.

## 3. One joint original positive extraction; genuinely extra primitive support

Take the same \(Q\asymp n^\beta,\ \beta<\delta\) bank as before, and four disjoint fixed-length private bank products in the interval
\[
                 n^{1+\delta-\eta}<R_i<n^{1+\delta},
\]
with fixed exponent margins and all their prime factors in the requested positive, sufficiently small exponent windows. These banks can be chosen disjoint from each other and \(Q\) by disjoint prime scale intervals. Each \(\sum_{R_i}1/R_i\asymp1\). For each choice of all names start from the original symmetric nonnegative row square, with the early unit/high-order screening. Co-bin by the actual quadratic signs at \(Q,R_1,R_2\) only, before imposing the root events. The \(2\) factors in each leading probability for those three slots repay exactly the Cauchy sign loss. The extra \(R_3,R_4\) reciprocal terms do not get another dependent sign mask. With the named pair flags paid before sampling, this leaves expected true marked mass \(\gg T\sum_Q Q^{-2}=T n^{-\beta}/L\).

Use the same three global interval draws modulo the product of the selected prime squares (and only those actual disjoint banks), a fixed polynomial-height modulus. The interval distribution simulates this full three-variable CRT law with uniformly small relative error by fixing its exponent large enough. Hence one truly common \(\sigma,A,B\) yields that original weighted mass. Each octet has boundedly many attachments, all made of actual primes in the four nonzero polynomial-height integers; the first complementary slot also has actual valuation-one at \(L_+\). The private slots are **exclusive**: each is valuation-one on its assigned integer and a unit on the other three. No asynchronous stock intersection or redeclaration of an existing modulus is made.

More concretely write \(K_t/K_u=i/j\) in lowest terms, \(j>0\). The two additional packets \(R_3,R_4\) lie in the literally different integer
\[
                               B^2 i-A^2 j
\]
at exact valuation one: \(u-t\), both \(K\)'s and their common divisor, and \(\sigma\) are units on these primes, while exactly one \(L\) factor has valuation one. Thus these primes really are disjoint from both original private numerator/denominator packets, and occur on an outside linear expression in the *primitive* ratio with a prescribed square coefficient pair. This is not a claim that they occur in the radical of \(ij\) itself or that their names are early priced.

The [centred private CRT Gram](https://github.com/Su-long-ai/math/blob/e1e4f3eea8f2a9cd2e30c522dfd064f13098a1b4/notes/support-early-q-private-crt-centred-gram.md) also applies to this actual four-slot sampling law: conditional on the genuine early residues of \((\sigma,A,B)\), the banks remain disjoint and shared-prime simultaneous hits in a fixed role need a shared root of the same physical \(F_{X,Y}\) polynomial (\(R_1,R_2\)) or equality of the corresponding rational \(Z\) (\(R_3,R_4\)). A fixed true opposite shore allows boundedly many companions for an exact root or exact \(Z\), and any nonzero resultant or rational difference has bounded positive-power prime support. The marginal probabilities above provide the same reciprocal bookkeeping. For the finer native \(Q\)-operator on the doubled source, distinguish phases of \(F_{X,Y}(t)/p\) as actual rational numbers from phases of the padded full integer \(K_t/p\): the \(S^4\) factors are unary for pure multiplicative tests (and cancel in a quotient), but cannot silently be removed from mixed additive modes. No signed contradiction or fine-digit atom gain is claimed.

[Exact physical regression](https://github.com/Su-long-ai/math/blob/6cb591ea116673d66689793198cb1e18f9e5543c/experiments/support-squarelinked-doubled-four-packets.js) uses eight distinct true integer roots on the same \(s=4097\), exactly doubles both rational CM points, and finds one global triple with old complementary \(p=19\) and private \(p=37,61,43,53\) on \(K_t,K_u,L_+,L_-\) respectively. It checks exact valuations and the divided-difference integer identity and its actual primitive-ratio digits.


## 4. When the excess is small, the four private packets do not exhaust even the three linear supports

On this same square-linked stock put \(r=i/j=K_t/K_u\) in lowest terms and \(z=B^2 i-A^2 j\). Given this exact ratio and one actual nonzero chord, the [fixed-pencil receiver](https://github.com/Su-long-ai/math/blob/16b6dcd60cd08d711fadb2a07b38e0da46526356/notes/original-fixed-kummer-pencil-and-two-root-outside-height.md) still reads the real octet at cost \(L\): it first reads the doubled \(X,Y\) at polynomial height by its rational two-torsion curve; take the bounded preimages under the fixed \(L_2\), and then use the true chord to restore the original \(s\) and both physical rows. The finitely many pencil exceptional ratios still cost \(Ln^4\) on the global stock, and the fixed ratio \(z=0\) is paid there (or directly by its two rational curves). All three integers \(i,j,z\) have polynomial height on the actual marks. At the common \(Q\), all three of them are units: \(K_t,K_u,L_+\) have valuation one, \(L_-\), \(u-t\), and \(\sigma\) are units, and the common content of \(K_t,K_u\) cancels the one valuation in the divided difference.

Let an observer of the two true chord roots nominate its earlier prime support as in the fixed-pencil result. Include all primes of \(AB\) as globally known supports as well. Outside them, the squarefree radicals of \(i,j,z\) are pairwise coprime: a common prime of any two forces a common prime of \(i,j\). If the product of the three outside radicals is \(\le H\), the **two smallest** multiply to at most \(H^{2/3}\). There are \(O(H^{2/3}(1+\log H))\) choices for those two positive radicals (and three choices of their positions). Given their support and the earlier support, Rankin's elementary bound on polynomial-height integers lists both signed integers in subpower ways, irrespective of prime powers; it works also for earlier support palettes of size \((\log M)^{1+o(1)}\). The actual linear identity then restores the other integer and \(i/j\) uniquely. Thus the upper on real original records for this outside-radical condition is
\[
                               L(n^4+n^2 H^{2/3}).
\]
This uses the same elementary two-smallest-support principle as [Bernert–Browning–Lichtman–Teräväinen, Proposition 1.1, arXiv:2410.12234v2](https://arxiv.org/pdf/2410.12234), now with the actual earlier support removed and coefficients retained. Their stronger uniform box bound of Theorem 1.2 improves this basic power for \(H=X^\lambda\), \(\lambda>9/11\), with \(X\) bounding the triple heights. The polynomial CRT heights of the present common calibration do **not** put the original records in that improved range uniformly; no such estimate is used here.

Applying the cutoff to the actual common selected marked mass \(\gg Tn^{-\beta}/L\) proves that, on all but power-small relative mass, the three-form union radical outside the earlier chord list exceeds
\[
                                n^{\frac32(3+\delta-\beta-\eta)} .
\]
Each of the four private products is \(<n^{1+\delta}\), and the \(Q\)-primes were already absent. After stripping all four actual products **after the count**, the remaining distinct primes in this three-form union therefore have product
\[
                           >n^{(1-5\delta-3\beta)/2-\eta'}
\]
for any fixed slack \(\eta'>0\), when that exponent is positive. This addresses in particular the small-\(\delta\) regime. It is a three-form union statement: the private \(R_3,R_4\) already lie on \(z\), not on \(i\) or \(j\), and nothing here names the additional primes or ensures a specified side.

More generally for any fixed \(k\ge2\) pairwise nonproportional polynomial-height integral linear forms in the true primitive \((i,j)\), exclude the supports of their pair determinants (and any desired early coefficients). Their outside radicals are then pairwise coprime and the same argument gives \(L(n^4+n^2 H^{2/k})\), because any two linearly independent signed forms read the pair exactly. Exact zero forms simply fix one of boundedly many ratios. This is not a positive supplier of prescribed prime packets on those additional forms.

[Supplemental regression](https://github.com/Su-long-ai/math/blob/68a595555190a724d83d920c29a13f239ce53680/experiments/support-squarelinked-doubled-four-packets.js) verifies that the actual common prime of the eight-root fixture is absent from the primitive three-form support, and separately checks the radical reconstruction on 1,109 coprime signed ratios.


## 5. Early-support avoidance and the true third unary-scale gate

All four private packets can also be kept outside **both** earlier four-root duplication supports. We may require \(W_X=L_2(X),W_Y=L_2(Y)\) nonbranch units in the unary screens (increase the original order threshold by a fixed factor). In the \(R_3,R_4\) roles with \(d=\pm Z\) prescribed, \(u=d^2/t\), and for either \(W=W_X,W_Y\),
\[
 F_{t,u}(W)=W^2(t+u)^2-2(d^2-1)W(t+u)+(d^2+1)^2-4d^2W^2 .
\]
There are at most four \(t\)-residues yielding a zero, since \(W\ne0\). In \(R_1\), after fixing the actual \(t\)-root, \(F_{t,u}(W)\) is a nonzero quadratic in \(u\): its leading coefficient is \((t-W)^2\), with a nonzero linear coefficient \(-4W(W^2-1)\) if \(t=W\). Thus at most two other \(u\)-residues are forbidden per shore. The argument for \(R_2\) is identical with variables reversed. Requiring both univariate earlier numerators to be units only changes the previous local probabilities by \(1-O(1/p)\). The four private outputs may therefore be made genuinely outside the two **whole** early duplication supports, not just disjoint from the selected \(Q\).

On an ordinary complementary \(p\mid Q\), the truly shifted-zero unary loci from the [primitive product operator](https://github.com/Su-long-ai/math/blob/b172107c119baf0046f7b7a9138e4c48cf9fa048/notes/support-early-q-complementary-primitive-operator.md) are exactly the vanishing loci modulo \(p^2\) of these respective earlier numerators. Indeed \((F_{X,Y}(t),F_{X,Y}(u))\) has unit Jacobian on its ordinary complementary lift, so there is a unique simultaneous zero lift \(X_*,Y_*\) modulo \(p^2\). Then \(F_{t,u}(L_2(X_*))=F_{t,u}(L_2(Y_*))=0\) by the exact sum/difference relation, and each is a simple zero in the designated raw abscissa variable (the two roots are distinct and the doubling derivative is a unit on the high-order chart). Thus the zero shifted \(X\)-digit is literally the early \(p^2\)-zero test, and likewise for \(Y\). The optional true unary removals of these two centers still have \(1-O(1/p)\) cost in the positive CRT extraction: conditioned on the leading compatible \(\sigma,A,B\) values, the two normalized \(K\)-digits have independent linear derivatives in the \(A,B\) lifts, so each center is just one nontrivial affine hyperplane in these lifts.

The extra genuine \(v_p(L_+)=1\) mask on Q does not break the primitive operator for the declared rational chart. In true top-digit coordinates it excludes one affine line: at the simultaneous complementary zero its constant term vanishes by the divided difference, and both slopes of \(\lambda_+=L_+/S^2=XY+1-d(X-Y)\) are units there, since \(\partial_Y\lambda_+=X+d\) and \(\partial_X\lambda_+=-(1+d^2)/(X+d)\). Thus at the prime measure this mask removes a bounded-degree matching matrix. At prime-power precision the added zero test depends only on the first residues, so every top-shift cancellation and final frequency-fibre bound of the complementary operator survives unchanged. The same single-primitive proof also works for \(\chi(\lambda_+/p)\) with the other native unit holes and arbitrary rational-chart additive linear calibrations. Pure multiplicative factors absorb \(S^2\) or \(S^4\) as unary weights; the integer mixed additive phase still needs its actual varying denominators.

[Final finite regression](https://github.com/Su-long-ai/math/blob/369fedde8c0f256ca9cdbaa1e7be67c460043a81/experiments/support-squarelinked-doubled-four-packets.js) checks the four outside-early-unit marks, the exact two unary \(p^2\) centers, and all 306 jointly live top-digit states of the true third-line chart at \(p=19\).


## 6. The whole supplier also works on the original, undoubled, mixed phase

Doubling is **not needed for the positive square-link**. With the original \(X=N_E/s,\ Y=N_F/s\), equal actual nonbranch local twists still give two distinct rational roots of \(F_{X,Y}(t)\). Their product is \(Z^2\) by the exact ordinary formula, so their Legendre signs coincide whenever both are units, regardless of the common *twist's* sign. Choose the residue sign of the random multiplier \(\sigma\) to match this common **root** sign. The leading probabilities and nonzero derivative lifts in §2 are identical. In particular the whole joint source, the outside-both-early-support refinements, the one globally consistent \(Q\) Möbius branch, and all four exclusive private banks hold with the exact original unpadded \(S=s,\ U=N_E,\ V=N_F\). High-order flags still ensure nonbranch \(W_X=L_2(X)\) and \(W_Y=L_2(Y)\) in the early tests. The three-form primitive ratio support price of §4 applies directly to the original pencil.

Here \(s^4\) is fixed on the entire genuine symmetric level, so the actual primitive additive phases of the original full integer \(K_t/p\) require **no denominator replacement** in the \(Q\)-operator. The centred private-mark Gram transfer is still valid for this square-linked law; only its fine-digit mean bound or an above-null lower remains unproved. The independent no-padding angular two-root decoder in the [doubled Möbius note](https://github.com/Su-long-ai/math/blob/f43fec516582f92ac54b570c409a71f3be58645a/notes/support-double-abscissa-mobius-split-decoder.md) uses the two doubled square identities, and is **not** claimed for this undoubled angular ratio. The absolutely padded single split factor, when that deliberate large-coefficient convention is permitted, still decodes by the same digit argument, now with \(W=s(N_E-N_F)\).

[Separate undoubled regression](https://github.com/Su-long-ai/math/blob/3953ff01e03ca61b259a32198442a4c15406fb15/experiments/support-squarelinked-original-four-packets.js) verifies the literal old and four private valuation slots on eight distinct original raw roots, with no elliptic multiple substituted. It also exhibits six ordinary reductions where the two addition roots have the same sign as each other but **not** the twist sign, so replacing the root sign by the twist sign in this variant would be incorrect.
