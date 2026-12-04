# Four native orientations: exact two-score reduction at any prescribed primitive old character, with no wide-bin threshold

Let \(E=(x,y,u,v)\) be an actual old row with \(t=f(x)-f(y)-f(u)+f(v)\ne0\) and \(p\mid t\), as in [the two-native-reversal setup](original-two-native-reversal-hyperplane.md). There are two **internal** directions on each original row:
\[
 E_h=(x,y,u,v),\qquad E_v=(x,u,y,v).
\]
For either \(s=h,v\), let \(E_s^-\) reverse each of the two chords inside \(E_s\). The genuine levels are \(t,t,-t,-t\); the same old \(p\) divides **all four**. Write \(V_s,V_s^-\) for the actual complete four-face checkerboards on \((E_s,F_s)\), \((E_s^-,F_s^-)\), with each word using the **same** numerator/denominator convention as the original fixed orientation. No third cross-shore level (which might fail \(p\)-divisibility) is needed.

Put \(d_i=f(F_i)-f(E_i)\bmod p\), \(i=0,1,2,3\) in the original \(x,y,u,v\) order. Let \(W_s=V_s/V_s^-\). At the *measuring prime*, all the vertical unary factors of the two [exact reversal identities](original-two-native-reversal-hyperplane.md#1-exact-native-orientation-including-the-additive-part) are \(1\), not merely freely assigned gauges: on a row, if \(C=f(x)-f(u)\), then \((f(y)-f(v))/C=(C-t)/C=1\bmod p\). The same argument uses \(C=f(x)-f(y)\) on the transposed row. Thus, on the actual unit chart,
\[
 W_h={d_0 d_2\over d_1 d_3},\qquad W_v={d_0 d_1\over d_2 d_3},\qquad
 \boxed{\; W_hW_v=(d_0/d_3)^2,\quad W_h/W_v=(d_2/d_1)^2.\;}
 \tag{1}
\]
This uses all four full words including both horizontal and both vertical curvature/secant factors; it is not a claim that such factors are \(1\) in any individual word. Over the integers the unary factors are in general **not** \(1\); §2 below exploits the opposite fact.

### 1. Fully native old mixed pattern on the same small-prime stock, at all excesses

Take any prescribed old \(\chi\bmod p\) of order \(h>2\), including every primitive character when \(p>3\). For the real mixed word \(m_{\xi,\chi}=e_p(\xi H)\chi(V)\), choose *any* \(\xi_h,\xi_v\), both nonzero if desired. Test the product (or quotient) of
\[
 {m_{\xi_h,\chi}(E_h,F_h)\over m_{-\xi_h,\chi}(E_h^-,F_h^-)},
 \qquad
 {m_{\xi_v,\chi}(E_v,F_v)\over m_{-\xi_v,\chi}(E_v^-,F_v^-)} .
\]
The genuine old \(H^-=-H\) on **each** direction, so (1) evaluates the entire result as \(\chi^2(d_0/d_3)\) (respectively \(\chi^2(d_2/d_1)\)). Restoring earlier one-sided additive calibrations only supplies explicit unary phases, which can be removed; on rectangle holonomies they cancel. There is no averaging of either old frequency to prove (1).

The feature \(E\mapsto(f(x),f(v))\bmod p\) for the first word has multiplicity \(L=M^{o(1)}\): these two actual positive-sign scores are isolated up to bounded cubic-root multiplicity, and the other two roots have a known *nonzero exact sum* \(f(y)+f(u)=f(x)+f(v)-t\), with divisor-many representations on the original strict positive tail. For the second word use the two negative-sign roots \(u,y\) and the same argument. The two tensor factors \(\chi^2(z-w)\), \(\overline\chi^2(z'-w')\) have individual full-field spectral norm \(\sqrt p\) since \(\chi^2\) is nonprincipal. Pulling the tensor back by the true feature and accounting for the bounded set of natural chart masks gives operator norm
\[
                            O(L(p+n)). \tag{2}
\]
In detail, inside either row the vertical \(N,D\) on transposition interchange up to signs, and on reversal preserve their nonzero status. The internal same-gap obstruction is \(x-y-u+v=0\bmod p\) in both directions. Vertical head aliases are excluded by the actual distinct-score chart. On a crossing face any bad \(N,D\) or equality of a required gap, score or endpoint leaves \(Ln\) partners per fixed row in either direction: slice the nonzero fixed-chord bounded-degree plane polynomial on two true target endpoints, then recover the other pair from its nonzero exact complementary score. This includes the other native pairing because its two selected roots have opposite original signs. The reverse degree is the same, hence all four views can be kept on one set of edges by the operator Schur error \(O(Ln)\). Unrelated arbitrary pair masks are not free.

At old \(p,t\) use the original weights on the actual \(q,\Lambda\)-bin of \(b\) rows, not four independently sampled bins. On any bounded simple graph, prescribe arcs for the complete compound pattern, while testing any bounded function of all the auxiliary gap states, genuine single-vertex masks allowed. If \(h'=h/\gcd(2,h)\), the main fraction is the product of the arcs' fractions among the \(h'\)-th roots of unity. The normalized error is
\[
    O_G\!\left(L\log(2h')^{|G|}\,{(p+n)q\over b}\right).                  \tag{3}
\]
Indeed take the discrete Fourier series of each arc on the **image of \(\chi^2\)**. Its \(\ell^1\) norm is \(O(\log(2h'))\). In each nonconstant term choose one edge with nonprincipal character on those two score differences, condition on all other vertices, absorb the other old factors into the two unary weights, and use (2) against a table of rank at most \(q^2\) in their true one-key states. Null edges and intersecting raw slots cost \(O_G(Ln/b)\) by their real partner degrees. Both diagonal choices in (1) can be used on **different** graph edges. This is not independence of the two choices on the very same edge.

For \(p\asymp n^{1+\beta}, q\asymp n^\sigma, b\ge U n^{-\epsilon_1}/q, U\ge n^{1+\delta-o(1)}\), every fixed \(\delta>0\) permits \(\beta+2\sigma+\epsilon_1<\delta\) with slack. Therefore on the **same** positive auxiliary stock a positive fraction of true sixteen-root nongauge rectangles has the complete four-native compound holonomy bounded away from \(1\), for any prescribed primitive \(\chi\). For instance prescribe one edge in a small arc bounded away from \(1\) and the other three in arcs about \(1\), of fixed width for large \(p\); choose the signs of the rectangle exponents accordingly. At least one of the four legitimate old mixed orientations has genuinely nontrivial holonomy. The conclusion **cannot** be restated as a large signed *linear* coefficient in one nominated orientation: this is dispersion, not coherence. Nor do we charge independently reconstructed pads to the transposed rows. Equation (1) at a quadratic character alone degenerates to \(1\); for two native quadratic words separately on wide populations use the [hyperplane theorem](original-two-native-reversal-hyperplane.md). The [oriented three-cut result](https://github.com/Su-long-ai/math/blob/e7a2089516c4ccded0e853487326e3ae10cb004f/notes/support-oriented-three-recut-characters.md) also handles order two but uses a third shore-level which need not itself be divisible by \(p\).

A useful obstruction to simple recovery: if each of four unit-bounded original mode matrices can be approximated on its live bin by a bounded table of rank \(R_i\) with normalized Frobenius error \(o(1)\), their entrywise product with the prescribed conjugations has an approximation of rank \(\le\prod_iR_i\) and error \(o(1)\) by the triangle inequality (the natural holes were already paid). Comparing to (2) by trace duality forces \(\prod_iR_i\gg [b/(L(p+n))]^2\). This four-way exclusion is valid for fixed primitive \(\chi\) on divisor-compatible orientations at any excess; it does not nominate which single mode is hard.

### 2. Integer denominator support alone reads a complete target after one physical head

A separate genuinely arithmetic decoding statement holds **without** any native character, even far below the wide-bin range. On the original real all-private chart fix \(E\) and the actual first target root \(x_F\). To read \(F\) up to \(L\) choices it suffices to prescribe **a set of allowed primes for the reduced denominator alone** of the actual rational number \(\Gamma=V(E,F)/V(E^-,F^-)\), provided their product is \(\le M^{O(1)}\). Its numerator and all its valuations may remain totally unknown. The allowed set can depend on \(E,x_F,t\) and the original tags.

Here are all the integer factors. Write \(s_i=f(E_i), s'_i=f(F_i), A=s'_0-s_0,\ Y=s'_1-s_1,\ V'=s'_3-s_3,\ C=s_0-s_2,\ T=s'_0-s'_2=C+Y-V'\). Distinguish the vertical head difference \(T\) from the fixed scalar level \(t\). Then \(s'_2-s_2=A-Y+V'\). Put \(\rho=\Gamma\,C/(C-t)=a/b\) in lowest terms with \(b>0\). Identity (1) of the two-reversal note, **now over \(\mathbb Q\)**, says
\[
   a\,Y V'\,T=b\, A(A-Y+V')(T-t).
\]
Reducing modulo the actual nonzero integer \(T\) yields
\[
                    T\mid b\,t\,A(A+C).
 \tag{4}
\]
All right-hand factors other than \(b\) were known after the actual first root: \(A+C=s'_0-s_2\), nonzero by all-private score injection, and \(tA\ne0\). Every prime of \(b\) divides the prescribed support or \(C-t\), another fixed nonzero integer. Thus all prime factors of \(T\) divide an already determined integer of polynomial height. There are only \(L\) possible signed \(T\)'s of polynomial height on this prime support. Explicitly for every fixed \(\epsilon>0\), Rankin's bound at \(s=\epsilon\) gives \(H^\epsilon\prod_{\ell\mid N}(1-\ell^{-\epsilon})^{-1}=H^\epsilon M^{o(1)}\) for \(|N|,H\le M^{O(1)}\), since \(\omega(N)=o(\log M)\); take \(\epsilon\) arbitrarily small. Knowing \(T\) now fixes \(s'_2=s'_0-T\), reads its actual cubic root, and determines the *nonzero exact tail difference* \(s'_1-s'_3=T-t\). The latter has only divisor-many actual root-pair representations. This proves the claim, with no distribution conjecture on primes. An adaptive menu of \(J\) possible supports per exposed first root therefore admits at most \(LJn\) actual \(F\)'s for a whole reference \(E\).

This is a receiver for the literal rational quotient, not its residue at \(p\mid t\); reducing (4) at that old prime destroys the nonzero \(t\)-information. A fresh denominator prime may come entirely from the target's unary vertical. It must not be called a new prime in the gauge-free holonomy or a CRT mark supplied to a different decoder. The unresolved task is to force missing non-unary information or bound the original positive scalar count.

[Exact integer / prime checks](../experiments/original-four-native-recuts-and-denominator.js): 128 instances of the two native identities, 64 true integer denominator-support readings, and old \(p=30029\) four-edge values \((11700,1278;26555,23341)\) with holonomy \(28396\ne1\), all on original level \(t=-43992485\) and its actual negative.