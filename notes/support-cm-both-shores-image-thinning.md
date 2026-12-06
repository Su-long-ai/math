# Both-shore elliptic image thinning in the original medium window

**Unrestricted scalar \(E_8\) OPEN.** This strengthens the prime-product exponent of the [original CM medium window](https://github.com/Su-long-ai/math/blob/d14ba23dd85c7587d685c020e6b63805f002bdd5/notes/original-medium-prime-cm-permutation-and-single-integer.md), but for a **newly doubly calibrated integer**, not for its earlier integer \(I_m\). The larger product is consistent with the exact local field law on the smaller image. Both original row weights and their order of merging are retained.

Fix \(M\le n^C\), \(T=\sum_s(\sum_Ew_E)^2\ge n^{5+\delta}\), \(0\le w_E\le1,\ \sum_{s,E}w_E\le n^4\), exactly as in the original symmetric nonzero-score product. The physical points on \(Y^2=X^3-X\) have actual \(X_E=N_E/s\) and degree at most two; each \((s,N_E)\) reads at most \(L=M^{o(1)}\) rows. Fix \(b=2^k B\) with \(k\ge1\) and \(B\) odd, all **fixed independently of \(n\)**. Choose a fixed large odd prime \(\ell\nmid B\). Put \(L_j(X)=x([j]P_X)\). For every fixed \(\eta>0\) there is a fixed polynomial window \([n^\epsilon,n^\gamma]\), \(\gamma<1+\delta\), and a single fixed choice \(m=\ell^j>1,\ j\le R\), from a bounded list, such that on a positive proportion of the original weight the live prime product for
\[
                    L_{bm}(X_E)=L_b(X_F)\pmod p
\]
exceeds \(n^{(k+1)\tau(B)(1+\delta)-\eta}\). At every counted prime both reductions have high order \(>n^\beta\) for a fixed \(\beta>0\). The primes lie in the good supersingular bank \(p\equiv3\bmod4,\ p\not\equiv-1\bmod\ell\), off finitely many multiplier primes. They divide the first branch of one nonzero, exactly readable integer defined below.

## 1. A reciprocal gain on the correct finite image

Both twists \(dY^2=X^3-X\) have \(p+1\) points for \(p\equiv3\bmod4\), by oddness of the quadratic-character sum. Both have full rational two-torsion. If \(a=v_2(p+1)\ge2\), their \(2\)-primary groups have rank two and invariant exponents \(r,t\ge1,\ r+t=a\). Their kernels of \([2^k]\) have size \(2^{\min(k,r)+\min(k,t)}\ge2^{1+\min(k,a-1)}\). In any finite abelian group the kernel of \([B]\) has size at least \(\gcd(B,\#G)\) (factor prime by prime and use the invariant factors). Thus put
\[
                   c_b(p)=2^{1+\min(k,a-1)}\,\gcd(B,p+1).
\]
The union \(J_p=L_b(\mathbb P^1(\mathbb F_p))\) of the two images in abscissae then has \(|J_p|\le(p+1)/c_b(p)+4\): count the two actual point-group images up to sign, allowing the at most four two-torsion corrections across them. No restriction to a single rational twist is presumed.

Multiplication by \(\ell\) is a permutation on each of the two point groups, and hence on the full projective abscissa line by the [Bell–Camero–Cho–Hyde–Lu–Miller–Thompson–Zhu criterion, Corollary 2.6](https://arxiv.org/pdf/2103.00074#page=8). On this inert bank the criterion is just \(\ell\nmid p+1\). It commutes with \([b]\), so \(\sigma=L_\ell\) permutes \(J_p\). By PNT in the fixed progressions and partial summation,
\[
        \sum_p \frac{c_b(p)\log p}{p+1}
         =\left(\rho_\ell (k+1)\tau(B)(\gamma-\epsilon)+o(1)\right)\log n ,
         \qquad \rho_\ell=1-\frac1{\ell-1}.
\]
Indeed the \(2\)-primary weights on the exact strata \(a=2,\ldots,k\) each give \(2^a\cdot2^{-a}=1\), and the tail \(p\equiv-1\bmod2^{k+1}\) gives \(2^{k+1}\cdot 2^{-k}=2\). For odd \(B\) expand \(\gcd(B,p+1)=\sum_{d\mid B}\phi(d)1_{p\equiv-1\bmod d}\); each term has average one on prime reduced classes. The \(\ell\) restriction is independent of these fixed moduli by CRT. This reciprocal gain is the **natural complete law** after doubling, not a surplus over that law.

## 2. Re-run Fejér on the same physical weights, then take integer divisors

At each \(p\) discard a row **before merging** only for the original unary gates, now requiring its starting order \(>b n^\beta\). The same height screen as in the original note loses \(O_b(n^{3\beta})\) actual primes per non-torsion row; choose \(3\beta<\epsilon\). All measured abscissae are finite ordinary nonbranch points after the two multiplications. Their orders remain \(>n^\beta\) since \([b]\) loses at most a factor \(b\) and \([\ell]\) is a permutation. Global torsion or branch rows at a fixed \(s\) cost \(L\) per \(s\), and the total pair cost is \(Ln^4\); no pair mask is inserted before Cauchy. The weighted loss against \(\sum_p(\log p)/|J_p|\) is negligible by the per-row bad-prime bound and \(|J_p|\gg_b p\), the latter following also from degree \(b^2\).

At fixed \((s,p)\) fold the actual screened weights by \(L_b(X_E)\bmod p\) into \(\mu\) on \(J_p\), with total \(B_{s,p}\). Let \(S_j=\sum_{z\in J_p}\mu(z)\mu(\sigma^j z)\). The exact symmetric Fejér inequality is
\[
  (R+1)S_0+2\sum_{j=1}^R (R+1-j)S_j
    =\sum_{z\in J_p}\left(\sum_{i=0}^R\mu(\sigma^i z)\right)^2
    \ge (R+1)^2 B_{s,p}^2/|J_p|.
\]
The diagonal \(S_0\) has \(\log p\)-weighted total \(O_b(T\log n)+O_b(L n^{4+\gamma}\log n)\). Exact transformed equality \(L_b(X_E)=L_b(X_F)\) costs \(O_b(L)\) true partners per source by the fixed-degree rational map and the exact \((s,N)\) receiver. When the transformed rationals differ, the prime divides their true nonzero numerator difference, of polynomial height, hence the sum of logarithms on that pair is \(O_{b,C}(\log n)\). For every fixed \(j>0\), the exact identity \(L_{b\ell^j}(X_E)=L_b(X_F)\) is paid in exactly the same manner **after** the Fejér extraction; it never contributes to a claimed nonzero divisor product.

Take \(\epsilon\) small, \(\gamma\) just below \(1+\delta\), \(\ell\) large fixed, and then \(R\) large fixed to amortize the \(S_0\) term. This fixes some \(j>0\) with prime-contact log mass larger than the specified exponent by a fixed margin, times \(T\log n\). The contact log sum on a single nonzero exact pair is \(O_{b,\ell,R,C}(\log n)\). Therefore a positive proportion of the same original weight has a contact product beyond the stated threshold. Global identical quadratic fields of the two starting rows can also be removed for \(Ln^4\) pairs by the original fixed-twist receiver and the same prime ceiling. This argument requires symmetry of the summed physical product, not merely a subset of comparable mass with arbitrary cross-edge deletions.

## 3. A new integer with the same zero-prefix readback and only one live graph

Write \(L_{bm}(X_E)=a_1/b_1,\ L_b(X_F)=a_2/b_2\) in lowest terms, \(b_i>0\), and put
\[
 \begin{split}
 S&=b_1b_2s,\quad U=a_1b_2s,\quad V=-b_1a_2s,\\
 I_{b,m}&=2(U+V)(UV-S^2)\\
 &=-2b_1b_2s^3(a_1b_2-b_1a_2)(a_1a_2+b_1b_2).
 \end{split}
\]
At a measured prime \(S\) is a unit (both large-order reductions are finite and \(s\) is a unary unit), and each contact divides the first factor. The other factor is a unit there: if \(Z=U/S=-V/S\), it is \(-S^2(Z^2+1)\); \(Z^2=-1\) would force order four by the doubling numerator, contrary to the high-order gate.

In fact no live pair from the image can meet the *second* branch at these \(p\)'s. For \(Z=L_{bm}(X_E)\), \(Y=L_b(X_F)\), that equation is \(Y=-1/Z\). On the actual twist this is the abscissa action \(P\mapsto P+(0,0)\). It stays in the same twist (the two radicands differ by a fourth power). But \((0,0)\notin[2]E_d(\mathbb F_p)\) for either twist at \(p\equiv3\bmod4\): the numerator \((X^2+1)^2\) in the same doubling formula never vanishes on this field, and the branch points double to infinity. Both current points are in an even-multiple image; the relation, even up to sign, is impossible. Exact \(I_{b,m}=0\) costs \(O_b(Ln^4)\) in the original characteristic-zero product, since for a fixed upper abscissa either of its two branches gives at most one lower transformed abscissa, hence at most \(b^2\) original abscissae. The globally zero and above ordinary screens are not counted as additional successful primes.

Given nonzero \(I_{b,m}\), choose the signed divisor factors \(D=U+V,\ P=UV-S^2\). The exact equality
\[
                   D^2-4P=(U-V)^2+4 S^2>0
\]
and the Gaussian norm divisor count give \(L\) possibilities for \(S,U,V\). From \(U/S\) and \(-V/S\) read both lowest terms and then \(s=S/(b_1b_2)\); each curve map has bounded degree \(b^2 m^2\), and both physical shores follow by their exact \((s,N)\) fibres. This is the genuine eight-root integer decoder without early names. The height of the new code grows: canonical height gives \(O_{C}((bm)^2\log M)\) for its logarithmic height, and the maps introduced by \(2^k\) carry degree \(4^k\). The larger prime product may not be compared to the *unmultiplied* code height.

If two fixed **coprime** multipliers \(b',b''\) at the same \(p,m\) both give the high-order contact for the same original pair, they do not grant two free compressed observations of the same branch. Their signs in the local twist must agree, since opposite signs would make the order of \(2[m]P_E\) divide \(b'b''\). The remaining difference is killed by both integers and thus zero. This recovers the original uncalibrated contact; the joint abscissa map on high-order points is injective up to sign by the same argument. There is no same-prime multiplication of the reciprocal gain for two such calibrations.

## 4. Unfiltered mixed mode, with the correct null

The [original full-integer companion](https://github.com/Su-long-ai/math/blob/c5c0898aa6069b79047072963c5fb1096a41f8fe/notes/original-medium-cm-integer-and-nonprincipal-companion.md) applies with \(W=-Y\), \(K=(ZW+1)/(Z-W)\), now to the new integer. Use only the first unary correction \(L_1(Z)=(Z^2+1)/(2Z)\). For any prescribed character \(\chi_p\) with \(\chi_p^2\ne1\), the factor \(\chi_p(K^2+1)\overline{\chi_p}^{\,2}(L_1(Z))\) is exactly one on **every** live zero of the new integer at this bank; there is no competing second branch. The pure companion remains a unary-gauged difference convolution with norm \(\sqrt p\), and the folded shore square collision sum is controlled by the same \(S_0\) above, since \(L_m\) permutes \(J_p\). Averaging a common bounded-polynomial interval frequency \(\lambda\) with \(1_{p\nmid\lambda}e_p(\lambda I_{b,m})\) therefore gives the proven window lower up to the same \(p^{-1/2}\) collision loss. No substituted small denominator is used. This is not a surplus over the one-graph null, whose density has itself increased on the compressed image. In particular none of these statements bounds the attained prime-product names before the code is read.

[Finite regression](https://github.com/Su-long-ai/math/blob/07f7f7cd38a4606efd105015e9ebf150285254dd/experiments/support-cm-both-shores-image-thinning.js): 98 compressed panels on both true twists, 936 tested reciprocal exclusions, 1,309 genuine integer-row window profiles, and 3,128 observed contacts not already uncalibrated. One true eight-distinct fixture uses physical rows \((10,1;4,11)\) and \((6,3;5,8)\), \(s=-394\), \(p=11,\ b=2,\ m=7\). The exact rational multiplications give transformed abscissa \(7\bmod11\) while the uncalibrated abscissae are \(7,3\bmod11\); the 1,513-digit realized code is nonzero and its measured first factor has the specified prime. This finite fixture does not claim high-order asymptotic mass.


## 5. Exact new torsion height after paying all lower calibrated contacts

When the goal is to retain *strictly new local kernel contacts*, take \(m=1\) and use the direct Cauchy term \(S_0\), not the positive-index Fejér selection. Fix any lower depth \(k_0\ge0\), and retain any fixed window \(0<\epsilon<\gamma<1+\delta\). Then, for every fixed \(\eta>0\), there is a fixed integer \(j>k_0\) for which a positive proportion of the actual original pairs has a prime product
\[
                            >n^{\gamma-\epsilon-\eta}
\]
of good \(p\) in this window at which the high-order starting points have a **genuine difference up to sign of exact order \(2^j\)**. In particular these contacts are absent from all equalities of the two abscissae after multiplication by \([2^{k_0}]\). The primes are inert and satisfy \(p\equiv-1\bmod2^{j+1}\). By taking the upper exponent to the allowed ceiling, the product exponent can approach \(1+\delta\). On a genuine symmetric early \((s,Q)\) re-run use ceiling \(1+\delta-\beta\) instead, not a complementary pair mask.

To see this, choose another fixed \(k>k_0\) and use the square of the actual \(L_{2^k}(X_E)\)-residue bins on both shores, with the early high-order gates. There is no need for an auxiliary \(\ell\)-bank restriction. Section 1 with \(B=1,\rho_\ell=1\) yields prime-contact log mass at least \(((k+1)(\gamma-\epsilon)-o(1))T\log n\) by direct Cauchy. Exact equality of the two characteristic-zero \(L_{2^k}\) values costs \(O_k(Ln^4)\), paid at all primes by the window upper bound; do the same for the lower calibration. Every true pair with unequal characteristic-zero \(L_{2^{k_0}}\) values has total prime log mass of its lower-depth contacts \(O_{C,k_0}(\log n)\), independently of \(k\), by the numerator divisors of **that lower-height difference**. Thus on the actual stock after subtracting those lower contacts the log coefficient is at least \((k+1)(\gamma-\epsilon)-C_{C,k_0}-o(1)\). One can also obtain an arbitrary fixed exponent for their aggregate (unclassified) prime product by increasing \(k\).

For a surviving counted prime, a point of order \(>n^\beta\) after \([2^k]\) determines a unique relative sign of the two starting reductions; the chosen sign has difference killed by \(2^k\) but not \(2^{k_0}\). A conflicting sign at lower depth would force two-torsion at the higher depth. The exact order is therefore \(2^j\), \(k_0<j\le k\), independent of the representatives of the original two sign classes. The \(2\)-part of either twist has rank two, so the group exponent divides \((p+1)/2\), giving the claimed AP for \(p\). Divide the preceding log coefficient by \(k-k_0\) and take \(k\) large enough that the result exceeds \(\gamma-\epsilon-\eta\) by a fixed margin. One exact order level \(j\) has at least this weighted mass. Finally each individual nonzero pair's log mass is \(O_{C,k}(\log n)\) by the upper calibrated difference, which converts the average into the stated positive portion. This is a strict novelty statement for the actual local torsion order, not just an increase caused by comparing to a different integer height. On this portion the previously defined \(I_{2^k,1}\) still has its zero-prefix readback and contains the selected factors in its first branch. Neither the \(j\)-dependent division-polynomial height nor the attained prime names are paid by this argument.

[Exact torsion-level regression](https://github.com/Su-long-ai/math/blob/f75554b2815b3653deb4bcf422efa7bfbf84b957/experiments/support-cm-both-shores-image-thinning.js) verifies the genuine relative sign and level against both actual lifts at 11,952 matched finite states, including 7,344, 3,072, and 1,536 states of exact orders \(2,4,8\) respectively, and checks the AP condition in each case.
