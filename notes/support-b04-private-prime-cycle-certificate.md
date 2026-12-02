# Private prime certificate for the existing exact B04 six-cycles

This is a shorter proof of the **existing** alternating six-cycle no-identity fixtures, not a new cycle packing. It applies [the true leading-field norm bridge](support-b04-leading-discriminant-moment-bridge.md) to the eight distinct native rows of the [main alternating commutator fixture](integrator-b04-alternating-even-commutator.md), retaining all of its physical overlap/height limitations.

For \(f(X)=X^3+X\), \(p=20231\) and exact \(u=40462\), use the source order \((D,C,A,B)\), so the true positive slots are \(A,D\). For each edge write \(S=A-B-C+D\), \(Q=A^2-B^2-C^2+D^2\), \(\Delta=9Q^2+12S^2-12uS\). The following are exact, across **all eight** distinct rows, not merely separate within each cycle:
 
| Edge | \(S\) | \(\Delta\) | A private odd-valuation prime |
|---|---:|---:|---:|
| \((25,79,87,52)\) | \(-19\) | \(14305677\) | \(137\) |
| \((25,167,168,39)\) | \(-13\) | \(9146589\) | \(3048863\) |
| \((143,167,140,99)\) | \(17\) | \(41833149\) | \(47\) |
| \((143,107,161,180)\) | \(17\) | \(48948189\) | \(1213\) |
| \((48,107,105,14)\) | \(32\) | \(9997584\) | \(208283\) |
| \((48,79,83,53)\) | \(-1\) | \(669597\) | \(61\) |
| \((240,167,15,209)\) | \(-121\) | \(1759251741\) | \(13\) |
| \((240,107,91,237)\) | \(-13\) | \(33468621\) | \(11156207\) |

Each displayed private number is prime; it occurs to odd valuation in that edge's \(\Delta\) and to even valuation (in fact zero) in all seven other values. Thus the eight exact quadratic classes are independent over \(\mathbb F_2\). Every individual fixture cycle uses six of them. All leading branches are simple and nonzero as previously checked (also checked in the independent regression here). A non-unit multiplier choice could not occur in an exact product \(1\) because one quadratic sign flip would change just its single factor. This rederives the all-unit leading-branch restriction without a degree-\(27\) product resultant.

For the unit branch, both source cycles include the first edge and no other edge with \(19\mid S\); its \(j'=C-D=54\) is a \(19\)-unit. In the signed sum of \(j_i'/S_i\) coefficients, that term has valuation \(-1\) and every other term has nonnegative valuation. The exact first nonconstant return coefficient cannot vanish. As a check the unscaled signed sums for the two native orientations are
\[
              -5973213/134368,\qquad -29932197/956384 .
\]
In each source fixture, therefore, the exact switch composition has no identity branch. This gives an actual leading-field **non-cocycle** example on the common \((p,t,T,\eta)\) cell: any label of the form endpoint value plus endpoint value in characteristic two would make the classes on each genuine closed cycle sum to zero, which the private primes rule out here.

The distinction from a combinatorial generality matters. For an arbitrary graph on standard basis vectors \(e_v\) of \(\mathbb F_2^V\), the labels \(e_x+e_y\) are distinct even on all edges of a complete graph, but sum to zero on every cycle. Thus no ordinary rainbow theorem can convert distinct leading square classes into *independent* classes by itself; an arithmetic non-coboundary estimate measured on the actual source, not just this finite witness, is required.

The [independent regression](../experiments/check_support_b04_private_discriminants.py) checks exact selectors, private primes by trial division, and the unity coefficient. It does not claim an aggregate saved fraction, higher switch heights, lower root overlap or the scalar theorem.
