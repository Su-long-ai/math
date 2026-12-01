# Elementary actual six-pin bound on the full two-center line branch

This replaces the weighted joint-moment line bound in section 7 of independent-separation-many-clusters. It works even when the fixed offset patterns span the whole macroheight. Let two distinct index labels i,j supply all eight actual slots, four per sign, with opposite nonzero occupancies \(m,-m\), choose orientation \(1\le m\le4\). Offset variables come from given sets of sizes \(b_i,b_j\), of polynomial height in X. Their center equation, on any rational line \(C_j=C_i+t\), gives equality of the combined first three index moments after shifting the j-offsets by t; \(t\) is already uniquely determined by the ordinary moment equality. Conversely those three conditions suffice for equality as an identity in the common center for any fixed cubic. Count only genuine witnesses where no actual offset on either side of the i group coincides with an actual offset in the shifted j group. This follows by canonical deduplication for random set unions and does not demand all candidate underlying patterns be disjoint.

A within-group same-index opposite-sign cancellation is also impossible on this line: remove it unchanged from the moment identity and at most three slots per sign remain. The shared first three power sums give identical combined multisets by Newton. Cross-group physical disjointness would then give balanced multisets within each group separately, contrary to the occupancies \(m,-m\). This argument does not exclude same-side repetitions, which are allowed in every part below.

Write \(h,k,\ell\) for signed moments in a single group with nonzero net count j. Its signed mean is \(\mu=h/j\), its centered second sum is \(K=k-h^2/j\), and third is \(L=\ell-3hk/j+2h^3/j^2\), invariant under translating that entire group. The ordinary condition fixes \(t=\mu_i-\mu_j\), and the remaining two equations on the line are \(K_i+K_j=0,\ L_i+L_j=0\). For the estimate pin six genuine offsets, except where specified differently for a singleton group. All fixed-degree rational denominators below divide powers of the integers \(1,\ldots,4\) and therefore cause no height loss.

## 1. Net occupancy at least two

Expose one actual positive index \(x\) from group i and one actual negative index \(y\) from group j; these are the two unknown offsets. The other six are pinned. If \(m\ge2\), the pinned groups have signed net counts \(m-1,-(m-1)\); choose their respective signed means \(x_0,y_0\) as basepoints. Let \(u=x-x_0,\ v=y-y_0\). Let \(A,B\) be the pinned signed second powers after their own mean shifts, \(U,V\) the corresponding third powers. Their pinned first sums are now zero. The centered full moments are exactly
\[
 K_i=A+\frac{m-1}{m}u^2,\quad
 K_j=B-\frac{m-1}{m}v^2,\quad
 L_i=U-\frac{3A}{m}u+c_m u^3,\quad
 L_j=V-\frac{3B}{m}v-c_m v^3,\quad
 c_m=\frac{(m-1)(m-2)}{m^2}.
\]
Thus the second moment condition gives a fixed difference \(u^2-v^2\). If nonzero, clear fixed denominators and factor directly into its two nonzero factors; the usual integer divisor bound gives \(O_\eta(X^\eta)\) choices.

If it is zero, \(A+B=0\) and \(v=\pm u\). The signed means of the full groups are \(x_0+u/m\) and \(y_0+v/m\); the required translation is \(t=x_0-y_0+(u-v)/m\). With \(v=u\), the unexposed actual i-offset \(x=x_0+u\) equals the translated j-offset \(y+t\), forbidden. With \(v=-u\), the third moment equation becomes
\[
                      U+V-\frac{6A}{m}u+2c_m u^3=0.
\]
This is always a nonzero cubic for \(m\ge3\). For \(m=2\) it is finite unless \(A=B=0\) and the constant also vanishes. In that last case at least one pinned group has at most three slots (they have six in total), signed net count 1 or -1, and signed first and second powers both zero in its centered offsets. Append a virtual zero to the minority side. Its two enlarged multisets of size at most two coincide by their two power sums, so its real majority has a pinned offset zero. If this occurs in group i, the j group's unexposed shifted point \(y+t=(y_0-u)+(x_0-y_0+u)=x_0\) equals that pinned root; if in group j, its zero shifted point \(y_0+t=x_0+u=x\) equals the unexposed i point. Both contradict actual cross-label disjointness. This proves the claimed subpower completions for net occupancy at least two, without a bounded chart degree other than the moment degrees.

## 2. Net occupancy one, three and five slots

Both groups have odd size. When their sizes are three and five (either order), leave an actual positive \(x\) from net \(+1\) group i and an actual negative \(y\) from net \(-1\) group j. Pin the other six. Write \(A,B\) for the two pinned signed first sums, \(P,Q\) for their pinned signed squares, \(U,V\) for their pinned signed cubes. Their net counts are both zero. The full centered second moment identity is linear:
\[
                     2Ax+2By=P+Q-A^2+B^2.
\]
Expansion of \(L_i+L_j\) using the definition above gives quadratic part \(3(Ax^2+By^2)\). More precisely the x-linear term is \((-3P+6A^2)x\), and the y-linear is \((-3Q-6B^2)y\); the constants are fixed pinned values. The smaller pinned group has one slot per sign and no actual opposite cancellation, so at least one of \(A,B\) is nonzero.

If both are nonzero and \(A+B\ne0\), substitution into the cubic-centered identity leaves a quadratic with leading coefficient \(3A(A+B)/B\ne0\) in x, hence at most two completions. If \(A+B=0\), the actual means require \(t=(A+x)+(B-y)=x-y\), so the two still-unexposed physical roots coincide across labels, prohibited. If one of \(A,B\) is zero, the corresponding pinned group must be the larger one (four slots, two by each sign). Its signed squares cannot also vanish: equal side sums and squared sums would force matching multisets of size two, violating the within-group opposite cancellation already excluded. The second identity fixes the other variable, and the free variable has nonzero linear coefficient \(-3P\) or \(-3Q\) in the third-centered identity. This gives at most one actual lift.

## 3. Net occupancy one, one and seven slots

Reverse all signs if necessary so the singleton is positive, with actual offset \(x\) in group i. The seven-slot group j has three positives and four negatives. In its own offset coordinates, the real singleton appears at the virtual value \(w=x-t\), uniquely fixed from the combined signed ordinary equality. Thus \(w\), the three positive j-offsets, and the four negative j-offsets have identical first three sums across the two sides. In particular w must differ from all represented j-offsets by actual cross-label disjointness (not just from the other sign).

Choose the actual singleton index (\(b_i\) choices), pin the three positive and any two negative j-offsets (\(b_j^5\) choices), and call their signed differences of moments \(A,B,C\). Then the two unexposed negative j-offsets \(f,g\) satisfy
\[
              f+g=w+A,\quad f^2+g^2=w^2+B,\quad
              f^3+g^3=w^3+C.
\]
Using \(2(f^3+g^3)=3(f+g)(f^2+g^2)-(f+g)^3\) gives
\[
                           3(B-A^2)w=2C-3BA+A^3.
\]
If the coefficient is nonzero, w and then the remaining two values are determined up to order. If it vanishes with a nonzero RHS there is no point; if both vanish, the same first two equations give \(\{f,g\}=\{w,A\}\), forbidden because w would equal a represented actual j-offset. This proves bounded lifts, with the true translation t then pinned by the first moment.

## Exact/random-placement consequence

On every permitted full-eight two-label line, there are only \(O_\eta(X^\eta)\) underlying completions after six genuine index pins. In sections 1–2, if the groups have r_i,r_j slots, the two pin exponent counts are \(r_i-1,r_j-1\), positive and summing to six. In section 3 they are 1 and 5. Over all patterns these choices therefore total at most \(O_\eta(X^\eta n^2 b_*^4)\), since \(\sum_i b_i^e\le n b_*^{e-1}\) for e≥1, and the role choices are bounded. For each completed shape, the exact rational line \(C_j=C_i+t\) has probability at most \(O(X^{-1})\) for independent uniform integer centers (and no integer point if t is nonintegral). Its expected cost at \(X\asymp n^2\) is at most \(O_\eta(X^\eta b_*^4)\). Thus this genuine overlap compensation is independent of both the macro count K and offset width H; it does not even require weighted Vinogradov input. It is a constraint on an exact rational line of the two center variables, not on the arbitrary fixed-level fibre.
