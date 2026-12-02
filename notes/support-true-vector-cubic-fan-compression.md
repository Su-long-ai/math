# Closed three-column fan on an explicit no-mixing root progression

Complement to support-entangled-twelfth-sparse-transfer.md. This is a physical-support transfer for a deterministic A, not an arbitrary-A eighth-moment proof, and the parameter window is only a sufficient window.

Write A=b+d B with B a set of n integers in [0,H], d a positive integer, contained in [1,M]. In one ordered row (a,b',c,d') of B^4 use the signed full vector V=(s,q,t) with the three entries equal to differences of the corresponding first, second, third power sums. Discard rows with a positive-slot root equal to a negative-slot root, calling the rest clean (within-sign coincidences are permitted).

**Divisor bound per true full vector.** A clean row with a prescribed V occurs O(H^epsilon) times. If s is nonzero put C=(s^2-q)/2, w=c+d', z=cd'. Vieta gives
  a+b'=w+s, ab'=z+s w+C,
  3s z+3C w=s^3-3Cs-t,
  3(sc+C)(sd'+C)=s(s^3-3Cs-t)+3C^2.
If the last integer is nonzero, its divisors give the two endpoints c,d' up to bounded ordering, then a,b' up to ordering. If zero, one of c,d', say c, satisfies sc+C=0. Then {a,b'}={d',c+s} as multisets, an already discarded row. If s=0,q nonzero the common pair sum w is fixed by 2t=3qw, and (a-b')^2-(c-d')^2=2q gives the same divisor bound. If s=q=0 the two pairs agree as multisets. This argument preserves actual roots of B; no independent filling of three projected sets is involved.

Let K_u be the number of DISTINCT clean true vectors V with scalar label u. The coefficients taking V to u are c1=dP'(b), c2=d^2 P''(b)/2, c3=d^3 lc(P). The preceding proof and the cubic nonzero chord divisor bound give
  R_u <= O(M^epsilon)(K_u+n 1_{u a true chord})  (u!=0).
A single nonzero chord has only O(M^epsilon) root-pair witnesses and there are O(n^2) possible chords. R_0=O(M^epsilon n^2). Thus
  sum_u R_u^3 << M^epsilon (n^6+sum_{u!=0}K_u^3).
Conversely each K_u<=R_u. In particular max_{u!=0} K_u<=O(n) suffices because sum K_u<=n^4. This is not asserted for an arbitrary B.

**Checkable coefficient-only sufficient test.** If
  |c1| > 4 H^2 |c2| + 4 H^3 |c3|,
then any two vectors at the same scalar have the same s. For fixed s, any difference of the other two entries is an integral multiple of (c3/g,-c2/g), g=gcd(c2,c3). Hence, for c2 nonzero,
  K_u <= 1+4 min(H^2 g/|c3|, H^3 g/|c2|).
(If c2=0 ignore the term involving its reciprocal.) If this last upper bound is O(n), the sharp fan follows for the given actual root set and, by the integral-kernel Holder reduction in the companion note, for every triple of independent directions. For example b/d >= C_P max(H^2,H^3/n), at high positive b with fixed P and a sufficiently large constant C_P, suffices; no claim about generic arbitrary translate. The companion regression checks the exact factorizations on integer rows.

**A second practical refinement of the analytic condition.** For any dyadic coefficient level Z in the companion note, the unweighted genuine chord incidence is the n |Z| diagonal (up to O_P(1) multiplicity on possible equal scores) plus sum_{k!=0}r_{P(A)-P(A)}(k)r_{Z-Z}(k). If |Z|<=n, the ordinary nonzero chord divisor bound already pays it at the kappa=1/2 scale. If |Z|>n, Cauchy bounds its offzero part by M^epsilon n E^+(Z)^{1/2}, because sum_{k!=0}r_{P(A)-P(A)}(k)^2 <= M^epsilon n^2. Consequently the interpretable unweighted requirement E^+(Z)<=M^epsilon |Z|^3/n on the large actual coefficient levels alone suffices for kappa=1/2. It does not assert additive randomness of those levels.