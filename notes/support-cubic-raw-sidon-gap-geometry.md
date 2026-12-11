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
