# True mixed six-root packets in the 3+3 ordinary / short-chord sector

**A restricted arithmetic deletion.** In the [literal 3+3 ordinary sector](support-projected-literal-subtotal-menu.md), the six roots can be charged without requiring the complementary short chord to lie in the same packet. In particular a physical short-span six-root block always pays at the projected fourth scale. The arithmetic does not provide a packet cover for arbitrary \(A\).

Write the fixed depressed cubic as \(f(X)=X^3+\kappa X\); for a general fixed integral cubic use its fixed affine normalization, adjusting height and window constants. Work at one macro \(X\asymp M\) with all roots positive, where \(f'\asymp M^2\); the fixed affine normalization may equally give roots all of negative sign, with the same estimates. In a true eight-distinct equality, suppose the two selected triples have equal ordinary sums and their six roots are drawn from a supplied packet \(B\) of \(m\) actual roots in one interval of length \(H\). The complementary roots can range anywhere in the original macro set \(A\). Their signed raw gap is \(d\), with \(0<|d|\le J\).

## 1. Pay fixed d, including the null norm

Pin two roots from each triple. The two unexposed triple roots then differ by a fixed \(g\ne0\), because the literal ordinary sums of the triples agree and actual cross repeats are excluded. Let \(Z\) be their sum and \(Y\) the sum of the complementary two roots. If \(C\) is the signed cube-plus-linear score of the four exposed roots, then
\[
 g Z^2+dY^2
  =-\big(4C+g(g^2+4\kappa)+d(d^2+4\kappa)\big)/3.             \tag{1}
\]
Here both gaps carry their original signs. This follows from
\(4[f(u)-f(v)]=(u-v)(3(u+v)^2+(u-v)^2+4\kappa)\).

For nonzero right side, the [uniform binary quadratic norm fibre](support-native-exact-pitch-direction-cuts.md#1-uniform-divisor-fibre-for-the-nonzero-quadratic-norm) gives \(M^\varepsilon\) lifts, with all heights polynomial in \(M\). If the right side is zero, the exposed four satisfy a nonzero cubic in any one of the four roots with the other three fixed: e.g. for a minus root \(e\), its coefficient of \(e^3\) is \(-4+1=-3\), since \(C\) has the negative cubic and \(g\) has coefficient \(+1\) from the ordinary triple equality. Thus there are \(O(m^3)\) such exposures. One last actual root in \(B\) fixes \(Z\) and the other unexposed triple root, and (1) gives at most two \(Y\)'s and hence the complementary pair. This is \(O(m^4)\) in the null branch and \(M^\varepsilon m^4\) in all.

## 2. Physical and residue widths

Taylor about a centre of the six-root interval: by equal triple counts and ordinary sums, the constant and linear terms cancel in their score difference. Its magnitude is \(O(MH^2)\) for \(H\ll M\). The complementary chord score has magnitude \(\asymp M^2|d|\), so
\[
 |d|\ll H^2/M.
\]
The total packet contribution is thus
\[
 \ll M^\varepsilon m^4(1+\min(J,H^2/M)).                      \tag{2}
\]
In particular six-root span \(O(\sqrt M)\) is always paid at the projected fourth scale, with no congruence hypothesis and no locality restriction on the other two roots. Cover by \(O(1)\)-overlapping enlarged windows of length \(O(\sqrt M)\); then \(\sum m^4\ll n^4\).

For pure cubes, suppose all six packet roots lie in one raw residue class modulo \(D\) supported only on primes \(p\equiv2\bmod3\). An integral Taylor expansion and the literal ordinary equality give \(D^2\mid t_6\) for the six score difference. For the genuine complementary pair \(x,y\), the inert norm has exact valuation
\[
 v_p(x^2+xy+y^2)=2v_p(\gcd(x,y)),
\]
by dividing out the common power and using that \(U^2+U+1\) has no root in \(\mathbf F_p\) (this includes \(p=2\)). Consequently
\[
  v_p(d)+2v_p(\gcd(x,y))\ge2v_p(D),\qquad
  v_p(d)\ge \lceil 2v_p(D)/3\rceil .
\]
If the complementary pair is not simultaneously zero modulo any \(p\mid D\), the stronger \(D^2\mid d\) holds. Thus (2) becomes the same bound with the quantity \(\min(J,H^2/M)\) divided by the applicable modulus, and there are no solutions if the modulus strictly exceeds the actual gap bound. For the unit companion case \(H\ll D\sqrt M\) suffices for divisor-thin \(m^4\) aggregate, even though the companion roots may be anywhere in the original macro.

For an arbitrary fixed depressed cubic, one local variant uses only a prime \(p\) (outside fixed normalizer primes). Suppose the six roots are paired between the true triples in equal raw residues, and their three common derivative residues \(f'(u_i)\bmod p\) coincide. For each true pair \(f(u_i)-f(v_i)\equiv f'(v_i)(u_i-v_i)\pmod {p^2}\); hence the six score difference is divisible by \(p^2\), by the literal ordinary sum zero. If on the complementary actual pair the score congruence at \(p\) implies raw congruence, and its derivative mod \(p\) is nonzero, then \(p^2\mid d\). Thus \(p^2>J\) rules out these derivative-aligned true pairs. This is not a claim that the ordinary-zero pattern supplies the residue/derivative marks; they must be present on the same seven/eight physical slots.

The [quadratic pure fixture](support-three-three-exact-ordinary-short-chord-fixture.md) lies in a much broader physical span and already shows the need to deal with such dispersion: strong primitive heights and nonzero projected ordinary defect are compatible with it. Nothing here estimates the unrestricted signed minor correlation.
