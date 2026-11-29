# Direct large-value saving for long, diversified root progressions

Let \(n\asymp \sqrt M\), and suppose the actual positive root set \(A\subset[1,M]\) is contained in a union of **disjoint** integer arithmetic progressions \(A_i\subset[1,M]\) with positive steps \(g_i\), lengths \(H_i\), and total length \(N=\sum_i H_i\asymp n\). A subset of such a complete union is permitted, by monotonicity of the exact collision count (not by pointwise comparison of exponential sums). This hypothesis is additional: no arbitrary expanding sparse set is asserted to admit it.

Fix constants \(\rho,\pi,\omega>0\) such that
\[
 \rho>\tfrac13,\qquad \rho+\pi>\tfrac23,\qquad 3\rho+\omega>2.
\tag{1}
\]
Assume \(H_i\ge n^\rho\) and the **weighted mass of small reduced step-ratios** obeys
\[
 W:=N^{-2}
     \sum_{\substack{i,j\\
       \max(g_i,g_j)/\gcd(g_i,g_j)< n^\pi}} H_iH_j
 \ll n^{-\omega}.
\tag{2}
\]
Then there is \(\delta>0\) depending only on the strict inequalities in (1) with
\[
                   T(A)\ll_{\rho,\pi,\omega} n^{6-\delta}
\tag{3}
\]
for the pure cubic eighth moment at this density. This is an unconditional fixed-power improvement over the elementary \(M^\eta n^6\) bound, but not the full \(M^\eta n^5\) target. It requires neither a GAP model for the cubic scores nor any relation between the starting positions of the progressions.

In particular, for blocks of comparable lengths \(H_i\asymp n^\rho\) with fixed \(\rho>1/2\), (2) holds with \(\omega=1-\rho\) whenever every pair of distinct steps has reduced maximum at least \(n^\pi\), with any \(\pi>2/3-\rho\). The diagonal weights alone then carry \(O(n^{\rho-1})\) mass. Such families exist in the critical root box: take \(O(n^{1-\rho})\) distinct primes of order \(n^\lambda\) as steps for any fixed \(\max(1-\rho,\,2/3-\rho)<\lambda<1\) and put the physical spans of the progressions in successive disjoint windows. Their total span is \(O(n^{1+\lambda})<M\) for large \(n\). No such diversity is asserted for a general small-cover family.

## 1. A sparse set of large values on each block

Count on the complete disjoint union and put
\[
 F_i(\alpha)=\sum_{x\in A_i}e(\alpha x^3),\qquad
 F(\alpha)=\sum_iF_i(\alpha).
\]
Given a small fixed \(\kappa>0\), call block \(i\) good at \(\alpha\) if \(|F_i(\alpha)|\ge \tfrac12 H_i n^{-\kappa}\). The cubic leading coefficient on block \(i\) is \(g_i^3\alpha\), independent of the starting position. Classical Weyl's inequality (for example, [Vaughan, *The Hardy–Littlewood Method*, Lemma 2.4](https://doi.org/10.1017/CBO9780511470929)) gives absolute constants \(c_1,c_2\) with the following implication for large \(n\):
\[
 i\text{ good}\quad\Longrightarrow\quad
 \exists\,1\le q_i\le n^{c_1\kappa},\qquad
       \|q_i g_i^3\alpha\|\le n^{c_2\kappa}/H_i^3 .
\tag{4}
\]
For clarity, choose \(B=\lfloor H_i^3 n^{-12\kappa}\rfloor\) in Dirichlet approximation and obtain reduced \(a/q\), \(q\le B\), with \(|g_i^3\alpha-a/q|\le1/(qB)\). The complete bound
\[
 |F_i|\ll_{\varepsilon} H_i^{1+\varepsilon}
            (q^{-1}+H_i^{-1}+qH_i^{-3})^{1/4}
\]
forces \(q\le n^{6\kappa}\) for sufficiently small \(\kappa<\rho/20\), with internal \(\varepsilon\) smaller than \(\kappa/10\) and for all large \(n\). Indeed the expression in parentheses is at least \(n^{-5\kappa}\) up to a constant on good blocks, while \(H_i^{-1}\) and \(qH_i^{-3}\) are \(o(n^{-5\kappa})\). The approximation gives (4), allowing another fixed multiple of \(\kappa\) in its radius. This comparison needs no Weyl bound for arbitrary subsets of a block.

For integers \(d,e>0\) and radii \(s,t\le1/4\), let \(d'=d/\gcd(d,e)\), \(e'=e/\gcd(d,e)\). Then
\[
 \left|\{\alpha:\|d\alpha\|\le s,\ \|e\alpha\|\le t\}\right|
 \ll st+\min(s/d',t/e').
\tag{5}
\]
Remove the common gcd by the Haar-preserving circle map. For coprime \(d',e'\), pairs of centers \(a/d',b/e'\) are separated modulo one at effective mesh \(1/(d'e')\): their relative numerators \(a e'-b d'\) cover the \(d'e'\) residues once. They can overlap only for \(O(1+s e'+t d')\) choices of these relative numerators. Each overlap has length at most \(2\min(s/d',t/e')\). The contributions of \(s e'\) and \(t d'\) are each \(O(st)\). A direct one-condition bound is also \(O(\min(s,t))\), even without coprimality.

## 2. Two weighted blocks force a small total spectrum

At a frequency with \(|F(\alpha)|\ge N n^{-\kappa}\), the sum of the lengths of its good blocks is at least \(N n^{-\kappa}/2\): bad blocks contribute at most \(Nn^{-\kappa}/2\), and each other block can contribute at most its full length. Thus pointwise on this large-value set
\[
 N^2 n^{-2\kappa}/4 \le \sum_{i,j}H_iH_j 1_{i,j\ \mathrm{good}} .
\]
If the reduced maximum of \(g_i,g_j\) is at least \(n^\pi\), then the reduced maximum of \(q_i g_i^3,q_j g_j^3\) is at least \(n^{3\pi-O(\kappa)}\). Indeed \(\gcd(q_i g_i^3,q_j g_j^3)\le q_iq_j\gcd(g_i,g_j)^3\). Taking the union over \(q_i,q_j\) and using (4)–(5) proves
\[
       |\{\alpha:i,j\ \mathrm{good}\}|
          \ll n^{O(\kappa)}
                \big(n^{-6\rho}+n^{-3\rho-3\pi}\big)
\]
on those pairs. On the pairs in (2), the one-good-block condition gives \(O(n^{-3\rho+O(\kappa)})\). After integrating the weighted inequality,
\[
          |\{\alpha:|F|\ge N n^{-\kappa}\}|
         \ll n^{O(\kappa)}
              \big(n^{-6\rho}+n^{-3\rho-3\pi}+n^{-3\rho-\omega}\big).
\tag{6}
\]
All three exponents before the \(O(\kappa)\) losses are strictly beyond \(2\) by (1). Choose \(\kappa\) sufficiently small to retain a positive margin. Multiplying (6) by the trivial bound \(N^8\) treats the large-value portion. Elsewhere, the fourth moment of the complete union costs \(O_\eta(M^\eta N^2)\) by factorization of nonzero cubic differences, so this portion of the eighth moment costs \(O_\eta(M^\eta N^6 n^{-4\kappa})\). Absorb \(M^\eta\) by taking \(\eta\) small relative to \(\kappa\). This proves (3).

The unresolved portion is especially visible when most block pairs have very similar normalized steps: they need not satisfy (2), and estimating each leading phase separately leaves the \(2/3\) length threshold. To go beyond this case one should retain lower-degree phase information or use arithmetic features of actual translated cube scores. This note gives no universal root-cover statement.
