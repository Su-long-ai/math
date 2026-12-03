# Five true exposed roots: exact moment decoder and an obstruction to a bare predictor

The original positive question concerns two actual four-root rows of common nonzero exact scalar level, at the same good native prime \(q\). Fix an entire first true row and one positive true root \(a\) of the other. The additional values needed below are the **raw signed linear and quadratic moments**, not voltages or Mellin labels of a companion phase.

## 1. The exact five-root decoding implication

Write the other row as \((a,d;b,c)\), with
\[
 h'=a+d-b-c,\qquad u'=a^2+d^2-b^2-c^2,\qquad
 t=f(a)+f(d)-f(b)-f(c).
\]
Work first modulo the original \(q>3\), with \(f(X)=X^3+\kappa X\) after the fixed cubic normalization. Put
\[
 k=h'-a,\quad L=u'-a^2,\quad S=b+c,\quad T=t-f(a)-\kappa k.
\]
Then
\[
 d=S+k,\qquad bc=(L-k^2)/2-kS,\qquad
 T=k^3+\tfrac32(L+k^2)S .
\]
If \(L+k^2\ne0\), this reads \(S,d\) and the two possible ordered negative roots from a quadratic. If \(L+k^2=0\), that negative polynomial is \((X+k)(X-S-k)\); in particular a negative raw root coincides with \(d=S+k\) modulo the prime, contrary to the original signed-injective clean mask. Thus at most two live raw residue triples, and at most two genuine triples under raw injection, for each supplied \((h',u')\bmod q\). The same calculation works when the supplied moment menu is chosen adaptively from the five already exposed roots. For a divisor-many attached native prime \(q\mid t\), a bounded menu then prices \(O(M^\varepsilon n^5)\) original atoms by exposing the five roots. Neither a Fourier phase nor a six-root menu has been inserted.

## 2. The bare old native condition does not predict those moments

For every sufficiently large prime \(q\equiv2\bmod3\), the pure cube admits a genuine exact-level family with the **same five fixed positive roots**, one fixed exact \(t\ne0\) divisible by \(q\), a single raw and signed-score-injective dictionary, and \(\gg q\) different other rows with pairwise-distinct \(h'\bmod q\). The height is \(M\asymp q^7\) (a linear-size choice of parameters reaches a positive proportion of \(q\)), and the dictionary size is \(n\asymp q\). This obstructs concluding a subpower moment menu from only those five roots and the native prime/level. It does not assert a fixed-height critical-window obstruction or that the additional independent old prime mark is satisfied.

Let \(\eta\in[1,q-1]\) be the unique residue with \(\eta^3\equiv-2\bmod q\) and choose \(A=q+\eta,\ K=5q+1\), so \(0<A/K<2/5\). Set
\[
 t_0=A^3+2K^3,\quad P=2K^3-A^3,\quad L_0=4P .
\]
This is an actual integer \(t_0>0\) divisible by \(q\), while \(P\equiv4K^3\bmod q\) is a unit. The tangent second point of \(X^3+2Y^3=t_0\) at \((A,K)\) is
\[
 A_1=-\frac{A(A^3+4K^3)}{P}<0,\qquad
 K_1=\frac{2K(A^3+K^3)}{P}>0 .
\]
One may verify by expanding \(X=A+2K^2s,\ Y=K-A^2s\) at \(s=-3AK/P\), or directly by cubing. Both are rational with denominators dividing \(P\), and \(A_1^3+2K_1^3=t_0\).

The fixed first row and fixed other positive root are
\[
 r=L_0(7K_1/4,\ K_1/4;\ 3K_1/2,\ -A_1),\qquad a=L_0 A .
\]
All are positive integers. The first exact scalar level is \(t=L_0^3t_0\), since \((7/4)^3+(1/4)^3-(3/2)^3=2\). For integer \(T\in[1,q-1]\) take the other row
\[
     L_0\big(A,\ K(1+6T^3);\ K(6T^3-1),\ 6KT^2\big).
\]
Its exact scalar level is also \(t\), by
\((1+6T^3)^3-(6T^3-1)^3-(6T^2)^3=2\). There is no sign switch of physical roots and no choice of an artificial score lift.

Modulo \(q\), \(A_1\equiv-A/2,\ K_1\equiv-K/2\), and \(L_0K\) is a unit. Dividing the first five residues by this common unit, they are \(-7/8,-1/8,-3/4,\eta/2,\eta\), distinct up to sign and nonzero outside a fixed finite list of primes; any accidental equality with the displayed rational constants would force a nonzero bounded integer of the form numerator of \(r^3+2\) to vanish. At each target parameter the three moving normalized residues are \(1+6T^3,6T^3-1,6T^2\); their internal signed coincidences or coincidences with the fixed five remove only \(O(1)\) parameters. Each previously used signed residue forbids at most a bounded number of further parameters, by the three bounded-degree nonconstant polynomials. Greedy selection therefore keeps \(\gg q\) targets with all moving roots globally private up to sign, with only the intentional shared exposed \(a\). The cube map is a permutation modulo this inert \(q\), so the same is true of signed scores. Take one true root dictionary containing exactly these genuine roots and the fixed five.

The moving raw words on this actual set are
\[
 h'=L_0(A+2K-6KT^2),\qquad
 u'=L_0^2(A^2+24K^2T^3-36K^2T^4).
\]
Since the third moving root residues are distinct, \(h'\bmod q\) alone distinguishes all selected rows. Thus the exact Newton decoder does not itself imply any bounded menu, even though every other coordinate is verified at the same original prime and actual exact level. No independent prime divisibility on the upper score change, high-mass Fourier supplier, or supply of old outer-leaf phases is assumed.

[Exact integer replay](../experiments/verify_support_five_root_native_moment_obstruction.js) gives \(245\) pairwise distinct raw moment words and \(740\) true dictionary roots at \(q=2003\), all rows having one actual equal **integer** scalar level. The smaller excluded primes in the script are literal fixed-five sign collisions and are not counted as live witnesses.
