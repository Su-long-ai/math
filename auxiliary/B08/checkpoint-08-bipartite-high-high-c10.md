# B08 checkpoint 08 — a five-color high-high bipartite \(C_{10}\) (A05 h-color near-miss)

**Status: exact finite positive witness; superlinear growth remains OPEN.** This corrects checkpoint 07's invalid one-layer DAG interpretation. The same exhaustive \(M\le2000\) exact-selector scan contains a genuine high-high \(C_{10}\) in the A05 bipartite graph, with ten different physical supports and thirty distinct integer roots. It is not a matching and does not count four orientations of one support as four edges.

The reproducible standard-library regression is \`bipartite_high_high_c10.py\`.

## 1. Exact search cell

Use
\[
P(X)=X^3+X,\qquad p=20231,\qquad t=40462=2p.
\]
For every ordered record \((D,C,A,B)\), require
\[
P(A)-P(B)-P(C)+P(D)=t,
\]
\[
g_0=\gcd(A+D,B+C)=1,
\]
\[
h_0=\gcd(A^2-AD+D^2+1,\ B^2-BC+C^2+1)=2,
\]
all four primitive entries \(s,r,a,b\) to be \(p\)-units, and exact borrow
\[
\rho_A+\rho_D-\rho_B-\rho_C=0,\qquad \rho_X=P(X)\bmod p\in[0,p).
\]
Then every record has the same exact selector
\[
\boxed{(p,t,g_0,h_0,T,\eta)=(20231,40462,1,2,20231,0)}
\]
and the same exact lifted-root shift
\[
V_p(A)+V_p(D)-V_p(B)-V_p(C)=(0,2).
\]

Exhaustive ordered-pair joining for roots in \([1,2000]\) gives:
- 1,360 exact-selector oriented records before the two-height filter;
- 340 unordered four-root supports before the filter;
- 1,060 high-high oriented records;
- 265 high-high physical supports, each with exactly four orientations.

The two projective heights are
\[
H_1=H_p\!\left(\frac{A-B}{C-D}\right),\qquad
H_2=H_p\!\left(\frac{A-C}{B-D}\right),
\]
where \(H_p(a/b)=\min\max(|k|,|m|)\) over primitive \(k,m\) with \(ka\equiv mb\pmod p\). The high-high threshold is
\[
16H_1^2\ge p,\qquad 16H_2^2\ge p.
\]

## 2. The actual bipartite \(C_{10}\)

Keep the A05 left and right vertex copies distinct. The cycle is
\[
\begin{aligned}
L_{117}&-R_{165}-L_{400}-R_{549}-L_{743}\\
&-R_{784}-L_{633}-R_{669}-L_{947}-R_{890}-L_{117}.
\end{aligned}
\]
Its ten native records, each ordered as \((D,C,A,B)\), are:

| Edge | Native record \((D,C,A,B)\) | \(H_1\) | \(H_2\) |
|---:|---|---:|---:|
| 1 | \((117,165,151,80)\) | 71 | 37 |
| 2 | \((400,165,771,803)\) | 85 | 54 |
| 3 | \((400,549,497,277)\) | 59 | 123 |
| 4 | \((743,549,752,875)\) | 73 | 73 |
| 5 | \((743,784,517,405)\) | 112 | 114 |
| 6 | \((633,784,1367,1325)\) | 107 | 59 |
| 7 | \((633,669,364,134)\) | 115 | 112 |
| 8 | \((947,669,1097,1232)\) | 82 | 83 |
| 9 | \((947,890,368,579)\) | 81 | 83 |
| 10 | \((117,890,972,599)\) | 127 | 112 |

The left endpoints are
\[
\{117,400,743,633,947\},
\]
and the right endpoints are
\[
\{165,549,784,669,890\}.
\]
All ten endpoint integers are distinct. The twenty companion roots are
\[
\{80,151,771,803,497,277,752,875,517,405,
1367,1325,364,134,1097,1232,368,579,972,599\}.
\]
They are pairwise distinct and disjoint from all ten graph endpoints. Therefore the cycle has exactly
\[
\boxed{10\text{ graph edges},\quad 10\text{ distinct endpoints},\quad
20\text{ private companions},\quad 30\text{ distinct physical roots}.}
\]
Every edge has four distinct roots, and the ten unordered four-root supports are pairwise distinct. This is a genuine physical \(C_{10}\), not a matching and not an orientation-counting artifact.

## 3. Both switches are high and their ratios vary

The height lists are
\[
H_1=(71,85,59,73,112,107,115,82,81,127),
\]
\[
H_2=(37,54,123,73,114,59,112,83,83,112).
\]
Since
\[
\frac{\sqrt{20231}}4>35,
\]
every one of the ten edges is high in both switches. The minima are
\[
\min H_1=59,\qquad \min H_2=37.
\]

The two actual switch ratios
\[
\alpha=\frac{A-B}{C-D},\qquad
\beta=\frac{L+\alpha-1}{L},\quad L=\frac{B-D}{C-D}
\pmod p
\]
take ten distinct values each:
\[
\alpha=(19811,7576,14394,9699,5924,1876,7874,11717,3553,2513),
\]
\[
\beta=(6015,4871,11514,7205,10236,11315,18245,7597,3190,14271).
\]
Thus the cycle is not a repeated fixed-slope branch.

Every selected physical point \((W,W')=(3D,3C)\) satisfies the actual B04 switch conic. The ten conic residuals are zero, and the tangent denominators \(Q'\) are all nonzero, so the local branches are unramified at these points.

The support two-switch note's anchor discriminant is also nonzero at all ten points. For \(P=X^3+X\), its \(w_0=D,\ K=1\) specialization is
\[
D_\alpha(D)=(\alpha-1)\{3(\alpha^2+\alpha+1)D^2-(\alpha^3-4)\}.
\]
The ten values are
\[
(10169,8290,5603,11359,15571,5467,15565,63,19654,8819)\pmod p.
\]
Thus all ten points lie on nonexceptional geometrically irreducible conic branches, not on the identically split \(K=0,\ \alpha^2+\alpha+1=0\) exceptional branch.

## 4. Five B04 colors, six A05 colors, and the remaining h collision

Across the ten edges, each of the following five B04 colors is separately injective:
\[
(g,\ \rho,\ \Omega/g,\ \beta,\ \ell).
\]
Their exact residue lists are
\[
\begin{aligned}
g={}&(17758,11492,10833,10724,19274,8176,19686,18488,18774,17214),\\
\rho={}&(17407,19531,18318,16440,17930,17346,1974,13082,13248,15227),\\
\Omega/g={}&(16391,5672,10623,980,5743,7171,7522,15911,13045,15257),\\
\beta={}&(6015,4871,11514,7205,10236,11315,18245,7597,3190,14271),\\
\ell={}&(3703,14997,318,11092,17584,3945,15875,11519,7675,230).
\end{aligned}
\]
The ten exact integer cofactor determinants are also distinct:
\[
\begin{aligned}
\Omega={}&(2294084,428612308,81070648,230744186,169643716,\\
&-757286134,285325196,865202774,-495224074,-1118334062).
\end{aligned}
\]

We also computed the full A05 palette coordinates. The six labels \(A,B,C,R,\Omega,N\) are individually injective:
\[
\begin{aligned}
A={}&(-3408,-7520,-32780,-23862,-4592,-6342,-8280,-37530,-12027,-288329),\\
B={}&(-518,-244218,-6396,-26796,-90246,-403436,-152195,-121980,-192096,-39524),\\
C={}&(65660,1133528,740922,2128880,1498140,4218000,800591,3885644,1931735,1621521),\\
R={}&(1765344,1836519360,209660880,639406152,414409632,2558591112,1260174600,4577909400,2310338592,11395915396),\\
N={}&(-28521,-4261357,-2392829,-1759651,-391481,1177049,-3986424,-6287767,3123734,136719416).
\end{aligned}
\]
The sole A05 palette failure is the ordinary color
\[
h=A+D-B-C=(23,203,71,71,71,-109,194,143,-154,-400).
\]
Thus \(h=71\) repeats on edges 3, 4 and 5; there are eight distinct h-values. The C10 is therefore **not** a fully A05-rainbow cycle, even though it is a genuine root-simple high-high bipartite cycle and is rainbow in the B04 palette plus the other six A05 coordinates.

This is consistent with the main-integrator cross-check: its mixed-height six-cycles also have an h-color defect, while its high-high-only full-A05 scan has not found a physical root-simple cycle. Our C10 does not contradict that result; it isolates the remaining obstruction to the single h-color.


## 5. Correct alternating traversal and genuine turns

For even-numbered edges traverse the native record backwards; for odd-numbered edges traverse forwards. The A05 traversal records \((X_i,X_{i+1},c_i,d_i)\) are
\[
\begin{aligned}
&(117,165,80,151),\ (165,400,771,803),\\
&(400,549,277,497),\ (549,743,752,875),\\
&(743,784,405,517),\ (784,633,1367,1325),\\
&(633,669,134,364),\ (669,947,1097,1232),\\
&(947,890,579,368),\ (890,117,972,599).
\end{aligned}
\]
The exact traversal levels alternate \(+t,-t,+t,\ldots,-t\), as required by the bipartite A05 graph. With
\[
\Sigma_i=P(X_i)+P(X_{i+1})-P(c_i)-P(d_i),
\]
the exact turn identity is
\[
D_i=\frac{\Sigma_{i+1}-\Sigma_i}{2}=P(d_i)-P(c_{i+1}).
\]
The ten turns are
\[
\begin{aligned}
D={}&(-454871680,496528220,-302495790,603492220,\\
&-2416310300,2323798212,-1271911862,1675855282,\\
&-868494620,214410318).
\end{aligned}
\]
They are all nonzero \(p\)-units and
\[
\boxed{\gcd(D_0,\ldots,D_9)=2.}
\]
So the cycle also has a genuine common turn modulus \(m=2\).

## 6. What is corrected and what remains open

Checkpoint 07's numerical scan counts (1,060 oriented high-high records, 265 supports, and the support-overlap count) remain useful. Its directed-DAG conclusion was invalid because it merged the left and right vertex classes and tested the wrong graph. The corrected bipartite graph contains the \(C_{10}\) above.

This is a **finite positive witness**, not a superlinear family:
- only one explicit \(C_{10}\) is certified here;
- the scan is for one fixed \(p,t,T,\eta\) and roots at most 2,000;
- no growing sequence of primes or common-selector cells is constructed;
- no superlinear number of high-high supports or edge-disjoint high-high cycles is proved;
- the full A05 rainbow palette remains unchecked.

There is nevertheless a separate reason to persist. A05's current maximal-band reduction already produces \(n^{1+\gamma-o(1)}\) physical edges in one exact \((p,t,T,\eta)\) cell and extracts \(n^{1+\gamma-o(1)}\) edge-disjoint fully rainbow even cycles. B08's remaining job is to quantify the low-height branches inside that same physical cell, or prove that a power-sized subset of the A05 cycle packing has both switch heights high. The present \(C_{10}\) shows that the high-high condition is not intrinsically incompatible with a real cycle.

**Next active subclaim:** on a common exact-selector cell with \(p\asymp M\asymp n^2\), bound the number of records for which either
\[
H_p((A-B)/(C-D))<\sqrt p/4
\quad\text{or}\quad
H_p((A-C)/(B-D))<\sqrt p/4.
\]
If the union of these two low-height branches is below the A05 edge-density threshold, the existing Janzer packing can be run inside the high-high subgraph. Otherwise, classify the low-height conic components and determine whether they are paid by the exact primitive determinant or the common lifted-root shift. Keep the present C10 and the A08.20 matching as opposite regression controls.

No primary A01–A09 owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.
