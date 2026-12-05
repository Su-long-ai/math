# Four original private octets whose every positive recut stays Fermat S6

**Finite obstruction, not an ambient mass theorem.** An ordinal proper Galois subset of the six actual directions through a squarefree Fermat secant-third point cannot be forced simply by trying all genuine 2+2 sign-preserving row recuts and matchings of a true eight-root atom. The same counterexample holds simultaneously for all four original edges in one existing private rectangle at one old prime. The unrestricted scalar theorem remains open.

## Exact real data and representative recuts

Use the following actual positive integer rows in the order \((x,y;u,v)\), with true score \(t=x^3-y^3-u^3+v^3\):
\[
 E_1=(1,9;25,26),\quad E_2=(82,76;193,192),\quad
 F_1=(83,85;42,49),\quad F_2=(187,223;142,195).
\]
All four have \(t=p=1223\). The entire 16-root palette has injective signed raw and cubic-score residues at this old \(p\). This is the same true original rectangle as [the isotropic mixed-word example](https://github.com/Su-long-ai/math/blob/e11edbc39df131cfcbe6bcad10bbfb7ddab14ea4/notes/support-fixed-horizontal-cayley-spectrum.md), with live four-factor words also at \(q=11\), and its two genuine horizontal keys \((g-6j,jk-(5/6)k)=(2,7)\bmod11\); hence its four displayed original edges have \(H_{\rm hor}=5\bmod11\). These marks describe the original orientations. The *recut* levels may change, so no claim is made that every recut has the same old or fresh prime mark.

For an original pair \((E,F)\), give the positive roles to \((E_1,E_4,F_2,F_3)\) and the negative roles to \((E_2,E_3,F_1,F_4)\), with subscripts here denoting the four slots. Take any two original positive and any two original negative roots as the first re-cut row. The remaining two negative roots become the positive positions of the second row, and the remaining two positive roots its negative positions. The two true row scores are again exactly equal. Preserving the score signs, the ordering of each pair in each row can be chosen freely; it matters for the coordinate-aligned secant.

Simultaneous within-sign permutations of both rows act by an ambient linear automorphism preserving the level, so they may be used to fix the first row's internal order. The complementary split is obtained by interchanging the rows and applying the same sign-reversing coordinate permutation to both (changing \(t\) to \(-t\)); this is also an isomorphism of the projective pure-cube levels and their actual tangent direction sets. Thus it suffices to retain the positive pair containing one nominated positive root and test
\[
                 3\cdot 6\cdot 2\cdot 2=72
\]
representatives per original atom. Every one of these has nonzero recut level \(t'\), non-tangent secant with a finite third point, no zero homogeneous coordinate and no canceled pair at that point. These are direct exact checks, not dropped cases.

## Exact finite certificates for the 288 sextics

For each of the \(4\cdot72=288\) displayed representatives, put \(\Delta=F'-E'\), \(a=\sum_i\epsilon_i\Delta_i^3\), \(b=3\sum_i\epsilon_i(E'_i)^2\Delta_i\) with the original signs \(\epsilon=(1,-1,-1,1)\). The actual third point, homogenized, is
\[
                    [a E'+b\Delta:a].
\]
Indeed the normalized line parameter is \(b/a\) from its cubic's roots \(0,1,b/a\). Rejecting \(a=0,b=0,b=a\) checks all claimed finiteness and non-tangency here. The exact residues \(c_i\) for its six directions are its first four signed homogeneous cubes and \(c_5=-t'a^3\). At the no-cancellation point the six directions are the first three moment equations in the ratios \(y_i\) after \(y_1=0,y_2=1\), as in [the discriminant calculation](support-fermat-secant-native-discriminant.md). Solve the first linear equation for \(y_5\), and take the Sylvester resultant of the degree-two and degree-three equations in \(y_4\). Its degree in the remaining \(y_3\) is at most six (the two total degrees are two and three); a squarefree degree-six specialization makes this a separating sextic.

The [deterministic executable certificate](../experiments/check_support_fermat_every_positive_recut_s6.js) verifies for every representative three good prime reductions with Frobenius cycle types
\[
                (6),\quad (5,1),\quad (2,1,1,1,1)
                  \ \text{or}\ (3,2,1).
\]
The test uses exact integer third-point coordinates and reduction of their signed cubes. The resultant is interpolated at seven distinct residues; it additionally checks two unused interpolation points, the good degree and squarefreeness. The factor degrees are read by \(\deg\gcd(R(Y),Y^{\ell^k}-Y)\) for \(k=1,\ldots,6\) at each certifying prime \(\ell\). No numerical roots, approximate factor heights, asserted Galois group routine, or inference from one mod-\(\ell\) split to a characteristic-zero split is used. The largest certified primes among the 288 cases for the three types are respectively \(229,173,317\).

At good leading coefficient and discriminant, the finite-field factor degrees give the corresponding cycle type in the characteristic-zero Galois group. The 6-cycle gives transitivity. A 5-cycle is incompatible with a nontrivial block system of size two or three on six points: the induced action on two or three blocks has order dividing both 5 and the corresponding symmetric group order, and inside one of those blocks order 5 is again impossible. Thus the group is primitive. It contains a transposition either directly from the third type or by cubing a \((3,2,1)\) element. In a primitive transitive subgroup, the normal subgroup generated by all conjugates of that transposition is transitive (its orbits form an invariant block system); a transitive group generated by transpositions is all \(S_6\) by the connected transposition graph. Hence the geometric direction algebra of every displayed rational third point has actual rational Galois group \(S_6\).

In particular not even every genuine positive recut on the same atom, nor the four-atom block with the original horizontal equality, can guarantee a nonempty proper Galois-stable subset of the six directions. This does not preclude such subsets on large arithmetic classes, does not imply the \(S_6\) class carries a fixed fraction of some hypothesized excess, and does not claim that a recut keeps the original prime labels.
