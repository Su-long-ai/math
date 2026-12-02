# Both local trace colours leave broad whole defects even with the original common resultant

This is a finite-field obstruction to deducing the [effective-index cut](ambient-moment-line-and-lattice-index.md) from the ambient congruences in the [weighted two-colour trace](support-weighted-two-colour-trace.md) alone. It uses **the pure cube**, the actual eight endpoint residues, and the same unswitched resultant at both primes. It does not construct integer power excess or contradict the scalar target.

For one block \((a,b;c,d)\) over \(\mathbb F_p\) put
\[
 h=a+b-c-d,\quad k=a^2+b^2-c^2-d^2,\quad
 t=a^3+b^3-c^3-d^3,\quad R=(a-c)(a-d)(b-c)(b-d).
\]
The first chord score is \(g=a^3-c^3\), and the second is \(d^3-b^3=g-t\). For two such blocks with equal \(t,R\), their total eight-root ordinary defects are \((H,K)=(h-h',k-k')\), and their whole cubic defect is zero over the field.

**Claim.** Uniformly for all sufficiently large primes \(p\), every fixed \(R\ne0\), and every fixed \(t\), the following respective selection leaves \(\gg p^2\) possible \((H,K)\):
* Native \(t=0\): the two blocks have different nonzero first chord scores.
* Switched \(t\ne0\): the two blocks have the **same** first score \(g\notin\{0,t\}\), so the second scores also agree and each block's two scores differ.

In both cases all eight endpoints can be required distinct modulo \(p\). In the switched selection \(R\) is still computed in the **original** block pairing; it is not a new resultant after swapping chords.

## 1. Single-block lifting and the score cap

The identity \(12R=h^4+3k^2-4ht\) fixes the ordinary labels on
\[
 \Gamma_{t,R}=\{(h,k):h\ne0,\ h^4+3k^2-4ht=12R\}.
\]
There are \(p+O(\sqrt p)\) such labels. Indeed \(k^2=(12R+4th-h^4)/3\); for \(t=0\) this polynomial is squarefree because \(R\ne0\), and for \(t\ne0\) it is not a constant times a square even over \(\overline{\mathbb F}_p\). A putative square of a quadratic would have no cubic term only if the quadratic has no linear term, contradicting the nonzero coefficient of \(h\). Remove repeated factors at their zeros if needed and use the [Weil bound for a nontrivial quadratic character](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/).

For each label, the explicit [fixed-score projection](exact-moment-projection-local-saturation.md) rewrites its exact four-root equations over the field as two ordered quadratic root choices with free parameter \(z\) and discriminants
\[
 (z-h)^2-\rho,\qquad z^2-\rho,\qquad \rho=4R/h^2\ne0.
\]
These squarefree quadratics have distinct root sets (the sums of their roots are \(2h,0\)). Their square classes are therefore independent in \(\overline{\mathbb F}_p(z)^\times/\overline{\mathbb F}_p(z)^{\times 2}\), including when they share one root. The quadratic-character count gives \(p+O(\sqrt p)\) ordered residue lifts per label. Requiring four distinct endpoints loses \(O(1)\): cross-pair repetition violates \(R\ne0\), while same-side repetition forces one of the discriminants to vanish.

Each fixed \(g\) costs only \(O(1)\) lifts of any given label. Indeed the two square classes give an irreducible biquadratic curve over the algebraic closure, in degree-bounded \((z,U,V)\) coordinates for the two square roots. On this curve \(g=a^3-c^3\) is not constant: the sign change swapping \(a,b\) fixes \(c\), and their two values differ by \((a-b)((a+b)^2-ab)\). This is not identically zero: \(a-b\) is a nonzero square root function, \(a+b\) is affine-linear with nonzero slope in \(z\), and \(ab\) is affine-linear in \(z\). The nonconstant function \(g\) has degree-bounded fibres by Bézout with its cubic defining equation; concretely one may use the two quadratic equations and the cubic fixing \(g\). Thus deleting \(g=0,t\) loses \(O(1)\) lifts per label.

Every nonzero defect displacement \((H,K)\) occurs for at most six ordered pairs of labels from \(\Gamma_{t,R}\). Subtract the two equations, using \((h',k')=(h-H,k-K)\):
\[
 h^4-(h-H)^4+6Kk-3K^2-4tH=0.
\]
If \(HK\ne0\), eliminate \(k\) to get a degree-six nonzero polynomial in \(h\) (leading cubic of \(k\) nonzero). If \(H=0,K\ne0\), obtain \(k=K/2\) and at most four \(h\). If \(H\ne0,K=0\), the difference equation is cubic with nonzero leading coefficient and each root allows at most two \(k\).

## 2. Native and switched selections

**Native.** Any two labels in \(\Gamma_{0,R}\) can be lifted with distinct nonzero first scores and all eight endpoints distinct. Choose the first block, then forbid its score and its four roots when choosing the second. A fixed score costs \(O(1)\) as above. A fixed root at a prescribed position also costs \(O(1)\) by the exact split norms in the projection note: the same-side companion is forced by a nonzero shifted product, the opposite sum is fixed by \(h\), and its other two roots solve a quadratic. Thus at least \((|\Gamma_{0,R}|^2-|\Gamma_{0,R}|)/6\gg p^2\) nonzero displacements occur. In raw ordered pair counts, there are \(\gg p^4\) retained pairs, since each label pair has \(\gg p^2\) admissible lifts. Zero displacement costs \(O(p^3)\), and every nonzero displacement has multiplicity \(O(p^2)\).

In fact if the common \(R\) is allowed to vary among nonzero values, every \((H,K)\) occurs for sufficiently large \(p\). If \(K\ne0\), assign \(k=(3K^2-h^4+(h-H)^4)/(6K)\) and avoid \(h=0,H\) and the finitely many zeros of \(h^4+3k^2\). For \(H\ne0\) its degree-six leading term is nonzero, and for \(H=0\) it is a degree-four polynomial. If \(K=0,H\ne0\), choose \(h=H/2\), then choose \(k\) with \(R\ne0\). If \(H=K=0\), take any good label and two distinct lifts as above.

**Switched.** Fix \(t\ne0\) and \(R\ne0\). Let \(N_g\) be the number of the lifted blocks above with first score \(g\notin\{0,t\}\). Since \(\sum_g N_g\gg p^2\), Cauchy gives \(\sum_gN_g^2\gg p^3\) ordered same-score pairs. The zero whole displacement costs only \(O(p^2)\), by the fixed-\((h,k,g)\) bound.

Pairs sharing a cross-block endpoint also cost \(O(p^2)\). For each first block and each position of a prescribed endpoint in the second block, its chord mate has at most three possibilities by the fixed cubic difference \(g\) or \(g-t\). For example, fixing \((a,c)\) in the second block leaves
\[
 d^3-b^3=g-t\ne0,\qquad (a-d)(b-c)(b-d)=R/(a-c).
\]
The first is a geometrically irreducible smooth projective plane cubic in homogeneous coordinates (the nonzero constant keeps it smooth in characteristic \(>3\)); the second is not proportional, as is visible from the top-degree terms at \(b=0\). Thus Bézout gives at most nine choices. If \((d,b)\) is the fixed chord instead, the corresponding cubic is \(a^3-c^3=g\ne0\), and the other leading form is a multiple of \((a-c)ac\), again not proportional. All constants are absolute. Since there are \(O(p^2)\) first blocks, cross-block repeated roots have the stated cost.

The remaining \(\gg p^3\) pairs have nonzero defect and eight distinct endpoints. For each given nonzero defect there are at most six label pairs, at most \(p\) common scores, and \(O(1)\) lifts per label per specified score. Such a defect therefore has multiplicity \(O(p)\), giving the claimed \(\gg p^2\) displacements.

## 3. Consequence for the small-normal programme

Take two independent sufficiently large primes \(p,q\). Prescribe \(t\equiv0\bmod p\), \(t\not\equiv0\bmod q\), and any nonzero \(R\bmod p,q\). Apply the native construction modulo \(p\) and the switched construction modulo \(q\), with **the same original endpoint roles**. CRT on each of the eight root residues combines these data compatibly. This produces at least a fixed positive proportion of the whole ordinary defect plane modulo \(pq\) with all end-point residues distinct at both primes, both trace axes off-diagonal, and the unswitched shared \(R\) holding locally. Therefore these ambient residue equations alone cannot force their genuine residue lifts into a subpower number of large-index linear-congruence cells. Furthermore, discard zero whole displacement at each prime (an asymptotically negligible fraction of these raw counts). For the resulting Cartesian local model, every residue point has count at most a constant times the mean over the plane, by the native \(O(p^2)\) and switched \(O(q)\) point bounds, compared with their total masses \(\gg p^4\) and \(\gg q^3\). This last bound is for raw unrestricted local counts, not the inherited physical trace weights. For example at either prime even the stronger frozen-\((t,R)\) data occupy too many different whole defects to lie in \(o(p)\) affine lines.

What this does **not** show: simultaneous small-height integer lifts, the exact integer equality of the two \(t\)'s or \(R\)'s, frequency-weighted dispersion for a sparse genuine \(A\), or the exclusion of those lifts by real derivative/gcd constraints. Those genuinely stronger hypotheses are where a small-normal argument must place its leverage.

## Exact regression

Run **node experiments/check_native_switched_whole_defects.js**. It enumerates ordered, residue-distinct actual roots, verifies the native statement at \(p=59,61,97\) for every nonzero \(R\), and verifies all \(p^2\) displacements appear when those \(R\)'s are combined. For switched \((p,t,R)=(59,1,1),(61,2,3),(97,11,2)\), it finds respectively \(1788,2664,5094\) nonzero whole defect displacements with all eight roots distinct and checks the six-label-pair cap. These are finite regressions, not claims about integer lifts.
