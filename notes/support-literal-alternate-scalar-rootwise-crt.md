# Direct rootwise CRT cancellation for the paired literal alternate scalar

**Unrestricted scalar eighth moment OPEN.** The denominator-only character in the [true root-product CRT splice](https://github.com/Su-long-ai/math/blob/f07da032f1964a9fd174ce834d4a3adbf8f14ea9/notes/support-literal-alternate-rootwise-crt-splice.md) can be replaced here by a character of the **complete scalar in the same alternate recut**. All local nonquadratic mixed modes retain its full additive saving. The quadratic mode has a real, explicitly removable rank-one Gauss contribution. This is not the old pairing's scalar \(\mathcal A\) in the original diffuse primitive lower.

## 1. Physical labels, local null, and global claim

Keep the original exact \(C\), \(Q\mid t\), old root-product weights and optional positive-definite actual-lag weight \(\varphi(t)\) of that note. At \(p\mid Q\) use genuine own-root gap residues
\[
 a=x-u,\quad b=y-v,\quad c=X-U,\quad d=Y-V,\quad
 z=f(x)-f(u)=f(y)-f(v),\quad z'=f(X)-f(U)=f(Y)-f(V).
\]
Equalities of these scores are exactly the original norm's old congruences. Put \(D'=(a-c)(b-d)\), \(L=(z-z')/2\). The additive word and its **same-recut literal** scalar are
\[
 H'=L\left(\frac{a+c}{a-c}+\frac{b+d}{b-d}\right),\qquad
       \mathcal A'=H'(D')^2bd .
                                                               \tag{1}
\]
Indeed the alternate crossed level is \(z-z'\), the four chord gap labels are respectively \(a,c,b,d\), and \(H'=(z-z')(ab-cd)/D'\); the canonical \(Hks\) formula gives (1). The target unary factor in the alternate geometry is \(bd=(y-v)(Y-V)\), not \(ab\). In the original root-product geometry these two factors are still individual actual gap labels, not asserted to be crossed unaries.

Assume all \(\xi_p\ne0\), all \(\chi_p\ne1\). The local kernel is \(K_p=e_p(\xi_p H')\chi_p(\mathcal A')\) with the exact denominator/scalar zero convention. If \(\chi_p\) is quadratic, replace it in the theorem by \(K_p^{\,c}=K_p-\mathcal G_p\), where
\[
 \mathcal G_p =
 \frac{p\,G(\chi_p)\chi_p(\xi_p)}{(p-1)^2}\,
 \chi_p(bd)\,1_{abcd\ne0}\,1_{z\ne z'},\qquad
 G(\chi)=\sum_{h\in\mathbb F_p}\chi(h)e_p(h).
                                                               \tag{2}
\]
This subtraction is of a specified genuine ambient conditional null, not the zero convention on the original geometric holes. In particular the difference is not an ordinary unit phase; (2) itself does not vanish at every scalar-zero point. At all nonquadratic primes \(K_p^c=K_p\). Then
\[
 \left|\sum_{\mathrm{actual\ old\ sample}}
       w(E)w(F)\varphi(t)\prod_{p\mid Q}K_p^c\right|
       \ll C_0^k Q\,{\cal D}_{Q;\varphi}(w).
                                                               \tag{3}
\]
At centered primes the summation extends the three term expressions across the local finite denominator holes as prescribed by (2); write the original summand as zero there. The old sample still means the exact original \(C\) and the old \(Q\mid t\) congruence, not a different lag in the recut. In particular if no \(\chi_p\) is quadratic, (3) holds for the **original complete alternate scalar phase** on the entire true live chart, with no correction. The normalized local Fourier Gauss cost would give only \(O(C_0^kQ^{3/2}{\cal D}_{Q;\varphi})\) without the joint analysis below.

## 2. Two-ratio complete operator on the all-unit chart

The condition \(z=z'\) contributes zero before and after centering, since \(H'=0\). Fix \(z\ne z'\). On \(a,b,c,d\) all nonzero put \(r=c/a,s=d/b\). After genuine unaries in \(a,b\), its kernel is multiplicative convolution in the two ratios \(r,s\); in particular \(bd=b^2s\), and the \(s\) character can be included in its Mellin eigencharacter. Let
\(u=(1+r)/(1-r),v=(1+s)/(1-s)\). Up to constant units of absolute value one, each eigenvalue is
\[
 \chi(L)\!\sum_{u,v\notin\{-1,1\}}
   \alpha(u-1)\overline{\alpha\chi^2}(u+1)
   \beta(v-1)\overline{\beta\chi^2}(v+1)
   \chi(u+v)\,e_p(\xi L(u+v)).
                                                               \tag{4}
\]
The eigenparameter \(\beta\) already includes the extra \(\chi(s)\). All eigenvalues in (4) are \(O(p)\), except when \(\chi\) is quadratic and \(\alpha=\beta=1\).

Here are the complete sum details. Project to \(T=u+v\), on the base \(T\notin\{0,2,-2\}\). Each open fibre in \(u\) has four distinct deleted sections \(1,-1,T-1,T+1\); include \(\infty\) in its proper compactification. If the four corresponding Kummer characters are not all trivial, there is no \(H_c^2\) of the fibre, and \(R^1_!\) is lisse of rank \(O(1)\), of weight at most one. Its local monodromy on the base is tame. One can see all local tame models directly: at \(0,\pm2\) the indicated sections collide in disjoint two-point clusters with first-order separation; blow up each coincident pair. At infinity first use \(u/T\), with two disjoint first-order clusters at 0 and 1, and blow up the two clusters. The result is a marked semistable line with separated sections. The rank-one local system is a character summand of a cyclic Kummer cover of exponent dividing \(p-1\); at a section/node the local equations after étale units are monomial Kummer. A prime-to-\(p\) root of the base parameter clears the vertical exponents, and normalization and toric resolution give semistable reduction of that cyclic covering with its marked divisors. Thus wild inertia on compact-support fibre cohomology is trivial (the semistable tame calculation, e.g. [Illusie, §6.3](https://www.imo.universite-paris-saclay.fr/~luc.illusie/Illusie-Grothendieck-nearby-cycles12.pdf)); punctures themselves only add a tame permutation action. Uniform rank/Betti here are for the fixed rank-one character summand, by Euler–Poincaré/GOS on the at most five punctures and then on the four base punctures, not by the genus of the full Kummer covering.

Tensor with \(\mathcal L_\chi(T)\mathcal L_\psi(\xi L T)\) on the base. Wild inertia at infinity is nontrivial scalar of slope one, so there are no geometric invariants and the compact trace sum is \(O(p)\) by weights. The three excluded base fibres cost \(O(p)\) trivially, including if their sections merge with cancelling characters. The generic four fibre characters are all trivial precisely when \(\alpha=\beta=1\) and \(\chi^2=1\); since \(\chi\ne1\), this is the one quadratic case. In that case extend the two sums in (4) to all \(u,v\), giving
\[
 \chi(L)\,p\sum_{T}\chi(T)e_p(\xi L T)=pG(\chi)\chi(\xi).
\]
Removing the four omitted lines costs \(O(\sqrt p)\) (one usual Gauss sum on each), and bounded intersections. This leading coefficient is independent of the nonzero score difference \(L\). Undoing the aligned Mellin basis makes this exceptional projection exactly the kernel \(\chi(bd)/(p-1)^2\) on the unit gaps in (2), with the same number of normalized states. Therefore the centered two-unit-pair operator norm is \(O(p)\) uniformly in \(L,\xi,\chi\).

## 3. The genuine zero gaps and entangled CRT weights

If \(b=0\) or \(d=0\), scalar (1) vanishes, and so does (2). Otherwise both these gaps are units. If \(a,c\) are not both units, \(D'\) requires one of them nonzero and the other zero. This forces \(z=0\) when \(a=0\), or \(z'=0\) when \(c=0\), and \(z\ne z'\) remains. The first ratio is now \(+1\) or \(-1\); the first-gap factor is rank one (one gap variable is fixed zero). The remaining binary ratio in \(b,d\) has after Mellin transform a single genuine simple additive pole, multiplied by explicit tame characters from \(\chi(H')\chi^2(D')\chi(bd)\); hence its \(\ell^2\) norm is \(O(\sqrt p)\). There is no (2) term here.

For each CRT pattern let \(D\) be the primes with all four gaps units, and \(A,C\) those with \(a=0\) and \(c=0\), respectively. Put \(S=A\cup C\) and write \(Q_D,Q_A,Q_C\) for products over these sets, not scores. Fix CRT scores \(z,z'\); they must have \(z_A=0,z'_C=0\). Tensor the actual gap operators: the unit blocks cost \(C_0^kQ_D\), and the one-zero blocks cost \(C_0^k\sqrt{Q_AQ_C}\) in the second binary pair, with separable gaps in the first. Thus the scalar at these fixed scores is bounded by \(C_0^kQ_D\sqrt{Q_AQ_C}\) times the product of four actual root-dictionary norms. For the first gap \(a\) or \(c\), take the \(\ell^2\) of the \(\ell^1\) collapse of its \(S\) coordinates over its \(D\) coordinates; for \(b,d\), take the full unit-gap \(\ell^2\) norm.

The rootwise dictionary estimate (6) of the earlier splice applies exactly to the first two types: for every fixed \(\sigma=z_S\), summing the squared collapsed norm over \(z_D\) costs \(C_0^k\), regardless of entangled true root coefficients. There are at most \(Q_C\) eligible \(z_S\)'s and \(Q_A\) eligible \(z'_S\)'s. For the second-pair norms their squared sums over *all* scores cost \(2^k\) by the true quadratic fibre for nonzero gaps at every prime. Cauchy once for each score thus adds only \(C_0^k\sqrt{Q_AQ_C}\). The normalized total for this pattern is
\(C_0^kQ_DQ_AQ_C=C_0^kQ\). Sum \(3^k\) patterns. The two old circle variables now insert exact \(C\) and the optional genuinely positive-definite \(t\)-weight with the same normalization as the earlier splice: at each \(\beta,\eta\) the four top root factors use \(\beta+\eta\), the other four use \(\beta\), and the unnormalized product is \(H(\beta+\eta)^2H(\beta)^2\), where \(H\) is its actual rootwise squared-residue Fourier norm. Its integral against the positive measure of \(\varphi\) is precisely \(\mathcal D_{Q;\varphi}(w)\), proving (3). No exact-score adaptive root/row mask or absolute per-bin upper has been substituted.

## 4. Remaining interface

For a true unmasked root-product stock having \(\mathcal D_{Q;\varphi}\ll B^k T/Q^3\) in the same old normalization, (3) has \(TQ^{-2+o(1)}\) scale, which matches—not exceeds—the natural diffuse unconditioned lower scale. The phase in that lower presently uses the **old** scalar, not this paired alternate scalar. And biased samples for the quadratic raw-gap rank-one null (2) do not automatically give a lower for its centered remainder. Thus (3) prices a new precisely identified signed operator, not the unrestricted scalar moment.
