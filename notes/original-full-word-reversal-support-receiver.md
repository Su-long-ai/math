# Full literal checkerboard reversal ratios receive fresh crossing-score support

This connects the [reduced moving-secant denominator receiver](original-moving-secant-reduced-denominator-receiver.md) and its [fresh radical bound](original-robust-fresh-secant-radical.md) to actual complete multiplicative words. It is a support/valuation statement on the original eight integers, not a substitution of a head factor for a full V in a signed operator.

Use the exact cube face notation and complete V_a from [the six-middle-edge identity](https://github.com/Su-long-ai/math/blob/main/notes/original-three-complete-recut-quadratic-hexagon.md). Let P_1,...,P_4 be the four positive slots and N_1,...,N_4 the negative slots in the original scalar equality (the second original row contributes with its sign reversed). Write s(z)=f(z). All eight roots are private on the injective positive tail. We may put these same eight roots on cube vertices by any fixed bijections of the plus and minus slots to the even and odd vertices respectively, without changing the original exact scalar equation or its weight. The three physical recut levels can change; we never re-sample the old outer record measure.

## 1. Exact reversal cancels every face determinant

For a face phi(x,y;u,v)=(f(u)-f(x))*N/D, reverse both chords: (x,y;u,v)->(y,x;v,u). Both N and D change sign, so the exact ratio of the reversed face to the old face is
    (f(v)-f(y))/(f(u)-f(x)).
Consequently for a complete V_a=A_ac/A_ab, with A_ad the product of the two oriented faces with chord direction a compared along d, reversing the entire a-axis gives the exact rational quotient
    V_a^rev/V_a =
       product_(c-edges at a=1) score difference
       * product_(b-edges at a=0) score difference
       / [product_(c-edges at a=0) score difference
          * product_(b-edges at a=1) score difference].
Orient edges by increasing bits. Signs are included in this identity, though irrelevant to prime valuations. No face is partially replaced in a V observable; this is a ratio of two whole literal words.

In particular the 16-dimensional integer exponent vector on the opposite-sign score differences has zero row and column sums: each vertex has one incident b-edge and one c-edge with opposite coefficients. The vector is nonzero.

## 2. All physical recuts span the nine-dimensional cycle space

Fix one a and take the reversal quotient for each of the 4!*4! fixed physical plus/minus cube assignments (a bounded family; many redundant). Their exponent vectors span over Q the full space of 4-by-4 matrices with zero row and column sums. Proof: let V be the nonzero initial exponent matrix. Some mixed 2-by-2 difference of its entries is nonzero, since a matrix with all mixed differences zero has the form r_i+c_j and its zero row/column sums would force V=0. Apply (1-row_swap)(1-column_swap) to V using the two chosen rows and columns. This gives a nonzero integer multiple of the associated four-entry elementary rectangle vector. All its row/column permutations are also in the span, and those elementary rectangles span the whole cycle space. This proof supplies a fixed rational linear combination for every rectangle, independent of A, p, t and height. Equivalently nine linearly independent physical assignments suffice (with the corresponding nine whole-word reversal pairs).

For a genuine prime p let w_ij=v_p(f(P_i)-f(N_j)). Suppose all the above reversal quotients are p-units. Their cycle-space span implies w_ij=alpha_i+beta_j, by vanishing of every mixed rectangle difference.

Let the actual four-root original source E be exposed. Exclude the finitely supported polynomial-height integer B_E^0 formed from all six differences between its four actual scores (include same-sign source pairs as well as opposite-sign ones). At p outside B_E^0 the two known plus scores and two known minus scores are pairwise distinct mod p. Their source 2-by-2 opposite-sign block has w=0. For any other plus score at least one of the two known minus scores is distinct mod p, so one of its two entries to the known minus scores is zero; the additive-potential representation makes the two entries equal, hence both zero. The same argument applies to any other minus score against the two known plus scores. Every entry w_ij is then zero.

Thus **every prime outside the known source support that divides any opposite-sign raw score difference is detected by at least one actual full-word reversal quotient on the very same eight roots**. This is independent of odd/even valuation, determinant cancellation, and local squareclass tests. Quantitatively each w_ij outside B_E^0 is bounded by a fixed constant times the largest absolute valuation of the quotients: choose one known opposite score on each shore giving zero entries; w_ij is exactly that mixed rectangle difference, whose fixed rational linear combination of quotient valuations was proved above.

## 3. The real fresh radical of a normalized face is paid by full-word support names

For the crossing face (x,y;u,v) comparing two chords in the original t grouping, the displacements a=u-x,b=v-y connect opposite GLOBAL signs, including after the fixed target transpose. The normalized secant denominator q=den(D/(ab)) divides lcm(|a|,|b|). Any p|q divides a corresponding raw difference and hence its actual cubic-score difference. Outside B_E^0, section 2 detects that prime in at least one reversal quotient. The same argument with valuations bounds v_p(q) by a fixed multiple of the largest absolute quotient valuation.

All full words and quotients have polynomial height (constant family). Exact undefined faces anywhere in this bounded family cost O(T*n^(-1/2+o(1))) by [the improved hole theorem](original-native-exact-face-divisor-bound.md): for each fixed recut grouping, apply that theorem to its nonzero level; zero recut levels cost L*n^4 by the exact binary difference/sum fibres. A bounded relabeling of the eight original roots preserves the exact collision count; no change of measure is used. The raw repeats have the same earlier T-dependent payment.

Let QV(E,F) be the product of the nonzero absolute numerators and positive denominators of the fixed full-word reversal quotients (or of all their constituent actual whole V words). For any source-dependent B_E of polynomial height include B_E^0 in it. Then
    rad(q)/gcd(rad(q),rad(B_E)) divides rad(QV).
In fact the same containment holds after removing B_E from both radicals. The denominator receiver and smooth-support lemma therefore give the following genuine global price: for any source-dependent menu of K squarefree support integers, the number of original private octuples whose joint fresh full-word radical equals a member of that menu is <=L*(n^4*K+n^5), after the explicitly charged exceptional face/ray set. Off the ray, q has known support in the union of B_E and the supplied full-word radical, so it has only L possible exponent patterns and decodes the target. The same proof works for K polynomial-height support containers rather than exact radicals.

Under fixed-power excess T>=n^(5+delta), for every eta<delta and every such B_E, the combined radical of the actual full-word quotients **outside** B_E exceeds n^(1+eta) on all but power-small original weight. No prime names are supplied by an independent sampling law. This is a robust necessary global support property and a price for genuine support menus of complete words, not the false assertion that there are few names.

## 4. A more restrictive three-quotient statement that preserves the original two-row grouping

If one refuses all cross-row cube assignments, one can still obtain a useful exact alternative with only three reversal quotients. Let E=(x,y;u,v), F=(x',y';u',v') before a target transpose (which can first be fixed), with original common t. For a=i (upper chord axis), the reversal ratio has cross-score factors
    [f(y')-f(y)]*[f(v')-f(v)] / ([f(x')-f(x)]*[f(u')-f(u)])
times the four actual internal score differences of the two original rows in the other cube direction (signs fixed by the edge orientation).
Use this quotient for the original assignment, after swapping x,v in the source, and after swapping y,u in the source. These two source swaps preserve the same exact t, the same original four roots, and all row weights as a pushforward of the original physical record.

If all three quotients are p-units outside B_E^0, subtract the valuation equations before/after swapping x,v. The result is equality of the two row sums of the 2-by-2 block between source plus scores (x,v) and target plus scores (x',v') in the old row orientation (these target scores are GLOBAL minus). Each target score can match at most one of the two known source scores modulo p. Thus if a cross entry in this block is positive, both rows must have positive entries in different columns; the target plus score multiset coincides with the known source plus score multiset mod p. The same proof with the y,u swap holds for the other cross block. In either case
    p | d = f(x)+f(v)-f(x')-f(v')
(the actual alternative recut level from [the recut-native theorem](original-alternative-recut-native-fixed-mixed.md)), because the original exact scalar equality identifies the plus and minus sum displacements.

Hence outside B_E^0 **and outside the actual d**, every prime of q is detected already by one of those three original-grouping quotient supports. If d is allowed in the late support container, this yields a three-quotient receiver. But d depends on the target; it cannot be excluded as a source-known factor for free. The proof of section 3 avoids this issue by allowing the bounded family of literal physical recuts while preserving the original outer sampling. Nothing here identifies a different recut conductor with the original p|t.

**Remaining gap.** The unrestricted scalar E8 needs a short support menu or a matching weighted incidence bound for the actual full-word radicals. The receiver is now true for complete words, and no parity limitation remains. This is not that final price.
