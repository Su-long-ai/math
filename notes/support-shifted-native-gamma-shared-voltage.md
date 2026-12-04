# The genuine literal B09 voltage can share C01's additive frequency without losing the physical receiver

**Exact shifted support and upper, not a lower.** If a real calculation uses the *same* additive Fourier variable for the C01 cubic score code and the original two-port B09 graph voltage, its orthogonality is not the old unshifted C01 relation. The correct **shifted** relation nevertheless has the original physical \(O(n)\) degree on a good globally raw-injective support, even at the historical large first prime for the native coefficients \(\eta=\pm1\). More generally this historical bound holds for any fixed \(\eta\in\mathbb F_p\) when \(p\equiv3\bmod4\), and at root scale for any fixed \(\eta\) by a separate proof. An arbitrary fixed multiple of the difference of the two same-row recut voltages may also be included. This provides a genuine common-additive-frequency block, also for the true two-copy aggregate; it does not assert that a positive scalar or centered B09 lower has actually produced that block.

## 1. Actual orientation and shifted support

Use the [native C01 code](support-native-covariance-shared-projector-arity.md) and the [actual two-port B09 word](support-original-full-hq-fibres-via-two-true-cubic-projections.md). Fix a true exact level \(t\ne0\) with \(p\mid t\), good \(p>3\) for the fixed cubic \(P\), and a physical raw-injective dictionary \(A_p\subset A\). In a native input \(e=(x,y;c,d)\) with \(P(x)-P(y)-P(c)+P(d)=t\), the two chord ports are \((x,y)\) and \((c,d)\), both directed with the same score \(G\bmod p\). For the output \(f=(A,V;B,W)\), the two target ports are \((A,V)\) and \((B,W)\), both of score \(D=p\)-reduction of the literal first target chord score. **\(A,W\) are the positive slots; \(V,B\) the negative slots.** In particular
\[
 \Gamma_f=P(A)+P(W)=P(V)+P(B)\pmod p,\quad
 A_f=\phi(A)+\phi(W),\quad B_f=\phi(V)+\phi(B),\quad
 \phi(X)=3aX^2+2bX .
\]
Here \(a,b\) are the leading and quadratic coefficients of \(P\). Let \(j=x-y,\ k=c-d,\ r=A-V,\ s=B-W\). Throughout count the genuine live chart: the actual source and target gaps are units and the two literal denominators \(j-r,k-s\) are nonzero. The original graph–Mellin chart already excludes zero target gaps. One may impose any further original phase/endpoint/good-score flags.

The literal full graph voltage difference and the same-directed recut difference in these positions are
\[
 H_g(e,f)=(G-D)\!\left(\frac{A-x}{j-r}-\frac{B-c}{k-s}\right),\qquad
 H_c(e,f)=(G-D)\!\left(\frac{r}{j-r}-\frac{s}{k-s}\right).             \tag{1}
\]
In particular (1) is not a sum of recut voltages in a different orientation. The upper below applies to the stated additive transport; it does not identify a further pair-dependent A02 coefficient or other moving denominator with a fixed multiplier.

If at one fixed native \(\eta,\nu\) the same \(\gamma\) really occurs in
\[
 e_p\{\gamma(\Gamma_f-\Gamma_e+\eta H_g(e,f)+\nu H_c(e,f))
       +r_0(\lambda A_f-A_e)+s_0(\lambda^{-1}B_f-B_e)\},
\]
then a genuine complete normalized Haar average in \((\gamma,r_0,s_0)\) leaves the shifted score equality and the two displayed scaled potential equalities. On the union over \(\lambda\ne0\), the necessary conditions include
\[
 \Gamma_f+\eta H_g+\nu H_c=C,\qquad
 (A_f+\alpha)(B_f+\beta)=K.                                         \tag{2}
\]
We allow arbitrary fixed \(C,K,\alpha,\beta\in\mathbb F_p\), because the shifts occur legitimately when one actual record of the [one-Haar aggregate receiver](support-native-covariance-shared-projector-arity.md#5-repair-on-the-genuine-aggregate-support-the-shared-two-state-gram-also-saves-one-power) has already been read. The full two-potential axis means \(A_f,B_f\) are **individually fixed** in addition to the first equation of (2). The same physical Mellin character may decorate every entry, wherever its literal factors are live and independent of the three variables just averaged. No positivity or full-spectrum orthogonality in that character is needed for the upper.

## 2. Any fixed coefficients: absolute per target score, hence the root-scale bound

Fix the actual target score \(D\) modulo \(p\). Its two ordered true chords lie on
\(P(A)-P(V)=D,\ P(B)-P(W)=D\). The first equation of (2) is the sum of one rational function on each of these two curves. At every infinite place where a chord head has pole order \(m>0\), the tail has the same order with tail/head a cube root of unity. If the ratio is not 1, its directed gap has pole \(m\), so both quotients occurring in (1) are bounded. If the ratio is 1, the score identity factors through its gap and the quadratic cofactor has pole \(2m\); the gap therefore tends to zero since \(D\) is fixed. The graph quotient then has pole at most \(m\) and the recut quotient is bounded, with the actual source gap a unit. Thus \(\Gamma_f+\eta H_g+\nu H_c\) still has third-order leading growth from \(P(A)\) and \(P(W)\), separately, irrespective of the two fixed multipliers.

If a curve component survived (2) on the live open, its first chord would have a pole of \(A\): otherwise \(A\) and then \(V\) are constant, and on each component the second chord's rational score-plus-voltage function is nonconstant by the preceding pole argument, so it has only finitely many preimages of the required value. At a pole of \(A\), if the second chord stays finite (even at a pole of its rational denominator), each shifted potential on the left of the second equation of (2) has a pole from \(A,V\) alone. If the second chord also goes to infinity, its pole order must equal that of the first chord, and the leading ratios \(W/A\) and \(B/V\) both have cube \(-1\); neither can have square \(-1\) in characteristic \(p>3\). Thus both shifted potentials have nonzero pole leading terms again. In either case their product contradicts constancy. This rules out every positive-dimensional component of the live fibre. After clearing the original denominators and keeping their nonzero conditions, bounded-degree Bézout (or polynomial inverses for the denominators) gives \(O_P(1)\) points per \(D\), uniformly in the input and fixed multipliers. Global raw injectivity makes this an actual physical count.

Hence \(O_P(p)\) true outputs, sufficient at root scale. This root-scale upper requires that the coefficients be fixed for the receiver (the argument even allows them fixed separately after specifying \(D\)); it does not allow a hidden dependence on the unread target roots.

## 3. The historical improvement: fix one actual target head instead

For a physical \(O(n)\) bound at larger \(p\), fix the one **actual** root \(A\) instead of \(D\). Affinely depress \(P\) for this pole calculation, \(P(z)=a z^3+c z+d_0\); the literal raw difference quotients in (1) are unchanged by translation of all the coordinates. Keep the true \(\phi\)-values: after translating coordinates \(\phi\) has quadratic leading term \(3a z^2\) plus a fixed constant, absorbed in the explicitly allowed shifts, not discarded in the original Gram.

Suppose first that \(W\) has a pole on a component of (2). The first shifted potential has a pole. Therefore \(V,B\) must both go to infinity with the same order and with \(B/V\longrightarrow\omega\) satisfying \(\omega^2=-1\): otherwise their second shifted potential has a pole too. Exact row equality forces \(W\) to have the same order, with \(W/V\longrightarrow z\), where
\[
 z^3=1+\omega^3=1-\omega .
\]
Here \(z\ne0,\ z\ne\omega\). As \(A\) is fixed, the first graph quotient in (1) tends to zero; the second tends to \(\omega/(z-\omega)\). The two recut quotients both tend to \(-1\), so their difference has strictly lower order, even if its multiplier \(\nu\) is arbitrary and fixed. Reading the degree-three pole in the first equation of (2) therefore requires
\[
 \eta=z^3(z-\omega)/\omega.                                         \tag{3}
\]
This excludes the positive-dimensional branch outside the at most six exceptional values in (3). For the native signs there is a direct finite check:
\[
 \begin{array}{c|c|c}
 \eta&z=\omega+\eta\omega/(1-\omega)&\text{necessary exceptional characteristic}\\\hline
 +1&(-1+3\omega)/2&5\omega=9,\quad p=53\\
 -1&(1+\omega)/2& p=5 .
 \end{array}
\]
The last column follows by cubing and comparing with \(1-\omega\), then using \(\omega^2=-1\). For \(\eta=0\), (3) is impossible without any extra prime exclusion. More generally if \(p\equiv3\bmod4\) and \(\eta\in\mathbb F_p\), then \(\omega\notin\mathbb F_p\) and
\(z=[-\eta+(\eta+2)\omega]/2\). Comparing the rational and irrational coefficients of \(z^3=1-\omega\) forces \(\eta^3+6\eta^2+6\eta-4=0\) and \(\eta(\eta^2-6)=0\). For \(\eta=0\) these are impossible; otherwise they force \(3\eta=-8\) and hence \(p=5\), not on this bank.

If \(W\) is constant as well as \(A\), a surviving curve would have \(V,B\) both at infinity with \(B/V\to\omega\), \(\omega^3=-1\), from the fixed opposite pair-sum \(\Gamma_f\). If \(A_f+\alpha\ne0\), the quadratic sum \(B_f+\beta\) then has a pole, impossible. If \(A_f+\alpha=0\), the first equation still cuts: the first graph quotient tends to 0 and the second to \(-1\), while the recut difference has lower order, so for \(\eta\ne0\) the literal graph voltage has a cubic pole against a constant \(\Gamma_f\).

In the pure recut case \(\eta=0,\nu\ne0\), write \(B=\omega V+O(V^{-1})\); that expansion has no constant term by the depressed fixed pair-sum. In the exact recut difference use \(r/(j-r)=-1+j/(j-r)\). Its first two terms in \(V^{-1}\) have coefficients
\[
 j+k/\omega,\qquad -j(j-A)+k(k+W)/\omega^2 .
\]
Because \(G-D\) has a cubic pole, a constant shifted score requires both these coefficients zero. Thus \(k=-\omega j\) and then \(W=\omega A\). Its intersection with \(A_f+\alpha=0\) is a nonzero quadratic in \(A\), since \(1+\omega^2\ne0\), giving at most six exceptional first-root values. Each has only \(O(n)\) actual points even on its exceptional curve: choose one actual \(V\), the same pair-sum fixes \(B\) with at most three roots modulo \(p\), and \(W\) is now fixed. This pays the entire exception. When both multipliers vanish the previous fixed two-potential C01 counting already gives \(O(n)\), including arbitrary shifts \(\alpha,\beta\).

Thus there are only \(O_P(1)\) outputs for every other fixed actual first root \(A\), and \(O(n)\) in total. Reverse degree has the same proof since \(H_g(f,e)=-H_g(e,f)\) while \(H_c(f,e)=H_c(e,f)\): the individual recut reversal corrections \(G-D\) cancel between the two physical ports. Multiplying the reversed score equation by \(-1\) preserves \(\eta\) and changes only \(\nu\) to \(-\nu\). No bound of \(O(n)\) is asserted in this paragraph for an exceptional receiver multiplier from (3); the root-scale theorem in §2 still applies.

## 4. The full two-potential axis and the scaling count

When both individual potentials \(A_f,B_f\) are fixed, there is also an absolute \(O_P(1)\) count across all target rows for \(\eta=\pm1\) (or pure recut). In a hypothetical live curve, \(A\) may be assumed to have a pole: if \(A\) is constant, fixed first potential makes \(W\) constant, and the fixed opposite sum and potential allow only finitely many \(V,B\). At the pole, write \(W/A\to\zeta,\ B/V\to\omega\), with \(\zeta^2=\omega^2=-1\) from the two genuine quadratic sums. All four coordinates have the same pole order by \(\Gamma_f=P(A)+P(W)=P(V)+P(B)\). Put \(\rho=V/A\).

If \(\zeta=\omega\), then \(\rho^3=1\). For \(\rho\ne1\) both genuine gaps grow, the quotients in (1) are bounded, and \(D=P(A)-P(V)\) has order strictly less than the pole of \(\Gamma_f\), contradiction. If \(\rho=1\), the two constants in the potentials need not agree. In the depressed coordinates write
\(A^2+W^2=c_1,\ V^2+B^2=c_2\). If \(c_1\ne c_2\), the identities give \(A-V=O(A^{-1})\) and \(W-B=O(A^{-1})\) by comparing the equal cubic pair-sums and the difference of their squared sums: explicitly
\[
 (A-V)\left(Q(A,V)-\frac{A+V}{W+B}Q(W,B)\right)
  = -(c_1-c_2)\frac{Q(W,B)}{W+B},
 \qquad Q(u,v)=\frac{P(u)-P(v)}{u-v}.
\]
The coefficient on the left has leading \(3a(1-\zeta)A^2\ne0\), the right has at most a simple pole. If \(c_1=c_2\), the same identity forces \(A=V,W=B\), a deleted alias. In the former case both target gaps tend to zero, the graph quotients have at most a simple pole, and \(D\) has at most a simple pole, so the voltage still has lower order than \(\Gamma_f\). This also handles unequal prescribed potentials in the two-state use.

If \(\zeta=-\omega\), then \(\rho^3=\omega\) and \(\rho\ne\pm1\). The two recut leading constants cancel. Comparing the graph voltage and cubic score at this pole would force
\[
 \eta=\omega\frac{\rho^2-1}{\rho^2+1}
\]
(with \(\rho^2+1=0\) already contradictory). This implies \(3\eta^2=1\), by cubing \(\rho^2=(\eta+\omega)/(\omega-\eta)\) and using \(\rho^6=-1\). It is impossible for \(\eta=0,\pm1\) at a good \(p>3\), and also impossible for any \(\eta\in\mathbb F_p\) if \(3\) is nonsquare in that field. These cases give the claimed absolute receiver for the full axis. The unshifted fixed pair-sum argument covers \(\eta=\nu=0\) directly.

In the actual \(\lambda\in\mathbb F_p^\times\) scaling sum a related pair has at most one \(\lambda\) unless both potentials on both sides are zero (or the corresponding **aggregate** potentials in a two-copy block). In that case the \(p-1\) possible scalings multiply only this absolute fibre. Thus the singly weighted four-root kernel has genuine \(O(n^{-1})\) Schur bound at root scale even for this unnormalized \(\lambda\)-axis, and at the historical scale with normalized or unit-entry scaling. Do not count off-axis multiplicity or claim an unnormalized \(p\asymp n^2\) bound without an additional axis cancellation.

For the genuine two-copy kernel from the previous note, keep one shared \((\gamma,r_0,s_0)\) and the actual local additive correction \(H(e,e')\pm H(f,f')\), not two independent Haar triples. After fixing the two actual input records, first choose one output record \(e'\) among the real \(R_t\ll n^2M^{o(1)}\) possibilities. The remaining output \(f'\) faces exactly (2), with its two shifts and constant determined by the already read \(e'\). Thus the forward/reverse degree is \(O(nR_t)\) on the historically good multipliers or at root scale, and the unnormalized all-zero aggregate contribution is \(O(pR_t)\) when the full-axis lemma applies. With the original two-record weight bounded by \(n^{-4}\), the genuine shared-additive aggregate Schur scale is again \(M^{o(1)}n^{-1}\) in the stated regimes. The actual one character only decorates this block. No extra use of the same \(p\)-projector is made.

## 5. True integer signed fixture

At \(P(x)=x^3,\ p=173,\ t=4498\), take
\[
 e=(20,15;7,6),\quad f=(37,19;34,2).
\]
All eight positive roots are signed raw/score clean, all literal B09 factors are live, both exact carries equal \(4498\), and the original rows are different. The codes \((\Gamma,A,B)\) are \((85,97,130)\), \((145,140,53)\). The actual scaled potential match has \(\lambda=39\); the literal voltages are \(H_g=113,H_c=101\). Thus the genuinely shared \(\eta=+1,\nu=0\) additive projector retains this **off-old-\(\Gamma\)** atom, because \(145-85+113=0\pmod{173}\); the old unshifted support would delete it. The forward physical port quotients are \(71,31\), neither invented nor folded into a second character. A reversed-slot realization tests \(\eta=-1\); the original carried example also tests pure recut at \(\nu=145\). The original literal two row sizes are \(2,2\) in each fixture, so the old inverse-row product is \(1/4\) before the original common pad. The full literal quotient \(Q=-(G/D)\theta_1\theta_2\) is \(57\), respectively \(159\); their logs to the same primitive base \(2\bmod173\) are \(60\), respectively \(10\). These verify the replacement of the orthogonality relation with a genuine common nonprincipal character if desired, not a positive-probability lower for the new support.

[Regression](../experiments/check_support_shifted_native_gamma_shared_voltage.js) reads the literal weighted atoms, checks the independent and shared Fourier selectors against the actual phase, and verifies the exceptional asymptotic equations by exact finite arithmetic. The unrestricted scalar eighth remains open.
