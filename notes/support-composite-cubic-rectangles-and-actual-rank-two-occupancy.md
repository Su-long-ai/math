# True rank-two cubic boxes: composite rectangle bounds and three effective subcases

**The unrestricted balanced rank-two occupancy, and the scalar eighth moment, remain OPEN.** For a supplied coefficient box
\[
 f(x)=s_0+d_1 i+d_2 j,\qquad f(x)=x^3+\kappa x,\qquad |j|\le H,\quad X\le x\le 2X,
\]
count actual integer roots. The first coefficient interval may also be supplied; we drop it only in upper bounds where stated. Put \(g=\gcd(d_1,d_2)>0\), orient \(d_1>0\), and set \(q=d_1/g,\ v=d_2/g\), so \((v,q)=1\). Use \(L=n^{o(1)}\) to absorb standard subpower factors at polynomial height, and assume \(H<q/4\) in the small-rectangle assertions. The benchmark shell has \(X\asymp n^2,\ H\asymp n^{h/2},\ 2<h<3,\ d_1\asymp X^3/H\), hence \(q\asymp X^3/(gH)\). When \(g=n^{o(1)}\), this agrees with the normalized stride \(q\asymp X^3/H\) up to the allowed losses. The physical normalization matters when \(g\) is large.

## 1. What the two actual small-box papers give

The true modular readout uses any integer \(a\) with \(av\equiv1\bmod q\):
\[
 f(x)\equiv s_0\bmod g,\qquad
 a(f(x)-s_0)=gj+gq k                                                     \tag{1}
\]
for an integer \(k\). In particular one must not pretend \((f(x)-s_0)/g\) is an integral-coefficient polynomial on all of the raw interval. For \(g=1\), this is the ordinary polynomial graph modulo \(q\) in a rectangle of horizontal width \(X\), vertical width \(O(H)\).

* [Kerr–Mohammadi, arXiv:1803.10373v1, Theorem 3 and §4](https://arxiv.org/pdf/1803.10373v1#page=4) applies to arbitrary integer \(q\), with unit leading coefficient, and in the statement uses an **equal-side** box. The cubic exponents are \(X^{7/6}q^{-1/6}+X^{1/3}\) if one embeds the given rectangle in that square. Their **proof** adapts to the genuine rectangle, giving
\[
 \#\{x\}\ll L\left[U(H/q)^{1/6}+H^{1/3}\right]                            \tag{2}
\]
for a horizontal interval of length \(U\), vertical width \(H\), and a unit cubic leading coefficient. The improved second summand is justified in §2 below, not read into the cited statement. In the main small-\(g\) shell the rectangular full-rank term is \(X^{1/2}H^{1/3}=n^{1+h/6}\), too large. With the same \(q,H\), a supplied raw interval of length \(U\le n^{2-h/6-\eta}\) gives a power for fixed margin \(\eta>0\). Covering the whole \(X\)-shell by all these shorter intervals gives back the unwanted factor.

* [Baker–Munsch–Shparlinski, arXiv:2103.12659v2, Lemma 2.5 and (1.7)](https://arxiv.org/pdf/2103.12659v2#page=12) is genuinely **rectangular** and allows composite modulus. It concerns \(a f(x)\bmod q\) for fixed integral \(f\) and unit \(a\); the cubic \(\kappa_3=2^{3-1}=4\) in their notation is unrelated to our \(\kappa\). The bound is
\[
 U H/q+L U^{3/4}+L U^{1/4}H^{1/4}.                                      \tag{3}
\]
A translation of the vertical interval does not affect the absolute Fourier sums in their Erdős–Turán proof; horizontal translation keeps the fixed leading coefficient. In particular no constant depending on our potentially large score center is required. The \(U^{3/4}\) term is \(n^{3/2}\) on the benchmark, but (3) is another valid raw-window subcase when \(U<n^{4/3}\) with fixed margin and the two other terms are small. Its handle on composite moduli does not remove the \(U^{3/4}\) term. To apply it directly to (1) with \(g>1\), put \(d=(a,gq)\mid g\); legitimately divide the congruence by \(d\) and use modulus \(gq/d\), multiplier \(a/d\), and vertical interval width \((g/d)H\), with its allowed holes simply enlarged to an interval. Do not substitute vertical width \(H\) at modulus \(gq/d\). The paper's handling of the leading coefficient depends on that coefficient being fixed before taking \(\gcd\) with the modulus.

## 2. Rectangular Kerr–Mohammadi argument and genuine raw pitch

For the congruence \(y\equiv P(x)\bmod q\), shift \(x,y\) to horizontal and vertical intervals of respective lengths \(U,H\). Work with \(H<q\) so \(y\) is unique for each hit. Denote the three nonconstant polynomial coefficients by \(c_1,c_2,c_3\). Use the lattice
\[
 \Gamma=\{(z,w_1,w_2,w_3): z\equiv c_1w_1+c_2w_2+c_3w_3\bmod q\}
\]
of determinant \(q\), in a fixed enlargement of the box of side scales \((H,U,U^2,U^3)\). The degree-three sparse Vinogradov moment for \(s=6\) in Kerr–Mohammadi's Lemma 9 gives \(N^6\ll L|\Gamma\cap{\cal B}|\): group the twelve-variable solutions by the true three raw power sums and the determined \(z\), and bound each fibre by the diagonal three-moment-system Fourier coefficient. This is the argument of their (17)–(18), unchanged except for the vertical scale. If the fourth successive minimum is at most 1, lattice counting gives \(|\Gamma\cap{\cal B}|\ll HU^6/q\).

Otherwise transference gives a nonzero dual numerator \((s,b_1,b_2,b_3)\) with
\[
 |s|\ll q/H,\quad |b_i|\ll q/U^i,\qquad b_i\equiv s c_i\bmod q.
\]
For \(U,H\) above fixed constants, \(s\ne0\) (otherwise all \(b_i=0\)) and a unit \(c_3\) gives \(b_3\ne0\) (otherwise \(q\mid s\)). More generally fixed \((c_3,q)=O(1)\) also works when \(H\) exceeds its bounded constant. On the actual points this produces \(sy=b_3x^3+b_2x^2+b_1x+b_0+kq\) for \(O(1)\) integers \(k\). Here \(b_0\) is a bounded residue of \(s\) times the constant coefficient, and the box bounds control the number of \(k\)'s. To count each integral graph, divide the cubic numerator and denominator by their total common content. At each \(p^e\) of the primitive denominator, the numerator polynomial has a \(p\)-unit coefficient. By the \(p\)-adic Gauss norm product formula, nonintegral algebraic roots cancel out of the valuation at any integer input. Thus valuation \(\ge e\) forces that integer within valuation at least \(e/3\) of one of the three integral roots. All integers assigned to that root lie in one raw class of pitch \(p^{\lceil e/3\rceil}\). CRT gives \(L\) classes of pitch at least \(|s_{\rm prim}|^{1/3}\). The real preimage of the true \(y\)-interval is a bounded number of intervals each of length \(O((H |s_{\rm prim}|/|b_{3,\rm prim}|)^{1/3})\): apply the cubic third finite difference to four equally spaced real points in each connected component. Intersect with the pitch to obtain \(L H^{1/3}\). Coefficients of these graphs can vary with the physical box; the uniformity follows from this argument. This proves (2). Bounded side lengths can alternatively be treated by fixed-degree root fibres; all asserted growing benchmark applications have both sides above the fixed constants.

A useful genuine \(g>1\) improvement is to restrict first to the actual root AP classes for \(f(x)\equiv s_0\bmod g\), as in [the fixed-rank one-row proof, 75e01609](https://github.com/Su-long-ai/math/blob/75e016091b35223b8ee349522ca1eb1c1ddd1454/notes/support-fixed-rank-long-axis-cubic-occupancy.md#2-the-actual-one-row-inverse-before-averaging). Their pitches \(D\mid g\) are at least \(g^{1/3}\) in the pure case and \(\gg_\kappa g^{1/2}\) in the nonpure case, since the mentioned conductor never exceeds \(g\). For a squarefree good part of \(g\), its full pitch is available (so \(D\asymp g\) if the complementary bad part is bounded): modulo each good prime the polynomial has at most three roots whether or not derivatives vanish. This is a cover, so classes containing extraneous roots are harmless. Choose any \(q_0\mid q\) coprime to \(g\). If \(x=r+D u\) in one AP, reducing the *original equation* modulo \(q_0\) gives
\[
 j\equiv (gv)^{-1}\big(f(r+D u)-s_0\big)\pmod{q_0}.
\]
The lead is a unit even for composite \(q_0\) (a fixed nonmonic coefficient only costs its bounded gcd, as in the dual proof). Apply (2) with horizontal width \(1+X/D\) and sum its \(L\) root classes. In the benchmark \(q_0=q\asymp X^3/(gH)\) this full-rank term is
\[
 L X^{1/2} H^{1/3}g^{1/6}/D .
\]
Thus the crude pure pitch requires \(g>n^h\) with margin, nonpure \(D\gg\sqrt g\) requires \(g>n^{h/2}\), and good squarefree \(D\asymp g\) requires \(g>n^{h/5}\). Do not obtain a stronger threshold by using \(q\asymp X^3/H\) while simultaneously imposing large \(g\) on an original box of physical stride \(d_1\asymp X^3/H\). In the near-full-root setting, the localized scalar cubic moment through the same true APs also gives \(D\le n^{h-2+o(1)}\) if \(m=n^{1-o(1)}\) roots in a box of volume \(n^{h+o(1)}\) imply \(T_8\gg m^8/n^h\). This follows from sparse interval Hua \(T_8\ll L(1+X/D)m^4\), summed by Minkowski and Cauchy over the \(L\) covers (or using the shared lower bound for their pitches). With the crude pure \(g^{1/3}\) only, the two \(g\) thresholds cannot both hold for \(h<3\). In contrast the nonpure and squarefree conditional intervals can be nonempty for \(h>8/3\) and \(h>5/2\), respectively. This does not furnish large \(g\) in an arbitrary near-balanced box.

## 3. One sharp common-multiplier average, uniform even in a late shift

On the same physical raw domain, for any reduced \(a\bmod q\) let \(N(a)\) be the largest size of a root set satisfying \(f(x)\equiv b\bmod g\) and placing \(a(f(x)-b)/g\bmod q\) in an arbitrary interval of width \(O(H)\). Both \(b\) and the interval may be chosen after \(a\); they need not be the same across the average. If \(N(a)\ge K\), its distinct-root pairs give at least \(K(K-1)\) ordered true pairs with \(|a(f(x)-f(y))/g|_q\ll H\).

For a nonzero ordinary score difference \(t=f(x)-f(y)\) with \(g\mid t\) but \(q\nmid t/g\), the number of possible reduced multipliers \(a\) is \(O(H)\): with \(d=(t/g,q)\), the nonzero small residues of \(a(t/g)\) are multiples of \(d\), at most \(O(H/d)\) possibilities, and each equation has at most \(d\) solutions modulo \(q\). If \(d>O(H)\) there are none. The zero residue \(q\mid t/g\) is different, but the number of these distinct-root pairs in the **entire** actual shell is only \(Z\ll L X^3/(gq)\) by the true nonzero integer cubic difference divisor bound (sum the actual multiples \(t=\ell gq\)). An initial noninjective raw range is fixed and can be dropped. Hence
\[
 \#\{a\bmod q:(a,q)=1,\ N(a)\ge K\}
 \ll
 \frac{H\,\#\{(x,y):x\ne y,\ g\mid f(x)-f(y)\}}
      {K(K-1)-Z} ,                                                       \tag{4}
\]
when the denominator is positive. The numerator count is at most \(X^2\); it is also \(\ll L X(1+X/g^{1/3})\) by the same congruence-pitch bound and summing the full residue-class sizes. For one prescribed \(b\), it can instead be bounded by the square of the actual one-class size. No arbitrary residue-box probability or bank of primes is used; \(q\) can be composite. Since \(\varphi(q)\gg q/L\), in the balanced small-\(g\) shell \(K=n^{1-c}\), \(h/2<2-2c\), the exceptional fraction is \(\ll L n^{h-4+2c}\). For typical reduced \(a\), every shift has \(\ll L\sqrt H\) roots at that scale (\(H<X\)). This prices an actually supplied dispersed family of multipliers. It does **not** prove that the single physical multiplier \(v^{-1}\bmod q\) of an arbitrary box is generic.

## 4. Inverting the actual raw cubic for a small Bézout defect

The earlier [rational-window note, §5](https://github.com/Su-long-ai/math/blob/74c15455/notes/real-cubic-bohr-rational-gap.md#5-inverse-curve-discrepancy-for-a-small-or-divisible-predecessor) already used third-derivative discrepancy at the near-\(n^{-4}\) arc and balanced terminal denominator \(n^{5+o(1)}\). The following is a wider explicit rectangular range for that method, with the actual common gcd and a stronger exponent-pair option. Suppose one has integers \(s\ge1,b\) for the **same physical multiplier** \(a\) with
\[
 D=as-b d_1\ne0,\qquad J_0= |D|X^3/d_1,\qquad \Delta=gsH/(|D|X^2).
\]
By multiplying (1) by \(s\) and subtracting \(b d_1 f(x)\) one obtains the exact equation
\[
 D f(x)=s a s_0+g s j+d_1 k',\qquad k'=s k-b f(x)\in\mathbb Z .
\]
This uses no rational surrogate root; all old points are in this cover. On the high monotone tail, for each allowed \(k'\) the raw root is within \(O(\Delta)\) of
\[
 \phi(k')=f^{-1}\big((s a s_0+d_1 k')/D\big).
\]
Extend the tail a constant factor at the endpoints when \(\Delta\le c\); only \(O(1+J_0)\) consecutive \(k'\)'s are possible. At \(\Delta<c\) each \(k'\) contributes at most one root. If \(\Delta\ge c\) the trivial strip count \(O((1+J_0)(1+\Delta))\) suffices; this large-width case is not in the next power regimes. If \(J_0\) is bounded there are \(O(1)\) indices, so assume \(J_0\gg1\). Reflect \(k'\) if needed. On a dyadic raw shell,
\[
 |\phi'''|\asymp_f X/J_0^3
\]
by differentiating the real inverse (for \(x^3+\kappa x\), the leading numerator \(3(f'')^2-f'''f'\) is nonzero of order \(X^2\)). The [classical derivative bound in Heath-Brown (1)](https://arxiv.org/pdf/1601.04493#page=1) and [Erdős–Turán as in Baker–Munsch–Shparlinski Lemma 2.2](https://arxiv.org/pdf/2103.12659v2#page=11) give
\[
 \#\{x\}\ll L\big[1+sXH/q + X^{1/7}J_0^{4/7}+J_0/X^{1/6}\big].           \tag{5}
\]
Indeed the terms with Fourier order \(K\) are \(J_0/K\), \(J_0(X/J_0^3)^{1/6} K^{1/6}\), and \(J_0^{1/2}(J_0^3/X)^{1/6}\). Balance with \(K\asymp(J_0^3/X)^{1/7}\) when this exceeds 1; otherwise the trivial \(O(J_0)\) covers that part of (5). Here \(\Delta J_0=sXH/q\) exactly in scale.

A stronger small-defect bound for \(1\ll J_0\ll X\) uses [Bourgain, arXiv:1408.5794v2, Theorem 6](https://arxiv.org/pdf/1408.5794v2#page=20), the exponent pair \((13/84,55/84)\) up to arbitrary small losses. One can replace the inverse by the cube root of its input at error \(O_f(1/X)\), effective in the fractional lattice test, since \(\kappa\) is fixed. After a signed integer translation of \(k'\) the model phase is \(c(u+\theta)^{1/3}\), \(u\asymp J_0\), \(\theta\in[0,1)\), \(c\asymp X/J_0^{1/3}\); its first derivative (and the required finite number of derivatives) is uniformly \(O(1/J_0)\)-close relatively to the monomial model with derivative exponent \(-2/3\). This is the phase class of Theorem 6, not a claim based just on a bound on a single derivative. Fourier order \(r\ge1\) has phase size \(rX\ge J_0\). It has sum bound \(L X^{13/84}J_0^{42/84}r^{13/84}\). Balancing the Erdős–Turán cutoff at \(K\asymp J_0^{42/97}X^{-13/97}\) gives
\[
 \#\{x\}\ll L\big[1+sXH/q+J_0/X+X^{13/97}J_0^{55/97}\big].                \tag{6}
\]
The \(J_0/X\) term pays the actual nonpure-to-pure inverse perturbation. As before use the trivial count if the balancing \(K<1\). Both (5) and (6) are count bounds for the original raw integers with an exact composite carrier.

For \(X\asymp n^2,\ g=n^{o(1)},\ q\asymp X^3/H\), a fixed power is saved when \(s XH/q\le n^{1-\eta}\) and \(J_0\le n^{71/55-\eta}\) in (6); in (5) replace \(71/55\) by \(5/4\). In particular:
- \(s=1,b=0\), \(a=O(1)\): \(h<142/55\) with margin (classically \(h<5/2\)). More generally \(|a|H\le n^{71/55-\eta}\) suffices.
- If a reduced terminal rational \(a/d_1\) has a predecessor \(b/s\) with determinant \(|D|=1\) and \(s\le n^{5-h-\eta}\), the same conclusion holds for \(h<142/55\), without requiring \(a\) small. This assumes the stated actual reduced terminal denominator; when \((a,d_1)>1\), the determinant in the unreduced physical equation is the true larger \(D\), not automatically 1.
- Independently one can use a small **real transverse stride** or its supplied rational cancellation, without inverting \(v\bmod q\). If \(s d_2-bd_1=\Lambda\), then \(f(x)=s_0+(d_1/s)(si+bj)+(\Lambda/s)j\). The same inverse argument uses \(J_0=sX^3/d_1\) and strip width \(\Delta\ll|\Lambda| H/(s X^2)\). Replace \(sXH/q\) in (5)–(6) by \(X|\Lambda|H/d_1\). For \(s=1,b=0\), a truly small second *stride* \(|d_2|\le n^{5-h-\eta}\) suffices in the small-\(g\) balanced shell independently of its inverse multiplier.

The small Bézout defect, the small real transverse stride, and the dispersed conditional multiplier in (4) are different inputs. A Dirichlet bound for the first with \(s\le n^{5-h}\) only gives \(|as-bd_1|\lesssim n^{1+h/2}\) at the benchmark, not the tiny defect needed in (6). Neither named external rectangle bound or the new subcases covers the remaining physical balanced case with an arbitrary potentially exceptional multiplier and no usable pitch or small-defect certificate.

The [immutable finite carrier checks](https://github.com/Su-long-ai/math/blob/107ea96e83cba773b48f51779ae4c45a8bba5d8e/experiments/support_actual_composite_rectangle_coordinates.js) exercise 280 composite presentations, 8,120 true raw membership/defect recuts, and 59,386 residue multiplicity checks in (4), including 52 cases where the selected original multiplier is not a unit modulo the unreduced physical stride. They check the exact maps, not analytic exponents.
