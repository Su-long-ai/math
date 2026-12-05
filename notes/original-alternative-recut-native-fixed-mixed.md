# The genuine alternative recut-native bank saves the score-sum co-bin in the fixed mixed lower

This is an actual different marked law from p|t in [the original fixed mixed unbinning](original-native-fixed-mixed-unbin.md). It does not identify the two native conductors. The price of the fixed nominated mixed lower improves by one factor P on this recut-native law.

## 1. Exact physical coordinates and the alternative native level

Use the original screened binary head/tail sets H,T, with source row E=(x,y;u,v), x,u in H, y,v in T, and actual target F=(x',y';u',v'). All scores are f(z). The exact original level is
    t=f(x)+f(v)-f(y)-f(u)=f(x')+f(v')-f(y')-f(u').
Write S_E=f(y)+f(u), S_F=f(y')+f(u'). On the original octet the integer
    d=f(x)+f(v)-f(x')-f(v')=S_E-S_F
is another genuine signed four-root level: the two recut rows are (x,x';v',v) and (u,u';y',y), with the displayed orientation. Each uses two plus and two minus actual roots; the equality is the original scalar equation. Thus p|d is a real native prime of this alternative physical recut, not an independent prime and not generally a divisor of t.

Keep the original t grouping and fixed target transpose F^top=(x',u';y',v') for the observable. At a measuring prime p|d, p==3 mod 4, the normalized complete three-recut compound is
    X_p = chi_tilde_p(V1 V2 V3/(J_E J_(F^top))) = chi_p(D_y D_u)=-1,
where D_y=f(u')-f(y), D_u=f(y')-f(u) are both units by the crossed score screen and D_y+D_u=S_F-S_E=0 mod p. The exact rational squareclass identity is unchanged; it does not require p|t. Here S-coincidence is part of the *native marking*, not an extra co-bin on an already p|t stock.

## 2. Genuine native supply and no extra S price

Let R(theta)=S_H(theta) S_T(theta), the positive-coefficient binary score SUM polynomial. Then the original screened scalar energy is ||R||_4^4, identical to that of the head-tail difference polynomial in absolute value. Its Fourier coefficients R_s count the actual ordered H,T pairs of sum s. The alternative level d has positive product mass
    T_screen=sum_d C_d^2,  C_d=sum_s R_s R_(s-d),
since the equality between positive-pair differences and negative-pair differences is exactly the original eight-root equation with a fixed relabeling. Positive translate projection on |R|^2 gives
    sum_(p|d) C_d^2 >= T_screen/p.
Use the actual affine raw/score screen regeneration from [the fifth-scale baseline](original-native-fixed-mixed-rank-and-fifth-baseline.md) at each p~P, p==3 mod4. The masks can be chosen as genuine head and tail vertex sets without pairwise thinning: every off-diagonal chord has constant lower marginal probability over the prime and affine maps, and the Fourier coefficients are nonnegative, so Jensen and coefficientwise monotonicity yield sum_p ||C_p||_4^4 >> |bank| T. The difference and sum polynomials have equal absolute values, so the same lower applies to R_p. Thus the true alternative marked law has weight W_d>>T/log P. The d=0 slice costs <=L*n^4 per prime (binary positive score sums have subpower multiplicity), and the t=0 slice also costs <=L*n^4 per prime. Remove them at the end of the following averaging argument, or keep their temporarily counted mass explicitly: |bank| L*n^4 is negligible against W_d/P^2 for beta<1/3 and T>=c*n^5.

Equivalently before d=0 removal, on each original exact t, the marked law is the complete original product within the unary S mod p bins. No p|t hypothesis is imposed. Now co-bin also on h=j-k mod p, where j=x-y,k=u-v. The target transpose preserves h. Cauchy costs at most p, then average one global integer 1<=lambda<=ceil(2P) equal to (g-G)/(j-r) mod p on each pair, where g=f(x)-f(y), r,s,G are the physical transposed target labels. The unit screen makes this unique and nonzero on every edge. The retained h,c_lambda coincidences cost at most another O(P), on top of W_d. On them H=(g-G)(jk-rs)/((j-r)(k-s)) satisfies H=lambda*(k+r) mod p.

Average just two global coefficients A,B in [0,ceil(P^5)] to unbin h and c_lambda=g-lambda*j, exactly as in the two-slot fixed-frequency proof. The underlying X_p is already -1 on the entire alternative marked law; there is **no third Fourier coefficient for S**. After deleting all exact holes the genuinely live sum is
    Re sum_(p|d, d!=0,t!=0,E,F) w_E w_F [-X_p]
       e_p(H-lambda*(k+r)+A*(h(E)-h(F^top))
                         +B*(c_lambda(E)-c_lambda(F^top)))
       >> T/(P^2 log P).
All parameters are one global integer choice, the nominated additive frequency is 1, and all weights are the actual original ones. The error of the common coefficient boxes is O(P^-4 W_d). The physical repeats and exact undefined faces cost O(T*n^(-1/2+o(1))) by the improved hole theorem, since each nonzero d has boundedly many attached bank primes. With beta<1/4 (and slack for logarithms), these errors are negligible already on the fifth scale. This lower is one power P stronger than the earlier P^-3 bank-wide mixed lower, **on the alternative recut-native law**.

## 3. A precise positive identity and the transfer issue

Without either native constraint, the complete quadratic compound with the original unary factors stripped has a positive all-level identity. Let C_p(y,u)=chi_p(f(u)-f(y)) on the crossed head/tail score screen and
    C_chi(theta)=sum_(y in T,u in H) C_p(y,u) e(theta*(f(u)-f(y))).
For p==3 mod4, -X_p(E,F)=C_p(y,u') C_p(y',u). Summing over all original exact t and extending exact holes by these score factors gives
    sum_(E,F same t) [-X_p(E,F)]
        = integral |S_H(theta) S_T(theta)|^2 |C_chi(theta)|^2 dtheta.
Proof: write the two positive-pair counts as Fourier coefficients R_(S_E+t), R_(S_F+t); summing the common exact t pairs the two Fourier variables as theta and -theta. The two crossed character factors then separate as conjugate binary chord sums, leaving the displayed nonnegative integral. This identity uses actual vertex-product screens, not arbitrary pair-dependent masks or weights.

For the alternative recut d, the same identity has a true positive translate projection:
    sum_(E,F same t, p|d) [-X_p(E,F)]
      = (1/p) sum_(a mod p) integral |R(theta)|^2 |C_chi(theta+a/p)|^2 dtheta
      >= (1/p) integral |R(theta)|^2 |C_chi(theta)|^2 dtheta.
Indeed d is the difference of positive-pair sums and is the signed difference of the crossed binary chord scores in the exact recut. This is not a positivity formula for projection on the **original** t. On p|d the sign is constant by section 1, consistent with the projection.

**Transfer warning.** In the d-native grouping, the old original unary factors J_E and J_F are generally coupled functions of the two new rows, and the old H, h, c_lambda are not asserted to become unary or literal d-native B09. In the original t grouping the p|d law is an actual S-co-bin, not the full p|t measure. A useful matching upper has to retain exactly one of these physical representations. Merely renaming d as t or applying the large-prime same-t operator after recutting would lose the necessary mask and gauge accounting. The fifth-scale interval also supports this lower, so no closure is claimed.
