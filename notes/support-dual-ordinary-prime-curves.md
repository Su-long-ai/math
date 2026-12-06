# Both actual ordinary half-defects: an arbitrary curve receiver and two literal primes with one common calibration

**Unrestricted scalar \(E_8\) OPEN.** This gives a uniform arithmetic price for actual two-half ordinary predictions chosen after the whole first row. It also gives two *literal* above-height primes with the same calibration on any real previously selected excess stock. The primes alone are not a supplier of a curve or a proof of a short name menu.

Let \(A\subset[-M,M]\cap\mathbb Z,\ |A|=n,\ M\le n^C\), \(f(x)=x^3+\kappa x\) for fixed integer \(\kappa\), and let \(L=M^{o(1)}\), meaning a bound with \(M^\epsilon\) for every \(\epsilon>0\). In a fixed actual four-slot orientation use
\[
 E=(x,y,u,v),\qquad
 h=x-y,\quad k=u-v,\quad
 s=f(x)-f(y)-f(u)+f(v).
\]
The names are from the stated same two physical chords; exchanging the two negative slots is an alternative fixed legitimate recut. Put \(T=\sum_s U_s^2\), where \(U_s\) sums the original row weights \(\le1\). All arithmetic uppers allow arbitrary subsets with the same bounded nonnegative weights, so also a previously selected genuinely coupled mask. Retain \(s\ne0\); the excluded exact square is \(Ln^4\) by the cubic fourth moment. We make no generic injectivity assumption on the cubic.

## 1. Every bounded-degree curve, including an adversarial moving line

Fix a true value \(s\ne0\). For every nonzero polynomial \(G\) of degree \(\le D\) over \(\mathbb C\), at most \(O_D(Ln)\) actual rows satisfy \(G(h,k)=0\). The bound is independent of coefficients. Consequently even if **each whole first row** \(E\) chooses its own nonzero polynomial of degree \(\le D\) in the two actual displacements \((h_F-h_E,k_F-k_E)\), the global original pair weight on its zero set is at most \(O_D(Ln^5)\). Translation by the first row's own \(h_E,k_E\) does not change degree. This includes arbitrary independent choices of slope and intercept, not just a fixed line menu.

Here is a proof by a boundary resultant, not a point count in a box. It concerns the **two distinct ordinary chord gaps**, not the earlier [ordinary/square-moment plane](ordinary-square-curve-cuts-at-fixed-cubic-level.md) or the [gap/cubic-score displacement plane](adaptive-ordinary-chord-difference-curves.md).

1. A fixed \(h\), at fixed \(s\ne0\), has \(O(Ln)\) rows: choose a true \(x\), read \(y=x-h\), then read the \(u,v\) chord from its exact nonzero cubic difference. If this difference is zero, \(h\ne0\) (otherwise \(s=0\)), and \(f(x)-f(x-h)=s\) is quadratic and has at most two such \(x\); the remaining equal-score pairs are \(O(n)\) since \(f\) has degree three. Interchange the two chords for the fixed \(k\) bound. For a nonzero score difference the divisor proof is \(f(u)-f(v)=(u-v)(u^2+uv+v^2+\kappa)\) followed by a quadratic in one endpoint for each nonzero gap.
2. Delete \(k=0\) by that bound. On the finite set of actual \((h,k)\) left, fit a nonzero integer polynomial of degree \(\le D\) vanishing on it: the integer evaluation matrix on degree-\(\le D\) monomials has deficient rank over \(\mathbb C\), hence over \(\mathbb Q\), and minors yield a nonzero kernel vector of height \(M^{O_D(1)}\). Call it \(G\) again. Divide its maximal \(k\) power, which preserves its remaining contacts. Now \(G(h,0)\) is a nonzero polynomial. Remove the vertical \(k\) values where \(G(h,k)\equiv0\) as a polynomial in \(h\); they are among roots of one nonzero coefficient polynomial, at most \(D\) values and already paid.
3. For one actual first head \(x\) write
   \[
   F_x(z)= z^3-3xz^2+(3x^2+\kappa)z-s.
   \]
   Then \(k\mid F_x(h)\), since \(F_x(h)=f(x)-f(y)-s=f(u)-f(v)\). The second actual divisibility is \(k\mid G(h,0)\). By the integral Sylvester identity,
   \[
          k\mid R(x):=\operatorname{Res}_z(G(z,0),F_x(z)).
   \]
   The polynomial \(R\) is nonzero: at a nonzero root \(\alpha\) of \(G(z,0)\), \(F_x(\alpha)\) is a genuine quadratic in \(x\), and at \(\alpha=0\) it is \(-s\). If \(G(z,0)\) is a nonzero constant, take the constant cubed for the resultant. In all cases \(\deg R\le2D\), height \(M^{O_D(1)}\), uniformly for the actual \(s=O(M^3)\). Thus for every \(x\) not among at most \(2D\) exceptional actual heads, there are \(L\) signed choices of \(k\), at most \(D\) choices of \(h\) at each by the nonvertical restriction, and then \(y=x-h\) is read. At fixed actual \(k\ne0\) even a *zero* given lower score determines a quadratic in \(u\) with nonzero leading \(3k\), hence at most two possible \(u,v=u-k\).
4. For each exceptional \(x\), simply choose the other actual upper endpoint (at most \(n\) choices), then use the nonzero binary score divisor for the lower pair. If its score is zero, there are at most three upper mates at this fixed \(x\), and at most \(3n\) equal-score lower pairs. This is \(O(Ln)\) per exceptional head. Sum over the \(n\) actual heads, not over all \(M\) integers.

The entire argument is exact. In particular it also works for \(M\) larger than \(n^2\). It is not an argument from reduction modulo a prime. Any collection of \(J\) forecasts per actual first row, including \(\ll n^\mu\) affine translates approximating one forecast, costs \(O_D(LJ n^5)\). At critical height there is a separate improvement for one globally fixed non-axis slope \(a,b\ne0\): its fixed-\(c\) pair count is at most the two-torus integral
\(\int |F(\theta,a\beta)|^4 |F(\theta,b\beta)|^4\,d\theta\,d\beta\)
with a unit Fourier factor \(e(-c\beta)\). Cauchy-Schwarz and the measure-preserving maps \(\beta\mapsto a\beta,b\beta\) reduce to [Lai–Wu, Thm. 1.1](https://arxiv.org/abs/2611.32210), giving \(M^{1/2-\rho}n^4\) for every fixed \(0<\rho<1/47500\). That last power saving at fixed slope/intercept is **not** asserted for arbitrary source-dependent forecasts.

### An opposite-chord curve and the controlled fifth-input boundary

The same argument pays a curve \(Q(x,k)=0\) between **one true raw upper head and the opposite ordinary gap**. Allow \(Q\) to vary after the whole first row, at bounded degree and with arbitrary coefficients. Interpolate the occupied integer points by a nonzero polynomial of polynomial coefficient height as before, pay \(k=0\), strip \(k\)-powers, and remove the boundedly many \(k\)'s where the polynomial in \(x\) vanishes identically (each has the fixed-\(k\) bound). Freeze the actual other upper root \(y\), rather than \(x\). At every remaining contact
\[
    k\mid f(x)-f(y)-s,\qquad k\mid Q(x,0),\qquad
    k\mid\operatorname{Res}_Z(Q(Z,0),f(Z)-f(y)-s).
\]
That resultant is nonzero as a polynomial in \(y\), because at each fixed root \(\alpha\) of \(Q(Z,0)\), \(f(\alpha)-f(y)-s\) is a genuine cubic in \(y\). Thus outside \(O_D(1)\) actual \(y\)'s the divisor count gives \(L\) names \(k\), then \(O_D(1)\) choices of \(x\) and at most two lower raw pairs at the prescribed \(k\ne0\) and score. Each exceptional \(y\) simply chooses the genuine \(x\) and uses the ordinary binary divisor receiver, with a bounded number of zero-score exceptions costing \(O(n)\). Total is \(O_D(Ln)\) per true score. The requirement that the gap is on the opposite chord explains why the two variables can be frozen in this order.

Consequently a single formula \(G_E(X,h,k)\) may be chosen at each whole first row and then evaluated at the *actual fifth head* \(X=x\). Suppose it has bounded **joint** degree and polynomial coefficient height. Remove powers of \(k\). Any moving vertical content over \(\overline{\mathbb Q(x)}\) divides the gcd of the \(h\)-coefficients in \(\mathbb Q(x)[k]\), hence is covered by a polynomial curve in \((x,k)\) of bounded degree and paid by the opposite-chord result. Equivalently take the primitive common divisor of the coefficient polynomials in \(\mathbb Q[x,k]\) that has positive \(k\)-degree, clear it, and handle finitely many exact \(x\)-specializations separately by choosing their actual upper mates. Fixed-degree rational factorization or the polynomial Bézout identity preserves polynomial coefficient height. After removal, the remaining \(h\)-coefficients as polynomials in \(k\) have gcd 1 over \(\mathbb Q(x)\); an exact Bézout identity after clearing denominators has a nonzero right side in \(\mathbb Q[x]\) of degree bounded in terms of \(D\). Thus only boundedly many actual \(x\)'s specialize to any further vertical component. This handles moving vertical components; they are not an independent obstacle.

Now the only additional hypothesis needed for the \(O_D(Ln)\) per original first row proof is that the resulting \(G_E(x,z,0)\) is not divisible over \(\mathbb Q(x)\) by the full literal boundary cubic
\[
                         F_x(z)=f(x)+f(z-x)-s .
\]
Indeed \(F_x(z)\) is irreducible over \(\overline{\mathbb Q}(x)\): a rational root \(y=z-x\) has no finite poles and must be affine \(y=\lambda x+b\). The cubic and quadratic terms give \(\lambda^3=-1,b=0\); the constant would force \(s=0\), excluded. Thus the same resultant is nonzero if there is no full boundary factor, and all exceptional actual heads are paid as before. In particular **every joint quadratic** \(G_E(X,h,k)\) has the unconditional bound, since its polynomial at \(k=0\), after stripping \(k\)-powers and possible contents, cannot contain the irreducible cubic. If it does contain the full cubic at higher degree, this argument alone no longer pays the residual component. Arbitrarily many unrelated five-input polynomials are not one joint bounded-degree formula.

## 2. Two distinct literally prime names in the same globally fixed progression

Let \(\mathcal B\) be any previously selected original weighted stock with weight \(W\ge n^{5+\eta}\) for fixed \(\eta>0\). It need not be a Gram or a Cartesian graph. Put \(d_1=|h_F-h_E|,\ d_2=|k_F-k_E|\). For every \(0<\mu<\eta\), delete \(d_i\le n^\mu\) and \(|d_1-d_2|\le n^\mu\) at cost \(O(Ln^{5+\mu})\): these are unions of \(O(n^\mu)\) exact lines, separating the actual signs. This works at the full range \(M\le n^C\), not just at critical height. More generally the next assertion only needs positive, distinct integer \(d_1,d_2\).

For a sufficiently large fixed \(B_0\), set \(A_0=\lceil n^{B_0}\rceil\). There exists one common pair of integer calibrations
\[
        a\in[A_0,2A_0],\qquad j\in[A_0/4,A_0/2]
\]
for which actual weight \(\gg W/\log^2 n\) simultaneously has
\[
                         p_1=a d_1+j,\qquad p_2=a d_2+j
\]
both literally prime. They are distinct (and valuation one), arbitrarily above typical polynomial-height original observables by the choice of \(B_0\), and in the same global progression \(j\bmod a\). No independence between physical \(d_1,d_2\) is assumed. The large coefficients \(a,j\) here are deliberately calibrations, not early natural-height integer outputs.

For each true pair, write \(q_0=|d_2-d_1|\), distinct from these output primes. The real image of the source rectangle under \((a,j)\mapsto(p_1,p_2)\) is a parallelogram of area \(\asymp q_0 A_0^2\), and the image of the integer lattice is exactly \(p_1\equiv p_2\bmod q_0\). Indeed \(a=(p_2-p_1)/(d_2-d_1)\), \(j=p_1-a d_1\); the determinant \(q_0\) is not an extra cost. Take a central fixed-margin subrectangle in source coordinates. Tile the output plane by axis-parallel squares of integer side \(b=\lfloor A_0/(1000(1+M))\rfloor\), with a larger absolute constant if required by the raw bound. Every square touching the inner parallelogram is still inside the outer one: inverse slopes for \(a\) have magnitude \(\le1/q_0\), and for \(j\) magnitude \(O(M/q_0)\). In particular there are \(\gg q_0A_0^2/b^2\) disjoint complete half-open squares inside the outer image. Each of their prime intervals has height \(\asymp A_0 d_i\) and length \(b\).

Use [Thorner–Zaman, Thm. 1.1](https://arxiv.org/pdf/2108.10878#page=1) in each of the two intervals modulo this **same** \(q_0\). If there is an exceptional character, sum only reduced residues \(r\) with \(\chi_1(r)=-1\), a half of them, for which \(\lambda\ge1\) in both intervals. Without a real exceptional zero take all reduced residues (for \(q_0=1\) take the usual short-interval prime theorem). The hypothesis \(\lambda b/\varphi(q_0)\ge X^{32/37+\epsilon}\) and relative error \(<1/2\) are uniform by choosing \(B_0\) large in terms of \(C\) and the theorem constants: \(q_0\ll M\), \(b\gg A_0/M\), \(X\ll A_0M\), and the log-ratio in the relative error can be made a sufficiently large fixed constant. Thus **no Siegel power loss is needed** for this unconditioned paired primality statement. The theorem in these intervals gives \(\gg b/(\varphi(q_0)\log n)\) actual primes per retained class in each interval. Summing over the common class of the two primes gives \(\gg b^2/(\varphi(q_0)\log^2 n)\) pairs in one square. All invert to integer calibrations in the original rectangle. Sum the squares, using \(q_0/\varphi(q_0)\ge1\), then average over the \(O(A_0^2)\) calibrations on the already coupled physical stock. This is not a prime-tuples assumption, a second PSD step, or an identification of the two successful prime names.

With these two actual names and the whole first row, \(d_1,d_2\) read the true target \(h_F,k_F\) in at most four sign choices. At \(h k\ne0\), write \(v_1=x+y,\ v_2=u+v\) on the target. The exact identity is
\[
 3(hv_1^2-kv_2^2)=4s-h^3+k^3-4\kappa(h-k).
\]
If the right side is nonzero, the true equation is a polynomial-height binary norm and gives \(L\) ordered pairs. For clarity, multiply by \(h\) and read a norm in \(\mathbb Q(\sqrt{hk})\); ideal divisors of the nonzero prescribed norm contribute \(L\), and the real quadratic units of polynomial height contribute \(O(\log M)\) by a uniform lower bound on the height of a nontrivial quadratic unit. Square \(hk\) is the split divisor case; imaginary quadratic units are uniformly finite. The resonance is paid **globally** at \(Ln^5\): at fixed \(s\ne0\), the possible resonant \(h,k\) satisfy the nonzero binary difference \( (h^3+4\kappa h)-(k^3+4\kappa k)=4s\), so there are \(L\) such pairs, each with at most \(2n\) targets by the homogeneous quadratic relation. The h/k axes cost \(Ln^5\) separately by §1. Thus the paired literal primes genuinely read the partner given **four** original roots, not five, on the remaining stock.

Conversely every bounded-degree algebraic prediction on the two successful names chosen after the first row reduces (with four sign choices) to a prediction in their two actual ordinary differences and costs \(Ln^5\) by §1. A prescribed curve at an additional prime above the entire polynomial's evaluated height similarly has its exact price, provided its coefficients are fixed before that reduction. This is an upper, not a theorem that such a forecast is supplied by literal primality.

## 3. Genuine sharpness of a naive early name claim

In the pure case keep \(E=(3,25,50,52)\), \(F_t=(6t^3+1,6t^3-1,6t^2,2)\) for \(H\le t\le2H\), and use the other real pairing \(h=x_1-x_3,\ k=x_2-x_4\) of the signed slots \(+,-,-,+\). All rows have exact \(s=10\). Here
\[
    d_1=6(t^3-t^2+8),\qquad d_2=6(t^3+4).
\]
Each sequence is strictly increasing and jointly interlaced, \(d_2(t-1)<d_1(t)<d_2(t)\) for \(t\ge3\). The numerical prime-pair argument in §2 works pointwise without an excess hypothesis, so it keeps \(\gg H/\log^2 H\) of this single actual five-input family with both distinct name sequences injectively varying in the *same* progression. Since the family is physical and has the true fifth root 2, this rules out a universal divisor-many name count, even for shared calibration and a prime on each independent raw axis. The original dictionary can be padded by the critical initial interval as in [the Mahler barrier](https://github.com/Su-long-ai/math/blob/b173183198e56832e9097dc4496f2f6f361b29fc/notes/support-mahler-overheight-shift-barrier.md). The aggregate remains on the fifth-power scale, not a counterexample to the theorem. No simultaneous low-absolute-affine-shift primes or additional native matching claims are needed here.

[Exact regression](../experiments/check_support_dual_ordinary_prime_curves.py): 5,108 literal Sylvester contacts on actual nonpure four-root rows and four distinct literal primes in one progression on two actual Mahler octets with the same real five-root prefix.

**Remaining target:** force a sufficiently short list of exact two-half ordinary forecasts on a genuinely weighted excess stock, or another field/phase condition with this same true price. Two giant names or high primality alone, even with a shared calibration, do not do this.
