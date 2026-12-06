# Two prescribed first carries, two genuinely rich third-score cohorts

This is a growing **modular** obstruction at the actual critical height, not a high exact-energy example. It strengthens the [arbitrary first-score digit construction](support-native-matching-first-score-digit.md), whose third-score result was only a typical-bin upper. For pure cubes take any growing squarefree inert conductor \(D=n^{1+\delta+o(1)}\), \(0<\delta<1/3\), of the usual small-prime type, and \(M\asymp n^2\). There is a real old globally raw/score-injective matching at the common unit class \(s\bmod D\) containing two disjoint cohorts of
\[
       \gg n^{1-3\delta-o(1)}\qquad\text{actual edges each}.
\]
Their first carries can be any fixed prescribed residues differing by a unit modulo \(D\), and every actual score in a cohort agrees **modulo \(D^3\)**. In particular all true cross-cohort lags are nonzero, are congruent to the same value mod \(D^3\), and have true \(p\)-adic valuation **exactly one** for every \(p\mid D\). The exact integer lags can vary.

## 1. A physical first- and second-carry collision count

Let \(L=\lfloor cM/D\rfloor<D\) for a constant \(c>0\). At each \(p\) take a signed-clean unit residue state \((x_0,y_0)\) with \(x_0^3+y_0^3=s\bmod p\), and use representatives for its CRT state mod \(D\). The cube map is bijective, so there are \(D^{1-o(1)}\) native states of this type (even with the prior optional affine screens on their permitted subpalette). A constant loss makes their true raw residue classes disjoint globally up to sign: for fixed native root its mate is uniquely read from the unit score, and the graph on signed residue orbits has bounded degree. This disjointness is **not** asserted at each small factor across all states. We may take two disjoint pools of this size. Fix any prescribed first carry in each pool. The [first-digit affine-lattice argument](support-native-matching-first-score-digit.md#1-unconditional-affine-lattice-freedom-for-the-first-lift-digit) supplies \(\gg L^2/D\) actual positive lifts \((x_0+DA,y_0+DB)\) from a common interval box of length \(L\) for \(A,B\), for every good ratio and every prescribed first carry. Its bad ratios cost \(n^{4\delta+2\epsilon+o(1)}=o(D^{1-o(1)})\), for \(3\delta+2\epsilon<1\). We choose the two pools after that removal.

To bound collisions of the second carry among the allowed lifts at one native state, fix the increments \(d_A=A-A',d_B=B-B'\) for two lifts with the same actual score residue mod \(D^3\). The first-difference equation is
\[
               x_0^2d_A+y_0^2d_B=0\bmod D .
\]
Apart from the diagonal, both increments are nonzero (since \(|d_A|,|d_B|<D\)), and at every \(p\mid D\) either both vanish or both are units. Put \(g=\gcd(D,d_A,d_B)\). The ratio \((y_0/x_0)^2\bmod D/g\) is prescribed. Given a ratio modulo one inert prime there are at most two possible raw native pairs, by taking the two possible \(y_0/x_0\) and reading \(x_0^3(1+(y_0/x_0)^3)=s\) via cube bijectivity. Hence the number of possible native states for these increments is at most \(2^{\omega(D)}g\).

At a prescribed state the condition that \((A',B')\) has the prescribed first carry is one affine line modulo \(D\), with coefficients \(3x_0^2,3y_0^2\). The second **difference** equation coming from the actual cubic expansion, after dividing the first difference by \(D\), is another affine line modulo \(D\), with coefficients \(6x_0d_A,6y_0d_B\); indeed \(A^2-A'^2=2A'd_A+d_A^2\) and similarly for \(B\). Its constant includes the true integer quotient from the first difference. At every \(p\mid D/g\) the determinant is a unit: otherwise \(d_A/x_0=d_B/y_0\), which in the first equation forces that common nonzero scalar times \(x_0^3+y_0^3=s\) to vanish. Thus \(A',B'\) are fixed modulo \(D/g\). In an interval of length \(L\) there are at most \(1+Lg/D\) choices of \(A'\), and at most one \(B'\) per \(A'\) via the first-carry line mod \(D\). No replacement of the actual integer first-quotient carry is used.

For \(e=1,2\), the divisor expansion of the gcd gives
\[
 \sum_{0<|d_A|,|d_B|\le L}\gcd(D,d_A,d_B)^e
       \ll L^2\sum_{\substack{q\mid D\\q\le L}}q^{e-2}
       \ll L^2D^{o(1)} .
\]
Consequently total off-diagonal second-carry collisions, summed across physical native states admitting the prescribed first carry, are at most
\[
 D^{o(1)}(L^2+L^3/D)\ll D^{o(1)}L^2.
\]
Diagonal collisions have the same upper: at good ratios the total first-carry lifts per state are \(O(L^2/D)\) by the first-digit fundamental parallelogram argument, and there are at most \(D\) states.

## 2. Actual same-third-digit classes and limitations

Across the pool there are \(\gg L^2D^{-o(1)}\) first-carry lifts. Cauchy in the set of attainable pairs \((\text{native state},\text{second carry})\) gives at least \(L^2D^{-o(1)}\) such attainable pairs. Average the **second** carry over its \(D\) values: some one carry is supported by \(\gg L^2D^{-1-o(1)}=n^{1-3\delta-o(1)}\) physical native states. Choose one actual positive lift per contributing state. Do this independently in the two pre-private pools with the two prescribed first carries. If these are consecutive then the difference of cross scores, divided by \(D\), is \(1\bmod D\) (or \(-1\) according to orientation), proving exact order one at every old prime. Both cohorts are honest old matching edges, with global raw and individual cube-score injectivity. If desired one can pad the ambient raw set to size \(n\) without creating extra old unit-score matched edges, by avoiding the finitely used signed mate orbits; there are \(D^{1-o(1)}\gg n\) native residues available and a cube-bijection mate determines at most one raw residue.

The modular fourth energy of one cohort is maximal, and the modular cross-lag co-bin is a full genuine Cartesian product (with arbitrary positive weights). This is not a lower bound on its exact energies: the quotient range of actual scores after division by \(D^3\) can still be \(O((M/D)^3)\), far larger than the square of the guaranteed cohort size. In particular the construction does not force repeated *one exact* \(t\), much less original weighted excess. It demonstrates that two coherent digits, true lag valuation one on the cross-rows, and the complete old globally-injective raw dictionary by themselves do not produce an exact counting contradiction.

The [actual integer regression](../experiments/check_support_native_third_digit_matching.js) uses \(D=11\cdot23\) and a short lift square of side \(67\); it exhibits physically disjoint cohorts of sizes 6 and 5 with prescribed consecutive first carries, only one third score residue each, and every individual actual cross-lag of order one at each old factor. The finite regressions assert no exact high energy.
