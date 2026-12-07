# Affine-height descent for arbitrary integral cubics: two critical endpoints and one actual denominator

**The eighth-moment conjecture is OPEN.** This is a **conditional structural theorem for a least counterexample to a uniform strengthening**, plus an unconditional physical receiver when the displayed critical gcds are small. The new statement is not justified by induction on raw height for just one fixed nonhomogeneous cubic: dividing its input by a modulus changes the polynomial. Instead choose a height and a class that actually are closed under the required affine restrictions.

For an integer cubic \(F(x)=A x^3+B x^2+D x+E\), \(A\ne0\), and an actual integer palette \(X\), put
\[
    H=\max(2,\operatorname{diam}X,\operatorname{diam}F(X)),\qquad
    T=\int_0^1\left|\sum_{x\in X}e(\theta F(x))\right|^8\,d\theta .
\]
A stronger open statement is \(T\le K_\eta H^\eta n^5\), with one \(K_\eta\) for **all** cubics and \(n=|X|\). Proving it for every \(\eta>0\) would imply the fixed-polynomial version since its combined height grows only polynomially in the raw height. This checkpoint does not assume the strengthening follows from the fixed-polynomial claim.

It suffices in the stronger statement to work on one monotone/curvature sector at a time: split at the real critical points and inflection point (at most four intervals); triangle in \(L^8\) costs at most a fixed factor in the final bound. This produces a subclass stable under increasing affine changes of input and output. Work in that subclass from the start, **before** a prime or signed witness is chosen. Normalize \(A>0\) by output reflection and primitive nonconstant coefficients by an output translation/division, neither of which changes the integer moment. Translate the smallest input to zero. With \(n\ge4\), interpolation at four actual integers shows the normalized coefficients have height \(H^{O(1)}\). Heights of all fixed-degree evaluations and numbers of their divisors below are therefore under control. Negligible constants for tiny sets have no role.

Suppose the sector statement fails: for \(K\ge1\) choose a least integer \(H\) with \(T>K H^\eta n^5\). If there is no uniform \(K_\eta\), these examples become arbitrarily large as \(K\) grows. On them \(n\le H+1\) and \(T\le n^7\) on the monotone sector, so \(L=H^{o(1)}=n^{o_\eta(1)}\). Normalize to a primitive representative before minimizing (or normalize a minimizer; a strict decrease at fixed \(T,n\) would contradict minimality). Consider
\[
    r(z)=F'(z)=3Az^2+2Bz+D,\quad
    S(w)=3A^2w^2+2ABw+4AD-B^2,\quad L_F(w)=r(w)S(w).
\]
Delete every slot at an integer zero of these fixed nonzero polynomials, at cost \(O(T^{7/8})\) by Hölder. Use the following actual critical divisors, *omitting every prime dividing \(A\)*. For any two specified slots \(z,w\), the mass on which the coprime-to-\(A\) part of \(\gcd(r(z),L_F(w))\) is at least \(n^u\) (\(0<u<1\)) is
\[
                   O\!\left(L n^{-u\eta/16}T\right).             \tag{1}
\]
This holds for arbitrary signs of the two slots; it does not require a prime mark or prior geometric concentration.

### Why two different critical root classes really descend

For an integer \(d\ge n^u,(d,A)=1\) let \(X_d\) contain the roots of the original palette where \(d\mid r(x)\) or \(d\mid L_F(x)\), after the exact-zero cut above. Then \(\sum_d |X_d|\le Ln\). For each \(p^e\Vert d\), integral zeros of either polynomial lie in \(O(1)\) classes modulo \(p^\ell\), \(\ell=\max(0,\lceil(e-2\,1_{p=3})/4\rceil)\). To see this, factor over \(\overline{\mathbb Q}_p\): the leading coefficient has valuation at most two (\(3A\) or \(9A^3\)); at least one root is \(p\)-adically within \(p^{-\ell}\) in the sense that all **integer** points attached to it occupy one such residue class. Fractional root valuations cause no problem after taking the integral congruence of two attached integer points; explicitly distances to the same algebraic root have valuation at least \((e-v_p(\mathrm{lead}))/\deg\), so their integer difference has valuation at least the ceiling. Consequently \(X_d\) is contained in \(L\) progressions modulo the *same* \(g=\prod p^\ell\gg d^{1/4}\), and \(\sum_d|X_d|\) still counts roots, not progressions.

On an actual residue \(x=b+g z\), the polynomial
\[
             F_1(z)=\{F(b+gz)-F(b)\}/g
\]
is an integral cubic; its raw and score diameters are each reduced by \(g\). The measured \(L^8\) moment is unchanged by the constant phase and the integer dilation \(g\) of \(\theta\). Normalize any further coefficient content if needed. The new class stays in a sector for the new cubic and its combined height is at most \(\max(2,H/g)<H\); empty or singleton components cause no issue. Thus each of the \(L\) progressions genuinely uses the **smaller** instance of the same conjecture. By Minkowski and \(\sum_j n_j^{5/8}\le L |X_d|^{5/8}\),
\[
 \|F_{X_d}\|_8^2
  \ll L K^{1/4} H^{\eta/4} n^{-u\eta/16}|X_d|^{5/4}.
\]
Here \(\min(g,H/2)\gg_\eta n^{u/4}\) on a large counterexample, so the cutoff at height 2 is harmless. Counting both specified slots in this union by \(\|F_{X_d}\|_8^2 T^{3/4}\), summing \(d\), and using \(\sum |X_d|^{5/4}\le Ln^{5/4}\) proves (1). Nothing requires the two slots to be in the same residue. A bounded union over ordered slot pairs is harmless. Let the regular stock be what remains after this pairwise arithmetic excision.

### An integral-coordinate receiver with no exceptional leading primes

In one true private target row \((a,b;c,d_0)\) put \(C=F(a)+F(b)-F(c)-F(d_0)\ne0,\ G=F(a)-F(c)\) and
\[
 Q(z,w)={F(z)-F(w)\over z-w}=A(z^2+zw+w^2)+B(z+w)+D,\qquad
 \mu={(a-d_0)(b-c)\over Q(a,c)Q(b,d_0)} .
\]
The same argument as in the [pure denominator receiver](original-pure-minimal-two-slot-denominator-descent.md) now works without a split-prime dichotomy or dividing the whole quartet by its content. Crucially all congruences below are in the **original integer parameter**, not in a monic chart that has artificially multiplied every root by \(A\).

Let \(v=\operatorname{den}(\mu)\) in lowest terms. It divides \(Q_1Q_2\) for \(Q_1=Q(a,c),Q_2=Q(b,d_0)\). For each of \(L\) allocations \(v=v_1v_2,\ v_i\mid Q_i\), a head \(w\) on chord \(i\) requires its mate \(z\) to satisfy \(Q(z,w)=0\bmod v_i\).
* If \(p\mid A,\,p^e\mid v_i\), then \(p\nmid B\), since otherwise primitivity forces \(Q\ne0\bmod p\). The congruence is linear with unit derivative modulo \(p\) and lifts uniquely at every depth, with no critical loss.
* If \(p\nmid A\), tag \(b_z=\min(e,v_p(r(z)))\). From \(r(z)=Q(z,w)+(z-w)\partial_z Q(z,w)\), when \(b_z<e\) the quadratic derivative has valuation at most \(b_z\). Among the two \(p\)-adic roots of \(Q(\cdot,w)\) one root-distance has valuation at most \(b_z\) (or their sum as a derivative would have higher valuation), and their valuations sum to at least \(e\). Thus these targets lie in at most two classes of integer precision \(p^{e-b_z}\), including \(p=2\). If \(b_z=e\), take the vacuous zero depth. This direct argument does not require a smooth reduction of the whole cubic.
* The lost factor \(p^{b_z}\) divides \(L_F(w)\), including at 3. An explicit integral identity is obtained by putting \(P_0=3Aw+B,\ T_0=3Aw^2+3Bw+2D,\ U_0=3AT_0-2BP_0-3AP_0z\):
\[
 r(w) S(w)=U_0Q(z,w)+[P_0(Aw+B)-AT_0+AP_0 z]\,r(z).
\]
Thus each endpoint's product \(d_z=\prod_{p\nmid A}p^{b_z}\) divides the coprime-to-\(A\) part of its *physical pair's* \(\gcd(r(z),L_F(w))\). On the cleaned rows \(d_z<n^u\). These products are divisor tags of \(v_i\), so the total number of joint tags is \(L\). We may now choose one winning orientation **before opening its mate**: the four allowed modulus steps are at least \(v_1/d_a,v_1/d_c,v_2/d_b,v_2/d_{d_0}\), respectively. Their geometric mean is at least \(v^{1/2}/(\prod_z d_z)^{1/4}\ge \sqrt v/n^u\). This is not a separate winning orientation at each prime.

### Uniform Archimedean calibration for the same four heads

Let \(o\) be the inflection point if \(F'\) is nowhere negative (choose a half-line), or the bounding critical point of the selected sector when there are two distinct critical points. Set \(z=|x-o|\). In the first case, \(|F'|=\lambda+3Az^2,\ \lambda\ge0\); use \(W(Z)=\lambda+A Z^2\). In the second, let \(\rho\) be half the separation of the two critical points and use \(W(Z)=A Z(Z+\rho)\). In the outer sectors the derivative magnitude is \(3A z(2\rho+z)\); on \(0\le z\le\rho\) in an inner sector it is \(3A z(2\rho-z)\). Hence in either case, for an actual chord with larger endpoint-distance \(Z\), \(|Q|\asymp W(Z)\) with absolute constants, by averaging the derivative (already \(\int_0^Z W(z)\,dz\asymp Z W(Z)\)). Also the image of any interval of length \(l\) inside the sector has length \(\gg lW(l)\). The constants do not deteriorate when a critical point tends to infinity or approaches the alphabet.

If \(X_0\le Y_0\) are the two dyadic chord endpoint-distance maxima, the true numerator is \(O(Y_0^2)\) and \(W(Z)\gg Z^2\) since \(A\ge1\). Therefore \(v\gg X_0^2\). The head on either short chord ranges over a real interval of length \(O(X_0)\). If a long-chord head is read instead, its mate has score in an interval of length \(O(X_0 W(X_0))\), since the entire short score has that bound and \(C\) is exact. The increment bound just proved again gives a raw interval of length \(O(X_0)\). All cut centers and shell ranges have polynomial height/size in \(H\); since the true chords are distinct, \(X_0\gg1\) and there are \(O(\log H)\) dyadic choices.

For the one winning head, the true mate now has at most \(L(1+X_0 n^u/\sqrt v)\ll Ln^u\) candidates. The complementary nonzero binary score has \(L\) fillings by the standard divisor of a true root difference and remaining quadratic equation. As in the pure proof **the numerator of \(\mu\) was not used**. If each full opposite physical quartet names \(J\) polynomial-height positive integers and the true denominator is required only to divide one of them, then the cleaned original weighted hit total is
\[
                            W_{\rm hit}\ll L J n^{5+u}.            \tag{2}
\]
Equations (1),(2) are simultaneously negligible on a least uniform counterexample, e.g. \(u=\eta/4,\ J\le n^{\eta/4}\) for \(0<\eta\le1\). In particular an arbitrary bounded-degree polynomial forecast for \(\mu\) in any fixed set of integer, polynomial-height features, chosen after that opposite quartet, is paid. As before an exact rational graph \(12(a-c)(a-d_0)(b-c)(b-d_0)=R(G)\) with a polynomial double-critical factor \(G(G-C)\) has this denominator property. Nonpolynomial single-score graphs directly have integral-value divisor bounds; the earlier noncritical boundary argument applies in its stated coordinates. These are **not** proofs that an arbitrary excess must be captured by a short denominator menu. They do not prove a uniform theorem, unconditionally bound one arbitrary non-clean layer, or transfer a fixed signed winner to another polynomial or another sector.

[Exact regression](../experiments/check_general_cubic_critical_descent.js): nine primitive integral cubics, including primes 2,3,5 dividing some leading coefficients, 15,498 integral resultant identities, 688 actual quadratic root-direction checks, 6,391 real sector secant/increment bounds and 81 exact fourfold-sum moment descents. The [independent centered-derivative/whole-denominator check](https://github.com/Su-long-ai/math/blob/f4d52b9ce86280c28b8ec22448246637bf62cb13/notes/support-single-recut-whole-reduced-denominator.md) verifies the precursor on 131,024 real quartets; the integral leading-prime identity above was independently checked by that lane. These are algebraic and finite verifications, not a certification of unrestricted counting or above-self mixing.
