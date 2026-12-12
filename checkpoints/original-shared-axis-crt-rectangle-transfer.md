# Two true rectangles on one shared pair of raw CRT axes

**Proved supplier for an unrestricted \(T_8\ge n^{5+\delta}\) with \(\delta>1/3\), not an upper bound.** Both rectangles use the **same** two short primes \(q,r\). At either prime, each rectangle has identical plus and minus raw residue multisets, with opposite matchings at the two primes. The four physical vertices of each rectangle are individually unique lifts. For the two rectangles together we retain the original signed real-lag signal. The construction does not find the two primes from the four source roots alone.

## 1. Statement and powers

Let \(A\subset[-M,M]\cap\mathbb Z,\ |A|=n,\ M\le n^C\), let \(f\) be a fixed integral cubic, and write \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(T=T_8\), and
\[
 H(d)=\int_{\mathbb T}|F(\theta)|^4|F(\theta+d)|^4\,d\theta .
\]
Write \(L=n^{o(1)}\), changing harmlessly between inequalities. Fix \(\delta>1/3\) and take \(\tau,\eta>0\) sufficiently small in terms of \(\delta-1/3\). Put \(Q=n^{1/3+\tau}, R=n^{2/3+\tau}\). The two prime banks \(\mathcal Q,\mathcal R\), of respective sizes \(N_Q\ge Q/L,N_R\ge R/L\), lie in fixed dyads at these scales and are disjoint. For all sufficiently large \(n\) the default dyads give examples.

At fixed \(q,r\), put each **actual** point in the cell \((x\bmod q,x\bmod r)\). A cell is eligible if it contains exactly one physical root in all of \(A\), and the two marginal occupancies of that root in \(A\) are at most \(n^{1+\eta}/Q,\ n^{1+\eta}/R\), respectively. We may additionally remove the \(O_f(1)\) roots in a bounded interval needed for injective \(f\) on the remaining roots. All tests are performed before the shift and on the untrimmed alphabet.

A rectangle \(X=(x_0,x_1,x_2,x_3)\) runs in order through the eligible cells \((a,b),(a',b),(a',b'),(a,b')\), with \(a\ne a',b\ne b'\). Put
\[
 v(X)=f(x_0)-f(x_1)+f(x_2)-f(x_3),\qquad t(X)=f(x_0)-f(x_1).
\]
The two native coordinates \(v,t\) are **integer** quantities. Below, an optional native modulus \(p\ge1\) marks \(t\bmod p\); \(p=1\) simply ignores that mark. Its value need not be one of the two axes. Let \(r_v\) count all original signed quartets at score \(v\) (no rectangle restriction), and let
\[
 w_{q,r}=(qr)^2/(N_QN_R),\quad
 c^{q,r}_{v,t}=w_{q,r}\#\{X:v(X)=v,\ t(X)\equiv t\bmod p\},\quad
 a^{q,r}_{v,t}=\min\{K,r_v/(p c^{q,r}_{v,t})\}.
\]
The last expression is zero in an empty cell. There is a subpower \(L_1\), independent of \(p\) and the shifts, such that for every real \(d\) and every \(K\ge1\),
\[
 \boxed{\quad p\,\Re\!\sum_{q,r,v\ne0,t}
                 a^{q,r}_{v,t}(c^{q,r}_{v,t})^2 e(dv)
 \ \ge\ \tfrac12 H(d)
 -O\!\left(\gamma T+T^{7/8}
       +L n^4(R^2+Q^2R+QR)+L_1T/(4K)\right),\quad}                 \tag{1}
\]
where \(\gamma\le L(n/(QR)+n^{-\eta})\). The sum pairs two true rectangles on the **same** \(q,r\), with identical true integer \(v\) and identical native \(t\bmod p\). The signed original octet uses the plus shore \(x_0,x_2,y_1,y_3\), the minus shore \(x_1,x_3,y_0,y_2\); its real phase is \(e(dv(X))\). There is no replacement or smoothing of original roots and no extra angular multiplier. Each weight is fixed independently of the shift. Both individual raw signed carries can be required to be **nonzero**, for every native modulus, by the additional absolute payment in §5.

If \(H(d)\ge T/L_0\) with specified \(L_0=n^{o(1)}\), taking \(K\) a sufficiently large subpower multiple of \(L_1L_0\) retains signed numerator \(\gg H(d)/p\). Even the **eight-distinct** original stock retains this numerator for \(p=1\), or for
\[
 p\le n^{\delta-1/3-\varepsilon_0},\qquad
 3\tau+3\eta<\varepsilon_0,\qquad \varepsilon_0>0 \text{ fixed}.
                                                                    \tag{2}
\]
Take the parameters still smaller if needed in the \(p=1\) case. For an additional typical prime bank (p\asymp n^\sigma) with (1/3<\sigma<\delta), mixed guard uniqueness extends the eight-distinct conclusion for almost every such prime; see §6. At a native modulus (p\asymp n), (1) remains true but this proof does **not** delete all overlap between the two rectangles. Do not read the eight-distinct assertion at that modulus.

## 2. Exact individual rectangle trace

Let \(G_x(q,r)\) be the eligibility indicator ignoring the bounded exceptional roots. For each fixed \(x\in A\), a collision of its cell with a distinct root means that both distinct primes divide one fixed, nonzero polynomial-height raw difference. Divisor counting and averaging give a loss \(\ll L n/(QR)\). The expected marginal occupancy is at most \(1+Ln/Q\) and \(1+Ln/R\) on the two banks separately. Markov yields the other \(Ln^{-\eta}\) loss. No hypothesis of random raw residues or of low score doubling is used.

Use the \(q\times r\) matrix
\[
 B_{a,b}=\sqrt{qr}\,G_x(q,r)e(\theta f(x))
\]
if the cell contains an eligible retained \(x\), and zero otherwise. Let \(u,v_0\) be the constant unit vectors on rows and columns, and \(Z=BB^*-\operatorname{diag}(BB^*)\). There is at most one actual vertex in every entry. The identity
\[
 C_{q,r}(\theta):=\sum_{X\ {\rm rectangle}} (qr)^2 e(\theta v(X))
  =\|Z\|_{\rm HS}^2-(qr)^2\sum_b d_b(d_b-1)                         \tag{3}
\]
is exact: the squared norm already forces distinct row labels; the removed terms have the same column \(b\) twice, with \(d_b\) its eligible degree. In particular the entire correction in (3) is constant in \(\theta\). If \(n_{q,r}\) is the eligible count and \(F_{q,r}\) its sum, then
\[
 \langle u,Zu\rangle=\|B^*u\|^2-r n_{q,r}
  \ge |F_{q,r}|^2-rn,\qquad
 \|Z\|_{\rm HS}^2\ge (|F_{q,r}|^2-rn)_+^2
                    \ge\tfrac12|F_{q,r}|^4-r^2n^2 .
\]
We use the larger axis for columns: the rank-one error is \(R^2n^2\), but after prime averaging the subtractive constant in (3) is only \(LQ^2Rn^2\). Indeed an ordered distinct same-column pair has divisibility weight in at most divisor-many \(r\)'s. Balancing the exponents at \(Q\approx n^{1/3},R\approx n^{2/3}\) is the gain over square banks in this particular argument.

By Jensen the average \(|F_{q,r}|^4\) is at least the fourth power of the average sum. The latter has positive real coefficients between \(1-\gamma\) and \(1\) on every retained \(x\). The eighth moment of their difference from coefficient \(1\) is at most \(\gamma^8T\), by unchanged integer orthogonality and nonnegative weights. The bounded \(f\)-exceptional set contributes \(O_f(1)\) to the eighth norm. Hölder therefore costs \(O(\gamma T+T^{7/8})\) in mixing the fourth powers against \(|F(\theta+d)|^4\). Moreover \(T_4\le Ln^2\): write it via scores \(f(x)-f(y)\), use the ordinary divisor bound of \(L\) for nonzero differences, and \(O_f(n)\) zero pairs. Thus integrating (3) gives
\[
 \Re\!\sum_{q,r,v,t} c^{q,r}_{v,t}r_v e(dv)
 \ge \tfrac12 H(d)-O\!\left(\gamma T+T^{7/8}
                                 +L n^4(R^2+Q^2R)\right).           \tag{4}
\]
This is ordinary exact integer orthogonality against the original fourth power at the unchanged real shift.

## 3. Shared axes before the cap, then genuine overlap accounting

For every rectangle \(q,r\mid v(X)\) by the row and column multisets. A nonzero integer \(v\) of polynomial height therefore has at most \(L_1\) possible supporting pairs \(q,r\), independently of \(p,t,d\). Remove \(v=0\) from (4): the number of original zero quartets is \(r_0=T_4\le Ln^2\), and each physical rectangle can use at most divisor-many \(q,r\) since actual adjacent roots are distinct. Its total per-rectangle weight over the banks is at most \(LQR\), so this costs at most \(LQRn^4\).

For each genuine nonzero \(v\), native cell \(t\), and **fixed pair of axes**, the difference between the positive baseline in (4) and its replacement in (1) is
\[
 (c^{q,r}_{v,t}r_v-Kp(c^{q,r}_{v,t})^2)_+\le r_v^2/(4Kp).
\]
Sum first over at most \(p\) native cells, then at most \(L_1\) pairs of axes for this very \(v\), then use \(\sum_v r_v^2=T\). This bounds the signed loss for every real shift by \(L_1T/(4K)\). In particular no assertion of overlap of independently sampled prime labels, or of a near-uniform distribution of \(t\), is needed.

For completeness, here is the distinctness payment. At each pair of axes choose a first cell and its two incident neighbours from the marginal degree caps. The fourth true root is fixed, so the number of genuine rectangles summed over all axes is \(\ll Ln^{3+2\eta}\). Given a first rectangle and a designated physical root shared with the second, choose its neighbour in the large-\(r\) direction in \(\ll Ln^{1+\eta}/R\) ways. The second rectangle's two remaining roots now have one prescribed cubic **difference**, determined by the true common \(v\). If that difference is zero, no valid distinct pair exists by injectivity of \(f\) on the retained alphabet. If nonzero, factor the cubic difference and solve the remaining quadratic to get \(\ll L\) possibilities. Thus overlapping pairs summed over all axes cost at most \(Ln^{4+3\eta}/R\) before weights. In the left side of (1) multiply by \(pK \max w_{q,r}^2\ll LpK(QR)^2\), giving at most \(LpK n^{4+3\eta}Q^2R\). This is power-small against \(T/L_0\) under (2), since \(Q^2R=n^{4/3+3\tau}\). The estimate is absolute and uniform in the real shift. It only counts pairs of actual rectangles, not nominal bank tuples.

Each original proper octet has divisor-many certificates, and its aggregate clipped weight is at most \(LK(QR)^2\). This supplier's distinct-octet lower bound accordingly loses \(p\) and two powers of the bank product. It is not a positive proportion of all excess octets after dropping their weights. The separately guarded independent short edges in [the earlier supplier](original-true-cube-all-vertex-unique-lifts.md) have a much cheaper per-cycle weight and a smaller excess threshold; they do **not** force one shared pair of raw axes.

## 4. Early structure and remaining obstruction

Within each true rectangle, the two plus and two minus roots have the same raw multiset both modulo \(q\) and modulo \(r\), with opposite matchings. The two signed pairs have the same sum and product modulo \(D=qr\) and each paired raw defect is an actual multiple \(DJ\); correspondingly the full four-root monic polynomials agree modulo \(D\) on the two octet shores. The two lifts in each rectangle are uniquely determined by the ordered two plus roots and \(q,r\), and conversely: pick the other orientation at the second modulus and use the uniquely eligible physical cells. This is an honest partial bijection at fixed axes, not just a residue count.

It does not give a subpower menu of \(D\) or of the two **integer** carries \(J_1,J_2\) from just the four source roots. At \(M\asymp n^2\) the naive carry list still has size \(O(1+M/D)\) per rectangle. The same-residue/zero-carry divisor identity from the [different critical low-fold supplier](../notes/support-astra63-critical-crt-transitive-score-cycles.md) is not a receiver for these nonzero carries. A next test is to price the true \(J_1,J_2\) dispersion with the coupled pair products, or prove an overlap payment at the full original native modulus. Neither a source-only menu nor the unrestricted eighth-moment theorem follows.

The [finite calibration](../experiments/original_shared_axis_crt_rectangles.py) checks (3), the real summed shift identity and capped loss, true mixed residue lifts, both multiset matchings, and an eight-distinct pair with \(q=5,r=7\) and nonzero integer score. Finite fixtures do not verify the asymptotic exponent.


## 5. Exact nonzero-carry divisor identity

Put \(D=qr\) and use the true rectangle roots
\[
 x,\quad x+h,\quad x+h+k+b_0,\quad x+k,\qquad
 h=qu,\ k=rw,\ b_0=DJ.
\]
Use the two negative neighbours in either order here (the native definition of \(t\) in §1 is unchanged). Every letter is an actual physical integer, with the third displayed root read from its original cell. By taking a formal parallelogram at the auxiliary **integer** \(x-b_0\) and adding back the correct base score, one has the algebraic identity
\[
 \boxed{\quad
 v-[f(x)-f(x-b_0)]
   =(h+b_0)(k+b_0)\,[3a(2x+h+k)+2b]\quad}                    \tag{5}
\]
for \(f(X)=aX^3+bX^2+cX+e\). The auxiliary integer is not inserted into any counting population. To check the identity, the other three roots are exactly the translated parallelogram corners at increments \(h+b_0,k+b_0\) from \(x-b_0\); the cubic mixed difference at those increments is the displayed product.

For specified \(q,r,v,J\), \(v\ne0\), and specified true first root \(x\), a nonzero left side affords divisor-many possible ordered \(h+b_0,k+b_0\); the true four vertices are then fixed. If \(J\ne0\), a zero left side places \(x\) on a nonconstant quadratic \(f(x)-f(x-b_0)=v\), so there are at most two such \(x\). Either increment vanishing would repeat a physical vertex and is forbidden. For either exceptional \(x\), choose its neighbour \(x+k\) along the \(r\)-divisible edge in at most \(n^{1+\eta}/R\) ways. The remaining increment is fixed by the linear last factor in (5). Thus, after summing over \(x\), there are at most \(Ln\) genuine rectangles for each \((q,r,v,J)\). This includes the exceptional central pair sum without requiring a sign restriction on roots.

For \(J=0\), (5) is stronger: division by \(D\) gives
\[
 v/D= u w[3a(2x+qu+rw)+2b].
\]
Since \(v\ne0\), divisor choices of \(u,w\) determine \(x\) uniquely. Hence at most \(L\) such rectangles exist for fixed \(q,r,v\), **not** \(Ln\). Within each cell of (1), the clipped contribution with at least one zero-carry rectangle is bounded in modulus by \(2r_v c^{q,r,\mathrm{zero}}_{v,t}\), using \(p a^{q,r}_{v,t}c^{q,r}_{v,t}\le r_v\) before summing. Summing \(t\), then the divisor-many axes at fixed \(v\), gives \(LQR\sum_v r_v=LQRn^4\). This remains power-small for every \(p\), with no additional phase loss. So both rectangles can have nonzero raw carries in (1) and in the proper stock.

The \(Ln\) finite carry receiver is weaker than a source-only menu: when \(M\asymp n^2\), an input can still offer near \(n\) different \(J\)'s, and (5) uses a late true \(v\).

## 6. Proper rectangles at typical larger native primes

Let \(\mathcal P\) lie in a fixed dyad of size \(P=n^\sigma\), \(1/3<\sigma<\delta\), with \(\gg P/L\) primes. Delete \(p=r\) from the local test, rejecting that pair. This costs at most \(L/R\) for a fixed \(p\); \(p=q\) is irrelevant to the mixed uniqueness proof unless also \(p=r\). In addition to the fixed-pair guards, at each retained root \(x\) require that
\[
                    (x\bmod r,\,f(x)\bmod p)
\]
occur just once in the retained **physical alphabet**, not merely inside the displayed four cells. (Here the bounded injectivity exception has already been removed.) On every \(x\) the extra rejection probability over the independent \(p,r\) is \(\ll L(n/(RP)+1/P)\) by two divisor tests on nonzero actual raw and score differences. For each fixed \(p\), write \(h_x(p)\) for the average over \(q,r\) of the extra rejection indicator restricted to the earlier eligible cells. The average loss in the eighth norm has the exact estimate
\[
 {\mathbb E}_{p}\left\|\sum_x h_x(p)e(\theta f(x))\right\|_8^8
  \le L(n/(RP)+1/P)\,T .
\]
Indeed expand into original zero-score octets, and bound every product of eight weights by a single weight between zero and one. Since \(RP>n\) by a fixed power, for all but a power-small fraction of \(p\)'s this changes the original norm by a power-small relative amount. Hölder gives a uniform-in-\(d\) error \(o(T/L_0)\) in (4). All exact counting and the cap apply unchanged with these additional \(p\)-dependent but shift-independent guards.

Now if two rectangles intersect at a real \(x\), their marked native cell \(t\) or the residue \(v-t\) gives the score difference modulo \(p\) on the \(r\)-edge through that \(x\), with a known sign after fixing its slot. Its neighbour has a prescribed raw residue modulo \(r\) and score residue modulo \(p\), and is therefore unique by the new guard. The last two roots are again determined up to \(L\) possibilities by a nonzero true score difference. Consequently the unweighted overlap count across the two shared axes is at most \(Ln^{3+2\eta}\) instead of \(Ln^{4+3\eta}/R\). Multiplying by \(pK\max w_{q,r}^2\) gives \(LpK n^{3+2\eta}(QR)^2\), power-small whenever \(\sigma+4\tau+2\eta<\delta\). This covers fixed \(1/3<\sigma<\delta\), by choosing the margins smaller. It does not cover the native \(p\asymp n\) endpoint.


## 7. A separate long-carry consequence at low ordinary raw energy

Let \(E_*(A)=\sum_{g\ne0}\#\{x,y\in A:x-y=g\}^{2}\) and assume
\(E_*(A)\le n^{2+\lambda+o(1)}\). This is an **extra** hypothesis; the original supplier and (5) do not require it. The proof of (1) allows more generally \(Q=n^\alpha,\ R=n^\beta\) whenever
\[
     0<\alpha\le\beta<1,\quad \alpha+\beta=1+\kappa>1,\quad
                       \max(2\beta,2\alpha+\beta)<1+\delta.                  \tag{6}
\]
Take disjoint dyads if the two exponents coincide. The guard losses are still powers of \(n\); the arguments for proper stock work with the corresponding actual overlap errors. For example with mixed guarding it suffices additionally that \(\beta+\sigma>1\) and \(\sigma+2\kappa+2\eta<\delta\).

Before reading \(v\), prescribe at each pair \(q,r\) any list of at most \(J_0\le n^\xi\) genuine integer carries \(J\). A signed pair retained by (1) can avoid this list **in both rectangles** if
\[
 \xi+\lambda+\eta+3\alpha+\beta<1+\delta
 \quad\hbox{or}\quad
 2\xi+\lambda+3\alpha+2\beta<2+\delta.                                    \tag{7}
\]
Here are the two absolute charges. Set \(m(g)=\#\{(x,y):x-y=g\}\) for \(g\ne0\), and set \(m(0)=0\). At each fixed \(q,r,J\), the number of rectangles of that carry is bounded by
\[
 \sum_j m(rj)m(r(qJ-j))\le E_r:=\sum_j m(rj)^2
\]
since the two genuine \(r\)-edges have signed gaps adding to \(D J\). Also \(\sum_{r\in\mathcal R}E_r\le L E_*(A)\) by actual prime divisors of nonzero gaps. Thus the total number of listed rectangles, summed over all axes and all \(v\ne0\), is \(\le L Q J_0 E_*(A)\).

At fixed \(q,r,v\), their size is at most the minimum of \(Ln J_0\) from (5), and \(Ln^{2+\eta}/R\) from choosing the first \(r\)-edge and recovering the second by its prescribed nonzero true score difference. If \(s_{q,r,v}\) denotes the number listed, it follows that
\[
 \sum_{q,r,v\ne0}s_{q,r,v}^2 \le
 L Q J_0 E_*(A)\min(n J_0,n^{2+\eta}/R).
\]
The clipped loss when at least one rectangle is listed is at most
\(2\sum_{q,r,v\ne0} r_v w_{q,r} s_{q,r,v}\), after summing the native bins. By the divisor bound for axes at a nonzero \(v\), Cauchy bounds this by
\[
 L Q R\,\sqrt{T\,Q J_0 E_*(A)\min(n J_0,n^{2+\eta}/R)} .
\]
The two ways this is power-small are precisely (7). In particular, for \(E_*(A)\le n^{2+o(1)}\) and any \(1/3<\delta<1\), taking \(\beta\) just below \((1+\delta)/2\) and \(\alpha\) just above \(1-\beta\) excludes \(|J|\le n^\xi\) for any fixed
\[
              \xi<\max\big((3\delta-1)/4,\,2\delta-1\big).
\]
For a near-sixth critical sequence with the all-grid raw energy bound, the exponent may approach one. This is a dispersal conclusion about the genuine integer carry, not a small pre-target menu. No independence of the two carries, or size reduction for the unlisted stock, was shown.
