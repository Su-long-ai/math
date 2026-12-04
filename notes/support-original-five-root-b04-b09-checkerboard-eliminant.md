# Literal mixed checkerboard phase on the original eight roots has a five-root prime certificate

**Status: proved a positive deletion for a genuinely supplied joint B04/B09 selector on the original native eight-root atom.** In particular the exact principal value of a genuine high-order mixed character is affordable. The arbitrary cubic eighth moment remains OPEN. This is distinct from asserting that the original centered expression supplies such a selector, or that a near-coherent arc is an exact principal value.

## 1. Genuine original native rectangle; use the actual checkerboard signs

Let \(f(x)=x^3+\kappa x\) be the fixed integral depression (omit its fixed scaling primes). For a chord \(a=(x,y)\) write \(D(a)=f(x)-f(y)\). The original two native records are \((a,b)\) and \((c,d)\) with the same true nonzero \(t=D(a)-D(b)=D(c)-D(d)\); a genuine bank prime \(p\asymp n\) divides \(t\). On the live branch put
\[
 g=D(a)=D(b),\quad h=D(c)=D(d)\pmod p,\quad g-h\ne0,
 \qquad (j,k,r,s)=(\operatorname{gap}a,\operatorname{gap}b,\operatorname{gap}c,\operatorname{gap}d).
\]
The actual additive B04 checkerboard in the orientation
\((a,c),(d,b)\) versus \((a,b),(d,c)\) is
\[
 H=\zeta(a,c)+\zeta(d,b)-\zeta(a,b)-\zeta(d,c)
   =(g-h)\frac{jk-rs}{(j-r)(k-s)}. \tag{1}
\]
Indeed the two vertical scores are equal at the **native** prime, hence their voltages vanish on the live denominators. The two horizontal terms are \((g-h)(r/(j-r)+k/(k-s))\). One must not substitute the different same-direction voltage difference for this checkerboard.

Use \(Q(x,y)=x^2+xy+y^2+\kappa\) and for two directed chords \(u=(x,y),v=(a_0,b_0)\) set
\[
 B_{uv}=(a_0-x)Q(b_0,y)-(b_0-y)Q(a_0,x),\qquad
 N_{uv}=(f(a_0)-f(x))(\operatorname{gap}(u)Q(a_0,b_0)-\operatorname{gap}(v)Q(x,y)).
\]
The gauge-free kernel is \(\varphi(u,v)=N_{uv}/B_{uv}\), antisymmetric on the live chart. The literal checkerboard phase is
\[
 \nu=\frac{\varphi(a,c)\varphi(b,d)}{\varphi(a,b)\varphi(c,d)}. \tag{2}
\]
The two reversal signs and source-score factors cancel. All necessary denominators and phase numerators are units on this open chart; zero/pole/score-alias lanes are not covered.

## 2. A nonzero bounded-degree eliminant in one **actual** \(3|2\) original prefix

Expose both roots of \(a\), the head of \(b\), and both roots of \(c\). Denote these five actual roots by \(X\), the missing mate of \(b\) by \(w\), and the sum of the two roots of \(d\) by \(Z\). Assume the true selector \(H=H_0\) is already given. Set \(A=g-h,\ B=H_0(j-r)\), \(\alpha=B-Aj,\ \beta=B-Ar\); then
\[
 s=k\alpha/\beta. \tag{3}
\]
If \(\beta=0\), (1) would instead require \(Ak(r-j)=0\), impossible on the stated branch. At \(H_0=0\), (3) is \(s=jk/r\).

Use \(d=((Z+s)/2,(Z-s)/2)\). Every actual \(\nu=V\) gives a common root of the following equations:
\[
 \begin{aligned}
 F(w)&=f(w)-f(b_{\rm head})+g=0,\\
 E(w,Z)&=\beta^3(3sZ^2+s^3+4\kappa s-4h)=0,\\
 L(w,Z,V)&=(2\beta)^9
 \left(N_{ac}N_{bd}B_{ab}B_{cd}-V N_{ab}N_{cd}B_{ac}B_{bd}\right)=0 .
 \end{aligned}
\]
The factors used to clear denominators are native units. Degree at most nine in the coordinates of \(d\) suffices for the second clearing. Define
\[
 \mathcal P(X,\kappa,H_0,V)
   =\operatorname{Res}_w\big(F,\operatorname{Res}_Z(E,L)\big)
   \in\mathbb Z[X,\kappa,H_0,V].
\]
Every genuine surviving atom obeys \(\mathcal P\equiv0\bmod p\). All degrees are absolute; its \(V\)-degree is at most six because \(L\) is linear in \(V\), \(E\) quadratic in \(Z\) and \(F\) cubic in \(w\). The common-root implication continues to hold if a given specialized polynomial loses a leading coefficient.

Here nonidentity for **every fixed** \(H_0,\kappa,V_0\) matters. Give weights one to roots and unread root coordinates, two to \(\kappa\), three to \(H_0\), and zero to \(V\). The displayed polynomials and the iterated resultant are weighted homogeneous. Thus the top root-degree part after fixing \(\kappa,H_0\) is given by their pure \(0,0\) specialization, provided that specialization is nonzero. Consider two exact rational specializations in the pure \(H=0\) case:
\[
 (a,b_{\rm head},c)=((2,1),6,(5,3)),
 \qquad ((3,1),5,(6,4)).
\]
Their exact \(V\)-eliminants both have degree six and are coprime over \(\mathbb Q\). Their nonzero changes by the clearings above are scalar factors only. This proves that for **any fixed scalar** \(V_0\) the pure eliminant is not identically zero in \(X\), and then weighted homogeneity proves the required specialization for any fixed \(H_0,\kappa,V_0\). The [exact regression](../experiments/support_five_root_b04_b09_eliminant_and_native_word.py) computes both resultants and their gcd. It also checks that the first degree-six resultant has no cyclotomic factor, by the complete list of cyclotomic degrees at most six.

## 3. Count at the true \(M^{o(1)}n^5\) scale, including integer zeros

For a fixed \(p\) and this original prefix, the native score equation reads the old \(b\) mate in \(O_P(1)\) possibilities on the bank's root-injective support. The first record then fixes \(t\) **exactly**. The live second chord \(d\) has known nonzero exact score \(D(c)-t\), with \(M^{o(1)}\) physical lifts by the binary difference divisor bound. This is the actual rearranged \(3|2\) prefix decoder; no unseen \(d\) is used to select a prime.

For fixed polynomial-height integer \(H_0\) and nonzero rational \(V_0\) (native unit denominators), clear its fixed denominators and evaluate \(\mathcal P(X,\kappa,H_0,V_0)\). If this integer is nonzero, only \(M^{o(1)}\) eligible root-scale primes divide it. If it is zero, there are \(O(n^4)\) genuine five-root prefixes by the elementary grid zero bound for a fixed nonzero degree polynomial, and only \(O(n)\) bank primes. Using the same physical completion in both cases yields
\[
 \#\{\text{genuine marked original atoms with }H=H_0,\ \nu=V_0\}
 \ll M^{o(1)}n^5. \tag{4}
\]
A subpower-sized **fixed menu of constant pairs** can be summed. This is not a claim for arbitrary prefix-dependent polynomials \(H_0(X),V_0(X)\); their substituted eliminant could vanish identically and must be checked separately.

## 4. High-order exact mixed-character value; a quantitative version

For \(J\ge1\) put
\[
 \mathcal P_J(X,\kappa)=\operatorname{Res}_V(V^J-1,\mathcal P(X,\kappa,0,V)).
\]
The first pure specialization above has no root of unity, so this polynomial is nonzero for every \(J\) and every fixed \(\kappa\), using the same weighted homogeneity. Its degree in \(X\) is \(O(J)\); for polynomial-height prefixes the integer evaluation has \(\log^+|\mathcal P_J|\ll J\log M\), by the product of the bounded fixed-degree factors over the complex \(J\)-th roots of unity. Thus at a nonzero evaluation the number of *eligible band* primes is \(O(J\log M/\log n)\), not an exponential divisor loss. At zero the true prefix count is \(O(J n^4)\). In the relevant polynomial-height regime \(M=n^{O(1)}\),
\[
 \#\{\text{genuine marked original atoms with }H=0,\ \nu^J=1\}
 \ll M^{o(1)}J n^5 . \tag{5}
\]
If \(\xi\ne0\) is a genuine B04 frequency and \(\chi\) has multiplicative kernel size \(J=(p-1)/\operatorname{ord}\chi\), then
\[
 e_p(\xi H)\chi(\nu)=1
 \quad\Longleftrightarrow\quad H=0,\ \nu^J=1
\]
because the two finite orders are coprime. A \(p\)-adaptive kernel size at most \(B\) costs at most \(O(B^2)\) in (5) by summing the possible integers \(J\). This is an **exact phase-value deletion** on the original eight-root atoms, not an angular concentration result; it neither supplies a shared \(\xi\) in the old scalar nor assumes the old one-character synthesis was a joint principal selector. In particular the separable graph-gap character is not substituted for the literal checkerboard \(H\) of (1).


## 5. The elementary live-axis deletions on this same original corpus

The live chart can be pretrimmed at original fifth scale. In general a fixed nonzero bounded-degree condition on at most these five actual prefix roots, reduced modulo the original bank prime, is paid by the same split used in §3, whether or not it came from a resultant. The horizontal score alias \(g=h\), a horizontal gap collision, or either horizontal \(B\)- or \(N\)-zero test is a nonzero polynomial in the endpoints of one chord from each original record; choose the actual \(3|2\) prefix to contain all those endpoints. Nonidentity is immediate from the two unequal pure chords used in §2 and their highest-degree pure terms. Individual chord gaps/scores and cross score differences of distinct actual roots are units on the bank's signed raw/score injection.

For the vertical same-native-score turns, set \(\xi=b_{\rm head}-a_{\rm head}\), \(\eta=b_{\rm tail}-a_{\rm tail}\). The original native carry equality gives \(f(b_{\rm head})-f(a_{\rm head})=f(b_{\rm tail})-f(a_{\rm tail})\). Directly,
\[
 \frac{B_{ab}}{f(b_{\rm head})-f(a_{\rm head})}
 =\frac{(\xi-\eta)(\xi+\eta)}{\xi\eta}.
\]
Thus \(B_{ab}=0\) is a vertical gap or sum alias. The vertical determinant part of \(N_{ab}\) vanishes only at \(j^2=k^2\) since \(g\ne0\) and \(j,k\ne0\). A vertical gap/sum alias is a linear relation in the four old chord endpoints with unit coefficient on the missing mate; use it to substitute for that root in the genuine \(p\mid t\) equation. The result is a **nonzero** cubic in the three actually exposed roots. For instance in pure coordinates \(a=(1,0),\,b_{\rm head}=2\), the forced fourth root for the equations \(j=k,\ j=-k,\ a_{\rm head}+a_{\rm tail}=b_{\rm head}+b_{\rm tail}\) is respectively \(1,3,-1\); the native carry polynomial there is \(-6,20,-8\). Nonzero pure top degree therefore persists for fixed \(\kappa\). Add any two slots of the opposite record to give the true \(3|2\) prefix and pay by the same modular-polynomial rule. The second vertical turn is symmetric, interchanging the two original records. No diagonal or auxiliary phase-zero axis is subtracted from a signed lower here: these are unconditional absolute deletions in the original positive marked population.
