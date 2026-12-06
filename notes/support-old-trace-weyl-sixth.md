# A sixth Weyl moment for one actual additive trace at the old lag prime

**The unrestricted scalar E8 remains OPEN.** This strengthens the [same old lag prime three-trace upper](https://github.com/Su-long-ai/math/blob/962c8d8ea7bddf8d794fcddf624e5f36d1abde2b/notes/support-original-old-prime-trace-spectrum.md) on the same literal internal recuts. It allows one genuinely additive and two genuinely nonprincipal Mellin modes simultaneously, on the whole original old-\(p\) shore-product bin. It is not a lower, a fresh-prime trace, an additive mode on the B09 kernel, or a guarantee for an arbitrary pair mask.

## 1. Weyl expansion of the true additive factor

At a good actual old prime \(p\mid s\), for the current real pairing write \(a=N_i(E), b=N_i(F)\), and use the live mask \(a,b,a-b,a+b\ne0\pmod p\). The actual regularized trace at that same prime is
\[
 R=\mathcal T_i/s=2ab(a+b)/(a-b)^2 \pmod p .
\]
Taking \(A=1/a,B=1/b\) (a bijective change of one letter on each original shore) gives \(R=2(A+B)/(A-B)^2\). For \(\xi\ne0\), let \(\psi=e_p,\ c=4\xi,\ f(x)=c/x^2\ (x\ne0)\) and temporarily complete to all \(A,B\in\mathbb F_p,\ A\ne B\). The extended matrix \(K\) is
\[
 (Kg)(A)=\sum_{d\ne0} e_p\!\big(f(d)(A-d/2)\big)g(A-d)
        =\sum_{d\ne0} W(d,f(d))g(A).
\]
Here \(W(u,v)g(A)=e_p(v(A-u/2))g(A-u)\), so with
\(\Omega((u,v),(u',v'))=vu'-uv'\) one has \(W(w)W(w')=e_p(\Omega(w,w')/2)W(w+w')\), \(W(w)^*=W(-w)\), and \(\operatorname{tr}W(w)=p\,{\bf1}_{w=0}\). These are direct changes of variables, with the usual [Weyl transform conventions, Gurevich–Hadani §1.2](https://people.math.wisc.edu/~sgurevich/Selecta.pdf). No asymptotic theorem about a quantized curve is invoked.

Recover the actual mask by deleting the anti-diagonal \(A+B=0\) (entries of modulus one there, so the deleted matrix has norm at most one) and restricting to \(A,B\ne0\). The extended matrix already excludes the diagonal.

## 2. Exact scale cancellation

Expand \(\operatorname{tr}((KK^*)^3)\) over three consecutive pairs \(x_i,y_i\in\mathbb F_p^\times\). Let \(u_i=x_i-y_i,\ v_i=f(x_i)-f(y_i)\),
\[
 w_i=\tfrac12(x_i f(y_i)-y_i f(x_i)),\qquad
 \mathcal A=\sum_i w_i+\tfrac12\sum_{i<j}\Omega((u_i,v_i),(u_j,v_j)).
\]
Only \(\sum_i u_i=\sum_i v_i=0\) contributes; let \(N\) be the number of these ordered closed words, and \(N_0\) the number additionally satisfying \(\mathcal A=0\). Distinguish this sixth trace from the unweighted count of positive hexagons. Multiplication of all six \(x_i,y_i\) by the same \(\lambda\in\mathbb F_p^\times\) is a bijection of the whole finite spectrum expansion. Since \(f\) has degree \(-2\), it scales \(\mathcal A\) by \(\lambda^{-1}\), exactly, with no static gauge coefficient. Average over \(\lambda\) to get
\[
       \operatorname{tr}((KK^*)^3)=p\,\frac{pN_0-N}{p-1}
                       \ \le\ \frac{p^2}{p-1}N_0 .          \tag{1}
\]
The positivity on the right is spectral, not a positivity assertion term by term about arbitrary old integer words. This scale average takes place **inside the completed matrix moment**, not in the original sparse weight.

## 3. A cancelling hexagon count on three independent actual difference covers

If some \(u_i=0\) then \(x_i=y_i\) and \(v_i=w_i=0\). Either all three such pairs are diagonal, costing \(O(p^3)\), or only one is diagonal: choose it, one remaining nonzero \(u\), and one \(v\), each in \(O(p)\) ways; the other two \((u_i,v_i)\) are read, each with at most four \((x_i,y_i)\) choices as checked below. No diagonal or zero-direction term is undercounted.

Fix three nonzero \(u_i\) summing to zero. Let \(h_i=x_i+y_i\), \(h_i\ne\pm u_i\). Then
\[
 v_i=-16cu_i h_i/(h_i^2-u_i^2)^2,\qquad
 w_i=2cu_i(3h_i^2+u_i^2)/(h_i^2-u_i^2)^2.                 \tag{2}
\]
In each index the map \(h_i\mapsto v_i\) is separable of degree four with only boundedly many branch values, and each finite fibre \(h_i\ne\pm u_i\) has at most four points. Work over \(\bar k=\overline{\mathbb F}_p\), \(K_0=\bar k(v_1,v_2)\), \(v_3=-v_1-v_2\). The Galois closures of the three covers are independent over \(K_0\). Indeed each is the purely transcendental base change of its one-variable Galois closure, whose Galois group has order dividing 24, tame for \(p>3\). Every finite branch divisor of cover \(i\) is a line \(v_i=\mathrm{constant}\); all finite branch divisors of the other two have distinct directions, so those extensions and their compositum are unramified at its generic point. If \(L_i\) is cover \(i\)'s splitting field, the quotient corresponding to \(L_i\cap (L_jL_k)\) consequently kills every finite inertia generator of \(L_i\). The finite inertias really generate: already on \(\mathbb P^1_{v_i}\) a finite nontrivial tame connected cover unramified away from \(\infty\) is impossible by Riemann–Hurwitz (\(2g-2=-d-\#\{\text{places over }\infty\}<-2\) for \(d>1\)), and the same inertia groups are present after the purely transcendental base change. Thus each intersection is \(K_0\); the three degree-four covers have a genuine single degree-\(4^3\) generic fibre field on their product. No assumption that \(u_1,u_2,u_3\) are distinct is used, only their nonvanishing.

In (2) \(w_1\notin\bar k(v_1)\): the two rational maps both have degree four and exactly the two poles \(h_1=\pm u_1\). If \(w_1=g(v_1)\), degree multiplicativity forces a Möbius \(g\) whose only pole is at infinity, so \(g\) is affine; \(h_1=\infty\) has \(v_1=w_1=0\), so \(g\) is linear with zero constant term. But \(w_1/v_1=-(3h_1^2+u_1^2)/(8h_1)\) is nonconstant in good characteristic. Independence therefore gives an automorphism of the composite Galois closure fixing \(v_1,v_2\) and the latter two whole covers but changing \(w_1\). The symplectic correction in \(\mathcal A\) is in \(K_0\), so \(\mathcal A\) is not zero in the actual generic fibre field. In particular the zero-area condition is not an identically vanishing equation on a wrongly amalgamated subcover.

For each fixed \(u\)-triple there are \(O(p)\) choices for \((v_1,v_2,h_1,h_2,h_3)\) with \(\mathcal A=0\). One explicit certificate is the nonzero norm of \(\mathcal A\) from the product fibre field: using the monomial basis in \(h_i\) of degrees \(<4\) it is a determinant of fixed size, with rational coefficients of bounded degree, since \(v_i(h_i^2-u_i^2)^2+16cu_i h_i=0\). On the open chart of this norm, area zero forces its numerator to vanish, hence \(O(p)\) choices by the polynomial root bound and the bounded fibres. Its denominator, the excluded branch lines, and \(v_i=0\) also contribute \(O(p)\) since each has bounded degree and the same bounded finite fibres. This avoids using a nonuniform point estimate. Summing the \(O(p^2)\) nonzero \(u\)-triples and adding the zero-direction cases gives \(N_0=O(p^3)\). By (1),
\[
                     \|K\|_{\ell^2\to\ell^2}\ll p^{2/3}.    \tag{3}
\]

## 4. Same original three-trace splice and precise limitations

On the actual fixed-\(s,p\) bin choose any one of the three real pairings for an additive \(e_p(\xi\mathcal T_i/s)\), \(\xi\ne0\), and the other two for nonprincipal \(\chi,\chi'\) of their actual \(\mathcal T_j/s,\mathcal T_k/s\). By (3) and the [two \(\sqrt p\) Mellin factors](https://github.com/Su-long-ai/math/blob/962c8d8ea7bddf8d794fcddf624e5f36d1abde2b/notes/support-original-old-prime-trace-spectrum.md), the literal three-coordinate kernel has norm \(O(p^{5/3})\). This is for independent arbitrary original shore weights with the specified coordinate masks (and optional unary selections), pushed forward to the original actual three \(N_i\)'s before taking norms. Under the same two-raw-slot atom bound \(p^{-7/4+o(1)}\) and \(\ell\)-unit projection, the resulting relative upper on the **whole** old pair-product bin is
\[
                 p^{5/3}p^{-7/4+o(1)}=p^{-1/12+o(1)} .
\]
This crosses the previous \(p^{3/4}+1\) norm threshold for that mixed triple. It does not give a gain relative to a separately paid \(1/p\) co-bin, put a mixed multiplicative and additive oscillation in the *same* one-coordinate factor, or claim that the scalar-positive source creates such a mixed signed mode above the correct conditioned law. All three observables here remain the literal ordinary Abel traces on the actual internal pairings.

[Independent exact finite regression](https://github.com/Su-long-ai/math/blob/4e83b8ba22d1cc6fc0795fb555f245ccd587d044/experiments/support-old-trace-weyl-sixth.js) enumerates 2,004,484 closed ordered hexagons and 410,848 zero-area words, including 130,272 with all three (u_i
e0), and compares the scaling identity to six direct matrix traces. Run `node experiments/support-old-trace-weyl-sixth.js`. The small-prime counts verify the phase sign, not a numerical substitute for the uniform geometric bound.
