# Two cancellation boundaries and native moment surfaces of arbitrary bounded score degree

**Unrestricted theorem open.** Continue the original \(C,G,s,q\) notation, private integer roots and native weights of the [score-dependent conic checkpoint](original-native-score-dependent-ruled-conics.md). We allow considerably more than conics. The test is any polynomial \(P(G,s,q)\) of fixed degree and polynomial height. Strip common score factors \(G\), \(G-C\) first: true rows on those exact levels cost only \(L\) per \(C\ne0\) by the private binary divisor/zero-level exception. Let
\[
       K_C(s,q)=s^4+3q^2+4\kappa s^2-4Cs .
\]
**Boundary test.** If *either* \(P(C,s,q)\) or \(P(0,s,q)\) is not divisible by \(K_C\), then at most \(Ln\) real rows on this exact \(C\) satisfy \(P=0\). A fit may depend on the entire opposite physical quartet, giving absolute \(Ln^5\) on the original weighted octets. Nonzero real-coefficient fits may be rationalized without losing their boundary witness: on the evaluation nullspace restrict the specialization modulo \(K_C\) and prescribe one nonzero remainder coefficient. More precisely if a factor \((G-z)^u\) is to be removed, first remove its exact zero rows, divide, and then use the coefficient space of the divided equation. The rational nullspace and its bounded linear tests have polynomial-height bases by minors. No high-height arithmetic hypothesis is being covertly imposed on real fitted coefficients.

The independent [opposite-gap / whole-fibre theorem](https://github.com/Su-long-ai/math/blob/afda25ef546d5f150ffedcf29a9d648e18b6c59e/notes/support-native-opposite-gap-curve-and-exceptional-fibres.md) proves the arithmetic needed when fixed-head/gap fibres are themselves contained in a supplied surface; below we give its application to the full late native bank and the two-sided residual condition. The preceding conic argument gave direct six-dimensional independence on **every** such fibre. That independence does not extend to all cubics; infinitely many solutions to a fixed-head/gap cubic relation must be paid, not called a finite decoder.

### All true whole-fibre exceptions together cost only Ln

For completeness, fix \(a,V=b-d\ne0,h=s-a,c=V-h\), and \(G=f(a)-f(c)\). At \(G=C\) collapse the second chord:
\[
 V\mid P(C,s,2as-s^2),\qquad V\mid2[C-f(a)-f(s-a)].
\]
The true resultant is nonzero outside \(O_D(1)\) heads provided \(P(C,s,q)\) is coprime to the irreducible quartic \(K_C\); its common roots are read from the plane intersection exactly as in the preceding proof. The exceptional heads cost \(Ln\), and the nonzero resultant leaves \(L\) candidate nonzero \(V\)'s for each other \(a\).

A fibre in \(h,b\) is absolutely integral by the cubic discriminant in the conic checkpoint. On it reduce \(P(G,s,q)\) to degree at most one in \(b\) over \(\mathbb Q(a,V)[h]\), using the true quadratic equation, and clear powers of \(3V\). At least one rational polynomial coefficient \(\Theta(a,V)\) is nonzero. Indeed the map \((G,s,q)\) on the irreducible level threefold is dominant. For an elementary check the Jacobian of \((C,G,s,q)\) in the four roots, up to sign and a nonzero constant, is
\[
 (a-c)(b-d)\big[(a+c)(3bd-\kappa)-(b+d)(3ac-\kappa)\big].
\]
The bracket does not vanish identically on the level: set \(b=d\), take a pair with \(f(a)-f(c)=C\) and \(a+c\ne0\), and vary \(b\). Neither separate gap vanishes identically. Irreducibility follows already from the primitive quadratic in \(b\) over \(\overline{\mathbb Q}[a,V,h]\); its discriminant has odd degree in \(h\) and the nonleading constant coefficient is not divisible by \(V\). Thus a nonzero projected polynomial cannot vanish on the generic \(a,V\)-fibre. All exceptional whole fibres are contained in the single bounded-degree curve \(\Theta(a,V)=0\), even if this coefficient is only a necessary test.

Any nonzero curve \(\Theta(a,V)=0\) catches at most \(Ln\) rows at this \(C\). Remove the inadmissible component \(V=0\) and any finitely many horizontal/vertical components. A fixed \(V\ne0\) is paid by fixing \(b\) and reading the other pair's nonzero binary score (its zero exceptional \(b\)'s are bounded by the quadratic); a fixed \(a\) has the known triple bound. Otherwise expose the **other true head** \(c\). Now \(V\mid\Theta(a,0)\) and \(V\mid C-f(a)+f(c)\). The resultant in \(a\) is nonzero except at boundedly many \(c\), since the first polynomial is a fixed nonzero polynomial. At an ordinary \(c\), the \(L\) possible nonzero \(V\)'s each give boundedly many \(a\) by \(\Theta(a,V)\) and at most two \(b\)'s by the exact chord quadratic. At an exceptional \(c\), each \(a\) gives boundedly many \(V\)'s, again followed by that quadratic. This proves the price of the entire exceptional locus, without \(L\) times a potentially large arbitrary fibre for each head. Off that locus Bézout costs \(O_D(1)\) per already certified \(a,V\). If the other boundary is the good one, exchange the two true positive slots and the two negative slots simultaneously: \((a,b;c,d)\mapsto(b,a;d,c)\) fixes \(C,s,q\) and takes \(G\) to \(C-G\). It is a count on the same true points, not a switch to an unrelated prime population.

### Consequences for the *actually assigned* native bank

Let \(\mathscr L\) be a fixed-dimensional rational monomial evaluation space of dimension \(m\) such that every nonzero member, after stripping factors, passes at least one boundary test. Then its proper rational spans contain at most \(Ln\) genuine rows per old box. The same determinant/prime accounting as before proves the fraction
\[
    W_{\rm hit}/W \ll LJ\{\,n/U+ P_{\rm bank}^{-1/m}\,\}
\]
for up to \(J\) independently fitted nonzero \(\mathscr L(\mathbb F_p)\) tests per old box and actual \(p\). Nonzero integral determinants, rather than the coefficient cost or a completed field measure, pay all these late choices. Different primes may use entirely different coefficients. For instance:

1. Every moment **cubic**, with arbitrary degree-\(d\) polynomial dependence on native \(G\) in each of its ten coefficients, has \(m=10(d+1)\). Even a fibre that is contained in a selected cubic cannot invalidate this conclusion.
2. All rational graphs in either direction with numerator and denominator bounded-degree in **both** the physical score \(G\) and the other moment are covered. For example \(A(G,s)+qB(G,s)\) has \(q\)-degree \(<2\), so a nonzero specialization cannot contain \(K_C\). More generally \(s\)-degree \(<4\) works regardless of the fixed \(q\)-degree; the degree may be large but is fixed before the asymptotic. Monomial dimension controls the late loss. These exact affine covers retain original weights and do not allow a separate rule per source and prime together.
3. A normalized exact surface carrying \(\gg Ln\) true rows must contain the entire critical quartic on **both** \(G=0\) and \(G=C\). In the quotient ring this means
\[
                 P\in (K_C,\ G(G-C)).
\]
Indeed modulo \(K_C\), evaluations at the two distinct constants vanish, so both monic factors divide. This is a concrete necessary condition on an unpaid projected carrier. It does not prove nonexistence: specializing then dividing by \(K_C\) is not legitimate if the whole \(P\) is not divisible by it. For instance the exact identity
\[
  G(G-C)+\lambda K_C=(a-c)(b-d)
   \big[12\lambda(a-d)(b-c)-(a^2+ac+c^2+\kappa)(b^2+bd+d^2+\kappa)\big]
\]
exhibits the two shared real divisors and what remains after cancellation; arbitrary \(\lambda\) is not a proof of many hits. Nor does testing a good polynomial *modulo \(p\)* in a space that includes unchecked bad rational specializations justify the same global span bound.

[Exact arithmetic check](../experiments/check_original_native_two_boundary_surfaces.js): 222 true target rows; 1,554 exact opposite-head-gap tests (1,329 nonzero boundary values), 1,110 actual fixed-fibre cubic identities, 666 three-dimensional surface congruences and 666 exact double-boundary decompositions. In the [independent support proof](https://github.com/Su-long-ai/math/blob/afda25ef546d5f150ffedcf29a9d648e18b6c59e/notes/support-native-opposite-gap-curve-and-exceptional-fibres.md) 96,088 physical rows and 7,200 fibre tests are documented. This improves the scope of a true positive upper. Neither a positive concentration supplier nor a nonprincipal signed lower above the honest physical diagonal follows.
