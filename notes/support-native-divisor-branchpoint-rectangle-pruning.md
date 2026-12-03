# Pay native divisor-branchpoint collisions before the heavy CRT derivative

**Result.** On the original root-scale single-pair CRT matrix, every coincidence modulo the native \(q\) of two of the four physical binary-pair divisor branchpoints can be removed at original \(O_\epsilon(M^\epsilon n^5)\) positive marked-rectangle cost. This uses the true physical recovery of the corners, not an unproved genericity claim about four parameters. A power-sparse bad edge graph then survives the later parallelogram extraction without a power loss, provided the original near-maximal parallelograms are retained. Separately, on the exact low-difference strip one may remove subpower menus of exact divisor sums, exact divisor-branchpoint differences, or nontrivial exact monomial correlations among the eight divisor sums. The [three-residue derivative bound](support-native-three-divisor-residue-derivatives.md) still needs an actual small residue-template supply; neither this cut nor the finite-residue theorem supplies it.

## 1. True branchpoint labels at all four corners

Use the [single-real-pair CRT carrier](support-native-crt-single-pair-matrix.md) and the [four-/eight-divisor normal form](https://github.com/Su-long-ai/math/blob/911d8732737c6fec97fd707cc291643f9674d2de/checkpoints/c01-two-center-eight-divisor-heavy-derivative.md). The root sets on each native bank prime are signed-injective in transformed physical roots; the primes are good, at root-count scale, with at most \(n^{1+o(1)}\) marks per bank. Each occupied CRT cell contains at most one actual binary pair. Its \(p\)-row and \(q\)-column are its original score residues.

At any physical pair \((X,Y)\), write
\[
 s=X+Y,\quad D=X-Y,\quad \nu(X,Y)=sD^2,\quad
 4T=s^3+4\kappa s+3\nu,
\]
where \(T\) is its depressed score, affine in the original exact score. On a synchronized true \(q\)-native strip, let \(S\) be the common variable for the normalized base score and use offsets \(T_i=S+c_i\) across the four binary pairs. The quadratic discriminant in the \(i\)-th exact divisor coordinate has branchpoint
\[
 B_i=(s_i^3+4\kappa s_i)/4-c_i
     =S-\frac34\nu_i .
\tag{1}
\]
Thus, equality of the \(B_i\)'s **in the native residue field** means exactly \(\nu_i=\nu_j\bmod q\). The same equality over the integers (interpreting \(B_i\) as rationals of bounded denominator) is exactly equality of the physical gap norms. All included \(\nu\)'s are nonzero as integers and modulo \(q\) by signed raw injectivity and root privacy. The current cut is a congruence cut first; it does not assume that congruence of two such labels makes them equal as integers.

Consider a genuine original zero-integer-curl rectangle with four corners on two distinct \(p\)-rows and two distinct \(q\)-columns. There are six possible positions for a bad equality \(\nu_i=\nu_j\bmod q\).

**Same \(p\)-row.** Freeze the two actual unordered pairs in the bad row, at cost \(O(n^4)\) over all marked arrays. Their exact scores are distinct, since their \(q\)-columns are distinct. The true nonzero score difference determines \(p\) up to \(M^{o(1)}\) allowable prime divisors. If \(\nu_i-\nu_j\ne0\) exactly, it also determines \(q\) up to \(M^{o(1)}\) divisors. After both marks are read, the two columns and one row are fixed; the other row has \(O(p)\) choices and its two actual cells are determined if present. This costs \(M^{o(1)}n^5\).

**Opposite corners.** Freeze the two actual diagonal pairs. If their gap norms differ exactly, the native \(q\) again has only divisor-many choices, then \(p\) has at most its full \(n^{1+o(1)}\) bank. For each such \((p,q)\), the two rows and two columns are read from the fixed pairs, so the other two actual cells are determined. This costs \(M^{o(1)}n^5\).

**Exactly equal gap norms in those two cases.** For each known pair there are \(M^{o(1)}\) other integer pairs with the same nonzero \(\nu\): \(s\) divides \(\nu\), then \(D^2=\nu/s\) and \(X,Y=(s\pm D)/2\). Hence there are now only \(M^{o(1)}n^2\) actual pair-pairs. Across diagonals all possible prime pairs cost at most \(n^{2+o(1)}\); across one row \(p\) is still attached by the nonzero score difference, so the choices of \(q\) and the other row cost at most \(n^{2+o(1)}\). These sectors are below the fifth scale.

**Same \(q\)-column.** For fixed marks \((p,q)\), the bad vertical record has two binary pairs at the same score \(T\bmod q\). Reading one sum \(s_i\) and the common score modulo \(q\) gives at most \(q^2\) choices; equation \(\nu_i=\nu_j\bmod q\) now forces \(s_j^3+4\kappa s_j=s_i^3+4\kappa s_i\bmod q\), hence at most three \(s_j\)'s. For each sum and score the associated unordered roots are read from the quadratic formula (1) of the [three-residue note](support-native-three-divisor-residue-derivatives.md), with a bounded number of choices and unique physical lifts on the genuine signed-injective mask. Thus there are \(O(q^2)\) bad vertical records per array, without any bound on the number of exact \(h\)'s. Each allows at most \(q\) opposite columns; the two rows are already determined. This costs \(O(q^3)\) per \((p,q)\), hence \(n^{5+o(1)}\) globally. This case includes exact equality, so nothing special is needed when the congruence persists across all primes.

Together these price the whole six-position union with the true two primes and the original selector. The estimates bound the positive raw marked atoms directly; an original deterministic weight may be retained or majorized by its original cap, not replaced by a crossed-row weight.

## 2. Retain the same near-maximal physical parallelograms

This cut can be used without requiring an assertion that deleting many edges leaves one near-linear complete induced graph. In any of the broad pointwise excess arrays with raw live mass \(\ge n^{3+\delta}\), the aggregate cap above lets one work on arrays whose total bad edges are \(\le n^{3+\delta/4}\), whenever those arrays occur at the original \(n^{2-o(1)}\) prime-pair scale. (There are at most \(n^{2-\delta/4+o(1)}\) arrays with more bad edges.) The bad-dense strips, those with bad density \(>n^{-\delta/4}\), account for at most \(n^{3+\delta/2}\) edges in any such array. Short strips of length \(<n^{\delta/2}\) also account for at most \(n^{3+\delta/2+o(1)}\) by the total one-column incidence bound of the [heavy-strip inverse](https://github.com/Su-long-ai/math/blob/2c8b5453f738e8c4e3fd71748811a73dbff9153a/notes/integrator-zero-curl-heavy-strip-inverse.md). Root-privacy extraction of a constant-size fraction, and later subpower-sized restrictions, preserve a fixed-power upper on the bad edge density. In particular \(n^{-\delta/4}\) is at most \(K^{-c}\) for some absolute \(c>0\) depending on the given excess, since such strips have length at most \(O(n)\).

Suppose the actual C01 color/refinement yields \(K^{3-o(1)}\) record-private CRT parallelograms on a strip with \(O(K^{2-c})\) bad unordered record pairs. A fixed two states at any two prescribed positions of a score parallelogram occur in at most \(O(K)\) such parallelograms: one further physical state determines the fourth uniquely by the true affine CRT-state identity. Their color provenance has bounded representation, since both true position pairs determine the actual edge label/color. Hence one may delete every parallelogram using any bad pair of states at cost \(O(K^{3-c})\), **before** selecting the popular nonzero exact direction. This preserves the original exponent and gives the four good physical records, not a synthetic replacement of a free corner. All within-record bad flags can be discarded at the same bookkeeping cost: a bad vertical record is incident to all other record pairs in its same strip, so the bad edge cap already bounds its degree contribution.

After fixing the common horizontal direction \(d\) and heavy label, the later alignment of the two center target fibres has \(K^{2-o(1)}\) genuine base pairs. The placement of any bad record pair across the four states \((R,R+d,T,T+d)\) accounts for only \(O(1)\) base pairs when it is a cross-shore bad pair, since \(d\) is fixed. Horizontal pairs have already been required good when supplying the two derivatives. Thus this later alignment also retains the original exponent and may choose the fixed second exact translation after deleting bad pairs. The argument is conditional on the existing broad or near-maximal positive sources specified here; it asserts no new signed lower, nor a near-linear complete good book in a completely arbitrary sparse graph.

## 3. Exact low-difference strips: what the eight-divisor ledger already pays

Let \(\mathscr S\) denote the set of actual base scores in an aligned strip from the [eight-divisor checkpoint](https://github.com/Su-long-ai/math/blob/911d8732737c6fec97fd707cc291643f9674d2de/checkpoints/c01-two-center-eight-divisor-heavy-derivative.md) and \(D_0=|\mathscr S-\mathscr S|\). Assume the eight actual offsets \(c_i\) are pairwise distinct as integers, as there. Scores are injective on the strip and \(D_0=K^{1+o(1)}\) in the low-difference branch.

*Fix any one actual divisor sum \(s_i=s\ne0\).* Formula (1) of the three-residue note, now over the exact rationals, puts the base scores on a fixed affine image of squares of integral physical root differences. For any **nonzero** exact difference of base scores, the corresponding difference of these squared root differences is fixed and nonzero. The difference of squares factorization gives at most \(M^{o(1)}\) ordered score pairs per such difference. Therefore the occupancy is \(O(M^\epsilon \sqrt {D_0})\), uniformly for any fixed \(\epsilon>0\) at polynomial height. A prescribed \(J\)-element sum menu costs \(O(J M^\epsilon \sqrt {D_0})\). When \(K\) is polynomial in \(M\), the already-fixed \(\epsilon\) can be taken as small as needed relative to the excess; no comparison between powers of \(K\) and \(M\) is asserted without that parameter. The exact case \(s=0\) forces the isolated zero binary-score lane, as in C02, or is absent by signed privacy.

*Fix an exact difference of two branchpoints.* Then
\[
 (s_i-s_j)(s_i^2+s_i s_j+s_j^2+4\kappa)
       =4(B_i-B_j+c_i-c_j).
\]
A nonzero right-hand side of polynomial height gives \(M^{o(1)}\) possible ordered divisor-sum pairs by cubic binary factorization. If it vanishes, either the two sums are equal, in which case the common sum divides the fixed nonzero \(c_i-c_j\), or the positive definite form \(s_i^2+s_is_j+s_j^2\) equals the fixed integer \(-4\kappa\), giving \(O_\kappa(1)\) pairs for the fixed cubic. Thus the same small-menu occupancy applies to any genuinely supplied list of exact branchpoint differences, including zero. This is a second, characteristic-zero statement; it does not serve as the proof of the modular collision cut.

*Fix a nontrivial monomial relation of bounded exponents among the exact sums.* Clear the prescribed nonzero rational coefficient and cancel common powers, so
\[
 b\prod_{i\in I}s_i^{e_i}
 =a\prod_{j\in J}s_j^{f_j},\qquad
 I\cap J=\varnothing,\quad e_i,f_j\ge1 .
\]
Every occurring \(s_i\) divides a fixed mask to bounded powers. For instance for \(i\in I\),
\[
 |s_i|\ \Bigm|\ |a|\prod_{j\in J}\gcd(s_i,s_j)^{f_j};
\]
at a prime where some opposite valuation is at least \(v_\ell(s_i)\) the assertion is immediate, and otherwise it follows by reading the original valuation identity. Each pairwise gcd divides its fixed nonzero score-offset difference. Thus any actual such relation, with polynomial-height coefficients, gives a subpower menu for at least one occurring divisor, as does an arbitrary subpower list of such relations. This is stronger than merely controlling its prime support. A congruence, or a relation only of squareclasses, does not supply this exact divisibility.

These cuts remove modular branchpoint collisions and certain short exact-divisor structures. They do not force the three-dimensional arbitrary divisor-residue projection of a heavy derivative pair to have a small template menu. In particular no reflection, independently chosen finite-field configuration, or arbitrary moving divisor has been promoted to the exact final scalar estimate.
