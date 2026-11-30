# Gcd-normalized mixed means with polynomially large cancellation

Continue the [full-modulus mixed cube argument](weighted-triple-full-modulus.md). Everything below is a bound on a marked **same original cube-class** weighted mean for signed triples and its precise Young transfer. It does not force equal classes in an arbitrary scalar collision.

Let \(F(X)=X^3+kX\), \(k\ne0\) fixed, after the integral affine depression of the original cubic. Remove a fixed finite head if needed. On a true signed triple use \(S,D,L,d,V\) as in the [weighted six-to-eight reduction](weighted-original-triple-class-mean.md), with \(D=dV^3\ne0\). Write the three signed nonzero pair sums as \(u_i=e_i t_i^3\), with \(e_i>0\) cube-free, and \(\prod e_i=dc^3\). Set phase-scale height \(M\) and actual set size \(n\asymp M^{1/2}\).

**Result.** The unshifted weighted sixth mean is \(O_{P,\eta}(M^\eta n^3)\) on the entire separably marked region
\[
  \operatorname{rad}(d)\asymp M^\rho,\qquad
  \tfrac12\le\rho\le\tfrac45,\qquad c\le M^{5/6-\rho}
  \tag{1}
\]
with subpower perturbations harmless. The same holds below \(\rho=1/2\) without a bound on \(c\), by the preceding unconditional small radical argument. Consequently the true marked same-class eighth count is \(O_{P,\eta}(M^\eta n^5)\) if the two actual triple factors both satisfy these restrictions. This need not force their gcds, carries, or residue labels to agree. At the central \(\rho=3/4\) threshold, (1) permits \(c\le M^{1/12}\), with no hypothesis on common factors of the three labels.

## 1. A better high-gcd cutoff

Group true triples by exact \(g=\gcd(|X|,|Y|,|Z|)\), using \(S=gS_0,V=gV_0,L=gL_0\). The divisibility \(g\mid V\) follows from \(g^3\mid D\) and cube-freeness of \(d\). At nonzero \(L\), different \(g\)'s are divisors of that **same actual score**, so Cauchy on each \((d,L)\) costs only \(M^\eta\) times the sum of the separate energies, not Minkowski over all gcd values. The \(L=0\) contribution is \(O(M^\eta n^2)\) by the true fixed signed triple cap, obtained by fixing one root and factoring the resulting nonzero pair score.

For fixed \(g\), let \(Q\asymp_P M/g\), let \(n_g\) be the number of available actual root magnitudes divisible by \(g\), and split \(d=d_0d_1\) with \(d_0\) supported on \(g\) and \((d_1,g)=1\). The choice of \(d_0\) is \(M^{o(1)}\). The exact score relation becomes
\[
 g^2 S_0^3+kS_0-L_0=3d g^2 V_0^3,
 \qquad |dV_0^3|\ll_P Q^3.
\]
It gives \(kS_0\equiv L_0\bmod g^2\), a single progression of pitch \(g^2/(g^2,k)\gg_P g^2\). Combine it by CRT with the divisor-many root residues modulo \(\operatorname{rad}(d_1)\) from the displayed relation, which is monic up to a unit at those primes. Thus the effective uncompressed \(S_0\) side for the unequal plane-curve estimate is
\[
 X_g/\operatorname{rad}(d_1),\qquad X_g=M/g^3,
\]
rounded up to a constant. The normalized curve is absolutely irreducible because the cubic polynomial in \(S_0\) has a nonzero linear coefficient and zero quadratic coefficient, so is not a cube in \(\mathbb C(S_0)\). The shifted progression preserves this property. The \(S_0,V_0\) polynomial also has both pure cubics, so the unequal-box estimate remains uniform. A prescribed \(D/g^3\ne0\) is still completed by divisor-many factorizations.

For \(X_g\ge1\), use ambient mass \(M^\eta Q d_1^{-1/3}\) per class, then sum the square fibre bound up to a radical threshold \(R\le X_g\). As in the original argument that part is \(M^\eta Q X_g^{1/3}R^{1/3}\), whereas above \(R\) it is \(M^\eta n_g^3(1+(X_g/R)^{1/3})\). Optimize \(R\), clamping if required, to obtain
\[
 \mathcal E_g\ll M^\eta\left(n_g^3+M^{5/6}g^{-3/2}n_g^{3/2}\right).
\]
For \(X_g<1\) the fibre is already subpower, so the same bound holds. Summing with \(\sum_g n_g\ll M^\eta n\) now gives \(O(M^\eta n^3)\) on the whole region \(g\ge M^{5/9}/n\). At critical density this is \(g\ge M^{1/18}\). In the rest of the proof we therefore have \(\tau=\log_M g\le1/18\).

## 2. Effect of dividing the three pair sums by the actual gcd

Normalize the pair sums by \(g\). Their positive cube-free parts are now \(e'_i\), with \(\prod e'_i=d(c')^3\); the original \(d\) is unchanged. For an odd prime \(p\), the minimum \(p\)-adic valuation of the original pair sums equals \(h=v_p(g)\), since the linear transformation from roots to pair sums has determinant \(2\). Thus at least one of the three original \(e_i\) valuations is \(h\bmod3\). Subtract \(h\bmod3\) from all three exponent residues and reduce each to \(\{0,1,2\}\). If \(h\equiv2\bmod3\) the carry cannot increase (at most two residues move upward by three). If \(h\equiv1\bmod3\), an increase requires exactly the multiset \((1,0,0)\) of original residues, so in particular \(p\mid d_0\). At \(p=2\) both carry exponents are at most two, a fixed loss. Consequently
\[
 c'\ll c\,\operatorname{rad}(d_0),\qquad
 \gcd(e'_1,e'_2,e'_3)\ll1.
\]
The latter follows from primitivity of the normalized signed roots and the same determinant argument at odd primes; the \(2\)-part of a common cube-free divisor is bounded.

For clarity the following is a dyadic exponent computation; all implied fixed factors and the polylogarithmically many size bins can be absorbed in an arbitrarily small \(M^\eta\). Define
\[
 \sigma=\log_M\operatorname{rad}(d_0),\quad \rho_1=\rho-\sigma,\quad
 a_0=\log_M d_0,\quad
 \beta_1=\log_M b_1\ \ (d_1=a_1b_1^2,\ a_1,b_1\ {\rm squarefree\ coprime}),
 \quad\delta'=\log_M c'.
\]
Then \(0\le \sigma\le\tau\), \(a_0\le2\sigma\), and \(\delta'\le5/6-\rho+\sigma+o(1)\). The \(M^\eta\) choices of \(d_0\) per \(g\) remain harmless after subdividing by their indicated sizes. Order \(e'_i\) by exponents \(x_1\le x_2\le x_3\); their sum is
\[
 R=\rho_1+\beta_1+a_0+3\delta'.
\]
The actual number of possible \(d_1\)'s in the dyadic bins is \(O(M^{\rho_1})\). The per-label radical stride costs \(M^{(1-3\tau-\rho_1)/3+o(1)}\); its exponent is positive since \(\rho_1\le4/5\) and \(\tau\le1/18\).

A dyadic collection of \(g\)'s has only \(O(M^\tau)\) labels and satisfies
\[
   \sum_g n_g\ll M^\eta n,\qquad
   \sum_{g\asymp M^\tau}\sqrt{n_g}\ll M^{\tau/2+\eta}\sqrt n .
\]
Using only ambient mass \(Qd_1^{-1/3}\), the energy exponent after summing these \(g\)'s is \(4/3+\rho_1/3-\beta_1/3-\tau\). Thus we may assume \(\rho_1>1/2\) and \(\beta_1\le\rho_1-1/2\). If \(x_3\ge2\rho_1-1+3\delta'-4\tau\), use the one-pair enumeration: for fixed \(c',d,e_i'\), choose the normalized pair sum with class \(e_3'\), one actual endpoint in \(n_g\) ways, and then use a pure cubic norm at the fixed nonzero difference of the remaining pair sums. Its mass is \(M^\eta n_g Q^{1/3}(e_3')^{-1/3}\). There are at most \(M^{\delta'+o(1)}\) possible carries and divisor-many coefficient allocations per carry. The whole branch therefore has exponent
\[
 7/6+2\rho_1/3-x_3/3+\delta'-4\tau/3\le3/2 .
\]

## 3. Pick the modulus of the smallest or middle coefficient

For the remaining branch apply the full nonunit modulus argument with the chosen coefficient \(e'_i\) in place of \(e'_3\), using \(q=e'_i/\gcd(e'_1,e'_2,e'_3)\). Symmetric relabelling orders the two other lengths as needed for Weyl. The additional nonunit term \(N_j^2 N_\ell \gcd(E_j,E_i)/q\), with \(E_j=e_j'/\gcd(e'_1,e'_2,e'_3)\), is always dominated by \(O(N_1N_2N_3)\): if \(e'_j\ge e'_i\) then \(N_j\le N_i\), otherwise \(\gcd(E_j,E_i)/q\le e'_j/e'_i\) and \(N_j/N_i\ll(e'_i/e'_j)^{1/3}\). Thus there is no requirement that the removed coefficient be largest. As before one actual normalized root is used by Cauchy over at most \(n_g\) possibilities.

The base energy exponent before the two possible square-root losses is
\[
 B=13/12+\rho_1/2-\beta_1/6+\delta'/2-\tau .
\]
This uses the \(\sqrt{n_g}\) sum, the actual ambient \(Q=M/g\) in the product \(N_1N_2N_3\), and the exact gcd stride. It is already at most \(3/2\) since \(\rho_1+\delta'\le5/6\). Let \(x_i\) be the removed exponent and \(x_{\min}\) the smaller of the other two. The main-term and Weyl losses in the mixed phase moment relative to the diagonal are bounded by
\[
 \mu_1\le(1-\tau-\rho_1-\beta_1-3\delta'-x_i)/3,\qquad
 \mu_2=\frac{2x_i-x_{\min}-(1-\tau)}6
        +\frac12\max\left(0,x_i-\frac23(1-\tau)+\frac23 x_{\min}\right).
\]
The first can discard the nonnegative \(a_0\). The actual root mass pays half a positive exponent before multiplying by the fibre cap.

* If \(\rho_1\le3/4\), choose \(i=1\). Then \(B+\mu_1/2\le5/4+\rho_1/3-\beta_1/3-x_1/6-7\tau/6\le3/2\). The Weyl term with its maximum inactive gives no loss since \(2x_1-x_2\le x_1\le1-\tau+o(1)\). With the maximum active, \(5x_1+x_2\le2R\), yielding
  \[
  B+\mu_2/2\le5/6+2\rho_1/3+a_0/6+\delta'-3\tau/4
             \le5/3-\rho/3-\tau/12\le3/2 .
  \]
* If \(3/4<\rho_1\le4/5\), choose \(i=2\). The main-term bound works if \(x_2\ge2\rho_1-3/2-2\beta_1-7\tau\). Otherwise \(x_3\ge R-2x_2\) puts the tuple back into the preceding one-pair branch; this follows from \(4-5\rho_1+5\beta_1+a_0+18\tau\ge0\). For the Weyl term with maximum inactive use \(2x_2-x_1\le R\), giving
  \[
   B+\mu_2/2\le1+7\rho_1/12-\beta_1/12+a_0/12+3\delta'/4-11\tau/12
              \le13/8-\rho/6\le3/2 .
  \]
  With maximum active use \(5x_2+x_1\le(5/2)R\), giving
  \[
   B+\mu_2/2\le5/6+17\rho_1/24+\beta_1/24+5a_0/24+9\delta'/8-3\tau/4
       \le85/48-5\rho/12+\beta_1/24+\tau/12<3/2 .
  \]

All steps use only actual triple masses and same-\((d,L)\) comparisons, not an ambient unweighted mean in \(L\). Subdivide also by gcd and the finite alternatives in the modulus choice; the \(g\mid L\) divisor cost and the other dyadic subpower costs precede the respective sums exactly as above. This proves (1). For larger intermediate \(c\), having a common positive weighted root mass helps only if it can be tied to a real large modulus or other structural input. This bound imposes no correspondence between unequal original product classes.
