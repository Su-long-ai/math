# A true reciprocal-trace raw numerator price and a root-scale obstruction to its reduced content

**Unrestricted scalar \(E_8\) OPEN.** The first part is an absolute receiver for the raw integer numerator **before fraction cancellation** of a common reciprocal calibration that preserves the real \(T_2\) places. The second part gives an arbitrarily large *actual* prime at height \(M\asymp p^2\) where the common score and both single CM numerators have that prime, but no two original physical signed scores sum or differ to zero modulo it. It distinguishes this remaining reciprocal reduced-content issue from the [successful additive old-place calibration](https://github.com/Su-long-ai/math/blob/fb71277ffeb3ebb6581c51e609deaa7688ed5627/notes/support-cm-exact-old-poles-new-inert-integer.md) and the [two-label hot support theorem](https://github.com/Su-long-ai/math/blob/ce84c5b1455cc23336bdd47cbdd452b22dd9689a/notes/support-cm-single-shore-common-denominator.md).

## 1. Zero-fixing reciprocal calibration: the raw numerator is paid

For two actual nonzero-level quartets, put \(x=N_E,\ y=N_F,\ s\) the true common score. For fixed or supplied integers \(a,b\) of polynomial height, \(b\ne0\), use the same Möbius map \(x_0\mapsto b x_0/(1+a x_0)\) for the original rational abscissae \(x/s,y/s\). Work where \(d=x-y\ne0\), and \(s+a x,s+a y\ne0\). Write \(S=x+y,\ P=xy\). The exact trace of the calibrated abscissae is
\[
    \mathcal T'=\frac{2D_1D_2}{b s^2d^2},\qquad
    D_1=sS+2aP,\quad D_2=(b^2-a^2)P-a sS-s^2.
\]
Indeed the abscissa difference is \(b s d/((s+a x)(s+a y))\), while the abscissa sum and product-minus-one provide the two typed factors. The map fixes zero and retains the original \(T_2\) pole depth at a good \(h\mid x,\ h\nmid bs\) (and similarly for \(y\)); at an old nonbranch contact \(r\mid d\), it keeps equality and its depth if both image denominators are units.

Give the nonzero raw integer \(2D_1D_2\). Choose its two actual signed factors by divisors. Put \(C=a^2+b^2>0\), \(K=D_2+aD_1\), \(H=C D_1-2a K\). Then
\[
 CP=K+s^2,\qquad C s S=H-2a s^2,\qquad
 (Cs d)^2=-4b^2 s^4+L_1 s^2+H^2,\quad L_1=-4aH-4CK .
\]
The last line is the real discriminant \(d^2=S^2-4P\). Thus
\[
  (8b^2s^2-L_1)^2+16b^2(Csd)^2=L_1^2+16b^2H^2.
\]
When the known right side is zero the sum of the two nonnegative squares gives \(s=0\) since \(b\ne0\), impossible. Otherwise this is a fixed nonzero sum-of-two-squares norm, with \(L=M^{o(1)}\) choices, including signs. Read \(s,d,S,x,y\) and use the actual \((s,N_E)\), \((s,N_F)\) receivers on both original quartets. This is a raw-numerator price independent of the absolute scale or any given h/r name. It does **not** pass to the reduced numerator without a separate cancellation proof: for example every good prime with \(p\mid s\) and \(p\mid xy\) divides both \(D_1,D_2\) for all of these zero-fixing calibrations.

## 2. An actual large common one-label content can have no hot chord partition

Take any sufficiently large prime \(p\equiv2\bmod3\), work in the pure cubic, and put \(a_0=10p+1,\ b_0=-40p+1,\ D=a_0+4b_0\), \(L_0=-D>0\). Choose integer representatives \(m,n\) in \([0,p-1]\) of a point on the smooth conic
\[
     2+3(m^2+n^2)=0\pmod p.
\]
Define rational \(m',n'\) by
\[
 m'=\frac{(a_0-4b_0)m-4b_0 n}{D},\qquad
 n'=\frac{4a_0m+(a_0-4b_0)n}{D}.
\]
This is an exact isometry of the quadratic form \(a_0 m^2+b_0 n^2\), as seen by multiplying out its two square columns and their mixed term. Its reduction is the rotation with matrix \(\frac15\left(\begin{smallmatrix}-3&-4\\4&-3\end{smallmatrix}\right)\). At primes \(p\) sufficiently large the eight affine raw expressions \(1\pm m,\ 1\pm n,\ 1\pm m',\ 1\pm n'\) have distinct coefficient vectors. Any equality up to sign between them, or a zero value, excludes only a proper affine line in \((m,n)\) (if two opposite coefficient vectors occur, the corresponding sum is the constant \(2\), not zero). Each such line meets the smooth conic in at most two points. The projective smooth conic has \(p+1\) points over \(\mathbb F_p\), so its affine part retains an admissible choice for all sufficiently large \(p\).

Form the two genuine signed four-root shores
\[
 (L_0(a_0+m),L_0(a_0-m),L_0(b_0+n),L_0(b_0-n))
\]
and the same formula with \(m',n'\). Both have two positive and two negative entries, since \(a_0>10p\), \(b_0<-39p\), and \(|m'|,|n'|<3p\) from the displayed isometry. All entries are integers since \(L_0=-D\) clears the true denominator. The heights are \(\asymp p^2\). Their physical absolute values are all distinct by the signed residue choices, since \(L_0\equiv-5\pmod p\). Their common scalar score is exactly
\[
       s=L_0^3\{2a_0^3+2b_0^3+6(a_0m^2+b_0n^2)\}\ne0
\]
by the norm identity; the large negative cubic is dominant. Their ordinary defects are equal and units at \(p\), namely \(2L_0(a_0+b_0)\). Modulo \(p\) their two signed pair sums within the indicated pairing coincide and are units, while \(s\equiv0\) by the conic. This forces the cofactor sum to vanish and then each actual \(N_E,N_F\equiv0\). Cubing is bijective on \(\mathbb F_p\), so none of the eight signed cubic scores is zero and **no two** sum or differ to zero modulo \(p\). Even an arbitrary repartition of the eight physical slots cannot supply two true signed cubic summands each divisible by this prime.

The displayed example uses a fixed real same-sign physical root chart; it is not merely an arbitrary finite-field tuple. It rules out deciding the original signed partition from \(p\mid(s,N_E,N_F)\) alone at the root-scale, but not all other means to bound such data on an actual putative excess. In particular it does not contradict the two-label single-shore condition \(p\mid(s,N_1,N_2)\), whose labels are **different pairings of the same row**.

The [regression](../experiments/check_support_cm_reciprocal_raw_and_large_content.js) checks both the reciprocal factor/norm identity and exact original eight-root examples from the conic isometry at increasing primes. It does not attempt a large-family moment estimate.
