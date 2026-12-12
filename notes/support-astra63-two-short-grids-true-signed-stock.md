# Signed original near-sixth stock on two arbitrary short physical grids

**Conditional supply, not an unrestricted eighth-moment bound.** On a
critical near-sixth low-fold model, the same genuine signed winner survives
two independently prescribed short raw grids, even after all eight actual
roots are required to be distinct. The two grids can have arbitrary
integer pitches and need not be prime, coprime, or typical. An additional
postselected modular label is **not** supplied by this argument.

Let \(f\) be a fixed integral cubic, \(X\subset[-M,M]\cap\mathbb Z\),
\(n=|X|\), \(M=n^{2+o(1)}\), and write \(L=n^{o(1)}\). Assume
\[
  T=T_8(X)=n^{6-o(1)},\qquad |k f(X)|\le L n^2\quad (k\text{ fixed}).
\]
As in [the uniform critical grids](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md),
one may arrange this model after actual near-sixth extraction, but
not from a general \(n^{5+\delta}\) excess. Put
\(F=F_X\) and \(H(d)=\int |F(\theta)|^4|F(\theta+d)|^4\,d\theta\).

Fix \(\eta>0\) and two arbitrary grids, independently. Grid \(i\) has
integer pitch \(D_i\ge1\), an arbitrary real window origin \(a_i\),
and an integer \(K_i\) satisfying
\[
 n^{1+\eta}\le K_i,\qquad H_i=D_iK_i\le M .
\]
Its cells are \((x\bmod D_i,\,\lfloor (x-a_i)/H_i\rfloor)\).
Fix \(B_i=8\lceil M/K_i\rceil\), an upper bound on the number of
cells meeting \([-M,M]\).

**Claim.** Delete a power-small number of actual roots depending on these
two grids, once and independently of \(d\), and call the remainder \(X'\).
Let \(\mathcal C_i\) be its ordered distinct-endpoint chords within one
cell of grid \(i\); write \(s(x,y)=f(x)-f(y)\). Then for every \(d\)
\[
\begin{split}
 & B_1^2B_2^2\ \Re
 \sum_{\substack{c_1,c_2\in\mathcal C_1,\ c_3,c_4\in\mathcal C_2\\
            s(c_1)+s(c_2)=s(c_3)+s(c_4)\\
            \text{all eight original endpoints distinct}}}
       e\big(d(s(c_3)+s(c_4))\big)\\
 &\hspace{30mm}\ge \tfrac14 H(d)-O_\eta(Tn^{-c_\eta+o(1)})
\end{split}
\]
for some \(c_\eta>0\). In particular every old physical winner
\(H(d)\ge T/L\) has such a proper true stock of order at least
\(T/(L B_1^2B_2^2)=K_1^2K_2^2/(Ln^2)\) for these very same grids.
Its common integer lag \(v\) satisfies
\[
 \operatorname{lcm}(D_1,D_2)\mid v,\qquad
 |v|\ll_f M^2\min(H_1,H_2).
\]
For fixed \(X\), the result is uniform in the input grids, not a claim
of a single \(X'\) or a common original subfamily across all grids.

## Grid pruning and exact block product

By the cited all-grid estimate,
\(\sum_{0<|j|\le K_i} m_{D_ij}^2\le L K_i\); hence
\(|\mathcal C_i|\le LK_i\), even before deletion. If \(m(C)=|X\cap C|\),
then \(\sum_C m(C)^2\le n+LK_i\). Delete every root of a grid-\(i\)
cell with more than \(\Lambda_i=n^{\eta/10}K_i/n\) roots, for both
\(i\). This deletes at most \(Ln^{1-\eta/10}\) roots in total, and
each retained chord list has per-root degree at most \(2\Lambda_i\).
We also delete the \(O_f(1)\) endpoints of distinct roots with equal
cubic scores. Indeed for \(x\ne y\), \(f(x)=f(y)\) gives
\(a(x^2+xy+y^2)+b(x+y)+c=0\), a fixed definite quadratic shell.

For any subset \(E\subset X\), \(\|F_E\|_8^8\le L |E|^6\) by the
ordinary cubic fourth moment and \(|F_E|\le |E|\). Thus, uniformly
in real \(d\), Hölder implies \(H_{X'}(d)=H(d)+O(T n^{-c_\eta+o(1)})\).
For each grid put
\[
 U_i(\theta)=\sum_C|F_{X'\cap C}(\theta)|^2,\qquad V_i=U_i-|X'|.
\]
Cauchy gives \(U_i\ge |F_{X'}|^2/B_i\). For \(a,b\ge0\),
\((a-b)_+^2\ge a^2/2-b^2\), so
\[
 B_i^2 V_i(\theta)^2\ge
 \big(\tfrac12|F_{X'}(\theta)|^4-B_i^2n^2\big)_+.
\]
For \(a,b,c,e\ge0\), \((a-c)_+(b-e)_+\ge ab-bc-ae\). Multiply
the two bounds at the **actual** shifts \(\theta,\theta+d\) and
integrate. The loss is \(O(Ln^4(B_1^2+B_2^2))\) by the fourth moment,
hence \(O(Ln^8/\min(K_1,K_2)^2)\). Expanding \(V_1^2V_2^2\)
gives exactly the displayed physical stock before imposing properness.
In particular stay with \(V_i^2\), not \(U_i^2\); the latter would
include artificial zero chords.

## Pay every repeated actual endpoint

The number of representations of any nonzero prescribed integer
as \(s(x,y)\) is \(L\), by the cubic binary difference factorization.
After deletion every listed chord has nonzero score, so requiring a
score of zero for the final chord gives no matches.

If a repeated endpoint is in two different chords of one grid \(i\),
first choose the repeated root and those two chords, in at most
\(O(n\Lambda_i^2)\) ways. Choose one unrestricted chord of the other
grid \(j\), in at most \(LK_j\) ways; its remaining chord is
determined to \(L\) choices by the true scalar equality. The bound is
\(L n\Lambda_i^2K_j\). This also covers repeated whole chords and
opposite signed roles. If the repeat crosses the two grids, choose
the root and the two touching chords, in \(O(n\Lambda_1\Lambda_2)\)
ways, then the free chord of the smaller list, and determine the
last by its score. This costs \(Ln\Lambda_1\Lambda_2\min(K_1,K_2)\).
There are only \(\binom82\) choices of a repeated pair of slots.
Multiplying these absolute estimates by \(B_1^2B_2^2\) gives a
power saving over \(T\), since the resulting upper bounds are
\[
 \ll L n^{7+\eta/5}
       \big(1/K_1+1/K_2+1/\max(K_1,K_2)\big)
 \le L n^{6-4\eta/5}.
\]
No positivity of the remaining signed Fourier polynomial is needed.

## One-grid corollary: no short raw-gap menu carries the old winner

Keeping just \(B_i^2 V_i(\theta)^2\) against
\(|F_{X'}(\theta+d)|^4\) gives the same signed comparison with
\(H(d)/2\). For any set of \(J\) prescribed nonzero raw indices
\(u=(x-y)/D_i\) in \([-K_i,K_i]\), at most \(L\sqrt{JK_i}\) of
the first-layer true chords have indices in this menu. Since there
are \(LK_i\) other first-layer choices and the coefficient of
\(|F|^4\) at a fixed true score is at most \(Ln^2\), their
absolute normalized cost is
\[
                 \ll L n^6\sqrt{J/K_i}.
\]
Consequently either or both of the first-layer chords may avoid
any \(J\le K_i n^{-\sigma}\) preselected indices, for fixed
\(\sigma>0\), at a power-small signed loss. This includes all gaps
in a full shorter window or in any fixed residue class modulo an
integer at least \(n^\sigma\). One may also avoid a small subset of
true endpoints: a specified \(E\) incident to a first-layer chord
costs at most \(L n^6(|E|/n)n^{\eta/10}\) after the cell-load pruning.
These raw menus are chosen without seeing the chords; the estimate
does not assert an early secant menu or reciprocal control in the
two-grid signed stock.

The unresolved step is to exploit two independently saturated
short true grids without renormalizing the stock by their physical
cell counts or losing a fixed power on another modular test.

## Symmetric short grids: retain an actual native third-shift label

Suppose now that both grids coincide, with pitch \(D\), row length \(K\)
and \(B=B_1=B_2\). For one true layer \(C=(c_1,c_2)\), define
\[
 t(C)=\big(y_1-x_1\big)^3+\big(y_2-x_2\big)^3,\qquad
 v(C)=s(c_1)+s(c_2),
\]
where \(c_i=(x_i,y_i)\). Let \(c_v\) count the actual layer
and \(c_{v,t}\) count it with \(t(C)\equiv t\bmod p\).
At every native \(p\), use the same coefficient for all labels at
fixed \(v\):
\[
             a_{v,p}=\frac{c_v^2}{p\sum_{t\bmod p}c_{v,t}^2}\le1
\]
in nonempty fibres, and zero otherwise. Then
\(p\sum_t a_{v,p}c_{v,t}^2=c_v^2\) exactly. Thus the matched
\(p\)-reading has the **identical** signed Fourier coefficient at each
physical \(v\), before properness and genuine-nonzero pruning.
This is not asserted for two distinct grids: their conditional labels
need not overlap.

The signed difference \(t(C)-t(C')\) is the sum \(A_3\) of the four
true signed raw displacements cubed in the ordered octet (reverse
the second-layer chords). For each prescribed exact \(A_3=k\),
the true stock here has cardinality at most \(LK^2\).
Indeed all four displacements are nonzero. Leave two of the same sign
unfinished and fix the other two complete true chords, at cost
\(LK^2\), with only six choices of unfinished positions. The sum of
the cubes of the same-sign displacements is nonzero, so divisor
factorization determines the two remaining *integer* displacements
to \(L\) possibilities. In a general cubic, after the exact score
conservation, the remaining two midpoints satisfy the definite
binary norm from [the exact third-shift estimate](support-astra63-exact-cubic-shift-moment-fourth-scale.md);
this yields \(L\) more choices even with a variable norm coefficient
of polynomial height. This proof includes repeated endpoints.
For the mod-\(p\) assertion one may divide the reading by \(D^3\)
if \(p\nmid D\), because all four displacements are divisible by
this same actual grid pitch.

Take a bank of \(\gg P/L\) primes \(p\asymp P\), where \(P\) is a
fixed positive power of \(n\) and \(P\le (K/n)^2n^{-\sigma}\) for
a fixed \(\sigma>0\). Removing \(O(1)\) primes dividing \(D\) is
harmless. For all primes the *exact zero* \(A_3=0\) part of the
normalized signal costs at most \(L B^4 P K^2\), which is
\(\ll Tn^{-\sigma+o(1)}\). For repeated endpoints with exact
\(A_3\ne0\), each actual integer \(A_3\) is divisible by at most
\(L\) primes in the bank. Averaging the \(p\)-normalized absolute
repeat cost therefore loses only \(L\), and the preceding repeat
bound still gives a fixed-power saving. By Markov, outside a
power-small fraction of the bank, both losses are power-small
uniformly in \(d\). In particular the usual native prime scale
\(P\asymp n\) is available if \(K\ge n^{3/2+\eta}\).
This is a true native third-shift congruence imposed on the
same physical short-grid winner; it does not impose an
independent score or secant reading for free.
