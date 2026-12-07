# Both original canonical phases lift on actual native empirical atoms

**Unrestricted scalar eighth moment OPEN.** This keeps the literal original \(H'\), canonical \(\mathcal A\), old exact \(C\), old \(t=G(E)-G(F)\), prime \(p\mid t\), and both actual shores. On a variant of the same superlinear co-bin stock as the [original canonical one-port lift](https://github.com/Su-long-ai/math/blob/80fefd31ed199babfddab2ed7fb29e947a8bbaa8/notes/support-old-canonical-superlinear-live-lifted-null.md), **both** actual labels have independent higher uniform digits on every retained empirical base atom of the native reference. The source and target scores are not equated at any higher digit. This permits simultaneous primitive additive and Mellin lifts on the original physical weights, but the lower still comes from the small true target support and is not a global sparse upper.

## 1. A particular rank-two criterion in the live original chart

Write \(E=(x,y;X,Y)\), \(F=(u,v;U,V)\),
\[
\begin{gathered}
 j=x-y,\quad r=X-Y,\quad k=u-v,\quad s=U-V,\qquad
 A=(x+y)/2,\ B=(X+Y)/2,\quad m=(u+v)/2,\ n=(U+V)/2,\\
 a=f(x)-f(y),\quad b=f(X)-f(Y),\quad C=a-b,\qquad f(z)=z^3+\kappa z .
\end{gathered}
\]
The \(n\) in the displayed formulas of this section is a midpoint coordinate, not alphabet cardinality. We work on the one exact \(C\)-hypersurface and restrict the primitive target to the old \(G(F)=a\bmod p\) bin only at the first digit. Put
\[
 D=A-B-m+n,\ L=A+B-m-n,\ \rho=j-r-k+s,\ \sigma=j+r-k-s,
 \quad d=D^2-\rho^2/4,\ \mathfrak b=DL-\rho\sigma/4 .
\]
The literal labels on this chart are
\[
 H'=C'\mathfrak b/d,\qquad
 C'=\bigl(f(x)+f(y)-f(X)-f(Y)\bigr)/2
       +n^3+(3s^2/4+\kappa)n-m^3-(3k^2/4+\kappa)m,
 \quad \mathcal A=C(j-r)ks(k-s)(jk-rs).
\]
Indeed the two actual denominator terms are \(D\pm\rho/2\), and the expression above follows on multiplying the [unchanged reciprocal bracket](https://github.com/Su-long-ai/math/blob/f59cf950aea4636799eb1462697af743e1e2e781/notes/support-full-raw-two-alternate-gram.md) by their product. The expression for \(C'\) is \(f(x)-f(X)+f(U)-f(u)\) because the two exact crossed levels agree, not because their first chord scores agree over the integers.

On the physical unit chart \(ksmn\ne0\bmod p\), the tangent map \((G,k,s)\) is étale: the two exact score equations are
\[
         12km^2=4G-k^3-4\kappa k,\qquad
         12sn^2=4(G-C)-s^3-4\kappa s .
\]
In coordinates \((k,s,m,n)\) the vector
\(\mathscr D=sn\partial_m+km\partial_n\) preserves \(k,s,C\) and reads a nonzero multiple of \(\partial_G\). In particular \(d\mathcal A(\mathscr D)=0\) and the differential of \(\mathcal A\) on fixed \(G\) never vanishes on its unit chart: \(ks(k-s)(jk-rs)\) is homogeneous degree four and Euler gives a unit on the radial \((k,s)\) direction. Thus
\[
 {\cal J}=d\bigl(d\mathscr D(C'\mathfrak b)-C'\mathfrak b\,\mathscr Dd\bigr)
              \not\equiv0\bmod p                                      \tag{1}
\]
is a sufficient condition for the original both labels to be defined and have independent differentials on the exact \(C\)-tangent. The obstruction here is specific to this chosen determinant test, not a classification of every possible rank defect.

## 2. Four honest orientations suffice off a bounded algebraic source exception

Reflect either of the two target chords or neither. These four *actual* signed views preserve the weights, the original \(p\mid t\), both directed target gaps and the original scalar \(\mathcal A\). In these coordinates they are precisely \((m,n)\mapsto (\pm m,\pm n)\). Reduce the polynomial \({\cal J}\), after multiplying by \(k^4s^4\), using the two displayed midpoint identities at \(G=a\bmod p\) to obtain
\[
 k^4s^4{\cal J}\ \equiv\ P_{00}(k,s)+mP_{10}(k,s)+nP_{01}(k,s)+mnP_{11}(k,s).
\]
All four orientations fail (1) if and only if all four \(P_{ij}\) vanish; the signed Walsh matrix is invertible when \(2mn\) is a unit. This uses the **same** target, not four independent copies of its allowed score digits.

Here is a bounded exact algebraic certificate for the required generic intersection. The polynomial \({\cal J}\) has total degree at most 10 and individual degrees in \(m,n\) at most 9. The latter follows because \(C'\mathfrak b\) has degree at most 5 in either variable; differentiating with respect to the other variable kills any term of degree 5 in the designated variable, and multiplication by \(sn\) or \(km\) cannot then exceed degree 5 in it. The remaining two denominator factors contribute at most 4. Replacing a pair of midpoint factors by \((4a-k^3-4\kappa k)/(12k)\) or \((4b-s^3-4\kappa s)/(12s)\) increases the total degree of the cleared monomial by \(8\) minus its number of unpaired midpoint factors. Hence the homogeneous degree bounds of \(P_{00},P_{10},P_{01},P_{11}\) are \(18,17,17,16\), respectively. At \(E=(3,1;5,2)\) modulo \(1009\), for \(\kappa=0\) and for \(\kappa=1\), their actual total degrees are \(17,17,17,15\) and the gcd of all four affine polynomials is \(1\), by the [exact gcd and lift-count regression](https://github.com/Su-long-ai/math/blob/b18c8eed220b05c2c4a93a576eb4a867072fd9b0/experiments/check_support_joint_old_canonical_native_lift.py). At least one of the two degree-17 odd polynomials attains its bound, so the homogenizations have no common line at infinity either. There is no pairwise gcd assumption.

For fixed degrees the condition of a common nonconstant homogeneous factor is Zariski closed: for each possible factor degree use the projective factor space, and the closed multiplication condition that each homogeneous polynomial belongs to the space of multiples of that factor (zero polynomials cause no exception). Project away the projective factor and take the finite union in degree. Thus the witness certifies a proper closed bad-source set in characteristic zero. A single integral polynomial in the four source coordinates, with denominators cleared, vanishes on this bad set and does so in every sufficiently large characteristic; for instance obtain it from the same projective elimination over \(\mathbb Z[1/6]\). For any fixed nonzero \(\kappa\) scale all raw coordinates over characteristic zero by \(\lambda\) with \(\lambda^2=\kappa\), so \(f_\kappa(\lambda z)=\lambda^3 f_1(z)\); denominator liveness and the derivative criterion are unchanged under the corresponding nonzero scaling. The proper closed condition for the fixed \(\kappa\) is rational in the original coordinates; choose its nonzero exceptional polynomial \(B_f(E)\) over the rationals and clear denominators. This does not ask for \(\lambda\bmod p\) to exist. By Bézout or bounded-degree plane elimination, outside this source exception the common \((k,s)\)-zero set has \(O_f(1)\) points; the two midpoint square equations give at most four target states over each on the unit gate.

The cut respects the positive original accounting. The true \(B_f(E)=0\) rows number \(O_f(N^3)\) for an \(N\)-element signed alphabet by Cartesian-grid polynomial zero counting; at a fixed \(C\) there are only \(O(LN^2)\) possible opposite rows. Thus their total paired weight is \(O(LN^5)\), absorbed under a fixed-power residual before any prime choice. For nonzero \(B_f(E)\), \(|B_f(E)|\ll_f M^{O_f(1)}\) and each true row fails at only \(O_f(1)\) primes in the superlinear \([P,2P]\) bank. This is an **early unary** prime-bank exclusion on both copies before symmetric Cauchy, just like the original signed-root injection, and not a degree estimate using late weak residue density. The characteristic, nonzero native scores, and \(j=\pm r\) gates are the original canonical ones. The old reciprocal ratio argument retains at least half the two-shore mass with \(\mathcal A\) a unit; this scalar is unchanged by any target signs. Then each remaining source has \(O_f(1)\) targets failing all four orientations in its literal native bin, using signed raw-root injection. Their total weight on the fixed dyad is \(O(L T_0/U)\), negligible relative to \(T_0/P\) for the near-level choice \(P=U/\Lambda\) with \(\Lambda\) dominating subpower losses. Averaging the four views gives one fixed global orientation with true remaining \(W\gg T_0/P\), not four choices depending on further target testing. The \(R=L_0U/P\) physical targets-per-source cap and previous repeat/nonzero-\(t\) pruning are unchanged.

## 3. Both additional primitive frequencies, and the exact empirical reference

At any actual retained base atom over \(p\), keep **all** original empirical base weights and older constant masks. Complete only the higher raw digits of the target on the actual exact \(C\) equation modulo \(p^h\); the target's own first score is fixed only modulo \(p\). Smooth Hensel coordinates \((H',\mathcal A,\mathrm{one\ free\ digit\ coordinate})\) from (1) give exactly \(p^{h-1}\) target lifts for each ordered pair of higher label lifts, out of the original \(p^{3(h-1)}\) C-lifts. This gives independent uniform digits in the individual cosets, for every retained empirical base atom. In particular, for any old additive \(e_p(\xi_0H')\) and any old tame character \(\chi_0\), the extended reference of
\[
 e_p(\xi_0H')\chi_0(\mathcal A)\,
 e_{p^h}(\alpha H')\,\psi(\mathcal A)                              \tag{2}
\]
is identically zero on that atom if either new character is nontrivial on its higher-digit coset; this includes \(\alpha\) additive primitive and \(\psi\) primitive wild. The old factors really are held fixed. The additive lift here means an **additional** character with actual \(H'\bmod p^h\) and old factor \(e_p(\xi_0H')\), rather than identifying the conductor-\(p\) additive type with the first digit of a coefficient of a primitive mod-\(p^h\) character. This formulation works with any prior base-measurable restrictions or CRT labels kept in the empirical weights.

A shared shallow witness \(X_0\gg W/R\) is available on this retained old canonical chart by the sparse above-complete calculation, with \(\xi_0\ne0\) and \(\chi_0\) nonquadratic **even**. For the latter restrict the shallow Mellin group to the quotient by \(\{\pm1\}\); the complete output law on \((H',\{\pm\mathcal A\})\) has the same \(O(1/p)\) joint \(\ell^2\) and \(O(1/p)\) individual atom bounds up to constants. Condition (1) is an algebraic open on the completed old product and discards at most \(O(p)\) raw base states for sources with the certified generic parity condition. Indeed the two midpoint square classes are independent in the geometric ((k,s)) function field by their simple poles at (k=0) and (s=0) (the old scores are units). Thus the whole old product is geometrically integral and the sign changes are its independent deck automorphisms. The four restrictions are conjugate, so an individual one cannot vanish identically if any is nonzero. Thus the completion still has \(\asymp p^2\) states. One can also use the original full completed old canonical chart as baseline for this shallow comparison. Removing the bounded forbidden tame characters and the one principal additive frequency costs \(O(R/p)\) of the actual second moment, the same sparse argument.

For every \(h\ge2\), before a new pair of frequencies is drawn, group each real source's **complex old target coefficients** by its two raised label states (full \(H'\bmod p^h\) and wild class of \(\mathcal A\)). There are at most \(R\) physical atoms. Let \(V\) denote the original source-weighted sum of their \(\ell^2\) norms. Without any cancellation assumption, \(V\ge X_0/\sqrt R\), because trivial new twists recover precisely \(X_0\). Haar on the composite two test groups gives per-source \(\ell^2\) exactly, and the trivial per-source \(L^\infty\le\sqrt R\,\ell^2\) implies \(L^1\ge\ell^2/\sqrt R\). Thus the original weighted mean of \(X\), formed by taking the absolute value **after** the true target sum, is at least \(X_0/R\). The two imprimitive axes have density at most \(2/p\) and \(X\le W\), so with \(R^2=o(p)\) the lower survives on both simultaneously primitive digits. In particular \(h=2\) already gives a primitive pair with exact empirical null and \(X\gg W/R^2\); a subpower fraction of pairs reach this order when \(R=M^{o(1)}\). The same argument also gives the corresponding one-wild near-level persistence for any \(h\ge2\), without a high moment if the narrow support is already available. It does not replace high moment envelopes on a broad old roster.

## 4. Much deeper, no extra fixed-support cut is required for the natural square-root scale

At any depth satisfying the [finite primitive wild Haar comparison](https://github.com/Su-long-ai/math/blob/5a945903ddd1f284badc2a538b14fa09d2e8bc3b/notes/support-cross-prime-exact-rational-wild-phase.md) through moment degree four, the true integral values \(I=|\mathcal A|\) see exact rational wild moments. Take any fixed earlier additive mode and any fixed **even** earlier tame mode, e.g. the same above-null \((\xi_0,\chi_0)\). For each new additive \(\alpha\) group the original true complex coefficients by exact \(I\). The wild second and fourth moments of that sum equal rational Haar's second and fourth moments; the latter is at most \(L\) times the square of the coefficient \(\ell^2\) by exact integer product divisor Cauchy. Average the per-source \(L^1\) lower from these moments over \(\alpha\bmod p^h\). In this additive average, two entries with equal exact \(I\) and equal full \(H'\bmod p^h\) have **identical old phases**, since \(\chi_0\) is even. Their coefficient squares are nonnegative, giving average \(\ell^2\)-square at least \(\sum_F w_F^2\) for the actual allowed target weights. The exact scalar decoder bounds the same \(\ell^2\)-square pointwise by \(L\sum_F w_F^2\). Hence the mean \(\ell^2\) is at least \(L^{-1/2}(\sum_Fw_F^2)^{1/2}\). No singleton representative is selected. On the original whole source-weighting the resulting mean amplitude is \(\gg W/(L\sqrt R)\); deleting imprimitive \(\alpha\) costs \(W/p\). The old target mask here is the selected positive chart and no additional signed edge decoration is assumed to be constant on equal \((H',I)\); with arbitrary such decorations the finite-support bound of §3 still applies.

This is a natural small-support comparison, not sharp geometric upper for integer targets. The joint submersion and common primitive frequency selection do not produce any lower beyond the actual finite-stock variance scale. The depth sufficient for exact rational moments can be far above polynomial modulus height; the order at the much shallower \(p^2\) is the separate §3 conclusion.
