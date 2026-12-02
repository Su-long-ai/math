# Fricke squareclass and separated polynomial-row masks on the original eight roots

**A power saving from the actual unpartitioned scalar moment, with the original positive marked version unchanged.** For any fixed nonzero integer squareclass \(d_0\) of polynomial height and any fixed normalized cubic \(f(x)=x^3+\kappa x\), the first actual four-block's label
\[
         C_\kappa=h(4t-h^3-4\kappa h)
\]
being nonzero of signed squareclass \(d_0\) has raw eight-collision mass at most
\[
             O_\eta\!\left(M^\eta(n^5+n^{5/4}T^{3/4})\right),       \tag{1}
\]
where \(T=\int|\sum_{x\in\mathcal A}e(\alpha f(x))|^8\,d\alpha\) is the **full** raw eighth moment. In particular in a power excess \(T=n^{5+\delta+o(1)}\), \(M\le n^{O(1)}\), the whole fixed-class mask costs a power-smaller \(n^{5+3\delta/4+o(1)}\) on the original sample. It needs no bound on the number, genus, degrees, coefficients or Vieta orbits of supporting Fricke curves, and \(d_0=3\) is the Fricke application. It is not an unconditional \(n^5\) bound for the mask when the full \(T\) is unknown, nor a proof of the full eighth moment. The independent [orbit-based \(n^5\) estimate](support-fricke-polynomial-profile-global-cut.md) for the much more structured Vieta-terminal points is a different statement.

We give a portable polynomial-row version of the real test-prime argument in [the original three-root split](support-actual-rectangle-small-prime-signatures.md). In this use, just the mean of the corrected signs on a *single* physical atom suffices; no conditional independence of retained atoms or sample-wise catalogue needs to be inferred.

## 1. Exact reslicing and both costs

Write the actual original equality (up to permuting slots) as
\[
 f(x)-f(w)+f(y)-f(z)=f(c)-f(d)+f(v)-f(s)=t .
\]
The two native marks on this equality really satisfy \(p\mid t\ne0\) and \(q\mid[f(x)-f(w)]-[f(c)-f(d)]\ne0\), \(q\nmid t\), on the marked supplier. No such marks are needed to prove the raw bound. Split by actual \(c,d\) and \(S=f(x)-f(w)+f(y)\); away from already-paid cancelled or zero-score chords the ambient true product is
\[
 U=(x,w,y),\quad f(x)-f(w)+f(y)=S;\qquad
 V=(z,v,s),\quad f(z)-f(v)+f(s)=S-f(c)+f(d).
\]
Any pairing of these two actual shores is a genuine scalar equality. If their sizes are \(F,G\) in the cell, then
\[
           \sum FG\le T,\qquad \sum F,\sum G\le n^5.
\]
The one-sided sums count a true literal pair \((c,d)\) and a true triple, which uniquely determine S. A fixed literal back endpoint \(z\) determines \(f(v)-f(s)\ne0\); the standard fixed nonzero chord bound gives \(O_\eta(M^\eta)\) choices on the other two actual back slots. On the monotone injective tail, a cancelled cross-sign repeated root costs \(O_\eta(M^\eta n^5)\): read that repeated root and four further roots, then the last fixed nonzero score gives a divisor-sized pair. If the last score vanishes, choose its equal-root pair in \(n\) ways and the remaining four-root equality by the usual \(O_\eta(M^\eta n^2)\) binary bound. The same deletion handles zero-score designated chords, since the fixed cubic has at most three roots of a fixed value, even before a monotone-tail reduction. The further front exception x+y=0 costs at most n^5 times a divisor factor: choose actual x,w,c,d,z, this fixes y and the remaining nonzero score f(v)−f(s). Thus positivity is not needed for this row-fibre argument; no equalities are created by turning the genuine integer objects into formal residues. On the weighted two-colour supplier each physical pair summed over its possible marks has at most a constant times the original per-pair upper weight \(W_0=P^2Q^2/n^{12}\), with all four pads and the exterior \(n^{-4}\). Therefore a raw mask of size \(Z\), proved without marks, loses at most \(O(W_0Z)\) on those very same weighted records. Compared to working on a resliced retained subgraph, this direct upper bound avoids any density loss.

## 2. The quartic label on the original shores

Set \(u=x-w+y\), a genuine front integer, so \(h=u-z,\ t=S-f(z)\). On the entire ambient product the label is the literal quartic
\[
 C_\kappa=(u-z)G_u(z),\quad
 G_u(Z)=-3Z^3-3uZ^2+3u^2 Z+4S-u^3-4\kappa u .
\]
The linear \(\kappa\)-term of the combination was eliminated using \(h=u-z\) exactly. For fixed \(u,S\), the identity
\[
 f(u)-S=3(x-w)(y-w)(x+y)
\]
gives a divisor-sized front fibre: the product is nonzero after actual zero-score coincidences and x+y=0 are paid, and these three linear factors together fix the three coordinates (their system is nonsingular). Thus no degeneracy from repeated front values invalidates the transfer.

At any test prime \(\ell>3\), omit the \(u\)-row only when \(f(u)\equiv S\pmod\ell\). Every other row polynomial \(H_u(Z)=(u-Z)G_u(Z)\) has a simple distinguished root \(Z=u\), since \(G_u(u)=4(S-f(u))\). Hence \(H_uH_{u'}\) is not a square even over the algebraic closure unless \(H_{u'}(u)=0\). At a literal \(u\), there are at most four *exact* \(u'\) where \(H_{u'}(u)=0\): as a polynomial in \(u'\) its leading coefficient is \(-1\). For every other ordered pair \((u,u')\) this nonzero integer provides a polynomial-height witness, ruling out square products modulo all but the subpower divisor-allowed probes. The thick exceptional pairs over the actual front, including repeated \(u\)'s, number at most \(F M^{o(1)}\). The row omission costs only \(O(\log M/\log X)\) primes out of the bank per actual nonzero front factor.

## 3. Portable separated polynomial-row transfer

In the same true product, more generally let \(H_U(Z)\in\mathbb Z[Z]\) have bounded degree and polynomial height. It can depend on the entire actual front; we do **not** require the cardinality of the attainable front residues to be \(O(\ell)\). At a probe prime one may zero out a row, where for any actual row the masked primes divide a fixed nonzero polynomial-height integer. Suppose at most \(FM^{o(1)}\) ordered true front pairs are thick exceptions. For each other ordered pair supply a nonzero integer of polynomial height such that at any remaining odd prime where both rows are active, the product \(H_UH_{U'}\) is not a square over the algebraic closure unless that prime divides the supplied integer. Nonzero constant/one-sided row factors need not be included in \(H_U\); absorb their probe signs separately. One-sided right factors/forecasts can be absorbed in the signed histograms. A finite number of known degenerate exact cases can be paid before the transfer as above; the other form must satisfy this separation assumption on its true support.

Use primes in \([X,2X]\) for \(X\ge 100\) and bank size \(K\gg X/\log X\); put \(m=\ell\ell'\) for a pair of distinct uniformly chosen bank primes. Write \(G_m(r)\) for the actual back residue histogram in the literal \(z\), and write each corrected test
\[
       s_\ell(U,V)=a_\ell(U)b_\ell(V)\,\chi_\ell(H_U(z)),
\]
where the sign factors take values in \([-1,1]\) and the zero row mask may be included in \(a_\ell\). If a fixed signed class is \(d_0\), take \(a_\ell=\chi_\ell(d_0)\), times the row mask; a prime dividing \(d_0\) contributes at most the stated divisor-allowed loss. For products of tests at \(\ell,\ell'\), the absolute right signed histogram is at most \(G_m\). Cauchy in the z residues yields the per-cell bound
\[
 |b_m|:=|\mathbb E_{U,V}(s_\ell s_{\ell'})|
 \le\frac{\|G_m\|_2}{G}
 \left(F^{-2}\sum_{U,U'} |\Gamma_m(U,U')|\right)^{1/2},
\]
where inactive rows contribute zero and
\[
 \Gamma_m=\sum_{r\bmod m}\chi_m(H_U(r)H_{U'}(r))
   =\Gamma_\ell\Gamma_{\ell'} .
\]
The last identity is exact CRT, including all zero values. The bounded-degree nonsquare condition gives \(|\Gamma_\ell|\ll \sqrt\ell\) by the quadratic-character case of [Weil's exponential-sum bound](https://doi.org/10.1073/pnas.34.5.204): remove square factors, apply the bound to the nontrivial squarefree part, and allow its \(O_D(1)\) deleted zeros. Equivalently use the \(O_g(\sqrt\ell)\) error for the smooth hyperelliptic normalization \(Y^2=H_UH_{U'}\) from the [curve case of Weil's point-count theorem](https://www.ams.org/journals/bull/1949-55-05/S0002-9904-1949-09219-4/), with only bounded degree and odd characteristic. It needs no smoothness of the original affine polynomial product. The exceptional local bound is \(\ell\).

Each non-thick exact pair's separating integer has at most \(O(\log M/\log X)\) prime divisors in the bank. Averaging \(|\Gamma_m|\) over the two probes thus costs \(O_\eta(M^\eta X)\) per such pair: multiply the two local bounds and account separately for zero, one and two exceptional primes. Thick exact pairs cost \(O(X^2)\), so
\[
 \mathbb E_m F^{-2}\sum_{U,U'}|\Gamma_m|\ll_\eta M^\eta(X+X^2/F).
\]
On the actual back histogram, equal literal z costs \(O_\eta(M^\eta G)\); any unequal literal endpoints yield a nonzero polynomial-height difference, divisible by only \(O(\log M/\log X)\) probes. Hence
\[
  \mathbb E_m\|G_m\|_2^2\ll_\eta M^\eta(G+G^2/X^2).
\]
Use Cauchy in m with these *average* bounds (never a sup over moduli):
\[
  \mathbb E_m |b_m|\ll_\eta M^\eta
           \left[(G^{-1}+X^{-2})(X+X^2/F)\right]^{1/2}.          \tag{2}
\]

A rank-\(R\) bit forecast at each probe can be included at a factor \(2^R\) in (2): for \(\ell,\ell'\) partition the actual back tuples by their two codes of length \(R\). In each partition piece both forecasts are one-sided row factors. Apply the same absolute pair bound, and sum the piece histogram norms by Cauchy. Their squared norms sum to at most the full nonnegative histogram's squared norm and there are at most \(2^{2R}\) pieces. This assertion requires the prescribed forecasts to be functions of the true shores and public cell, not arbitrary predictions marked after revealing the particular pair. A fixed union of \(J\) admissible forecasts costs at most \(J\) times the resulting mask bound. No assumption that a t-dependent exact curve menu has small bit rank is made here.

## 4. From one probe average to the raw bound

For an actual atom in a fixed class mask \(H_U(z)\ne0\), or in any prescribed mask on which the corrected signs are all \(+1\) except at the probe primes allowed by polynomial-height nonzero exceptional factors, \(\rho(U,V)=K^{-1}\sum_{\ell}s_\ell(U,V)\) is at least \(1-O(\log M/(K\log X))\). This is \(\ge 1/2\) once \(X\) exceeds a sufficiently large multiple of \(\log M\), since \(K\gg X/\log X\); if the chosen \(X\) is smaller, the final raw bound follows from \(T\lesssim n^5(\log M)^2\). Average \(\rho^2\) on the **full** true product, keeping zero responses exactly:
\[
              \mathbb E_{U,V}\rho^2\le K^{-1}+\mathbb E_m|b_m|.
\]
Thus count the mask at most four times this nonnegative average multiplied by \(FG\). Exact-zero quartics need not be filled in and are not counted in the squareclass mask.

For \(R=0,J=1\), multiply (2) by \(FG\) and sum. Bounding the square root by the sum of its four separately factorized terms gives
\[
 \sum_{\rm cells} FG\,\mathbb E_m|b_m|
 \ll_\eta M^\eta\Big[
   \sqrt X\,\sum F\sqrt G + X\sum\sqrt{FG}
      + X^{-1/2}\sum FG+\sum G\sqrt F\Big].
\]
Apply \(\sum F,\sum G\le n^5,\ \sum FG\le T\) by Cauchy. Also \(T/K\ll M^{o(1)}T/\sqrt X\). We obtain
\[
   \#\{\text{actual masked equalities}\}
   \ll_\eta M^\eta\left[n^5+\sqrt X\,n^{5/2}\sqrt{T}
                             + Xn^5+T/\sqrt X\right].
\]
If \(T\lesssim n^5\), simply use the raw \(T\). Otherwise choose \(X\asymp (T/n^5)^{1/2}\), or absorb subpower \(X\) into \(M^\eta\). This proves (1). The proof provides a real raw bound and, separately, its transfer at the original native weights. It applies to a fixed public class \(d_0\) and its fixed polynomial-height variants as described; it neither assigns new native prime marks nor concludes that a moving unsupported label has small menu. In particular it rules out Fricke \(C_\kappa\)-class 3 explaining any fixed-power portion of a hypothesized supercritical moment, for every \(\kappa\), including non-Vieta-terminal profiles.

[Exact BigInt regression](../experiments/check_support_fricke_class_mixing.js) uses a true nonpure separated eight-root equality with \(p=241\) and \(q=257\), a literal \(C_\kappa=3\cdot31^2\) first block, verifies the front factor and degree-four off-diagonal bound in several fields, and checks exact paired-probe CRT at the Gram level. A finite test is an identity/regime regression, not proof of the asymptotic.


### Deterministic sharpening for the Fricke quartic itself

The general transfer above does not require rational pivots. This particular Fricke quartic does have one, so the [deterministic row-pivot lemma](support-true-rectangle-crossratio-field-grid.md), §A, improves (1) for exact Fricke class masks to
\[
                   O_\eta\big(M^\eta(n^5+\sqrt{n^5 T})\big).
\]
Namely \(H_u(B)\) has a simple rational pivot \(B=u\) and that pivot has divisor-bounded true front multiplicity by §2. Conflicting row pairs whose pivot is in the other's zero/pole divisor form a graph of subpower degeneracy (each row has boundedly many roots and each pivot has small multiplicity), so one can partition into subpower independent classes. Any two distinct retained rows then have two distinct rational odd factors in their product. If their corrected exact squareclass forecasts hold on a common actual rear, the one-sided rear label cancels; the row product has a single prescribed squareclass. Divisor coprimality after including nonzero polynomial resultants puts each of the two rational linear values into divisor-sized squareclass menus. Solving their difference as a nonzero quadratic norm gives only subpower literal rear values, with true back completions divisor-thin. The common-neighbour/Cauchy estimate in that lemma gives the displayed \(\sqrt{n^5T}\) sum. This sharper argument also allows the exact finite menus on that page. It does not automatically apply to the nonpure critical discriminant: its readily available odd row-specific factor \(D(B)\) can be an irreducible cubic, with no supplied rational pivot. The prime-averaged argument remains useful there and for probe-wise predicted signs that do not lift to an exact class.
