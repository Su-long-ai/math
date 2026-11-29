# A direct eighth-moment saving for unions of long root progressions

Let \(n=|A|\asymp\sqrt M\), \(A\subset[1,M]\cap\mathbb Z\). Suppose \(A\) is contained in a disjoint union of complete integer arithmetic progressions of total length \(O(n)\), each of length at least \(n^{1/3+\nu}\), for some fixed \(\nu>0\). The starts and steps can be arbitrary. Then the **entire** pure-cube eighth moment satisfies
\[
             T(A)=\int_{\mathbb T}\left|\sum_{x\in A}e(\alpha x^3)\right|^8d\alpha
                   \ll_\nu n^{6-\delta}
\tag{1}
\]
for some \(\delta>0\) (with dependence also on the given absolute cover and density constants). This is an unconditional fixed power below the critical \(n^6\) baseline for this root class, not the \(M^\eta n^5\) target. Unlike [the diversified-step argument](diversified-root-ap-large-values.md), (1) has no relative-step hypothesis; unlike [the translated GAP sieve](translated-cube-sieve-ap-cover.md), it needs no hypothesis on the additive structure of the cubic scores.

The proof can enlarge \(A\) to the disjoint union, since the exact integer collision count is monotone in the root set. It does not replace the Fourier magnitudes of arbitrary subsets by those of their ambient progressions pointwise.

## 1. Simultaneous phase control for one complete progression

Write a progression as \(u+g j\) with \(u\) one of its middle terms and the index interval for \(j\) of length \(H\), centered to within \(1\) of zero. Set \(G=\gcd(u,g)\), \(a=u/G,\ b=g/G\); both are positive and \(\gcd(a,b)=1\). For a small constant \(\kappa>0\), say the block is good when \(|F_i(\alpha)|\ge H n^{-3\kappa}\). The polynomial Weyl inverse principle, [Matomäki–Shao, Lemma 3.1](https://academic.oup.com/imrn/article/2021/16/12330/5558145), yields a common \(1\le q\le n^{O(\kappa)}\) with
\[
 \|q\alpha g^3\|\le s_3,\qquad
 \|3q\alpha u g^2\|\le s_2,\qquad
 \|3q\alpha u^2g\|\le s_1,\qquad
              s_j=n^{O(\kappa)}H^{-j}.
\tag{2}
\]
Applying the lemma on a shifted index interval and transferring back to its center costs only a fixed constant in each radius, since the index shift is \(O(H)\) and the binomial formulas are triangular. The inverse lemma concerns the full progression, not arbitrary weights.

For fixed \(q\), the coordinate \(\xi=qG^3 b\alpha\) is Haar uniform. The three tests in (2) become
\[
                   \|b^2\xi\|\le s_3,\quad
                   \|3ab\xi\|\le s_2,\quad
                   \|3a^2\xi\|\le s_1.
\]
There are two uniform, complementary bounds on the measure \(\mu\) of this joint test:
\[
 \mu\ll s_3(s_2+b^{-1})(s_1+b^{-1}),\qquad
 \mu\ll (s_3+b/a)(s_2+b/a)s_1 .
\tag{3}
\]
For the first, write \(b^2\xi=k+t\) where \(k\) runs uniformly modulo \(b^2\) and \(|t|\le s_3\). With \(t\) fixed, the second inequality leaves \(O(1+bs_2)\) possible \(k\bmod b\) since \(\gcd(3a,b)\le3\). For a fixed such residue \(k=r+b l\), the third inequality leaves \(O(1+bs_1)\) possible \(l\bmod b\), using \(\gcd(3a^2,b)\le3\). Integrate in \(t\) and divide by \(b^2\).

For the second bound fix \(k\) instead and set \(R=a/b\). As \(t\) ranges over length \(2s_3\), the second phase is restricted to \(O(1+Rs_3)\) short intervals in \(t\), in each of which the third phase sweeps \(O(Rs_2)\) distance; its slope is \(3R^2\). Thus the third test leaves total \(t\)-measure at most \(O((1+Rs_3)(1+Rs_2)s_1/R^2)\). Average over \(k\). The offsets of phases in either argument are allowed to depend on \(k\). Taking the union over the \(q\)'s costs another \(n^{O(\kappa)}\).

## 2. Low centers and high centers of small base gcd

Fix \(1/3<\rho<\min(2/5,1/3+\nu)\), so every \(H\ge n^\rho\). Choose positive constants \(\sigma,\pi,\gamma\) and thresholds \(v_1,v_2\) with
\[
\begin{gathered}
 \pi>2/3-\rho,\quad \gamma>\pi,\quad
 2-\sigma-\gamma>v_1+v_2,\\
 \rho<v_1<2\rho,\quad 2\rho<v_2<3\rho,\qquad
 4\rho+v_1>2,\quad 3\rho+v_2>2 .
\end{gathered}
\tag{4}
\]
They exist by taking \(\pi,\gamma\) just above \(2/3-\rho\), \(\sigma>0\) small, \(v_1\) just above \(2-4\rho\) and \(v_2\) just above \(2-3\rho\); the slack in the summed constraint is \(8\rho-8/3>0\). All \(n^{O(\kappa)}\) losses below are harmless with \(\kappa\) sufficiently small relative to these fixed margins.

Blocks with \(u\le n^{2-\sigma}\) have every root at most \(O(n^{2-\sigma})\), by the middle choice and positivity of the first term. Their eighth moment is \(O_\eta(M^\eta n^{6-\sigma})\) by the [localized Hughes–Wooley estimate](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height).

For the next group assume \(u>n^{2-\sigma}\) and \(G\le n^\gamma\). Then \(b(a/b)=a=u/G>n^{2-\sigma-\gamma}\), so either \(b\ge n^{v_1}\) or \(a/b\ge n^{v_2}\). The first bound in (3) in the former case gives measure \(O(n^{O(\kappa)-4\rho-v_1})\), since \(v_1\) lies between \(\rho\) and \(2\rho\). The second bound in the latter case gives \(O(n^{O(\kappa)-3\rho-v_2})\). After counting \(q\), every block in this group therefore has good measure \(O(n^{-2-\delta_0})\) for a fixed \(\delta_0>0\). A frequency where the total over the group has magnitude at least \(n^{1-\kappa}\) must have good blocks of total length \(\gg n^{1-\kappa}\): all bad amplitudes sum to \(O(n^{1-3\kappa})\). Integrating this weighted good count proves that the large-value measure of this group is \(O(n^{-2-\delta_0/2})\) after a further small choice of \(\kappa\).

## 3. Large base gcd: distant steps versus nearby steps

Now restrict to \(u>n^{2-\sigma}, G>n^\gamma\), writing \(F=\sum_iF_i\) just for this group. Call a pair of steps *near* if \(\max(g_i,g_j)/\gcd(g_i,g_j)<n^\pi\), and *far* otherwise. The measure for a far pair to be good is
\[
                O\!\left(n^{O(\kappa)}
                   (n^{-6\rho}+n^{-3\rho-3\pi})\right),
\tag{5}
\]
using only the leading test in (2) and the [two one-dimensional Bohr arc count](diversified-root-ap-large-values.md#1-a-sparse-set-of-large-values-on-each-block). Multiplication by \(q_i,q_j\le n^{O(\kappa)}\) only decreases a reduced maximum by \(n^{O(\kappa)}\). Both exponents in (5) have a margin beyond \(2\) by (4).

Expand the **signed** identity \(|F|^2=U_{\rm near}+U_{\rm far}\), where each term is the sum of \(F_i\overline{F_j}\) over the indicated ordered pairs. For any high value \(|F|\ge n^{1-\kappa}\) either \(|U_{\rm far}|\ge n^{2-2\kappa}/2\) or \(|U_{\rm near}|\ge n^{2-2\kappa}/2\). In the first case remove pair terms with a bad block, whose total absolute value is \(O(n^{2-3\kappa})\). Thus the sum of \(H_iH_j\) over good far pairs is \(\gg n^{2-2\kappa}\). Integration and (5) show that the first high-value set has measure \(O(n^{-2-\delta_1})\).

In the second case keep the near terms together as
\[
 U_{\rm near}=\sum_i F_i\,\overline{F_{\mathcal N(i)}} ,
\]
where \(\mathcal N(i)\) is the list of near neighbors and \(F_{\mathcal N(i)}=\sum_{j\in\mathcal N(i)}F_j\). For any such \(j\), every root of block \(j\) is divisible by
\[
 d_{ij}=\gcd(G_j,g_i)\ge G_j/\bigl(g_j/\gcd(g_i,g_j)\bigr)
                         \ge n^{\gamma-\pi}.
\]
This is a divisor of \(g_i\), so for fixed \(i\) there are divisor-many possible \(d_{ij}\). Group the actual neighboring blocks by \(d_{ij}\). Divide each group's roots by its divisor, apply Hughes–Wooley on height \(O(M/d_{ij})\), and apply Minkowski over the divisor-many groups. As their total number of roots is \(O(n)\), this gives
\[
 \|F_{\mathcal N(i)}\|_8
       \ll_\eta n^{3/4-(\gamma-\pi)/8+\eta}.
\]
Use \(|F_i|\le H_i\), then Minkowski once again to get
\(\|U_{\rm near}\|_8\ll_\eta n^{7/4-(\gamma-\pi)/8+\eta}\). Markov at \(n^{2-2\kappa}/2\) bounds the second set's measure by
\(O_\eta(n^{-2-(\gamma-\pi)+16\kappa+8\eta})\), also a fixed saving. Absolute values of the individual near blocks were not summed in place of the grouped Fourier polynomial.

For groups 2–3, the large-value integral of \(|F|^8\) is at most \(O(n^8)\) times the high-value measure. On the complement, use \(|F|^4\le n^{4-4\kappa}\) and the divisor bound \(\int|F|^4\ll_\eta M^\eta n^2\). Combining the three actual root groups by Minkowski proves (1).

## 4. Fixed general cubic variant

The same argument yields a power below \(n^6\) for every fixed integral cubic if the cover lengths are at least \(n^{2/5+\nu}\). First depress it by the usual fixed integral affine substitution of the roots, so the scalar equation is that of \(x^3+kx\), with fixed integer \(k\), on an interval contained in \(O_P(M)\). Finitely many nonpositive transformed roots can be removed at the target scale by the binary difference bound (or placed separately); after a fixed change of sign the remaining transformed roots are positive. All counts are invariant under fixed multiplication of the Fourier frequency and addition of a phase constant.

For a high center the ratios between the magnitudes of the successive phase coefficients \(g^3,3u g^2,(3u^2+k)g\) are still \(\asymp u/g\). The real-subdivision bound in (3) remains unchanged. The discrete bound uses just the first two phases and weakens to \(s_3(s_2+b^{-1})\); it does not assume \((3u^2+k,g)=1\). Choose \(2/5<\rho<\min(1/2,2/5+\nu)\); use \(v_1\) just above \(2-3\rho\) but below \(2\rho\), and \(v_2\) just above \(1-\rho/2\) but below \(2\rho\). The two bounds then give exponents \(3\rho+v_1>2\) and \(\rho+2v_2>2\). Conditions \(\pi>2/3-\rho,\ \gamma>\pi,\ 2-\sigma-\gamma>v_1+v_2\) again have strict slack. The near-neighbor division replaces a fixed depressed cubic by \(d^3x^3+kdx\) of polynomial coefficient height; the [explicit ordinary-defect factorization](cubic-length-band-energy.md#uniform-localized-bound-with-ambient-height) keeps the uniform \(M^\eta\) loss after dividing. The fourth-moment divisor bound is uniform as well. Thus the rest of the proof carries over with this threshold.

No arbitrary sparse root set is known here to possess an efficient long-progression cover, and the power savings in these cover classes do not prove the main \(n^5\) exponent.
