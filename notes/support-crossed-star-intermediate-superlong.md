# Literal crossed-star curves: the intermediate superlong ranges

In the notation and exact original kernel of [support-crossed-star-superlong.md](support-crossed-star-superlong.md), let \(s_c,s_d\) be the two maximum witness pole sizes normalized by the candidate head's pole size at **one** \(z=\infty\) place. For regular distinct actual anchors, in characteristic \(>3\), if both are \(>3/2\), a rank-one product with a nonconstant-head reference curve is impossible, except for the still unclassified sizes \((2,2)\), \((2,5/2)\), and the interchange. This assertion concerns an actual rational product of the two original factors. It does not guarantee either star curve has a place with both sizes \(>3/2\). For two physically rich moving-head components the pole-supply and weight-placement issues remain separate.

## 1. The two authentic observable levels

For one target leg \(t=(a,b)\) set \(s>3/2,\ h=2s-3>0\), with all orders divided by the pole order \(e\) of \(z\). The actual score fixes that \(b/a\) tends to a cube root \(\rho\) of unity. With the same exact leading target/source normalization as in the prior note, denote the phase by \(U_t(w)\), source \(w=(x,y)\). Write \(r_w=x-y\), \(S_w=x+y\), \(r=a-b\), \(Q_w=x^2+xy+y^2+\kappa\). Here are the exact terms through order \(s\):
\[
\begin{array}{ll}
 \rho=1:&
 U_t(w)=\big[1+ r/(2r_w)+S_w/(2a)\big]^{-1}+O_{>s},\\[2mm]
 \rho\ne 1:&
 U_t(w)=1- (r_w/Q_w) R_t - C_\rho(y-\rho x)/a+O_{>s},
 \qquad C_\rho=\dfrac{1+\rho}{\rho(\rho-1)},\quad
 R_t=\dfrac{f(\mathrm{anchor})-f(z)}{r^2}.
\end{array}                                                     \tag{1}
\]
The target functions \(r\) (parallel) or \(R_t\) (primitive) vanish to order \(h\), with a nonzero coefficient. The formulas follow by expanding the exact literal switch: its cubic term is \(-abr\), its quadratic term \((a+b)(ay-bx)\). For parallel targets the quadratic is \(-2 r_w a^2+O(ar)\); at \(b=a\) the degree-one term is \(-r_w S_w a\). The cubic term divided by \(-2r_wa^2\) differs from \(r/(2r_w)\) by a term of order \(2h+s>s\). The ordinary/head term corrections not displayed are also \(O_{>s}\). In the primitive case \(b-\rho a=O(z^{-h})\) by the score after subtracting \(\rho a\); using the exact pure-target cubic factor gives (1). Throughout, \(O_{>s}\) designates strict valuation \(>se\) when \(z\) is ramified. Thus the source observables at first order \(h\) are \(1/(2r_w)\) or \(r_w/Q_w\); at the next new source order \(s\) they are the midpoint \(S_w\) or focus \(y-\rho x\). Terms from powers of first observables are not omitted; the parallel reciprocal in (1) is taken as a whole.

We will also use one higher-accuracy point for \(3/2<s<2\). In the primitive case
\[
 U_t(w)=
 \frac{1-(r_w/Q_w)R_t}{1+C_\rho(y-\rho x)/a}+O_{>2}.              \tag{2}
\]
Indeed replacing \(b/a\) by \(\rho\) in its quadratic correction now costs order \(h+2s>2\); the linear switch and head corrections have order \(\ge2s>2\), and the ordinary factor is exact. The fraction in (2) retains the possible cross-term of order \(h+s\).

In a rank-one product, after dividing out the source-only and target-only leading factors, the full normalized function has constant term 1 and is exactly independent of the reference star \(J\). The normalized anchor has order-1 coefficient
\[
 \eta(j)=R(k,j)-R(i,j)+(i-k)-2Q(i,k)/(k-i),\qquad R(l,j)=Q(l,j)/(l-j).
\]
Its actual regular anchors \(j=i,k\) are distinct simple poles. All calculations below can be made in any candidate uniformizer with \(z\) of order \(-e\); the order-\(e\) anchor coefficient multiplies \(\eta(j)\) by a fixed nonzero scalar. They use a coefficient at an existing slot, not the assertion that all exponents are integers in \(1/z\).

## 2. Unequal intermediate sizes

Assume one size lies strictly between \(3/2\) and 2.

* If the other size also lies in that interval but differs, the first source-dependent coefficients appear at distinct orders \(h_c,h_d<1\). Reading them in increasing order forces first one, then the other first observable to be constant in \(J\). The next new observable is at order \(s_c,s_d>1\). Thus no source dependence from the two phases can cancel \(\eta(j)\) at order 1.
* If the other size exceeds 2, its first source term has order \(>1\), so the same argument needs only one small-order reading.
* If the other size equals 2, reading the smaller leg first gives its first observable constant, and reading order 1 gives the size-two leg's first observable rational in \(j\), with a simple pole at **both** actual anchors. At the smaller leg's order \(s\in(3/2,2)\) its second observable must likewise be rational in \(j\), since the other leg has no new observable before 2. In the parallel smaller leg this makes its gap and midpoint, hence its raw endpoints, rational in \(j\). In the primitive smaller leg (2) then accounts for its full phase through order 2 using only known rational source observables. Thus the second observable of the size-two leg is rational in \(j\) too. The two parity contradictions in the prior note (parallel gap plus midpoint rational, or primitive gap-squared/score plus focus rational) apply verbatim at that witness's opposite actual anchor, excluding the product.

Together with the prior note, this leaves only equal intermediate sizes and the stated size-two boundary.

## 3. Equal sizes \(3/2<s<2\): first-order field

Now both \(h\)'s equal \(h\in(0,1)\). Let \(P,Q\) denote the two first source observables in (1), keeping the numerical \(1/2\) in the parallel case. At order \(h\) the normalized product forces a nontrivial affine relation between \(P,Q\) with both coefficients nonzero, because both first target coefficients are nonzero. Below order \(s\), after possibly inverting the total normalized kernel, its two normalized phases are a **ratio** of two linear factors in \(P,Q\) for the same type, and a **product** of two linear factors for mixed types. The signs of the target coefficients can be absorbed into their target-only functions of order \(h\).

For the same type, move the ratio denominator to the other side. The normalized separation identity has the form
\[
       1+P M(L)=H(L)\,A_{\rm norm}(j,z)^{\pm1}\big(1+Q N(L)\big)
                         \pmod{O_{>1}},
\]
where \(H\) is independent of \(J\) and \(H(0)=1\). At order 1 the anchor term only multiplies the constant term, so it writes \(\eta(j)\) as an affine function of \(P,Q\). Use their order-\(h\) relation: both \(P,Q\) are affine functions of \(\eta(j)\) with nonzero slope. In particular each lies in \(\bar k(j)\) and has a simple pole at each anchor. This does **not** assume no powers of \(h\) can hit 1; multiplying out the original ratio first avoids that assumption.

For mixed types their product is \(1+P M+Q N+PQ MN\) below order \(s\). If \(2h<1\), the coefficient at \(2h\) makes a nonconstant quadratic polynomial in \(P\) constant: use the affine order-\(h\) relation and the nonzero leading coefficient of \(MN\). Thus both \(P,Q\) are constants. No source coefficient remains to cancel \(\eta\) at 1. If \(2h>1\), the product term does not reach order 1, giving the same rational simple-pole conclusion as for the same type. If \(2h=1\), it instead makes \(\eta(j)\) a genuinely quadratic polynomial in \(P\), with \(Q\) affine in \(P\) with nonzero slope. Consequently \(K=\bar k(j,P)=\bar k(j,Q)\) is a quadratic field and the two functions have half-order poles over both anchors, since \(\eta\) has a simple pole. In all cases that remain, the coefficient at order \(s\) gives a constant-coefficient relation between the two **second** observables in (1), both coefficients nonzero, with right-hand side in the field of the first observables (either \(\bar k(j)\) or the quadratic \(K\)). All products of known first-observable coefficients stay in that field, and any multiplied second-observable term would exceed order \(s\).

## 4. An intermediate equal-size parallel leg cannot occur

Take a parallel leg's source at its opposite anchor, where its own score is a unit and the other source score vanishes simply. When the first observables are rational with simple poles, the parallel source gap vanishes simply at this anchor. Its \(Q_w=D_w/r_w\) has a simple pole, so \(S_w^2=(4Q_w-r_w^2-4\kappa)/3\) shows its midpoint has a half pole. The other source is bounded: in the parallel case its gap vanishes simply with its score and its \(Q\) is bounded; in the primitive case its gap-squared is the product of its vanishing score and its first observable's simple pole, hence a unit with bounded \(Q\). The second-observable relation cannot express this half pole as a rational function of \(j\).

The only remaining case with a parallel leg is the mixed resonance \(2h=1\), where the first-observable field is quadratic and both first observables have half poles. The parallel source gap now vanishes to order \(1/2\) at the opposite anchor, so its midpoint has a **quarter** pole. The other source is again bounded: its gap-squared (primitive first observable times a simply vanishing score) vanishes to order \(1/2\), and its \(Q\) is bounded. A function in the quadratic \(K\) can have half-integral, but not quarter, order in the anchor parameter. The second-observable relation is impossible.

## 5. Equal intermediate primitive legs: a biquadratic contradiction

For two primitive legs the first observables are rational with simple poles at both anchors. For ease of notation use \(r_\alpha,r_\beta\) for the two original \(J\)-side gaps and \(S_\alpha,S_\beta\) for their midpoints. Each exact \(r_w^2=D_w(r_w/Q_w)\) is in \(F=\bar k(j)\). At \(j=i\), \(r_\beta\) has half-order pole, while \(r_\alpha^2\) is a unit. At \(j=k\) the two conditions swap. The two quadratic gap fields are independent: each is ramified at precisely one of these two places and split locally at the other, as far as this two-place test is concerned. Thus \(K=F(r_\alpha,r_\beta)\) is biquadratic. At a source's opposite anchor its midpoint also has a half pole, since \(Q_w=D_w/r_w\) vanishes and \(S_w^2=(4Q_w-r_w^2-4\kappa)/3\). The other source, including its midpoint, is bounded.

The literal second-observable relation reads
\[
       c_\beta\ell_\beta+c_\alpha\ell_\alpha\in F,\qquad
       \ell_w=y-\rho_w x=\tfrac12[(1-\rho_w)S_w-(1+\rho_w)r_w],
       \qquad c_\alpha c_\beta\ne0,                             \tag{3}
\]
where each \(\rho_w\) is the associated target leg's primitive slope. Inspect \(j=i\). If the leading opposite primitive \(\beta\) focus does not cancel, it has a half pole, impossible in (3) against a bounded companion and an integral-order rational function. If it cancels, \(\ell_\beta\) tends to zero by the score relation at two primitive parallel-in-scale endpoints. It still does **not** belong to the local unramified Laurent field: the exact identity from the previous note is
\[
 D_\beta=r_\beta\big(3\ell_\beta^2/(1-\rho_\beta)^2+\kappa\big)
          +r_\beta^2\,3(1+\rho_\beta)\ell_\beta/(1-\rho_\beta)^2 .
\]
If the focus were in the Laurent field, its nonzero first coefficient in parentheses would force the half-pole gap into that field. If this parenthesis vanished identically, the limit \(\ell_\beta\to0\) forces \(\kappa=0\) and then \(\ell_\beta=0\), contradicting the nonzero score. To see the limit without an asymptotic guess, subtract the cubes at \(y=\rho_\beta x\): score bounded and the sole lower cubic term linear in \(x\) imply \(y-\rho_\beta x=O(x^{-1})\) when that focus has smaller order than \(x\). Therefore the own source \(\alpha\)'s focus and midpoint are also not local unramified Laurent series at \(i\), by (3) and the locally unramified gap \(r_\alpha\). In particular \(S_\alpha\notin F(r_\alpha)\), and \(S_\alpha\) vanishes at \(i\) since its square is bounded in \(F(r_\alpha)\) and, if a unit, would have split locally. The mirrored statements hold at \(k\).

But \(S_\alpha^2\in F(r_\alpha)\) and \(S_\beta^2\in F(r_\beta)\). Adjoining both midpoints to \(K\) is a compositum of two quadratic extensions. If either midpoint were not already in \(K\), a \(K\)-automorphism would flip one or both. Flipping one contradicts (3); flipping both would force the two midpoints proportional, impossible at \(i\) where \(S_\beta\) has a pole and \(S_\alpha\) is bounded. Hence both midpoints are in \(K\). Write \(S_\alpha=A+B r_\beta\) with \(A,B\in F(r_\alpha)\). Since its square lies there and \(S_\alpha\) does not, \(B\ne0\) and \(2AB=0\) force \(A=0\). Thus its trace to \(F\) is zero. The same holds for \(S_\beta\) and for both gaps. Consequently the left side of (3) has zero trace to \(F\), so the rational right side is zero. At \(j=i\) the opposite focus tends to zero whereas the own focus tends to \(-(1+\rho_\alpha) r_\alpha(i)/2\ne0\), because \(S_\alpha\) vanishes and the own gap is a unit. This contradicts (3), excluding also the nonpure critical regime.

[Exact finite Laurent regression](../experiments/check_support_crossed_star_intermediate.js) checks the intermediate-phase formula with retained first powers, the order-two primitive quotient needed across unequal legs, and the mixed/ratio normal-form degree at the relevant first-jet thresholds. It is not a physical source extraction or an arithmetic count.
