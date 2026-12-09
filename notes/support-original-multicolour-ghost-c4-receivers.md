# Multicolour native ghost four-cycles: exact signature multiplicities

**Unrestricted cubic eighth moment OPEN.** This gives real \(L^2\), not just a mean, for centred off-diagonal four-cycles containing more than one native prime, after the [one-clock polynomial-conductor high wild ghost insertion](https://github.com/Su-long-ai/math/blob/a38c77deb7a680a4eef20254afa97ec3091abd3c/notes/support-original-one-clock-high-wild-ghost-word.md). It is not a bound for the old undecorated kernel or for every monochromatic off-diagonal. It does not assert that any actual coloured pattern has particular density.

## 1. Which object is being averaged

Fix one exact true level \(C\ne0\). For the physical \(2\times2\) rectangle let the rows be \(E_0,E_1\) and the columns \(F_0,F_1\), each an actual 4-root quartet. Write the exact upper scores as \(g,g'\) and \(h,h'\). The exact lower scores on all vertices are upper score minus \(C\). Put
\[
 t=g-h,\quad x=h'-h,\quad y=g'-g,\quad s=g'-h'=t+y-x .
\]
The four actual lags are \(t,t-x,t+y,s\), nonzero. Use signs \(+,-,-,+\) on the positions \(00,01,10,11\). Every assigned colour \(p\) is its genuine original ordinary prime dividing that position's true integer lag. Assume the usual old score units (upper, lower, and individual) at the assigned prime, signed score injection on the physical palette, and full privacy of the 16 signed raw scores as used by the positions. In particular within either shore corresponding distinct rows have distinct individual coordinates, and within each real upper or lower signed pair its two scores differ. The formal exact-sublevel clone \(x=y=0\) can still occur despite this privacy. Nothing below prices the initial choice of the named attached primes.

Let \(U_i(ef)=1-t_{ef}/A_i(ef)\), where \(A_i\) is the signed raw score at the \(i\)-th ghost slot of this actual edge. In the four source slots the signed upper pair sums to the upper score and the signed lower pair to the lower score; in the four target slots these signed sums are negatives, consistent with the two original lag quartets. At each colour retain the ordered eight-vector of actual products/ratios of the \(U_i\)'s across that colour's positions. Call the prime-labelled list the exact signature. Overheight wild orthogonality on the same frozen ordinary clock, using (1a) of the cited note, makes two monomials orthogonal unless their signatures agree. There are only eight physical factors per slot in a comparison, so the same polynomial conductor suffices. All weights may be arbitrary pre-fixed complex numbers on these actual marked four-walks.

Two elementary signature facts are used repeatedly:
1. At fixed \(C\), equality of two complete edge vectors forces equality of the actual marked physical edge, when the prime is the same. Indeed \(1-t/A_i=1-s/A_i'\) gives \(A_i'=(s/t)A_i\) for all slots. The signed source level is also multiplied by \(s/t\), so \(C\ne0\) gives equality, then score injection reads the roots. An edge vector never equals all 1. Also a product of two **same-sign** whole edge vectors cannot be all 1: the equality \(U_iU_i'=1\) gives \(A_i'=s-(s/t)A_i\); summing over a real 4-slot lag quartet would give \(s=3s\).
2. An adjacent \(+\) and \(-\) pair is a genuine wedge sharing a whole physical vertex. Its full ratio vector is nontrivial by the first fact (the other vertices are distinct). An opposite same-sign pair gives a nontrivial product by the second assertion of that fact. The three-edge case is nontrivial by §3 below.

Accordingly for each multicolour pattern the set of actual prime names in a signature is itself readable: a name unmatched in two compared patterns is nonprincipal. Partition by the finitely many multiplicity/position patterns and the order of the prime names within a pattern; use the triangle inequality in \(L^2\) to reassemble these finitely many cases. Within a fixed type, if the exact signature has at most \(J\) actual representatives, the centred \(L^2\) square is at most \(J\sum |w|^2\). This upper pertains to the actual physical rectangle weights, not to the volume of any completed finite-field cube.

## 2. Rainbow and two-singleton cases: bounded or divisor-sized

A rainbow signature has every full physical marked edge fixed by the first fact. There is only a bounded orientation multiplicity, so \(J=O(1)\).

For a type \(2+1+1\), the two singleton edges are likewise fixed. If opposite they already give all four physical vertices. If adjacent, they reveal three actual vertices. Consider the two remaining positions at the repeated prime, a true wedge with one unknown physical vertex and the two known opposing vertices. If the known opposite upper scores differ, the general wedge decoder in §4 applies. If they have the same upper score, the two lags through the unknown vertex coincide. Fix a signed score pair \(B\ne B'\) from one literal slot of the two known opposite vertices. Its ratio \((1-\tau/B)/(1-\tau/B')\) is a nonconstant Möbius function of the same unknown exact lag \(\tau\). This fixes \(\tau\) and the exact \(C,G\) of the missing quartet. The two nonzero binary scores cost only \(\mathcal L\) completions. The same reasoning holds with row and column exchanged. Thus \(J\ll\mathcal L\).

## 3. Three plus one: one actual anchor and a proper rational equation

After arranging the singleton edge at \(00\) (conjugate the orientation if necessary), it is exactly known from its colour. Write \(A_i\) for the four signed source scores of \(E_0\), and let the repeated colour's word be the exact vector
\[
          K_i=U_i(11)/[U_i(01)U_i(10)].
\]
Although this colour is not assigned to the anchor edge, it **truly** divides its lag \(t\): it divides the other three real lags, and those lags have the exact zero-sum identity \(t+s=(t-x)+(t+y)\). The known source \(E_0\) and target \(F_0\) have their needed repeated-prime unit conditions from the \(01\) and \(10\) positions. No arbitrary second mark is being introduced.

Suppose \(x\ne0\); put \(d=g'-h\). The source-slot formulas give
\[
    A_i'= d+m_i(x),\qquad m_i(x)=\frac{(A_i/K_i)x}{x+\gamma_i},\qquad
             \gamma_i=A_i-t-A_i/K_i .
\]
In particular the unknown \(x\) must satisfy
\[
             m_1(x)+m_2(x)-m_3(x)-m_4(x)=C.                   \tag{1}
\]
All denominators at actual \(x\) are valid: the equation before inversion is \(K_i(1-(t-x)/A_i)-1=x/(A_i'-d)\), with \(x\ne0\) and \(U_i(10)\) nonzero. For any possible exact \(x\), these formulas read \(g'\) from the upper sum (or \(d=h-m_1-m_2\)), and the full remaining quartets cost \(\mathcal L\).

Equation (1) is not an identity on any nonclonal live private rectangle. Let \(\sigma=(+,+,-,-)\). At \(x=0\), only \(\gamma_i=0\) contribute; their values are \(A_i-t\). For an identity, the complementary subset \(J=\{i:\gamma_i\ne0\}\) must satisfy \(\sum_{J}\sigma_i(A_i-t)=0\). If \(|J|=1\) this says \(A_i=t\), impossible by the repeated-prime unit and actual \(q\mid t\). If \(|J|=2\) with opposite signs it forces equality of distinct signed scores; with same signs it gives \(g=2t\) or \(g-C=2t\), impossible by the same true prime's score units. If \(|J|=3\), for the three simple nonzero poles to cancel they must all be at the same nonzero \(-\gamma\); otherwise some pole is alone. But their numerator coefficients have signed sum
\[
       \sum_{i\in J}\sigma_i(A_i/K_i)
       =-\gamma\sum_{i\in J}\sigma_i\ne0,
\]
so that common pole does not cancel. If \(|J|=4\), the value of (1) at zero is 0, not \(C\). Finally \(|J|=0\) makes \(A_i'=A_i+(g'-g)\) for all four source slots and the upper pair sum gives \(g'=g\); this forces actual \(E_0=E_1\), not an off-diagonal. Thus \(x\) is one of a bounded number of roots. If \(x=0\) but \(y\ne0\), transpose the actual shores, negate the lag and change the slot signs together; the literal units stay the same after their roles are moved. The same proof applies. The case \(x=y=0\) is treated at the end.

The repeated word cannot be principal even before paying its fibre. If \(x\ne0\) and \(K_i=1\) for every \(i\), (1) becomes \(C x/(x-t)=C\), impossible for \(t,C\ne0\) (and \(x=t\) would be the excluded zero lag \(01\)). If \(x=0\), the source slots of the repeated word equal \(1/U_i(00)\), not 1. This proves \(J\ll\mathcal L\) and the nontrivial-colour assertion including exact ties.

## 4. Adjacent two plus two: including a whole exact-score tie on one shore

After a transposition if needed the two same-colour pairs are the two physical row wedges. If \(h\ne h'\), for one wedge let the true lags be \(t_0,s_0\) and its signed source scores \(A_i\). Its source ratios are
\[
   R_i=(A_i-t_0)/(A_i-s_0),\qquad
   u_i=\frac1{R_i-1},\quad A_i=s_0+(s_0-t_0)u_i .
\]
All are defined as \(h\ne h'\). Two signed pair sums give
\[
 s_0-t_0=C/(u_1+u_2-u_3-u_4).
\]
Two same-sign individual source score slots, one upper and one lower, now have an explicitly given nonzero exact difference from the ratios. The genuine cubic difference divisor bound pays \(\mathcal L\) ways to realize this pair of raw roots. It determines \(s_0\), the whole source scores, and both exact target upper scores. Each complete target is again a nonzero exact-binary-score receiver. This gives \(\mathcal L\) per two-colour signature after using both known wedge outputs, and is not dependent on paying a prime name.

If \(h=h'\) but \(g\ne g'\), the two row lag values \(t,s\) differ. Each target slot gives the two actual ratios
\[
 R_i(t)=(1-t/B_i)/(1-t/B_i'),\qquad R_i(s)=(1-s/B_i)/(1-s/B_i')
\]
(up to known inversion of a whole wedge orientation). All their deviations from 1 are nonzero by actual slot privacy. Put \(v_i=(R_i(t)-1)/(R_i(s)-1)\), and \(w_i\) the same quotient with reciprocal \(R\)'s. Then
\[
 v_i=\frac ts\,\frac{B_i'-s}{B_i'-t},\quad
 w_i=\frac ts\,\frac{B_i-s}{B_i-t},\quad
 \frac{B_i'}t=\frac{v_i-1}{v_i-\lambda},\quad
 \frac{B_i}t=\frac{w_i-1}{w_i-\lambda},\quad\lambda=t/s .
\]
All \(v_i,w_i\ne1\), since \(t\ne s\) and each score is nonzero. Equality of the two target upper signed sums gives
\[
 \sum_{i=1}^2\frac{v_i-1}{v_i-\lambda}
   =\sum_{i=1}^2\frac{w_i-1}{w_i-\lambda}.                     \tag{2}
\]
This is a proper rational equation: identical sides would give the same two pole multisets with multiplicities, since the residue at each pole \(r\) is a fixed nonzero multiple of \(r-1\). Inverting the true Möbius map at \(t,s\) would give the same two physical signed score values in both target pairs, forbidden by privacy. So \(\lambda\) has boundedly many choices; the upper minus lower target signed score gap is \(-C\), which fixes \(t\). This reads all four exact upper scores and pays \(\mathcal L\) true rectangles. The repeated orientations were genuine charts and the two G ties were not silently discarded. Hence \(J\ll\mathcal L\) outside the double exact ties.

## 5. Opposite two plus two: two true raw roots and an integer divisor

Let \(p\) occupy the \(00,11\) positions and \(q\ne p\) the \(01,10\) positions. At each slot write \(K_i=U_i(00)U_i(11)\), \(L_i=U_i(01)U_i(10)\), \(D_i=K_i-L_i\), using the known inverse of the negative-sign colour's word. In a source slot with signed scores \(A_i,A_i'\) on the two rows,
\[
                  D_i A_i A_i'=x(A_i-A_i'+y).                 \tag{3}
\]
Suppose \(x\ne0\) (otherwise transpose the physical shores as above unless both ties). Reveal **one corresponding actual source raw root from each of the two rows**, in one upper slot. Their two signed scores \(A,A'\) are now fixed. The right side of (3) is an actual nonzero integer: \(A-A'+y\) is the change in the other signed upper slot, nonzero by privacy. Thus \(x\) divides the fixed polynomial-height integer \(D AA'\). If the fixed rational value is not a nonzero integer the prefix has no actual completion. Each divisor fixes \(y=A'-A+D AA'/x\); a fixed source product \(K\) now fixes \(t\) up to two choices by the monic quadratic \((A-t)(A'-t-y+x)=KAA'\).

To read one of the remaining signed source scores \(Z\), combine its two supplied product readings with (3); its primed mate is \(x(Z+y)/(D_i Z+x)\) wherever that denominator is nonzero. Substitution into the \(K_i\) equation yields the polynomial
\[
 (Z-t)\big[(x-sD_i)Z+x(y-s)\big]-K_i xZ(Z+y)=0 .
\]
Its constant term is \(-tx(x-t)\ne0\) by the true lag gates. The possible exceptional denominator zero already specifies the one value \(Z=-y\); it cannot give a family of values. Hence each source slot has \(O(1)\) possible scores. Their true upper sum reads \(g\), and \(g'=g+y,\ h=g-t,\ h'=h+x\) follow, permitting \(\mathcal L\) actual complete quartets from the nonzero exact scores and palette. No independent target polynomial assertion when \(y=0\) is needed. The two revealed raw roots cost at most \(n^2\) actual choices. Thus \(J\ll\mathcal L n^2\), with no losses in the number of same-prime labels or an unknown extra head. In a dense \(m\)-by-\(m\) physical block this gives \(L^2\)-norm \(\ll\mathcal L n m^2\) for bounded weights and one mark per entry, below the natural self trace \(m^3\) when \(m\gg n^{1+\eta}\). For a sparse mask use the actual \(\sum |w|^2\) and actual self trace instead; no density-free gain is asserted.

## 6. Exact score clones, regressions, and scope

For a fixed initial marked edge, rectangles with \(x=y=0\) have at most \(\mathcal L^2\) choices of the other two physical vertices, by the nonzero exact binary scores. Over the actually attached prime names, each nonzero true lag has \(\mathcal L\) divisors; the four associated labels therefore give at most a subpower loss. This pays the raw contribution of all such clones by \(\mathcal L \sum |B(E,F;p)|^4\) when the motif weight is the product of four frozen matrix entries, by the four-factor arithmetic–geometric mean inequality. For arbitrary motif weights the literal clone estimate is \(\sum_{\text{clones}}|w|\). It is not asserted as a fake orthogonality result.

The [exact finite regression](https://github.com/Su-long-ai/math/blob/0bbc2afdc70bca1268fc90514811e3d3ec440d05/experiments/check_original_multicolour_ghost_c4_receivers.js) verifies: (i) a true \(3+1\) case at the actually attached \(347,53\), including ordinary divisibility of the singleton lag by the repeat colour; (ii) a real adjacent \(2+2\) exact one-shore tie at \(1112143,20483\); and (iii) a fully private opposite \(2+2\) at the actual \(53,47\) with \(x,y\ne0\), verifying all four exact integer divisor equations and quadratic constants. The true original literal \(H',I\) are nonzero on all measured edges of each fixture.

All conclusions concern the high literal ghost insertion, not arbitrary extrapolation to \(H',I\) by replacing its frequencies with the new word. The monochromatic distinct-score \(L^2\) variance, and any genuine positive excess above self for the undecorated original statistic, are not proved by this note.
