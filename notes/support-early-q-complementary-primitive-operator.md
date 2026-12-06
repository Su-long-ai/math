# Primitive mixed operator on the true complementary early-Q calibration

**Unrestricted \(E_8\) OPEN.** This companion to [the early-Q residue involution](https://github.com/Su-long-ai/math/blob/a3a8e283343922df83afe1351e707b6df3d5648f/notes/support-early-q-complementary-involution.md) uses the two literal integers \(K_{t_i}\) of the same calibration, with their true valuation-one holes. It gives a sharp prime-power upper on actual complementary label rectangles, not a signed lower or an upper for arbitrary later pair masks.

## 1. The two physical digits have a rigid sum/difference linearization

At a specified old complementary prime \(p\mid Q\), fix the real level \(s\), source residue \(X=N_E/s\bmod p\), and its actual partner \(Y=\tau_p(X)=N_F/s\bmod p\). Assume the ordinary complement chart: \(p\nmid s\), \(X,Y\ne0,\pm1\), \(X\ne Y\), and the distinct simple \(t_i\) are nonbranch addition abscissae of the two sign choices. The exact integer on a pair is
\[
 K_{t_i}(s,x,y)=s^2(x-y)^2t_i^2-2s(x+y)(xy-s^2)t_i+(xy+s^2)^2,
 \qquad x=N_E,\ y=N_F .
\]
Pick representatives \(x_0,y_0\) for the two prescribed residues and write \(x=x_0+p r,\ y=y_0+p u\). The literal normalized \(q_i(r,u)=K_{t_i}(s,x_0+p r,y_0+p u)/p\) is an integral polynomial, and its reduction is affine. Its linear coefficient matrix is invertible, and after invertible separate affine reparametrizations on the two axes these leading forms are \(c_1(r+u)\) and \(c_2(r-u)\), with \(c_i\ne0\).

Here is the physical reason, rather than just a generic Jacobian assertion. Work on the common étale ordinate chart for \(P_X,P_Y\) and the nonbranch sums/differences \(A=P_X+P_Y,\ B=P_X-P_Y\), exchanging the labels \(A,B\) or the point signs when required. The maps of invariant differentials associated to addition/subtraction have columns \((1,1)\) and \((1,-1)\). Converting to abscissae rescales both variables separately and rescales each output by a nonzero unit. Moreover
\[
 K_{t_i}=s^4(X-Y)^2(t_i-x(A))(t_i-x(B))
\]
on the exact algebraic ordinate chart for the rational abscissae, by the two-addition formula. At the selected complementary reductions, differentiating a vanishing factor multiplies by the other nonzero factor and by \(s^4(X-Y)^2\); the conversion from the integer \(x,y\) to \(X,Y\) is also a unit. The two normalized \(q_i\) thus have exactly the asserted slopes with a unique common affine zero. The two signed lifts used in this verification describe actual abscissae; no independent ghost lower row is introduced. Polynomial terms of degree at least two have coefficients divisible by \(p\) in these physical top-digit variables. The chart \(v_p(K_{t_1})=v_p(K_{t_2})=1\) is exactly \(q_1q_2\) unit.

One receiver follows immediately. If the translated upper digit \(r\ne0\bmod p\), then the actual reduced ratio \(q_1/q_2=(c_1/c_2)(r+u)/(r-u)\) reads the **second true target abscissa digit**, on the live chart. The exceptional \(r=0\) is unary once the actual early \(Q\) and the upper four roots are read, by the residue involution. This gate can already be imposed in the genuine positive CRT extraction, before fixing \(t_1,t_2\): for a fixed physical complementary pair and prime, the simple lifts of \(t_i\) make the two \(q_i\bmod p\) independent uniform digits. Conditional on valuation-one they are independently uniform units. Each shifted-zero gate \(r=0\) or \(u=0\) is a nontrivial linear relation with both coefficients nonzero between those two unit digits, costing at most \(1/(p-1)\). With the same finite \(Q\)-length and disjoint private banks, the original CRT average loses only \(1-o(1)\) through both unary gates. This proves a supplied **gate**, not a supplied menu of ratio values on the resulting pairs.

## 2. Complete literal prime and prime-power bounds

Write, on the complete top-digit chart modulo \(p^m\),
\[
 B(r,u)=e_{p^m}(\xi_1 q_1(r,u)+\xi_2 q_2(r,u))\,
              \chi_1(q_1(r,u))\chi_2(q_2(r,u)),
\]
where both characters, including a principal one, are set to zero at nonunits. All additive frequencies are allowed. At \(m=1\), if at least one multiplicative character is nonprincipal, then \(\|B\|\ll\sqrt p\) in counting measure. Indeed the additive factor is unary on each axis. Apart from the \(r=0,u=0\) row and column (cost \(O(\sqrt p)\)), put \(\lambda=u/r\). After unary factors this is a multiplicative convolution in \(\lambda\); each Mellin coefficient is a complete sum of characters at the two distinct nonzero linear branch sites. A nonprincipal character at its own private site cannot be canceled by the other site or by the Mellin factor at zero. The usual one-variable Weil bound is uniform in character orders; removing the finite principal holes does not change the result.

For every \(m\ge2\) the bound is \(\|B\|\ll p^{m/2}\) in either of these regimes:
1. Exactly one of \(\chi_1,\chi_2\) is primitive (the other may be any imprimitive character).
2. \(p\equiv3\bmod4\), both are primitive and their leading logarithmic coefficients are nonzero opposites, i.e. \(\chi_1(1+p^{m-1}z)=e_p(\lambda z)\), \(\chi_2(1+p^{m-1}z)=e_p(-\lambda z)\). In particular this is the original literal quotient \(K_{t_1}/K_{t_2}\) evaluated on its two valuation-one units, not a quotient of substituted phase coordinates.

For the proof, use the true shifted/scaled charts with affine reductions \(q_1\equiv r+u,\ q_2\equiv r-u\bmod p\); rescaling either \(q_i\) by a fixed unit changes only constants and the arbitrary additive coefficients, not its leading logarithmic character. Compare two rows \(r,r'\) with \(h=v_p(r-r')\le m-2\); write the normalized difference as a unit \(\omega=(r-r')/p^h\). Complete the column shift by \(u\mapsto u+p^{m-1-h}v\). The additive row-ratio exponent has \(u\)-derivative divisible by \(p(r-r')\) (its affine slopes are independent of the row). A nonprimitive character is trivial on the resulting last-digit unit. For an active character, the linear coefficient of \(v\) in the top digit of the unit row-ratio is the normalized logarithmic derivative difference. In regime 1 it is, up to units, just \(\beta\omega/((r+u)(r'+u))\) or its minus-port counterpart, everywhere nonzero on the joint live chart. In regime 2 it is, up to units,
\[
 \frac{2\lambda\omega(rr'+u^2)}
      {(r+u)(r'+u)(r-u)(r'-u)}.
\]
These identities are valid also when \(r\equiv r'\bmod p\): factor the actual integral \(r-r'\) before reducing. The omitted second column-shift terms are divisible by \(p^m\), since \(h+2(m-1-h)\ge m\). The shift preserves all native unit holes. In regime 2 split the rows first by the Legendre sign of the translated first residue \(r\bmod p\), with zero a third class. Each same-class \(rr'\) is a nonzero square or both rows have residue zero. Then \(rr'+u^2\ne0\) on the unit chart since \(-1\) is nonsquare (and \(u\ne0\) in the zero class). Thus exact additive completion in \(v\) eliminates every Gram entry off the blocks \(r\bmod p^{m-1}\) in each allowed class.

In a block vary the top digit of \(r\) only. Its Gram is circulant: the relative phase for a row increment \(p^{m-1}z\) is \(e_p(z F(u_0))\) with \(u_0=u\bmod p\), and the coefficient \(F\) is an additive constant plus \(\beta/(r+u_0)\) or \(\beta/(r-u_0)\) in regime 1, and plus \(\lambda[(r+u_0)^{-1}-(r-u_0)^{-1}]\) in regime 2. Each allowed value has at most one or two \(u_0\) preimages respectively, including \(r=0\) (its reciprocal form is still nonconstant on \(u_0\ne0\)). Because each \(u_0\) has \(p^{m-1}\) lifts, the block eigenvalues are bounded by \(p^m\) or \(2p^m\), by Fourier on the \(p\) top-row digits. The three row classes in regime 2 give at most an additional \(\sqrt3\) in the full operator norm. This proof uses the actual complete prime-power lifts, not formal truncation of the phase beyond its legitimate precision.

## 3. The original weights attached to this bound

On the genuine early-Q re-run, at each \((s,Q)\) use the original complementary coarse rectangles \(c\to\tau_Q c\). For the chosen active modes and fixed precision \(m\), tensor §2 on each rectangle; its two physical marginals are the histograms of the **actual \(N\)'s modulo \(Q^{m+1}\)** in that original label (the coarsest digit is already fixed). This gives
\[
 \left|\text{actual mixed sum at }(s,Q)\right|
 \ \ll\ C^{\omega(Q)} Q^{m/2}
 \left(\sum_c\|H_c\|_2^2\right)^{1/2}
 \left(\sum_c\|J_c\|_2^2\right)^{1/2},
\]
by Cauchy over the real permutation \(\tau_Q\). Arbitrary original complex unary weights are allowed. The native \(v_p(K_{t_i})=1\) requirements at all factors of the real \(Q\) are already encoded by the unit zeros; they are not arbitrary deletions. In the two-primitive regime at depth \(m\ge2\), this applies on \(p\equiv3\bmod4\) factors, which can be selected as a fixed progression before the early CRT supplier; it does not assert a transfer of that upper to already chosen split factors. The same proof permits different fixed precisions factor by factor.

This upper has no arbitrary private-\(R_1,R_2\) pair mask built in, no same-Schatten positive lower above the exact conditional law, and no independently established fine \(Q^{m+1}\) atom bound on this stock. For example repeated abscissa phases inside a coarse rectangle can dominate the physical histogram norm even when the preceding point-line receiver is injective. Those are the remaining scope gates, not harmless normalization changes.

[Remote regression](https://github.com/Su-long-ai/math/blob/c683ece65d10f6852efda66856f71c3da9cad674/experiments/support-early-q-complementary-involution.js) uses the genuine \(Q=19\cdot31\) integer-arm example; it checks 1,322 true affine entries, 144 first-digit Mellin modes, and for the exact physical polynomials up to \(p^3\) checks 112 vanishing off-block Grams, 48 top-block Fourier identities, and 3,768 spectral-fibre counts across the single-primitive and primitive-ratio modes.


## 4. The complete local conditional null itself occurs on actual private-marked pairs

The two positive integer arms in the [early-Q fixture](https://github.com/Su-long-ai/math/blob/a3a8e283343922df83afe1351e707b6df3d5648f/notes/support-early-q-complementary-involution.md#3-the-absent-pointwise-comparison-can-fail-on-real-physical-roots) have the genuinely constant exact level \(4097\). On their parameter residues \(t_E=113,\ t_F=187\), the derivatives of their actual physical curvature polynomials \(N(t)\) modulo \(19,31\) are respectively \((5,11)\) and \((17,24)\). These units can be checked by \((N(t+p)-N(t))/p\bmod p\). Thus, fixing the old complementary classes of the arm parameters modulo these primes, their true \(N\) top digits can be independently prescribed **at every finite depth** by Hensel. At the disjoint private primes keep the physical arm parameters fixed modulo \(p^2\), and apply integer CRT to both requirements. Each resulting row remains on the same integer level and keeps the same actual private valuations on every cross pair. Choosing large representatives in the same progressions avoids all unintended cross-root coincidences. No pseudo finite-field rows are needed.

Choose one physical row per top-digit vector in each arm. Their cross product has uniform top digits in the same coarse \(Q\)-complementary labels. The map \((r,u)\mapsto(q_1(r,u),q_2(r,u))\) is the invertible affine map modulo \(p\) from §1 and has unit Jacobian at every point at every higher step, hence is a permutation on the entire two-dimensional \(p^m\)-ring. The true \(v_p(K_i)=1\) filter therefore leaves **independent uniform units** as the local conditional law at each chosen tested precision. In particular every unshifted nonprincipal pure such word is exactly zero, and the full mixed word has its ordinary product-of-Gauss-sums value under this genuine set of physical rows. This assertion does not impose the optional additional shifted-zero exclusions from §1; imposing them changes the local conditional law as well. The construction verifies the absence of a purely local forced surplus, not the impossibility of a surplus under true \(E_8\) excess.

[Exact full-null regression](https://github.com/Su-long-ai/math/blob/732d3360d9f2e59e481cd8f1f037e4a661c09817/experiments/support-early-q-complementary-involution.js) builds 722 actual rows at the exact level, retaining the physical priors on all other primes, and checks all 130,321 depth-two output states at \(p=19\) occur exactly once. The actual valuation-one filter leaves 116,964 unit pairs, whose literal quadratic quotient has total zero.


## 5. The primitive product on the same true chart

If both leading logarithmic coefficients are the **same** nonzero \(\lambda\), impose the two additional unary exclusions \(r,u\ne0\bmod p\) in the shifted coordinates. As shown in §1, these can be part of the same original CRT extraction with negligible cost before fixing the global calibrations. Then the literal product mode \(\chi(K_{t_1}K_{t_2}/p^2)\), with arbitrary additional additive frequencies and possible imprimitive decorations, also has \(O(p^{m/2})\) norm for all \(m\ge2\), now at **both** split and inert primes.

In the row-ratio computation of §2 the only change is the derivative numerator \(2\lambda u(r+r')\), up to an irrelevant sign, instead of \(2\lambda(rr'+u^2)\). Split nonzero \(r\bmod p\) into two fixed transversals of the sign involution \(r\mapsto-r\). Within either class this numerator never vanishes, since \(u\ne0\) already. The last-digit frequency is a constant plus \(2\lambda r/(r^2-u_0^2)\), whose fibres have size at most two since the separate unary gate gives \(r\ne0\). This proves the same block bound and tensorization as before. The primality and shift-zero qualifications apply to the **literal** phase supports, not merely to a synthetic matrix.

[Additional physical regression](https://github.com/Su-long-ai/math/blob/2fcb17a4c55ae8dfe781c93e771bdd3544e0997b/experiments/support-early-q-complementary-involution.js) checks 100 product-mode Gram identities across split and inert examples, with the shifted zero masks and both actual Abel derivative coefficients.
