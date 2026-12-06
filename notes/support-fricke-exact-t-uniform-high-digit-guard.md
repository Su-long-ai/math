# One exact integer level with two full high-digit native rosters but zero primitive relative mode

This strengthens the [local jet guard](support-relative-full-reversal-radon.md#8-a-precise-upper-to-lower-guard-at-the-full-local-jet-scale): the rosters below really have the **same nonzero integer \(t\)**, not merely prescribed congruences with independent lifts. Both shores are actual positive pure-cubic transition rosters at one genuine old unit colour, with all base score slots distinct within every physical octet and all four original \(\varphi\) words live. Their full first/high-digit joint atoms are small, yet the original fixed primitive relative reversal mode is identically zero after averaging on the actual two shore weights. The construction has a fixed small old prime, no growing whole original injective conductor, very large height, and no scalar excess claim. It isolates a missing cross-record/outer hypothesis; it is not a counterexample to the unrestricted cubic estimate.

## 1. Two exact positive Fricke families, one true level

For integers \((x,y,z)\) with \(x+y+z\) odd write the actual four raw slots
\[
 (A,B;C,D)=
 \left(\frac{x+1+y-z}{2},\frac{x-1+y+z}{2};
       \frac{x-1-y-z}{2},\frac{x+1-y+z}{2}\right).
\]
Their signed raw defect is \(A+D-B-C=2\), and direct expansion gives
\[
     A^3+D^3-B^3-C^3=(3K+1)/2,
       \qquad K=x^2+y^2+z^2-2xyz .
\]
All four raw slots are strictly positive in the chamber \(y,z>1,\ x>y+z+1\). With \(z\) fixed, mutate \(y\mapsto 2zx-y\), then \(x\mapsto 2zy'-x\). Denote this composition by \(D_z\); on \((x,y)\) it is
\[
                  M(z)=\begin{pmatrix}4z^2-1&-2z\\2z&-1\end{pmatrix}.
\]
Similarly \(D_y\) fixes \(y\) and acts by \(M(y)\) on \((x,z)\). They preserve \(K\), parity, and the chamber. For example \(y'=2zx-y>x>1\), and
\(x'-y'=4z(z-1)x+(2z-1)(x-y)>z+1\). Thus using only nonnegative powers guarantees real positivity and true integer level at every step; no rational denominator clearing or hidden sign changes occur.

Use the seeds
\[
   G=(40,2,9),\qquad E=D_zD_zD_zD_zD_yD_yD_zD_zD_z(G),
\]
where the displayed action is applied **right to left** (successive letters in application order are zzzyyzzzz). Here \(K=245\) and the common exact integer \(t=368=23\cdot16\). The raw target seed is \((17,25;14,24)\). The source is a true positive integer row (its four entries have 314 decimal digits), and modulo \(23\) the source/target raw lists are
\[
                   (3,18;16,10),\qquad(17,2;14,1).
\]
Their eight signed residues are distinct and nonzero. Cubing is an odd permutation at this prime, so the eight signed score residues are distinct. Their true plus score sums are both \(15\bmod23\), independent of any later digits. In the exact formula \(\varphi=(f(X)-f(x))N/D\), the head differences, \(N\)'s and \(D\)'s are all units for the original and plus-flipped source checkerboards; reversing the four chords also preserves the unit gates. The regression verifies these statements directly from the eight indicated residues. There is no numerical test of a different phase.

## 2. Both independent high coordinates lift at the same exact \(t\)

For \(p=23\) the immutable seed data (Fricke coordinates) are
\[
\begin{array}{c|cc|cc|c}
 & \ell_z & \ell_y & (D_z^{\ell_z}P-P)/p\bmod p &
 (D_y^{\ell_y}P-P)/p\bmod p & \text{plus tangent determinant}\\
 G &4&11&(3,21,0)&(2,0,22)&8\\
 E &11&4&(6,10,0)&(0,0,15)&22
\end{array}
\]
and \(E\bmod p^2=(173,124,246)\). The periods displayed are those of \(M(z)\), \(M(y)\) mod \(p\). The final determinants are in the true two raw plus coordinates \(A,D\): apply the differential
\((dx,dy,dz)\mapsto((dx+dy-dz)/2,(dx-dy+dz)/2)\). All entries can be checked by \(2\times2\) integer matrix powers mod \(p^2\).

Start from either seed and keep its full Fricke state fixed modulo \(p^2\). In any such state \(P'\) the matrices \(M(z)^{\ell_z}\), \(M(y)^{\ell_y}\) are congruent to their seed matrices mod \(p^2\). The basic identity
\((I+pA)^{p^{j-1}}\equiv I+p^jA\bmod p^{j+1}\) for odd \(p\) now lets the positive power \(p^{j-1}\ell_z\) add exactly \(p^j\) times the first tangent, and similarly for \(y\), preserving the lower digits. Since the two true plus tangents span at each seed, for any independently prescribed two next raw plus digits one can take two coefficients in \(\{0,\ldots,p-1\}\) and apply the indicated nonnegative powers successively. At \(j\ge2\) the first application does not change the second normalized tangent mod \(p\), precisely because the entire seed modulo \(p^2\) stays fixed. Inductively this fills every pair of actual plus raw residues \((A,D)\bmod p^N\) in the seed's class modulo \(p^2\) with a positive integer row at **exactly** \(t=368\). Both families can be filled independently; every source-target combination is a true octet, with the same exact old level, same old colour and the same verified base masks.

Cubing has unit derivative at both plus raw residue anchors. Thus for every \(k\ge2\) each shore can realize every reduced §4 state
\[
  (P\bmod p^k,\ (P+V_0-15)/p\bmod p^k)
\]
in its fixed congruence classes \(P\bmod p^2\) and quotient mod \(p\). Indeed supply the corresponding two plus scores modulo \(p^{k+1}\), Hensel lift the raw plus roots in their fixed seed classes, then use the preceding positive iteration. This is a true two-dimensional product of \(p^{2k-3}\) reduced states on each shore (one actual representative chosen for each). It is not merely a polynomial family with one fixed raw head and one variable high digit.

## 3. Exact primitive cancellation, without moving the integer \(t\)

Give each chosen row the same positive weight on its respective shore; hence the original unweighted product of these finite lists consists exclusively of true scalar octets. For any primitive character of modulus \(p^{k+1}\), apply [the exact relative-reversal depth formula](support-relative-full-reversal-radon.md#4-arbitrary-common-native-depth-and-any-fixed-primitive-high-digit) with \(a=1\). The top quotient digit of the target is independently uniform in all its \(p\) possibilities, and its coefficient is nonzero on our fixed base chart. Therefore the **complete signed sum** of the genuine four-full-word ratio (with the exact source unary factor retained) is zero, for every one of these primitive characters, while the same original positive list product has weight \(p^{4k-6}\). For \(k\ge4\), both normalized true reduced atoms are \(p^{-2k+3}\), comfortably in the two-coordinate power-saving regime of the fixed character operator bound. In particular neither that atom control nor the shared exact integer \(t\) suffices for a coherent positive primitive transfer on arbitrary rosters.

This supplies no high-energy optimizer. The old conductor \(p=23\) is fixed; many different rows occupy a common base raw residue, so a whole-dictionary injection at a much larger true old conductor is not being asserted. Positive iteration can produce enormous height and no polynomial-height-in-the-measuring-modulus bound is used. The actual source-wide scalar excess or its original outer weights would have to exclude/circumvent such uniform high-digit plates, rather than treating an arbitrary genuine same-\(t\) roster as furnishing a nonprincipal lower.

[Regression](../experiments/check_support_fricke_exact_t_high_digits.js) checks all four raw base jets and the two determinants, four genuinely large positive lifted integer rows at the unchanged exact \(t\), 136 independent two-axis high-digit requests at both seeds, and all 92 highest-digit primitive increments through the displayed depths. The higher requests can be checked modulo their true digit modulus because the separate positive twist argument guarantees actual integer representatives.
