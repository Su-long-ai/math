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


## 4. Growing genuine old conductor and a globally injective actual scored dictionary

One can also impose a separate arbitrarily large **old genuine matching conductor** \(D\), and make its **whole signed score dictionary injective** across the two physical rosters. The price is extremely large height; again the construction supplies only one exact level and no excess fourth energy of the matching (its displayed matching stock has only the quadratic number of pairs). This adds genuine arithmetic restrictions to the obstruction without making it a global counterexample.

Use the fixed base \(p_0=59\), \(G_0=(30,5,16)\), \(E_0=D_zG_0\). The other same-exact-level computations from §§1–2 hold at this base:
\[
\begin{array}{c|cc|cc|c}
 & \ell_z & \ell_y & (D_z^{\ell_z}P-P)/p_0\bmod p_0 &
 (D_y^{\ell_y}P-P)/p_0\bmod p_0 & \text{plus tangent determinant}\\
 G_0&29&15&(11,33,0)&(51,0,25)&35\\
 E_0&29&30&(49,24,0)&(36,0,46)&25 .
\end{array}
\]
The original level of these two seeds is \(-5428\equiv0\bmod59\) (not mod \(59^2\)), their two plus colour values are \(54\bmod59\), and their respective signed raw lists mod \(59\) are \((10,25;4,21)\) and \((41,56;29,46)\). The eight signed score/raw values and full \(\varphi\) conditions have the same stated base units. In particular \(p_0\equiv11\bmod12\) is both a cubic bijection place and a nondegenerate fixed primitive jet chart. The actual matrix \(M(16)\) has order \(29\bmod59\), so its order modulo \(59^2\) divides \(29\cdot59\).

### An auxiliary bank with pairwise coprime split periods

Fix \(z=16\), write \(\mathcal S(x,y)\) for the plus binary score sum from the raw Fricke formulas, and write \(\mathcal T(x,y)\) for the signed cubic level. The two equations
\[
     \mathcal T(x,y)=0,\qquad
     \mathcal S(M(16)(x,y))-\mathcal S(x,y)=0
\]
have the displayed simple solution \((30,5)\bmod59\): the \(x,y\) Jacobian determinant is \(7\bmod59\). These are a conic and a cubic after clearing the fixed small denominators. Multivariate Hensel gives a simple isolated algebraic point \((x_*,y_*)\in\mathbb Z_{59}^2\), whose field \(K_*\subset\mathbb Q_{59}\) has degree at most six by Bézout on this isolated intersection (the nonzero Jacobian rules out a common component through it). All gate polynomials used at the above finite seed are actually nonzero at this algebraic point, as witnessed modulo \(59\).

There are arbitrarily many distinct primes \(q_i\), each accepting a degree-one reduction of that algebraic point, with:
1. \(q_i\equiv11\bmod12\) and \(255=16^2-1\) a nonzero square mod \(q_i\);
2. \(q_i\not\equiv \pm1\bmod59\) and \(q_i\not\equiv1\bmod29\);
3. the odd integers \((q_i-1)/2\) pairwise coprime.

Here are details to separate this claim from a varying-field effective prime argument. Start with the fixed Abelian field \(L_0=\mathbb Q(\zeta_{12},\sqrt{255})\). Its actual \(59\)-Frobenius has the desired action (e.g. \(255\equiv14^2\bmod59\)). At each finite induction stage enlarge \(L_0\) by cyclotomic factors of the odd prime divisors \(\ell\) of all previous \((q_i-1)/2\), and by \(\zeta_{29},\zeta_{59}\); denote the fixed field in that stage by \(L\). At all factors coprime to \(59\) start with the automorphism corresponding to \(59\)-Frobenius. It acts trivially on \(K_*\cap L\): this Abelian intersection has a \(59\)-adic embedding into \(\mathbb Q_{59}\), hence is fixed by both the decomposition action at \(59\) on the unramified part and the inertia on the \(\zeta_{59}\) factor. At \(59\) itself assign residue \(2\); its inertia action does not change the intersection. Our starting residues \(59\bmod\ell\) are not \(1\) for \(\ell\ne29\) (the earlier \(q_i\)'s were \(2\bmod59\) and \(11\bmod12\), so neither 59 nor 3 is among these old \(\ell\)'s). At 29 change the automorphism by a nontrivial element acting only on \(\zeta_{29}\) and trivially on \(K_*\cap L\). The factor at \(29\) has size \(28>[K_*:\mathbb Q]\), so this kernel has a nonidentity element; it also fixes \(L_0\), whose conductor is prime to \(29\). Thus \(q\not\equiv1\bmod29\) is compatible with all the other requirements.

The chosen automorphism of \(L\) extends to \(K_*L\) fixing \(K_*\), then to a normal closure over \(\mathbb Q\). The classical Chebotarev density theorem (e.g. [Lagarias–Odlyzko, equation (1.1)](https://aareyanmanzoor.github.io/assets/articles/lagarias-odlyzko.pdf)) gives infinitely many \(q\) with this Frobenius conjugacy class. For a choice of prime over such \(q\) with that specific Frobenius, it fixes \(K_*\) and hence gives a degree-one place there; it has the stipulated restriction to the Abelian cyclotomic field independently of conjugation. Delete the finitely many residue-field exceptions from the fixed algebraic gate numerators and denominators. This proves each induction stage. No common dyadic window, uniform degree estimate across all prior prime exclusions, or effective density constant as the bank grows is claimed.

For each such \(q_i\), the eigenvalues of \(M(16)\) are \((16\pm\sqrt{255})^2\) in \(\mathbb F_{q_i}\), so its actual order \(d_i>1\) divides \((q_i-1)/2\). Thus the \(d_i\)'s are pairwise coprime and each is coprime to \(29\cdot59\). At the chosen algebraic residue the two state lists \(G_q\) and \(D_zG_q\) are distinct and entirely signed injective across their eight slots, have common unit plus (and minus) score colour, and carry all required local \(N,D\) unit gates.

### Raw code selection and exact high-digit freedom

Take any finite product \(D=\prod q_i\) of this bank. Choose a single integer Fricke seed \(G_*\) by CRT with fixed \(z=16\) and \(x,y\) equal to the prescribed algebraic residues at all \(q_i\), and to \(G_0\) mod \(59^2\). By adding multiples of the CRT modulus make the seed positive in the chamber and give the required odd parity; ensure its true \(t_*\ne0\) (the polynomial in the free integer shift of \(x\) has degree two). Then \(D\mid t_*\), and the genuine \(59\)-depth of \(t_*\) is exactly one. Positivity and integer level will be preserved by every subsequent word.

For each desired source or target state choose a **distinct binary code word** in the auxiliary prime positions. A single nonnegative exponent of \(D_z\) selects \(G_q\) or \(D_zG_q\) according to each bit by CRT modulo the actual mutually coprime \(d_i\)'s. Simultaneously choose the exponent \(1\) or \(0\bmod29\cdot59\) to place it in the source or target seed class modulo \(59^2\). The score colour at all auxiliary \(q_i\)'s remains unchanged by these bit choices. Each actual raw/score slot is **globally distinct up to sign mod \(D\)** among the chosen rows: a differing bit separates the same slot index in any pair of distinct codes and different slot indices are separated in both local lists at every \(q_i\). Since \(q_i\equiv2\bmod3\), cubing carries the raw distinction to score distinction. This is a genuine whole-root dictionary over the entire \(D\), not just within one octet. If common live bases are desired on a growing subproduct, reserve half the bits with sources all 1 and targets all 0; the other half suffices to distinguish the finite lists, and on every reserved factor the full mixed physical gates are precisely the verified ones. This is not a claim of injection on *every* subproduct.

Finally, the high-\(59\)-digit positive lifts in §2 can use every twist exponent multiplied by the known integer \(\prod q_i(q_i^2-1)\). This is prime to \(59\), so merely scales both tangent vectors by the same unit, and it kills both auxiliary twist matrices mod every \(q_i\) (they lie in \(\mathrm{SL}_2(\mathbb F_{q_i})\)). Thus all assigned auxiliary raw residues, exact level and true old colours are preserved while filling the desired genuine \(59\)-adic next-digit states independently on each shore. Uniformity of the top digit now gives the same zero primitive signed sum as §3 at \(59^{k+1}\), even with the auxiliary larger old marks and full dictionary. The auxiliary \(D\) can be made superlinear in the total number of distinct physical roots, by taking sufficiently many or sufficiently large auxiliary primes; the small fixed measuring prime \(59\) is different. Parameter \(t_*\) is the **same exact integer** throughout that finite positive experiment (it can depend on \(D\)). Positivity, marks, signed-unit gates at the measuring chart, true level, and global injection do not individually force the missing signed relation. However this exponential-height construction and its merely quadratic list product do not meet critical height or excess-energy assumptions of the original problem.

The extra finite regression uses actual \(q=107,599\), with real level-divisible CRT seeds. It verifies four actual positive coded rows' residues (16 globally separate signed scores mod \(D=64093\)) and 16 high-\(59\)-digit requests preserving their full auxiliary codes. The Chebotarev argument, rather than those two examples, supplies arbitrarily many mutually coprime auxiliary periods.

[Regression](../experiments/check_support_fricke_exact_t_high_digits.js) checks all four raw base jets and the two determinants, four genuinely large positive lifted integer rows at the unchanged exact \(t\), 136 independent two-axis high-digit requests at both seeds, and all 92 highest-digit primitive increments through the displayed depths. The higher requests can be checked modulo their true digit modulus because the separate positive twist argument guarantees actual integer representatives.
