# A separating boundary unit pays positive-genus product-gap/score carriers

This is a second exact integer receiver after [the genus-zero projection cut](https://github.com/Su-long-ai/math/blob/eb3701f64b117f85957eaebb453fec8eb7e24c03/notes/original-rational-product-score-receiver.md). It is not a claim that all positive-genus curves possess a separating unit. All original data and weights remain unchanged: j=x−y, k=u−v, Z=jk, g=f(x)−f(y), g−t=f(u)−f(v), with each displayed gap and score and t nonzero, f(X)=X³+κX.

## A polynomial certificate, at any genus

Let C be an irreducible affine curve of bounded degree in the (Z,g) plane at the actual level t. Suppose there are bounded-degree integral polynomials U,V of polynomial coefficient height, an integer h≠0 of polynomial height, and bounded d≥1 such that, **on C**,
```
U(Z,g)V(Z,g)=h Z^d,          V(0,0)U(0,t)≠0.
```
The coefficients and curve may vary with t. Equivalently an entire packet can just be defined by this product equation, if it is a nonzero polynomial equation. Then C carries at most n M^{o(1)} actual physical rows. This criterion also works componentwise, with one certificate for each of boundedly many components. It imposes no bound on the genus and no assumption on the number of places at infinity.

For a genuine row let S be the prime support of the one pre-target nonzero integer t h V(0,0) U(0,t). If p outside S divides j, then p does not divide k (else p|t), so v_p(Z)=v_p(j). Since p|g, V(Z,g) is a unit; hence v_p(U)=d v_p(j). If p|k then p|g−t, thus U(Z,g) is a unit and p does not divide j. If p does not divide Z both factors are units. These exhaust the possibilities. Consequently
```
              c=U(Z,g)/j^d
```
is nonzero, of polynomial height and supported on S in numerator and denominator. There are only M^{o(1)} possibilities. To see the last point uniformly, split the supported primes at sqrt(log M). The O(sqrt(log M)) small primes have at most O(log M) choices of exponent each. The number of larger primes and the sum of positive and negative exponent magnitudes there are O(log M/log log M), by the polynomial heights of the support integer and of c. Stars-and-bars costs exp(O(log M/log log M)). Signs are harmless. This is a count of actual allowable labels, not an enumeration of independently moving primes.

For each such c, the two equations C(Z,g)=0 and j^d=U(Z,g)/c define a bounded-degree cover of C, finite in the new coordinate j. Its (j,g) image has dimension at most one and bounded degree by elimination or projective Bézout. Every irreducible plane curve in that image costs O(n M^{o(1)}) original rows, with **no genus restriction on this last image**: for each real upper head x intersect with g=G_x(j)=f(x)−f(x−j). If not an identity, there are boundedly many points; g−t≠0 reads the real opposite chord at divisor cost. If an image curve is precisely this graph, it agrees with at most one x (the quadratic coefficient is −3x); for that x, n choices of the upper mate and divisor-many opposite chords suffice. Isolated image points or fixed j,g cost no more. Thus the subpower list of c is globally payable. As before, a level-dependent subpower list per t contributes at most M^{o(1)} n^5 to the full sum with either chosen shore on its list.

## Explicit nonsingular genus-one, genus-two and genus-three families

For nonzero t,h and a nonzero integer s, take
```
               (g−sZ)(g−t+sZ)=h Z^d.
```
Both boundary values in the criterion are nonzero. The two-boundary, multi-slope case is real: expanding gives the coefficients in Z of g(g−t)+s t Z−s²Z²−h Z^d. In particular the lower Newton valuations at each boundary include (0,1), (1,0), (2,0), so slopes 0 and 1 both occur for d≥3. Its hyperelliptic model
```
               (2g−t)^2=(t−2sZ)^2+4h Z^d
```
has geometric genus floor((d−1)/2) whenever the right side has degree d and is squarefree. No rank, Galois splitting field, Selmer-group, or conjectural uniform integral-point bound is invoked.

For pure cubes the four different positive roots (x,y;u,v)=(1,2;3,4) give (Z,g,t)=(1,−7,30). Put s=1,h=288. For each d=3,5,6,7 this is a genuine point of the displayed curve. The resulting polynomials (15−Z)²+288 Z^d are squarefree modulo 7 in their full degrees, so these examples include smooth projective normalizations of genera 1,2,3. Only the single displayed point is claimed, not an asymptotically large roster. [Direct Python check](https://github.com/Su-long-ai/math/blob/041683cf72900f813fc18d9e1f50ed050be0f9c1/experiments/original-boundary-unit-product-score.py) also tested 18,144 finite physical factor packets and the primitive off-support valuations; varying the test coefficients per row is not the mathematical count.

## The geometric sufficient condition and a real limitation

For a smooth projective curve C with the same affine coordinates, assume its two boundary points O=(0,0), T=(0,t) are on C. Let e_O,e_T be the positive orders of Z there. A bounded-complexity rational function w on C with divisor supported above Z=0 or the line at infinity separates the two gaps if
```
             ord_O(w)/e_O  !=  ord_T(w)/e_T.
```
Here bounded complexity explicitly means the following witnesses have bounded degrees and polynomial coefficient heights after clearing denominators. On the affine open Z≠0 both w and 1/w can be represented in the ring Q[Z,g,1/Z]/(C), since they are regular there. Choose a common multiple b of e_O,e_T, set a_i=b·ord_i(w)/e_i, and represent the local units w^b/Z^{a_i} as A_i/B_i with A_i(i),B_i(i) nonzero, for i=O,T. This is possible in the corresponding regular local ring. These explicit witnesses can also be used on their own. The same valuation proof, away from the primes of the finitely many denominators and nonzero evaluations and of t, gives
```
         w^b/(j^{a_O} k^{a_T}) = c,                   #c=M^{o(1)}.
```
At a physical point above Z≠0 all values are nonzero; local unit identities are identities of rational functions. Integrality of (Z,g) excludes reduction to infinity. At primes dividing Z the physical divisibilities force reduction to O or T, so possible other geometric zeros of Z need no extra prime names. Since a_O≠a_T, j obeys a nonzero bounded-degree power equation over Q(C): j^{a_O−a_T}=w^b/(c Z^{a_T}). The same image-plus-head price follows. No complexity-free principal divisor claim on arbitrary varying curves is made.

For example, on a smooth curve a bounded-order principal multiple of O−T supplies such a separating w when the bounded-height witnesses above are supplied; the direct polynomial family needs no such auxiliary certificate. **Torsion is not automatic even for a real physical row.** The same actual roots (1,2;3,4) lie on g(g−30)=Z³+258Z. In Y=g−15 the elliptic curve is Y²=Z³+258Z+225 with O,T=(0,±15). Its discriminant is nonzero. Doubling (0,15) gives x-coordinate (258/30)²=1849/25. By the integral-coordinate part of the Nagell–Lutz theorem for this integral short Weierstrass equation the point, and hence the boundary difference, is not torsion. This excludes a universal argument from that particular torsion condition, not every possible separating unit or an independent price for this example. The unrestricted scalar cubic E8 theorem remains **OPEN**.
