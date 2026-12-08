# A common conductor with changing native score permutations

**Unrestricted scalar cubic eighth moment OPEN.** This is an extension of the [same-conductor disjoint score-chord estimate](https://github.com/Su-long-ai/math/blob/ff7a2673948add1796482342433ff055fdccfefa/notes/support-disjoint-same-conductor-score-chords.md). The new condition may select a **different true physical matching independently at each prime power**; it includes certain higher-score congruences without choosing any matching at all. No common conductor of this type is supplied by sixteen coprime packets or by the original lag alone.

Let \(f\) be a cubic in the coefficient-uniform least combined-height counterexample setting of the cited result, with \(T>K_\eta H^\eta n^5\), on a monotone sector. The same-conductor estimate pays the entire original physical population of any fixed opposite-sign perfect matching whose four actual nonzero score differences have some common divisor \(d\ge P\), by
\[
                                \ll L P^{-\eta/3}T,                  \tag{1}
\]
without enumerating the true divisor names. The number of fixed matchings is at most 24.

## 1. A matching that may change with every prime power

Suppose for each actual original octet there is an integer \(D\ge P\), possibly chosen after all eight roots, such that at every \(p^e\Vert D\) its four plus scores can be matched as a multiset to its four minus scores modulo that \(p^e\). Choose an actual permitted matching separately at each atom. Sort the atoms by the literal permutations. Some group has product \(d\ge D^{1/24}\); for its one permutation, \(d\) really divides all four actual score differences. A bounded union of (1), not a new enumeration of all prime-to-permutation maps, gives \(\ll L P^{-\eta/72}T\). This argument preserves every old physical weight and any old assigned prime; \(D\) is an optional additional divisibility, not a substitute phase.

The same conclusion with the corresponding exponent works when, at every \(p^e\), the actual matching is known only after an explicit conductor truncation. The following elementary form of root matching is useful at arbitrary depth. Let two monic integer polynomials of degree \(k\), all of whose roots are integers, have coefficient differences divisible by \(p^e\) with \(e>0\). For \(m=\lceil e/k\rceil\) choose a noninteger \(t\) with \(m-1<t<e/k\). Around any fixed integer representative \(x\), the weighted Gauss norm at radius \(p^{-t}\) of the first polynomial after translation by \(x\) is at least \(p^{-kt}>p^{-e}\); the perturbation norm is at most \(p^{-e}\). In each linear factor the unique leading term for this weighted norm is its linear term exactly when that root is in \(x+p^m\mathbb Z_p\); otherwise it is its constant term. Consequently the unique maximizing degree of the product is the number of roots in that raw residue class. The smaller perturbation preserves it. The two polynomials have the same number of roots in each residue class modulo \(p^m\), and their original roots can thus be matched there. Repeated roots, if any, are counted with multiplicity. There is no false Hensel uniqueness at ramified roots.

In the original scalar equation, write \(\Lambda_j=\sum_+f(x)^j-\sum_-f(x)^j\) on the eight physical roots, so \(\Lambda_1=0\) exactly. If \(D\) divides \(\Lambda_2,\Lambda_3,\Lambda_4\), Newton identities give congruence of the two monic score-root polynomials at depth \(e-v_p(4!)\) (when positive). Indeed by induction at stage \(j\), the difference of elementary symmetric coefficients has valuation at least \(e-v_p(j!)\), by subtracting Newton's identities and dividing by \(j\). The preceding argument matches each \(p\)-part at exponent at least \(\max(0,(e-v_p(4!))/4)\). The new modulus is at least \((D/24)^{1/4}\). Thus \(D\ge P\) here costs \(\ll L P^{-\eta/288}T\). The fixed-depth small-prime loss affects only an absolute constant.

## 2. The sharper two actual native faces

Now use two disjoint original \(2+2\) score faces: their signed sum differences are \(t\) and \(-t\) for the actual native lag \(t\), as in the exact two-face original recut. If \(D\mid t\) and \(D\) also divides the two corresponding signed **score-square** differences, each face gives two monic quadratics with coefficients congruent modulo \(p^{e-v_p(2)}\). The same argument with \(k=2\) matches each face after a total modulus at least \((D/2)^{1/2}\). There are only \(2^2=4\) compatible combined permutations, because the two faces use disjoint true slots. Consequently \(D\ge P\) costs
\[
                              \ll L P^{-\eta/24}T.                 \tag{2}
\]
At atoms where the native first-face chord score is a unit and \(p\ne2\), the square gate has the particularly literal description: if \(A-B\equiv A'-B'\equiv G\bmod p^e\), then
\[
 A^2+(B')^2-B^2-(A')^2\equiv 2G(B-B')\pmod{p^e}.
\]
It is exactly one cross-shore physical endpoint score agreement, with the partner agreement then automatic. In a native gate requiring distinct physical signed score residues, this is absent rather than a source of excess. When scores and root differences ramify, the weaker depth-truncation proof is necessary.

## 3. Real growing counterexample to a single full-\(D\) permutation

In the pure cubic case take \(u=11^k,v=5^k,\ k\ge2\) and
\[
 A=u^2+v^2,\quad B=2A,\quad a=u^2-v^2-4uv,\quad b=2(u^2-v^2)+2uv .
\]
Then \(0<a<A<B<b\), and multiplication by the rotation matrix with entries \(u^2-v^2,\pm2uv\) gives \(A^2+B^2=a^2+b^2\). At the positive center \(M=b+1\), the four plus roots \(M\pm A,M\pm B\) and four minus roots \(M\pm a,M\pm b\) are eight distinct positive integers with exactly equal cube sums. Their two genuine symmetric faces have actual lag
\[
                         t=6M(A^2-a^2)\ne0,\qquad -t .
\]
Put \(D=5^k11^k\). At its \(5\)-part, \((a,b)\equiv(A,B)\); at its \(11\)-part, \((a,b)\equiv(-A,-B)\). Thus both faces' actual sum and squared-score differences, as well as all four whole-octet score moment differences, vanish modulo \(D\). But the unique matchings already modulo 5 and modulo 11 are different: within each signed side its four raw residues are distinct, and cubing is a permutation at both these primes. No one physical permutation works modulo all \(D\). This is a true polynomial-height family (height \(O(D^2)\)), not a source with scalar excess. It shows why the prime-wise alignment step above cannot be replaced by assuming a common membership in the same four score cells modulo the full conductor.

[Exact regression](../experiments/check_support_primewise_score_permutation_conductor.js) checks the growing true family, its two nonzero face lags and changing matching, and independently verifies the sharp halving of local matching depth for a monic quadratic pair.
