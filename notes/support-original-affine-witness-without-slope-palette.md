# A global payment for very rich two-affine-profile witnesses without a slope palette

This is a weaker, unconditional-slope successor to [the algebraic slope-palette receiver](https://github.com/Su-long-ai/math/blob/ebc2b64739b5e73025bf61fdc446a6e39d53ede3/notes/original-algebraic-slope-palette.md). It does **not** assume any relation among the actual two slopes across the old \(p\)-cells. It pays actual positive witnesses when their complete common-head two-affine profiles are sufficiently large relative to the real level population. It is not a payment for arbitrary polynomial \(n^\delta\) width, and does not assert a scalar-to-rich-profile supply.

Fix the original \(h\ne0,q\mid h\), signed native physical dictionary shared across the old transverse \(p\)'s, and actual level population \(m=|V_{h,q}|\) as in the palette note. Let \(A\) be a lower bound for the size of each genuine selected two-affine witness. A complete actual point is \(R=(x,w;y,z)\) and the two native source variables are
\[
 U=x-y,\quad V=x-z,\quad
 G_1=P(x)-P(y),\quad G_2=P(x)-P(z).
\]
Profile \(\pi=(\alpha,\gamma,\beta,\eta)\) means exactly \(G_1=\alpha U+\beta,\ G_2=\gamma V+\eta\) on the *same* true record. The result is a same-original-mark positive upper
\[
 \boxed{\displaystyle
      \#\{\text{actual marked witness pairs at }(h,q)\}
      \ \ll\ L\bigl(nm+m\sqrt{mn}+m^3/A^3\bigr),\quad L=M^{o(1)} .}
\tag{1}
\]
The existing \((\text{parent width}/\text{witness width})^2\) factor is required to pay surplus parent-cell pairs. No sign or operator weight is silently inserted.

## 1. Actual profile lists, degeneracies and their test incidence graph

Group the union of the actual witnesses across the original \(p\)-marks by their full profile. Each witness and hence each used full profile has a pool of \(\ll Ln\) actual vertices: fix the actual head, solve each cubic native mate equation, read the last original score from the exact \(h\). A fixed first affine profile alone also contains at most \(Ln\) actual rows by the same argument with the nonzero true complementary score divisor estimate. The corresponding assertions hold for the second port. Distinct real columns have different exact upper pair scores; any physical witness pair can name only divisor-many \(p\)'s via that nonzero exact difference, with at most one original cell per \(p\).

As in the palette proof, for a first profile use the elliptic curve whose \(j\)-invariant is
\[
        J_1=\frac{256 B_1^6}{C_1^2(4B_1^3-27C_1^2)},
                   \qquad C_1=4\beta,\ B_1=4(\alpha-\kappa),
\tag{2}
\]
and similarly \(J_2\) for the second profile. The source polynomial is in the usual depressed monic native chart. Remove the singular first or second profiles: at a true point their slope has only \(O(1)\) choices, since its intercept is the affine function \(G_i-\alpha_i j_i\) with \(j_i\ne0\) and the exceptional polynomial is nonzero. The original witness comparisons so removed cost \(O(Lnm)\), using the entire one-port profile pool of size \(Ln\); no assumption on its other port's slope is used. At any fixed true point a fixed elliptic invariant also selects \(O(1)\) first slopes, by clearing (2) (numerator degree six, denominator degree at most five); likewise for the second slopes. This exact bounded-degree fact is the tool below.

In any full profile list a fixed raw \(U\) or \(V\) leaves at most \(L\) actual whole rows, by the fixed score of that port, genuine quadratic chord cofactor, and exact complementary score lift. For the test incidence graph we may shrink each full list by \(L\) to make each of its two gap coordinates injective. This can be done by greedy coloring the bounded alias graph; the original squares of list sizes remain at most \(L^2\) times the resulting squares. We are bounding original pair counts from those list sizes, not asserting that an arbitrary shrinkage kept all the physical weighted comparisons. In the resulting graph of actual points versus actual profile lists, two points sharing a profile have distinct gaps on each port, so determine the two affine lines uniquely. Thus it is \(C_4\)-free. Signs, prime marks and original support are otherwise unaltered.

Take a dyad of profile sizes \(B\) after the subpower thinning, and denote the number of actual incidences in this dyad by \(I\). We may use an almost regular subgraph with profile degrees between \(B/L\) and \(2B\), point degrees between \(d/L\) and \(2d\), with \(I/L\) surviving incidences and at most \(m\) points. One elementary construction is to pigeonhole the original point degrees, keeping at least \(I/O(\log M)\) edges. Drop profile lists with fewer than \(cB/\log M\) incidences in this band, losing at most a small share of that retained edge mass. Then iteratively delete vertices whose degree falls below a small constant times the point-band threshold, or \(B/O(\log M)\) on the profile shore. Counting each deleted vertex once costs only small appropriate fractions of the original band mass on each shore. All degree scales and the estimate \(m' d\asymp I/L^{O(1)}\) are therefore accurate up to subpower at the new point size \(m'\le m\). Distinct-gap and \(C_4\)-free properties persist. We suppress these subpower factors in the following calculation.

## 2. Transport curves over arbitrary slopes: bounded common components

Consider a test six-cycle: take one actual point \(v_0\), an incident profile \(\pi_0\), and one actual \(a\in\pi_0\setminus\{v_0\}\). A second incident profile \(\pi_i\ne\pi_0\) and an actual point \(b\in\pi_i\setminus\{v_0\}\) would complete the cycle via a third full profile \(\pi_j\) through \(a,b\). Let \(\mathcal P_a\) be the set of native slope pairs of actual profiles through \(a\). This set has size at most \(2d\), since its intercept pair is already read from \(a\).

First suppose both slopes of \(\pi_i\) differ from the corresponding slopes of \(\pi_0\). Exactly as in the [original transport identity](https://github.com/Su-long-ai/math/blob/ebc2b64739b5e73025bf61fdc446a6e39d53ede3/notes/original-algebraic-slope-palette.md), the required third native slopes are \((M_1(U_b),M_2(V_b))\), for two genuine nonconstant one-variable projectivities. Indeed \(U_a-U_{v_0}\) and \(V_a-V_{v_0}\) are nonzero by gap injection on \(\pi_0\); distinct profile slopes make these maps nonconstant. Their poles cannot yield a finite admissible profile joining the two different \(U,V\) states in our test graph. On each geometric gap-image component of \(\pi_i\), their product sends its \(b\)-curve to a bounded-degree curve in the slope plane. It is a birational coordinatewise change.

For this fixed \(v_0,\pi_0,a\), each **one** geometric transport component \(\mathcal C\) occurs for only \(O(1)\) different \(\pi_i\)'s. Indeed by subtracting the original two squared-midpoint identities on the true paired profile one reads the head \(x\) rationally from \(U,V\) on the original gap-image component. Thus its function field contains the first actual smooth elliptic double cover over the \(U\)-line, and the second one over the \(V\)-line, just as in the palette proof. If a gap-coordinate were constant it would give only boundedly many native points; the positive-dimensional components of interest have nonconstant projections. Passing to \(\mathcal C\) by the two projectivities puts, respectively, the invariants \(J_1(\pi_i),J_2(\pi_i)\) among those of the quadratic subfields over the **first and second slope lines** of its own field. Both field degrees are bounded, so each intermediate-quadratic list has bounded length. This bounds the possible ordered pairs of elliptic invariants for the common component. All the source profiles here pass through the **same actual \(v_0\)**, at which a fixed \(J_i\) permits only boundedly many corresponding original slopes by (2), after which the intercepts are read. This proves the bounded component multiplicity **without any prescribed slope palette**. Using just the first elliptic invariant would not suffice when many second slopes share a first one.

The distinct geometric transport components (at most \(O(d)\) of them) meet pairwise in \(O(1)\) slope points. The actual incidence count \(I_a\) between these components and \(\mathcal P_a\) obeys
\[
 I_a^2\ll |\mathcal P_a|(I_a+d^2),\qquad
        I_a\ll d+d^{3/2}.
\tag{3}
\]
This is Cauchy followed by Bézout; non-descended components need no increase. Given one transporting \(\pi_i\) and one actual third-profile slope pair, the two inverse projectivities read the native \(U_b,V_b\), which read the original centre up to a fixed factor by the true midpoint difference identity and actual dictionary. The third-profile intercepts were already read at \(a\). Thus (3) bounds the corresponding actual \(b,\pi_i,\pi_j\) choices.

If \(\pi_i\) instead shares the first slope with \(\pi_0\), the entire first affine profile is the same, since both pass through \(v_0\). All such \(\pi_i\)'s fit its \(\ll Ln\) true rows. Any two different ones have different second slopes, so their second profiles intersect only at the native second state of \(v_0\). Outside that state their actual lists are disjoint, and its gap-injective exception costs at most one per list. Consequently there are \(O(Ln/B)\) such rich profiles after allowing the regularization loss. The total choice of \(b\) over them is \(O(Ln)\). Each admissible \(a,b\) reads at most one third profile by \(C_4\)-freeness. The same argument works when the second slope is shared. This pays all the cases where a projectivity was constant, without an artificial matching color of all slopes.

## 3. Six-cycle count and return to the original scalar marks

For each of \(O(m'dB)\) actual choices of \(v_0,\pi_0,a\), (3) and the shared-slope cases bound the number of completions. Thus the genuine test graph has
\[
                     C_6\ll Lm'dB(d^{3/2}+n)
\tag{4}
\]
ordered simple six-cycles up to fixed orientation factors. These are incidence test cycles, not presumed simultaneous compatible original \(p\)-labels on their sides.

The number of nonbacktracking length-three paths from a point to a profile is \(\gg m'Bd^2/L\) for \(d\) away from the trivial low regime, on at most \(L(m')^2d/B\) endpoint pairs. Two different such paths with the same endpoints form a simple six-cycle, by \(C_4\)-freeness. Cauchy, allowing the identical-path term, therefore gives
\[
             B^3d^3\ll Lm' B(d^{5/2}+dn).
\]
It follows that \(d\ll L[(m'/B^2)^2+\sqrt{m'n}/B]\). With the trivial term at small \(d\), the original dyad's marked pairs cost at most \(LIB\), hence
\[
                  O\!\left(L[mB+m^3/B^3+m\sqrt{mn}]\right).
\]
Use \(B\le Ln\), sum the genuine dyads \(B\ge A/L\), and restore the singular-profile payment to get (1). One actual marked rectangle never gets a fresh \(p\) from the slope pair or from a test cycle.

For a global usable range, \(\sum_{h,q}m\ll Ln^4\) and \(\sum_{h,q}m^2\ll L E_8\) on the original exact marked source. Thus
\[
       \sum_{h,q}m\sqrt{mn}\ll L n^{5/2}E_8^{1/2}.
\]
If \(A\ge m^{1/3}n^\eta\) on the considered levels for fixed \(\eta>0\), the \(m^3/A^3\) term sums to \(O(L n^{-3\eta}E_8)\). Since \(m\le Ln^2\), the uniform sufficient width is \(A\ge n^{2/3+\eta}\) with slack. This rules out arbitrary, totally unrelated squared slope populations on **very rich** actual witnesses at a fixed-power scalar excess, provided the genuine parent-cell/witness ratio is paid. It does not close smaller width, where the \(m^3/A^3\) term may dominate.

For a related high-excess regime, suppose the original first prime bank has \(O(n)\) choices and the raw positive excess is \(n^{5+\delta-o(1)}\) with \(\delta>1/2\). Levels with \(m\le n^{3/2+\epsilon}\) have total \(\sum m^2\ll Ln^{11/2+\epsilon}\), negligible for \(\epsilon<\delta-1/2\). At a remaining level, the original cells with parent width \(K\le m^{1/3}n^\eta\) contribute at most \(O(n^{1+\eta}m^{4/3})\) pair marks, since every original physical point belongs to at most one cell at each fixed first prime, with ordered role multiplicity fixed. This is \(o(m^2)\) for \(\eta<2\epsilon/3\). Thus if a dominant raw stock of such high excess were supplied with two-affine witnesses of only a sufficiently small power-factor loss from their actual parent widths, the arbitrary-slope payment here would apply, without a separate palette. This conditional high-excess observation does not force such witnesses or address the small fixed-excess range.

The [exact executable regression](../experiments/support-adaptive-slope-transport-incidence.js) uses 40 genuine native vertices at the original exact \(h=3563,q=509\), appearing in 60 actual original two-mark pair comparisons. It checks 19,014 actual test triangle slope formulas, 18,968 genuine projective inverses, all 9,507 common-head rational recoveries and the degree-six maximum invariant fibre. The triangles are deliberately test incidences, not a claim that all their sides are original marked comparisons or that this small fixture supplies rich cells.
