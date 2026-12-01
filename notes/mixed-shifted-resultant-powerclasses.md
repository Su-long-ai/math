# Uniform actual fixed-level fibres for one shifted-resultant power-class label

Let A be an arbitrary n-element subset of [1,M], M≥2. For an ordered pure-cubic block (a,b;c,d) in A^4 put h=a+b−c−d, k=a²+b²−c²−d², ℓ=a³+b³−c³−d³, and R=(a−c)(a−d)(b−c)(b−d). Work at exact ℓ≠0, R≠0. The four-point identity gives
\[
       N=(4h\ell-h^4)/3=k^2-4R.
\]
In particular N is an integer for actual blocks. Discard N=0 separately (see below). Choose any supplied nonzero integer c₀ of polynomial height and define the actual polynomial label
\[
       \mathcal G=N\bigl(c_0^2+N^2k^2\bigr)
                  =N\bigl(c_0^2+N^3+4N^2R\bigr).
\]
For every m≥2 divisible by 2 or 3 and any prescribed class e in Q*/Q*^m, the number of blocks with [G]=e at this exact ℓ is O_{m,η,C}(M^η), where C is any fixed bound on c₀-height. In particular the coefficients can vary freely with the exact ℓ, and the result keeps all the genuine nonzero cross-resultants. No claim is made that arbitrary pairs or a positive fraction of a heavy level obey any one such class match.

## Split one class into two using a fixed resultant

The integer factors N and F=c₀²+(Nk)² are nonzero and gcd(N,F) divides c₀². Reduce m to either 2 or 3 by projecting its prescribed class. A represented class has a canonical signed m-free integer representative of polynomial height (for m odd absorb sign into the power). At any prime outside the support of that representative or c₀, at most one factor has nonzero valuation, so each valuation is 0 modulo m. At retained primes there are at most m options per prime for the exponent modulo m and an absolute bounded number of signs. The number of resulting separate classes ([N],[F]) is M^o(1), since 2^{ω(B)}=M^o(1) for a fixed nonzero polynomial-height integer B; this also holds with any fixed base replacing 2. Classes with no actual representation are immaterial.

## First factor pins the ordinary defect

Put U=4ℓ−h³; hU=3N and gcd(h,U) divides 4ℓ, a nonzero integer. At fixed [N] the same support argument splits the class of hU into M^o(1) choices of separate classes of h,U. Write h=αu^m, U=βv^m for their (polynomial-height) integral representatives, m=2 or 3. These classes and the power parts have polynomial height because all values do. Then
\[
                   \alpha^3(u^3)^m+\beta v^m=4\ell.
\]
When m=2 this is a nonzero-value inhomogeneous binary quadratic norm, uniformly O(M^η) solutions of polynomial height even when the norm splits or is indefinite. Use the elementary ideal divisor and uniform bounded-degree archimedean units argument from pair-sum-norm-bands. When m=3, apply Heath-Brown, Counting Square-full Solutions to x+y=z, Theorem 1.3, to the diagonal cubic in primitive coordinates (u³,v,1); see https://arxiv.org/pdf/2601.07817. The theorem's height bound is on the primitive variables and uniform in the nonzero coefficients (in fact just two nonproportional representations force the primitive coefficients themselves to have polynomial height). This gives O(M^η) ordinary defects h, hence N is now fixed.

## Second factor pins the square defect

For m=2 the second class yields a fixed β₀≠0 with F=β₀w². The uniform binary norm bound applied to (Nk)²−β₀w²=−c₀²≠0 pins k at O(M^η) cost. For m=3 write F=β₀w³ and consider the short model
\[
           Y^2=X^3-\beta_0^2c_0^2,qquad X=\beta_0 w,quad Y=\beta_0 Nk.
\]
Its coefficients and points have polynomial height and its nonzero constant coefficient has the fixed squareclass −1. Reducing it to a sixth-power-free representative requires just polynomial-height rational scalings and still gives squareclass −1. The established fixed-j rational-point packing lemma (fixed-j-rational-points-and-pure-secant-forecasts, §1 j=0) applies: both degree-three isogeny descents take place over a fixed field, a nonzero twist conductor yields canonical height ≫ log conductor, and rank is O(1+ω(conductor)). It bounds the total points on each one such chart by O(M^η), uniformly in the supplied polynomial-height twists. This pins k since N≠0. For each (h,k) the exact R=(k²−N)/4 is fixed. The integer divisor bound for the four cross gaps and the at-most-quadratic common translation equation at fixed ℓ then give O(M^η) actual blocks (fixed-resultant-shapes). Split η among the fixed number of subpower costs. This is not an unforced height assumption: |h|=O(M), |k|=O(M²), |ℓ|=O(M³), |R|=O(M⁴), and c₀ was supplied at polynomial height.

## Zero branch and consequences

N=0 requires h=0 or h³=4ℓ, hence at most two h-values per nonzero ℓ. For a fixed (ℓ,h) choose the first positive endpoint a in at most n ways. The three remaining signed endpoints have known sum S and cube sum V. Their three pair sums have nonzero product (S³−V)/3, since there is no cross-side coincidence; factor this nonzero integer to recover all three actual endpoints up to divisor cost. Thus N=0 blocks cost O(M^η n) per level and no more than O(M^η n^5) when paired with any equal-level block.

On the nonzero branch, each exposed first block may supply its own polynomial-height c₀ and any list of K classes for the partner at the same exact ℓ. Then all such pairs cost O(M^η K n^4), even if the class forecasts are asymmetric and depend on the entire first block. In particular K=1 gives fourth scale, and K≤n gives target fifth scale. Equality of the two actual mixed class labels for one predetermined c₀ is one particular comparison. This remains a marked fixed-fibre theorem, not a certificate or prediction for the generic unmarked fibre.

## More general actual polynomial labels

If P(h,k,ℓ) is a fixed-degree integer polynomial of polynomial coefficient height, replace (Nk)² by [NP(h,k,ℓ)]². For each of the subpower list of retained h at this ℓ, assume the specialized polynomial in k is nonconstant: after the same norm or Mordell step each admitted value of P gives boundedly many k. The same proof applies if the coefficients are supplied adaptively by the first block. If nonconstancy fails for a bounded list of h (e.g. for a fixed symbolic ℓ at least one positive-k-degree coefficient is not identically zero as a function of h), remove those h by the preceding fixed-(ℓ,h) bound. A representation of the exceptional polynomial as a formal nonconstant function globally is not enough if every specialized k-coefficient vanishes at the supplied ℓ.

The squareclass result also applies to N(NR−t) for any supplied integer t>0: separate the two classes since gcd(N,NR−t)|t, pin h, and use
\[
                  N k^2-4\beta z^2=N^2+4t
\ne 0
\]
when NR−t=βz². The exact zero NR=t branch has N|t and known R, so is already subpower at each ℓ. The positivity of t in this variant avoids a split homogeneous conic, not an assumption in the c₀²+(Nk)² label above.

## Extension to genuine depressed (and therefore fixed general) cubics

Let the exact observed score be d=∑sign(x³+κx) with d≠0, integer κ of polynomial height, and signed inputs as above. Replace N throughout by the corrected integer
\[
   A_0(h)=h(4d-h^3)=3k^2-12R+4κh^2.
\]
This identity follows by using the actual pure cubic defect ℓ=d−κh in the four-point resultant, and then adding 4κh². The label is A₀[c₀²+(A₀k)²]. The proof of the first-factor pinning now uses U=4d−h³, A₀=hU and gcd(h,U)|4d, with exactly the same diagonal conic or cubic at the *fixed observed* score d. The second factor remains a fixed-squareclass Mordell form or nonzero binary norm. Having pinned h,k, recover R from the corrected identity and use the genuine pure level ℓ=d−κh at these now-known labels for the fixed-resultant divisor theorem (which permits ℓ=0). For A₀=0 the same argument handles at most two h and prescribes the pure cube score once h is known. It does not demand a class-number bound in any varying cubic field.

For a fixed integral P(X)=AX³+BX²+CX+D with A≠0, replace sign overall if needed and make the injective affine change y=3AX+B, so 27A²P(X)=y³+(9AC−3B²)y+constant. On the fixed positive tail of y the above arguments apply as written, with transformed h,k,R. The fixed remaining nonpositive head can be handled separately at O_P(M^η n) per nonzero level: choose a slot containing one of its O_P(1) actual values. If there are ≥2 head slots choose these two head values; the remaining two have a fixed sum or difference of depressed cubic values, with O(M^η) choices off zero or O(n) on zero. If there is just one, choose one further actual slot leaving the other two the same sign. If the resulting pure fixed-polynomial two-sum degenerates, positivity on the monotone sufficiently large tail excludes that value, after enlarging the fixed head once. In either case the earlier standard divisor bound for two fixed cubic values on that tail applies. Alternatively keep only the positive transformed tail in the marked label theorem; it already addresses arbitrary sparse true blocks there.

## Why the unshifted label has a real conductor, and a bounded-conductor cut

At the actual pure score ℓ with N≠0 and R≠0, the common class e=[NR] is not generally enough to split the two factors. The exact missing datum (apart from allocating primes of e and the signs) is the shared squarefree parity conductor
\[
 C=\gcd(\operatorname{sf}|N|,\operatorname{sf}|R|),
\]
where sf is the positive square-free representative modulo squares. Knowing C and e determines O(M^η) possible pairs of individual classes. For each such pair, pin h by the first-factor argument, then solve k²−4βw²=N≠0 for the known class R=βw². Hence at fixed (ℓ,e,C) the total number of actual blocks is O(M^η), or O(K M^η) for a supplied list of K C-values. This is a genuine subcut e.g. with C≤n; no comparability between resultant values is required.

At every p>3 with p|C but p∤ℓ, the odd valuations v_p(N),v_p(R) must be equal, since unequal valuations would give the odd valuation of k²=N+4R. The equality implies k≡0 mod p and that −e is square mod p by dividing N+4R by their common p-power; more explicitly k² has even valuation strictly bigger than the common odd valuation, so N/p^v ≡ −4R/p^v and their product is −4 times a unit square. One of a=c, a=d, b=c, b=d holds mod p by R≡0. Fix one of these crossings by a predetermined priority. Write (X,Y) for that crossed pair and (U,V) for its complement (positive role first in each). Then h≡U−V and k≡U²−V²; h cannot vanish since that would give ℓ≡0. Thus U≡−V mod p and ℓ≡2U³≡−2V³ mod p. For each reflected positive anchor U, all primes assigned to its type divide the known integer 2U³−ℓ as well as U+V. This is an exact genuine-root obstruction, not an assertion that the associated prime is supplied before either U or V is seen. A block can split its conductor among different colours; treating it as wholly supported on any one anchor is invalid.

The obstruction occurs even in tiny actual blocks: (1,2;3,6) has ℓ=−234, N=1440, R=40. The prime 5, not dividing 6ℓ, is in C and disappears in the squareclass of the product. Here 1≡6 mod 5 and 2≡−3 mod 5; exactly the reflected residue structure above. Companion mixed_resultant_class_check.py verifies the corrected-label identities, the fixed coprimality, and the conductor structure on all ordered four-distinct blocks in [1,12].
