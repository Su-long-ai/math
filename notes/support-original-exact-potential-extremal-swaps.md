# Exact maximal-input score potential and purchasable swaps

This is a structural consequence for a genuinely extremal **original** root dictionary, not a shift of the secondary statistic to a completed Fourier kernel. It complements the [sparse pair banks](https://github.com/Su-long-ai/math/blob/4b19bb21e3ea387e66e206c122b3c5f73638b114/notes/support-actual-two-slot-linear-banks-and-step-regularity.md). Let $A$ have $n$ actual distinct integer roots in a finite specified ambient dictionary, height $M\le n^{O(1)}$, and let $P$ be a fixed integral cubic, $F=F_A$, $T=T_8(A)$, $L=M^{o(1)}$. Define the true integer potential
\[
 \Phi_A(z)=\int_{\mathbb T} e(\alpha P(z))F^3\overline F^{\,4}\,d\alpha
           =\#\{(a_1,\ldots,a_7)\in A^7:
                 P(z)+\textstyle\sum_{i\le3}P(a_i)
                        =\sum_{i=4}^7P(a_i)\}.
\]
In particular $\Phi_A(z)\ge0$ and $\sum_{z\in A}\Phi_A(z)=T$.

## 1. Actual top potential at exact cardinality and ratio extremality

Suppose $A$ maximizes $T_8$ among size-$n$ subsets of the specified ambient dictionary. For actual $x\in A$, $z$ outside $A$ but in that ambient:
\[
                    \Phi_A(z)\le\Phi_A(x)+Ln^4 .             \tag{1}
\]
Expand $F+e(P(z)\alpha)-e(P(x)\alpha)$ in $T_8$. Its linear part is $8(\Phi_A(z)-\Phi_A(x))$. Every remaining term fixes at least two actual slots to $x,z$ and costs at most $Ln^4$: a six-root (or shorter) fixed signed score fibre is bounded at that scale by exposing all but one true binary pair, including the exceptional centred binary score separately. More explicitly for six roots and the exceptional remaining pair score, the exposed four-root score is fixed and costs $Ln^2$, then the exceptional pair costs $O(n)$, below $Ln^4$. The other lengths only decrease the bound. All signs in the expansion are harmless because these are absolute true counts. Size-$n$ optimality now gives (1).

Under the stronger ratio extremality $T_8(A)/n^5$ maximal across all allowed subset sizes, exact single deletion/addition alternatively gives
\[
 \begin{split}
   \Phi_A(x)&\ge (5/8-O(1/n))\,T/n \qquad (x\in A),\\
   \Phi_A(z)&\le (5/8+O(1/n))\,T/n \qquad (z\notin A).
 \end{split}                                                   \tag{2}
\]
Indeed deletion removes tuples with at least one occurrence of $x$ and their count is at most $8\Phi_A(x)$; ratio maximality gives at least $T[1-(1-1/n)^5]$. Addition makes at least the $8\Phi_A(z)$ tuples with exactly one $z$, and ratio maximality allows at most $T[(1+1/n)^5-1]$. Corresponding size-power extremality replaces $5$ by the chosen exponent. The ambient must actually allow the cited deletions/additions or swaps; a fixed-cardinality maximum gives (1) alone. Selecting a ratio extremum in a fixed ambient may change its critical cardinality/height relation unless that relation is independently preserved.

## 2. Many-root average potential comparison for real paid groups

Take $U\subset A$, $V$ in the ambient outside $A$, $|U|=|V|=b$, and assume $T_8(U\cup V)\le T$ (automatic for the paid examples below on sufficiently large excess). Put $G=F_V-F_U$. The leading variation of the eighth is exactly
\[
        8\Big(\sum_{z\in V}\Phi_A(z)-\sum_{x\in U}\Phi_A(x)\Big).
\]
The absolute sum of higher terms is
\[
  O\left(\sum_{j=2}^8\|G\|_8^jT^{(8-j)/8}\right)
                  \ll T_8(U\cup V)^{1/4}T^{3/4};
\]
the inequality $\|G\|_8\le T_8(U\cup V)^{1/8}$ follows by absolute expansion of the genuine root positions, not a pointwise bound on signed sums. Thus (1) has the block form
\[
 \sum_{z\in V}\Phi_A(z)\le
       \sum_{x\in U}\Phi_A(x)+O\big(T_8(U\cup V)^{1/4}T^{3/4}\big).
\]
For a genuine common-step/commensurate paid union with true ordinary footprint $H=|(U\cup V)-(U\cup V)|$, the direct error is $\ll L\, b\, H^{1/4}T^{3/4}$. Relative to $bT/n$, on $T\ge n^{5+\delta}$ this is at most $L(H/n^{1+\delta})^{1/4}$, even for macroscopic $b$. In particular a paid union with $H\ll L b$ gives power-accurate ordering for **large** swaps, without insisting that the two individual groups separately lie in the same progression. If no competing outside set is furnished, these inequalities alone do not contradict the excess, and none are claimed on an uncontrolled moving ambient.
