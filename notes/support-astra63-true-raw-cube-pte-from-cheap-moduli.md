# Many true bounded-order PTE differences on a raw low-growth set

**Proved supplied-structure branch.** The [entropy-interpolated modulus](../checkpoints/original-entropy-interpolation-cheap-power-moduli.md) removes a real obstruction to obtaining actual Prouhet–Tarry–Escott differences on a raw set of subpower doubling. The arbitrary-height, arbitrary-raw-stock supplier in [the main checkpoint](../checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md#3-a-separate-consequence-on-arbitrary-low-folds-and-the-gap) remains open.

Let \(H\subset[-m^C,m^C]\cap\mathbf Z\) have \(m=|H|\to\infty\). Suppose that for every fixed \(j\ge1\),
\[
                          |jH|\le m^{\rho+o(1)}\qquad (1\le\rho<5/4).
\]
Then the set of actual integer differences
\[
 \mathcal D_4(H)=\left\{
    \sum_{i=1}^4(t_i^3-u_i^3):\ 
    t_i,u_i\in H,\ \sum(t_i-u_i)=\sum(t_i^2-u_i^2)=0
                              \right\}
\]
contains at least \(m^{7-4\rho-o(1)}\) distinct nonzero values. In particular if \(H\) has raw doubling \(m^{o(1)}\), then \(\rho=1\) by Plünnecke–Ruzsa, and the bound is \(m^{3-o(1)}\). The proof does not require even a single three-term arithmetic progression in \(H\).

## Affordable exact lifting

Translate the raw variables so that \(0\in H\); the displayed PTE differences are invariant under a common translation, by the two lower exact equalities. Pass to a subsequence along which \(b_j=\lim\log_m|2^jH|\) exists for every fixed \(j\). The \(b_j\) increase to \(b\le\rho\). Select an integer \(j=j(m)\) tending to infinity sufficiently slowly that \(Y=2^jH\) remains at polynomial height and \(|Y|,|2Y|=m^{b+o(1)}\). The argument below is uniform under subsequences, so it proves the asymptotic assertion.

Apply entropy interpolation with \(h=1,\beta=b\). Choose \(d=m^{b+o(1)}\) with \(|(2Y-2Y)\cap d\mathbf Z|\le m^{o(1)}\). There is an extra prime \(p=m^{o(1)}\) dividing none of the nonzero values in that intersection, since each has at most \(O_C(\log m)\) distinct prime divisors and a dyad of size \(m^{o(1)}\) may be taken sufficiently large compared to the forbidden list. Thus \(q=pd=m^{b+o(1)}\) has
\[
                         (2H-2H)\cap q\mathbf Z=\{0\}.
\]
The extra prime does not need to be chosen at a uniform prescribed growth rate. Since \(0\in H\subset Y\), reduction modulo \(q\) is injective on \(H\), and every additive square formed by true images lifts to an exact square, including its exact actual edge differences.

## Cube counting and actual third differences

Put \(A=H\bmod q\). The \(U^3\) inequality for the indicator of \(A\) in the cyclic group gives at least
\[
                   q^4(|A|/q)^8=m^{8-4b-o(1)}
\]
ordered additive cubes \((x,h_1,h_2,h_3)\) all of whose eight vertices are in \(A\). This inequality is three applications of Cauchy–Schwarz to the unnormalized additive-cube sum. Each zero-direction degeneration is just an ordered additive square; any three of its vertices determine the fourth, giving at most \(m^3\) per zero direction. Since \(b<5/4\), at least \(m^{8-4b-o(1)}\) cubes have all three steps nonzero in the cyclic group.

For each such cube, lift the base and the three first edges to true \(a,h'_1,h'_2,h'_3\). The six face relations lift because they are genuine \(2H-2H\) relations. All eight vertices therefore lift to \(a+\sum_{i\in I}h'_i\) with \(h'_i\ne0\). The signed cube sum of any polynomial of degree at most two is zero, and for \(x^3\) is \(6h'_1h'_2h'_3\ne0\). Assign the four even and four odd vertices to the two sides. For a specified nonzero product, there are only \(m^{o(1)}\) ordered signed triples of integer steps by the divisor bound in polynomial height, and at most \(m\) actual choices for the base. Hence the claimed number of distinct true PTE differences follows. This proof uses a modular pattern only in a model whose relevant relations lift exactly; a modular cube by itself would not prove the integer claim.

## Limit

Low growth of the score set \(f(X)\), even with the modulus in the main checkpoint, has **not** been shown to supply a raw residue class \(H\) obeying \(\rho<5/4\). A raw Sidon set can have \(|2H|\) of order \(m^2\), so the present cube branch cannot replace the general PTE supplier. One can improve the degenerate subtraction when the true ordinary additive energy of \(H\) is known: each zero-direction count is exactly that energy under the no-wrap model, rather than its trivial bound \(m^3\).

## Finite regression

The [fixture](../experiments/astra63_true_raw_cube_pte.py) ran in [GitHub Actions #49002478920 / job #150722235988](https://github.com/Su-long-ai/math/actions/runs/49002478920/job/150722235988) at `2f9eeac74cb82916a78f6ef4b6547f83a7bdb389`. A translated 17-root fixture modulo the composite integer 50 gave 5,400 actual nonzero-step cubes, 6,485 degenerate cubes and 136 distinct nonzero cubic differences. A 16-root ternary digit fixture with **no nonconstant three-term arithmetic progression** gave 960 true cubes and 32 distinct nonzero differences. Dropping the no-wrap test in the separate modulus 11 fixture produced 552 false raw lifts; these did not count as true PTE. Both lower moments were checked exactly in all true cases. This is not a numerical estimate of the asymptotic exponent.
