# Exact arithmetic census of a true alternating hot cycle

This follows [the private alternating-cycle extraction](support-normalized-two-book-private-alternating-cycles.md) on its *same* canonical anchor labels H and actual bridge root books A_1,A_2. It does not prove that the genuine cycles lie in the payable menus below. Work with a fixed integral cubic and actual roots of height M. Scale scores by a fixed factor under integral affine depression (Y=3ax+b), so the score is (f(Y)=Y^3+\kappa Y) and the true bridge gap and center are (g=Y_u-Y_v), (m=Y_u+Y_v). Then (4e=g(g^2+3m^2+4\kappa)), (g\mid e); signed product square classes are invariant under this scaling. All coordinates are (O_P(M)).

## 1. A whole-cycle gap product is a genuine n-scale code

Write (d_i-d_{i+1}=e_i) for a true based cycle of length (2k\ge 4). If all ordered signed nonzero bridge gaps (g_i) are supplied, choose two of the same sign, expose just one actual root in each of the other (2k-2) bridges, and use its known gap to fix its mate. Exact closure (\sum e_i=0) leaves a definite quadratic equation in the two omitted centers. At zero both must be zero; otherwise a uniform quadratic-norm divisor estimate gives (M^{o(1)}) options, as in [the existing Pell reconstruction](support-pell-three-resultant-fan-reconstruction.md). A single starting canonical label in H now fixes every other actual label by literal score differences. Thus a fixed ordered gap list costs (O(M^\varepsilon |H| n^{2k-2})) true cycles. A single signed integer product (G=\prod g_i\ne0) suffices: distribute its signed divisors among the fixed number of ordered slots at subpower cost.

This also pays a menu of J candidate products, with bound (O(M^\varepsilon J|H| n^{2k-2})), even if the supplied menu depends on the starting actual anchor and one exposed true root of each non-omitted bridge. Take a finite union over the omitted pair positions. No unseen mate is supplied. Against the previous normalized lower ((\Delta n^{-\beta})^{2k}) this excludes such predictions at power saving when (J|H|n^{2k-2}\ll (\Delta n^{-\beta})^{2k}n^{-\xi}) with fixed slack. It does not force a short actual product menu. Once the bridge scores are known one can also seed by the least popular actual adjacent canonical anchor pair at any of those exact differences instead of using |H|.

For comparison the unconditioned upper available directly from the sixth moment is only
[
 C_{\rm private}\ll M^\varepsilon\min(E_6^k,, W^{2k-2} E_6).
]
Take the nonnegative symmetric matrices (R_i(d,d')=r_{A_i}(d-d')) off the diagonal, zero on it. Their squared Frobenius norms are (O(M^\varepsilon E_6)): count the two literal anchor chords and one literal bridge, and use the binary divisor cap for squared multiplicities. Each row sum is at most (2W), as the candidate (d') and bridge give four distinct actual roots of score (d) in disjoint books. Apply Schatten Hölder, or use the operator norm of (R_1R_2) for all but two factors. The positive trace is an upper for the private cycle count, not an assertion that every walk is physical and private. These bounds generally do not close the original exponent gap.

## 2. A fixed-endpoint turn: the exact center exception, and its deletion

Fix two distinct true distant anchor labels (d,e), put (T=d-e\ne0), and require two genuine bridges of scores (b_1,b_2) with (b_1+b_2=T) and an actual middle label in H. For fixed nonzero signed gaps (g_1,g_2), define
[
 N=4T-g_1^3-g_2^3-4\kappa(g_1+g_2)=3(g_1m_1^2+g_2m_2^2).
]
If N is nonzero, use uniform split, real or imaginary quadratic norm counting for the two centers. The first score then fixes the actual middle label and the canonical pair. The count is (M^{o(1)}) per ordered gap pair. Knowing a nonzero (h=g_1+g_2) and signed squarefree class (D) of (g_1g_2=Dv^2) likewise suffices on this branch: first use ((g_1-g_2)^2-4Dv^2=h^2\ne0) to recover the gap pair, then the center norm. With nonzero (g_1-g_2) supplied instead, interchange sum and difference.

If (N=0), the nonzero (h=g_1+g_2) divides (4T), since (4T=h(h^2-3g_1g_2+4\kappa)). Thus even without supplied gaps there are only divisor-many ordered gap pairs (each h fixes their product). But when signs are opposite the homogeneous center norm can have up to n genuine continuations. Fix a first real bridge root; for each prescribed pair of gaps the other center is determined up to sign. This proves (O(M^\varepsilon n)), not a uniform divisor-size turn bound. The growing fixture below attains its order.

The zero case can instead be removed from the original **weighted cycle trace** before extracting cycles. After observing a true prior bridge with nonzero (g_1 m_1^2), a proposed bridge satisfying (g_2 m_2^2=-g_1m_1^2) lies in a fixed nonzero integer product fibre: there are only divisor-many possible gaps and centers, and hence actual next bridge tokens. For fixed P, the case (m=0) itself is confined to (O_P(1)) literal pairs of positive roots (a fixed original sum), removable as a separate local menu. The normalized prefix bound pays all these tests, so every adjacent turn may be taken to have nonzero N, and all (|g_i m_i^2|) on the same cycle may be taken mutually distinct by the same rule. This supplies no bound on the number of nonzero-norm gap pairs.

## 3. What D alone buys with the true original roots

Let (s=\gcd(|g_1|,|g_2|)\mid T) and write (|g_1|=s a u^2, |g_2|=s b v^2) with positive coprime squarefree a,b and (ab=|D|). The signed options for (s,a,b) cost divisor-many. For any fixed signed square class ℓ the graph of actual root pairs of gap (\ell t^2\ne0) has (O(M^\varepsilon n^{3/2})) edges: two distinct heads (x,x') have at most divisor-many common tails from (ell(t^2-t'^2)=x-x'\ne0); apply Cauchy to tail degrees. This puts the same bound on the first actual bridge, and its score determines the complementary nonzero bridge score at divisor cost. Thus fixed endpoints and D give (O(M^\varepsilon n^{3/2})) generally. The first bridge can use the larger of a,b, giving also (O(M^\varepsilon n(1+\sqrt M/|D|^{1/4}))).

On the (N\ne0) branch the *joint* number of ((u,v)) is at most (O_P(M/(s\sqrt{|D|}))); the uniform nonzero center norm then gives
[
 O!left(M^\varepsilon\min(n^{3/2},,M/\sqrt{|D|})ight).
]
In particular a nearly full squarefree product (|D|\ge M^{2-\xi}) has only (M^{\xi/2+\varepsilon}) continuations. This does not supply a short D menu or a short h menu for small D.

The precise remaining coupling after selecting (s,a,b) and the signs is
[
 4T=A(3(um_1)^2+A^2u^6+4\kappa u^2)
    +B(3(vm_2)^2+B^2v^6+4\kappa v^2),
 quad g_1=Au^2,quad g_2=Bv^2.
]
This is not a single fixed quadratic norm. Even exposing a first real bridge endpoint x leaves the necessary test (v^2\mid4[T-f(x)+f(x-Au^2)]), a sextic in u, plus the true square-center equation. Counting divisors per u does not pay the sum over u. A supplied bounded-height affine path forecast where BOTH gaps are nonconstant functions of one integral or fixed-denominator parameter gives a payable special case at fixed D: a nonproportional product of two affine functions is a quadratic of nonzero discriminant, so its D-square values are a nonzero norm equation; if proportional, both literal integral gaps have a common varying integer factor dividing T. Neither such an affine forecast nor concentration of fixed h is forced here.

## 4. A growing actual two-book obstruction to uniqueness after endpoint pinning

For (P(x)=x^3), fix the true anchor chords (A=(261,99)), (Z=(275,25)) with distinct nonzero scores 16809282 and 20781250. For (t\in[H,1.05H]\cap\mathbb Z), H sufficiently large, put
[
 M_t=(4t+225,4t-225),qquad
 B_{1,t}=(5t-144,5t+144),qquad
 B_{2,t}=(6t+100,6t-100).
]
The positive-orientation profiles have identical quadratic coefficient 21600 because (4^2\cdot225=5^2\cdot144=6^2\cdot100=3600). Exact score identities give (\operatorname{score} M_t+\operatorname{score} B_{1,t}=d_A) and (\operatorname{score} M_t-\operatorname{score} B_{2,t}=d_Z). The three slope bands are separated on this short interval and 4,5,6 do not divide 450,288,200 respectively, so the two branches in each band never share an actual root, even across t.

Put all (M_t,A,Z) in the anchor book. On one half put (B_{1,t}) in book 1 and (B_{2,t}) in book 2; exchange the books on the other half. For t and s from opposite halves, (A\to M_t\to Z\to M_s\to A) gives a true alternating (C_4) with all 16 physical roots distinct. It has fixed opposite anchors, fixed ordered gaps ((-288,200,-200,288)), and fixed gap product. It supplies (\gg n^2) such cycles (and (\gg n) two-step fibres) for (n\asymp M\asymp H). In particular the (n^2) bridge-center budget at length four with both opposite anchors pinned can be saturated. The two actual secant ratios on (A\to M_t\to Z) are (29/40+7t/120) and (1/12-7t/150); their reflection representatives are injective with disjoint image intervals at large H. Thus every cycle here passes reflection-class distinctness. The two color subtotals do not separately vanish (book 1 uses two negative bridge scores). These examples have zero adjacent center norm in the two displayed turns; the raw gaps are fixed, and no original power surplus is claimed. They do not refute any nonzero-N bound. They rule out divisor-size uniqueness from fixed opposite actual endpoints, disjoint books, secant separation, or fixed D without removing the zero-norm branch.

[Exact BigInt regression](../experiments/check_support_alternating_gap_and_turn_fibres.js) checks the growing family, actual privacy/alternation and the class/center formulas on a separate nonzero-norm true cycle.
