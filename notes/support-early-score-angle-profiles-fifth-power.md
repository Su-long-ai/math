# Score–angle profiles with an exact or early named origin are globally payable

**The unrestricted cubic eighth moment remains OPEN.** Fix the actual exact level \(C\ne0\), and write a genuine physical row
\[
 (x,y;U,V),\quad k=x-y,\quad s=U-V,\quad
 G=f(x)-f(y),\quad G-C=f(U)-f(V),\quad \lambda=s/k.
\]
Both gaps and directed scores are nonzero on the ordinary chart; \(f(z)=z^3+\kappa z\) after the usual fixed integral affine normalization. All positive powers of the ambient height \(M\) are uniform at bounded degree. This is a receiver for supplied exact curves in the **score–angle** coordinates \((G,\lambda)\), not for raw \((k,s)\) or \((ks,G)\) curves. A short list per true \(C\) can vary with \(C\), but one may not enumerate arbitrarily many independently fitted curves per native box, edge or prime.

## 1. A true one-head count for a single score–gap exponent

Suppose the true rows, up to \(L=M^{o(1)}\) choices of fixed height coefficients, satisfy \(k=A T^m,\ G=B T^e\) with \(T>0\), \(A B\ne0\), integers \(0\le m\le e\), \(e\ge1\) of bounded size. The actual upper cofactor at one known true head \(x\) gives
\[
       A^2T^{2m}-3xAT^m+3x^2+\kappa=(B/A)T^{e-m}.
\tag{1}
\]
This is a genuine bounded-degree equation. For \(0<m<e\) the nonconstant terms cannot all cancel, unless \(e=3m\) allows the leading terms to cancel and \(x=0\) eliminates the \(T^m\) term. Even in that case only one actual head is exceptional. If \(m=0\), the right side is nonconstant; if \(m=e\), the left has genuinely higher leading degree. So for each ordinary true head there are boundedly many \(T\)'s; with \(G\) and \(k\) read, the other nonzero chord score \(G-C\) gives \(L\) possible actual lower chords by the signed divisor and midpoint argument. For the at most one exceptional head, choose one actual mate \(y\) in at most \(n\) ways and use the same lower-chord receiver. Thus this supplied profile costs \(Ln\) true rows, without a relation between \(M\) and \(n\).

In particular a single proportional relation \(v_q(|k|)=\frac me v_q(|G|)\) for all primes \(q\) outside one fixed polynomial-height support suffices. Take coprime \(m,e\) (including \(m=0,e=1\) or \(m=e=1\)), enumerate the two signed smooth parts on that early support by Rankin (\(M^{o(1)}\) possibilities for heights bounded by fixed powers of \(M\)), and use a common positive integer \(T\) outside that support. No assumption that either whole score is squarefree, smooth, or generic was inserted.

## 2. Newton boundary test for an arbitrary supplied algebraic angular curve

Write one exact defining equation as
\[
                  \sum_{i=0}^D A_i(G)\lambda^i=0,\qquad A_i\in\mathbb Z[G] .
\]
Clear coefficient denominators once. If necessary restrict to one geometrically irreducible component with sufficiently many actual points: Bézout with conjugates descends it to \(\mathbb Q\), and bounded monomial evaluation minors on actual rational pairs recover its equation at polynomial height, exactly as in the [existing rational curve receiver](https://github.com/Su-long-ai/math/blob/eb3701f6/notes/original-rational-product-score-receiver.md#2-bounded-height-base-point-free-rational-parametrization). If it has only boundedly many actual points, the desired row bound is immediate. A constant \(G\) component is handled by the exact binary-score fibre.

For each nonzero \(A_i\), let \(\nu_i=\operatorname{ord}_{G=0}A_i\). Define the permitted slope set by those \(z\in[0,1]\) at which the minimum of
\[
                           \nu_i+(D-i)z
\tag{2}
\]
is attained at least twice. Exclude from use here only the primes of \(C\) and of the first nonzero coefficient of each \(A_i\); these primes form an exact fixed polynomial-height support per prescribed curve. If \(q\mid G\) outside that support, then \(s\mid G-C\) implies \(q\nmid s\), while \(k\mid G\). Put \(w=v_q(G)\) and \(b=v_q(k)\) with \(0\le b\le w\). Multiply the equation by \(k^D\); its nonzero terms have valuations exactly \(w\nu_i+(D-i)b\). A sum of such terms cannot vanish with a unique minimum. Thus \(b/w\) belongs to the set (2).

If the set is empty, \(G\) is supported on the fixed early support and the exact \(G,C\) fibres are thin. If it consists of a single ratio \(m/e\), every prime outside that support obeys §1. In fact the true one-head cofactor gives a strictly stronger endpoint criterion. At any actual upper head \(x\),
\[
                 G/k=k^2-3xk+(3x^2+\kappa).
\]
If slope \(1\) is missing from (2), then every prime outside the fixed support which divides \(k\) also divides \(G/k\), hence divides \(3x^2+\kappa\). Thus for each fixed true \(x\) with \(3x^2+\kappa\ne0\), all possible signed \(k\)'s lie on a single polynomial-height prime support (the old support augmented by primes dividing \(3x^2+\kappa\)), yielding \(L\) choices by Rankin. If slope \(0\) is missing, the symmetric implication holds for primes of the true cofactor \(G/k\): outside the fixed support such a prime also divides \(k\), and hence \(3x^2+\kappa\). Enumerate that cofactor on the fixed support, then solve the displayed quadratic for \(k\). There are at most two exceptional \(x\)'s with \(3x^2+\kappa=0\), paid by taking the true mate. Accordingly **either missing endpoint** suffices, with any number of interior slopes, and the entire actual angular curve is paid by \(Ln\). It suffices to pass this test at either boundary: replace \(G\) by \(G-C\), \(C\) by \(-C\), and \(\lambda\) by \(1/\lambda\) to test the other shore. No characteristic-p graph fit is promoted to an exact equation here.

One useful uniform case is every bounded-degree **rational-power profile** \(\lambda^d=N(G)/D_0(G)\), \(d\ge1\) fixed, \(N,D_0\) nonzero coprime rational polynomials of bounded degree. Its two nonzero terms make (2) empty or a singleton. The actual equation can have arbitrary genus, and \(d\) need not be prime or a prime power. Equivalently \(g=\gcd(k,s)\mid C\), and the primitive denominator of \((s/k)^d\) is \((|k|/g)^d\). Evaluated coprime \(D_0(G),N(G)\) have gcd dividing their fixed resultant, so \(D_0(G)\mid uG^d\) for a divisor-menu \(u\). Stripping the factor at \(G=0\), either \(G\) is a divisor-menu value, or \(D_0\) is a constant times \(G^r\), \(0\le r\le d\), leading again to the exact binomial profile of §1. The fixed-head argument is why a coprime pair of score exponents does not introduce an unproved uniform Mordell bound in this application.

## 3. A separate payment for every geometrically rational score–angle curve

This uses the same bounded-height rational normalization mechanism as the linked product-score receiver, but the actual \(\lambda=s/k\) here makes the gap readout direct. A geometrically rational component with many actual smooth rational points has a \(\mathbb Q\)-normalization \(\mathbb P^1\). Its normalized parametrization of fixed degree and polynomial height can be fixed by three sufficiently good actual points, by the bounded-dimensional coefficient-height argument of the cited paper note. Integral actual \(G\) remains the original score. Singular image points and isolated exceptional chart points have bounded count.

If the rational function \(G\) has at least two geometric poles, represent it by coprime same-degree binary forms \(P/R\). At any primitive parameter \((r,u)\) giving integral \(G\), \(R(r,u)\) divides a fixed nonzero resultant. If \(R\) has an irreducible factor of degree at least two, a uniformly bounded-degree quadratic norm or Thue equation on that factor gives \(L\) parameters. If all factors are rational linear, two distinct linear factors and their divisor values read the parameters. In applying the quadratic norm estimate, parameter heights are uniformly polynomial: the basepoint-free full projective map to the \((G,\lambda)\) curve has a bounded evaluated common divisor, and the homogeneous Bézout identities express high powers of \(r,u\) in its coordinate forms. Thus an actual image with polynomial height has a polynomial-height primitive parameter. The elementary variable quadratic-unit estimate and the fixed-degree uniform Thue estimate are the same as in [the feature-form proof](https://github.com/Su-long-ai/math/blob/39d455629c177b850fd78b3ae7904d2b9cc6cc67/notes/support-native-exact-gap-feature-homogeneous-pieces.md#1-a-two-degree-integer-equation).

If \(G\) has a single geometric pole, it is rational. Move it to infinity over \(\mathbb Q\); the transformation and resulting polynomial \(G=P(t)\) can be taken of polynomial height. For primitive \(t=r/u\), its integrality forces \(u\) to divide the leading integer coefficient of \(P\) after clearing denominators (reduce the homogenized equation modulo \(u\)). Thus there are \(L\) possible \(u\)'s. Represent \(\lambda=A(r,u)/B(r,u)\) by coprime same-degree binary forms, basepoint-free; their evaluated gcd divides a fixed resultant. With \(g=\gcd(k,s)\mid C\), this gives \(k=\pm g B(r,u)/e\) with only \(L\) choices of the genuine coefficient labels \(u,g,e\) and signs. Fix these labels and a true head \(x\), then
\[
                  P(r/u)=G_x(\pm g B(r,u)/e),\qquad G_x(k)=f(x)-f(x-k)
\]
is a bounded-degree equation in \(r\). It is an identity at at most two constant values of \(x\): over the function field of \(r\) the right side minus the left is a quadratic in the free head with nonzero leading term \(3k\). Away from those real exceptional heads there are only boundedly many parameters, and at the exceptional heads choosing the actual mate \(y\) costs at most \(n\). The opposite true cubic chord again costs \(L\) for each actual nonzero score. Summing the true label choices proves \(Ln\).

This does not claim a uniform count on a general positive-genus angular curve whose allowed slope sets contain both endpoints at both boundaries. The endpoint test in §2 is arithmetic and covers arbitrary genus when either endpoint is missing; no genus or singularity is inferred merely from a small mod-p label list.


There is also a high-cover criterion without a genus assumption at a specified height range \(M\le n^{C_0}\). Introduce the true cofactor angle
\[
          \theta=\frac{G/k}{(G-C)/s}=\frac{\lambda G}{G-C},
          \qquad G=\frac{C\theta}{\theta-\lambda}.
\]
The change on the stated nonzero chart is birational. The rational heights of \(\lambda\) and \(\theta\) are at most fixed multiples of \(M\) and \(M^2\), respectively, because both true cofactor values are quadratic forms in actual roots. Denote the two finite projection degrees to \(\lambda,\theta\) by \(d_\lambda,d_\theta\) on a nonconstant irreducible curve; a constant projection is already rational here. In the Segre–Veronese embedding of \(\mathbb P^1\times\mathbb P^1\) of bidegree \((r,s)\), positive fixed integers, the image degree is \(r d_\lambda+s d_\theta\) and actual point height is \(O(M^{r+2s})\). The coefficient-uniform [Castryck–Cluckers–Dittmann–Nguyen, Theorem 2](https://rcluckers.perso.math.cnrs.fr/prints/Cast-Cl-Ditt-Nguy.pdf#page=5) bounds rational points of height \(B\) on an integral projective curve of degree \(d\) by \(O(d^4 B^{2/d})\) in fixed ambient dimension. Thus the actual angular curve costs \(Ln\) if \(2C_0(r+2s)\le r d_\lambda+s d_\theta\). In particular either \(d_\lambda\ge2C_0\) or \(d_\theta\ge4C_0\) suffices allowing the usual \(M^\epsilon\) slack: choose fixed weights biased toward that projection, depending on the requested slack. Then a rational point reads the true \(G\), and both original binary scores have the divisor-small fibres. This is a curve criterion, not a determinant estimate for a dominant raw surface in these two coordinates.


In fact the true cross-cofactor coordinates give a stronger **affine integral** version. Put
\[
          X=G\lambda=(G/k)s,\qquad
          Y=(G-C)/\lambda=((G-C)/s)k .
\]
These are actual integers of height \(O(M^3)\), with \(XY=G(G-C)\), and the embedding
\[
 [G:X:Y:1]=[C\theta:C\lambda\theta:C:\theta-\lambda]
\]
is linearly equivalent (for this fixed nonzero \(C\)) to the ordinary Segre embedding of the two angles. The exact image curve therefore has degree \(d_{\mathrm S}=d_\lambda+d_\theta\). [Theorem 3 of Castryck–Cluckers–Dittmann–Nguyen](https://rcluckers.perso.math.cnrs.fr/prints/Cast-Cl-Ditt-Nguy.pdf#page=5) is coefficient-uniform for integral affine curves in fixed dimension, giving \(O(d_{\mathrm S}^3(d_{\mathrm S}+\log B)B^{1/d_{\mathrm S}})\) integral points of height \(B\). Thus \(d_{\mathrm S}\ge3C_0\) pays \(Ln\) at \(M\le n^{C_0}\), also with the usual slack at \(M=n^{2+o(1)}\). Each image coordinate contains the actual score, so point count transfers by the binary divisor fibres. At critical height this disposes of all degrees \(d_{\mathrm S}\ge6\); among nonsingular birational types not already rational, the only bidegree possibilities left are \((2,2),(2,3),(3,2)\), with geometric genus at most two by the genus formula for a curve on the Segre quadric. This describes only the remaining **supplied exact angular-curve** branch, not the degree/genus of every raw concentration surface or any additional score profile source.

## 4. Original-weight and genuine prime-name ledger

A list of \(J\) such exact curves per **true fixed \(C\)** costs \(LJ n^5\) actual original ordered octets against arbitrary opposite rows, since those rows sum to at most \(n^4\) over \(C\). The count is before any additional exterior weights; genuine marks certified as divisors of a nonzero polynomial-height lag attach only divisor-subpower multiplicity.

It also prices an early list of these profiles against a **real selected superlinear prime bank**. Suppose their fixed polynomial-height equations per exact \(C\) are supplied **before** reading the named \(p\) or the opposite row. At any true row which does not lie on one such exact equation, the homogenized integer evaluation at \((G,k,s)\) is nonzero and permits at most \(O(1)\) eligible bank primes to declare a modular hit. The physical co-bin degree cap is \(LR\) per such prime, so across the actual \(N\) old boxes, \(U\) rows and weight dyad \(w_0\), the nonexact marked contribution of the whole \(J\)-list is at most \(L J N U R w_0^2\). Compare the real total marked supplier \(\gg N U^2w_0^2/\log P\) with \(P=U/R\); for a subpower list this is power-small. The exact-fit contribution has the preceding \(LJ n^5\) budget. This comparison uses the same physical degrees and original pair weights, rather than an independent simulated prime.

For rational-power functions of degree at most \(D\) over a physical prime, there is a concrete sufficient way to make the names early: the modular profile interpolates \(2D+1\) **predeclared actual points** of a small pool for that true \(C\), with full rank in the \(2D+2\) numerator/denominator coefficient variables. The same rectangular matrix over \(\mathbb Q\) has a one-dimensional kernel, generated at polynomial height by signed maximal minors. At least one minor is nonzero modulo the real \(p\), so the exact profile reduces to the supplied modular one. Homogenizing the actual \(\lambda^d\) values only multiplies rows by known units on the live chart. Thus an early pool of size \(J_1\) gives at most \(J_1^{2D+1}\) profiles. If the anchor pool itself is chosen after seeing the named prime, this argument does **not** pay the names.

[Exact regression](../experiments/check_support_exact_score_angle_profiles.js) uses two actual eight-private endpoint blocks on one exact \(C=3376\), a true cubic-power profile, a non-binomial single-Newton-slope profile, a multiple-interior-slope profile with endpoints absent, and one/two-pole rational normalizations evaluated on the same real rows. The finite modular perturbation in the test is not a signed-injective late-prime supplier.
