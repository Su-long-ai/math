# Both directions of the four-recut GCD mask have bounded residue degree at inert fresh primes

Support only. In the [bilateral unary prime naming](https://github.com/Su-long-ai/math/blob/4900dffa23c71cca4e95def700369836a2b94d26/notes/original-bilateral-four-root-prime-gcd.md), one actual prime is named by each of the two true four-root rows. At fresh \(q\equiv2\bmod3\), its four literal tests, after explicitly paid exact exceptions, have bounded degree on **both sides of the field residue graph**. This lets an existing old-mode operator bound pass through the genuine selected **union** of marks at bounded loss. It does not convert those marks into a signed lower, and does not bound actual physical lifts per residue.

## 1. A bound for the orientation that recuts the unknown row

Keep the literal notation of the [forward residue decoder](support-native-recut-bilinear-residue-decoder.md). Here fix the untouched target \(F\) with gap–gap–score triple \((r,s,g)\), product \(P=rs\), and exact level \(t\). Everything in this section is over \(\mathbb F_q\), \(q>3,\ q\equiv2\bmod3\). Put \(C=2g-t\), and require \(rs(r-s)(r+s)Ct\ne0\) and all four actual test values \(h_i\ne0\). The variable physical source \(E=(x,y;u,v)\) has raw coordinates
\[
 \delta=x-y-u+v,\quad S_1=x-y+u-v,\quad S_2=x+y-u-v,\quad O=x+y+u+v .
\]
These are invertible linear coordinates. For the first two recuts, \(j_i=(S_i+\delta)/2,\ k_i=(S_i-\delta)/2,\ p_i=(S_i^2-\delta^2)/4\). Put \(b_i=g_i-g_{i+2}=2g_i-t\) and use the literal \(U_i=(r-j_i)(s-k_i), V_i=(r+k_i)(s+j_i)\); all declared gap, product-difference, phase, and denominator units stay live.

Adding the equations for forecasts \(i,i+2\), and writing \(A_i=h_i+h_{i+2}\), \(B_i=h_{i+2}-h_i\), gives the conics
\[
 (A_i+C)(S_i^2-\delta^2)/4
   +B_i(r+s)S_i/2+A_i(r-s)\delta/2+(A_i-C)P=0 .                  \tag{1}
\]
Individually the original tests give \(b_i=C-2h_i U_i/(P-p_i)\). The exact cubic in the four raw coordinates reads
\[
 16t=\delta(3O^2+\delta^2+3S_1^2+3S_2^2+16\kappa)+6OS_1S_2,
\]
and the two other signed moments are obtained by exchanging the roles of \(\delta\) and \(S_i\). In particular when \(\delta\ne0\),
\[
 16b_i-16t S_i/\delta=(\delta^2-S_i^2)(2S_i+6O S_{3-i}/\delta).     \tag{2}
\]
These are polynomial score identities evaluated on the same four physical roots.

We bound the reverse residue degree provided it is **not** the case that both ratios \(h_{i+2}/h_i\) (one for each index \(i=1,2\)) lie in \(\{r/s,s/r\}\). This extra rejection is a unary condition on the target residue and the common forecasts.

### Neither conic collapses for fixed \(\delta\)

In (1) the coefficient in \(S_i\) is genuinely quadratic if \(A_i+C\ne0\), and otherwise linear if \(B_i\ne0\). When these are both noncollapsed, a fixed \(\delta\) leaves bounded \(S_1,S_2\), hence bounded \(O\) by the cubic-level equation. If \(\delta=0\), use \(t\ne0\), which forces \(S_1S_2\ne0\) and still makes the equation determine \(O\).

If a positive-dimensional algebraic component in the live chart remains, choose a place of its function field where \(\delta\) has a pole. For each quadratic conic (1), \(S_i/\delta\to a_i=\pm1\). Set \(\nu_i=\lim(S_i-a_i\delta)\); it is finite by (1), and comparison of the first lower order gives
\[
 \nu_i=-[B_i(r+s)+a_i A_i(r-s)]/(A_i+C).
\]
The gap product \(p_i\) grows at the same order as \(\delta\) unless \(\nu_i=0\), in which case it is bounded (subtract this leading expansion in the quadratic equation). The vanishing \(\nu_i=0\) is precisely one of the two signed alternatives \(h_{i+2}/h_i=r/s\) or \(s/r\). For a linear conic, \(S_i=a_i\delta+\nu_i\) with \(a_i,\nu_i\in\mathbb F_q^\times\) because \(A_i=-C\), \(B_i\ne0\), \(P,r-s,C\ne0\). Then \(p_i\) grows at order \(\delta^2\) unless \(a_i=\pm1\), when it grows at order \(\delta\). Thus at least one \(p_i\) grows.

The level bounds \(O/\delta\) (if \(O\) had a larger pole, \(3\delta O^2\) would be the unique leading term). Write \(c=\lim O/\delta\). Whenever \(p_i\) grows, \(b_i=C-2h_iU_i/(P-p_i)\) is bounded, and (2) gives \(2a_i+6c a_{3-i}=0\). The leading exact level gives
\[
                  3c^2+1+3a_1^2+3a_2^2+6c a_1 a_2=0.
\]
If both \(p_i\) grow this forces \(a_1^2=a_2^2=-1/3\), impossible for a quadratic slope \(\pm1\) or for linear slopes in the base field, where \(-3\) is nonsquare. If only one grows, the other slope is \(\pm1\) (quadratic conic), and the growing slope is forced to have square \(-3\), equally impossible. Hence no such component exists.

### One or two conics collapse

A collapse requires \(A_i=-C,\ B_i=0\), so both forecasts for that index equal \(-C/2\). The remaining constant equation in (1) fixes \(\delta=-4P/(r-s)\ne0\).

If only one collapses, the other \(S_j\) is one of at most two **field elements**. A positive-dimensional branch for this fixed actual field value must have a pole in the free \(S_i\). Its \(p_i\) grows quadratically and \(b_i\) is bounded, so (2) requires \(S_j\ne0\) and \(O/S_i\to-\delta/(3S_j)\). The \(S_i^2\) term in the exact level then gives \(\delta(1+\delta^2/(3S_j^2))=0\), impossible over this field for \(S_j\). We are not making this assertion for the at most two geometric values not in the measured field.

If both collapse, individually
\[
 b_i=-C(r+s)S_i/[2(P-p_i)]
\]
by the same fixed value of \(\delta\). Solving (2) gives \(O S_2=L(S_1)\), \(O S_1=L(S_2)\) for the same rational function \(L\), whose leading term at a pole of its argument is \(-\delta S_i/3\). Thus \(S_1 L(S_1)=S_2 L(S_2)\). Any positive-dimensional component must have a pole in at least one \(S_i\), and this equation forces poles in both with ratio tending to \(\pm1\), and bounded \(O\) with \(O\to-\delta/[3(S_2/S_1)]\). The leading \(S_1^2\) term at level is then \(4\delta\ne0\), contradiction.

All systems have bounded algebraic degree in fixed dimension; excluding dead components, Bézout bounds these zero-dimensional fibres uniformly. The forward decoder thus has bounded reverse degree as well.

## 2. The extra target rejection costs only \(Ln^5\) on original exact stock

The exact exclusions \(C(r-s)(r+s)=0\) concern only \(F\) and cost \(O(n^3)\) physical target rows (nonzero fixed-degree polynomial conditions); each has \(Ln^2\) exact-level partners by the binary divisor bound. Likewise pay exceptional complete source rows, including actual \(\delta=0\), as in the forward note. For the double-ratio exclusion, fix the actual good \(F\) and choose one of the four pairs of possibilities \(\eta_i\in\{r/s,s/r\}\). Use the original true rational observations; imposing \(h_{i+2}/h_i=\eta_i\) gives
\[
             b_i=C\,(\eta_i V_i-U_i)/(\eta_i V_i+U_i).
\]
The denominator is nonzero on these actual live rows (otherwise the numerator, under the assumption \(C\ne0\), cannot vanish). At fixed \(\delta\ne0\) this is a rational function of \(S_i\) bounded at \(S_i=\infty\), since \(\eta_i\ne-1\) by \(r+s\ne0\). Equation (2) gives
\[
 O S_2=L_1(S_1),\quad O S_1=L_2(S_2),\qquad L_i(Z)\sim-\delta Z/3 .
\]
As in the two-collapse argument, \(S_1 L_1(S_1)=S_2 L_2(S_2)\) would at any nonconstant branch at fixed \(\delta\) force poles of both \(S_i\), their ratio \(\pm1\), and the impossible leading \(4\delta\) in the level. The fixed-\(\delta\) fibres are therefore finite and the actual \(E\)'s belong to a bounded-degree set of dimension at most one for this \(F\) in the four raw coordinates. Choose a nonconstant raw coordinate on each curve component and intersect with the \(n\) allowed physical values: \(O(n)\) rows per \(F\), hence \(O(n^5)\) total. No integer-height estimate for a positive-genus curve is invoked.

For each surviving exact pair at least one index has neither ratio identity over \(\mathbb Q\). Exclude primes dividing the actual nonzero numerators of those two differences and the genuinely nonzero forward and target masks. Each pair loses only divisor-many primes (\(O_{C',\sigma}(1)\) when \(M\le n^{C'}\), \(q\asymp n^\sigma\)). The ordinary random four-forecast supply of the bilateral note is unchanged in order: the bank of fresh primes \(q\equiv2\bmod3\) has a fixed proportion of all the primes at that scale, and conditioning on the four hits still permits the same independent long-progression legal choice. These extra exclusions are polynomial-height exact checks, not an independent probability postulate for actual recuts.

## 3. Exact Cartesian mask at the same original old character/operator

Fix the common forecast integers and the genuine bilateral row name lists \(\mathcal P(R)\), with size at most \(D=O_{C',\sigma}(1)\). For a prime \(q\) keep only live field rows and the forward determinant/nonproportionality (unary on source residue) and reverse conditions (unary on target residue). Conditional on both unary name lists containing \(q\), the actual mark is precisely the bounded-degree graph on full raw \(q\)-residues given by the four literal field labels. Thus it is a union of true Cartesian rectangles of the original rows, with bounded degree in both residue indices. Both assertions important here: the graph predicates depend only on residues, and both directions have bounded degree. The original exact paid exclusions were used when proving positive supply; one need not impose a new pair-dependent discard on the Cartesian analytic mask.

For any **uniform** old-mode bound
\[
  \|\langle a,K_\omega b\rangle\|_{L^u_\omega}\le\Lambda \|a\|_2\|b\|_2,\qquad u\ge1,
\]
for arbitrary static row and column vectors \(a,b\) on the stated complete true chart, the same bound with a constant factor holds on the full mark union, with the same old \(\omega\) and physical weights. To see this for the union rather than multiplicities, expand its indicator by inclusion–exclusion over nonempty prime sets \(I\) with \(|I|\le D\). For each \(I\) restrict each row separately to \(I\subseteq\mathcal P(R)\), and partition by its joint tuple of residues modulo the primes in \(I\). The graph for the intersection has row and column degrees at most a fixed constant to the power \(|I|\). Cauchy–Schwarz on this graph and Minkowski in the unchanged old mode give an upper \(\ll_D\Lambda\|a_I\|_2\|b_I\|_2\). Summing over \(I\) costs only a further \(2^D\), since each actual row lies in that many subsets of its own name list. The argument also handles the raw marked multiplicity by using singleton \(I\)'s only. It **does not** cover an arbitrary additional edge mask or promise that an existing norm estimate has the stated static-vector form. It transfers such an upper; it supplies no matching old-frequency lower.

[Regression](../experiments/check_support_bilateral_inert_recut_decoder.js) exhausts the exact reverse residue system in an already verified physical integer fixture and in finite-field cases with one and both conics collapsed. No actual completion or main scalar bound is inferred.

## 4. Any fresh prime after unary nonisotropy tests (no inert restriction)

The inert bank above is a convenient way to guarantee the few needed nonisotropy conditions at once. It is not essential. For any \(q>3\), retain the same unary source and target masks, and impose these extra unary tests on the target and the four forecast residues:

1. For each linear conic (1), i.e. \(A_i+C=0,\ B_i\ne0\), let \(a_i=-A_i(r-s)/[B_i(r+s)]\). Require both \(a_i^2+3\ne0\) and \(3a_i^2+1\ne0\).
2. If exactly one conic collapses, pin \(\delta=-4P/(r-s)\) and require that the other conic polynomial in its \(S_j\) share no geometric root with \(3S_j^2+\delta^2\). This is a usual one-variable resultant, with its true linear or quadratic degree.

The no-collapse pole proof now works verbatim: a quadratic-conic slope is \(\pm1\), and the only failures for a linear slope are precisely its excluded squares. The one-collapse proof likewise only needed the resultant assertion for the allowed fixed \(S_j\); the double collapse does not use nonsquareness. Thus forward and reverse residue degree, and the exact union-mask transfer, are unchanged for all primes satisfying these **field** masks.

For the positive supplier, evaluate all coefficients at the true exact rational \(h_i(E,F)\) before choosing forecasts. Preserve the exact zero/nonzero status of \(A_i+C\) and \(B_i\) by excluding prime divisors of the nonzero numerators and denominators. A resulting exact linear-conic \(a_i\) is rational, so its two required numerators are nonzero by the real sign. In exactly one exact collapse, \(\delta\) is a fixed nonzero rational as above, and the noncollapsed conic has the true rational \(S_j\) as a root. It cannot share a root with the irreducible quadratic \(3X^2+\delta^2\): otherwise that quadratic would divide the nonzero degree-\(\le2\) polynomial with a rational root. This makes the claimed resultant nonzero. All these certificates have polynomial height, so delete only divisor-many candidate primes on the actual pair. Whenever the forecast hits there, its modular parameters equal the literal exact ones and thus pass the indicated field tests. The independent-forecast positive averaging and the static Cartesian decomposition are unchanged. In particular one can use any fixed positive-density prime progression instead of the inert progression.

The expanded regression includes one collapse and a linear-conic case at the split prime 13, explicitly verifying the nonisotropy conditions there. These refinements do not add any old-mode signed lower.