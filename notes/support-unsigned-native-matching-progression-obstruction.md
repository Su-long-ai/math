# Exact cubic-progression matchings with unsigned CRT isolation

This is a deliberately restricted adversarial family. It shows that ordinary injective CRT matching and a genuine squarefree native-size conductor **alone** do not suppress exact fourth additive energy in the number of matching edges. It is not a counterexample to the fully signed-isolated stock used in the original positive argument, nor to any \(M^\epsilon m^2\) assertion; neither of those omissions is hidden. In particular it upgrades the purely unsigned relaxation from a finite matching following a low-dimensional carrier obstruction to actual exact superquadratic energy at growing sizes, at uncontrolled physical height.

Fix a large m and a squarefree product \(D\) of primes \(p\equiv2\bmod3\), all \(p>3\), with \(\varphi(D)>2m\). Require \(\sum_{p\mid D}1/p\) less than the positive density below. One can take the actual native-size regime \(D=(2m)^{1+\gamma+o(1)}\) with \(\asymp\sqrt{\log m}\) primes of size \(\exp(\sqrt{\log(2m)})\), even with \(p\equiv11\bmod12\), by the prime number theorem in that fixed class. Use \(f(x)=x^3\). There exist disjoint sets of positive integers \(X,Y\) of m roots each, and a bijective matching \((x_i,y_i)\), such that:

* all \(2m\) raw roots, and all \(2m\) cubic scores, are distinct modulo D if signs are not included;
* the exact positive \(S_i=x_i^3+y_i^3\) form one nonconstant arithmetic progression of length m, with \(D\mid S_i\) for all i;
* the genuinely endpoint-disjoint nonzero-lag fourth energy of the exact quotients \(S_i/D\) is \(\frac23m^3+O(m^2)\).

## Construction by actual rational points and weak approximation along one cyclic group

By [Alpöge–Bhargava–Shnidman, Theorem 1.1 and its rank-one proof](https://arxiv.org/abs/2210.10730), a positive lower proportion of positive integers a give a positive-rank Fermat twist \(E_a:X^3+Y^3=a Z^3\) over \(\mathbf Q\). Deleting the union of multiples of the primes of D costs at most their reciprocal sum in upper density. The remaining rank-positive integers have positive upper density, so by [Szemerédi's theorem](https://doi.org/10.4064/aa-27-1-199-245) they contain a genuine nonconstant integer arithmetic progression \(a_1,\ldots,a_m\). Every \(E_{a_i}\) is smooth at each prime of D. Its infinity flex \([1:-1:0]\) is the rational group origin.

For each i choose a nontorsion rational point and multiply it by a common positive multiple sufficient so that, at each \(p\mid D\), it belongs to the domain of the injective p-adic formal logarithm near the origin; also put it in the real identity component if necessary. Write \(w=Z/X\) near the flex so
\[
 X/Z=1/w,\qquad Y/Z=(-1+O(w^3))/w .
\]
The formal logarithm of the resulting point at \(p\) is nonzero. If its valuation there is \(h_{i,p}\), then for any \(K_p\) sufficiently large and any prescribed \(u_{i,p}\in\mathbb F_p^\times\), one congruence on the integer multiplier, modulo \(p^{K_p-h_{i,p}+1}\), arranges
\[
             v_p(w)=K_p,\qquad w/p^{K_p}\equiv u_{i,p}\pmod p .
\]
This follows because the formal logarithm has linear term w and higher terms of larger valuation sufficiently near the origin. The \(K_p\) can be chosen common over i at each p. The congruences combine by CRT. The allowed multipliers form an arithmetic progression, whose actual points are still dense in the real identity circle because the point is nontorsion. The real curve \(X^3+Y^3=a_i Z^3\) is connected (its real Weierstrass cubic has one real root), and its positive affine quadrant contains an open arc. Choose an allowed multiple in that arc, yielding positive rational \(x_i',y_i'\) with exact score \(a_i\).

Choose the \((u_{i,p}^{-1})_{p\mid D}\) as distinct units modulo D, no two opposite; there are more than m sign pairs of units to choose from. Let \(L\) be a common denominator of these actual finitely many rational roots, the least common multiple for concreteness. It has \(v_p(L)=K_p\) at the selected primes, because both affine coordinates have exact pole valuation \(-K_p\). Therefore the positive integers \(x_i=Lx_i', y_i=Ly_i'\) have, at every p,
\[
 x_i\equiv (L/p^{K_p})u_{i,p}^{-1},\qquad
 y_i\equiv -(L/p^{K_p})u_{i,p}^{-1}\pmod p.
\]
The units \(L/p^{K_p}\) are common across i; raw residues are distinct unsigned by the code choice. Cubing permutes every \(\mathbb F_p\) for \(p\equiv2\bmod3\), so the same holds for their scores. The exact scores are \(S_i=L^3 a_i\), a nonconstant AP with \(D\mid S_i\). On any nonzero lag \(h\) measured in units of the exact AP difference, the number of pairs is \(m-|h|\); summing squares gives \(\frac23m^3+O(m^2)\), and the further excision of repeated indices costs \(O(m^2)\). All four-edge surviving relations really use eight distinct positive integral roots.

## Limits that matter

Here \(x_i\equiv-y_i\pmod D\) and \(x_i^3\equiv-y_i^3\pmod D\), so every matching pair hits a **signed** alias. The whole family is excluded by the stronger original signed raw/score isolation; it is not a counterexample to the signed stock in the main theorem. The integer height after clearing the simultaneous denominators is uncontrolled as a function of m, so a subpower factor in physical height can absorb the displayed energy. In particular this does not justify discarding either the height bound or the signed veto from an arithmetic proof, nor claiming that the uniform \(M^\epsilon m^2\) estimate has failed.
