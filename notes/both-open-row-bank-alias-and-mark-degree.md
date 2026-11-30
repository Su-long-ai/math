# What the ordinary-base large sieve sees in the both-open row bank

Work with pure cubes, and the actual small-own-\(p\), two-cross-prime setting of [the both-open inverse](forced-both-open-supercritical-crossed-product.md) and its [four exclusive prime paired version](paired-both-open-four-exclusive-primes.md). The following gives one true exact height-tag cut and two limitations of the proposed ordinary-base Fourier projection. It does not bound the generic paired mean.

## 1. The fixed-length frame is unchanged by the genuine quadratic phase

Write \(x=y+h\), \(p\mid h\ne0\), and retain the genuine support \(y,y+h\in Z\subset A\). Put
\[
 D_h(y)=(y+h)^3-y^3,\qquad
 B_h(\alpha;b/q,c/s)
 =e(bh/q)\sum_y w_h(y)e\bigl(\alpha D_h(y)+(b/q+c/s)y\bigr).
\]
Here arbitrary weights are allowed for the operator statement and the genuine unweighted bank takes \(w_h(y)=1\) on its actual support. For fixed \(h\), the sampling matrix, with columns indexed by \(y\) and rows by \((q,s,b,c)\), is
\[
   \operatorname{diag}(e(bh/q))\ \bigl(e((b/q+c/s)y)\bigr)\
                         \operatorname{diag}(e(\alpha D_h(y))).
\]
Both outside factors are unitary. On **any fixed actual support**, all its singular values, and all inner products of its sampling rows in absolute value, are therefore independent of \(\alpha\). This is exact, not a loss of a proof of the ordinary large sieve. It rules out an improvement based only on the quadratic twist's operator norm on an individual length, not a joint statement about different true lengths.

There is also exact sharp diagonal mass on the unweighted genuine support:
\[
       \int_0^1 |B_h(\alpha;b/q,c/s)|^2\,d\alpha=\sum_y |w_h(y)|^2 .
\]
Indeed \(D_h(y)-D_h(z)=3h(y-z)(y+z+h)\), and the last factor is positive on actual positive endpoints, so nonzero \(h\) implies injectivity in the base. Thus summing over the primitive modulation family counts exactly the same expected frame diagonal for real \(A\), not merely for an abstract weighted countermodel.

**Exclusive labels do not remove near-identical sampling rows.** Let \(q,s,q',s'\) be any four distinct primes and \(L=qs,\ L'=q's'\). Bézout gives primitive \(a\bmod L,\ a'\bmod L'\) with
\[
       \left\|a/L-a'/L'\right\|_{\mathbb R/\mathbb Z}=1/(LL').
\]
For example choose \(aL'\equiv1\bmod L\) and take \(a'=(aL'-1)/L\), then reduce modulo \(L'\). Both numerators are units. By CRT each frequency is \(b/q+c/s\bmod1\) (or its primed version) with both numerators nonzero. For any common nonempty actual base support \(Y\subset[1,M]\), the absolute normalized inner product of these fixed-\(h\) sampling rows is
\[
       \frac1{|Y|}\left|\sum_{y\in Y}e\bigl((a/L-a'/L')y\bigr)\right|
           \ge 1-O\bigl((M/(LL'))^2\bigr).
\]
Rotate phases by any one base and take real parts. The quadratic phases cancel for every \(\alpha\), including away from the origin. When \(M\asymp n^2\) and \(L,L'\gg n\) with fixed power margins, these rows are asymptotically identical in absolute normalized inner product despite four exclusive labels. The statement applies to a common surviving base support, not to unrelated supports one chooses adversarially for the two modulus pairs. It is not a lower bound for energy of both-open blocks.

## 2. The required coupling is between different actual lengths

Use \(h=x-y,\ g=x'-y'\) and \(u=y'-y\), so the two true crosses give
\[
          u\equiv0\pmod s,\qquad u\equiv h-g\pmod q,\qquad
          d=D_h(y)-D_g(y+u).
\]
The exact Fourier \(d\)-coefficient of \(B_h\overline{B_g}\) has phase
\[
 e(b(h-g)/q)\sum_{\substack{y,u\\D_h(y)-D_g(y+u)=d}}
      w_h(y)\overline{w_g(y+u)}e\bigl(-(b/q+c/s)u\bigr).
\]
Averaging over all \(b,c\) imposes exactly the two stated cross congruences. If \(h=g\), they imply \(qs\mid u\) and \(qs\mid d\); this entire length diagonal is absent from the both-open bank. In the nonzero cross-gap case, retained score \(qs\)-injectivity also rules it out before looking at \(d\). If \(h\ne g\), fixing the true \(u\) gives a quadratic in \(y\) with nonzero leading coefficient \(3(h-g)\), hence at most two actual completions. In particular one fixed \((h,g,d,q,s)\) has at most \(O(1+M/(qs))\) completions by this argument alone. The frame bound in §1 has no interaction between the many different \((h,g)\) needed here.

There is a genuine stronger tag from exact centering:
\[
  4d=L+3\bigl(h(2y+h)^2-g(2y+2u+g)^2\bigr),\qquad L=h^3-g^3\ne0.
\]
At fixed \(d,L\), the true equation \(h^3-g^3=L\) gives only divisor-many signed \(h,g\): \(h-g\mid L\) and the residual equation in one base is quadratic. Outside \(L=4d\), the remaining inhomogeneous binary norm has nonzero value, so the [uniform binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) supplies \(M^\eta\) integral centers, including indefinite and split forms. Prime labels are genuine gap divisors, so this is also \(M^\eta\) labelled completions, with \(\eta\) adjusted. Thus any prescribed adaptive list of \(J\) possible **actual integer** \(L\)-values for the partner after fixing the first actual block has paired budget \(O_\eta(M^\eta Jn^4/P)\) by the raw both-open count. In particular an equal length-cube tag or a supplied short list of its exact differences is harmless.

The zero-norm slice \(L=4d\) costs \(\ll_\eta M^\eta n\) at a fixed \(p,d\): the same divisor argument fixes \(h,g\), then choose one actual base and solve the other quadratic. Its square mean, locking only \(p,d\) and summing the crossed labels before squaring, is at most \(M^\eta n^5/P\) from the raw \(M^\eta n^4/P\) count, and is smaller than the required \(T/P^2\) when \(T\ge n^{5+\delta}\), \(P=n^a\), \(a<\delta\), with room for all losses. Equivalently the original mixed cost is at most \(M^\eta(n^5 T/P)^{1/2}=o(T/P)\), by Cauchy against the actual outer energy and the divisor bound for \(p\mid d\). One may therefore prune it **before** any fully labelled Cauchy. This upper is not compared directly to the smaller fully locked lower \(T/(P^2QS)\). The nonresonant tag cut does not assert a small partner list of \(L\)'s.

## 3. The exclusive product does not give a universal low-degree mark

Orient the four genuine crossed chords of the two blocks with signed gap variables \(u_i\) and bases \(y_i\), \(1\le i\le4\), so that the actual common-score equality is
\[
       F=\sum_{i=1}^4\epsilon_i u_i(3y_i^2+3u_i y_i+u_i^2)=0 .
\]
The precise \(\epsilon_i\in\{+1,-1\}\) depends on the orientations; the argument is independent of it. In the homogeneous coordinate algebra \(R=\mathbb Q[u,y]/(F)\), each \(u_i\) is a prime element: setting \(u_i=0\) cancels its two root cubes and leaves a smooth, geometrically irreducible diagonal cubic in the six remaining original roots, with the canceled pair's base an extra free variable. For \(i\ne j\), the image of \(u_j\) in \(R/(u_i)\) is nonzero. Hence
\[
                  (u_1)\cap(u_2)\cap(u_3)\cap(u_4)=(u_1u_2u_3u_4)
                  \quad\text{inside }R.
\]
One may prove this by successively canceling the other \(u_i\)'s in each prime ideal. The same result holds over any field of characteristic \(>3\). Thus a universal polynomial score-compatible invariant that vanishes on each separate crossed contact hyperplane has no nonzero representative in degrees \(0,1,2,3\); the first possible degree is four. Vanishing on just the open part with all other intended gaps and the common score nonzero gives the same ideal, because the open part is dense in each such cubic.

There is a concrete local formulation with the genuine cubic (not assigned scores). For an inert prime \(\ell\), on one selected \(u_i=0\) the six-variable diagonal cubic has exactly \(\ell^5\) solutions, since the last cubing map is a bijection, and the remaining free coordinate gives a factor \(\ell\). A polynomial of fixed degree \(D\) that is not identically zero on this cubic vanishes at \(O_D(\ell^5)\) of these \(\ell^6\) points: eliminate the last remaining root with the nonzero bounded-degree resultant and use the elementary polynomial zero bound on the six free coordinates. Nonzero resultant follows from geometric irreducibility and the unit leading coefficient of the diagonal cubic as a polynomial in that root. Other nonzero gaps and the common score merely remove \(O(\ell^5)\) further points. Therefore a bounded-degree rule that must vanish on **all** these local configurations cannot evade the ideal argument by testing only the actual openness pattern. Inertness identifies units on cubic differences and on true ordinary gaps at these primes. This is not a claim all such local configurations lift to exact global integer collisions in one common \(A\).

Even if an integer linear predictor's coefficients may depend on the four independent prime labels, the same local test forces its reduction modulo the \(i\)-th prime to be a multiple of \(u_i\). In the \((u_j,y_j)\) coordinates every base coefficient is therefore divisible by the full product, and any nonzero coefficient of \(u_j\) is divisible by the other three primes. After global common factors are removed, the operative moduli for an individual nonzero length term are still only its assigned prime. In particular the physical bound on such a form obtained just from \(|u_j|,|y_j|\le M\), divided by the full product, does not improve on pitch \(M/q_j\) for any active term. This is why the product \(qsq's'\gg M\) alone does not create a bounded-height degree-one exact mark. Additional information from arithmetic distribution on one actual \(A\), not merely local vanishing or one fixed-length frame, would be needed.
