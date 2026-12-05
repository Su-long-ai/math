# Three literal root-score shifts can name their common prime after five actual roots

This is a conditional integer receiver for the same physical root-score product on all 35 cuts in [b2b914c7](https://github.com/Su-long-ai/math/blob/b2b914c7f9ac63c9e2981ce9b87a2566a6995b56/notes/support-all-raw-cuts-common-root-score-phase.md). It does not prove a sufficient common-prime triple-test supply. All scores, cuts and visible roots are the original ones, not extra independent physical leaves.

## 1. Three equations in the two missing symmetric coefficients

Let the true eight signed scores sum to zero, and write \(w_1,\ldots,w_5\) for five specified visible signed scores. The unsigned individually shifted scores are positive and injective; in the private chart their absolute values are all distinct. Put \(S=-\sum w_j\). The three missing signed scores \(x,y,z\) have exact sum \(S\); write \(e=xy+xz+yz,\ d=xyz,\ u=d-Se\). Assume all absolute scores are at most \(B\), a fixed polynomial in height \(M\).

Use three fixed positive integers \(K_1,K_2,K_3\), well separated, for instance of scales \(H^{100},H^{200},H^{300}\) for \(H\ge 100+B+k\), where \(k\) is odd and of polynomial height. Exact powers are not necessary. For each \(i\) use the actual full score quotient \(V_i=\prod_{\alpha=1}^8(K_i+s_\alpha)/(K_i-s_\alpha)\). At the **same actual prime** suppose all factors are units and \(V_i^k=1\) for all three \(i\); identity labels are allowed. We will assume \(q\nmid 2\prod_i K_i\prod_{i<j}(K_i^2-K_j^2)\) and the actual signed score palette at \(q\) is isolated (positive and negative residues of distinct unsigned scores are distinct).

Define the visible integer polynomials at \(K_i\) by \(P_i=\prod_j(K_i+w_j)\), \(Q_i=\prod_j(K_i-w_j)\). For a nominated field root \(\zeta_i=V_i\) we have the genuine missing product
\[
r_i=\zeta_i Q_i/P_i
 = \frac{K_i^3+K_i^2S+K_i e+d}{K_i^3-K_i^2S+K_i e-d}.
\]
The linear equation, with known \(P_i,Q_i,S\), is
\[
 (P_i-\zeta_i Q_i)K_i e+(P_i+\zeta_i Q_i)d+
 (P_i-\zeta_i Q_i)K_i^3+(P_i+\zeta_i Q_i)K_i^2 S=0.
\tag{1}
\]
When \(r_i\ne-1\), set \(a_i=K_i(r_i-1)/(r_i+1)\); this is equivalent to
\(u=(a_i-S)(e+K_i^2)\). If \(r_i=-1\), it instead gives \(e=-K_i^2\).

Any two of these equations have rank two at a genuine isolated prime. If one \(r_i=-1\), two such equations would give contradictory values of \(e\); one plus any other reads \(d\). Otherwise equal slopes \(a_i=a_j\) would imply \(a_i=S\), hence \(u=0\). But \(u=-(x+y)(y+z)(z+x)\) is a unit by signed score isolation and actual root privacy. Thus with \(q\) and only two given labels, both missing symmetric values are read modulo \(q\). The monic cubic with coefficients \((S,e,d)\) and the actual score dictionary give at most six physical ordered completions. In a nonisolated score dictionary one may instead choose a true lift of one of these missing residues then pay the genuine binary same-sum or difference lift for the two remaining signed scores, whenever its score is nonzero in the applicable one-sign chart; no uniform isolation is presumed at smaller \(q\).

## 2. Every characteristic-zero three-row determinant is nonzero

Here \(\zeta_i\) are any three (not necessarily primitive) complex \(k\)-th roots of unity. The three equations (1) have no common solution \((e,d)\in\mathbb C^2\), and their augmented \(3\times3\) determinant is nonzero. To see this put \(b_i=a_i-S\). In characteristic zero no \(r_i=-1\), since \(P_i,Q_i\) are positive real and \(k\) is odd.

* If \(\zeta_i\ne1\), \(|b_i|\) is between constant multiples of \(K_i/k\) and \(kK_i\). Use the sine/cosine distances of the odd roots of unity from \(1,-1\), and \(Q_i/P_i=1+O(B/K_i)\).
* If \(\zeta_i=1\), write \(p_j\) for the elementary symmetric coefficients of the five \(w_j\). Then
\[
 b_i=\frac{\beta_1 K_i^2+\beta_0}{K_i^4+p_2K_i^2+p_4},
 \qquad \beta_1=-p_3-Sp_2,\quad \beta_0=-p_5-Sp_4,
\tag{2}
\]
with coefficients \(O(H^5)\). The two \(\beta\)'s cannot both vanish: that would make the visible quotient \(\prod (K+w_j)/(K-w_j)\) identically \((K-S)/(K+S)\), whereas five visible distinct absolute nonzero roots give five private finite poles and five private zeros.

In particular two equations always have distinct slopes in characteristic zero: two nonidentity \(b\)'s are separated by the ratios of the \(K_i\); an identity \(b\) is small compared with a nonidentity one; two identity \(b\)'s have magnitude proportional to \(K^{-2}\) when \(\beta_1\ne0\) and \(K^{-4}\) otherwise. Thus inconsistency implies that the augmented determinant is nonzero, not just an affine rank assertion.

For two nonidentity conditions at \(K_i<K_j\), their intersection has
\[
 |e+K_j^2| \ll (k^2K_i/K_j)K_j^2,\qquad
 |u|\asymp |b_i|K_j^2.
\]
This follows by eliminating \(u=b_i(e+K_i^2)=b_j(e+K_j^2)\), using \(|b_i/b_j|\ll k^2 K_i/K_j\). An identity condition at any other \(K_h\) would instead give \(|u|\ll H^5(1+K_j^2/K_h^2)\), impossible. If all three conditions are nonidentity take the two smaller ones for this calculation. The third would have \(|u|\gg K_h^3/k\), again impossible.

For two identity conditions at \(K_i<K_j\), if \(\beta_1\ne0\), their intersection has both \(|e|\) and \(|u|\) bounded by \(O(H^{20})\): \(b_i-b_j\) has size comparable to \(|\beta_1|/K_i^2\), while \(K_i^2b_i-K_j^2b_j=O(H^{10}/K_i^2)\). Any nonidentity condition forces \(|u|\gg K_h^3/k\). If \(\beta_1=0\), \(|b_j/b_i|\ll(K_i/K_j)^4\), so \(e=-K_i^2+O(K_i^4/K_j^2)\) and \(|u|\ll H^5/K_j^2\). No distinct \(K_h\) supports a nonidentity condition at this intersection.

Finally suppose all three conditions are identity. A complex pair \((e,d)\) determines three complex missing scores by their monic cubic. Form \(P(T)=\prod_{\alpha=1}^{8}(T+s_\alpha)\) and \(Q(T)=P(-T)\) using these scores and the true visible five. Equation (1) gives \(P(K_i)-Q(K_i)=0\), including if some missing factors vanish. The exact zero score sum removes the \(T^7\) term, so \(P-Q=2T\) times a polynomial of degree at most two in \(T^2\). This forces \(P=Q\). Five distinct nonzero visible scores without an opposite among them cannot all be matched by only three missing atoms. This is a contradiction.

## 3. Prime pricing and the still-missing positive lower

For every fixed genuine five-root prefix, take the product of the norms in \(\mathbb Q(\mu_k)\) of all the nonzero augmented determinants in (1). It is a nonzero integer, and every genuinely triple-marked eligible prime divides it: reduce the root of unity along a prime ideal above \(q\) (for \(q\nmid k\), every field \(k\)-th root lifts in the cyclotomic splitting field). The integer has logarithmic height \(O(k^3\varphi(k)\log M)\) in polynomial height. For \(q\ge n^\mu\), \(M\le n^C\), this names \(O_C(k^3\varphi(k)/\mu)\) primes per *physical* prefix, independently of the unread three roots. By section 1 there are at most \(O(k^2)\) ordered actual completions per isolated prime. Consequently the number of such true incidences is \(O_C(n^5 k^5\varphi(k)/\mu)\). The result prices those names; it does not replace any supplied once-marked stock with thrice-marked stock.

Indeed ordinary Cauchy over the true same-subtotal row product at one prime has at most \(((q-1)/\gcd(k,q-1))^3\) bins for the **joint** three-shift labels. For fixed \(k\), a dyadic bank of size-scale \(Q\) therefore supplies only the raw counting lower of order \(T/(Q^2\log Q)\) even before nonproduct deletions; this is possibly all diagonal. The usual one-coordinate \(\sum_q\gcd(k,q-1)/(q-1)\) budget does not pay this loss, and triple conditions at three unrelated primes are not the same local determinant. If the shifts are congruent up to sign at a prime to reduce the number of bins, the necessary two-label rank can fail and that prime was explicitly excluded. No common shift variation on a given physical word was inferred from its 35 regroupings.

## 4. The exact cubic level alone can have large private five-prefix fibres

There is a genuine critical-height example beyond fixed finite lists of cube classes. Set \(f(x)=x^3-3x\), \(5\mid A>0\), \(S=2f(2A)+2\). For \(u\) large put \(c=12Au^2-2,\ b=u(c-1)\). Then
\[
 f(2A+b)+f(2A-b)-f(c)=S,
\]
since \(f(c)+2=(c-1)^2(c+2)=12A b^2\). These are one positive and two negative signed roots with distinct positive absolute values. To obtain a fixed actual opposite five-prefix, take a sufficiently large fixed \(v\equiv0\pmod5\), \(c_0=12Av^2-2,\ W=v(c_0-1)\), \(B_0=(-W+7A)/5,\ D_0=(7W+A)/5\). Since \(B_0^2+D_0^2=2(W^2+A^2)\),
\[
 f(A+B_0)+f(A-B_0)+f(A+D_0)+f(A-D_0)-f(c_0)=S.
\]
Reverse all these five signs. The resulting five signed roots have the correct \(3+2\) signs and distinct absolute values for large \(v\); taking \(u\) beyond a fixed initial segment avoids all five roots. Thus this is an actual all-private \(4+4\) collision on the original five-prefix, not just a rational point on the ternary surface. Up to height \(M\) it has \(\gg(M/A)^{1/3}\) true ordered completions. It can be padded to \(n\asymp M^{1/2}\), giving \(n^{2/3-o(1)}\) completions for fixed or sufficiently slowly growing \(A\); its own contribution does not give excess. The cubic \(8A^3-6A+1\) controlling \(S/2\) is separable and has infinitely many prime divisors on \(A\in5\mathbb Z_{>0}\) (Schur); outside its fixed discriminant and leading factors there is a simple root mod each such prime, which can be lifted to enforce exact valuation one. So one fixed finite rational cubeclass menu does not capture all these levels.

This large integral fibre does not give a large same-modulus power bucket. On this polynomial parameter, for \(q\nmid6A\) the missing signed *score* \(e,d\) polynomials have degrees 18 and 24 respectively, with nonzero leading coefficients modulo \(q\). A fixed common positive shift of the unsigned scores does not change these degrees; it changes the constant missing signed sum by the signed imbalance times that shift. For unit \(K\), each prescribed product value \(r\) constrains \(u\) to at most 24 residue values: if \(r\ne-1\) the \(d\)-term survives, and for \(r=-1\) the \(e\)-term survives. If \(q\mid A\) the actual two long raw roots in the third-root family have equal absolute scores modulo \(q\), incompatible with the signed-isolated chart. The example separates genuine many integral completions on one real cubic surface from many live solutions of the same marked modular selector.

By contrast, a supplied **exact ordinary signed sum of the missing three depressed raw roots** \(U\) does give a completely different short read. In raw variables \(X,Y,Z\) with \(f(X)+f(Y)+f(Z)=S_0\), it gives
\[
 3(X+Y)(Y+Z)(Z+X)=f(U)-S_0.
\]
The right side is nonzero on true distinct absolute roots, and three integer factors plus \(U\) read \(X,Y,Z\) with divisor-many choices. Nothing in the three-shift receiver forces that raw sum or claims there is a short menu of it in the single-mark stock.

[Exact regression](../experiments/check_support_root_score_three_shift_prime.js): 97 true eight-root words with the same nonpure five-prefix, and at \(q=197\) one separate actual pure cube word with three distinct \(K_i^2\) and order-seven labels \(164,104,191\). All \(7^3\) characteristic-zero determinants on this actual prefix were checked nonzero in \(\mathbb Z[\zeta_7]\), including three identities; the actual field determinant and rank are verified. This finite fixture is not a population lower.
