# Thin true raw-sum menus: a genuine sub-\(1/3\) sign and \(S_3\) window

This is a partial theorem on actual original words, not an unrestricted scalar bound. It uses a **fixed palette of the true raw sums separately on each shore**, possibly depending on the common true integer score. It does not infer such a palette on arbitrary excess stock. The omitted equal-raw-sum modular block is the important distinction from a norm claim on the whole fixed-score graph.

Let \(n=|A|\), \(M\le n^C\), and \(L=M^{o(1)}\). As usual put the fixed integer cubic by an integral affine change into the depressed \(\,f(x)=x^3+\kappa x\,\) form, excluding the bounded bad primes. For each exact scalar score \(s\), allow actual ordered plus quartets with raw sums in any specified \(H_+\)-element integer menu for this \(s\), and actual ordered minus quartets with raw sums in a separate \(H_-\)-element menu. Other independent whole-shore restrictions and relabelings are free. The menus do not depend jointly on the two quartets. Write \(T_*\) for the true original mass on this Cartesian cut (with positive bounded weights, or use unweighted mass as upper), and \(H=(H_+H_-)^{1/2}\). Other parameters denoted \(s,t\) below are not menu coefficients.

For definiteness, in the power window \(n^4\le T_*\le n^{11/2}\), \(1\le H\le n^{1/3}\), each of the following actual classes has absolute mass
\[
   \ll L\big(n^5+n^{29/11} H^{12/11}T_*^{5/11}\big):
\]
* rationally reducible or degree-dropping differences;
* nonzero discriminants in any prescribed product of two separate true-quartet square classes of polynomial height;
* a prescribed cubic field of polynomial height per true source quartet, as in the original main-field receiver.

In particular \(T_*\ge n^{5+\delta}\), \(H\le n^h\), and \(h<\delta/2+1/12\) with a fixed margin give an \(o(T_*)\) relative exceptional population. Almost all this stock is therefore genuinely \(S_3\) over \(\mathbb Q\), and all three modular Frobenius types have the nominal proportions at typical primes in the same bank. For example the window \(\delta=0.10,\ h=0.11\) really satisfies the new inequality and is below \(1/3\); the palette is wider than \(n^\delta\), so this count is not merely the existing \(Ln^5\) bound from a sufficiently tiny raw-sum menu. Nothing here forces any particular positive amount of original excess stock into these palettes. One can use the explicit prime inequality below instead of the displayed power range.

## 1. One block between the actual raw-sum labels

At every original score write \(P_X(Z)=Z^4+aZ^3+bZ^2+cZ+d\), so \(c=ab-a^3/3-\kappa a/3+c_0\) with common constant \(c_0\). The coefficient \(a\) is minus the true raw sum. Fix modular \(a,a'\) and let
\[
 A=a-a',\quad B=b-b',\quad C=ab-a'b'-A Q/3,\quad Q=a^2+aa'+a'^2+\kappa,\quad D=d-d'.
\]
We bound the blocks on \(b,d\) and \(b',d'\), **with \(A\ne0\)**, uniformly in the fixed \(a,a'\). The \(D\)-convolution separates orthogonally into \(d\)-Fourier frequencies \(j\).

Set \(H_b(b')=B^2-3AC\), monic quadratic in \(b'\), with \(b'\)-linear coefficient \(-2b+3Aa'\) and quadratic discriminant \(A^2(12b+9a'^2-4Q)\). Write \(D_0=(18ABC-4B^3)/(54A^2)\). Completing the square in the true cubic discriminant gives
\[
 \operatorname{Disc}(AZ^3+BZ^2+CZ+D)
       =-27 A^2\big((D-D_0)^2-4H_b(b')^3/(729 A^4)\big).
\]
For \(\psi(x)=e^{2\pi i x/p}\), and \(j\ne0\), the exact Fourier entry of the sign matrix is consequently
\[
   \chi(-27)\psi(-jD_0)\sum_{z\ne0}
     \psi\big(z+j^2H_b(b')^3/(729 A^4 z)\big).
\]
In fact for \(q\ne0\), the double count of \(y^2=x^2-q\) uses \(x=t+q/(4t)\), \(t\ne0\); at \(q=0\) the formula still agrees because both centered nonzero Fourier sums are \(-1\). At \(j=0\) the entry is exactly \(\chi(-27)(p{\bf1}_{H_b(b')=0}-1)\). Each row and column has at most two zeros of \(H\); its monicity holds in either variable. Thus the zero-mode block norm is \(O(p)\).

For \(j\ne0\), remove the one \(b\) for which \(H_b\) has a repeated root, and handle that row by its \(O(\sqrt p)\) entry bound, of operator norm \(O(p)\). For other distinct rows \(b,\widetilde b\) the two monic squarefree quadratics have different zero sets, since their linear coefficients differ; hence there is a simple geometric zero of one absent from the other. Take the two normalized rank-two Kloosterman sheaves pulled back by \(\gamma H_b^3,\gamma H_{\widetilde b}^3\), \(\gamma=j^2/(729 A^4)\). Both remain geometrically irreducible: the rank-two Kloosterman geometric group is \(SL_2\), and after restricting the finite separable polynomial map to suitable opens the image of the geometric fundamental group has finite index, so the connected geometric group is unchanged. At a private root the first has nontrivial tame unipotent inertia (taking the third power of a nontrivial unipotent is still nontrivial in characteristic-zero coefficients) and the other is lisse. The row phases are polynomial Artin–Schreier twists, lisse there. Thus the two twisted sheaves cannot be geometrically isomorphic, and the tensor with the dual has no trivial quotient. These are the standard local and global facts in [Katz, \(\S7.3\) and Theorem 11.1](https://web.math.princeton.edu/~nmk/Katz-GKM.pdf); [Fouvry–Kowalski–Michel, Proposition 1.1 and the explicit pullback example in §4.2](https://arxiv.org/pdf/1405.2293) give the trace formula/bounded-conductor cancellation mechanism. Degrees, numbers of omitted poles, and conductors here are uniformly bounded, including at infinity; a trace sum over the finitely many deleted \(b'\)'s costs \(O(p)\) in the unnormalized row correlation. Deligne therefore gives each distinct-row Gram entry \(O(p^{3/2})\), while a diagonal entry is \(O(p^2)\). The \(p\)-row Gram row-sum bound is \(O(p^{5/2})\). Restoring the removed row yields the claimed rectangular sign block norm \(O(p^{5/4})\).

The centered rational root-count block is simpler. At \(A\ne0\), subtract one from the actual number of roots of the genuine cubic in the field. Its \(j=0\) block vanishes because each fixed evaluation prescribes exactly one \(D\). At \(j\ne0\) the exact entry is
\[
 \sum_{t\in\mathbb F_p}\psi\big(j[At^3-AQt/3+b(t^2+at)-b'(t^2+a't)]\big).
\]
This factors into the two evaluation Fourier matrices for \(t\mapsto t^2+at\) and \(t\mapsto t^2+a't\), with a unit diagonal between. Each of the two maps has fibres of size at most two, so the operator norm is at most \(2p\), with no Airy-sheaf hypothesis. The singular indicator has \(O(1)\) entries in the \(D\)-coordinate for each \(b,b'\), so in every \(j\)-mode its block norm is \(O(p)\). The triple-root indicator has the additional necessary condition \(H_b(b')=0\) (and the unique constant term), so its block norm is \(O(1)\). These estimates give \(O(p^{5/4})\) for **each of the three actual type indicators minus its nominal probability**, on \(A\ne0\): for instance
\({\bf1}_{(3)}=2/3-r/3+\chi(\operatorname{Disc})/3-{\bf1}_{\rm triple}/3\) and \({\bf1}_{(12)}=(1-\chi(\operatorname{Disc})-{\bf1}_{\rm singular})/2\) there, including singular inputs. The split case is the complementary nonsingular type. We put every signed or centered type kernel equal to zero at \(A=0\). In particular we do not claim to improve the old irreducible-type norm on the dense infinity-evaluation block.

On arbitrary functions supported over at most \(H_+\) choices of \(a\) and \(H_-\) choices of \(a'\), the block bound gives a full restricted operator bound
\[
                     O(p^{5/4}\sqrt{H_+H_-}) .
\]
More precisely the bound is \(O(p^{5/4}(\sum_a\|f_a\|_2)(\sum_{a'}\|g_{a'}\|_2))\); thus a separate effective \(\ell^2\)-palette size may replace a literal support bound if independently proved on the same folded weights.

## 2. Actual CRT square sieve and exponent

The \(A=0\) mask costs \(O(Ln^5)\) for true equal integer raw sums and \(O(LT_*/P)\) averaged over primes \(p\asymp P\) for all other true words. For the exact statement fix actual \(X\) and one actual \(Y\) root: the remaining triple has fixed sum \(S\) and fixed score, hence fixed \((y_1+y_2)(y_1+y_3)(y_2+y_3)\) by the depressed cubic identity. Nonzero product gives divisor-many completions; its zero opposite-pair stratum is the usual \(Ln^5\) improper price. For the modular statement every true nonzero difference of raw sums has only boundedly many divisors from the actual prime dyad. This is a true integer/modular distinction.

Apply [the literal residue color alignment](https://github.com/Su-long-ai/math/blob/2a9723e7aaa813406aa64dc0cc5b060a66ebe5fe/notes/support-original-residue-color-alignment-square-sieve.md) at two distinct actual primes from the bank with \(R=pq\asymp P^2<n^{1-\epsilon}\). It can be performed after the true-score menus are frozen. The signed input/output gauges in the proof can depend on the original score and both primes; they remain separate. Each original proper word whose eight raw residues are distinct at both primes is retained with the same \(4^{-16}\) probability. The raw collision discard is \(Ln^5+LT_*/P\); literal true overlaps are not included in \(T_*/P\). After coloring both shore folds use the same slot matching at both primes, and their summed squared norms are bounded by \(L(n^4+K_R^3)\), where \(K_R=\#\{(x,y)\in A^2:x\equiv y\bmod R\}\). True nonzero last chord division and exact-zero terms are exactly as in that proof and require no palette estimate. The triangle/Cauchy bound between two different true shores uses the geometric mean of their norms and hence this same common majorant.

The tensor restricted norm now costs \(O(R^{5/4}H^2)\). Divisor averaging gives \(E K_R\ll L n^2/R\), dominating the literal \(n\) term here. Interpolate the \(K_R^3\) term with the trivial bound \(O(T_*)\) by \(\min(T_*,u^3)\le T_*^{2/3}u\). The bank-averaged unsigned bound on every off-diagonal signed or centered tensor sum is
\[
 L\left(n^5+\frac{T_*}{P}+n^4 H^2 R^{5/4}
          +n^2 H^{2/3} T_*^{2/3} R^{-7/12}\right).
\]
The corresponding one-prime bound follows from the same proof with one literal coloring. Use \(R=(T_*/(n^3 H^2))^{4/11}\) for the stated parameters; the quadratic-self and nonzero last-chord terms balance at \(n^{29/11}H^{12/11}T_*^{5/11}\), which also absorbs \(T_*/P\) there. The stricter comparison against \(T_*\) is \(T_*^6\gg_L n^{29}H^{12}\). To obtain the one-prime law on **this same smaller prime bank**, rather than replacing \(p\) by a prime of size \(R\), let \(m_p=\sum_{\omega}\vartheta_p(\omega)\) be the centered deviation on the actual masked words, where \(\vartheta_p\) is any one chosen centered type, optionally multiplied by the two allowed bounded real separate gauges. Multiply the \(p\)-test by \(\operatorname{sgn}(m_p)\). These are constants per prime, so the same off-diagonal tensor upper applies. Nonnegative Cauchy–Schwarz in the true word population bounds
\[
   (\mathbb E_p |m_p|)^2
   \le T_* \sum_\omega
          \left|\mathbb E_p\operatorname{sgn}(m_p)\,\vartheta_p(\omega)\right|^2.
\]
The diagonal prime terms contribute \(O(T_*/|\Pi|)\) inside the right-hand mean square; the same-bank off-diagonal estimate is \(o(T_*)\) at the stated margin. This proves \(\mathbb E_p|m_p|=o(T_*)\) and hence the individual typical-prime law. The actual discarded \(A=0\) words are already \(o(T_*)\) on average. No one-prime estimate at size \(P\) with a larger, unpaid matched self is being assumed.

For square classes use the nonnegative squared prime mean of the discriminant twisted by the two prescribed features. At counted words with nonzero true \(\Delta a\) only \(O(1)\) primes hit the fixed-height features, discriminant, or leading coefficient; all other summands are one. For reducibility use the squared prime mean of the centered modular \((3)\) indicator, whose average on a true reducible cubic is bounded away from zero. For a source-predicted field use the sum of the three centered type indicators weighted by the source's predicted type, as in the mainline. Irreducible characteristic-zero models of polynomial height can only have boundedly many bad primes; the diagonal sieve terms cost \(O(T_*/P)\) up to logs. Combining reducibility and the untwisted square class gives the stated relative \(S_3\) claim, **on the same thin actual rosters**. Over several distinct primes, the margin can likewise be spent on fixed graph-edge gauges on the thin stock, but no such simultaneous palette is forced.

The [literal finite regression](../experiments/support-original-thin-raw-sum-s3.mjs) checks the completed square, exact cyclotomic sign and separable-root kernels, singular types, and actual split quartets by genuine cubic score and raw sum in both pure and nonpure fixtures. It does not replace the sheaf bound, prove an unrestricted full-graph norm, or establish the main eighth moment.
