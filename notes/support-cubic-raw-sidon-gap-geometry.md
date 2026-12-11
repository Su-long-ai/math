# True raw-Sidon cubic octets: priced gap geometry and a short-direction obstruction

**Scope.** This is an absolute total count on actual eight-root collisions, not a signed/operator test and not an unrestricted bound. Raw Sidon alone does not imply that an original record has a short two- or three-gap direction in a prescribed physical pairing. The example below does not disprove the fifth-moment target, or a possible theorem about an excess-weighted set of records.

Let \(P\) be a fixed integer cubic, \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), and let \(T=T_8(A)\) count ordered equality of sums of four \(P\) values. Write \(L=M^{o(1)}\) for arbitrary fixed subpower losses, and put
\[
 r(h)=\#\{(x,y)\in A^2:x-y=h\},\qquad R=\max_{h\ne0}r(h).
\]
All gap roles below are differences of the original raw roots in specified disjoint slot pairs; their cubic signs can be arbitrary. In particular for \(R>1\) we do not assume any bound on multiplicities of raw *sums*.

## 1. Two and three original gap directions

A two-slot score \(P(x)\pm P(y)\) has \(L\) representatives except a single exact value for each sign. Indeed the fixed affine transformation \(u=3a x+b\), for \(P(X)=aX^3+bX^2+cX+d\), reduces to \(f(u)=u^3+\kappa u\); the new binary score factors as \((u\pm v)(u^2\mp uv+v^2+\kappa)\). Zero transformed score has at most \(O_P(n)\) representatives: the appropriate diagonal or reflection, and a fixed positive definite quadratic locus. Four signed slots have at most \(Ln^2\) realizations of any integer score by separating into two pairs. Thus \(T\le Ln^6\); Fourier Cauchy gives a uniform six-slot bound \(I_6\le \int |F|^6\le L n\sqrt T\), for \(F(\theta)=\sum_{x\in A}e(P(x)\theta)\). A physical sign or exact-level constraint never changes this absolute moment bound. In particular any specified exceptional pair accounts for at most \(Ln^5\) genuine octets by this six-slot bound. Repeated roots on prescribed raw gaps can also be deleted at this price.

* If the first two gaps \((h,k)\) have reduced rational slope of height at most \(J\), there are \(O(MJ)\) possible gap pairs: a primitive signed vector of height \(j\) has \(O(j)\) choices and at most \(O(M/j)\) integer multiples. Hence the genuine absolute count on these two pairs is at most
  \[
                             L R^2 n^2 M J.                                  \tag{1}
  \]
  Independently, if \(\gcd(|h|,|k|)\ge D\), sum \((M/d)^2\) over \(d\ge D\) to obtain \(L R^2 n^2 M^2/D\). Both bounds apply to the *same* actual four roots and no modulus is introduced.
* Three nonzero disjoint gaps obeying a nonzero primitive integral linear relation of coefficient height \(\le J\le 2M\) cost at most
  \[
                         L R^3 M^2 J^2+Ln^5.                                 \tag{2}
  \]
  For a fixed coefficient triple of height \(j\), use a coefficient of absolute value \(j\) to eliminate its gap. The other two coefficients give a surjective map from \((\mathbb Z/j)^2\) onto \(\mathbb Z/j\), by primitivity. There are \(j\) permissible residue pairs and \(O(M^2/j)\) integer lifts in the gap box. Summing over the \(O(j^2)\) coefficient triples of height \(j\) gives \(O(M^2J^2)\) gap tuples. Their six original roots have at most \(R^3\) readings. The final literal binary score is fixed, and only its one already-paid exceptional value is not divisor-thin.
* More generally, give a menu of \(J\) rational irreducible plane curves of bounded degree, each of degree at least \(d\ge2\), for the two original gaps \((h,k)\). The count is at most
  \[
                              L R^2 n^2 J M^{1/d}.                            \tag{3}
  \]
  [Bombieri–Pila, Duke Math. J. 59 (1989), Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf#page=17) is coefficient-independent on an integral square of side \(4M+O(1)\); for a geometrically reducible rational irreducible curve, rational points lie in intersections of the conjugate components and contribute boundedly many by Bézout. The other four true roots have the fixed four-slot score bound. The same estimate **plus \(Ln^5\)** works if the menu is chosen after two other physical roots have been fixed, before seeing the four gap roots: enumerate the \(n^2\) true prefixes instead and use the final nonexceptional binary score bound. For lines use their primitive step, i.e. at most \(1+O(M/j)\) integral points for primitive direction height \(j\); (3) does not count arbitrary lines as curves of degree two.

At \(M\asymp n^2,\ R\le L\), (1) reaches the fifth scale for \(J\le n\), (2) for \(J\le n^{1/2}\), and (3) for \(J\le n^{3-2/d}\). A Dirichlet relation on three size-\(M\) integers can always be found with height \(O(\sqrt M)\); this threshold does not meet (2).

There is also an unmasked refinement of the two-gap counts when repetitions are uneven. For any actual gap-pair graph of \(E\) edges and max row/column degree \(\Delta\), restrict to vertices whose multiplicity is positive and write \(r(h)=1+\rho(h)\). The four-root lift count is \(\sum_{(h,k)}r(h)r(k)\le E+2\Delta\mathcal R\): both linear sums are bounded by \(\Delta\sum_h\rho(h)\), while Cauchy on the edge set bounds the quadratic sum by \(\Delta\sum_h\rho(h)^2\). Here \(\mathcal R=\sum_{h\ne0}r(h)(r(h)-1)\). The true short-slope graph has max degree \(LJ\), since for fixed \(h\) its primitive numerator divides \(h\), and then the primitive denominator has only \(O(J)\) possibilities. The large-gcd graph has max degree \(LM/D\), by enumerating large divisors of the fixed \(h\). On each irreducible nonlinear plane curve each fixed horizontal or vertical coordinate has \(O_{\deg}(1)\) opposite coordinates; a rational irreducible curve cannot contain an entire such line unless it is that line. Thus the respective bounds, still with the original four other slots, are
\[
  L n^2 J(M+\mathcal R),\qquad
  L n^2(M^2+M\mathcal R)/D,\qquad
  L n^2 J(M^{1/d}+\mathcal R).
\]
The last bound also has the two-prefix version, plus its exceptional \(Ln^5\). In particular the maximal-gain short-slope window at critical height tolerates \(\mathcal R\le L n^2\), with no max-multiplicity pruning.

For deletion on more general roles, put \(\mathcal R=\sum_{h\ne0}r(h)(r(h)-1)\). Deleting all \(r(h)>R_0\) from any physical gap role costs at most \(L(\mathcal R/R_0)n\sqrt T\), for integral \(R_0\ge1\), since \(r(h)-1\ge R_0\) and each literal pair has the above six-slot receiver. This is an absolute deletion before using the multiplicity \(R_0\) on the remaining roles. In particular \(R_0=1\) is available with power-small relative loss for \(T\ge n^{5+\delta}\), \(\mathcal R\le n^{(3+\delta)/2-\epsilon}\), at polynomial height. It does not require pruning away any entire raw subalphabet.

## 2. Fixed-rank score box with actual raw-Sidon points

For a supplied possibly nonproper progression of fixed rank with lengths \(H_i\), let \(V=\prod H_i\), \(\ell=\max H_i\), \(S=V/\ell\). With the same raw alphabet \(A\), the number \(m\) of actual roots whose scores belong to it satisfies
\[
                 m\ll L\big[S+\sqrt R\,(SV)^{1/6}\big].                     \tag{4}
\]
For rank one this is \(L(1+\sqrt R V^{1/6})\). A raw Sidon box count does not refer to one selected unit congruence class.

Use the same one-representation-per-root normalization, dyadic raw shell \([N,2N]\), longest stride \(q\), and exact conductor groups as in [the long-axis cubic occupancy proof](https://github.com/Su-long-ai/math/blob/75e01609/notes/support-fixed-rank-long-axis-cubic-occupancy.md), §§1–3. If \(V\ge M^3\), the trivial raw Sidon bound \(O(1+\sqrt{RM})\) already gives (4). In rank one, the real inverse length on each component is \(O((qV)^{1/3})\), and the nearest-root CRT argument covers all actual roots by \(L\) raw residue classes of pitch \(\gg q^{1/3}\). On **each** class an interval of length \(B\) at pitch \(d\) admits \(O(1+\sqrt{RB/d})\) actual roots, by counting its ordered nonzero differences. This proves the rank-one claim.

For larger rank, each actual coefficient row has raw width \(O(\min(N,q\ell/N^2))\) and at most \(L\) raw classes of common pitch \(\gg q/d(c)^\theta\), where \(\theta=2/3\) in the pure case, \(1/2\) otherwise. Apply the same Sidon difference packing on every class and sum them. The actual row bound is now
\[
 L\left[1+\sqrt R\,d(c)^{\theta/2}
                      \min(N/q,\ell/N^2)^{1/2}\right].
\]
For the full affine span groups the cited kernel-index argument applies to \(d(c)^{\theta/2}\) just as to \(d(c)^\theta\), since \(d^{\theta/2}g/d\le g^{\theta/2}\) for \(g\mid d\). Thus their total is \(L[S+\sqrt R\, S\sqrt\ell\,g_0^{\theta/2}/N]\), on the same roots all congruent to a single score modulo the common conductor \(g_0\) of that proof. Independently those roots have a common-pitch CRT cover, so their total is \(L(1+\sqrt R \sqrt N\,g_0^{-1/6})\) in the pure case, \(L(1+\sqrt R \sqrt N\,g_0^{-1/4})\) otherwise. The minimum of nonconstant terms in the pure case is bounded by the first term to power \(1/3\) times the second to power \(2/3\), yielding \(\sqrt R(SV)^{1/6}\). In the nonpure case their geometric mean is \(\sqrt R(SV/N)^{1/4}\); minimize also against the trivial shell bound \(L(1+\sqrt{RN})\) to get the same conclusion. Deficient groups use the same lower-rank enclosing progression of volume \(O(V)\), retaining the long axis (longest side at least \(\ell\)); hence its \(S'\ll S\). The number of groups at every fixed rank is \(L\). This gives (4).

In the critical balanced rank-two scale \(V\asymp n^{3-\delta}\), \(M\asymp n^2\), (4) becomes
\[
          L\left[n^{(3-\delta)/2}+\sqrt R\,n^{(3-\delta)/4}\right].
\]
The first term is discrete: one point per occupied short coefficient row. A near-maximal *raw* difference support \(|A-A|\asymp n^2\) does not directly reduce the number of occupied *coefficient* rows. Dropping the first term, or treating CRT packing as one unit class, would reverse this quantifier. Thus (4) alone does not price the balanced range for \(0<\delta<1\). A sufficiently short supplied transverse side, or genuine cross-row arithmetic with the cubic values, is still required.

## 3. A proper cube octet with no paid-scale short three-gap relation

The same pure cubic can have a proper eight-root equality in a strict Sidon alphabet of critical size, for which one specified physical pairing has **no** short relation in its first three gaps. This is a single-record obstruction to any assertion that Sidon or large raw difference support supplies the angle in (1)–(2).

Take constant shores \((1,12,2,24)\) and \((9,10,18,20)\), and add \(\Lambda(a,b,c,d)\) to both, componentwise. By equating coefficients of \(\Lambda\) the exact cube equality persists if
\[
 -20a+11b-80c+44d=0,\qquad -4a^2+b^2-8c^2+2d^2=0.
\]
Use the rational conic parametrization \(a=11-4c,\ b=20-4d,\ d=2c+v,\ c=(-9v^2+80v+42)/(16+36v)\). At \(v=-1\) the shape is \((32,104,47,74)/20\). Its four coordinates are positive, their six unordered distances are distinct, and their cubes in increasing order are superincreasing. The four quadratic signed coefficients, apart from their common constant, are \((-8192,21632,-35344,21904)\); no nonempty proper subset has zero sum. These strict inequalities and nonvanishings hold on a fixed interval about \(-1\).

Pair left slot \(i\) to right slot \(i+1\) cyclically. Thus the first three gap leading terms are \(a-b,b-c,c-d\). After clearing \(16+36v\) their numerator polynomials by decreasing degree have coefficient rows
\[
 \begin{pmatrix}108&60&24\\-63&-64&-58\\-27&-96&-42\end{pmatrix},
 \qquad\det=-272160.
\]
Given a large parameter \(J\), choose a prime \(Q\asymp J\) greater than \(J\) times a fixed absolute coefficient bound, and set \(v=(-Q+1)/Q\). Every nonzero relation of height \(\le J\) would give a nonzero numerator polynomial with nonzero leading coefficient of size \(<Q\); the rational root theorem rules out this root of reduced denominator \(Q\). Multiply the shape by the positive common denominator \(Q|16Q+36(-Q+1)|\asymp Q^2\) so that all four slopes are integers. Take integral \(\Lambda\asymp J\) with a sufficiently large fixed constant. Each possible relation now has a nonzero integer leading term times \(\Lambda\), exceeding the total intercept error \(O(J)\). Moreover \(\Lambda\) can simultaneously be chosen so that every pair of the first three gaps has gcd \(\le J^\epsilon\), for any fixed \(\epsilon>0\). Write the gaps as \(\Lambda A_i+c_i\), with \((c_1,c_2,c_3)=(-9,-6,-18)\). Each pairwise gcd divides the fixed nonzero integer \(A_i c_j-A_j c_i\); it is nonzero by continuity from the shape at \(-1\). For any of its divisors \(d\ge J^\epsilon\), the congruence \(d\mid \Lambda A_i+c_i\) is empty unless \((d,A_i)\mid c_i\), and otherwise leaves a single class of period \(d/(d,A_i)\gg d\). The \(J^{o(1)}\) possible large divisors therefore eliminate \(o(J)\) choices of \(\Lambda\) in a fixed interval \([C J,2C J]\). The eight actual roots have height \(M_J\asymp J^3\); there is no nonzero relation of height \(\le J\asymp M_J^{1/3}\) among these gaps.

For large \(\Lambda\) the eight true roots are strict Sidon. The four same-group raw absolute gaps are \(8,2,16,4\). The six inter-group leading distances are distinct and ordered for large \(\Lambda\), and within any fixed inter-group distance the four offsets are distinct because the two within-group spans are different. Heights of integer slopes are \(\asymp Q^2\), and uniform separation of the normalized leading distances dominates bounded intercepts. The octet is proper: any subsum with different signed counts of the slope groups has nonzero cubic leading term by superincrease; a nonempty proper subsum with matching signed counts instead has nonzero quadratic leading term by the coefficient test above. Uniformity near \(v=-1\) handles the lower terms.

One can put this octet \(P_*\) inside a true strict Sidon \(A\subset[1,C M_J]\) with \(n\asymp \sqrt{M_J}\). Start with \(\asymp\sqrt{M_J}\) points of the explicit strict Sidon set \(B=\{2p i+(i^2\bmod p):0\le i<p\}\) for a prime \(p\asymp\sqrt{M_J}\), translating positively. Equality of two sums forces equal ordinary index sums (no low-digit carry), and equal index square sums modulo \(p\), which fixes the unordered index pair. Remove \(B\cap P_*\). A nontrivial mixed Sidon conflict is a four-term pair-sum equality. If at least two of its slots are planted, the remaining one or two points of \(B\) are forced or form a specified sum/difference fiber of bounded size; delete boundedly many points. If it involves one planted slot and three \(B\) slots, fixing any one \(B\) point leaves a prescribed sum/difference in \(B\), or a direct equality \(2b=f+b'\) involving one repeated slot. Thus the conflict hypergraph has bounded degree. Retain a constant fraction of its \(B\) vertices via greedy independence, leaving the planted octet. Both the original height range and \(|A-A|\asymp n^2\) hold. Since the paid \(J\) in (2) is \(\ll M_J^{1/4}\) at this scale, the example lies genuinely outside it; the pairwise reduced heights are \(\gg J^{3-\epsilon}\), so it also lies outside (1)'s paid \(J_{\rm pair}\ll n\) among the specified first three gaps. No large eighth moment is asserted for this particular alphabet. The obstruction is just to an automatic per-record short-direction inference.

## 4. Exact check

The companion GitHub regression checks the polynomial coefficient determinant, a full eight-root equality, properness over all nonempty proper subsets, distinct raw differences, a true repeated-gap graph estimate, absence of a bounded relation in the physical gaps, the pairwise reduced heights, and embedding with conflict removal in an actual Sidon set. It does not substitute for the asymptotic count or prove any excess.


## 5. An all-pairing obstruction, at the Dirichlet scale

The preceding one-chart calculation has a stronger geometric version: there are strict Sidon alphabets of critical size \(n\asymp\sqrt M\) containing a genuine proper eight-root pure-cube equality such that **every** pair of physically disjoint marked gaps has reduced height \(\asymp M\), and **every** triple of physically disjoint marked gaps has no nonzero integer relation up to a fixed small multiple of \(\sqrt M\). Thus neither low-ratio supply nor a three-gap gain holds per original record, even if the pairing is chosen afterward. This is still just an obstruction to per-record supply, not a counterexample beyond the fifth scale.

Start with one fixed sufficiently large positive exact cube octet from §3, doubled to make the four actual centers integral. Pair within the left shore as its first two, last two original slots and do the same on the right shore. Write the two raw roots of group \(i\) as \(c_i\pm t_i\) and let \(\epsilon=(1,1,-1,-1)\). The centers are distinct, nonzero, and \(\sum_i\epsilon_i c_i^3\ne0\). Indeed at the initial nearby shape of §3 the two consecutive sum slopes are different, while within each matched center the left center is strictly smaller than the right (by \(6\), respectively \(12\), after doubling the roots). Conserving the exact original sum of four cubes is precisely the affine quadric
\[
 \sum_{i=1}^4 \epsilon_i c_i t_i^2=-\tfrac13\sum_{i=1}^4\epsilon_i c_i^3 .
\]
Its projective closure in \(\mathbb P^4\) is smooth because all five diagonal coefficients are nonzero. Let \(O\) be the original rational point of this quadric. Positivity, raw Sidon, and absence of vanishing proper signed subsums hold in a real neighborhood of \(O\), since each is a finite set of strict inequalities or polynomial nonvanishings at \(O\).

Every possible oriented raw gap is an affine linear form in the four variables \(t_i\). Any triple of disjoint raw gaps gives three linearly independent affine forms. For a dependence of the variable parts, construct the graph on groups with one edge per gap and retain only edges having nonzero coefficients in that dependence. A within-group loop comes from both roots of that group and forces its coefficient to be zero, since no other gap can use either endpoint. A vertex of degree one also forces its edge coefficient to zero. The remaining graph has degree two, so with at most three edges it consists of a single 2-cycle or 3-cycle. On an oriented cycle, the two original slots used at a vertex carry opposite \(t_i\) signs; canceling the variable coefficient forces the adjacent edge coefficients to be negatives of one another. An odd 3-cycle is impossible. In a 2-cycle the constant contribution is then a nonzero multiple of twice the difference of its two distinct centers. Hence no dependence of the affine forms is possible; the same argument covers two disjoint gaps.

Choose one rational projective 2-plane through \(O\) with all of the following generic conditions.

1. Its intersection with the quadric is a smooth conic. To see nonempty openness, represent \(O\) by an isotropic vector; extend by a vector pairing nontrivially with that one, and then append a nonisotropic vector in their orthogonal complement.
2. For each disjoint triple of gap forms their restrictions to the plane remain independent. The three linear coordinate evaluations at \(O\) are not all zero; by their independence in the ambient vector space, two more vector evaluations can be chosen so the three evaluations are independent.
3. For each disjoint pair the conic avoids the simultaneous zero of the two gap forms. Those zero hyperplanes intersect in a projective 2-plane, not contained in the smooth projective 3-quadric (a nondegenerate form in five variables has maximal totally isotropic vector dimension two). Hence their intersection with the quadric has dimension at most one. It does not contain \(O\). In the dimension-four family of projective 2-planes through \(O\), those meeting a fixed point distinct from \(O\) form a dimension-two family. The incidence to this curve has dimension at most three and does not fill the family.

These are finitely many nonempty Zariski opens in an irreducible rational Grassmannian, so they can be achieved simultaneously by a rational 2-plane. The conic is rational with point \(O\); parameterize its normalization by a pair of homogeneous variables, chosen so the affine parameter \(v=0\) maps to \(O\) with nonzero homogenizing denominator. Use quadratic homogeneous coordinate polynomials with no common root over \(\overline{\mathbb Q}\), clearing the fixed rational coefficients. The numerator of a raw gap is a homogeneous binary quadratic. For every disjoint triple the three numerator forms are independent: a homogeneous linear form on the plane vanishing identically on the smooth conic must be zero. For every disjoint pair the quadratic forms have no common projective root by condition 3.

For large \(J\) choose a prime \(Q\asymp J\) bigger than \(J\) times a fixed bound for all three-form coefficient linear combinations of unit height. Set \(v=1/Q\) and take the actual eight roots by evaluating the quadratic raw numerators at \((1,Q)\), multiplying by the common sign of the homogenizing denominator so they are positive. This is a common scaling of the octet on the conic, so the cube equality, properness and strict Sidon survive, and \(M\asymp Q^2\). For every disjoint triple a putative integer relation of height \(J\) produces a nonzero polynomial of degree at most two in \(v\), with leading nonzero coefficient of size \(<Q\). The rational root theorem excludes \(1/Q\). For every disjoint pair, the values of the two numerator forms at \((1,Q)\) have gcd bounded by a fixed integer: their dehomogenizations at first coordinate 1 are coprime, so an integral Bézout combination is a nonzero constant. The absolute nonzero raw gaps have size \(\asymp Q^2\) since they do not vanish at \(O\); thus each reduced ratio has height \(\asymp M\). Finally apply the same actual Sidon embedding as in §3 at size \(n\asymp\sqrt M\).

This construction addresses (1) and (2) even if the disjoint pairing is chosen after seeing the eight roots. It does not give a statement about four simultaneous gaps: on a conic all gap numerators are in a three-dimensional vector space. It also does not produce many original formulaically different collisions in the same large alphabet. An excess-sensitive proof must use global collision mass, not just existence of one record with four private roots on each side.

**Validation.** The first direction and weighted-gap check was run on [GitHub Actions 48795729664](https://github.com/Su-long-ai/math/actions/runs/48795729664), PASS at commit 2a9442c133cd00ef9fed618f2bbc95e0e028fc0f. The additional regression constructs a rational plane using the actual strict-Sidon octet, checks all disjoint pair binary resultants and all disjoint triple numerator determinants, then checks the full physical equality and properness again on the new conic.

[GitHub Actions 48796152618, job 150021724962](https://github.com/Su-long-ai/math/actions/runs/48796152618/job/150021724962), PASS at 3120fda03136a6ed9a5d085d649222172acd494e: all 210 physical disjoint-pair resultants and 420 disjoint-triple determinants are nonzero; 52,080 literal short coefficient relations tested, none zero. The same 1,273-bit positive cube octet satisfies all 254 proper-subsums and raw Sidon checks. The separate finite embedding keeps 88 strict Sidon roots after removing 21 actual conflicting background points. The latter is a small arithmetic check, not the critical asymptotic augmentation.
