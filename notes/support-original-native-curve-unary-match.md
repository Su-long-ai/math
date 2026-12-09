# A real native curve-by-curve matching with entirely unary literal phases

**The unresolved scalar theorem is OPEN.** This is a local boundary for the curve-dominant branch of the genuinely native small-prime test. Two rich bounded-degree curves, with all nonfixed raw head projections nonconstant, can have plenty of proper true edges at \(q\mid t\), even of exact depth one. Yet the entire \(\mathbb F_q\) matching of their two phase words is unary. In particular no nontrivial sign curl follows merely from two rich curves and positive native matching mass. This example neither gives a global excess nor rules out a successful change of head on an unrestricted stock.

## 1. Two actual curves on one real signed cut

For \(f(x)=x^3\), use \(C=1459=11^3+2\cdot4^3=1^3+2\cdot9^3\) and true quartets
\[
 E_u=(11,\ 4(6u^3-1),\ 24u^2,\ 4(6u^3+1)),\qquad
 F_r=(1,\ 9(6r^3-1),\ 54r^2,\ 9(6r^3+1)).
\]
The identity
\[
 (6s u^2)^3+[s(6u^3-1)]^3-[s(6u^3+1)]^3=-2s^3
\]
verifies the literal same \(C=f(a)-f(y)-f(A)+f(Z)\) on each shore. Each carrier is a rational cubic: its projection to the first unknown squared coordinate and the variable cubic coordinate is a cuspidal cubic, and the two varying odd-looking slots differ by a nonzero constant. The parameter is recovered rationally by \((y+s)/A\). All three nonfixed raw coordinates are strictly monotone for positive integer parameters. For every fixed \(0<\rho<2/3\), take both actual intervals to be \(1\le u,r\le S=\lfloor n^\rho\rfloor\). All these roots fit in \([1,M]\) with \(M\asymp n^2\), and use at most \(6S+2<n\) elements before any padding. In this chosen low-degree stock the other three heads are injective on each shore; re-heading to one of them does destroy its particular large fixed-head fiber.

The literal original lag for a compatible pair is
\[
               t=f(11)-f(y)-f(1)+f(v)
                 =1330-y^3+v^3 .
\]
Let \(q\equiv2\bmod3\) be an odd actual small prime, \(q\asymp n^\theta\) for any fixed \(0<\theta<\rho/2\), with finitely many exceptional primes excluded. Cubing is bijective in \(\mathbb F_q\). The map \(u\mapsto y=4(6u^3-1)\) is bijective, similarly \(r\mapsto v=9(6r^3-1)\), and equality \(q\mid t\) is \(y^3-v^3=1330\). Consequently each source \(u\bmod q\) has exactly **one** target \(r\bmod q\), and vice versa. The entire native \(u\)-match layer on this genuine curve pair is a matching of residue classes (with many true integer lifts at both ends), not a complete Cartesian product of the two curve residue supports.

All raw native gates keep all but \(O(1)\) of these residue pairs. One uniform justification: the parameter correspondence is a geometrically integral degree-nine affine curve in \((u,r)\). On the smooth Fermat cubic \(y^3-v^3=1330\), pull back the two Kummer coordinates \(u^3=(y/4+1)/6,\ r^3=(v/9+1)/6\). Above \(y=-4\) the first has a simple zero, and the second is a unit (there \(v^3=-1394\)); above \(v=-9\) the roles exchange (there \(y^3=601\)). These give independence of the two cubic classes in the geometric function field and hence degree 9 of the parameter extension. Equivalently the affine parameter equation is geometrically integral, since the substitutions give an integral localized coordinate ring over the integral Fermat base with those degree-nine generic fibers; the pullback is finite flat over the base with the monic two Kummer equations, so it has no extra vertical components. The raw signed-score aliases are raw signed-root aliases at inert \(q\), cut by polynomials of degree at most 3 that are nonzero. The genuine \(H'\) and \(I\) raw factors have degree at most 6 in \((u,r)\), and are nonzero (in particular \(D_2=10\), while at \(u=r=0\) the mixed determinant \(jk-rs=114\), the crossed numerator determinant is \(50\), and \(G=1330\)). Thus Bézout removes only \(O(1)\) residues, for large \(q\).

On each surviving residue pair there are \(\asymp (S/q)^2\) actual integer coefficient pairs, for a total \(\asymp S^2/q\) in the genuinely marked layer. To insist \(v_q(t)=1\), for any fixed source \(u\) the derivative of \(v^3\) in \(r\) is nonzero modulo \(q\) on the proper branch (\(r,v\ne0\)), so only a single class modulo \(q^2\) of the already matching targets has \(q^2\mid t\). Since \(q^2\ll S\), deleting it removes an \(O(1/q)\) fraction; it also removes any exact \(t=0\). All remaining original \(q\)'s are genuine divisors of the actual nonzero lag on their very own physical octet. No independently sampled test prime is being substituted for a native mark. If a bank assignment selects a subgraph of this same layer, the unary statement below survives on the subset.

## 2. Literal phases are unary on the true marked graph

On every genuine matched edge the words \(H'\bmod q\) and \(I\bmod q\), and hence every measurable finite-field phase of them, are functions of the source residue \(u\bmod q\) alone: \(r\bmod q\) has already been read from it. In particular the quadratic sign of \(J=H'/I\) is exactly removable by one single-shore row gauge. Any all-live four-cycle at this fixed \(q\) has multiplicative sign curl \(+1\), even if it uses four different actual nonzero lags and all four native valuations are exactly one. This is stronger than saying that a complete operator estimate fails to prove a lower; it is an explicit true algebraic reason why no **nonunary** lower exists on this case without more hypotheses.

The [exact regression](https://github.com/Su-long-ai/math/blob/0aaa81cd5336161cd4987a577d278f3fed0797fd/experiments/support_original_native_curve_unary_match.js) takes \(q=53\), true \(C=1459\), source parameters \(1,54\) and target parameters \(43,96\). All four actual lags are nonzero and have \(v_{53}(t)=1\). Each edge is signed-score clean modulo its true \(53\). The actual literal readings are \(H'=7,\ I=31\bmod53\), and \(\chi_{53}(J)=-1\) on all four edges. The across-edge repeated slots are only the two fixed heads; within each edge all eight physical roots are distinct. There is deliberately no demand for all board vertices to have different residues modulo this small native prime.

This does not preclude a different prime class: at split primes the cube map need not be injective and the residue matching may gain branches. Nor does it establish that any low-degree carriers dominate the actual global eighth-moment excess; this one carries only one \(C\)-level with two fixed heads. Its purpose is to rule out a density-only **nonunary** transfer within the original marked curve-by-curve layer.
