# Rank-two genuine cubic hits: sharp conditional branches and a two-projection determinant obstruction

**Unrestricted eighth moment OPEN.** The [uniform fixed-rank upper](../checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) gives \(M^{o(1)}W^{2/5}\) in rank two. This note gives sharp \(M^{o(1)}W^{1/3}\) under specific verifiable additional geometry or residue conditions, and explains why two formal projections need not multiply their determinant divisibilities. It does not claim these conditions for every GAP supplied by the band inverse.

Let \(f\in\mathbb Z[x]\) be a fixed cubic and choose exactly one input and one integer \((u,v)\) per distinct true score of interest, losing at most a factor three. Let \(E\) be the actual resulting coordinates in a rectangle of side lengths \(U,V\), \(W=UV\), and write \(m=|E|\) and \(f(x)=a+b u+c v\). Neither properness nor size restrictions on the three outer constants are needed. Strip the common gcd \(g=(b,c)\) when useful and write \(B=b/g,C=c/g\); the actual score source function \((f(x)-a)/g\) may have rational coefficients but on the true chosen points is the exact integer \(Bu+Cv\).

## 1. Real algebraic occupancy gives the sharp exponent

Suppose a fixed positive fraction of the true coordinates lies on a real algebraic curve of bounded total degree; more generally it suffices to have a bounded number of line or strictly convex/concave monotone pieces. Then
\[
                     m\ll_{f,D,\epsilon} M^\epsilon W^{1/3}.       \tag{1}
\]
Indeed, split each nonlinear irreducible real component into \(O_D(1)\) strictly convex or concave monotone arcs, using critical points and inflections. This standard decomposition is uniform in coefficients: one can first factor over \(\mathbb R\), and use the zeros of the implicit first and second derivative numerators, vertical tangencies, and singularities. For example, on \(P(u,v)=0\) when \(P_v\ne0\), the first derivative is \(-P_u/P_v\) and the second has numerator \(-P_{uu}P_v^2+2P_{uv}P_uP_v-P_{vv}P_u^2\). Bézout bounds finite cuts; if a derivative vanishes identically on a smooth arc then that arc lies on a line, which was excluded. Real components having only isolated points are covered by the same bounded singular-point count.

For one such arc reverse coordinate axes as needed and consider the successive nonnegative integer step vectors in monotone coordinate order. Their slopes are strictly ordered, so the step vectors are distinct. There are at most \(O(XY)\) vectors with both components \(\le X,Y\); the other steps number at most \(U/X+V/Y\). Set \(X\asymp U/W^{1/3}\), \(Y\asymp V/W^{1/3}\) when both are at least one. Then there are \(O(W^{1/3})\) points. If one of these cutoffs is smaller than one, the shorter axis already gives \(O(W^{1/3})\) by strict monotonicity and integrality. This is a rectangular convex-chain version of Jarník's bound and needs no arithmetic of coefficients. For an actual line containing at least two integer points, describe its points with one primitive integral direction and an integer interval of length \(\le\max(U,V)\); their true cubic scores belong to a rank-one integer progression. The already proved rank-one bound gives \(O(M^\epsilon W^{1/3})\), including a zero projected step (then only one distinct score). This also proves (1) for a fixed union of real algebraic curves.

Here [Walsh, Theorem 2.4](https://arxiv.org/pdf/1105.1551), applied **in the actual \(u,v\) coordinates**, gives one clear sufficient arithmetic hypothesis for (1): \(|E|\ge N^\eta\) at \(N=\max(U,V)\), and \(O(p)\) occupied bins modulo each prime in a logarithmically thick set of sufficiently small primes, in the precise sense \(\sum \log p/p\gg\log Q\) with \(Q=N^{\eta/4}\). It yields a bounded-degree polynomial vanishing on any fixed fraction less than one. We do not apply it with \(p^{3/2}\) in dimension two, or with just a dyadic band whose weight \(\sum \log p/p\) is \(O(1)\); its stated dimension parameter is integral and these hypotheses differ.

## 2. A finite dyadic residue criterion, and actual independent box compression

Still, a useful **separate** dyadic criterion only uses the existing genuine quotient ledger. If \(p\in[P,2P]\) and \(B_p\) is the actual number of occupied coordinate bins, each contains at most three possible raw residues at ordinary good primes. Thus at least \(m^2/(3B_p)-m\) actual ordered distinct pairs share both coordinates and the raw residue. If \(P\) is at most a constant times both side lengths and \(B_p\le C_0 P^\sigma\le m/6\) over \(P/M^{o(1)}\) such primes, the common quotient box has size \(O(W/P^2)\). The genuine fixed-quotient bound summed over the original real pairs gives
\[
                 m^2P^{3-\sigma}\ll M^{o(1)}W .
\]
For example \(P\asymp m^{2/3}\) with a suitably small fixed factor, both sides \(\gg m^{2/3}\), and genuine \(\sigma=3/2\) occupation already imply (1), without inferring a curve from that exponent.

If the true \(E\) is contained in \(K\) actual simultaneous cosets of \(q_1\mathbb Z\times q_2\mathbb Z\), with \(1\le q_1\le U,1\le q_2\le V\), restrict to each coset and divide the two coordinate shifts. The transformed score representation still has a legitimate rank-two integer GAP and volume \(O(W/(q_1q_2))\). The all-height \(2/5\) bound then proves
\[
 m\ll M^{o(1)}K\big(W/(q_1q_2)\big)^{2/5},
\]
hence (1) when \(q_1q_2\gg K^{5/2}W^{1/6}\), up to subpower slack. These are co-occupied two-axis cosets, not two independently counted marginal collisions later treated as though they belong to the same root.

There is also the elementary primitive-step branch. If \(|B|U+|C|V\ll W\), the true outputs are inside one rank-one GAP of length \(O(W)\) and step \(g\). In particular an actual nonproper rank-two presentation with both steps nonzero and both axes live has this property: a nonzero relation of two box elements has vector \(t(C,-B)\), so \(|C|<U\) and \(|B|<V\). A zero step is rank one outright. Thus the genuinely difficult case is **proper** with a primitive generator large relative to the opposite side. Sharpness in order is already attained by a true line: the progression with first side \([0,H^3]\) and second translated side of length two far away contains the \(H\) actual cubes \(1^3,\ldots,H^3\), with \(W\asymp H^3\).


### A genuine \(W^{1/3}\)-sharp obstruction to universal dyadic compression

Take any prime \(q\equiv2\bmod3\), choose \(H\asymp K_0q^{3/2}\) for a fixed arbitrary \(K_0>0\), and retain the actual cubes \(f(x)=x^3\) for \(1\le x\le H\). Use the true proper mixed-radix GAP \(u+qv\), \(0\le u<q\), \(0\le v\le\lfloor H^3/q\rfloor\). Then \(m=H\), \(W\asymp H^3\), and \(q\asymp K_0^{-2/3}m^{2/3}\), which is exactly the scale in the residue criterion with any fixed small prefactor.

For any different prime \(p\in[q,2q]\), two of these coordinate points in one \(p\)-bin have the same exact \(u\), since \(u<p\). Therefore \(x^3\equiv y^3\bmod q\) and \(x^3\equiv y^3\bmod p\). Cubing is injective mod \(q\), so \(x,y\) have the same raw residue mod \(q\), while any fixed cube mod \(p\) has at most three residues. Since \(pq>H\) for all sufficiently large \(q\), a bin has at most three actual inputs. In particular \(B_p\ge m/3\) on this **entire** dyadic bank, and \(B_p=m\) on its \(p\equiv2\bmod3\) primes, where cubing is injective again; no additional slice assumptions are needed. At \(p=q\), the coordinates modulo \(q\) encode the cube modulo \(q^2\), so are injective on the units because the cube map on \((\mathbb Z/q^2\mathbb Z)^\times\) is bijective. Thus \(B_q\ge m-\lfloor m/q\rfloor\) as well. This is a sharp genuine counterexample to assuming \(B_p\le m/6\) at that scale from *cubic truth, a proper box, and balanced-size raw count conditions alone*. The example is still in the elementary primitive-step branch above, so it does not exclude a new occupation theorem conditioned on both a genuinely high primitive step and cubic excess above \(W^{1/3}\).

## 3. Integer five-row projection, and why two projected determinants do not multiply

Suppose a real raw subset lies in one actual progression \(x=x_0+dX\), with integer parameter in an interval of length \(H\); use a translated parameter so \(|X|\le H\). This can also represent an actual intersection of two raw progressions by using their least common multiple, if the intersection is nonempty. For five actual rows let \(D_u=\det[1,X,X^2,X^3,u]\) and define \(D_v\) likewise. The exact cubic score relation gives
\[
             B D_u+C D_v=0,\qquad C\mid D_u,\quad B\mid D_v .
\]
Moreover \(|D_u|\ll U H^6,\ |D_v|\ll V H^6\), uniformly in all input or score offsets, by translation invariance and the column bounds. Thus if
\[
                  \max\{|C|/U,\ |B|/V\}\gg H^6,                    \tag{2}
\]
one projected determinant vanishes on **every** five-row list. With at least five different true raw parameters the first four columns have rank four, so the appropriate \(u\) or \(v\) is one fixed rational polynomial of degree at most three in \(X\) (all other rows also satisfy that interpolation). The other coordinate is then polynomial too by the exact score equation. Its planar polynomial image lies on an algebraic curve of bounded degree: for instance use elimination by resultant of the two independent output expressions, or the standard degree bound from a polynomial parametrization; if one coordinate is constant it is a line. Section 1 proves (1) in this small-raw-box case. At most four distinct inputs are already harmless. A raw interval can be covered in multiple such short boxes if desired, with the number of boxes explicitly paid; there is no global inference from (2) on one cluster.

The two divisibilities on the **same five rows** cannot be multiplied. For any positive coprime \(B,C\), choose integers \(u_*,v_*\) with \(B u_*+C v_*=1\). On the five actual raw roots \(X=0,1,2,3,4\) take the genuine pure cubic and coordinates
\[
          u(X)=u_*X^3+C\,1_{X=4},\qquad
          v(X)=v_*X^3-B\,1_{X=4}.
\]
Translate the coordinate intervals into nonnegative box coordinates and adjust their affine constant if necessary; the score is still exactly \(X^3\). In the integral binomial basis \(1,X,\binom X2,\binom X3\) the two determinants are **exactly** \(C,-B\), since the first four binomial rows are triangular with unit diagonal and the isolated extra column at row 4 has coefficient one. In the monomial basis there is the same fixed factorial factor on both. Thus each divisibility is sharp, including arbitrarily large coprime generators, and their common normalized integer quotient can be a unit. This is an arithmetic obstruction to a purported product-modulus determinant saving, not a counterexample to (1) without hypotheses.

## Primary literature comparison

[Kerr and Mohammadi, Theorem 3, arXiv:1803.10373](https://arxiv.org/pdf/1803.10373) gives for a square of side \(H\) and a cubic congruence \(y=F(x)\bmod q\) with unit leading coefficient the bound \(H^{7/6+o(1)}/q^{1/6}+H^{1/3+o(1)}\); its \(H^{1/3}\) range is \(H\le q^{1/5}\). Here one can reduce \(B u=f(x)/g-a/g\bmod C\) on an appropriate admissible chart, but the true \(x\) interval and \(u\) digit interval can be very different, \(q=|C|\) need not dominate their fifth powers, and a common score gcd may affect whether the stated unit condition applies. It is not a direct whole-GAP substitute. [Chang–Cilleruelo–Garaev–Hernández–Shparlinski–Zumalacárregui, Theorem 5, arXiv:1111.1543v3](https://arxiv.org/pdf/1111.1543v3) similarly counts points in square boxes modulo a prime and does not remove these restrictions. [Shkredov–Solymosi, Theorem 10, arXiv:2005.11559](https://arxiv.org/pdf/2005.11559) gets a rank-dependent bound for squares under their uniformity hypothesis, not the unconditional sharp cubic \(W^{1/3}\) requested here.

**Remaining actual gap.** The cubic excess or the bounded-rank band inverse has not been shown to imply thin residue occupancy, simultaneous coordinate congruences, a convex/algebraic coordinate core, or the small normalized raw span (2). Treating the same modular rank condition in two projected coordinates as though independent fails in the explicit genuine example above. These are meaningful conditional receipts and a precise barrier for that small-box proof, not a new unconditional exponent for proper balanced rank two.
