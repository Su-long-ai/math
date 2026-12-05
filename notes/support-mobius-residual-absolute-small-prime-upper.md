# Absolute Möbius phase: a small-prime signed upper on the same physical product

**Scope.** This sharpens the signed side of [the true bilateral three-forecast calibration](support-three-bilateral-mobius-forecasts.md), not the unrestricted scalar bound. For every fixed \(\delta>0\), take a genuine exact original level \(t\ne0\), an old prime if one is already fixed, and two physical comparable-weight shores of widths at least \(n^{1+\delta}\) in \(A^4\), \(n=|A|\), \(M\le n^C\). They can be the same roster, or genuine subsets on the two sides. On a small fresh bank \(q\asymp Q=n^\sigma\), \(0<\sigma<\delta/10\), the residual \(R\) of that **same** calibrated Möbius map obeys
\[
 \mathop{\mathrm{Avg}}_{q\asymp Q}
      \sup_{\xi\in\mathbb F_q^\times}
  \left| \mathbb E_{E,F}^{\rm actual}
       e_q(\xi R_{EF})\right|\ll Q^{-c}.                         \tag{A}
\]
The same bound holds for arbitrary \(q\)-dependent unary factors of modulus at most one on both shores, with the original weights in the expectation. The statement permits the previously declared phase holes to be removed from the summand, without a relative renormalization on their complement. One may take any sufficiently small absolute \(c>0\), e.g. \(1/100\); constants depend on the fixed height and excess regimes. This is a signed upper for a specific fresh phase, not a new estimate for a prescribed old additive–Mellin word, a lower above the shell-conditioned principal baseline, or a price for repeated bilateral prime names.

## 1. Two exact arithmetic projections

Write one real row as \(E=(x,y;u,v)\), with \(f(X)=X^3+\kappa X\) on the strict positive monotone chart and \(t=f(x)-f(y)-f(u)+f(v)\). Use the same notation as the preceding note:
\[
 a=x-y+u-v,\quad b=x+y-u-v,\quad
 B=x-y-u+v,\quad S=x+y+u+v,\quad P=ab,\quad X=a^2+b^2,
 \quad K=16\Theta=3S^2+X+3B^2+16\kappa .
\]
In this note \(K\) refers to the row's quadric, not an actual target plane slope \(K_i\). Set \(L=M^{o(1)}\), allowed to change at each divisor estimate. The following two exact projections have fibres of size at most \(L\), outside \(O(Ln)\) genuine rows per level:
\[
 \mathcal X(E)=(\Theta_E B_E,\Theta_E),\qquad
 \mathcal Y(F)=(2D_F,-H_F),\quad D_F=B_F,\qquad
 H_F=B_F^2+Z_F,\quad Z_F=\frac{K_F P_F}{2P_F+6S_F B_F}.             \tag{1}
\]
As before, \(a b=0\), the exact zero target denominator, and dead horizontal chart branches have the payments in the calibration note. Also the exact \(B\)-fibre of either shore is \(O(Ln)\), by the vertical case of the [true signed moment curve theorem](https://github.com/Su-long-ai/math/blob/f286b53de1a3d40d052122aa0c0cb3bf8e00a568/notes/support-moment-plane-basepoint.md). In particular \(B=0\) may be pretrimmed. All variables and all fixed recovered labels below are of polynomial height; \(S>0\) and \(\Theta\ne0\).

For a source row, \(B,K\) fixed, use the two identities
\[
 6S(P-BS)=16t-B(3K-8B^2-32\kappa),\qquad
                  P-BS=4(yu-xv).                               \tag{2}
\]
If the right hand side is nonzero, \(S\) is a divisor of a fixed nonzero integer. This reads \(X,P\), hence \(a,b\) up to bounded choices and all four raw slots. If \(yu=xv\), the two genuine chords have the form \((da,db),(ea,eb)\) for coprime positive \(a,b\) (these temporary \(a,b\) are reduced physical roots). Their prescribed \(t\) is
\[
 (a-b)(d-e)\big((a^2+ab+b^2)(d^2+de+e^2)+\kappa\big).
\]
Exposing \(x=da\) gives divisor-many \(d,a\); the ordered nonzero signed factors \(a-b,d-e\) divide \(t\) and read both other integers. The entire resonant branch therefore costs \(O(Ln)\) per level, not \(O(Ln)\) for each exact label. Since \(\mathcal X\) reads \(B,K\), its exact fibres are as claimed.

For the target row fix \(B,H\), let \(Z=H-B^2\ne0\), \(B\ne0\), and put \(c_0=16t/B+8B^2+32\kappa\). Combining (2) with \(P(K-2Z)=6ZSB\) gives the exact rational identity
\[
        6 S^2(8Z-K)=(c_0-3K)(K-2Z).                             \tag{3}
\]
If \(c_0\ne24Z\), there is no \(K=8Z\) solution, and the nonzero integer \(A K-8AZ\) divides \((A c_0-24AZ)6AZ\) for a common integer denominator \(A\) of \(Z,c_0\). This is integer divisibility after multiplication by \(A^2\), not just prime support. Thus \(K\) has at most \(L\) possible values, \(S^2\) follows from (3), and \(P,X\) are read. The other potential denominator \(K-2Z\) is nonzero because \(ZSB\ne0\). If \(c_0=24Z\) and \(K\ne8Z\), (3) gives \(S^2=(K-2Z)/2\) and then \(SP=3ZB\ne0\), again at most \(L\) possibilities. The \(K=8Z\) case forces \(P=SB\), **already** paid globally by (2). This proves the target assertion.

## 2. Uniform high-degree curve cut, without coefficient-height hypotheses

Let \(\Phi\) be any polynomial of degree \(d\) in either two-dimensional projection (1). Its complex components of degree larger than a sufficiently large fixed \(d_*(\epsilon)\) carry at most
\[
                       O_{\epsilon}(M^\epsilon n d^2)             \tag{4}
\]
true rows at the original level. To prove this, expose the actual \(x\in A\); now the two integer variables \(B,S\) have absolute size \(O(M)\), and each \((B,S)\) has at most two physical completions: \(v=(S+B)/2-x\), then the genuine first two moments of \(y,u\) are fixed by \(y+u=(S-B)/2>0\) and their cubic sum. The relations
\[
 X=(4x-S-B)^2-2P,\quad
 16t=3(B-S)K+3S\big(3S^2+(4x-S-B)^2+3B^2+16\kappa\big)
                 -B(6S^2+8B^2+32\kappa)
\]
read \(K,P\) as bounded-degree rational functions of \(B,S\). Thus for each head the two maps to (1) are fixed-degree rational plane maps. For every fixed \(B\ne0\), as formal \(S\to\infty\), \(K\sim4S^2\), \(P\sim-BS\), \(H\sim-S^2\), uniformly in the sense that these leading coefficients are nonzero at all such \(B\). For the middle expansion one can use \(m=(S-B)/2\), \(v=m+B-x\) and \(yu=(t-f(x)-f(v)+m^3+\kappa m)/(3m)\): \(yu=(x-B)m+O(1)\), hence \(P=BS+4(yu-xv)=-BS+O(1)\). It follows that these two maps are dominant, and **neither contracts a plane curve on the original live chart**: a constant image recovers constant \(B\), on whose line \(K\) and \(H\) are nonconstant. The live domain excludes \(K=0\), \(S=B\), \(B=0\), and the stated target rational poles. We do not count components entirely in these excluded divisors.

Consequently any live curve component of the pullback of an irreducible target curve of degree \(e\) has degree at least \(e/C_1\) for an absolute constant \(C_1\), intersecting the target by a generic affine line and using Bézout on the preimage of that line. Its degree sum, over all target factors, is \(O(d)\) by clearing bounded-degree rational denominators. For each \(x\) apply [Binyamini–Cluckers–Novikov, Theorem 1](https://arxiv.org/html/2302.04209v2) to these plane curves, with integer-point height \(O(M)\), enlarging \(d_*(\epsilon)\) so \(2C_1/d_*<\epsilon/2\). Complex components not defined over \(\mathbb R\) can instead use intersection with their conjugate, at quadratic degree cost. The bound is uniform in coefficient height. Summing squares of component degrees and then over the one exposed physical head proves (4).

## 3. Power-thin decomposition of the modular concentration

Normalize each original shore's actual comparable weights to probability. Set \(\eta=1/40\), \(\tau=Q^{-\eta}\), \(\lambda=Q^{-1-2\eta}\). In any remaining shore of absolute mass at least \(\tau\), call a prime bad if its projection's residue atoms exceeding \(\lambda\) have total mass at least \(\tau\) in the normalized remaining shore. Prime-dependent exclusions for a rational denominator are defined by omitting that row at that prime from the pushforward, with no renormalization. The average omitted mass is \(O(\log Q/Q)\) by the exact height bound.

If at least \(Q^{3/4}/\log Q\) primes are bad, sample \(r\asymp Q^{1+2\eta}\log M\) independent true rows from that remaining shore. With positive probability every heavy atom on all these primes is hit. There are at most \(O(Q^{2+2\eta})\) relevant atoms, each of probability \(>\lambda\). Use more than \(2r\) monomials in the actual two rational coordinates and an integer-kernel pigeonhole to find a nonzero polynomial of degree
\[
                    d=O(Q^{1/2+\eta}\sqrt{\log M})
\]
and logarithmic coefficient height \(O(d\log M)\), vanishing at all sampled exact points. This follows by multiplying each evaluation equation by the appropriate power of the common point denominator, bounded by \(M^{O(d)}\); a box of logarithmic side \(O(d\log M+\log r)\) then has more coefficient vectors than possible evaluations. For any genuine point the cleared evaluation has the same logarithmic height, so unless zero it has only \(O(d\log M/\log Q)=O(d)\) prime divisors in the bank. Membership in a hit modular heavy atom implies one such divisibility. Double-count the true weighted heavy membership over the bad primes. The nonzeros contribute \(O(d)\) normalized hits, which is \(o(\tau Q^{3/4}/\log Q)\). Thus the exact polynomial captures at least \(\tau/2\) of the remaining physical mass.

Since \(M\le n^C\), \(\sigma<\delta/10\), and the remaining physical width is \(\gg\tau n^{1+\delta}\), (4) is \(o(\tau)\) of that width with \(\epsilon\) chosen sufficiently small. At most \(d\) curved components remain, so one component of degree at most \(d_*(\epsilon)\) captures at least \(\tau/(4d)\) of the remaining mass. Remove that genuine piece and repeat. Every extracted piece has physical width \(\gg(\tau^2/d)n^{1+\delta}\gg n^{1+\delta/2}\). The algorithm stops after finitely many pieces: each removed piece has absolute mass \(\gg \tau^2/d\), or the remnant drops below absolute mass \(\tau\). Otherwise the one final remnant is light after removing at most \(\tau\) conditional mass at every prime except \(O(Q^{3/4}/\log Q)\) primes. This construction can be performed on both genuine shores and does not replace edges by products of projected weight laws that were not the original product.

Each extracted component is defined over \(\mathbb Q\) with polynomial-height primitive coefficients depending only on \(d_*\). Indeed it contains \(\gg n^{1+\delta/2}/L\) distinct rational points by §1, more than its squared degree by a power, so Bézout plus minors of its bounded-size monomial evaluation matrix recovers the unique equation. An absolutely irreducible component of fixed degree remains absolutely irreducible and of the same degree outside primes dividing one polynomial-height integer: use the fixed-degree homogeneous coefficient criterion obtained by eliminating the projective factor multiplication maps (their images are closed over \(\mathbb Z\)), take any single resulting integer equation that does not vanish on this form, and include the top degree coefficients. Thus only \(O(1)\) bank primes per piece need be discarded for its reduction. A weighted average over the individual pieces suffices; no union bound over all pieces is used.

## 4. Exact Fourier kernel and its low-degree pieces

The actual calibrated residual from the two opposite source points and the two genuine target planes is
\[
 R_{EF}=2\Theta_E B_E D_F-\Theta_E H_F-\Theta_E J_E+S_F
        =\mathcal X(E)\cdot\mathcal Y(F)-\Theta_E J_E+S_F.           \tag{5}
\]
Here \(S_F\) on the right denotes the target **dual-plane intercept** of the calibration note, not the raw sum \(S\). The last two terms are permitted unary gauges, so the complete projected additive matrix at \(\xi\ne0\) is the ordinary two-dimensional finite Fourier matrix, operator norm \(q\) for counting norms. This holds also if independent unary modulations of modulus at most one are inserted before taking projected complex sums.

For any actual piece with normalized absolute weights and a projection whose largest exact fibre on it is \(F_0\), the reduced probability vector \(a_q\) satisfies
\[
 \mathop{\mathrm{Avg}}_{q\asymp Q}\|a_q\|_2^2
        \ll \frac{F_0}{|\text{piece}|}+\frac{\log Q}{Q}.             \tag{6}
\]
The identical exact labels give the first term by comparability. Two different exact polynomial-height rational labels coincide in all their coordinates modulo at most \(O(1)\) bank primes: one nonzero numerator difference suffices. Omitting unusable labels only lowers this bound. The same bound holds for scalar rational projections used below, with \(F_0\le Ln\) on pieces of the above widths; in particular the first term is \(o(1/Q)\). We may use (6) simultaneously in averaged Cauchy estimates without insisting on any per-prime independence.

If an extracted source piece is a nonlinear absolutely irreducible curve of degree \(\le d_*\), then outside its \(O(1)\) exceptional primes, any nonzero difference of target labels gives a nonconstant affine linear form on that plane curve. Its additive complete curve sum is \(O_{d_*}(\sqrt q)\) by the Weil bound on the normalization; a nonconstant linear form has a pole of order at most \(d_*\), not a nonzero \(q\)-multiple, so the Artin–Schreier exceptional case does not occur once \(q>d_*\). Its complete zero-difference value is \(O(q)\). Consequently for **any** genuine opposite shore of the stated width, counting Cauchy on the entire source residue curve gives the upper
\[
         \|a_q\|_2
          \big(C_{d_*}q\|b_q\|_2^2+C_{d_*}\sqrt q\,\|b_q\|_1^2\big)^{1/2}. \tag{7}
\]
By (6), its prime average is \(O(Q^{-1/4}\log Q)\). The target nonlinear alternative is the same after transpose. The proof uses **upper bounds on the actual projected weight sums**; it does not replace them by uniform weights on the complete curve.

For an affine source piece its equation reads \(K(A_0 B+C_0)=E_0\), with polynomial-height primitive integral coefficients. If \(A_0\ne0\) and \(E_0\ne0\), the integer \(K\) divides the fixed nonzero integer \(E_0\), reading \(B\) and then at most \(L\) rows per exact label by §1. If \(A_0\ne0\) and \(E_0=0\), then it is a fixed \(B\)-level on the live chart, costing \(Ln\). Neither is large enough to have been extracted. The remaining horizontal source line has \(K=K_0\ne0\). In (5) the true bilinear term reduces, up to a target unary factor, to \(2\Theta_0 B D\). The scalar source \(B\) at fixed \(K_0\) has fibre \(L\) and the scalar target \(D\) has fibre \(Ln\). The one-dimensional Fourier operator of norm \(\sqrt q\) and (6) therefore yield \(O(Q^{-1/2}\log Q)\) on average.

For an affine target piece a vertical \(D\)-line is paid by the same \(Ln\). Otherwise \(H=\alpha D+\beta\) with bounded-height rational coefficients read from two distinct genuine exact points. Its residual (5) reduces, up to unary gauges, to \(\Theta(2B-\alpha)D\). For any fixed nonzero value of the scalar source label \(\Theta(2B-\alpha)\), clear the common denominator and apply the same divisor argument \(K(A_0 B+C_0)=E_0\), so its fibre is \(L\); the zero scalar label has fibre \(Ln\). For \(D\) on the target line, \((D,H)\) is fixed by \(D\), so its fibre is \(L\). Another application of the one-dimensional Fourier bound proves the same saving. The discarded denominator primes in this argument cost only \(O(1)\) per exact line. Thus **no affine carrier is assumed absent**.

Finally, for the two final light remnants, if both exist, on their common good primes discard their respective heavy atoms of total normalized mass at most \(\tau\). Then \(\|a_q\|_2^2,\|b_q\|_2^2\le\lambda\), and the exact operator gives \(q\lambda=O(Q^{-2\eta})\). Restore the additive trimming errors \(O(\tau)\), plus the \(O(Q^{-1/4})\) bank fraction of bad primes and any ignored remnant of original mass \(<\tau\). For each pair of the other pieces at least one of (7) or the affine cases applies with uniform averaged bounds; sum using the product of their original masses, whose sum is at most one. Old-prime rosters and genuine occurrence weights have not changed. Exact chart holes are paid at \(O(Ln)\) per exposed complete row by the preceding note; on every remaining pair the bad auxiliary primes divide its fixed polynomial-height nonzero raw factors, contributing only \(O(\log Q/Q)\) averaged mass. This proves (A).

The prime average implies a power-saving bound at most primes by Markov, but this is **unconditioned across the true positive product**. In particular one must not restrict to forecasts after seeing \((\Theta,H,R)\), then feed the resulting non-product measure into (A) as if its coefficients were unary.


### Optional center-adaptive strengthening on a light shore

There is a direct relative Fourier estimate that remains valid after independent centers on both shores are *observed*. On each prime let \(a(A,B)\), \(b(H,D)\) be the two actual complex projected weight vectors with the same unary gauges, where \(A=\Theta\bmod q\ne0\). Keep the centers of (1) literal. Then
\[
\begin{split}
\sum_{A,H}\left|\sum_{B,D}a(A,B)b(H,D)
                                  e_q(2\xi A B D)\right|
&\le
  q\min\!\left(\|a^{\rm abs}_{AB}\|_2\|b\|_2,
                    \|a\|_2\|b^{\rm abs}_{D}\|_2\right).            \tag{8}
\end{split}
\]
Here \(a^{\rm abs}_{AB}\) projects absolute weights by the *product* \(A B\), not by the ordered pair; \(b^{\rm abs}_D\) projects them by \(D\). For the first estimate drop the absolute value across source \((A,B)\), apply Cauchy in the scalar frequency \(A B\) against the transforms of \(b(H,\cdot)\), and then Cauchy over the at most \(q\) target \(H\) bins. For the second, drop across target \((H,D)\) and apply Plancherel to the source \(a(A,\cdot)\) at frequencies \(2\xi A D\), a bijection in \(D\) separately for each live \(A\). The discarded \(e_q(-\xi A H)\) factor is constant in the indicated bin. Both estimates are uniform in \(\xi\ne0\).

The exact scalar \(D\) fibre is \(Ln\); so is the exact \(\Theta B\) fibre, by the same nonzero integer divisor argument for \(K B=\text{constant}\) and the exact \(B=0\) payment. Thus (6) applies to these scalar vectors. On a light **single** shore of §3, for almost all \(q\), removing its heavy projected atoms makes its two-dimensional norm at most \(\lambda^{1/2}\). Apply the corresponding side of (8), and then (6) to the other scalar vector. The averaged absolute sum over **all** pairs of centers remains \(O(Q^{-\eta}\sqrt{\log Q}+\tau)\) (plus the small bad-prime fraction). This scope permits an arbitrary complex center-bin gauge on the same diffuse product. It does not apply to two arbitrary small nonlinear-curve pieces: a curve may give only boundedly many points per center, and on a representation with one projected point per each center the two-dimensional mixed phase is determined by the center pair, so unrestricted two-center gauges can erase it. Nor does (8) let one divide the whole-prime bound by the small positive probability of a prescribed pair of centers. No signed lower above the shell-conditioned baseline follows.

[Regression](../experiments/check_support_mobius_residual_absolute.js) verifies the exact source identity, integer target reconstruction including the cancelled branch, fixed-head formulas, \(T=J-B^2\), and the literal \(t=1223\) example, together with the finite Fourier Gram. It does not stand in for the inverse-sampling or Weil arguments.
