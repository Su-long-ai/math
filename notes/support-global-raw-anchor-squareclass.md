# Global actual raw anchors give over-height CRT and full anchored parity rank

These anchors are chosen from the same actual set \(A\), once for the complete original stock: they are **not** functions of the signed level and need not themselves complete a same-level companion quintuple. This is a different valid physical probe from [the genuine same-level reference construction](https://github.com/Su-long-ai/math/blob/97ecc9faf509b6f683841f2649b944c3db4a3d8a/checkpoints/original-five-known-and-real-companion-overheight.md). It uses a direct quadratic-class Gram average, no small-prime signed-law assumption and no insertion of an arbitrary raw shift. Given the late divisor names the global anchors decode each hidden raw root, even without first providing the integer level or its original visible quintuple. The names themselves are not globally priced. The unrestricted scalar theorem remains open.

## 1. A true 3+5 product and the global-anchor class Gram

Fix five original visible positions \(Y\), three missing ordered positions \(X=(x_1,x_2,x_3)\), and their real signs. Write \(s\) for the exact missing triple subtotal. Let \(R_s,V_s\) be the original internally distinct triple and visible-quintuple counts, respectively, at the matching signed subtotals. The true initial stock is weighted by \(R_s V_s\), with total \(T=E_8\) before the harmless actual repeated-root cuts. If \(T\ge n^{5+\delta}\), all \(R_s<n^\gamma\), for \(0<\gamma<\delta\), together cost at most \(n^{5+\gamma}\). In a genuinely internally distinct triple at fixed \(s\), fixing even **one** raw coordinate at a named position leaves a nonzero exact signed binary score and at most \(L=M^{o(1)}\) completions. Fixing that coordinate in any of the three positions changes this bound only by a constant.

Let \(\mathbf a=(a_1,\dots,a_K)\) initially have independent uniform coordinates in the actual root set \(A\). A parity word uses any nonempty subset of the \(3K\) factors \(x_i-a_j\), and may be multiplied by any other fixed actual polynomial-height integer word \(U(X,Y)\) **independent of the global anchors**, for example any specified original multi-edge pair monomial. This additional word need not be predictable and may be purely internal. All marked factors must be nonzero. Choose a column \(j\) in the parity word with a nonempty selected hidden index set \(I\subset\{1,2,3\}\). Condition on all other global anchors; they are fixed constants common to every level. For a fixed visible quintuple \(Y\) at \(s\), let \(m_{a,d}\) count the genuine \(X\) at that level whose whole word has signed class \(d\) when \(a_j=a\). Then
\[
                      \sum_{a\in A,d}m_{a,d}^{\,2}
                        \ll L_K(nR_s+R_s^2).
\tag{1}
\]
For fixed \(K\) we can take \(L_K=M^{o(1)}\). A quantitative growing-\(K\) bound is given below. No counting measure on residues or independent hidden slots is involved.

Indeed first expose two actual triples \(X,X'\) at the exact level. Their equality of signed classes requires
\[
 \left[\prod_{r\in B_X\triangle B_{X'}}(r-a)\right]=d_{X,X',Y,\mathbf a_{\ne j}},
 \qquad B_X=\{x_i:i\in I\}.
\tag{2}
\]
The right side is their other fixed factors' class, unaffected by the free \(a\). The product on the left cancels repeated factors exactly modulo squares. If the sets differ, the symmetric difference has even cardinality between 2 and 6 (each set has size \(|I|\) in the internally distinct stock); the displayed polynomial has distinct **rational** roots. Degree 2 uses a fixed nonzero quadratic norm after completing the square. Degree 4 or 6 uses [Evertse–Silverman, Theorem 1(b)](https://ir.cwi.nl/pub/1788/1788D.pdf), applied to the polynomial twisted by the signed class representative on the right. Three rational roots already suffice; the base and splitting field are \(\mathbb Q\). The relevant bad discriminant and twist primes are explicitly included in its \(S\)-set. Thus the true anchor \(a\in A\) has only \(L_K\) choices, uniformly even when the class on the right is entirely unpredictable. If the sets agree, they share at least one literal raw root; for each \(X\) and one designated shared raw root, \(X'\) has at most \(O(L)\) fixed-level completions, by the exact binary divisor bound. This term costs \(LnR_s\) even without restriction on \(a\). These two contributions prove (1).

For one active raw gap without the additional word, the two-collision condition is just the elementary identity
\[
 (x+x'-2a-2u)(x+x'-2a+2u)=(x-x')^2
\]
for equal nonzero signed classes of \(x-a,x'-a\). This is a single actual integer divisor argument, not a quadratic character spectrum upper on an arbitrary prime.

Let an arbitrary early forecast give at most \(J\) squareclasses from the five original visible integers and the global anchor tuple. At fixed \(Y,\mathbf a_{\ne j}\), use Cauchy over \(a,d\) (the menu can vary with \(a\)):
\[
    \frac{1}{nR_s}\sum_{a\in A}\ \sum_{d\ \mathrm{in\ its\ menu}} m_{a,d}
       \ll \sqrt{L_K J\big(R_s^{-1}+n^{-1}\big)} .
\tag{3}
\]
Averaging over all other anchor choices and summing with the genuine \(V_s R_s\) weights keeps the exact original scalar stock. This proves a power-small upper on the fresh original stock when \(J\le n^{\gamma-\eta}\), \(L_K=n^{o(1)}\). Arbitrary true submasks only reduce the numerator. Anchor repeats or collisions with any original physical root cost \(O((K^2+K)T/n)\), by independence before selection. One can choose one deterministic global tuple satisfying the finite family of upper bounds: use the worst possible allowed menu after fixing the actual tuple and known five for each test, sum all bad masses before selecting anchors. No claim that *every* tuple of anchors works is made.

For growing \(K\), the degree in the single variable \(a\) in (2) is still at most six. Other raw gap factors and fixed original words give a twist of height \(\exp(O(K\log M))\). Its number of rational bad primes is \(O(K\log n/\log\log n)\) when \(M\le n^C\), and all roots remain rational. Thus one may take
\[
                   L_K=\exp\big(O(K\log n/\log\log n)\big).
\]
In particular \(K=o(\log\log n)\) is uniformly subpower. One may also take a sufficiently small constant times \(\log\log n\) inside a positive exponent slack in (3). The union over \(2^{3K}\) words preserves that slack in this range. For a single raw gap, use the untwisted divisor calculation after (2); then \(L_K=L\) independently of the number of auxiliary anchors appearing only in the **menu**, not in the word.

## 2. External odd valuations on the original rows

Fix a polynomial-height nonzero integer \(D_0(Y)\) known from the visible five (or an already fixed global tuple of bounded length). If the signed squarefree part of an anchored word outside the rational primes dividing \(D_0\) has absolute value \(< n^{c}\), the full signed class belongs to a menu of at most \(2 n^c\tau(|D_0|)\) entries supplied by the same early roots. Choose \(c>0\) sufficiently small relative to \(\gamma\). Formula (3), summed over the anchored words, shows that outside a power-small original exception, every nontrivial parity combination of the \(3K\) raw anchor gaps has external odd-prime product at least \(n^c\). In particular the actual prime-versus-port valuation matrix of these gaps, after removing early primes, has full binary rank \(3K\). The same bound for an anchored word multiplied by a specified unanchored internal triangle word follows from the same proof; it cannot be specialized to a purely unanchored word, since then no active global column provides (2).

## 3. Over-height true CRT with one global tuple

For each hidden \(x_i\) and anchor \(a_j\), keep the squarefree packet \(Q_{ij}\) of its raw gap's odd prime factors outside
\[
                      D_j=\prod_{k\ne j}(a_j-a_k)
\]
and optionally outside a fixed polynomial-height early divisor. A pair of primes in common between \(Q_{ij}\) and \(Q_{ik}\), \(j\ne k\), would divide \(a_j-a_k\); hence these packets are pairwise coprime for each fixed \(i\). The same \((3)\) with the single-gap word gives \(Q_{ij}\ge n^c\) on almost all original stock, simultaneously for all \(i,j\), for a suitably chosen one common global tuple. For fixed \(K\) this follows directly from the divisor menu. The exact readout is
\[
                        x_i\equiv a_j\pmod{Q_{ij}} .
\tag{4}
\]
Choosing a fixed \(K\) sufficiently large makes the product of the moduli for each missing root larger than \(2M\) (or the corresponding fixed bound for its original interval). Then the actual \(x_i\) is unique given the true packet names, with no \(s\) or \(Y\) needed by CRT itself. If desired one can select over-height prime subcollections that are disjoint **across the three hidden roots as well**: each root's pool has log weight \(\ge c K\log n\), every prime has log weight at most \(\log(2M)\). Give each root in turn more than \(\log(2M)\) from unused primes in its pool, with an overshoot at most one prime; sufficiently large fixed \(K\) ensures earlier pools cannot exhaust a later one. This does not assert that all untrimmed packets for different hidden roots are disjoint.

For the single-gap CRT, \(K\) can even be a small fixed power of \(\log n\). Here it suffices to count signed squarefree divisors of \(D_j\) of size \(\le 2M\), because the full gap has that height. For \(\theta>0\),
\[
 \#\{d\mid\operatorname{rad}(D_j):1\le d\le2M\}
     \le (2M)^\theta\prod_{p\mid D_j}(1+p^{-\theta}).
\]
Write \(B=2+\log |D_j|\ll K\log n\). Splitting the primes at \(B\) gives \(\sum_{p\mid D_j}p^{-\theta}\ll_\theta B^{1-\theta}\): on the lower part sum over all integers and on the upper part use at most \((\log |D_j|)/\log B\) primes. Choose \(C\theta\) below the allowable menu exponent and \(K=(\log n)^a\), \(a<\theta/(1-\theta)\). The extra product is then \(n^{o(1)}\). Multiplying the menu by the possible outside squarefree factors \(<n^c\), the uniform single-gap estimate still has slack after summing \(3K\) errors. One global tuple supplies the resulting over-height CRT, without reintroducing a fresh level-dependent companion. There is no inference of a polynomial-size prime, or of a cheap global count of the late prime vectors.

[Exact regression](https://github.com/Su-long-ai/math/blob/4aa098586c158d8c60b23d25d30dbcefa2c52a5b/experiments/support-global-raw-anchor-squareclass.js) uses the original private 5+3 solution at \(s=792\), visible \((3,22;8,16,19)\) and hidden \((4,12;10)\). Three actual global anchors \((23,24,25)\) in \(A=[1,84]\) recover the three missing integer roots with products \(1995,429,2730\), respectively, all larger than \(168\). It also verifies 5,040 true constellation/word Grams, including the additional unanchored raw factor and both the identical-set and distinct-set branches of (2). These are finite arithmetic checks, not tests of the asymptotic height estimates.