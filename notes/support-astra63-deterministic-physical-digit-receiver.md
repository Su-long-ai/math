# Short physical digit receivers at the fifth scale

**Proved conditional supports; not an inverse theorem for the unrestricted eighth moment.**
These are deterministic alternatives to the independently reseeded raw-residue lift model. Actual subsets may be arbitrary inside any one supplied chart. The first result is uniform in its allowed coefficients and moduli; the second handles arbitrary coefficient translations on most actual offsets. Neither result asserts that scalar excess supplies a chart.

## 1. A modular cubic count with a short top two coefficients

For an interval \(I\subset[-U,U]\cap\mathbb Z\), let
\[
 S(a)=\sum_{u\in I} e_q(a g(u)),\qquad
 D_j(q)=q^{-1}\sum_{a\bmod q}|S(a)|^j,
 \qquad g(u)=a_3u^3+a_2u^2+a_1u,
\]
where \(a_3\ne0\). Assume \(U,q,|a_i|\) are polynomially bounded by a common parameter \(M\) (take a residue representative for \(a_1\)). Set
\(L=1+(|a_3|U^3+|a_2|U^2)/q\). With no primality or coprimality requirement,
\[
 D_4(q)\ll_\epsilon M^\epsilon U^2L,\qquad
 D_8(q)\ll_\epsilon M^\epsilon U^5L.                 \tag{1}
\]
This holds also after multiplication of the three coefficients by any common unit mod \(q\), using the resulting integer representatives in \(L\). The linear coefficient is not restricted.

For a quadruple, put \(t=x_1+x_2-y_1-y_2\), \(s=x_1+x_2\), \(a=x_1-x_2\), \(b=y_1-y_2\). After \(t\) is fixed, the integer value \(C=a_3\Delta u^3+a_2\Delta u^2\) has \(O(L)\) possibilities on its required residue \(-a_1t\bmod q\). For fixed \(t,C,s\) the exact residual equation is
\[
 (3a_3s+2a_2)a^2-(3a_3(s-t)+2a_2)b^2
 =4C-a_3(s^3-(s-t)^3)-2a_2(s^2-(s-t)^2).           \tag{2}
\]
With neither coefficient nor RHS zero the uniform number of integer solutions is \(M^{o(1)}\). Indeed after multiplication by the first coefficient it becomes \(X^2-DY^2=K\ne0\). If \(D\) is a square, factor directly. Otherwise use \(\mathbb Q(\sqrt D)\); there are divisor-many ideals of norm \(|K|\), and the generators with polynomially bounded embeddings run through \(O(\log M)\) units per ideal (for a real quadratic field the least expanding unit is bounded below by an absolute constant >1; the other embedding is bounded below by the norm). Imaginary units are bounded in number. This is uniform in polynomial-height \(D,K\), including nonsquarefree \(D\). If \(t\ne0\), the RHS in (2) is a genuine quadratic in \(s\), so at most two zero rows; at most two rows have a zero coefficient; the two coefficients cannot vanish simultaneously, and each such row contains \(O(U)\) pairs. For \(t=0\), the resulting RHS is \(4C\). A nonzero coefficient and \(C=0\) gives \(a=\pm b\) at each \(s\) and hence \(O(U^2)\) over those rows, only for this single \(t,C\). A simultaneous zero coefficient costs \(O(U^2)\) on at most one row at \(t=0,C=0\). This proves the fourth-moment statement.

For the eighth moment, write \(|S|^2=\sum_{|h|\le2U}S_h\) with
\(S_h=\sum_{x,x+h\in I}e_q(a\Delta_hg(x))\) using one consistent sign convention. Cauchy gives \(|S|^4\ll U\sum_h|S_h|^2\). Expanding the square gives a sum over the actual \(h,j,x\) with all four corners in \(I\), with exponents
\[
   d(h,j,x)=h j(6a_3x+3a_3(h+j)+2a_2).
\]
Multiply by \(|S|^4\), average, and apply orthogonality. If the **integer** \(d=0\), then \(h=0\), \(j=0\), or there is at most one \(x\) for each \((h,j)\), a total \(O(U^2)\). Pay this part with \(O(U^3D_4(q))\). For a nonzero integer value of \(d\), the pair \(h,j\) is given by signed divisor choices and \(x\) is unique if it exists. For any given residue, there are \(O(L)\) possible actual nonzero values, because \(|d|\ll |a_3|U^3+|a_2|U^2\). Summing the \(O(LM^{o(1)})\) multiplicity against the \(O(U^4)\) physical quadruples proves (1). In particular no zero-frequency diagonal is removed without payment.

## 2. Arbitrary modular translate via a genuine multiplicative second moment

Here \(q>3\) is prime, \(q\gg U^3\), \(q\le M^{O(1)}\) and \(a_3\) is a unit; other coefficients can be arbitrary residues. One has
\[
 D_8(q)\ll U^3D_4(q)+M^{o(1)}U^5.                    \tag{3}
\]
Divide all coefficients by \(a_3\) modulo \(q\), which simply permutes the averaging frequencies. Remove the \(O(U^2)\) terms with zero **residue** of the second difference: \(h=0,j=0\), or one congruence for \(x\) with unit coefficient 6 and interval length \(<q\). For the others, the difference form records a product \(r s\) of nonzero residues with \(r=hj\) in an actual signed interval of length \(O(U^2)\) and \(s=6x+3(h+j)+2a_2/a_3\) in one *translated* interval of length \(O(U)\). Each \(r\) comes from divisor-many actual \(h,j\), and each \(s\) from at most one \(x\) per pair. The positive lifted inventory \(V(d)\) is therefore dominated by \(M^{o(1)}\) times the modular product-inventory of the two intervals, with zero residues omitted. For large U, \(q\gg U^3\) makes the use of nonwrapped raw \(hj\) legitimate; finite small U let constants absorb the bounded ranges. A translated short interval on the circle can also be read as one integer interval.

Ayyad--Cochrane--Zheng's arbitrary-shift fourth character moment (as stated and extended to units by [Cochrane--Shi, formula (7)](https://www.math.ksu.edu/~cochrane/research/xyequvmodm.pdf#page=2)) and Cauchy give
\[
 \sum_{d\ne0}V(d)^2
 \ll M^{o(1)}(U^6/q+U^3)\ll M^{o(1)}U^3.
\]
Explicitly the principal multiplicative character gives \(|I_1|^2|I_2|^2/(q-1)\), and the centered term is at most the product of the square roots of their centered fourth moments. For the additive quadruple-difference counts \(a_4(d)\), additive Parseval gives \(\sum_d a_4(d)^2=D_8(q)\). Therefore the actual nonzero corner terms contribute \(\ll M^{o(1)}U^{5/2}\sqrt{D_8(q)}\); absorb half of \(D_8(q)\) and pay the zero terms as above. This proves (3) even when the quadratic coefficient is not short. It is an averaged product law, not a pointwise bound for modular hyperbola fibres.

## 3. Deterministic critical charts and almost-all actual translates

Suppose
\[
 A\subset w+\sum_{\ell=1}^r h_\ell I_\ell,\qquad
 I_\ell\subset[-U_\ell,U_\ell]\cap\mathbb Z ,
\]
and finite moduli \(q_\ell\) are supplied with \(q_\ell\mid h_j\) for \(j\ne\ell\), \(\gcd(q_\ell,h_\ell)=1\). Choose one representative coordinate vector per actual physical root in the chart; no assumption of unique parametrization is needed for the upper bound. A true integer octet gives congruence of the one-coordinate cubic \(f(w+h_\ell u)\) modulo \(q_\ell\) for **each** \(\ell\), since the other axes literally disappear in that congruence. These are necessary independent-axis tests; dropping the mixed exact terms can only enlarge the true inventory. Hence
\[
 T_8(A) \le \prod_{\ell=1}^r D_{8,\ell}(q_\ell).      \tag{4}
\]
Combine (1) for arbitrary fixed \(r\) when each normalized cubic has the indicated short top coefficients. For instance if \(f(x)=a_3x^3+b x+c\) and \(w=0\), multiply by \(h_\ell^{-3}\) modulo \(q_\ell\): the leading coefficient becomes the fixed \(a_3\), and the entire linear coefficient is harmless. Then (4) is
\[
 T_8(A)\ll_{f,r,\epsilon}M^\epsilon
       \prod_{\ell=1}^r U_\ell^5(1+U_\ell^3/q_\ell).
\]
In particular let \(r=2\), \(A\subset h I+k J\), \((h,k)=1\), \(|k|\gg U^3,\ |h|\gg V^3\); these steps need not be prime. At \(U\asymp V\), \(h,k\asymp U^3\) and \(|A|\asymp UV\), the actual height can be \(M\asymp |A|^2\), not a dense interval and not a random raw-lift hypothesis. The two-axis chart is priced at \(M^\epsilon n^5\) even for arbitrary supplied holes. Arbitrary fixed cubic coefficients can also be treated via the usual rational change to depressed coordinates **if the chart is anchored in those coordinates**, not by silently translating a physical box.

For any fixed cubic \(f\) and \(q>3\) prime avoiding its leading coefficient, examine the full translate family \(f(w+h_\ell u)\) at \(w\bmod q\). For a quadruple in the coordinate interval, put \(C_j=\Delta u^j\). If \(C_1\ne0\bmod q\), the modular score conservation is a genuine quadratic in \(w\) with leading coefficient \(3a_3 h_\ell C_1\). If \(C_1=0\) but \(C_2\ne0\bmod q\), it is genuine linear; if both vanish mod \(q\), they vanish as integers for large \(U_\ell\) at \(q\gg U_\ell^3\), and the two unordered physical coordinate pairs were already equal. Thus apart from the permutation diagonal, the average of \(D_4(q)\) over actual \(w\bmod q\) is \(O(U_\ell^4/q)\). Outside a fraction \(O(U_\ell^2/q)\) of translates, \(D_4(q)\ll U_\ell^2\); (3) and (4) price the box at the fifth scale. For two prime steps the exclusions can be union-bounded without conditioning the translate on the other coordinate. The same holds in any actual translation interval of length at least the largest modulus, by breaking it into periods plus one final fragment; the exceptional density is at most a constant times the same union bound. This proves an almost-every-translate assertion, not a worst-case one. For arbitrary translations, Kerr--Mohammadi--Shparlinski [Theorem 1.3](https://arxiv.org/pdf/2306.10677#page=3) at degree 3 gives \(D_4(q)\ll U^{8/3+o(1)}\) at \(q\asymp U^3\); (3) then gives \(D_8(q)\ll U^{17/3+o(1)}\), not exponent 5.

## 4. What the scalar excess says, and does not say

If there is a partition \(A=\bigsqcup_{m=1}^J A_m\) into true affordable charts above, each with volume \(O(M^{o(1)}|A_m|)\), Minkowski followed by Hölder yields \(T_8(A)\ll M^{o(1)}J^3 n^5\). This excludes \(J<n^{\delta/3-o(1)}\) as an explanation of a fixed-power excess \(T_8\ge n^{5+\delta}\) at polynomial height. It is only a necessary obstruction: such charts are not supplied by the excess argument. Sparse adversarial lift maps can fail CRT separation entirely. Even in an affine modular lift model, an arbitrary intercept may force large quadratic residues, and the almost-all-translate argument is not a claim for that specific intercept. The next useful deterministic problem is to lower-bound the exact excess stock in an affordable bounded-carry chart or, alternatively, rule it out on the large-translation exceptional residues with a fourth-moment argument that does not start by assuming their rarity. No global status is changed.
