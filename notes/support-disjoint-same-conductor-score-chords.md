# Four disjoint physical score chords on one conductor: a no-enumeration moment price

**Unrestricted scalar cubic eighth moment OPEN.** This prices actual original octets with three *disjoint opposite-sign* score differences divisible by the same actual conductor, not octets with just three unrelated prime packets. It neither supplies such a conductor nor changes the original E8 weight. The conditional part uses the [coefficient-uniform affine-height least-counterexample class](../checkpoints/original-uniform-general-cubic-critical-denominator-descent.md), not an unjustified raw-height induction with one fixed nonhomogeneous cubic.

## 1. The actual mark and its divisor stock

Fix a genuine ordered eight-root scalar equality with all roots distinct and opposite-sign slots written in four disjoint ordered pairs \((x_i,y_i)\); the signs have not changed. Put
\[
       g_i=F(x_i)-F(y_i),\qquad g_1+g_2+g_3+g_4=0.
\]
Work on an injective physical palette \(A\), \(n=|A|\). If \(D\) divides three of these actual differences, the fourth is also divisible, with no extra assumption and no separate choice of \(D\). In particular the estimates include a \(D\) selected **after seeing the entire octet**. They do not imply \(\{p:p\mid t\}\) divides individual difference chords, if \(t\) is merely a subtotal of two chords. There are only boundedly many physical pairings, so we work in one fixed pairing.

For \(B_{D,r}=\{x\in A:F(x)\equiv r\bmod D\}\) and \(m_{D,r}=|B_{D,r}|\),
\[
           \sum_{D,r} m_{D,r}(m_{D,r}-1)\ll L n^2.              \tag{1}
\]
Here \(D\) ranges over **all positive divisors** \(>1\) of physically occurring nonzero score differences. Indeed an ordered distinct endpoint pair appears for at most the number of divisors of its one nonzero integer score difference. For the fixed-polynomial estimates \(L=M^{o(1)}\), \(A\subset[-M,M]\); in the coefficient-uniform class use \(L=H^{o(1)}\), \(H=\max(2,\operatorname{diam} A,\operatorname{diam}F(A))\). No global \(D\) menu is introduced.

## 2. An unconditional positive count for any lower conductor scale

Put \(T=\int|F_A|^8\), and take \(D\ge P\). For the statement below one may take
\[
 N=1+M/P \quad\text{if the conductors are squarefree (or the selected raw lifts are simple),}
 \qquad N=1+M/P^{1/3}\ \ \text{in general}.
\]
Use a primitive integral cubic if variable leading coefficients are allowed; the fixed-degree polynomial-height hypothesis is enough for the divisor losses. At a primitive prime, the Gauss norm of \(F(X)-r\) is 1 because some nonconstant coefficient is a unit. In its factorization over \(\overline{\mathbb Q}_p\), factors from nonintegral roots contribute a constant valuation at each integral argument. The Gauss-norm product identity exactly cancels this contribution against the leading coefficient valuation. Thus for \(p^e\mid F(X)-r\) at least one of the at most three integral root distances has valuation \(\ge e/3\). Each such ball contains integers in at most one class modulo \(p^{\lceil e/3\rceil}\). If the modulus is squarefree there are at most three raw classes mod \(p\) by primitivity; for a simple residue Hensel gives full prime-power pitch. CRT consequently decomposes \(B_{D,r}\) into \(L\) raw classes, each of rescaled interval length \(O(N)\) when \(D\ge P\). This works also at leading-coefficient primes, without assuming an unramified cubic field. For selected-subclass versions one restricts each \(B_{D,r}\) to the stated simple raw residues; equality of actual score differences and (1) survive restriction.

Dyad the sizes of the four actual score cells, using \(\asymp J_1,\ldots,J_4\), \(J_i\ge1\), and \(J=\max J_i\). Discard cells of size one. There are \(O(\log^4 n)\) choices. Write \(U_{D,i}\) for the total number of distinct directed pairs from cells in size class \(i\). Then
\[
       U_{D,i}\ll nJ_i,\qquad \sum_D U_{D,i}\ll L n^2.           \tag{2}
\]
Ignoring the largest \(J_i\)-slot, choose the other three actual directed chords. Their true scores determine the last nonzero score, and each nonzero prescribed \(F(x)-F(y)\) has \(L\) actual roots pairs by the signed raw difference divisor and the remaining quadratic. Therefore the original weight in this dyad is
\[
                             W \ll L n^4 J^2.                 \tag{3}
\]
For example take any one of the three exposed pair counts summed over \(D\) and bound the remaining two by \(nJ\) each. This does not count the fourth choice as \(n\), and a zero fourth difference is impossible because the two physical roots are distinct and the palette injective.

The actual signed transforms for the fixed conductors are
\[
 S_{D,i}(\alpha)=
   \sum_{r:\,m_{D,r}\asymp J_i}
                 \big(|F_{B_{D,r}}(\alpha)|^2-m_{D,r}\big).
\]
Only distinct actual pairs are counted; Fourier coefficients are nonnegative counts. By [Hughes–Wooley Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) after the above raw substitutions, and Minkowski,
\[
             \|S_{D,i}\|_4
       \ll L N^{1/4}\sum_{r:\,m_{D,r}\asymp J_i}m_{D,r}
       \ll L N^{1/4}\min(n,U_{D,i}/J_i).                        \tag{4}
\]
For the polynomial-height version of the interval substitution, the factor \(N\) in the eighth moment is the count of ordinary-sum slices; the divisor bounds live at the original polynomial height as checked in [the common recut note](support-shared-recut-denominators-and-private-packets.md). Integrating the actual product of these four transforms counts the original records. If a substock chooses arbitrary positive weights \(\le1\), the unmasked integral remains a majorant by Fourier counting; one does not apply an operator bound to a correlated mask. Apply (4) with \(U_{D,i}/J_i\) on the largest \(J_i\)-slot and \(n\) on the other three, then sum (2):
\[
                                 W\ll L N n^5/J.               \tag{5}
\]
Balancing (3),(5) and using \(J\ll LN\) gives the uniform no-enumeration estimate
\[
                W \ll L\min(n^{14/3}N^{2/3},\,n^4N^2).        \tag{6}
\]
This is nontrivial on relevant scales: at the critical \(M\asymp n^2\), for squarefree/simple \(D\gtrsim n\), it costs \(Ln^{16/3}\). It will not delete every arbitrary fixed \(\delta>0\) in \(T>n^{5+\delta}\).

## 3. Complete deletion on a least coefficient-uniform counterexample

Assume the coefficient-uniform conjecture fails and normalize to a least combined-height counterexample \(T>K_\eta H^\eta n^5\), on one true monotone/curvature sector. No change of source weights or scalar projection is used. On each raw progression of pitch \(\gg D^{1/3}\) above, replace the original polynomial by
\[
                  F_1(z)=(F(b+gz)-F(b))/g .
\]
This is integral in the true input variable, stays on its sector, and both diameters decrease by \(g\). Dilation and translation of the phase preserve the restricted eighth moment. As \(D\le H\) on any admissible distinct score difference, the lower clipping at combined height 2 is harmless. Minkowski over the \(L\) classes gives
\[
          \|F_{B_{D,r}}\|_8^2
        \ll L K_\eta^{1/4}H^{\eta/4}D^{-\eta/12}m_{D,r}^{5/4}.
\]
For the same estimate with the count of identical endpoints subtracted, use the triangle inequality and \(\|F_{B_{D,r}}\|_8^2\ge m_{D,r}\) by the second moment. Keep all \(m_{D,r}\ge2\) together. The following exact Hölder step is critical:
\[
          \left(\sum_{r:m_{D,r}\ge2}m_{D,r}^{5/4}\right)^4
          \le \left(\sum_r m_{D,r}\right)^3
                 \sum_{r:m_{D,r}\ge2}m_{D,r}^2
          \ll n^3 \sum_r m_{D,r}(m_{D,r}-1).
\]
Hence all four matched pairs combined, summing arbitrary **actual** \(D\ge P\), cost at most
\[
                        L P^{-\eta/3}K_\eta H^\eta n^5
                          < L P^{-\eta/3}T .                  \tag{7}
\]
For any fixed \(u>0\) and \(P=n^u\), this is a power-saving cut, with no guessed prime bank. In this least-counterexample use \(L=n^{o_\eta(1)}\) since \(T\le n^7\) on the injective sector. Using this proof for a monomial-only induction on raw height with arbitrary nonzero \(r\) would be wrong: the affine substitution does not preserve the monomial. The displayed conclusion uses the stronger coefficient-uniform class explicitly.

**Boundary:** the genuinely private sixteen-packet stock of [the main checkpoint](../checkpoints/original-sixteen-coprime-physical-chord-packets.md) does not supply the same \(D\) on three disjoint chords. The result rules out the common-divisor case without enumerating names; it leaves that diffuse private case and the main scalar theorem open.

[Exact regression](../experiments/check_disjoint_same_conductor_score_chords.js) independently enumerates genuine same-level octets, prime-power witnesses with more than one score residue, the divisor occupancy identity, and the numerical Hölder inequality. The completed check covers 3,429,504 fully distinct exact octets, 4,743,024 same-conductor marks including 1,138,224 non-squarefree marks, and 1,699,440 marked octets with more than one true score residue on a shore. For example ((1,2;3,4)) and ((10,11;6,13)) have the same exact level (-82) and the four paired signs satisfy the common modulus 9.


## 4. A score-power conductor forces the physical matching, including at ramified primes

Let \(X_i=F(x_i),Y_i=F(y_i)\) be the four true plus and four true minus scores before choosing a pairing, and write \(\Delta_j=\sum_iX_i^j-\sum_iY_i^j\), with \(\Delta_1=0\) **exactly**. Suppose an actual integer \(C\) divides \(\Delta_2,\Delta_3,\Delta_4\). It can be chosen anywhere on the original record. It need not be prime, and repeated score residues are not excluded. Then there exists a genuine physical pairing for which a single conductor \(D\mid C\), all four true difference scores divisible by \(D\), satisfies
\[
                          D\ \ge\ (C/24)^{1/96}.               \tag{8}
\]
In particular every such record with \(C\ge n^u\) is paid by (7), at a smaller fixed-power saving, on a least coefficient-uniform counterexample.

Here is the exact local argument. For \(p^e\Vert C\), Newton's identities after multiplication by \(4!\) give congruence of the two monic root polynomials \(P,Q\) modulo \(p^{e'}\) with \(e'=\max(0,e-v_p(24))\). The same reasoning for degree \(d\) only uses \(d!\). For \(e'>0\), let \(k=\lceil e'/d\rceil-1\). At any score ball centered at an integer \(a\), replace \(X\) by \(a+p^kZ\) in the two polynomials. The minimum coefficient valuation in the first one is
\(\ell=\sum_i\min(k,v_p(a-X_i))\le dk<e'\) by the Gauss norm, factoring over the actual roots. The translated coefficient differences are still divisible by \(p^{e'}\), so both polynomials have the same minimum valuation \(\ell\), and dividing by \(p^\ell\) gives the same nonzero polynomial modulo \(p\). Its multiplicity of \(Z=0\) counts the actual \(X_i\)'s in \(a+p^{k+1}\mathbb Z_p\): the factors outside the \(p^k\)-ball reduce to nonzero constants, and the other factors are monic linear with root \((X_i-a)/p^k\). The same statement for \(Q\) shows the two physical multisets match modulo \(p^{\lceil e'/d\rceil}\), including all multiplicities. No choice of a common geometric root or unproved uniform Hensel at a multiple root is used.

Choose one of the \(4!\) true slot matchings for each prime with \(e'>0\), accumulate its prime power in that matching's conductor, and keep the largest of the 24 accumulated products. Their product is at least \((C/24)^{1/4}\), proving (8). For squarefree \(C\) one can instead use the full primes outside 2 and 3, hence \(D\ge (C/6)^{1/24}\). For a single root-scale prime \(p>3\) there is no exponent loss: coefficient equality modulo \(p\) directly decides one of the 24 true pairings at \(D=p\). If both score multisets have distinct roots mod \(p\), full \(p^{e'}\) is recovered by simple lifting. Analogously, if the record already supplies one true disjoint pair congruence modulo \(C\), only \(\Delta_2,\Delta_3\) need be asked for and the remaining three pairs use \(d=3\); after two true disjoint pair congruences only \(\Delta_2\) is needed and \(d=2\). The old first moment on the remaining slots is then a congruence, which is sufficient locally, while the original eight-slot scalar identity remains exact.

This is specific to **powers of the actual scores**, not the raw first/second moments. It does not manufacture a positive supplier: a dyadic exact-\(t\) roster split by its signed score powers \((\Theta_2,\Theta_3,\Theta_4)\bmod C\) gives the natural Gram mass \(\gg T/C^3\) by Cauchy before removal of physical diagonals. That normalization is far smaller than (7) with (8); comparing them is not a contradiction and does not by itself supply a fixed fraction of the original excess. Similarly an old prime on a literally score-injective eight-root octet cannot satisfy this four-score-power match at all.

[Exact score-power regression](../experiments/check_native_score_power_multiset_conductor.js): 6,000 finite tests with repetitions and prime-power depth at 2, 3 and generic primes, 107,136 actual distinct-root nonzero-level cubic octets, and 164,736 verified nontrivial corresponding local matchings. In 2,923 of the synthetic tests one extra power of precision does not follow, so silently replacing the matching bound by full prime-power equality would be invalid.
