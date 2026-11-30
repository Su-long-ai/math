# Power classes of actual matching gaps and true resultants

Let \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\), and let \(P\) be any fixed integral cubic. For an ordered block \(B=(a,b;c,d)\) put
\[
 \ell(B)=P(a)+P(b)-P(c)-P(d),\quad
 U=(a-c)(b-d),\quad V=(a-d)(b-c),\quad R=UV .
\]
We count \(R\ne0\); Section 4 also assumes all four roots distinct. Fix \(m\ge2\); brackets denote classes in \(\mathbb Q^\times/\mathbb Q^{\times m}\). All bounds are uniform over the actual subsets with constants depending on \(P,m,\eta\); \(\eta>0\) can be arbitrarily small. None of the marks below is asserted to hold for unrestricted collisions.

## 1. Actual co-anchor count

Let \(w_e(x)\) count actual \(y\in A\) with \(x\ne y\), \([x-y]=e\), and write \(w_e=\sum_xw_e(x)\). Then
\[
 \sum_{e,x}w_e(x)^2\ll M^\eta n^2,\qquad
 \sum_e w_e^2\ll M^\eta n^3. \tag{1}
\]
For the off-diagonal of the first mean, choose actual \(y\ne y'\). The common class representative \(e_0\) (positive \(m\)-free for odd \(m\), signed \(m\)-free for even \(m\)) obeys
\[
     x-y=e_0u^m,\qquad x-y'=e_0v^m,\qquad
     e_0(u^m-v^m)=y'-y\ne0 .
\]
Hence \(e_0\) is a signed divisor of the known gap. For equal gap signs, work with positive magnitudes of \(u,v\): their nonzero difference divides the prescribed difference of their powers, and fixing that signed difference leaves a genuine degree-\((m-1)\) polynomial. Opposite gap signs are possible only for odd \(m\); then the sum of the two positive magnitudes divides their prescribed sum of powers. With their sum \(h>0\) fixed, the polynomial \(z^m+(h-z)^m\) has degree \(m-1\) with leading coefficient \(mh\ne0\). These arguments give divisor-many \(u,v\) and hence \(x\). The diagonal costs \(n^2\); Cauchy in \(x\) gives the second estimate.

For actual signed chord score \(t=P(x)-P(y)\), let \(f_e(t)\) count the chords in each class, with any individual chord restriction if desired. Then
\[
 \sup_{\alpha\in\mathbb T}\sum_e|\widehat f_e(\alpha)|^2\ll M^\eta n^3,
 \qquad
 \int_{\mathbb T}\sum_e|\widehat f_e(\alpha)|^2\,d\alpha\ll M^\eta n^2 . \tag{2}
\]
The first follows from (1). At fixed \(t\ne0\), the gap divides \(t\), and after fixing it a genuine quadratic in \(y\) remains. The score zero has \(O_P(1)\) distinct-root lifts: \(P\) is eventually strictly monotone, and each of the finitely many head values has at most three lifts. Thus the actual chord score fibres are divisor-sized and Parseval gives the second estimate.

## 2. Matching-product comparison at the target scale

Use the finite dual probability space of independent uniform \(\mu_m\)-valued coordinates, one for each prime involved, and a uniform \(\mu_2\) sign coordinate when \(m\) is even. For odd \(m\) the sign is already an \(m\)-th power. A class character is the monomial \(\prod_p\chi_p^{v_p(e)\bmod m}\) times its sign character, when needed. Its **coordinate degree** counts nontrivial coordinates, not the sum of their exponents. For classes represented by rationals of polynomial numerator and denominator heights the degree is \(O(\log(2M)/\log\log(3M))\), since the product of \(s\) distinct primes is at least \(s!\).

Here is a self-contained finite-space Bonami estimate, including complex functions and arbitrary \(\mu_m\). On a uniform \(s\)-point space with \(2\le s\le m\), write \(f=a+g\) with \(\mathbb E g=0\), \(\sigma^2=\mathbb E|g|^2\), \(\|g\|_\infty\le\sqrt{s}\,\sigma\). The noise \(T_\rho\) fixes constants and multiplies the mean-zero part by \(\rho\). Expansion, using the sup bound and \(2|a|\sigma\le |a|^2+\sigma^2\) for the cubic-order term, gives
\[
 \mathbb E|a+\rho g|^4\le |a|^4+(6\rho^2+2\rho^3\sqrt s)|a|^2\sigma^2
                 +(2\rho^3\sqrt s+\rho^4s)\sigma^4 .
\]
With \(\rho=(10\sqrt m)^{-1}\) this is at most \((|a|^2+\sigma^2)^2\), so \(T_\rho:L^2\to L^4\) is a contraction. To tensorize in variables \(X,Y\), apply the \(X\) bound for each \(Y\), use Minkowski to switch \(L^4_YL^2_X\) to \(L^2_XL^4_Y\), then apply the \(Y\) bound for each \(X\), and induct (compare [Mossel–O'Donnell–Oleszkiewicz, Proposition 3.11](https://www.cs.cmu.edu/~odonnell/papers/invariance.pdf)). The tensor noise multiplies a monomial of coordinate degree \(k\) by \(\rho^k\). Apply the contraction to the polynomial whose coefficients of degree \(k\) have been multiplied by \(\rho^{-k}\). Every polynomial \(F\) of coordinate degree at most \(D\) therefore satisfies
\[
 \mathbb E_\chi|F(\chi)|^4\le \rho^{-4D}(\mathbb E_\chi|F(\chi)|^2)^2. \tag{3}
\]
The loss is \(M^{o(1)}\) for the bounded heights above. The independence is of the auxiliary coordinates, not of actual integer gaps.

Let \(r_{\ell,e}\) be the actual block count with score \(\ell\) and matching-product class \([U]=e\). Then
\[
                  \boxed{\sum_{\ell,e}r_{\ell,e}^2\ll M^\eta n^5.} \tag{4}
\]
Indeed the nonnegative block weights are pointwise bounded by the convolution of two freely chosen actual chords \((a,c),(b,d)\) on score times class group. That convolution has Fourier transform \(F_\alpha(\chi)^2\), where \(F_\alpha(\chi)=\sum_e\widehat f_e(\alpha)\chi(e)\). Orthogonality and (3) bound (4) by
\[
 M^{o(1)}\int_{\mathbb T}\left(\sum_e|\widehat f_e(\alpha)|^2\right)^2\,d\alpha
                         \ll M^\eta n^3n^2
\]
using the supremum and mean in (2). A restriction coupling the two chords is allowed since enlargement occurred on the nonnegative block counts, not on Fourier coefficients.

One may use either matching on either side, or fixed signed powers of the two gaps. For an exponent \(j\not\equiv0\bmod m\), equality of powered prime coordinates is equality modulo powers of order \(m/\gcd(m,j)\). Split each chord by its two possible signs before using (1); on a fixed sign the sign coordinate is constant. This also handles \(m=4,j=2\), where the reduced power order is even but the output sign is killed. Summing the two pieces costs a constant, so (1)–(3) apply to each powered factor. Use Cauchy for their product in the dual group if the factors differ. If just one exponent is nonzero modulo \(m\), Young in the score variable instead gives \(\|g\|_2^2\sum_e\|f_e\|_1^2\ll M^\eta n^5\), where \(g\) is the unmarked chord score function. Both exponents zero would impose no mark and are not covered.

For distinct genuine restrictions on the two sides, Cauchy in \((\ell,e)\) gives (4) for the mixed count as well. Multiplicative twists between the classes act as permutations and may vary with the exact common \(\ell\). More generally a comparison matrix on the two class indices, at each \(\ell\), with \(\ell^2\) operator norm at most \(J\) costs \(O(M^\eta J n^5)\); apply the operator bound labelwise and Cauchy in score. In particular row and column degree bounds \(J_1,J_2\) give \(J\le\sqrt{J_1J_2}\). Neither the two individual gap classes nor the true resultants must match.

## 3. Whole resultant classes with predictable adjacent cancellation

Put \(d(B)\) equal to the positive \(m\)-free representative of \([|R|]\). At \(\ell\ne0\), if \(p\) divides both opposite gaps in either matching then \(p\mid\ell\), since an integral polynomial preserves congruences. Three crossing edges vanishing modulo \(p\) force all four to vanish. Suppose \(p\nmid d(B)\ell\) and some crossing gap has valuation nonzero modulo \(m\). The total valuation is zero modulo \(m\), so at least two gaps have nonzero valuation modulo \(m\). Exactly two adjacent edges can occur, by the opposite-edge test; they exhibit a three-root residue cluster with the fourth root outside. Let \(q(B)\) be the product of such primes. For distinct roots, \(q(B)\mid(a-b)(c-d)\).

Suppose the primes of \(q(B)\) belong to the support of a prescribed nonzero integer \(K(\ell,[R])\) of polynomial height, or of one of a list of at most \(J\) such integers per \((\ell,[R])\). Then the actual block counts under that restriction satisfy
\[
                  \boxed{\sum_{\ell,[R]}(r^{\mathrm{pred}}_{\ell,[R]})^2
                       \ll M^\eta J n^5.} \tag{5}
\]
Every prime in \([U]\) lies in the support of \(d(B)\ell K\). For fixed \((\ell,[R])\) the possible \([U]\)'s are at most \(2J\max_K m^{\omega(d(B)\ell K)}\), including sign. Apply Cauchy over these matching classes, and sum. At fixed \((\ell,[U])\), the squares of counts split by different \([R]\)'s are bounded by the square of their sum, so (4) completes the estimate. The zero score does not require a predictor: choose one actual chord and complete by the divisor bound at the prescribed opposite score, giving at most \(O(M^\eta n^2)\) blocks and \(O(M^\eta n^4)\) collisions there.

Consequently \(q=1\) and all predictable-support variants close even when \(R\ne R'\). Distinct resultant classes can also be compared by an \(\ell\)-dependent twist or the same operator-norm principle as in Section 2, if each side has its own support prediction. In particular one can require \([R/R']\) to be supported in one known polynomial-height integer depending on \(\ell\), allowing the divisor-size coset of twists. Equality of the scalar scores and of \([R]\) have not been shown to imply a support predictor.

## 4. Large adjacent cancellation via actual residue cells

For \(m\ge3\), at each \(p\mid q(B)\) at least one of the two adjacent crossing valuations is at least two: both are positive and their sum is a multiple of \(m\). Designate one of these squared edges deterministically. Assign depth two to its two vertices, depth one to the third cluster vertex, and depth zero to the outlier. Let \(Q_i\) be the product of the prime powers for role \(i\); hence \(\prod_{i=1}^4 Q_i=q(B)^5\).

After exposing the other **three actual distinct roots**, enumerate \(q\) using only divisor-many choices: for each prime the cluster has at least two exposed vertices, so \(q\) divides the product of the three exposed nonzero differences. Cluster roles and squared-edge designations take only a bounded number of choices per prime. The hidden root is in at most one CRT residue modulo \(Q_i\): at depth two use its exposed squared-edge mate; at depth one use an exposed cluster mate. Thus the total mass of blocks for which **some** such role cell has at most \(J\) actual roots is \(O(M^\eta J n^3)\). The unrestricted exact-score partner fibre has at most \(O(M^\eta n^2)\) blocks by choosing one chord. All pairs involving such a small-cell block therefore cost \(O(M^\eta J n^5)\), without any comparison of resultants.

In particular \(q\ge M^{4/5}\) forces some \(Q_i\ge M\) and its cell has at most one root. At \(m=2\) use depth one on all three cluster vertices to get \(\prod_iQ_i=q^3\) and the analogous ambient threshold \(q\ge M^{4/3}\). No distribution hypothesis on the actual set is used. Varying intermediate \(q\) with four populous role cells remains open here.

## 5. Unpredictable cancellation supported on one singleton role

Still at \(\ell\ne0\), suppose the singleton (the one vertex outside the three-root cluster) is the same **role** for every prime of a given block's \(q\). It may differ from block to block and between the two compared blocks. The integer \(q\) itself is not predicted or bounded. Then the whole marked resultant-class energy is \(O(M^\eta n^5)\). The case \(q=1\) is already in (5).

**Local rectangular estimate.** For any actual four role sets of sizes \(m_a,m_b,m_c,m_d\), the matching-product energy is at most
\[
 M^\eta (m_a m_b m_c m_d)\min\{m_a+m_c,m_b+m_d\} \tag{6}
\]
for the matching \((a,c),(b,d)\), and the corresponding formula for the other matching. In fact, for a chord between sets of sizes \(u,v\), the proof of (1), with a specified actual anchor in the first role, gives \(\sum_{e,x}w_e(x)^2\ll M^\eta(uv+v^2)\). Cauchy in \(x\) gives \(\sum_e w_e^2\ll M^\eta uv(u+v)\). Its score mean in (2) is \(M^\eta uv\). At each \(\alpha\), Hölder and (3) give the product of the two class-square sums for the two chords. Use the supremum for the better chord and integrate the other. This proves (6), also for arbitrarily restricted nonnegative block counts.

**Marks with two- and three-anchor incidence.** Record \(q\), the fixed singleton role, the squared-edge choices, and the complete cluster-role residue cells \(B_i\) from Section 4. The singleton cell is all of \(A\). The mark is denoted by \(B\), and \(m_i=|B_i|\). Blocks with a cell of size at most 3 can be removed by Section 4. At every prime the three cluster roles contain a shared residue modulo \(p\), and the squared-edge endpoints share a residue modulo \(p^2\). Any two of the cluster roles therefore determine that latter residue and all cluster cells once \(q\) and the roles of the squared edges are specified. Moreover \(q\) divides the difference of any two **distinct** actual roots chosen from two of these cluster cells. Consequently any such actual pair generates only \(M^\eta\) marks: enumerate divisors of its gap and the edge choices. Any three distinct actual roots in specified three role cells also generate only \(M^\eta\) marks, since they contain two cluster roles. When counting weighted marks by products of two or three cell populations, requiring the substituted roots distinct costs at most a constant: each new slot avoids at most two choices, while all cell sizes are at least 4.

Let \(x,y,z\) name the three cluster roles in decreasing population order, using fixed tie-breaking, and let \(o\) be the singleton. Use weight \(w_B=m_xm_y\). The two-anchor count gives
\[
          \sum_B w_B\ll M^\eta n^2.
\]
The three-anchor count likewise gives \(\sum_B m_xm_zm_o\ll M^\eta n^3\). Role names can vary with the mark; there are only finitely many choices.

**Weighted energy.** Write \(r_B(\ell,[R])\) for the genuine block counts with mark \(B\). At fixed \(B\), \(q\) is known, so the same projection as in (5) bounds \(\sum_{\ell,[R]}r_B(\ell,[R])^2\) by \(M^\eta\) times its matching-product energy. Choose for \(B\) a cross matching having one entire chord in the cluster (its three roles contain two of one sign and one of the other). Formula (6) then gives the bound
\[
 \sum_{\ell,[R]}r_B(\ell,[R])^2
          \ll M^\eta m_x(m_xm_ym_zm_o).
\]
Cauchy in \(B\) at each label \((\ell,[R])\), with weight \(w_B\), now gives the total energy
\[
 \sum_{\ell,[R]}\left(\sum_B r_B(\ell,[R])\right)^2
 \le \left(\sum_B w_B\right)
       \left(\sum_B \frac{\sum_{\ell,[R]}r_B(\ell,[R])^2}{w_B}\right)
 \ll M^\eta n^2 n^3 .
\]
The matching may vary with \(B\), since it is used only for the local diagonal energy. The same proof for \(m=2\) uses depth one for all three cluster roles and no squared-edge designations. The mixed comparison of arbitrary two subsets of these marks follows by Cauchy, including fixed scores with different singleton roles or different \(q\)'s between the two sides.

A variant allows the singleton roles to range among **two fixed opposite-sign roles**, with no cell size condition. The other two roles \(u,v\) are always cluster members and also have opposite signs. Their actual pair and the divisors/edge choices determine the mark, so use \(w_B=m_um_v\). Choose the cross matching containing \((u,v)\) in (6). Dividing its bound by the weight leaves \(O(\max(m_u,m_v)m_i m_j)\) for the other two roles \(i,j\), hence a triple charged exactly as above. The two permitted singleton roles may vary between marks (only finitely many role-pair choices).

A variant allows all singleton roles to belong to just one sign side, say \(c,d\), provided \(\min(m_c,m_d)\le\max(m_a,m_b)\) for the four actual cells of the mark. In this case \(a,b\) are cluster roles at every prime. They determine the mark from their actual pair and the divisor/edge choices, as in the two-anchor argument, so use \(w_B=m_am_b\). In (6) choose a matching pairing the smaller of \(c,d\) with one of \(a,b\), leaving \(O(\max(m_a,m_b)m_cm_d)\) after dividing by the weight. Three actual roots in these roles determine all prime residues of the mark, since there are at least two cluster vertices, including some squared-edge vertex, among any three roles at each prime. Thus the same weighted sum applies. If singleton roles vary freely and no two roles are cluster members at all primes, the unrestricted two-anchor mark count does not follow from this proof.

## 6. A coarser ancestry comparison, with no fixed resultant class or singleton role

For \(R\ne0\), let \(L_m(B)\) be the squarefree product of primes occurring with exponent nonzero modulo \(m\) in at least one of the four actual crossing gaps. At a common exact nonzero score \(\ell\), remove from \(L_m(B)\) the primes dividing \(\ell K(\ell)\), for any prescribed polynomial-height nonzero \(K(\ell)\), and call the reduced support \(L_m^{\mathrm{red}}(B)\).

The collision count with equal reduced supports on the two sides costs \(O(M^\eta n^5)\), with no comparison of the resultant values or their signed power classes. For at fixed \((\ell,L_m^{\mathrm{red}})\), every prime in the matching-product class is supported on \(\ell K(\ell)L_m^{\mathrm{red}}\), allowing only \(M^\eta\) matching classes. Use the same projection and Cauchy as in (5), with \(L_m^{\mathrm{red}}\) replacing \([R]\). A bounded two-sided degree comparison on these reduced support labels costs the same operator-norm factor as in Section 2. For example when the maximum of their two reduced cofactors after dividing by their gcd is at most \(J\), both degrees are \(O(M^\eta J)\) by divisor counting, and the cost is \(O(M^\eta J n^5)\).

Outside \(\ell\)'s support, \(L_m\) is precisely the support of \(\operatorname{rad}(d(B))q(B)\): either the total valuation is nonzero modulo \(m\), or some individual valuation is nonzero with total zero. Thus this cut can handle intermediate cancellation of arbitrary prime orientations, even when the total-class part and cancellation part are reallocated between the sides. It does not show that unrelated support labels occur rarely.

### Keeping an unrestricted part of the cancellation support as a shared label

The weighted argument of Section 5 can mark only a divisor \(q_{\mathrm{good}}\mid q(B)\) of the cancellation support whose possible singleton roles are one fixed opposite-sign pair. Let \(q_{\mathrm{rest}}=q/q_{\mathrm{good}}\) have arbitrary size and singleton orientations. In the local projection keep \((\ell,[R],q_{\mathrm{rest}})\) as the score/class label. For each mark, \(q_{\mathrm{good}}\) is supplied by the mark and \(q_{\mathrm{rest}}\) by the label, so every matching-product class is still supported on the same known integer \(d(B)\ell q_{\mathrm{good}}q_{\mathrm{rest}}\). After the local Cauchy, summing both \([R]\) and \(q_{\mathrm{rest}}\) only splits the actual matching counts and is therefore harmless. All cell and weighted arguments use only \(q_{\mathrm{good}}\), so they are unchanged. For example choose \(q_{\mathrm{good}}\) to include all primes with singleton in a designated opposite-sign pair.

This gives \(O(M^\eta n^5)\) when the two sides share \([R]\) and the leftover support \(q_{\mathrm{rest}}\) but need **not** share their good cancellation supports. The designated pair may differ on the two sides by mixed Cauchy. One can likewise allow the leftover supports to differ by primes in a prescribed \(K(\ell)\) and aggregate them by reduced support, since the discarded primes are known at each label. This is not an assertion that the remaining unrestricted supports typically match.

## 7. Exact examples at distinct numeric resultants

For pure cubes and \(m=3\), the two blocks
\[
             (16,37;28,32),\qquad (9,15;11,14)
\]
have the same score \(29\) but resultants \(8640=5\cdot12^3\) and \(40=5\cdot2^3\). In the first block the gap vector is \((-12,-16,9,5)\); at \(2\) the valuation vector is \((2,4,0,0)\) with singleton \(37\), and at \(3\) it is \((1,0,2,0)\) with singleton \(32\). Thus \(q=6\) and the singleton roles have opposite signs. In the second block the vector is \((-2,-5,4,1)\) and \(q'=2\), with singleton \(14\). This falls under the mixed same-resultant-class cut even though the numeric resultants, cancellation supports, and singleton roles need not agree. Reversing the second block gives the original collision sides \((16,37,11,14)\) and \((28,32,9,15)\), whose ordinary defect is \(-6\). All eight roots are distinct and the cross pair ordinary-sum and square-sum sets are disjoint. The first positive triple's score \(56080\) lies between \(38^3\) and \(39^3\). Common dilation by a positive cube coprime to \(6\) preserves these exclusions, the displayed classes, and the two cancellation supports.

There is also a genuine instance of the **three-singleton-role pattern**, which need not reduce to the two-role hypothesis within the specified split. The blocks \((4,50;25,40)\) and \((39,44;12,46)\) share score \(45439\) with resultants \(189000=7\cdot30^3\) and \(12096=7\cdot12^3\). The first gap vector is \((-21,-36,25,10)\). Its support \(q=30\) consists of \(2,3,5\), whose singleton roles are respectively \(25,50,4\), all different. The second gap vector is \((27,-7,32,-2)\), whose support is \(q'=2\) with singleton \(39\). This verifies the incidence pattern but does not claim that the tuple escapes all known arithmetic comparisons or all re-splits. The original sides \((4,50,12,46)\) and \((25,40,39,44)\) again satisfy the distinctness and pair-sum exclusions, have ordinary defect \(-36\), and \(4^3+50^3+12^3=126792\) is strictly between \(50^3\) and \(51^3\). Neither example has enough multiplicity to bear on the unmarked energy estimate.

## 8. Independently, small exact power parts give a one-sided cut

For a nonzero resultant write (|R|=dV^m) with (d>0) (m)-free and (Vge1). If **at least one** of the two blocks has (Vle K), compare their (m)-power classes. Given the unflagged block there are at most (2K) signed numeric resultant values in its partner's specified class, even when the allowed quotient class depends on the complete unflagged block and on the exact score. The [exact fixed-((ell,R)) divisor bound](fixed-resultant-shapes.md) recovers only (M^eta) actual blocks per value. The resulting eighth-moment subcount is (O(M^eta JKn^4)) for a list of (J) such quotient classes. More generally it suffices that the possible exact (V)'s are in a list of at most (K) values at each ((ell,d)), without any numerical smallness assumption. This does not require estimating the weighted norm of the unflagged class family.

In particular equality of the resultant power classes is enough for this one-sided branch when (Vle n), stronger than imposing that the reduced numeric cofactor be at most (n). The full same-(m)-class stratum also closes automatically at every density with (M^{4/m}ll n), since (|R|ll M^4). At critical density, for example, any fixed (mge8) suffices. This is useful when the geometric weighted means above do not apply, but it does not constrain the quotient class of an arbitrary collision.
