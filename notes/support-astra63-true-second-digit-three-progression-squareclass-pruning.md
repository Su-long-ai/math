# Pruning true second-digit three-progressions by exceptional squareclasses

**PROVED for the genuine critical low-fold core.** This proves that after deleting a power-small number of actual roots, all good native second-digit sets are 3AP-free for fixed \(\beta>3/4\). With one true auxiliary colour it proves the same for fixed \(\beta>1/2\), within each colour separately. Neither assertion says that an arbitrary sparse native digit set must contain a progression or closes the main eighth-moment bound.

Let \(f(X)=aX^3+bX^2+c_fX+e\) be fixed with \(a\ne0\), \(X\subset[-M,M]\cap\mathbb Z\), \(n=|X|\), \(M=n^{2+o(1)}\), \(S=f(X)\), and \(|kS|\le n^{2+o(1)}\) for every fixed positive integer \(k\). Take \(\beta\in(1/2,1)\), prime \(p\asymp n^\beta\), and \(m=n/p\). Write \(x=r+pt\) in each physical row \(r\bmod p\), and use the actual second digit \(u=t\bmod p\). Exclude the fixed finite set of primes dividing \(6a\). The earlier [raw-energy bound](https://github.com/Su-long-ai/math/blob/b1615d9a/notes/original-small-score-fold-forces-raw-sidon-energy.md) gives \(E_+(X)\le n^{2+o(1)}\). In particular the single possible bad row \(3ar+b=0\bmod p\) has at most \(n^{1-\beta/4+o(1)}\) actual roots: its difference support has size \(O(1+M/p)\) and Cauchy's inequality applies. We need no injectivity of the residue map \(X\to\mathbb Z/p^2\mathbb Z\): any surviving digit progression allows a choice of a genuine root at each of its distinct vertices.

## 1. Uniform true inventory

Fix \(J\ge2\) and put
\[
 K=\{F/p^2:F\in JS-JS,\ p^2\mid F\}.
\]
For almost every \(p\asymp n^\beta\) each fixed signed fold of \(K\) has cardinality at most \(m^2n^{o(1)}\), and \(|K|=m^{2+o(1)}\). Indeed \(Y=2S\) has \(|Y|=n^{2+o(1)}\) by the fourth-moment/divisor count; its small folds and the [typical prime-power projection](https://github.com/Su-long-ai/math/blob/61206379cf31c04c4ea4a6433dd260dd6b8e8998/checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) give \(|Y\bmod p^2|\ge p^2 n^{-o(1)}\). Adding one actual representative of each occupied class to \(p^2\) times a fixed fold of \(K\) produces disjoint translations in a fixed fold of \(S\) with signs, proving the upper bound. A largest fibre of \(Y\bmod p^2\), translated by one of its points, supplies the matching lower bound for \(K\). Here and below fixed signed folds satisfy the same cardinality exponent, by Plünnecke–Ruzsa applied to the small-doubling set \(Y\) and the fact that a translate of \(S\) is contained in \(Y\). All cardinality upper bounds are at the original \(n\) scale. The inventory is chosen before seeing any particular progression.

Consider any genuine ordered lift \(x_0,z,x_2\) in one good row whose second digits are a progression \(u,u+h,u+2h\) with \(h\ne0\bmod p\). Define
\[
 D=x_0-2z+x_2=p^2 c,\qquad W=x_2-x_0,\qquad
 F=f(x_0)-2f(z)+f(x_2)=p^2 k.
\]
The first \(p^2\)-divisibility is from the actual row and the three digits; the second follows by Taylor expansion at \(r\), retaining the true integer linear coefficient. Thus \(|c|\ll H=1+M/p^2=m^{2+o(1)}\), \(k\in K\), and \(W/p\equiv2h\bmod p\). Write \(\kappa=3ac_f-b^2\), \(B_z=3az+b\), and \(Y_z=2B_z+3aD\). The [exact endpoint-centre identity](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-rigid-repeated-direction-ladder-charges.md#2-parallel-three-term-progressions-all-nonexceptional-rows-cost-divisor-many) is
\[
 12aF-4D\kappa-3a^2D^3=Y_z(3aW^2+2B_zD).                          \tag{1}
\]
The left side depends **only on the two genuine early integers** \(c,k\); the centre \(z\), row and direction need not yet be known.

If it is nonzero, there are \(n^{o(1)}\) triples per fixed \(c,k\): choose a signed divisor \(Y_z\), which determines \(z\), then \(W^2\) and the endpoints up to ordering. Thus the total number of nonexceptional triples is at most \(m^{4+o(1)}\), across *all* good rows together. For \(\beta>3/4\) this costs power-small deletion, e.g. deleting their middle roots.

## 2. The exceptional case has few middle-root squareclasses

For zero left side in (1), \(Y_z\not\equiv0\bmod p\), so \(3aW^2+2B_zD=0\), and \(c\ne0\) since \(W/p\not\equiv0\bmod p\). Moreover
\[
  12a k=4\kappa c+3a^2p^4 c^3,\qquad
  B_z=-\frac{3a}{2c}(W/p)^2.                                      \tag{2}
\]
The set of actual exceptional \(c\)'s has size at most \(m n^{o(1)}\). For the integer cubic \(P(c)=4\kappa c+3a^2p^4c^3\), every nonzero \(P(c)-P(c')\) has at most \(n^{o(1)}\) representations in \(|c|,|c'|\ll H\): \(c-c'\) is a signed divisor and the residual equation is a nonconstant quadratic. At zero each \(c'\) gives at most three \(c\)'s. Since \(P(c)\in12aK\), counting ordered pairs gives the bound from \(|K-K|\le m^2n^{o(1)}\). The squareclass of each nonzero \(B_z\in\mathbb Z\) equals the signed squareclass of \(-6ac\) by (2). Therefore there are at most \(m n^{o(1)}\) squareclasses of exceptional actual middle roots, not one new class per row or direction.

Here is the polynomial-height uniformity of the scalar eighth restriction estimate used to pay these classes. For every fixed-degree integer polynomial \(g\) of degree at least three, coefficients and integer inputs of height \(n^{O(1)}\), and \(V\subset[-L,L]\cap\mathbb Z\),
\[
  T_{8,g}(V):=\#\{\Sigma_{i=1}^4 g(v_i)=\Sigma_{i=5}^8 g(v_i)\}
            \ll (1+L)n^{o(1)} |V|^4.                              \tag{3}
\]
This is [Hughes–Wooley, Theorem 4.1, Eq. (4.2)](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf#page=10), with the divisor height measured at \(n\), not the shorter argument range \(L\). To check uniformity, split the scalar count by the raw pair difference \(h=v_1+v_2-v_5-v_6\). Each slice is the \(h\)-Fourier coefficient of the nonnegative function obtained by integrating \(|\sum_{v\in V} e(\theta g(v)+\phi v)|^4 |\sum_{v\in V}e(\theta g(v))|^4\) in \(\theta\), so its size is bounded by the zero slice; there are \(O(1+L)\) slices. On the zero slice the first pair-vs-pair score difference \(\ell\ne0\) fixes two nonzero signed divisors \(h_1=v_1-v_5,\ h_2=v_1-v_6\) of \(\ell\): the raw equality gives \(v_2=v_1-h_1-h_2\) and the score difference is the mixed second polynomial difference. After dividing by \(h_1h_2\) its degree is \(\deg g-2\). Thus there are \(n^{o(1)}\) first quadruples for each such \(\ell\), and the other unrestricted quadruples total \(|V|^4\) over \(\ell\). At \(\ell=0\) the first quadruple count is \(O_{\deg g}(|V|^2)\): for each fixed \(v_5,v_6\) the equation \(g(v)+g(v_5+v_6-v)=g(v_5)+g(v_6)\) is nonconstant apart from at most one exceptional raw sum (the leading or next coefficient decides); that single raw sum has at most \(|V|^2\) quadruples. The unrestricted second quadruple count at zero is the scalar fourth moment, \(\ll n^{o(1)}|V|^2\) by the first-order difference factorization (alternate pairing of shores); the zero individual difference uses the bound on each fibre of \(g\). All nonzero divisor arguments here are \(n^{O(1)}\), uniformly in the coefficients. This proves (3) in the needed form.

Write a class as \(B_z=dv^2\) with \(d\) a signed squarefree integer and \(v\in V_d\) positive. Its true score is a nonconstant sextic with polynomial-height integer coefficients after fixed scaling:
\[
 g_d(v)=(3a)^3 f((dv^2-b)/(3a)).
\]
Here \(v\ll\sqrt{M/|d|}\) up to constants depending on \(f\), and \(|4g_d(V_d)|\le |4S|\le n^{2+o(1)}\). Cauchy on the true four-sums and (3) give
\[
       |V_d|\le n^{3/4+o(1)}|d|^{-1/8}.                            \tag{4}
\]
Summing over at most \(m n^{o(1)}\) classes, ordered by absolute value (at most two signs per absolute value), bounds the total exceptional middle-root subset by
\(n^{3/4+o(1)} m^{7/8}\). This is power-small for \(\beta>5/7\); together with the nonexceptional count this proves the uncoloured statement for \(\beta>3/4\). Deleting these roots only as middle roots suffices, and deleting them does not create new progressions.

## 3. One genuine auxiliary colour

Fix \(\beta>1/2\). Given a good \(p\), take another prime \(s\asymp m^\gamma\), with fixed \(0<\gamma<1\) sufficiently close to one, coprime to \(6ap\). Use the actual colours \(x\bmod s\). Applying the same physical projection theorem to \(K\) (whose size and fixed folds were proved above), for a typical such \(s\) we have \(|K\bmod s^2|\ge s^2n^{-o(1)}\). Thus each fibre of \(K\bmod s^2\) has size at most \((m/s)^2 n^{o(1)}\) by adding that fibre to one representative of each occupied class and using \(|K+K|\le m^2n^{o(1)}\). One may choose \(s\) for *each fixed good \(p\)*, not one for all \(p\). The same argument is uniform over the sequence of chosen \(p\)'s by applying that theorem to any contrary sequence of their resulting \(K\)'s. Exclude the possibly bad colour \(3a x+b=0\bmod s\) at cost at most \(n^{1+o(1)}s^{-1/4}\) by raw energy, just as for \(p\).

For a progression with actual lifts all in colour \(a_s\), the same true raw and score differences obey
\[
   s\mid c,\qquad k\equiv f'(a_s)c\bmod s^2,                       \tag{5}
\]
by Taylor expansion at \(a_s\) and invertibility of \(p\) at \(s\). For the nonzero case of (1) the total early inventory over \(s\) colours is at most
\[
 O\big(s (H/s+1)(m/s)^2\big)n^{o(1)}
       =m^{4-2\gamma+o(1)}.
\]
Each early pair again has at most \(n^{o(1)}\) real lifts even without the colour restriction. Choose \(\gamma\) so that \((4-2\gamma)(1-\beta)<1\).

For zero left in (1), (2) and \(s\mid c\) give \(k\equiv \kappa c/(3a)\bmod s^2\). But \(f'(a_s)-\kappa/(3a)=B_{a_s}^2/(3a)\) is an \(s\)-unit. By (5) this forces \(s^2\mid c,k\). The true pool \(K'=\{k/s^2:k\in K,\ s^2\mid k\}\) has \(|K'-K'|\le(m/s)^2n^{o(1)}\): adding residue representatives of \(K\bmod s^2\) to \(s^2(K'-K')\) gives disjoint translates inside \(2K-K\). Apply the same fixed-difference divisor argument as in §2 to \(c/s^2\), using
\(12a(k/s^2)=4\kappa(c/s^2)+3a^2p^4s^4(c/s^2)^3\).
There are at most \((m/s)n^{o(1)}\) squareclasses **globally across all good colours** by (2). Then (4) makes the exceptional deletion at most \(n^{3/4+o(1)}(m/s)^{7/8}\), power-small for \(\gamma\) sufficiently close to one. This proves same-colour 3AP-freeness after power-small deletion for \(\beta>1/2\). No claim concerns cross-colour progressions at that threshold.

The [finite regression](../experiments/astra63_conservative_native_scatter.py) exercises genuine same-row progressions with a nonzero divisor gate, a genuine zero gate with nonzero raw carry and squareclass recovery, exact integer colour divisibility with a unit/forbidden colour distinction, and the varying-sextic mixed-difference gate. The proof above is not an inference from these checks.

## 4. An uncoloured composite-modulus and prescribed-kernel version

The uncoloured argument is deterministic for any integer modulus \(q\ge2\), not just for good primes. Use \(x=r+qt,\ u=t\bmod q\),
\[
 K_q=\{F/q^2:F\in JS-JS,\ q^2\mid F\},\qquad H_q=1+M/q^2 .
\]
Only progressions with three distinct residues are intended. No coprimality with \(a\) is needed. Formula (1) is an integer identity with \(D=q^2 c\), \(W\in q\mathbb Z\), and \(F=q^2 k\); the last divisibility follows from true integer Taylor expansion at \(r\).

Instead of asking for \(Y_z\) to be a unit mod \(q\), simply delete the (at most two) residues \(2r\equiv-2b/(3a)\bmod q\) **if** \(-2b/(3a)\) is a genuine integer, since \(Y_z=3a(x_0+x_2)+2b=0\) is possible only at that fixed true endpoint sum. This costs \(O(n^{1+o(1)}(1/q+1/M)^{1/4})\) by raw energy and the actual difference support; delete also the possibly single root \(B_z=0\), though it cannot occur as a distinct-vertex middle on the remaining zero branch. These deletions are unnecessary for \(Y_z=0\) if all raw roots are positive and the fixed endpoint sum is out of range. Now \(Y_z\ne0\), \(W/q\ne0\), and the exceptional proof uses the same integer cubic with \(p\) replaced by \(q\). It yields at most \(|K_q-K_q|^{1/2}n^{o(1)}\) actual squareclasses. Consequently a valid deletion budget, with harmless integer roundings, is
\[
 n^{o(1)}\left[n(q^{-1}+M^{-1})^{1/4}
     +H_q |K_q|
     +n^{1/2}M^{1/8}|K_q-K_q|^{7/16}+1\right].                   \tag{6}
\]
Here the squareclass cost only used \(|4S|\le n^{2+o(1)}\) and the uniform degree-six bound (3). If \(q\asymp n^\beta\) with fixed \(3/4<\beta<1\), physical projection guarantees \(|Y\bmod q^2|\ge q^2n^{-o(1)}\) for all but \(o(n^\beta)\) such **integers**, and thus (6) is power-small, with no prime hypothesis. The coarser first term is only needed on a signed raw interval permitting the fixed endpoint sum.
