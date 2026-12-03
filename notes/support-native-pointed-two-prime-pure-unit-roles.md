# Simultaneous two-native-prime unit roles for pure cubic pointed rectangles

This upgrades the one-native-prime B04 chart in [the weighted pointed theta core](support-native-pointed-two-axis-theta-core.md) on a particular **pure-cubic** prime bank. Let \(P(z)=z^3\) in normalized physical coordinates (root height \(M\), one-sign tail), and let \(p,q>17\) be distinct primes, both \(5\bmod 12\), with \(pq>4M\). Use the genuinely signed raw and signed cubic-score injective support at **both** of these original primes. The two-prime source still needs its original lower on a bank with these parameters; this note does not assert that a different bank from the one used in that lower can be substituted for free.

For a true zero-curl rectangle name the anchor, row arm, column arm and opposite corner \(A,R,C,O\), each an actual pair of roots. On a selected root \(a,x,y,z\) from these slots set
\[
 t=P(x)+P(y)-P(a)-P(z),\qquad H=x+y-a-z .
\]
Outside the original true ordinary-curl-zero family, there is at least one of the sixteen literal role choices for which **both** \(t,H\) are units simultaneously at \(p,q\). This does not assert the nonzero B09 half-label factors.

## 1. A one-native-prime obstruction at eight killed roles

Temporarily work at one prime \(r\), one of \(p,q\), with its own original partition into two equal-score row/column pairs. Write each physical raw pair as \(m_i\pm d_i/2\) in the field, with \(d_i\ne0\). The sixteen assignments are the \(4\)-cube \(\sigma_i\in\{\pm1\}\). The cubic condition \(t=0\) is a homogeneous slice on that cube: the constant term is zero by the original genuine zero integer curl. Its coefficients are nonzero signed half cubic differences by raw/score injectivity. The ordinary condition \(H=0\) is an affine slice with nonzero coefficients, and its constant is the signed sum of the four physical midpoints.

The exact cube facts used are:
- a slice with all four coefficients nonzero and at least five vertices has equal coefficient magnitudes and is central;
- a noncentral slice with four or more vertices has, up to common scale, coefficient absolute values and constant absolute value \((1,1,1,1;2)\) or \((1,1,1,2;1)\);
- four vertices on a central slice form two antipodal pairs, and force a pairing of its four coefficient magnitudes into two equal pairs. Indeed take two non-opposite zero vertices; they differ in exactly two slots (one is excluded by a nonzero coefficient, and three by complementing), and subtraction and the original zero relation give the two matches.

Here “absolute value” in classifying small integer normal vectors is used before reduction; for a field coefficient equality of magnitudes means equality up to sign. The first two finite facts are checked by enumerating augmented \(4\)-cube matrices over \(\mathbf Q\) in the [exact certificate](../experiments/true_pointed_two_prime_cubic_unit_certificate.py): an applicable kernel has dimension one, with exactly the listed primitive normals. Its rank and any coordinate identically zero in the kernel remain unchanged modulo \(r>17\): all relevant nonzero minors of the sign matrix, or of that matrix with an appended coordinate row, are integers of absolute value at most \(16\). A \(5\times5\) minor involving the appended unit row is a \(4\times4\) sign minor; no rank of an unaugmented e.g. five-point matrix can drop at \(r>17\) either, since all \(5\times5\) sign-and-ones minors are multiples of \(16\) and of absolute value at most \(5^{5/2}<56\), hence have no prime divisor above \(17\).

Two physical pairs in one original same-residue score row cannot have equal cubic differences up to sign: the equal sum and that equality would recover the unordered pair of both scores, contradicting actual signed score injectivity. Thus the cubic slice has at most four vertices (its count is even, and six would make all four coefficients equal in magnitude). If the ordinary slice had at least five, all four raw gap magnitudes would coincide, say \(d\), and the signed midpoint curl would be zero. Let the native same-score pairs have midpoint differences \(e_1,e_2\) oriented such that that curl equals \(e_1-e_2\). Both differences are nonzero by true signed raw injectivity. Thus \(e_1=e_2=e\ne0\), and their divided difference equations would be
\[
 3m_1^2+3em_1+e^2=-3d^2/4=3m_2^2+3em_2+e^2 .
\]
Distinct midpoint residues force \(m_1+m_2+e=0\), making one physical pair the signed reflection of another, again impossible. Therefore the ordinary slice also kills at most four choices.

Moreover the two zero sets are disjoint under the original signed injectivity. A choice with both \(H=t=0\) would impose that its raw and cubic pair sums agree. Their common raw sum is nonzero by signed raw injectivity, so the product is forced by the identity \(P(X)+P(Y)=(X+Y)^3-3XY(X+Y)\); equal sum/product would recover identical pairs, impossible. In particular an eight-choice obstruction at this one prime requires both slices to have exactly four zeros.

## 2. The ordinary slice in an eight-choice obstruction is central

Suppose the ordinary four-choice slice were noncentral. First let all raw gaps have common magnitude \(d\ne0\), so its midpoint curl is \(+d\) or \(-d\). In the required cubic magnitude matching, whenever two raw gaps have the same magnitude, their centered difference cofactors
\[
 Q_i=3m_i^2+d^2/4
\]
must be opposite, not equal: equality recovers equal midpoint squares and hence equal/signed-reflected raw pairs. Both matched pairs here have equal raw magnitudes, so \(\sum_iQ_i=0\). Put \(K=-3d^2/4\), write \(S_1,S_2\) for the two native-row sums of midpoints and \(E_1,E_2\) for the two native-row differences (signs of the differences do not affect their squares). The individual same-score equations give
\[
 3(S_1^2+S_2^2)+E_1^2+E_2^2=8K .
\]
The cofactor sum gives
\[
 3(S_1^2+S_2^2)+3(E_1^2+E_2^2)=8K+4d^2 .
\]
Consequently \(E_1^2+E_2^2=2d^2\), while with the appropriate signs \(E_1+E_2=\pm d\). Dividing by \(d\) gives a quadratic system with discriminant \(3\), a nonsquare at \(r\equiv5\bmod12\). This excludes the first noncentral type.

For the second type, scale all raw coordinates by the nonzero common gap \(d\), so the raw gaps have magnitudes \(1,1,1,2\) and the midpoint curl is \(\pm1/2\). Let \(n\) be the midpoint of the long gap, \(m\) the midpoint of its same-score native row partner, and \(u,v\) the other equal-score row. The cubic magnitude matching cannot pair within a native row. Rename \(u,v\) so \(m\) is matched with \(u\) and \(n\) with \(v\). As their raw magnitudes agree, the cofactors for \(m,u\) must be opposite. The midpoint curl and the other cofactor equality then give
\[
 n=m+\eta(u-v)+\epsilon/2,\qquad
 3v^2+1/4=\sigma\,2(3n^2+1),\qquad
 \eta,\epsilon,\sigma\in\{\pm1\}.
\]
Together with the two native row equalities and the first cofactor equality, the exact polynomial system is
\[
 \begin{split}
 4(u^2+uv+v^2)+3&=0,\qquad 6(m^2+u^2)+1=0,\\
 12v^2+1-\sigma(24n^2+8)&=0,\qquad
 4n^3+12n-4m^3-3m=0 .
 \end{split}
\]
The [certificate](../experiments/true_pointed_two_prime_cubic_unit_certificate.py) gives, for all eight sign choices, an **integer** linear combination of monomial multiples of these polynomials (total degree at most six) equal to \(15775710720\) for \(\sigma=1\), and \(43062259968\) for \(\sigma=-1\). Denominators from \(n\) are cleared in the script. Their prime factors are contained in \(\{2,3,5,7,11,13,37,61,103\}\); none is \(5\bmod12\) and greater than \(17\). Thus the second noncentral type is also impossible on this prime bank.

We have proved that eight killed roles at either native prime forces the original total ordinary curl to vanish modulo that prime.

## 3. Same physical choice at both primes

If no one of the sixteen original physical choices is live at both \(p,q\), their two killed sets cover all sixteen. The bound of eight at either prime forces equality in both, hence the original total ordinary curl is divisible by \(pq\). Its absolute value is at most \(4M\) on the one-sign tail, so it is exactly zero.

This exact ordinary-curl-zero family is already paid at the fifth scale. For a signed four-root representation fix both the exact cubic score and the exact ordinary sum, and choose one physical root. The three remaining signed roots have a prescribed sum and cube sum, so
\[
 3(a+b)(a+c)(b+c)=(a+b+c)^3-(a^3+b^3+c^3)
\]
is fixed and nonzero by physical endpoint privacy on the one-sign tail. This leaves divisor-many choices after the first root. The collision count for the joint score/ordinary labels is therefore \(M^\epsilon n^5\), because each fibre is \(M^\epsilon n\) and there are \(n^4\) actual four-root records. Both native marks attach afterward by their nonzero exact increments at divisor cost. Hence on the remaining positive corpus each geometric edge has a genuinely simultaneous choice of physical B04 roles. Giving each anchored link one random anchor-root choice and each arm one random designated endpoint, followed by choosing an admissible opposite root, preserves each live edge with uniformly positive probability. The same root-private/theta peeling applies to the **same** original weights. A large-constant root-scale bank can give \(pq>4M\) when \(M\asymp n^2\) if the particular source is proved for that bank. There is no hidden extrapolation to arbitrary greater heights or nonpure cubics, and no claim about simultaneous spectral normalization.
