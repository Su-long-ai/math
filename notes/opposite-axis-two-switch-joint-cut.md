# Two true opposite-axis switches give a joint fifth-scale cut

This is an actual marked mixed estimate, not an assertion that the [own-\(p\) theta](axis-diverse-shared-root-theta.md) must contain the required switches. It uses the same integral cubic \(f\), its common injective monotone piece, and the same marked bands \(p\asymp P,\ q\asymp Q,\ s\asymp S\). Write a block as \(B=(x,y,u,v)\), with signs \(+,-,-,+\) and score \(f(x)-f(y)+f(v)-f(u)\). All blocks asserted below are genuinely four-distinct. The input lightness caps for actual residues modulo \(q\) and \(s\) imply the corresponding score-cell caps \(M^\eta n/Q\) and \(M^\eta n/S\): at a good prime a nonconstant cubic has at most three residues of a prescribed score. Exclude the finitely many primes dividing the leading coefficient.

Fix a marked actual block \(B_0=(x_2,y_2,u_0,v_0)\) of exact nonzero score \(d\) with its true \(p,q,s\), so \(q\mid x_2-u_0\) and \(s\mid v_0-y_2\). A second actual block \(B_1=(x_1,y_1,u_1,v_1)\) of the same \(d\) can have the following two actual witnesses:
* a block \(B_h=(x_1,y_2,u_h,v_h)\) of exact score \(d\) with \(q\mid x_1-u_h\);
* a block \(B_v=(x_2,y_1,u_v,v_v)\) of exact score \(d\) with \(s\mid v_v-y_1\).

The witnesses may be chosen adaptively and are not counted with their multiplicities in the original pair \((B_0,B_1)\). No further crossed label or own-\(p\) condition on either witness is necessary. Each common prime is at the **opposite** displayed endpoint: \(q\) repeats at \(y_2\), and \(s\) repeats at \(x_2\). The proposition therefore does not require the already sparse own-axis repeated turn.

## Count both unknown displayed roots without summing witness paths

At fixed \(B_0,p,q,s\), subtract the two exact equations for \(B_h\) and \(B_0\) modulo \(q\). The top crossed scores vanish at \(q\), so
\[
 f(v_h)\equiv d+f(y_2)\equiv f(v_0)\pmod q.
\]
Choose the actual \(v_h\) in its score cell, with at most \(M^\eta n/Q\) choices. For each value, the remaining actual pair satisfies
\[
                   f(x_1)-f(u_h)=d+f(y_2)-f(v_h)\ne0.
\]
The nonzero binary difference determines a divisor-size list of ordered integer pairs, hence of actual \(x_1\)'s. Thus the possible \(x_1\) belong to a set \(\mathcal X(B_0)\) of size \(M^\eta n/Q\), independent of \(B_1\) and \(B_v\).

Similarly, \(f(u_v)\equiv f(x_2)-d\equiv f(u_0)\pmod s\). Choose the actual \(u_v\) in its score cell at cost \(M^\eta n/S\) and use the prescribed nonzero binary difference
\[
                       f(v_v)-f(y_1)=d-f(x_2)+f(u_v)
\]
to obtain a set \(\mathcal Y(B_0)\) of size \(M^\eta n/S\). The two sets are built independently from the anchor and the entire input, not from the unknown closing diagonal.

Consequently \(B_1\) has only \(M^\eta n^2/(Q S)\) possible displayed pairs \((x_1,y_1)\). For each, the true hidden pair has the prescribed nonzero score \(d-f(x_1)+f(y_1)\), so it also costs divisor-many. Sum over all actual marked anchors using the raw \(\ll M^\eta n^4/P\) bound (two \(p\)-strides with true crossed labels of bounded multiplicity). The original marked mixed contribution of pairs with these witnesses is at most
\[
                          M^\eta\frac{n^6}{P Q S}.
\]
Thus it is \(\ll M^\eta n^5/P\) when \(Q S>n\), negligible against the original mixed lower \(T/(P(\log n)^{O(1)})\) for \(T\ge n^{5+\delta}\) with small divisor losses. It is also small against the \(p\)-only square lower \(T/(P^2(\log n)^{O(1)})\) provided \(P n/(Q S)\ll n^{\delta-\xi}\) for a fixed \(\xi>0\); do not compare it directly with a lower that has paid for both crossed primes.

If both witnesses also have the same actual hidden \(p\)-row as \(B_0\), the same argument uses the true \(pq\)- and \(ps\)-light caps (solve the cubic in the large-prime coordinate first). The bound in that marked branch improves to \(M^\eta n^6/(P^3 Q S)\). No such hidden-row condition is needed for the main cut.

## Exact translated variant and its limit

The same proof permits the two witness scores to be \(d+\Delta_h\), \(d+\Delta_v\) where each shift ranges over a supplied set, of sizes \(L_h,L_v\), depending on the full true anchor but not on either unknown closing endpoint. Shift the known residue of \(f(v_h)\) by \(\Delta_h\) and that of \(f(u_v)\) by \(-\Delta_v\), then use the unchanged nonzero signed binary factorization at each actual witness. This multiplies the mixed bound by \(L_hL_v\). Equivalently one can allow \(f(x_1),f(y_1)\) to be supplied exact translates of the scores of the two respectively recovered displayed witness choices, with the same two list factors. This version is compatible with true partial-path alternate sums only when those sums have already been placed in short lists independent of the unknown closing endpoints.

An arbitrary long theta does not supply these two direct switched positions or short lists for the alternate score sums that would stand in for them. Even in abstract bipartite graphs, all turns can be opposite-axis constant (let \(q\) depend only on \(y\), and \(s\) only on \(x\)), while there are no 4-cycles and hence no pair of distinct graph edges supported on both switched positions. The proof is a genuinely coupled fourth-corner count on the original marked mass, not a proof that this joint branch covers it.

## Longer paths with normalized weights

On an odd path of length \(k\ge3\) from \(x_*\) to \(y_*\), an opposite-\(q\) repeat at the first internal \(y\)-turn puts \(x_*\) in the menu of the second edge \(B_L\). An opposite-\(s\) repeat at the last internal \(x\)-turn puts \(y_*\) in the menu of the penultimate edge \(B_R\). For \(k=3\) these are the same edge, so the joint cut applies to any actual outer block at exact \(d\) with these terminal roots, even if that outer block is not a marked edge in the path graph. A closing edge of the marked graph itself is not required.

For \(k\ge5\) the two menus generally have different anchors. The right menu depends only on \((d,x_R,s_R)\), where \(x_R\) is the displayed \(x\)-endpoint of \(B_R\); this follows from \(f(u_R)\equiv f(x_R)-d\pmod{s_R}\). If the alternating hidden subtotal \(C\) of the middle odd \((k-2)\)-edge subpath is known, then \(f(x_R)=f(y_L)+d-C\) and active injectivity recovers \(x_R\) from the left anchor and \(C\). Thus a subpower-size menu for true \((C,s_R)\) per left anchor would extend the mixed cut. The parity result gives inequality of the left/right same-family labels, not a formula for the right label or \(C\).

A different scale-preserving statement does not require a small support. Let \(L(B_L,B_R)\ge0\) be any route-induced weight at the same exact \(d\), of total mass at most \(1\) over \(B_R\) for every marked \(B_L\), chosen independently of the tested outer block \(B_1\). Then
\[
 \sum_{B_L,B_1:\ d(B_L)=d(B_1)}
       \ \sum_{B_R} L(B_L,B_R)\,
             {\bf 1}_{x_1\in\mathcal X(B_L),\ y_1\in\mathcal Y(B_R)}
       \ll_\eta M^\eta n^6/(P Q S).
\]
For each fixed pair of menu anchors the outer count is the same \(M^\eta n^2/(QS)\); sum first over \(B_1\), then use the row-mass cap and the raw budget for \(B_L\). This applies to arbitrary normalized walk distributions independent of \(B_1\). Theta existence alone gives no lower for this expression: the path distribution conditioned on the tested pair of terminal roots changes with \(B_1\). Paying the entire number of path anchors instead loses the bound.

[Exact checks](../experiments/opposite_axis_two_switch_checks.py) verify both a genuine twelve-root two-switch closure and the fixed seven-root opposite-axis example with gcd \(1\) in the [companion note](anti-axis-six-root-hexagons-and-theta-compression.md). The latter is generated from the exact CRT parameters; the script prints its actual root table and scalar level.
