# Mixed original Hermite receivers on the actual lag prime

The raw residues in one true four-root shore need not be equal. This note proves a uniform mixed-residue receiver after seeing one real head and two specified additional native-digit readings. It separately pays the full originally marked tranche for which **none** of the four possible heads yields its required good geometry. It does not supply the additional readings cheaply or close the unrestricted eighth-moment theorem.

Let p>3 be an actual prime marking the nonzero integer lag t of a prescribed four-of-eight signed cut of an original cubic octet. All roots are physical integers in a polynomial-height alphabet A of size n. Use the fixed integral depressed chart Y=3a3 X+a2 for f(X)=a3X³+a2X²+a1X+a0, p∤6a3. Then for the fixed integer κ=3(3a3a1−a2²),

    27 a3² f(X) = Y³+κY+C_f

with C_f fixed. Absorb the signs of the chosen cut into its Y's in the odd part. If the translated score level is t*=27a3²t−C_f·(cut's sign total), it need NOT be divisible by p. The polynomial chart below uses t* without ever changing the fact that the original p is a divisor of the **untranslated t**.

Let y_i=a_i+p z_i be those actual signed centered roots, with a_i the least symmetric representatives of its signed residue mod p. Write

    A1=sum_i (3a_i²+κ) z_i,
    A2=3 sum_i a_i z_i²,
    A3=sum_i z_i³,
    W=(t*−sum_i(a_i³+κa_i))/p=A1+p A2+p² A3.                (1)

W is integral because actual raw lifts have not been replaced. Initially omit a_i=0 or 3a_i²+κ=0 in F_p. For p in a superlinear bank this costs nothing on all but a power-small set of primes for **nonzero integer values**: each actual signed centered raw value or derivative is polynomial-height, with O(1) bank divisors, and there are O(n) incidences total. The finitely many physical integer roots at which these values are identically zero on all primes cost Ln⁵ in the original octets (remaining seven have a fixed single conservation equation; fix five and use nonzero binary price, or use the absolute seventh moment and existing T8<=Ln⁶). Their nonzero true lags have O(1) marks, hence typical-prime cost Ln⁵/P with slack.

## 1. No infinity on a good actual triple

Given the actual lift z of one chosen head, subtract its contribution to all three moments. On the remaining three physical residue classes (a,b,c), write A_a=3a²+κ etc. The potential positive-dimensional fibre of the mixed Hermite equations must meet the projective plane at infinity, at some point (u:v:w) with

    A_a u + A_b v + A_c w = 0,
    a u²+b v²+c w²=0,
    u³+v³+w³=0.                                            (2)

This necessity holds over the algebraic closure of Q and over the algebraic closure of F_p; one can use projective closure and the hyperplane dimension theorem. Eliminate w using A_c≠0. The binary resultant of the two forms

    A_c² (a u²+b v²)+c(A_a u+A_b v)²,
    A_c³ (u³+v³)−(A_a u+A_b v)³

has degree at most 24 in c (its matrix determinant is homogeneous of degrees 3 and 2 in the respective coefficient families, of degrees 4 and 6 in c). Its leading coefficient at degree 24 is a nonzero fixed factor times the binary resultant of a u²+b v² and u³+v³. That leading coefficient is nonzero whenever ab≠0 and a³+b³≠0 in the field: a common point would have u,v both nonzero and (v/u)²=−a/b, (v/u)³=−1, giving a³+b³=0. Thus at fixed eligible (a,b) with a³+b³≠0 there are at most 24 third choices c for which (2) is nonempty. This argument is genuinely over F_p for the residues and its algebraic closure; no rational versus modular cancellation is confused.

Call a triple good when (2) has no geometric point. For a good triple, every affine fibre of the full three weighted moments is finite, with at most 1·2·3=6 geometric points by Bézout, over F_p as well as Q where good. In particular, given its three actual Taylor moments **mod p** there are at most six residue triples of z, for all specified target levels and with no filling or density assumption. If its actual quotient aperture is shorter than p, each residue gives at most one raw lift in the stated aperture; this is automatic at critical M≈n² and a fixed-power-superlinear p. In larger aperture the elementary factor (1+O(M/p²))³ is all that is claimed.

At fixed old t and after one actual head, two additional mixed readings A1 mod p³ and A2 mod p² suffice: (1) gives A1 mod p initially, then A2 mod p from (W−A1)/p, and A3 mod p from (W−A1−p A2)/p². This uses the appropriately lifted A1 and A2 representatives and is independent of their chosen integer lifts. The real additional digits have menu sizes p² and p after the forced digits. No upper claim discards these menus or treats them as earlier observations.

**Pure exact variant.** When κ=0 and the three a_i's are actual nonzero signed rational residues, write z_i=a_i v_i. The exact map is (after fixed constant rescaling) the first three power sums in v_i with nonzero weights a_i³. Its Jacobian is a nonzero constant times the Vandermonde. A positive-dimensional fibre is thus contained in some v_i=v_j. Combine the two weights. If their sum is zero, the two actual signed cubic scores cancel along the whole branch. If their sum is nonzero, solving the first two lower-dimensional moments is finite unless the two remaining weights sum zero and linear moment is zero, in which case both remaining coordinates are equal. This last case makes the actual signed triple cancel along the whole branch. On proper exact data these components are already removed, and the remaining true exact fibre is bounded by six. This pure exact argument is NOT used to assert that modular diagonal coincidences cancel as actual integers.

## 2. The chart cannot be bad at all four true heads on many actual shore rows

Let U=sum_r m(r)² for the actual signed centered raw residue loads before choosing a shore (sign reversals preserve U). For typical p≈P superlinear, U<=Ln by divisor averaging on the actual nonzero raw differences. All comparisons below may use a different signed load vector at each position; they have the same squared norm U.

The additive inverse cube relation a³=−b³ has at most three b for each nonzero a, is symmetric and contains no loops. For a quadruple of eligible signed raw residue classes, call this the antipodal relation. Suppose the complement triple of EVERY single head is bad. Then these entire actual four-root rows cost O(U²) for each p:

* If there are no antipodal pairs, fix the first two residues. Both other residues are in bounded lists, by the badness of the two triples containing the fixed pair and the resultant. The same is true in reverse, since the other pair is also nonantipodal. The pair-to-pair relation has bounded degree on both sides. Cauchy with product weights gives O(U²).
* If there are two disjoint antipodal pairs, sum over one of the finitely many pairings. Each pair relation weighted sum is O(U) by the degree-three bound and Cauchy.
* Otherwise the nonempty antipodal graph is a star, since it is triangle-free and has no two disjoint edges. If it has at least two leaves b,c off one centre a, each b has at most three c with c³=b³, and at most three centres a with a³=−b³. The remaining residue d is in a bounded list by badness of b,c,d, since b³+c³≠0. Bound the centre and remaining load product by U, then sum the two leaf weights over their bounded-degree relation for O(U²). This applies unchanged to stars with three leaves (choose any two).
* If that star has just one edge a,b, at fixed a the remaining c,d not antipodal to a form a bounded-degree relation in both directions by badness of a,c,d. Sum their weights for O(U), then sum the a,b antipodal pair for O(U²).

These are genuine full original four-root rows, not average over independent choices of residue templates. On a fixed original marked prime p, each such full shore has one exact score level. The other four physical roots at that level have <=Ln² completions on proper data: choose two, then the true last signed binary sum/difference is nondegenerate and costs L. For a fixed uncentered cubic score the same-sign centre constant 2f(x_center) is excluded whether or not it is zero; that exclusion costs Ln⁵ globally and Ln⁵/P at typical actual lag primes by the argument in [the native ratio price](support-native-derivative-ratio-graph-and-uncompressed-cores.md). Therefore the all-four-head-bad chart tranche costs Ln⁴ at each typical superlinear p, plus the paid exceptional records. Any genuinely proper positive stock of size T/(PL) with T>=n^{5+δ}, P=n^{1+β}, 0<β<δ, has an available good head after power-small removal, regardless of raw leaf filling.

## 3. Scope and finite check

This proves a genuinely mixed residue, bounded-degree receiver glued to the old native prime, and a graph count for the full exceptional chart population. It does not assert that a typical original octet's two high weighted moment digits come from a short menu. In the original chart one t imposes just (1); even in an aperture H the first exact weighted moment may have O(pH) permitted lifts and the second O(H²) after their lowest digits. High modulation and symbolic knowing-of-a-late-value cannot replace the missing supplier. The four raw residue names themselves are also not paid here. On an already injected raw palette they may already identify all four physical roots, so no additional information gain is asserted on that special case.

The finite fixture verifies the actual Sylvester resultant and multiple cube antipodes for p≡1 mod3, exact finite good-chart fibres, real four-residue star/matching types including all-head-bad cases, and extraction of all three genuine Taylor residues from the true integer score and the two separate high-digit readings. [GitHub Actions 48783809592, job 149978799709](https://github.com/Su-long-ai/math/actions/runs/48783809592/job/149978799709) passed at exact fixture [0381df0d](https://github.com/Su-long-ai/math/commit/0381df0d8eb358d16efa00e696caa9a81009ecbf): maximum observed good fibre 6 both in pure and nonpure, 60 nontrivial inverse-cube but non-antipodal-in-raw ordered pairs, 3,138 nonpure all-head-bad ordered charts including 144 single-edge stars, and 14,468 eight-distinct-raw original nonzero native-lag octets with an unbalanced cut (13,858 shallow) where the actual centred shift is 14.
