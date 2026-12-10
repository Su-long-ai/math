# True multiplicity-band bounds for the original shallow native quotient

**Open main gap.** This concerns the [all-amplitude exact-lag stock, 361ee569](https://github.com/Su-long-ai/math/blob/361ee569/checkpoints/original-all-amplitude-private-native-lag-returns.md), on the old prime \(p\mid t\), with exact \(C=U-R=U'-R'\), and all five old signed coefficients. No scalar compactness, GAP, new prime or substituted phase is used. There is a genuine density-versus-depth alternative and an original-weight short real interval upper. There is also a true physical depth-alias family, including at critical raw height for depth two, showing why the live exact-self comparison alone does not pay the shallow phases. The family does not achieve the source's large \(R\), large \(m\), or power-excess input.

## 1. Width, density and spectral budget in the actual supplied \(R\) band

Use \(m,\tau,\mu,Q=\mu m^4\tau^4\) as in 361ee569, \(p\asymp P=n^{1+\beta}\), \(0<\beta<\delta\), and \(L=n^{o(1)}\). The true \(a_t\) is the positive weighted number of original lag quartets after old-prime root screening. The supplied interval satisfies \(R<a_t\le u\le2R\); it is not a statement that the masked Fourier polynomial is nonnegative. Put
\[
 R_*=\tau^2Q/m^2,\qquad
 B=\sum_{t\ne0,\ p\mid t}\nu_{t/p}\gg Rm^2\tau^4/(LP).
\]
The original private and nonzero-\(C\bmod p\) gates have already been applied to \(\nu\). For each surviving \(t\), all its summands have the same sign, the sign of \(c_t\), since the other four coefficients are positive. Thus their absolute weight \(b_t=|\nu_{t/p}|\), and
\[
 b_t\le4R^2|c_t|,\qquad
 K_{\rm all}:=\#\{t\ne0:p\mid t,\ R<a_t\le u\}
       \le Lm^2\tau^2/(PR),\qquad
 \sum_{0\ne t:\,p\mid t}|c_t|^2\le L/(P\mu).
\]
Only true ordinary divisor averaging in the fixed stock supplies the last two caps.

For any set \(Z\) of the selected true lag names (even chosen after \(p,R\)), write \(K_Z=|Z|\), \(S_Z=\sum_{t\in Z}|c_t|^2\). Its actual absolute five-coefficient weight satisfies
\[
 \sum_{t\in Z} b_t\le 4R^2\min(K_Z,\sqrt{K_ZS_Z}).                            \tag{1}
\]
In particular, if a genuine deep part \(Z\subseteq\{t:p^r\mid t\}\), \(r\ge2\), has mass at least \(n^{-c}B\), then
\[
 \begin{split}
 K_Z&\gg L^{-1}\max\left(n^{-c}\frac{m^2\tau^4}{PR},
                              n^{-2c}\frac{Q\tau^4}{PR^2}\right),\\
 S_Z&\gg L^{-1}n^{-2c}\frac{m^2\tau^6}{PR},\\
 \frac{K_Z}{K_{\rm all}},\quad \frac{S_Z}{1/(P\mu)}
       &\gg L^{-1}n^{-2c}\frac{R_*}{R}.
 \end{split}                                                                 \tag{2}
\]
The second follows by substituting \(K_Z\le K_{\rm all}\) into the square-root part of (1). These claims also apply if its **signed** mass is at least \(n^{-c}B\), because that implies the absolute premise. In the lower-\(R\) subwindow \(R\le n^\eta R_*\), shallow alias either is negligible at the chosen scale, or occupies a fraction \(\gtrsim_L n^{-\eta-2c}\) of both true native lag names and the native Parseval budget. For high \(R\), the displayed factor \(R_*/R\) cannot be dropped. This alternative is not a claim that the deep set is uniformly rare or common.

For any ordinary interval \(I\) of width \(W\), including one chosen after seeing \(p\) and all the weights, take \(Z=I\cap p^r\mathbb Z\) intersected with the selected lag names. Then
\[
 \sum_{t\in Z} b_t
  \ll LR^2\min\left(1+W/P^r,\sqrt{(1+W/P^r)/(P\mu)}\right).                  \tag{3}
\]
The same proof applies to **one arbitrary residue class** modulo \(p^r\), not only the deep zero class. A union of \(J\) possibly adaptive \(W\)-intervals can replace \(1+W/P^r\) by \(J(1+W/P^r)\). In particular a subset of \(p^r\)-aliases supplying a fixed fraction of \(B\) must have genuine real diameter, up to subpower factors,
\[
 \gg P^r\max\left(\frac{m^2\tau^4}{PR},\,\frac{Q\tau^4}{PR^2}\right) ,
\]
where \(R\le Lm\tau^2\) and \(m\tau^2\ge Q/(Lm^2)\) ensure that the first frequency-count threshold grows as a fixed power. This is not just a residue-dispersion hypothesis.

## 2. An arithmetic upper in ordinary intervals chosen before \(p\)

An additional upper uses the original raw cubic on its one-sign monotone chart. Protect the *same* supplied \(R,u\) and same original selected exact \(t\)'s; no recomputation of \(R\) after changing root masks. For a fixed \(\zeta>0\) sufficiently small, remove roots of ordinary absolute height below
\[
 X_0=n^{-\zeta}m\tau^2/n .
\]
The presence of a fixed number of translated exceptional roots or a fixed chart scaling affects only constants. The raw count removed is \(O_f(1+X_0)\), and \(X_0\) grows by a power if \(\zeta<\delta\). Indeed each removed root is incident with at most \(2n\) physical dyad chords. Before the prime screen, all lag quartets touching these roots therefore have total positive mass \(\ll \tau^2 mn(1+X_0)\). At a selected lag, the weight of paired records touching such a quartet is at most \(4R\) times the positive mass of these quartets, since the other quartet has mass at most \(2R\) and \(|c_t|\le1\). Divisor-average the fixed nonzero lag names of this positive pre-prime majorant, and then use Markov. For typical bank primes the absolute cost is at most
\[
 LR\tau^2 mn(1+X_0)/P
          \ll L n^{-\zeta} Rm^2\tau^4/P .
\]
Consequently the old positive \(B\) is retained. In particular the proof does not replace a partial dyad by a full interval or need \(T_8(A)\ll LQ\). The deletion claim and subsequent interval upper concern absolute errors even for the selected signed coefficient.

For any fixed ordinary interval \(I\) of width \(W\) in true \(t\), and any \(d\) of a fixed physical dyad chord, the mate chord \(d'\) with \(d-d'\in I\) lies in a single translated interval of width \(W\). Its total physical count is
\[
  \ll_f L\, A(W),\quad
 A(W)=\min\{m,\ 1+W,\ n(1+W/X_0^2)\}.
\]
The second cap is the true nonzero exact binary-score divisor cap. For the last cap, fix one raw endpoint of the mate and invert the cubic for the other on the retained tail with \(|f'|\gg_f X_0^2\); the interval of raw mates has length \(O_f(W/X_0^2)\). In particular the tail need not start at \(n\). Thus for the positive *pre-prime* retained-tail lag count \(\bar a_t\), one has \(\sum_{t\in I}\bar a_t\ll L\tau^2 m A(W)\). For typical primes, after selection and the same actual gates,
\[
 \sum_{0\ne t\in I:\,p^r\mid t} b_t^{\rm tail}
 \ \ll\ \frac{L R}{P}
 \min\left(\tau^2 m A(W),\
 \sqrt{R\tau^2 m A(W)\ \sum_{t\in I\setminus\{0\}}|c_t|^2}\right).           \tag{4}
\]
To see this, use \(2R\min(\bar a_t,2R)|c_t|\) as a pre-prime majorant on the selected interval and use Cauchy with \(\min(\bar a_t,2R)^2\le2R\bar a_t\) for the second option. Every nonzero integer of polynomial height has \(O(1)\) bank prime factors \(p^r\mid t\). The average after division by actual bank size gains \(P^{-1}\), not \(P^{-r}\). These estimates can hold simultaneously for the possible dyadic \(R\)'s using the \(O(\log n)\) predeclared shells (and extending a bottom partial shell by a fixed factor); \(u\) inside its shell does not matter. Repeating over a fixed subpower family of intervals or summing the absolute bounds over a predeclared union incurs the actual extra cardinality as usual. An arbitrary \(p\)-dependent interval is covered by (3), not by claiming a \(P^{-1}\) refund in (4) afresh. As a simple sufficient relative cutoff, a fixed interval has power-small mass if \(n(1+W/X_0^2)\ll m\tau^2 n^{-\eta}\) for fixed margin \(\eta>0\).

## 3. Correct primitive shallow null: exact diagonal alone is not enough

Write \(v=t/p\), \(\lambda_j(z)=\sum_{v\equiv z\bmod p^j}\nu_v\), \(E_j=\sum_z\lambda_j(z)^2\), and \(B_r=\sum_{p^r\mid t}\nu_{t/p}\) on the same nonzero lag stock (so \(B_1=B\), \(E_0=B^2\)). Let \(F_j(a)=\sum_v\nu_v e(av/p^j)\). Ramanujan orthogonality for **primitive \(a\)** gives exactly
\[
 \begin{split}
 \mathbb E_{p\nmid a}F_j(a)&=(p B_{j+1}-B_j)/(p-1),\\
 \mathbb E_{p\nmid a}|F_j(a)|^2&=\frac{p}{p-1}(E_j-p^{-1}E_{j-1}).
 \end{split}                                                                 \tag{5}
\]
These are signed real quantities derived from the actual same \(p\). In particular \(E_j=\|\nu\|_2^2+
\sum_{t\ne t':\,p^{j+1}\mid t-t'}\nu_{t/p}\nu_{t'/p}\); it need not be an increasing or decreasing sequence for signed \(\nu\). Even complete removal of the off-diagonal aliases here generally leaves only the actual exact-self *scale*, not a stronger shallow second moment. A positive centered excursion is at least the centered primitive variance divided by \(2\sum b_t\), by the elementary inequality \(\mathbb E X^2\le(\sup X)(-\inf X)\) for real mean-zero \(X\). It must be centered at (5), not at a new independent residue model, and may require a true higher moment to beat the old self. For an a priori bound on just local off-diagonal aliases, \(|t-t'|\le W\), Cauchy on each actual shift \(t'-t=k p^{j+1}\) gives absolute total \(\le2\lfloor W/p^{j+1}\rfloor\|\nu\|_2^2\), before any far aliases.

At the coarse numerical level, the only guaranteed cardinal bound gives \(K_{\rm all}\le L n^\epsilon m^4/(P Q)\) since \(R\ge n^{-\epsilon}R_*/2\). Even if a shallow absolute mode could be supplied at \(B/\sqrt{K_{\rm all}}\), the guaranteed ratio after substituting this cap and the proved \(B/\|\nu\|_2\gg\sqrt{Q/(Pm^2)}/L\) is only \(Q/(L n^{\epsilon/2}m^3)\). In the actual positive dyad Parseval gives \(Q\le Lm^3\tau^2\). Thus the existing *bounds*, used this way, cannot certify a fixed-power above-self shallow mode even in the absence of adverse signs. This does not rule out a much smaller actual digit support or a stronger shallow moment on the same \(R\) stock.

## 4. True full-dyad shallow null, with all native raw gates

For pure \(f(x)=x^3\), the two sets of offsets \(\{1,8,-1,-8\}\) and \(\{4,7,-4,-7\}\) have equal sums of \(0\)-th, first, second and third powers. For positive integer \(w,z\) with \(z\) large relative to \(w\), take the following four true directed chord scores:
\[
 \begin{split}
 U&=f(z+w)-f(z-4w),\qquad U'=f(z+7w)-f(z+8w),\\
 R&=f(z+4w)-f(z-w),\qquad R'=f(z-8w)-f(z-7w).
 \end{split}
\]
Here \(R\) within this display denotes a chord, not the mass interval parameter. Direct expansion gives
\[
 t=U-U'=R-R'=18w(z^2+13w^2),\qquad C=U-R=U'-R'=-90 z w^2.                  \tag{6}
\]
No proper nonempty exact sub-sum of these eight signed individual roots vanishes identically as a polynomial in \(z/w\): equality of leading terms first forces equal counts, and equality of the first three power sums for at most three distinct offsets would determine their multiset. Taking \(z/w\) larger than the maximum real root of the finitely many proper-subsums polynomials ensures the full no-zero-subsum gate. Within the equality the eight physical roots are distinct.

Take sufficiently large primes \(p\equiv2\bmod3\) for which \(-13\) is a square, e.g. the progression \(47\bmod156\). Fix one root \(r_1\) and its compatible Hensel lifts \(r_e\) with \(r_e^2+13\equiv0\bmod p^e\); these are simple since \(p\nmid26\). Keep \(p\nmid w\), and impose \(z\equiv r_e w\bmod p^e\) and not the next congruence for the same branch. This gives \(v_p(t)=e\) for any prescribed fixed \(e\ge2\). Raw residues are \(w(r_1+s_i)\), for the eight distinct offsets \(s_i\). They are nonzero and distinct up to sign: failures would force \(r_1=-s_i\) or \(2r_1=-(s_i+s_j)\), and thus make \(p\) divide one of a fixed finite list of nonzero integers. Cubing is a bijection, so signed scores are likewise clean. Also \(C\) is a unit. The exact signed root identities and \(t\) in (6) do not involve a new prime.

One can simultaneously plant \(K=p^\xi\) blocks for any fixed \(0<\xi<1\), and keep exactly the four displayed chord occurrences in each as the original directed dyad. Choose \(w\bmod p\) greedily. Its 16 signed raw residues and its two native chord residues must avoid all past blocks. The chord residues are two fixed nonzero constants times \(w^3\); they are distinct by \(C\ne0\bmod p\). Thus each old block excludes \(O(1)\) residues. Additionally exclude residues of all positive divisors of every already chosen exact \(t\), which eliminates \(K L=o(p)\) possibilities in the polynomial-height ranges. This ensures future positive \(t\)'s are new, by (6). Then choose one actual lift \((w,z)\) with the above height and valuation conditions. Plain progression lifting gives polynomial height; the sharper lift below is available as well. All physical roots are p-clean globally, and all actual chord residue classes are distinct between blocks. Hence the entire *nonzero* \(p\)-native lag quartet stock consists exactly of the two quartets per sign of each constructed lag. No extra equality among chord scores of distinct classes can create an old native lag.

A convenient actual symmetric real band is a sufficiently short interval at 0 of length \(\ll M^{-3}\); then all \(c_d,c_t\) used are \(1+o(1)\) uniformly (reduce the constant with \(n\) if desired). This is also an actual near-max-amplitude interval of the raw cubic exponential sum at the same \(A\); it is not purported to furnish a dominant power-excess dyad. With all \(a_t=2+o(1)\), one common true interval \(1.9<a_t\le2\) retains all lags. After imposing the exact \(C\) and private eight-root gates, both cross-quartet orderings remain and the two self choices disappear. Thus
\[
 B/\|\nu\|_2=(1+o(1))\sqrt{2K},
 \qquad F_j(a)=B\quad\text{for every \(a\) whenever }j<e .
\]
The first identity is a power improvement over the exact nonzero-lag empirical self, but the second is a complete shallow alias on the entire genuine selected stock. Its actual \(m=4K\), \(n=8K\), and \(R\asymp1\) are far below the 361ee569 power-excess input. It is a counterexample to inferring shallow behavior from exact-self dominance and original raw gates alone, not to a theorem that genuinely uses large \(R,Q\) or simultaneously typical primes.

**Critical raw height for the depth-two construction.** For any specified \(w_0\bmod p\) choose \(z_0\equiv r_1 w_0\bmod p\). Writing \(w=w_0+ph,\ z=z_0+pk\), the \(p^2\) condition is a translated copy of the index-\(p\) lattice \(k-r_1 h=0\bmod p\). For every nonzero vector of this lattice, \(k^2+13h^2\ge p\) because it is a positive nonzero multiple of \(p\). The two-dimensional successive minima and a reduced basis are consequently \(\asymp \sqrt p\) and \(O(\sqrt p)\), respectively. Every affine coset has a point within \(O(\sqrt p)\) of any chosen real center. Pick a center with \(h\asymp\sqrt p\) and \(k\) a sufficiently large fixed multiple of \(\sqrt p\) so \(z/w\) is large positive. Also allow one bounded-basis-vector shift: some basis vector is not in the additional index-\(p\) sublattice \(k-r_2 h=0\bmod p^2\), so it avoids depth three if necessary. The two choices keep the same \(w_0\) and have \(w,z=O(p^{3/2})\). Taking \(K\asymp p^{1/(1+\beta)}\) for any fixed \(0<\beta<1/3\) gives \(p\asymp n^{1+\beta}\) and fits inside raw height \(M\ll n^2\). The same argument with the index-\(p^{e-1}\) lattice for \((h,k)\), quadratic norm \(\ge p^{e-1}\), gives \(M=O(p^{(e+1)/2})\) for a fixed \(e\), not a critical-height assertion at depth three.

The [immutable arithmetic regression](https://github.com/Su-long-ai/math/blob/513bd5eb832e93b9119d96ea10322727102c9933/experiments/support_actual_native_lag_deep_alias_pte.js) checks actual depths two and three at \(p=47\), every proper signed raw subsum, unit \(C\) and the primitive averages at all three levels. It additionally enumerates the complete nonzero native dyad at \(p=827\), 20 genuine blocks, 160 raw roots, 80 physical chords, 40 exact signed lags, one \(R=1.98\) interval and old private gates: ratio \(B/\|\nu\|_2=\sqrt{40}\) numerically and all shallow first-digit phases exactly 1 arithmetically. Its finite height is not a claim of asymptotic excess.


## 5. Complete dense dyad with the same all-alias shallow behavior

The previous thin dyad makes the exact-self power transparent. There is also a dense \(m=n(n-1)\) true version for each prescribed fixed depth \(e\ge2\) (polynomial height, not asserted at \(M\asymp n^2\)). Use the same \(p\equiv2\bmod3\), the same modular Hensel root \(r_e\), and the symmetric coordinate square
\[
 \mathcal S=\{a+b r_e\bmod p^e:\ |a|,|b|\le H\},\qquad
 H=\lfloor p^{1/(2(1+\beta))}\rfloor,\quad\beta>0\ \text{fixed}.
\]
Take \(p\) sufficiently large so \(224 H^2<p\). For any signed sum of four carrier values, \(p\mid A+B r_e\) implies \(p\mid A^2+13B^2\), and \(|A|,|B|\le4H\). The nonnegative norm is \(<p\), so \(A=B=0\). Thus *all* native \(p\)-marked ordinary quadruple lags on this score alphabet are already multiples of \(p^e\), including any ones later surviving the actual \(R\)-band, exact \(C\) and full private gates. This equality of the two congruence tests comes from the specific true carrier, not from replacing \(t\) by a residue or damping original weights.

Choose one representative from every nonzero signed pair in \(\mathcal S\) (equality and opposite equality modulo \(p\) of carrier values are only the respective equal and opposite integer coefficient pairs, by the same quadratic norm). Cubing on the units modulo \(p^e\) is bijective, since its odd exponent 3 is prime to \(\varphi(p^e)\). Use the unique positive raw representatives of their inverse cubes. These actual roots give \(n=((2H+1)^2-1)/2\), polynomial raw height \(M\le p^e\), global raw and signed-score cleanliness, and \(p\asymp n^{1+\beta}\). Keep *all* their ordered nonzero physical chords for \(D\). For a sufficiently short real symmetric interval about 0, every old \(c_d,c_t\) used is positive near 1, so this is a genuine dense dyad. Again neither a dominant \(Q\) nor a high \(R\) follows.

The carrier can contain many actual witnesses (6), hence this is not just an empty private stock. Let \(s\) run over the eight offsets. For either sign of the lifted root,
\[
 (\pm r_e+s)^3=(s^3-39s)\ \pm\ (3s^2-13)r_e\bmod p^e .
\]
For each \(1\le w\le cH^{1/3}\) with small absolute \(c>0\), all eight corresponding scores scaled by \(w^3\) belong to \(\mathcal S\). Choose \(z>0\) representing either \(r_e w\) or \(-r_e w\bmod p^e\). The difference of the two quadratic norms for these choices is \(p^e(p^e-2z)\) up to sign, so at least one choice has exact depth \(e\). Each such \(z\) and \(p^e-z\) exceeds any fixed constant times \(w\) for sufficiently large \(p\), by the positive nonzero norm and \(w\ll p^{1/6}\). In particular each actual root \(z+sw\) belongs to \([1,p^e-1]\), no reduction changes its ordinary value, and all proper signed subsums are excluded as in §4. Their eight score names can be selected before filling the rest of the signed pairs: the ratios of first to second coefficient have distinct absolute values for \(|s|=1,4,7,8\), and each pair \(\pm s\) has opposite nonzero ratios. Switching the \(r_e\) branch simply negates the coefficient pair for the opposite offset, so does not create signed collisions between different \(w\)'s. For the same absolute offset and distinct \(w\) the positive factors \(w^3\) are distinct. The actual \(t\)'s have at least \(H^{1/3}/L\) distinct positive values by \(w\mid t\) and polynomial height. One may choose the signed representatives so all these block scores are kept. This produces genuine private lag witnesses in a **complete** dyad for which every old shallow phase \(j<e\) is principal on every surviving nonzero native lag. It still does not show that a dense dyad with the actual high-\(R,Q\) lower has this behavior, or that the alias persists over a typical bank rather than at a tailored prime.

A separate smaller [dense arithmetic readback](https://github.com/Su-long-ai/math/blob/5313f2a99b22e5b0c53bb83ae2a16177281927d0/experiments/support_actual_native_lag_deep_alias_pte.js) uses the actual inverse cubes of \(1,\dots,89\) modulo \(359^2\), all \(89\cdot88=7832\) directed chords, and verifies that every chord residue modulo 359 determines the fine residue modulo \(359^2\) on this dyad. Among the original private records are the actual raw directed chords
\[
 (35946,63429),\ (46679,89510),\ (37200,16329),\ (103595,113738)
\]
in the order \(U,U',R,R'\). Their integer values give \(t=406703877714108\) of exact valuation 2 and \(C=-255868547752764\) of valuation 0 at 359; all \(254\) proper nonempty signed raw subsums are nonzero. This finite case is polynomial-height and full-dyad, not a numerical claim of power excess.
