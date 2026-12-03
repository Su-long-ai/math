# Growing fully coupled four-place fixed-E7 circuits at critical height

**Proved sharp scope obstruction, not a counterexample to the main moment bound.** There are true critical-height supports \(A\subset[M,2M]\), \(M\asymp n^2\), containing a pool of \(n^{2/3-o(1)}\) original eight-root collisions at one common four-prime native cell and one real integer scale. The entire pool is disjoint in actual roots, in exact individual score cubeclasses, and in signed root residues at each of the four primes. Both original additive identities hold *exactly*, including **ordinary defect zero**. The short-imbalance source's four-column fixed-E7 circuitry, even with the first native gap keys, really occurs on this pool: all four characteristic-zero sums are nonzero and \(p_1p_2p_3p_4\) divides their four denominator norms. All primitive root-pair heights and gaps can be taken large, and the signed square- and cubeclass menus of raw gap ratios are disjoint between records.

The weighted-centre construction in Section 5 strengthens this to a near-linear pool and distinct nonzero actual square defects, so the obstruction is not confined to the joint (1,2,3) moment diagonal.

Thus the earlier [one-column obstruction](support-fixed-e7-two-erasure-one-column-barrier.md) is not the whole difficulty. A deterministic exclusion of all fully coupled generic local circuits cannot use just these hypotheses. **Two limits:** this constructs the pool and then its sparse support separately for one selected cell; it does not produce \(n^{4+\delta}\) projected records on that support, or one common sparse support over all the rich ambient cells. And it does not refute a new bound that independently eliminates the whole exact-ordinary-zero sector.

## 1. A three-parameter exact variable-rotation population

Use \(M\asymp Q^2\), \(D=M^{2/3}\). Choose \(s,t\) positive, coprime, of opposite parity, with \(s,t\asymp\sqrt D\) and \(s/t\) in a sufficiently small fixed interval at \(2\). Put
\[
 a=s^2-t^2,\qquad b=2st,\qquad d=s^2+t^2\asymp D.
\]
For integer parameters \(u,v,w\) write \(V=(av+bw)/d\), \(W=(-bv+aw)/d\), retaining both offsets integral. Take the four ordered opposing pairs
\[
 (u+v,u+V),\quad (u-v,u+W),\quad (u+w,u-V),\quad (u-w,u-W).
\]
The plus and minus ordinary sums are both \(4u\). Their cubic sums coincide since \(V^2+W^2=v^2+w^2\), by pairwise expansion about \(u\). Choose fixed positive macro boxes for \(u,v,w\) of side \(\asymp M\) with \(u\) near \(1.4M\), \(v,w\) small fractions of \(M\), and \(w/v\) close to \(2.1\). The eight offsets are distinct and have pairwise separation \(\gg M\), uniformly for the allowed narrow angle interval: at the base angle \(a/d=3/5,b/d=4/5\) their values divided by \(v\) are \(\{\pm1,\pm2.1,\pm2.28,\pm0.46\}\). All actual roots are in \([M,2M]\).

For each angle the rotation lattice has index \(d\) in the \(v,w\) plane: \(b\) is a unit modulo \(d\), and \(w\equiv-ab^{-1}v\bmod d\) suffices for both integrality conditions. We will also need its short exact basis. In \(\mathbf Z[i]\), \(s+it,s-it\) are coprime (a common Gaussian prime divides \(2\), and their norm \(d\) is odd). Since \((V+iW)/(v+iw)=(s-it)/(s+it)\), the full lattice is
\[
 v+iw=(s+it)(A+iB),\qquad V+iW=(s-it)(A+iB),\qquad A,B\in\mathbf Z.
\]
Thus the two new coordinates have size \(O(M/\sqrt D)\), and all roots are integral linear forms in \(u,A,B\). For the fixed angle, specifying any actual root gives \(O(M^2/D)\) parameter choices. Specifying any two distinct root slots' actual values gives \(O(M/\sqrt D)\): their difference is a nonzero linear form in \(A,B\), and then \(u\) is fixed.

For a per-row cubeclass certificate, take \(r_i=(13,19,31,37)\) and restrict \(s,t\equiv2,1\bmod\prod_i r_i^2\), and \(s\) even, \(t\) odd. In the macro boxes this leaves \(\asymp D\) primitive angles, by the elementary Möbius count with fixed CRT classes (main term a positive Euler product, error \(O(\sqrt D\log(2D))\)). Consequently \(a,b,d\equiv3,4,5\bmod r_i^2\). For each \(r_i\) restrict \((u,v,w)\) to the following seed modulo \(r_i^2\):
\[
 (1,0,10),\quad(0,1,2),\quad(0,1,17),\quad(0,1,7),
\]
respectively. Direct substitution of the four chord forms at \(3,4,5\) shows the \(i\)-th exact score \(\gamma_i=x_i^3-y_i^3\) has \(r_i\)-valuation one, and all other scores have valuation zero. These are fixed compatible CRT conditions because \(\gcd(d,\prod_i r_i)=1\). Each angle contributes \(\asymp M^3/D\) rows: after fixing \(u,v\) in their CRT classes, \(w\) has one additional residue modulo \(d\). The corresponding ordered rows over all angles are distinct: the plus roots fix \(u,v,w\), and \((v,w),(V,W)\ne(0,0)\) determine the rotation uniquely. Thus our ambient population has size \(\mathcal W\asymp M^3\asymp Q^6\). Each row's four exact classes \(\gamma_i/7\) are nontrivial and independent, by the four valuation witnesses. A fixed choice of native orientation signs has no effect on these cubeclasses.

We may delete any row for which any two actual roots have gcd \(>G=M^{1/3+\eta}\), with any fixed small \(0<\eta<1/6\). In fact for a chosen slot pair and a divisor \(m>G\) there are \(O((M/m)^2)\) possible actual multiples, and at a fixed angle such a pair has \(O(M/\sqrt D)\) lifts. Sum over \(m\le2M\) and the \(O(D)\) angles. This costs \(O(\sqrt D\,M^3/G)=o(M^3)\). Hence all primitive root-pair heights and ordinary gaps in the remaining rows are \(\gg M^{2/3-\eta}\), which is larger than \(M/Q\) by a fixed power. Also delete the fixed finite nontorsion exceptions in the \(E_7\) construction, as follows. Each \(V_i\) has degree at most three on the fixed \(E_7\); reduction in two fixed good characteristics at residue degree at most three bounds its possible torsion orders, since prime-to-characteristic torsion injects. The finitely many torsion slopes therefore fix finitely many primitive ratios, with at most \(O(M)\) possible physical dilations per slope and then \(O(\sqrt D\,M)\) lifts per ordered chord over all angles. This costs \(O(M^2\sqrt D)=o(M^3)\).

## 2. Bounded bad exact and native-residue fibres

Every nonzero exact score fixes its two raw chord roots at divisor cost, using the gap divisor and the remaining quadratic. Thus an exact score in one column has at most \(M^{1+o(1)}\sqrt D\) lifts across the ambient population. Two fixed exact scores leave at most \(D M^{o(1)}\) lifts: in each fixed angle, the four involved linear root forms span the three parameters. To check this last rank, the plus forms have offset coefficient vectors \((\pm1,0),(0,\pm1)\) in \((v,w)\). For two opposite vectors use the corresponding rotated offset with a nonzero transversal coefficient; for a cross pair the line through the plus vectors does not contain the first matching minus vector (substitution gives one of \(a/d+b/d,-a/d+b/d,a/d-b/d\), up to signs, and it is not the required \(\pm1\) on this compact positive angle interval).

For any fixed actual root the total lifts over all angles are \(O(M^2)\). For any one fixed exact score cubeclass, there are at most \(M^{1+o(1)}\) possible ordered physical chords, by the [primitive class count](support-fixed-e7-two-erasure-one-column-barrier.md#3-a-separate-uniform-exact-primitive-class-bound) and dilations (or the uniform fixed-root binary Thue bound). With the preceding two-root estimate, this gives \(M^{2+o(1)}\sqrt D\) ambient rows.

We also distinguish whole raw-gap ratio profiles between rows. Put \(h_i=x_i-y_i\) in the four displayed slots. The only proportional pair of their binary forms in \(v,w\) is
\[
 \frac{h_2}{h_3}=-\frac{a}{d+b}=-\frac{s-t}{s+t}.
\]
The other five pairwise determinants are nonzero for the compact interval (use \(0<a/d,b/d<1\) and \(a/d+b/d>1\)). For \(k=2,3\), fix any signed \(k\)-power class of a ratio \(h_i/h_j\), and consider a nonproportional pair at a fixed angle. After dividing out the actual gcd of the two gaps, their reduced positive magnitudes are \(D_1 r^k,D_2 s^k\). Their \(k\)-free parts are supported on primes of the fixed class, with \(M^{o(1)}\) distributions (take a polynomial-height class representative from any actual hit if needed). Restoring the gcd gives \(M^{1+o(1)}\) possible integer gap pairs, since
\[
 \sum_{m\le O(M^{1/k})} O(m)\,\frac{O(M)}{m^k}\ll M\log(2M).
\]
Two independent gap forms determine \(v,w\), and \(u\) has \(O(M)\) choices. Thus the nonproportional pairs contribute \(D M^{2+o(1)}\) rows per fixed class. For the proportional pair, \(s-t,s+t\) are coprime and of height \(O(\sqrt D)\); a fixed class permits \(D^{1/k+o(1)}\) primitive fractions, hence angles, contributing \(M^{3+o(1)}D^{-1+1/k}\) rows. Altogether any such class is seen at most
\[
 M^{o(1)}(D M^2+M^3/\sqrt D).
\]
One can first remove occurrence of any fixed or subpower prescribed menus from the ambient population at negligible cost; in particular remove trivial square/cube classes of these gap ratios. In the later conflict graph compare any of the six ratios from one row to any from the next, with inverses included if desired.

Use four disjoint root-scale banks of primes \(p\equiv11\bmod12\) in \([Q,2Q]\) of size \(\gg Q/\log Q\). Such \(p\) are inert for the cube map and satisfy \(p\nmid d\) for all these primitive rotations, because \(-1\) is nonsquare modulo \(p\). Fix an allowed \(p\), a row \(R\), and a column \(i\) with its score \(g_i(R)\not\equiv0\pmod p\) (any fixed orientation sign is permitted). For a possible row \(R'\) of a given angle, prescribe that its \(i\)-th score be congruent, and that any one of its eight actual slots have one specified raw residue (possibly the negative of a raw residue of \(R\)). These congruences give \(O(p)\) parameter triples modulo \(p\). Indeed \(x_i',y_i'\) are independent linear forms over \(\mathbf F_p\): in the Gaussian short basis their nonzero difference coefficients have size \(O(\sqrt D)<p\), and their \(u\) coefficients are both one. If the pinned slot is independent of those two forms, use that slot as the third coordinate and count points on \(x^3-y^3=\text{unit}\). If dependent, the pin cuts a line in \((x,y)\); the smooth projective Fermat cubic has no line, so there are \(O(1)\) \((x,y)\) options and a free third coordinate. Each allowed triple has \(O((M/p)(M/(\sqrt D p))^2)\) physical parameter lifts by the short basis (both widths grow past \(p\)). Thus per angle the cost is \(O(M^3/(D p^2))\), and over all angles \(O(M^3/p^2)=O(Q^4)\). This uniform residue-fibre improvement is what permits a signed mask across the *whole* growing pool.

## 3. A common scale with many genuine private rows in one cell

For each actual row and each bank, forbid the \(O(1)\) primes dividing any of its eight nonzero roots or any sum/difference between two distinct roots in that row. All eight roots are then nonzero and pairwise distinct up to sign already within each row at every selected prime. This also ensures the chord scores are units at all the selected places (cube map a permutation). Pick \(C\) uniformly in an integer interval of length a sufficiently large constant times \(Q^4\), with \(C\asymp Q^4\). For each prime tuple impose the four native marks \(g_i\equiv7C^3\bmod p_i\), with \(g_i\) the chosen orientation of \(\gamma_i\). This is one class modulo \(\prod_i p_i\), with probability \(\asymp Q^{-4}\). Since \(7C^3\) exceeds the actual scores in absolute value, each actual row attaches to only \(O(1)\) prime tuples for a frozen \(C\).

Let \(Z_{\mathbf p}\) count accepted actual rows. Clearly \(\mathbf E_C\sum_{\mathbf p}Z_{\mathbf p}\ge Q^{6-o(1)}\), and \(\sum_{\mathbf p}Z_{\mathbf p}\ll Q^6\) for every \(C\). For two rows with all four corresponding exact scores different, each difference pins \(p_i\) at bounded divisor multiplicity; their summed attachment expectation is \(O(Q^{-4})\). If \(j\ge1\) axes coincide exactly, the expectation is instead \(O(Q^{-(4-j)})\). The preceding exact-fibre counts for one or at least two equal axes show those diagonals cost only \(Q^{6+2/3+o(1)}\) in total (the one-axis diagonal even costs \(Q^{5+2/3+o(1)}\)). Hence
\[
 \mathbf E_C\sum_{\mathbf p}Z_{\mathbf p}^2\ll Q^{8+o(1)} .
\]

Call two jointly accepted rows in a cell conflicting if they share an actual root, a score cubeclass, a class among their raw gap ratios (squares or cubes, as above), or **any** signed residue among their actual roots at **any** of the four places. Include self pairs and write \(D_{\mathbf p}\) for the count. The just-computed exact-axis diagonal cost can be used without the conflict test. On the all-exact-axes-different part:
- The first two exact conflicts cost at most \(\mathcal W M^{2+o(1)}\sqrt D\cdot Q^{-4}=Q^{6+2/3+o(1)}\).
- Gap-ratio profiles cost at most \(\mathcal W M^{o(1)}(D M^2+M^3/\sqrt D)\cdot Q^{-4}=Q^{22/3+o(1)}\).
- For a signed-residue collision at \(p_i\), fix \(R\) and \(p_i\) and use the \(O(Q^4)\) residue-fibre bound just proved. Allow \(O(Q)\) choices of \(p_i\), pin the other three primes by their nonzero exact differences, and pay \(O(Q^{-4})\) for the common \(C\). The bound is \(O(\mathcal W Q^5 Q^{-4})=O(Q^7)\).

Thus \(\mathbf E_C\sum_{\mathbf p}D_{\mathbf p}\ll Q^{22/3+o(1)}\). The substantial first-moment \(C\)'s have subpower probability by the deterministic \(O(Q^6)\) bound; Markov on these two moments selects a single such \(C\) with both upper bounds as stated. Discard very small cells, and cells with \(D_{\mathbf p}>Q^{10/3+o(1)}\), choosing the latter subpower threshold sufficiently above the second-moment losses. Such D-heavy cells carry a negligible proportion of the positive mass by Cauchy–Schwarz. For example, any fixed extra \(Q^\epsilon\) in the threshold yields a power-small removed fraction; diagonalize or use subpower slack for the \(o(1)\) formulation. This leaves \(Q^{4-o(1)}\) ambient cells with \(Z_{\mathbf p}\ge Q^{2-o(1)}\) and \(D_{\mathbf p}\le Q^{10/3+o(1)}\). The conflict graph in each has an independent set of at least \(Z_{\mathbf p}^2/D_{\mathbf p}\ge Q^{2/3-o(1)}\) true rows.

Choose one such cell. Its private roots fit in a support of size \(n\asymp Q\): joint residue privacy already bounds the pool size by \(O(Q)\), and we can take a smaller constant fraction if needed and pad with actual points in \([M,2M]\). A one-root-per-residue mask can always retain the displayed roots at each selected prime, since the displayed pool is already injective up to sign there. The original prescribed score classes, exact moments, long primitive ratios and raw profile claims concern these same actual rows, not additional reduced data.

## 4. The actual complete circuits and what they disprove

Each true row has its four normalized \(V_j\) on the fixed \(E_7\) over Kummer fields, with independent nontrivial per-row classes. Across the displayed pool the classes are distinct and the points non-torsion. The usual distinct-character argument makes every nonempty signed column sum with coefficients \(\pm1\) nonzero in characteristic zero. All the points reduce compatibly at all four designated inert places; only at each column's own place does its scalar reduce to the common \(C\).

Apply the [same bounded-size four-place pigeonhole](support-projected-fixed-curve-four-place-private-common-denominator-circuits.md) to a true private pool of the size just proved. It gives complete simultaneous circuits, with the same signed pattern at all sixteen places and with every column's characteristic-zero boundary genuinely nonzero; hence the common \(p_1p_2p_3p_4\) divides all four denominator norms. One may use the [extra first-native-gap key](support-fixed-e7-native-first-gap-two-erasure.md) as well, increasing the fixed word length as there. The quadratic rotation construction, powerclass bounds and raw masks above are intrinsic to these original rows, not to isolated column completions.

[Finite arithmetic regression](../experiments/check_support_fixed_e7_full_variable_rotation.py) checks the auxiliary valuations and two actual rows with different rotations, \(M=10^6\), primes \((563,587,599,647)\), common \(C=99438317611\). Their 16 genuine roots are jointly signed-residue-private, both moment equalities hold exactly, and eight distinct prime-valuation directions certify all eight score Kummer classes jointly independent. It also checks non-torsion by comparing good-reduction orders and disjoint raw ratio classes. The finite example tests preparation of the full cell, not itself a circuit; the growing proof and pigeonhole supply the full circuits.


## 5. Stronger weighted-centre variant: nonzero square defect and a near-linear private pool

The preceding unweighted angle construction happens to preserve the second ordinary moment as well. That restriction is **not** necessary. There are growing full cell circuits satisfying all the same privacy conditions and signed ordinary defect zero, but with a **nonzero square defect of size \(\asymp M^2\)**. This avoids the exact joint moments \(1,2,3\) diagonal. The private pool improves to \(Q^{1-o(1)}\) and every primitive root-pair height and gap can be at least \(M^{1-\eta}\), for any fixed \(\eta>0\). The construction still chooses the sparse support only after choosing one cell, so this is not a global excess.

Use the following four opposing pairs, with the order of the right roots as displayed:
\[
 \begin{split}
 &(25u+30v,\ 25u+6V),\qquad (25u-30v,\ 36u+5W),\\
 &(36u+25w,\ 25u-6V),\qquad (36u-25w,\ 36u-5W),\\
 &V=3v+4w,\qquad W=-4v+3w .
 \end{split}
\]
The two ordinary sums coincide. The cubic sums coincide because \(25\cdot30^2=36\cdot25^2\), \(25\cdot6^2=36\cdot5^2\), and \(V^2+W^2=25(v^2+w^2)\). But direct expansion of the actual square defect gives
\[
 U=\sum_i(x_i^2-y_i^2)=176(v-2w)(2v+w).
\]
Take \(u\) in a fixed subinterval of \((M/22,M/20)\), \(v\) a small positive constant fraction of \(M\), and \(w/v\) close to \(2.1\), with independent positive side-lengths \(\asymp M\). Then all eight actual roots lie in \([M,2M]\), with pairwise separations \(\gg M\), and \(U\asymp -M^2\). The four actual ordinary gaps now have forms
\[
 12v-24w,\quad -11u-10v-15w,\quad 11u+18v+49w,\quad -20v-10w .
\]
Every two are independent. Thus this variant has neither the fixed-angle proportional-gap issue nor the need for a variable-angle lattice. For cubeclass witnesses take the same auxiliary primes \(r_i=(13,19,31,37)\), but the seeds \((1,0,4),(0,1,0),(0,1,9),(0,1,9)\) in their separate rings modulo \(r_i^2\). Exact substitution as before gives valuation one only on the intended score. These finitely many fixed CRT restrictions leave \(\asymp M^3\) distinct positive actual rows.

For completeness the counting changes are as follows. All 28 pairs of physical root forms have rank two. For \(i<j\), already the three forms \((x_i,y_i,x_j)\) have nonzero determinants \(36000,18420,33420,-1700,-30700,32400\) in lexicographic pair order. Thus a fixed root costs \(O(M^2)\) lifts, a fixed ordered pair \(O(M)\), one fixed exact score \(M^{1+o(1)}\), and two fixed exact scores \(M^{o(1)}\). The all-slot gcd deletion at cutoff \(M^\eta\) costs \(O(M^{3-\eta})\), and the finite torsion-slope cuts cost \(O(M^2)\). A fixed cubeclass costs \(M^{2+o(1)}\); any fixed raw gap ratio class modulo squares or cubes likewise costs \(M^{2+o(1)}\), by the primitive gap-pair count and the independent linear forms. A fixed nonzero exact \(U\) has just \(M^{o(1)}\) possible \(v,w\) from its displayed split product, then \(O(M)\) choices of \(u\). So we may also make every exact \(U\) distinct between rows of the selected pool, and require it be a unit at all four selected primes (preexclude its boundedly many divisors).

Apply the same averaging with \(\asymp M^3=Q^6\) ambient rows. The same \(\mathbf E\sum Z_{\mathbf p}^2\ll Q^{8+o(1)}\) holds. The exact root, cubeclass, ratio and square-defect conflicts cost at most \(Q^{6+o(1)}\) after the four-prime co-bin, with the exact-score-axis coincidences charged separately as before. For a signed-residue collision at one fixed native \(p_i\), the fixed root form and smooth native Fermat-score condition still give \(O(p_i)\) residue triples in \(u,v,w\). Since all actual coordinate lengths are \(O(M)\), this is \(O(M^3/p_i^2)=O(Q^4)\) true lifts for the colliding row. Summing over the specified prime gives \(O(Q^7)\) for these weighted conflicts by the same three-divisor / one-free-mark argument. Thus \(\mathbf E\sum D_{\mathbf p}\ll Q^{7+o(1)}\), and the argument of Section 3 yields a cell with \(Z_{\mathbf p}\ge Q^{2-o(1)}\), \(D_{\mathbf p}\le Q^{3+o(1)}\), and therefore a fully private pool of \(Q^{1-o(1)}\) **true** rows. All subsequent group circuits and the first-gap strengthening run without any change; no grouping across independent completions is involved.

The same linked regression checks the weighted auxiliary certificates and two weighted integer rows on a single scale \(C=973307251\) at primes \((167,179,191,227)\). Their actual signed ordinary defects are both zero while their exact \(U\)'s are the different integers \(-424525020832\) and \(-543728942592\), units at all four primes, and the entire eight-class/sixteen-root privacy checks pass again.


### A global cut that still pays both displayed families

Both constructions above have a further ordinary symmetry not included in the local circuitry assumptions: their four plus roots and four minus roots can each be partitioned into two pairs with the **same two ordinary pair sums**. For the weighted construction these sums are \(50u,72u\); for the variable-rotation construction both are \(2u\). This entire sector is globally \(M^\epsilon n^4\) for an arbitrary positive true support, even if the square defect is nonzero.

Indeed, after a finite pairing choice, fix the actual plus quartet, hence its pair sums \(S,T>0\) and gaps \(d,e\). Its opposite pair gaps \(D',E'\) must satisfy
\[
 S(D')^2+T(E')^2=N:=S d^2+T e^2
\]
by the exact cube-pair identity \((S^3+3S d^2)/4\). If \(N=0\) both opposite gaps are zero. Otherwise multiply by \(S\) and count the positive norm \(SN\) of \(S D'+E'\sqrt{-ST}\); its principal ideal in the imaginary quadratic field divides \((SN)\), with uniformly subpower many ideals, and the imaginary quadratic unit group is bounded. This gives \(M^\epsilon\) opposite completions, since each pair's actual roots are determined by its sum and gap. Thus the witness is **not** an obstruction to an arithmetic argument that first pays this additional two-centre lane. In particular it is not evidence of any global scalar excess even though it refutes local statements made without this extra restriction.
