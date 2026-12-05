# The raw lift obstruction: a true isolated bare pattern does not prescribe its first score carry

**Scope.** Work with the actual fixed \(f(x)=x^3+\kappa x\), critical root height \(M\asymp n^2\), and a genuine prime size \(q\asymp n^{1+\nu}\). We construct positive integer stocks with ambient signed raw **and** signed score injection at \(q\). On the *same chosen raw residue stock* we can assign every first \(q\)-adic carry difference on many disjoint true chords before choosing any of the integer lifts. This includes simultaneously all four classes of any prescribed live bare \(q\)-pattern in the [three-recut mark](https://github.com/Su-long-ai/math/blob/25cb871d0568a1eb4adee1bbaddfac4e00abbabd/notes/original-all-axis-commuting-rainbow-prime-core.md), with the same root-of-unity value modulo \(q\). More generally one can prescribe compatible carry differences on bounded connected graphs even when true raw vertices are shared. This is a rigorous **local modular limitation**. It does **not** build exact eight-root integer collisions or an all-axis exact rainbow family, does not carry their old positive measure, and does not contradict the main supposition or the exact five-root forecast pricing.

## 1. Simultaneous true stock theorem

Fix \(v\ge2\), a labelled graph on its \(v\) raw vertices and distinct shifts \(s_i\in\mathbb F_q\), so the wanted edge score \(i\to j\) modulo \(q\) is \(s_i-s_j\). A first-carry prescription is compatible if on each oriented edge it is \(c_i-c_j\) for a vector \(c\in\mathbb F_q^v\). This is exactly vanishing sum on each oriented graph cycle (and, for a connected graph, leaves one overall potential undetermined). Fix an auxiliary modulus \(R\) with \((R,q)=1\). Put \(H=\lfloor M/q\rfloor-1\). Assume \(q>3,\ v<q,\ n=o(q)\), and
\[
                      (Rq/H)^v=o(q),\qquad H/R\longrightarrow\infty .
\]
Then one can fix the raw residues modulo \(q\) of any requested collection of such graph components using \(O(n)\) total vertices, such that:

* the selected roots and the selected cubic scores are both globally distinct up to sign modulo \(q\), and avoid zero;
* for every independent choice of the compatible prescriptions on all components, and **every prescribed raw residue modulo \(R\)** for their individual vertices, there are actual positive integer lifts \(\le M\) in the strictly monotone tail realizing them all on exactly those raw residues modulo \(q\).

One may take any fixed finite collection of shift patterns, orientations, or numbers of physical vertices bounded by \(v\), with the same size hypothesis for each. Fill to a given stock size \(n\) with fresh isolated vertices if the construction originally uses fewer than \(n\). For \(R=1\) and \(M\asymp n^2\), the hypothesis holds for \(\nu<1/(2v-1)\). More generally \(R\ll n^\rho\) is allowed if \(v(2\nu+\rho)<1+\nu\). In particular for the four disjoint chord classes of the bare pattern, **use \(v=2\) separately for each actual chord**, not an artificial eight-root connected graph. One may select any \(0<\nu<1/3\), and additionally a small auxiliary raw CRT slot if \(2\rho<1-3\nu\).

## 2. A carrier with no short dual constraint

Use the actual affine score curve
\[
        \mathcal C_s:\quad f(a_i)=z+s_i \quad (1\le i\le v).
\]
It is geometrically irreducible, uniformly of bounded genus after normalization. Here is a proof that also covers overlapping critical values. Over \(\overline{\mathbb F}_q(z)\), if \(\kappa=0\) in the field, the \(v\) distinct simple zeros of the Kummer radicals \(z+s_i\) give independent cubic classes. Otherwise each cubic cover is separable, indecomposable (degree three), and has two simple finite branch values \(\pm B-s_i\), with \(B\ne0\). Its splitting group is \(S_3\): the polynomial map separable of degree three gives transitivity, and simple ramification gives a transposition. For the quadratic discriminants, their divisors modulo two have edges joining \(-B-s_i\) to \(B-s_i\). Each component of the graph of *all possible* such edges is a length-\(q\) additive cycle of step \(2B\) in \(\overline{\mathbb F}_q\). Our \(v<q\) distinct edges form a forest, so their parity vectors are independent (successively remove leaves).

For completeness, a subdirect subgroup \(G\) of \(S_3^v\) with all sign vectors present is the full product here. Its intersection with \((C_3)^v\) projects onto each \(C_3\) by squaring any element with prescribed three-cycle in that coordinate. Conjugation by an element having sign minus at just this coordinate inverts that coordinate and fixes the other coordinates of \((C_3)^v\). Taking the quotient of the vector by its conjugate isolates a nonzero vector in the desired coordinate. Thus \(G\) contains \((C_3)^v\), and has all signs. In either cubic case the splitting group acts transitively on all \(3^v\) joint root tuples, proving geometric irreducibility. The at most \(2v+1\) branch points and tame degree at most \(6^v\) give bounded genus by Riemann–Hurwitz. [Weil's point estimate, part II §IV no. 22](https://denisevellachemla.eu/Weil-courbes-varietes.pdf), applied to the smooth projective normalization and deleting the bounded exceptional fibres, gives \(q+O_v(\sqrt q)\) usable affine points.

For any nonzero \(\mathbf m\in\mathbb F_q^v\), the rational function
\[
                       \sum_{i=1}^v \frac{m_i}{f'(a_i)}
\]
is nonzero on \(\mathcal C_s\). Indeed pick a coordinate with \(m_i\ne0\) and conjugate only that root using the product splitting group. Its derivative must change: two distinct roots of the same depressed cubic have equal derivative only when opposite, which cannot occur over the indeterminate nonzero score \(z+s_i\). The displayed function has uniformly bounded pole divisor: each \(a_i\) has degree \(3^{v-1}\) on the normalized curve, and \(1/f'(a_i)\) has poles only above the at most two derivative roots counted with multiplicity. Hence each nonzero \(\mathbf m\) excludes \(O_v(1)\) curve points where its equation vanishes, outside the fixed derivative-zero fibres.

## 3. From the residue curve to independent representatives

On a point of \(\mathcal C_s(\mathbb F_q)\) with all \(u_i=f'(a_i)\ne0\), take fixed integer representatives for \(a_i,z,s_i\). Write \(x_i=a_i+q b_i\), \(1\le b_i\le H\). The literal exact carry of the score relative to the chosen base is
\[
 \frac{f(x_i)-z-s_i}{q}\equiv C_i + u_i b_i \pmod q,\qquad
 C_i=\frac{f(a_i)-z-s_i}{q}\in\mathbb Z .
\]
Changing the base representatives only changes the fixed offsets. To enforce prescribed individual raw residues modulo \(R\) let \(b_i=b_i^0+R B_i\); the \(B_i\) have interval length \(\gg H/R\). The system saying all the new carries minus \(c_i\) equal one common residue is a nonempty coset of
\[
 \Lambda_u=\{\mathbf B\in \mathbb Z^v:\ u_i B_i\text{ equals the same residue for all }i\bmod q\}.
\]
The factor \(R\) is a unit modulo \(q\), so the lattice is independent of the assignments modulo \(R\), the targets \(c_i\), and the chosen integer lifts. It has index \(q^{v-1}\), and its dual lattice consists of \(\mathbf m/q\), \(\mathbf m\in\mathbb Z^v\), with \(\sum_i m_i/u_i=0\bmod q\).

Discard all \(\mathcal C_s\) points with a nonzero dual numerator \(\|\mathbf m\|_2\le C_v Rq/H\). Here \(C_v\) is chosen large and fixed and, for sufficiently large \(n\), every such nonzero integral vector is nonzero modulo \(q\). Section 2 removes only \(O_v((Rq/H)^v)=o(q)\) points (if the indicated radius is less than 1, there are no such nonzero vectors). For the remaining points, [Banaszczyk, Theorem 2.2](https://doi.org/10.1007/BF01445125) gives Euclidean covering radius at most \(v/(2\lambda_1(\Lambda_u^*))\ll_v H/(C_v R)\). Taking \(C_v\) large enough, every affine lattice coset meets the digit box by taking the nearest lattice point to its centre. In fact inscribed smaller boxes tiled by the Voronoi cells give \(\gg_v (H/R)^v/q^{v-1}\) choices per coset when that ratio grows. The chosen \(b_i\)'s are positive, so the roots are in the strict monotone tail for sufficiently large \(q\).

Finally cyclic or signed alias constraints cost only \(O_v(1)\) further points of each score curve for each already chosen vertex: equality \(f(a_i)=\pm\eta\) fixes \(z\), with fibre size at most \(3^v\). Two vertices in the same component can have opposite scores only on \(2z+s_i+s_j=0\), and cannot have equal scores because the shifts are distinct. Raw aliases give score aliases by the odd polynomial identity. Since \(n=o(q)\), greedily choosing components leaves positive candidates at every step. Their residue coordinates were selected **without** any first-carry request. Filler vertices can likewise avoid all forbidden score classes.

## 4. What this decides about the bare route

A bare nonidentity torsion mark fixes a rational expression in the **four score residues modulo \(q\)**. Therefore any chosen live \((\bar a,\bar b,\bar c,\bar e)\) with \(\bar a+\bar e=\bar b+\bar c\) retains its complete bare test under these modifications, with all original chord endpoints actual integers and all \(q\)-level unary injections preserved. For example we can pick the carry of each chord class so that all combinations satisfy the additive scalar equality **modulo \(q^2\)**, or change one carry on the same residue support and destroy that equality. More generally two or three literal overlapping raw comparisons only impose the elementary coboundary restriction at this digit and do not force a new bounded side forecast from their modulo-\(q\) inputs. This identifies a limit of any proposed second-digit shortcut based on isolation, fixed residue types, and modular cycle consistency alone.

It does not permit arbitrary rebinding of roots in a previously given exact record, nor preserve the integer score identity when a lift changes. A valid next step must use an actual integer equality, the true exact rainbow switch abundance, or a separate joint prime source, not infer an independent additional equation from the fixed bare residue graph. Neither the sublinear global prime menu's exact arithmetic nor its cyclotomic five-root receipt is weakened.

[Exact regression](../experiments/support_bare_raw_carry_freedom.js): cubic \(x^3+x\), 180 real roots within height 129600, \(q=701\), nonidentity torsion order 7 on score pattern \((2,3,23,24)\), 82 simultaneous true chords whose carries have full menus even after assigning raw digit parities. A separate entire \(313^2\)-element coherent carry menu on the same actual three-vertex triangle residue support checks shared vertices/signs. These are modular regressions, not exact eight-root coincidence claims.
