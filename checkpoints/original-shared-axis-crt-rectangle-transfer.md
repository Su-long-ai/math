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


## 8. At a full native prime, trade two-mark uniqueness for genuine small cells

There is a different unconditional range of this signed supplier: for **\(\delta>1/2\)** one may keep both shared axes and \(p\asymp n\) on almost every prime in an independent dyad, and still prune every overlap of physical roots. This changes an essential feature of §§1–4: a two-axis CRT cell need **not** be unique. Every actual root in an eligible cell is used, with its true score, and its cell has bounded multiplicity. The mixed \(r,p\) reading remains unique.

Take fixed sufficiently small \(\tau,\eta>0\), \(Q=n^\tau,\ R=n^{1/2}\), \(D_0=QR\), and put \(\mu=n^{1+\eta}/D_0\). Replace eligibility by one cap on each raw marginal degree and the cap \(\mu\) on the actual \((q,r)\)-cell degree, all measured before selection. Keep the injective tail and the extra mixed-native guard from §6. For each actual \(x\), the expected number of other roots in its cell over independent \(q,r\) is \(\ll Ln/D_0\), by two ordinary prime-divisor tests on a nonzero raw difference. Thus the base guards reject at most \(Ln^{-\eta}\) of the bank for each root, even when \(D_0<n\). The §6 loss for the \(r,p\) guard is still power-small for almost every \(p\) and for all real shifts at once. A true rectangle means one actual root independently selected in each of four distinct eligible cells arranged as before. Every such cycle individually has four distinct physical roots.

Use the cell **sum**
\[
        B_{ab}=\sqrt{qr}\sum_{x\in(a,b)\ {\rm eligible}}e(\theta f(x)).
\]
There is no random representative or false uniqueness. With the same \(Z=BB^*-\operatorname{diag}(BB^*)\) the true weighted cycle trace is now
\[
   \|Z\|_{\rm HS}^{2}
             - E_{q,r}(\theta),\qquad
   E_{q,r}(\theta)=\sum_b\sum_{a\ne a'} |B_{ab}|^2|B_{a'b}|^2.
\]
The removed expression is not constant here: repeated columns may have different roots in the repeated cells. The absolute bound
\(E_{q,r}\ll(qr)^2\mu^2\sum_b d_b^2\) follows first from
\(|\sum_{x\in(a,b)} e(\theta f(x))|^2\le \mu d_{ab}\).
The average of \(\sum_b d_b^2\) is at most \(n+Ln^2/R\) by ordinary prime divisors of nonzero raw differences. After mixing against \(|F(\theta+d)|^4\), this costs
\[
          L Q^2 R \mu^2 n^4 = L n^{11/2+2\eta}.                           \tag{8}
\]

For the rank-one lower bound it is important to **average before squaring**. With the constant unit vector \(u\) on \(q\) rows,
\[
   \langle u,Zu\rangle\ge |F_{q,r}|^2
      -r\sum_{a,b}\left|\sum_{x\in(a,b)\ {\rm eligible}}e(\theta f(x))\right|^2 .
\]
Write \(\overline C(\theta)\) for the average of the non-diagonal part of the sum on the right, not including \(r\). It consists of true distinct-root score differences from common CRT cells, with coefficient at most \(L/D_0\) per ordered distinct-root pair by the same two divisor tests. Its Fourier coefficients are nonnegative (before the phases), so integer orthogonality gives
\[
             \|\overline C\|_4\le (L/D_0)
                    \||F|^2\|_4=(L/D_0)T^{1/4}.
\]
All of the cell squared sums are nonnegative. Replacing their diagonal cardinality by \(n\) and \(r\) by an upper constant times \(R\) is therefore valid **before** subtraction. Jensen first on the real rank-one statistic and then on \(|F_{q,r}|^2\) gives
\[
 {\mathbb E}_{q,r}\|Z\|_{\rm HS}^{2}
                 \ge (|F_b|^2-O(R)(n+\overline C))_+^2
\]
where \(F_b\) denotes the average true sum over the selected alphabets. Use \((s-t)_+^2\ge s^2-2st\) for nonnegative \(s,t\). Hölder and \(T_4\le Ln^2\) now cost only
\[
                  O(L R n^2\sqrt T+LT/Q)
\]
in the mixed integral (plus the small original guard loss). In particular one is not multiplying the rank-one diagonal by \(\mu\) in absolute value at each angle. Equations (8) and this genuine subtraction prove the analogue of (4) with the same main lower order, for instance \(\tfrac12H(d)\) minus power-small errors when \(H(d)\ge T/L_0\).

The relative cap shared by the two axes is unchanged: at nonzero \(v\), each of \(q,r\) divides that true integer score, and the unweighted total \(r_v\) in the cap is still the original one. The removal of \(v=0\) and both zero raw carries in §§3 and 5 remains unchanged; neither proof used uniqueness of CRT cells.

For the physical overlap count, choosing a first vertex and its two neighbours gives at most \(Ln^3/D_0\) starts for each pair of axes. The fourth cell now has \(\le\mu\) possibilities, so the number of actual first rectangles across the bank is \(\le Ln^3\mu\). Once an overlapping true \(x\), the native bin and \(v\) are known, §6 still gives a **unique** neighbour via the mixed guard \((x\bmod r,f(x)\bmod p)\), not via the two CRT axes. The two remaining true vertices again cost divisor-many. Thus the absolute weighted deletion at a full \(p\asymp n\) costs
\[
             LpK D_0^2n^3\mu
                          \le LK n^{11/2+\tau+\eta}.
\]
All errors are power-small when the margins are small in terms of \(\delta-1/2\). We have obtained same shared axes, original real sign, full native binary score mark, eight distinct physical roots and two genuine nonzero raw carries. Each of the two-axis cells may still contain \(n^{1/2-\tau+o(1)}\) possible lifts, not \(O(1)\).

The mixed guard does give a useful **late one-word decoder even in these multiple cells**. Fix the four original positive-shore roots \(x_0,x_2,y_1,y_3\), the prime \(r\), and the common native residue \(t\). The target \(x_1\) has prescribed residue \(x_0\bmod r\) and score residue \(f(x_0)-t\bmod p\); the target \(y_0\) similarly has prescribed residue \(y_1\bmod r\) and score \(f(y_1)+t\bmod p\). These two targets are unique if retained. The two remaining targets have a prescribed actual integer score **sum** by the original equality. On the positive alphabet, after discarding bounded roots, this sum is above the exceptional central level, so there are divisor-many possibilities. For a signed alphabet the same decoder needs to omit or separately pay that central sum case. Native \(p,r,t\) are input to this decoder; there is still no pre-target supplier of a small list of \(t\)'s or \(r\)'s. The shared \(q\) is not needed for the decoder, though it is needed by the supplier.


## 9. All fixed excesses: shallow shared axes, allowing repeated raw labels

For every fixed \(\delta>0\), one can keep the original \(p\asymp n\) and the real signed \(H(d)\) with **both** shared axes at total scale \(D_0=QR=n^\lambda\), for any fixed \(0<\lambda<\delta\) with \(Q,R\) both growing by fixed powers and \(Q,R<n\). Take disjoint prime banks (different dyads if necessary). This version explicitly allows \(a=a'\) and \(b=b'\) in the raw row/column **labels**. All eight physical roots after pruning are distinct. The two finite-axis matchings may coincide on one or both labels; no absolute two-axis lift or honest four-distinct-cell rectangle is asserted here. The case in §8 is different, requiring distinct row and column labels in each rectangle.

Use the degree caps and mixed \(r,p\) guard of §8 with \(\mu=n^{1+\eta}/D_0\), with \(\eta>0\) sufficiently small. The same divisor proof works with \(P\asymp n\), since \(RP>n\) by a fixed power. Now use the **full** trace \(\|BB^*\|_{\rm HS}^{2}\) and allow a physical root from each of the four cell positions even if some positions have coincident labels. This trace dominates \(|F_{q,r}|^4\) by the constant unit vectors, with no row or column subtraction. After averaging the lower bound is at least \(|F_b|^4\). Thus the analogue of (4) holds with only the small guard error and the bounded-tail error.

At \(v=0\), the count at each pair of axes is at most \(r_0\le Ln^2\) and the total unnormalized trace weight per pair is \(O(D_0^2)\). The lost comparator mass is \(\ll LD_0^2n^4=o(T/L_0)\) (one may take \(0<\lambda<\delta\le1\)). For \(v\ne0\), there are still at most divisor-many pairs of axes, since the raw paired multisets on either side agree modulo the corresponding prime even at coincident labels.

Before clipping, remove all **internal** physical repeats in a single cycle. For example \(x_0=x_1\) forces \(a=a'\); the other two roots are in a common CRT cell and have a specified actual nonzero score difference \(v\). There are \(\ll L\) choices for these other roots, then at most \(Ln/Q\) repeat roots in their common \(q\)-row. An adjacent \(q\)-edge repeat similarly gives \(Ln/R\). An opposite repeat forces all four positions into one CRT cell; choose the repeated root and solve the remaining binary score sum at the resulting exact value. The usual binary sum divisor bound gives \(\ll Ln\) possibilities. For signed inputs the only exceptional binary level is the constant central level \(2f(-b/(3a))\); at that level the repeated root itself has a specified score and at most a bounded number of choices, and the last two have at most \(Ln\) choices. Thus the true removed comparator is bounded by \(L D_0 n\sum_v r_v=L D_0n^5\). In particular both constituent true binary differences at the \(r\)-edges are now nonzero. The clip of §3 works as before and the total first-cycle inventory across axes, with the permitted coincident labels, is \(\ll Ln^3\mu\) as in §8.

The mixed guard counts an overlapped pair by \(\ll L\) second cycles per first: fix a shared physical root, determine its true \(r\)-neighbour from its raw residue and the native score residue as in §6, then apply the divisor bound to the remaining actual score difference. This pays at most \(L pK D_0^2 n^3\mu=L pK D_0 n^{4+\eta}\), uniformly for \(p\asymp n\), and handles both a nonzero local-native integer defect and the exact zero defect. No divisor average on the latter is needed. Under the margins this and the internal deletion are power-small. Equations (1) and (5) thus give the same signed numerator, eight-distinctness, and two nonzero true raw carries at full native \(p\).

For the original positive alphabet \(A\subset[1,M]\), the same argument even prunes **strict signed zero subsums**. Remove only bounded roots, and if necessary negate the cubic so that all retained scores are positive and lie above the bounded central binary level. This does not alter true score equalities or the real \(H(d)\). In a cycle with four distinct roots at \(v\ne0\), a strict internal vanishing subsum has three terms. The remaining root's score is then \(\pm v\); after fixing it, choose one other root and the last two solve a prescribed noncentral score sum or a nonzero difference. This costs \(Ln\) per \(q,r,v\), as for an internal repeat. For a cross-cycle strict subsum, use its complement if needed so that it prescribes the signed sum of one or two, but not zero, positions of the second cycle, conditional on the entire first cycle. There are divisor-many ways to specify these physical positions by score injectivity or the same binary divisor bound. A zero difference is impossible because the second cycle has distinct roots, and a central binary sum is excluded by the chosen tail. Knowing even one such root determines the whole second cycle up to \(L\) by the mixed guard and the final nonzero difference, so the same \(LpK D_0 n^{4+\eta}\) deletion applies.

Thus this shallow version supplies the actual four-plus/four-minus word with every physical vertex distinct, no strict signed zero subsum on the positive alphabet, an original signed real displacement, and the shared residue matchings plus the old binary native score mark. The ambient cell bound \(\mu=n^{1-\lambda+\eta}\) can be large, and no source-only menu of axes or native score marks follows. The price of the shared axes in the actual word weights is still \(L K D_0^2\).


## 10. Source-visible shallow axes, and a source-visible native alternative

Still assume an original positive alphabet and \(T\ge n^{5+\delta}\). For either of the next two variants take \(D_0=QR=n^\lambda\) with \(0<\lambda<\delta/2\) and both short banks growing by fixed powers. Let \(D_*=\lceil C D_0\rceil\) dominate all \(qr\) in the banks. The same full traces from §9 preserve the original real \(H(d)\). The useful bin is now the native residue **and** the raw row/column label of one specified corner, for at most \(B_*=pD_*\) bins at each actual \(q,r,v\). The common cap is
\[
             \min(K,r_v/(B_*c)),
\]
with \(c\) the actual weighted count in that combined bin. Using the **same** \(B_*\) throughout permits the signed comparison: at each bin the loss is at most \(r_v^2/(4KB_*)\), so summing over all bins and the divisor-many \(q,r\) at \(v\ne0\) costs at most \(L_1T/(4K)\). The retained signed numerator is \(\gg H(d)/(pD_*)\). Per-word weights are still at most \(LK D_0^2\); none of the normalization loss disappears when we later decode the labels.

* **Keep the original binary-score native mark.** Use the raw CRT label of corner \(0\) in both cycles, so the four positive-shore roots \(x_0,x_2,y_1,y_3\) give
  \[
                  q\mid x_0-y_3,\qquad r\mid x_0-y_1 .
  \]
  Indeed \(y_0\) shares its row with \(y_3\) and its column with \(y_1\). These are nonzero **true source-only** differences after proper pruning. Thus the two short axes have divisor-many possible choices from the actual source alone, and the extra bin label is then exactly the CRT label of \(x_0\). The native binary score difference itself remains an unknown label. The mixed guard and all the internal/overlap/strict-zero-subsum proofs of §9 remain valid; imposing the extra matching label can only shrink a conditional upper count.

* **Use a source-visible native reading instead.** Use the raw CRT label of corner \(2\) in both cycles, and take \(t(X)=f(x_0)+f(x_2)\bmod p\), with the same function of \(Y\) when defining the count. Then \(q\mid x_2-y_1,\ r\mid x_2-y_3\), both pure source readings; the extra label is the CRT label of \(x_2\). The native \(t\) itself is now determined by the true source. Because the common lag obeys \(v=f(y_0)+f(y_2)-f(y_1)-f(y_3)\), its native residue \(v\bmod p\) is also determined from the four source scores. In particular each of the two true *target-pair* score sums has a known residue: respectively \(t\) and \(f(y_1)+f(y_3)\bmod p\). This is a **different** native reading, not simultaneous agreement at the original binary-score difference.

  For this second variant take one more inexpensive guard. At every retained actual root require the total number of actual roots of its score residue modulo \(p\) to be \(\le n^\eta\). The expected fibre count over \(p\asymp n\) is \(O(L)\) for each true root by prime divisors of nonzero actual score differences, after the bounded injectivity exception has been removed. Markov followed by the same nonnegative eighth-norm average as §6 gives a power-small original guard loss at almost all \(p\). For an upper count at fixed \((v,t)\), knowing **any one** physical vertex of the second rectangle now limits the whole second rectangle to \(Ln^\eta\) choices: if the known vertex is positive, its other positive partner has a prescribed score residue modulo \(p\), then the negative pair has a prescribed true noncentral score sum by \(v\). If the vertex is negative, first use \(t-v\bmod p\) on its own pair, then use the prescribed true positive-pair sum. The original tail is positive and above the bounded central level. The same whole-cycle bound therefore pays any physical overlap or cross-cycle strict zero subsum exactly as in §9. Knowing one raw target \(y_0\) also decodes all other actual targets up to \(Ln^\eta\): its partner \(y_2\) has the prescribed score residue \(t-f(y_0)\bmod p\), and the two final targets have a known true score sum. The raw cell of \(y_0\) is already known from \(y_3\bmod q,y_1\bmod r\), giving at most \(\mu\) possible \(y_0\)'s before any target is supplied. Uniqueness of that cell or a subpower bound for \(\mu\) is **not** asserted.

In either variant the proper deletion across the two cycles is bounded by
\[
                L B_* K D_0^2\, n^3\mu\, n^\eta
                      \ll LpK D_0^2 n^{4+2\eta}
\]
by the same actual first-cycle inventory. This is power-small for \(\lambda<\delta/2\) and small enough \(\eta\). Internal repeats and subsums are removed before clipping as in §9. The two zero-carry screens still cost \(LD_0n^4\) using the cap and the finite count at true \(v,q,r\). Thus the genuinely captured stock has distinct physical roots, no strict signed zero subsum on the positive alphabet, two nonzero raw carries, and the same original signed \(e(dv)\). The crossed labels are unchanged by \(d\). On this stock the two short axes are no longer late parameters. Quantitatively the capped and weighted lower bound still loses \(pD_*\) and two powers of \(D_0\) when converted to a distinct-word count. This is not a source-only list for the real secant parameters, not a replacement of the original native mark by a simultaneous stronger mark, and not the unrestricted upper bound.
