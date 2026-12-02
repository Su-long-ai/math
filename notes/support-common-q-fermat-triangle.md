# Common switched-prime Fermat triangles: group fibres, a cubic character, and exact Kummer independence

**Proved, scoped to positive pure cubes and a common inert switched prime.** This complements the [actual triangular strip](support-triangular-strip-and-physical-gap-primitivity.md) and [arbitrary translation dispersion](support-uniform-elliptic-translation-dispersion.md). It uses no supplied translate or low curve menu. It is not an unrestricted scalar eighth-moment bound.

## 1. The three mismatches are pair sums, not a telescoping curl

Let the three fixed top chords be \(T_i=(x_i,y_i)\) with \(a_i=x_i^3-y_i^3\). An actual row is \(C_i(c)=(z_i,w_i)\), \(i=0,1,2\), with exact scores \(c+a_i-a_0\). Put \(u=a_0-c\ne0\). In this section the same fixed prime \(q>3\), \(q\equiv2\bmod3\), divides every retained \(u\). As in the source, assume the physical roots have injective cube scores modulo \(q\), all relevant root scores are units, each \(a_i\not\equiv0\bmod q\), the two switched pair sums in each column are nonzero mod \(q\), and all physical roots in a row including the top are distinct.

On the Fermat elliptic curve \(E_1:X^3+Y^3=Z^3\) with origin \([1:-1:0]\), write \(P_i\) for the normalization of \((x_i,w_i)\), and \(Q_i\) for the normalization of \((y_i,z_i)\) by their common cube sum modulo \(q\). Here cube roots in \(\mathbb F_q\) are unique. Put \(B_i=P_i-Q_i\in G=E_1(\mathbb F_q)\). The quotient \(\rho=[X:Y]\) is a bijection \(G\to\mathbb P^1(\mathbb F_q)\): unique cubing gives the third coordinate over each finite quotient, and the only rational infinity point has quotient \([1:-1]\).

The row/column order on the actual face \(i,j\), \(i<j\), is the one with first sign grid \(((x_i,w_i),(y_j,z_j))\) and second grid \(((y_i,z_i),(x_j,w_j))\). The actual between-sign translation mismatch is therefore
\[
  \Delta_{ij}=(Q_j-P_i)-(P_j-Q_i)=-B_i-B_j.
\]
This identity does not assert literal equality of the two translations. In particular
\[
  \Delta_{12}-\Delta_{01}-\Delta_{02}=2B_0
\]
and the other two permutations follow. The kernel of the map from the three column labels to the three face labels is the diagonal copy of \(G[2]\). In fact \(\#G[2]=2\), since in the model \(Y^2=X^3-432\) there is one root of \(X^3=432\) in \(\mathbb F_q\).

For any fixed \(i\), the cubic-score and Hessian ratio calculation of [the translation note](support-disjoint-translation-incidence.md) gives
\[
   \rho(B_i)=-H(r_i,k_i),\qquad
   H(r,k)=\frac{rk(r+k)+1}{r^2k^2+r+k},\quad r_i=x_i/y_i,\quad k_i=z_i/w_i .
\]
Here \(r_i^3\ne1\), and the raw Hessian cancellation \(k_i=r_i\) is excluded by \(q\)-score injection and the distinct physical endpoints. The displayed map has degree \(2\) since for \(r\ne0,\ r^3\ne1\) its numerator and denominator are coprime and share no leading root at infinity. At a given \(k_i\), the prescribed nonzero chord score \(a_i\bmod q\) uniquely fixes both endpoint cubes (their ratio is \(k_i^3\)). Global \(q\)-score injection then gives the actual chord, whose exact score uniquely fixes \(c\). Hence a \(B_i\)-fibre has size at most \(2\). Both \(2B_0\) and the whole face vector have physical row fibres of size at most \(4\).

For arbitrary complex physical weights \(w_c\), normalized group-character orthogonality now gives the two actual estimates
\[
 \mathbb E_{\chi\in\widehat G}\left|\sum_c w_c
   \chi(\Delta_{01})\chi(\Delta_{02})\overline{\chi(\Delta_{12})}\right|^2
       \le4\sum_c |w_c|^2,
\]
\[
 \mathbb E_{\chi_{01},\chi_{02},\chi_{12}\in\widehat G}
   \left|\sum_c w_c\prod_{i<j}\chi_{ij}(\Delta_{ij})\right|^2
       \le4\sum_c |w_c|^2 .
\]
The independent face characters pull back to column characters by products on the two incident faces; this homomorphism has index and kernel at most \(2\). These are character averages, not an estimate for an externally selected frequency or coefficients depending on that choice.

## 2. A specified, normalization-free character of order three

Let \(\zeta\) be a primitive third root of unity in \(\mathbb F_{q^2}\) and let
\[
 F=(X+\zeta Y)/(X+\zeta^2Y),\qquad
 \chi_3(a)=a^{(q^2-1)/3}.
\]
The two numerator/denominator lines meet \(E_1\) triply at their two nonrational infinity flexes, so \(\operatorname{div} F=3(T_1-T_2)\). For \(P,Q\in G\) the divisor \([P]+[Q]-[P+Q]-[O]\) is principal, with a function defined over \(\mathbb F_{q^2}\) (e.g. the chord/tangent and vertical line quotient). These divisors are disjoint from \(T_1,T_2\). Applying [Weil reciprocity in Bruin, §4](https://pub.math.leidenuniv.nl/~bruinpj/tate-pairing.pdf#page=5) shows that \(F(P)F(Q)/(F(P+Q)F(O))\) is a cube in \(\mathbb F_{q^2}\). Thus
\[
 \theta_q(P)=\chi_3(F(P)/F(O))
\]
is a character. It has exact order \(3\): \(F\) is a fractional linear bijection from the rational quotient \(\mathbb P^1(\mathbb F_q)\) to the norm-one torus of order \(q+1\), and \(\chi_3\) on this torus has exact order \(3\) since \(3\nmid q-1\). In actual physical coordinates it gives
\[
 \theta_q(B_i)=\chi_3\left(
   \frac{(x_i+\zeta w_i)(y_i+\zeta^2 z_i)}
        {(x_i+\zeta^2w_i)(y_i+\zeta z_i)}\right).
\]
The alternating product of the three face \(\theta_q\) values is exactly \(\theta_q(B_0)\), since \(-2=1\bmod3\). No arbitrary cube-root choices or supplied curve charts appear.

The physical hypotheses are essential for the small fibres on a strip; purely modularly there is **no further rank identity**. At fixed admissible top roots and column scores modulo \(q\), independently select \(k_i\) in each coordinate outside \(O(1)\) exceptions, realize both roots by unique cubing, and exclude the \(O(q^2)\) triples with any additional forbidden raw alias. Each \(B_i\) has image size \(\gg q\), and the face map has bounded kernel. Thus \(\gg q^3\) distinct triples of face labels are possible on the full local modular locus. The original distinct horizontal marks \(p_{01},p_{02},p_{12}\) cannot be treated as three constraints in the same \(q\)-group.

## 3. Exact, arithmetic nonholonomy across many actual rows

Suppose the moving physical roots are private across rows as in the common-\(q\) branch. Over characteristic zero put
\[
 s_i=x_i^3+w_i^3,\quad s'_i=y_i^3+z_i^3,\quad
 \widetilde P_i=[x_i:w_i:\sqrt[3]{s_i}],\quad
 \widetilde Q_i=[y_i:z_i:\sqrt[3]{s'_i}],\quad
 \widetilde B_i=\widetilde P_i-\widetilde Q_i .
\]
Use real cube roots; \(s_i-s'_i=u\) holds exactly. For any fixed finite collection of these points the real cube roots can all be reduced to their \(\mathbb F_q\) roots simultaneously. Indeed choose independent classes among the \(q\)-unit radicands in the Kummer vector space over \(\mathbb Q(\zeta_3)\); their local root choices can be prescribed independently by the Kummer Galois automorphisms, and every other real root is a rational monomial in them. Thus at a suitable prime above \(q\) the exact points reduce to the preceding \(P_i,Q_i,B_i\).

A fixed rational cubeclass \(d\), at a fixed nonzero integral anchor \(x_i\), occurs for at most \(O_\eta(M^\eta)\) physical \(w_i\). Take a positive cubefree integer representative \(d\) and write \(x_i^3+w_i^3=d m^3\) with \(m\) integral. For \(d=1\), apply binary cube difference divisors. Otherwise \(w_i-m\sqrt[3]{d}\) is an integral element of fixed norm \(-x_i^3\). There are at most divisor-many ideals of that norm, uniformly in the field. For one such ideal the feasible generators differ by units of the pure cubic field; their embeddings and the inverses of the embeddings of one reference element are bounded by fixed powers of \(M\) by the nonzero norm. The unit rank is one, and the real logarithms of non-torsion units of degree at most three are uniformly bounded away from zero in absolute value by Northcott (as explained in the [existing cubeclass count](native-ternary-star-cubeclass-and-polynomial-degree-cut.md#1-a-cubeclass-of-the-ternary-score-is-thin-before-seeing-the-owner)). Each ideal therefore costs only \(O(\log(2M))\). The selfsame bound holds for \(s_i'\) at \(y_i\). Privacy turns it into a bound on the number of actual rows per class, with no height loss from the other two columns.

For each fixed \(i\), only \(O_\eta(M^\eta)\) rows can have torsion \(\widetilde B_i\). It is defined over a field of degree at most nine. The prime-to-\(5\) and prime-to-\(7\) orders inject under good reduction at those places, and the residue degrees are at most nine, so the possible torsion points lie in one finite set on the fixed \(E_1\), independent of the roots and \(q\). Let such a point be \(\tau\) and let \(H_\infty\) be the three infinity flexes, the fixed subgroup of \(\sigma:[X:Y:Z]\mapsto[\zeta_3 X:\zeta_3Y:Z]\). A real \(\tau\in H_\infty\) must be \(O\); that would reduce to \(B_i=O\), forcing \(x_i=y_i\) by switched pair normalization and physical score injection. If \(\tau\notin H_\infty\), the map \((\rho(P),\rho(P-\tau))\) is birational. In fact, replacing \(P\) by \(\sigma^a P\) and preserving the second quotient requires \((\sigma^a-\sigma^b)P=(1-\sigma^b)\tau\). If \(a\ne b\) this has boundedly many solutions; if \(a=b\ne0\) it would force \(\tau\in H_\infty\). Apart from finitely many rational ratio values the two rational ratios \(x_i/w_i,y_i/z_i\) therefore force \(\widetilde P_i\) into the fixed field \(\mathbb Q(\zeta_3,\tau)\). In particular \(\sqrt[3]{s_i}\) is in that field. There are only finitely many such rational cubeclasses, by Kummer theory in its finite Galois closure; their rows are paid by the preceding uniform norm count. The exceptional ratios fix \(w_i\) and are also paid.

Delete the \(O_\eta(M^\eta)\) torsion and cubeclass-one rows, and greedily retain at least an \(M^{-\eta}\) fraction (up to constants depending on \(\eta\)) so that each of the up to six cubeclasses of a given row is distinct from every cubeclass of every other retained row. Distinctness inside a row is not required. Now in \(E_1(\overline{\mathbb Q})\otimes_\mathbb Z\mathbb Q\), work over the CM scalar field \(\mathbb Q(\zeta_3)\) acting by \(\sigma\). Each normalized point lies in the character eigenspace of its own cubeclass under the absolute Galois group over this same field: the conjugate of its third coordinate is multiplied by a third root of unity, equivalent to the inverse power of \(\sigma\). Distinct rational classes give distinct characters (a rational quotient that becomes a cube in a quadratic extension was already a rational cube). The Galois action on the span is through a finite abelian Kummer group, so its character spaces are independent. Consequently the exact spans of the different actual rows are in direct sum modulo torsion. In particular for any fixed column, the surviving \(\widetilde B_i(c)\) are linearly independent modulo torsion. This is an arithmetic obstruction to exact group holonomy, not independence of their reductions in a finite group.

For a fixed number of rows and bounded integer coefficients, every nontrivial combination in one column is thus a nonzero point of bounded number-field degree and projective logarithmic height \(O(\log M)\). The height follows from the explicit rational addition law on the fixed curve, choosing one of the boundedly many valid charts at each addition. Any good prime where it reduces to \(O\) divides a nonzero polynomial-height integer: the point is real, so not being \(O\) it is affine; write its coordinates on \(Z=1\) and choose integer denominators making them algebraic integers (for example leading coefficients of their primitive polynomials). At primes not dividing these denominators the affine \(Z=1\) reduction cannot be \(O\). Hence such a modular dependence has only boundedly many eligible prime labels in a band bounded below by a fixed power of \(M\). This is **additional** provenance but does not improve the count by itself when a single common \(q\) is already fixed by the true \(u\)'s.

## 4. Exact regression and remaining bridge

[Regression](../experiments/support-common-q-fermat-triangle.py) uses three true integer rows with the *same* switched prime \(191\), 24 distinct roots, and three different native primes \(179,821,593\). It verifies the actual integer shifts and the signs of all nine real face group identities, the Hessian quotient against the independent Weierstrass group law, and the order-three character on all \(192^2\) group pairs. It prints the exact cubeclasses and shows that one row's three modular order-three tags are all trivial despite its six distinct noncube exact classes. The finite witness concerns the stated group and phase identities, not every optional native/switched mask or an asymptotic excessive family.

Still required: a quantitative interface between an actual high-band scalar measure and a **specific** nontrivial elliptic character, or a way for the bounded-prime detection in §3 to pay a genuinely free label in the larger multi-prime configuration. The two strong fibre bounds, exact Kummer independence and full-dimension modular check do not supply that interface.

## 5. Original-measure removal of all same-row cross-class coincidences

In fact the original true two-axis reservoir and its [third-face transfer](support-triangular-strip-and-physical-gap-primitivity.md) require no loss for class coincidences within one real row. On any single frozen actual \(4+4\) face, first reveal the complete actual native top four roots, at cost \(n^4\). Each of the four switched recut sums is then a known top cube plus one distinct unknown actual moving cube. For an equality of rational cubeclasses between **any two** of those sums, choose one of the two moving roots in at most \(n\) ways. Its exact class and the second known top root constrain the second moving root at divisor cost by the uniform anchored binary norm of §3. The other two actual moving roots now satisfy a fixed signed binary score, also at divisor cost: an opposite-sign zero would repeat a root, and a positive sum cannot vanish. The original nonzero \(t,u\) attach the marks at divisor cost, without summing an entire prime band. Hence each such coincidence is an original \(O_\eta(M^\eta n^5)\) cut. Complete two-face and third-face transfer give all six classes in a retained real row pairwise distinct. This is a true absolute count even for \(q\) varying; it is not a conjectural fixed-curve inference.

Also each particular normalized point of a positive, physically distinct recut pair is nontorsion without any special menu. For \(S=x^3+w^3>0\), view \((x,w)\) on the rational twist \(E_S:X^3+Y^3=S Z^3\). At every good inert prime \(\ell\equiv2\bmod3\), \(\ell\nmid6S\), unique cubing gives \(\#E_S(\mathbb F_\ell)=\ell+1\). The rational torsion order divides the gcd of the \(\ell+1\)'s over these primes avoiding that order. This gcd is 6 by Dirichlet: \(\ell\equiv5\bmod12\) limits the 2-part, \(\ell\equiv2\bmod9\) limits the 3-part, and for every prime \(r>3\) use the Chinese remainder theorem to avoid \(0,-1\bmod r\). On the model \(Y^2=X^3-432 S^2\), an order-three point has \(Y\ne0\) and comparing the \(X\) coordinates of \(2P\) and \(-P\) gives \(3X(X^3-1728S^2)=0\). The \(X=0\) case has no real \(Y\), while the other requires \(S\) itself a rational cube. This contradicts Fermat at exponent three for the two positive nonzero roots. The only remaining possible order is \(2\), which requires \(Y=0\), hence equality of the two original physical roots (since \(Y=36S(x-w)/(x+w)\)). The normalized point is therefore nontorsion. The twist isomorphism over the real cubic field preserves torsion and the original distinctness excludes order two. In particular none of these six classes is trivial.

With the true same-row coincidence trim and the cross-row greedy privacy of §3, all six individual \(\widetilde P_i,\widetilde Q_i\) per private row are in different exact nonzero CM character spaces, across all retained rows and within each one. There is thus rank \(6m'\) over the CM field on \(m'\) retained rows, and rank \(3m'\) for their three \(\widetilde B_i\) everywhere. This strengthening also holds for a private bank with varying \(q\); the exact lift and norm cut did not need a common modular group. As before, the independence is over characteristic zero, and no false uniform lower bound on a nontrivial modular character follows.

## 6. Fully frozen common-prime control and a large-conductor countertest

The second regression uses
\[
 (15,111),\ (36,12),\ (186,181)
\]
as the three fixed top chords and four truly distinct moving rows
\[
\begin{array}{ccc}
 (57,113)&(76,66)&(86,29)\\
 (109,170)&(34,131)&(82,132)\\
 (112,58)&(140,50)&(147,46)\\
 (171,139)&(176,120)&(164,61).
\end{array}
\]
The common switched prime is \(701\); the native primes on faces \(01,02,12\) are \(233,683,389\), respectively, all inert. All 30 displayed positive roots are distinct and below 189. The 12 faces satisfy the entire public frozen predicate, all respective mark depths are one with cross-units, and the tested own-face modular scores, squares, and ordinary secant features are generic. This strengthens §4's first control; it is still finite, and not a claim of compatibility with every asymptotic hereditary cut.

The native column recut and the switched row recut have canonically comparable order-three characters as exponents of the same algebraic symbol \(\omega\) in the two residue fields. In face order \(01,02,12\), the respective \((\text{native},\text{switch})\) exponent pairs are
\[
 \big((1,2),(1,2),(1,2)\big),\
 \big((2,0),(2,2),(0,1)\big),\
 \big((0,2),(1,0),(1,2)\big),\
 \big((1,2),(0,1),(0,0)\big).
\]
Thus even those canonical characters do not admit a tautological native-to-switched equality. The third row also has six split phase conductors
\[
                   2719,\ 12433,\ 499,\ 1129,\ 7039,\ 27763.
\]
Each acts on a distinct actual recut pair and divides its positive recut sum to depth exactly one. It is a unit on the other five recut sums, on the cross shift, and in fact on **all three** native shifts, including the nonincident one in this particular fixture. These primes certify all twelve independent exact Kummer generators of [the positive recut note](support-positive-recut-kummer.md) in that row (six rational and six anti-invariant directions). Their product \(3721833898088164219969>189^6\) demonstrates concretely why a product bound for independent conductors does not itself exceed an allowed height: they divide six separate integers, not one prescribed real subtotal.
