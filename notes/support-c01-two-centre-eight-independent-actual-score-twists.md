# All eight actual score twists can be independent on the same heavy two-center derivative family

**What this changes.** [C01's exact two-center heavy-derivative carrier](https://github.com/Su-long-ai/math/blob/911d8732737c6fec97fd707cc291643f9674d2de/checkpoints/c01-two-center-eight-divisor-heavy-derivative.md) already supplies \(K^{1-o(1)}\) genuine score parallelograms with fixed horizontal/vertical steps \(U,V\), one level \(h\), the same horizontal derivative at both original centers, and small exact score-difference set. On a selection of \(\gg\log K\) of these very parallelograms, **all eight individual exact binary scores at every position, jointly across the selection**, can be made independent over both quadratic and cubic power classes. One may *simultaneously* obtain the same statement for the depressed integer scores that are the products of the physical divisor codes and their complementary factors. For pure cubes this gives one fixed absolute CM curve and linearly independent characteristic-zero points coming from every individual actual binary pair in the two-center derivative family. These conclusions do **not** change the native modular derivative labels to those of a different matrix.

Let \(X\) denote the allowed base integer scores from that checkpoint, \(|X|=K^{1-o(1)}\), and assume \(|X-X|\le K^{1+o(1)}\) (project the canonical small-difference book; passing to its subset cannot increase the difference set). As elsewhere assume \(K\ge M^\kappa\) for fixed \(\kappa>0\). The eight offsets
\[
 B=\{0,U,V,U+V\}+\{0,-h\}
\]
are distinct: the four upper q-columns are different and \(q\mid h\ne0\). For each \(s\in X\) the eight actual scores are \(s+b,\ b\in B\); these are two real cubic scores from each of four real records, not just eight labels with the right residues. We may remove at most one base for any exact score zero or any zero of the finitely many affine forms in use. Work at polynomial height and fixed degree.

**A general class-book estimate.** Let \(L_b(s)=a(s+b)+b_0\), where \(a\ne0,b_0\) are fixed polynomial-height integers. For one nonzero exponent vector \(e\in\mathbb F_\ell^B,\ \ell=2\) or 3 and any prescribed rational class \(\lambda\), put
\[
 \mathcal B_{e,\lambda}=\{s\in X:[\prod_{b\in B}L_b(s)^{e_b}]_\ell=\lambda\}.
\]
If \(e\) has at least two active coordinates, then \(|\mathcal B_{e,\lambda}|\le M^{o(1)}\) by the fixed-distinct-linear-forms argument in [the joint cube rank note](support-c01-joint-cubes-force-logarithmic-twist-rank-at-both-native-primes.md), replacing the base variable by \(as\). More explicitly the differences \(a(b-b')\ne0\) and any one *witness* for \(\lambda\) give polynomial-height support for the signed \(\ell\)-free parts of the active forms. Two active parts leave a nonzero binary norm or Thue equation. If no witness exists, even a huge external representation of \(\lambda\) causes no cost.

For a **single** active form the same \(M^{o(1)}\) claim would be unsupported. Instead
\[
 |\mathcal B_{e,\lambda}|\le 1+ M^{o(1)}\sqrt{|X-X|}
    \le K^{1/2+o(1)}.
 \tag{1}
\]
The exponent is invertible mod \(\ell\), so all \(L_b(s)\) take the form \(d z^\ell\) for one signed \(\ell\)-power-free integer \(d\). Allow at most two fixed sign choices for the square case if working with unsigned parts. Distinct \(s,s'\) in the fibre give \(d(z^\ell-z'^\ell)=a(s-s')\ne0\). For each of the \(|X-X|\) possible nonzero differences, \(z-z'\) divides the fixed nonzero integer \(a(s-s')/d\), and each such difference gives at most \(\ell-1\) possibilities by polynomial substitution. Canonical signs or \(z,z'\ge0\) in the square case only reduce the count. The number of ordered pairs is at most \(M^{o(1)}|X-X|\), giving (1). Thus one-score class concentration is also excluded on a near-full fraction of this exact book; this is the missing point if the earlier *ratio* theorem is used for individual numerators.

Take simultaneously \((a,b_0)=(1,0)\) and the actual depressed chart \((27a_P^2,B_0)\) from C02, where \(a_P\) is the cubic leading coefficient. More fixed charts may be included, but independence is **separate within each chart**, not across identical or affinely dependent different charts. After choosing \(t\) eight-score blocks, each previous \(\ell\)-span has size \(\le \ell^{8t}\). Reject every new base for which some nonzero vector on its eight forms goes into the earlier span. Uniformly summing (1) and its stronger two-active counterpart over both charts, both primes, the at most \(3^8-1\) new vectors and all old classes gives
\[
 O(3^{8t}K^{1/2+o(1)})
\]
bad bases. Also discard a bounded set of predeclared forbidden classes at each single position, if needed, and \(O(t)\) repeated outer-record positions. For \(8t\le(\log K)/(4\log3)\) this bound is \(o(|X|)\). We obtain \(8t\gg\log K\) individual simultaneously independent **physical upper and lower** score classes for each chart, in the same set of genuine derivative parallelograms. Because all records belong to the original root-private book and record identities may be kept distinct, no artificial copies of one leaf are needed.

**Payoff for the eight true divisor codes.** At each selected depressed score write \(L_i=D_i E_i\), with \(D_i\) its actual transformed pair sum and \(E_i=L_i/D_i\) its actual integer complementary factor. For each \(\ell\) there is a choice of one of \([D_i]_\ell,[E_i]_\ell\) at **every** position so that all the choices are independent. Indeed in the exterior power of the vector space of rational \(\ell\)-power classes,
\[
 0\ne\bigwedge_i [L_i]_\ell
   =\bigwedge_i\bigl([D_i]_\ell+[E_i]_\ell\bigr).
\]
At least one expansion summand is nonzero. This does not require the individual physical divisor factors to be prime. The chosen side may differ between square and cube classes. The number of square/cube side patterns on one eight-position block is at most \(4^8\); on \(\gg\log K\) complete blocks the two ordered choice patterns thus repeat. This gives a directly usable exclusion: a terminal mechanism forcing **both** the true divisor codes and their complementary factors to come from small-rank exact multiplicative class lists cannot explain the synchronized family. It does not prove the divisor codes alone have high rank.

**Pure cubic marked-point reading.** For \(S=x^3+y^3\) and distinct positive true roots, take the actual rational point
\[
 T_S=\bigl(12S/(x+y),\ 36S(x-y)/(x+y)\bigr)\in E_S:
       Y^2=X^3-432S^2.
\]
With \(\theta=\sqrt[3]{S}\) real,
\[
 V_S=(X(T_S)/\theta^2,\ Y(T_S)/\theta^3)
        \in E_1: Y^2=X^3-432,
 \quad Y(V_S)=36(x-y)/(x+y).
\]
We may take every one of these points nontorsion. If \(T_S\in E_S(\mathbb Q)\) is torsion, its order is at most 12 by Mazur; hence \(V_S\) lies in a fixed finite set on \(E_1(\overline{\mathbb Q})\). Its rational \(Y\)-coordinate gives the actual primitive ratio \(x:y\), so only finitely many such primitive ratios and therefore finitely many **fixed** score cubeclasses can occur. Those are removed by (1). Because all \(8t\) scores are cubically independent, \(\operatorname{Gal}(\mathbb Q(\omega,\{\sqrt[3]{S}\})/\mathbb Q(\omega))\simeq(C_3)^{8t}\) (rational noncubes remain noncubes in this quadratic extension). Each \(V_S\) lies in its own distinct nontrivial Kummer character eigenspace after tensoring Mordell-Weil with \(\mathbb Q\); these \(8t\) nontorsion marks are independent over \(\mathbb Z[\omega]\). Their coordinates use the same original physical endpoints, whose two derivative equalities are still imposed. They are *not* \(8t\) independent rational points on \(E_1(\mathbb Q)\).

In a \(q\)-unit column the pair of upper and lower scores \(S,S-h\) agree modulo \(q\), hence their twists have one common local cubic-scale choice at that place. At \(p\) all upper scores share one residue and all lower scores share one residue; when those residues are units the corresponding two scale classes are the same across all columns. If not, use only the exact rank here, or use the optional common shift of the earlier *ratio* result for a local-unit conclusion; do not put shifted pair scores on the literal Fermat curve. When the specified primes are inert the local cube root is unique; otherwise it may live over a residue extension. No global isogeny between independent twists follows from coincidence at the two designated primes.

**Still missing.** A single simultaneous derivative label at two centers does not by itself bound the rank of the full score twists, and the eigenspaces above live over a growing Kummer extension. To generate a contradiction one still needs a proved implication from the genuine modular derivative and physical sparse-root integers to an exact low-rank or other incompatible constraint, or a direct uniform counting estimate. A rank-rich family on a fixed CM curve is not an upper for the unrestricted scalar problem.