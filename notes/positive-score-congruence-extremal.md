# Positive periodic filters for large scalar congruences

The real Fejér argument in [the affine extremal reduction](extremal-affine-long-primitive-reduction.md#4-true-scalar-bands-and-nearby-signed-scores-with-a-moving-center) has an exact finite cyclic counterpart. It handles physically dispersed levels on a common arithmetic progression. It is a mixed estimate or an extremal removal, not an unconditioned theorem for the arbitrary partner energy.

Fix a primitive integer cubic \(P\) of polynomial height, \(A\subset[1,M]\), and write \(T=T(P,A)\), \(F(\alpha)=\sum_{x\in A}e(\alpha P(x))\). Given an exact original collision with original signs \(\varepsilon_i=\pm1\), consider a fixed extra integer linear score form \(L=\sum_i\varepsilon_i c_i P(x_i)\). Require \(L\equiv b\bmod q\), with \(b,q,\mathbf c\) specified before choosing the tuple. Coefficients need not be small, and the modulus is of polynomial height. Let
\[
 K=\min_{c\ne d\ {\rm among\ the\ coefficients}}\frac{q}{\gcd(q,c-d)}
\]
if not all the \(c_i\)'s agree. A quotient equal to 1 may prevent any useful bound; in particular the detector is meaningless if all coefficients are congruent modulo \(q\).

Average the exact auxiliary exponential over the nonnegative uniform measure on \(\{0,1/q,\ldots,(q-1)/q\}\). As in (7) of the linked note, the exact result is a nonnegative count, and taking absolute values drops its center \(b\). Unless one coefficient has multiplicity seven, the \(6+2\) convex decomposition bounds it by a convex combination of
\[
 \frac1q\sum_{j\bmod q}\int |F(\alpha)|^6
             |F(\alpha+(d-c)j/q)|^2\,d\alpha ,\qquad c\ne d.
\]
Expansion in the actual chord score \(t\) shows exactly the original collision count with one chord satisfying \(q/\gcd(q,d-c)\mid t\). If a coefficient does have multiplicity seven, subtract its multiple of the balance equation: the congruence is instead one actual root's \(P\)-value in a specified class modulo \(q/\gcd(q,c-d)\) (or impossible). All-equal coefficients are just the original balance and are not treated.

For a nonzero-score chord group with fixed modulus \(g=q/\gcd(q,d-c)\), the [coarse root lemma](extremal-affine-long-primitive-reduction.md#3-all-shared-vertical-divisors-including-critical-primes) gives \(3^{\omega(g)}\) cells of pitch \(Q(g)=\prod_{p^e\parallel g}p^{\lceil e/3\rceil}\). At polynomial height, the localized cubic eighth moment in a cell of actual size \(s\) is \(O_\eta(M^\eta (1+M/Q(g))s^4)\). Minkowski inside each exact value residue and across residues bounds the fourth power of the \(L^4\) norm of the allowed chord phase by \(O(M^\eta n^4(1+M/Q(g)))\); the zero-score chords cost \(O(M^\eta n^5)\) independently. The one-root case uses the \(L^8\) version with the same budget. Therefore by Hölder and Young the congruence can be removed at target scale whenever every relevant effective pitch \(Q(g)\gtrsim M/n\), e.g. \(K\gtrsim (M/n)^3\), or \(K\gtrsim M/n\) when \(q\) is squarefree. This is a **mixed** target absorption, not an absolute upper bound for the marked count by itself.

For an affine-family maximizing input, replace the localized bound by the strict relative height gain. Then any such fixed additional congruence with \(K\ge M^\kappa\) costs \(o(T)\) for fixed positive \(\kappa\) (and polynomial-height \(q\)). In particular a common exact four-root level cannot carry substantial mass in any one specified residue class of any such modulus, even if its values have large physical separation. This includes a fixed arithmetic progression, but not a polynomial number of classes chosen adaptively per tuple, or a sum over large divisors of the subtotal itself. See [the direct absolute score progression mean](fixed-score-progression-square-mean.md) for a different, nonabsorptive statement.
