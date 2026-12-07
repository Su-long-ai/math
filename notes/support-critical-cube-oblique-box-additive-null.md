# A physical finite-field box blocks raw additive saving from pairwise marginals alone

**Scope: a local obstruction, not an unrestricted eighth-moment counterexample.** On the exact complete cubic residue model over a prime field, all the following row marginals can have singleton cells with a natural-sized old \(p\mid t\) positive co-bin, yet the additive two-gap word \(e_p(jk-rs)\) has no power saving when the allowed crossed-unary gauges are present. Thus adding the true pairwise residue caps of the [mixed two-recut theorem](https://github.com/Su-long-ai/math/blob/04249b345c46fb9106b4ea5d0418c5a8d6a60438/notes/support-two-recut-ratio-displacement-marginals.md) does not by itself justify a two-dimensional additive bound. This construction imposes the actual finite-field cubic scores and all relevant unit and raw privacy gates, but **does not lift them to common exact integer level**.

## Construction

Take cubic \(f(X)=X^3\), a large odd prime \(p>3\) for which \(2=L_p^2\) modulo \(p\), and \(H=\lfloor\epsilon\sqrt p\rfloor\) for a sufficiently small fixed \(\epsilon>0\), for example \(1/100\). In an \(H\times H\) box use the actual ordinary gap vector
\[
             z(u,v)=(5u+3L_pv,\ 3u+5L_pv),\qquad 1\le u,v\le H .
\]
The map is invertible on the field plane, since its determinant is \(16L_p\ne0\). Choose \(p\) disjoint translated boxes, using \(p\) of the \(\lfloor p/H\rfloor^2\) disjoint lattice boxes in \((u,v)\) coordinates, then a single global translate \(s\) uniformly from \(\mathbf F_p^2\). Write \(s_i\) for the resulting origin of box \(i\). Its points are \(s_i+z(u,v)\).

Within each box **each** of the four coordinate projections \(j,r,j-r,j+r\) is injective. Each difference test is of the form \(A\Delta u+B L_p\Delta v=0\pmod p\) with fixed nonzero integers \(A,B\) of size at most \(8\). Squaring gives \(A^2(\Delta u)^2-2B^2(\Delta v)^2\equiv0\pmod p\); its absolute size is \(<p\) for the chosen \(\epsilon\), hence it is zero as an integer. Irrationality of \(\sqrt2\) then forces \(\Delta u=\Delta v=0\).

Also one can make \(r/j\) injective separately within each box after small global deletion. For distinct vectors \(z,z'\) the equation \(\det(z+s,z'+s)=0\) is a single affine line in the global shift \(s\), so its probability is \(1/p\). The expected total number of colliding unordered vertex pairs over all boxes is \(\le p\binom{H^2}{2}/p=O(H^4)\). Removing one of each colliding pair makes all remaining ratios unique. The raw gap gates \(j,r\ne0\) and \(r/j\notin\{1,-1\}\) cost at most \(4\) cells per box because of the four individual injection statements.

### Actual cubic residue lifts at one fixed crossed score

Assign distinct first scores \(G\in\mathbf F_p\) to the \(p\) boxes by a uniform bijection; choose one global nonzero \(C\in\mathbf F_p^\times\) uniformly and independently. For every surviving gap vector \(j,r\), ask for two genuine directed chords of scores \(G,G-C\), with nonzero raw midpoint sums. They exist exactly when
\[
             \frac{4 G/j-j^2}{3},\qquad
             \frac{4(G-C)/r-r^2}{3}
\]
are nonzero squares. Marginally \((G,G-C)\) is a uniformly random **ordered distinct** field pair. Each test individually allows \((p-1)/2\) scores, so the probability of both is \(\ge 1/4-O(1/p)\). Also require \(G,G-C\ne0\), at cost \(O(1/p)\) to this bound.

Exclude internal signed raw aliases **in the same random score average**: for a fixed nonzero pair \(j,r\), any within-row equality up to sign leaves one free raw root and determines the other three (from the gaps and that equality). This produces \(O(p)\) possible \((G,G-C)\) score pairs among \(p(p-1)\) choices, hence loses only \(O(1/p)\) in its expected lifted fraction. Zero raw endpoints are handled identically. Within each directed chord the nonzero gap and the already required nonzero midpoint exclude its own signed alias. This verifies the claimed lifted fraction with all internal gates.

The expected count of good lifted cells minus all pairwise ratio collisions and axes is thus at least
\[
 (1/4-O(1/p))pH^2-O(H^4+p)\gg pH^2
\]
with the chosen \(\epsilon\). Fix one shift, one single \(C\), and one score bijection achieving this. Choose one actual raw residue lift for each retained cell; there is never more than one chosen row per gap vector. If desired now keep a common inverse transversal of ratios across **all** boxes at this \(C\), choosing the heavier side of each inverse pair by total count. It loses at most half and ensures the actual \(1-RR'\) unit for every surviving matched pair, with \(R=r/j\). Both charts' denominator gaps \(j-r,k-s\) are already units.

The six row marginals \((G,j),(G,r),(G,j-r),(G,j+r),(G,r/j),(j,r)\) have singleton cells: the first four by injection in the G box, the fifth by the ratio selection, and the last by disjoint boxes. The roster has size \(\asymp pH^2\asymp_\epsilon p^2\). Duplicating it and matching the common first score \(G\) gives \(\sum_G U_G^2\asymp_\epsilon p^3\) positive paired mass (Cauchy and \(U_G\le H^2\)). On this paired population every \(t=0\pmod p\) follows from two genuinely equal crossed first scores, and the second scores also match because the crossed scalar \(C\) is common.

Delete pairs with any raw endpoint equality up to sign among their eight roots. In a fixed box \(G\), specifying one raw endpoint and sign in one slot gives at most three mates by the true binary score; each such pair fixes either \(j\) or \(r\), and the corresponding projection is injective in the box. Thus each endpoint condition has bounded multiplicity, and deleting these pairs costs only \(O(\sum_G U_G)\), negligible against \(\sum_G U_G^2\). This retains the same order of private true cubic residue octets.

## No additive cancellation with permissible unary gauges

Let \(B_0(z,z')=z_1z'_1-z_2z'_2\), whose physical value is \(N=jk-rs\) on the upper/lower pair of rows. In the G box its two arguments are \(s_i+z(u,v)\) and \(s_i+z(u',v')\). The diagonal terms from \(s_i\) and the two linear terms in the expansion of \(B_0\) are crossed-unary values: multiply each shore by
\[
       e_p\bigl(-B_0(s_i,z(u,v))-\tfrac12 B_0(s_i,s_i)\bigr)
\]
with its own row \((u,v)\). These are allowed \(G\)-bin-dependent unit gauges; the box center is fixed by \(G\). The remaining phase has argument
\[
     B_0(z(u,v),z(u',v'))=16(u u'-2v v')\pmod p .
\]
Its displayed integer representative has absolute size \(\le32 H^2\), so all surviving phases have real part bounded below by a positive absolute constant. Consequently the gauged additive sum has size \(\gg_\epsilon p^3\), the same size as the true positive local mass.

The [exact finite test](../experiments/check_critical_cube_oblique_box_additive_null.js) constructs all actual nonzero cubic residue lifts and the shared inverse transversal at \(p=3169\), checks the four physical raw projections, and directly evaluates the gauged word on its private paired stock. Neither this test nor the construction says that the quadratic/Mellin companion fails; it is an obstruction to deriving a raw **additive** saving from pairwise caps plus the complete finite-field cubic geometry, without an additional integer/arithmetic input.
