# Vertical discrepancy menus on an exact-score joint BSG graph

Status: exact combinatorial refinement on a true joint-BSG subset, plus a weighted **score-marked** two-port upper. Does not identify the current untagged polarized operator with the marked one.

Sources of physical notation: main [064beae4](https://github.com/Su-long-ai/math/commit/064beae4) (one-port product-group BSG), [aa88d74d](https://github.com/Su-long-ai/math/commit/aa88d74d) (actual translated synchronization), [b120ef96](https://github.com/Su-long-ai/math/commit/b120ef96) (two independent physical outer records).

## 1. A single menu across all exact score differences

Let \(X=\{(S(s),F(s)):s\in\mathcal B\}\subset\mathbf Z\times G\), with \(G\) abelian and the exact integer \(S\) injective. Suppose \(|X-X|\le D|X|\) in additive notation. For \(m\ge1\), define
\[
 \mathcal V_m=\{g:(0,g)\in m(X-X)\}.
\]
The map \(X\times\mathcal V_m\to X+(\{0\}\times\mathcal V_m)\) is injective, since the integer output determines the unique \(X\) factor. Thus the full mixed sum/difference Plünnecke–Ruzsa bound gives
\[
 |\mathcal V_m||X|\ \le\ |(m+1)X-mX|\ \le\ D^{2m+1}|X|.
\]
For the last estimate one can use [Bukh and Tsimerman, Lemma 9](https://arxiv.org/pdf/1002.2554) directly with difference doubling. This is a **single** subpower menu for any bounded number of balanced exact-score label defects; one does not sum or select a different bad set for each exact value \(U\).

For example, in multiplicative notation, if \(S(s')-S(s)=S(t')-S(t)\) **as integers**, then
\[
 \frac{F(s')}{F(s)}\frac{F(t)}{F(t')}\in\mathcal V_2 .
\]
If equality is only modulo \(q\) or \(pq\), no such conclusion follows from this menu on the actual exact-score graph.

## 2. A legal translated two-port test with arbitrary original nonnegative weights

Assume two separate small-difference supports exist for **the two actual role ports** of a fixed physical center \(f\), and that \(B\subset L_f\) with \(B+v\subset R_f\) is their synchronized actual translated subset. Here \(v\) shifts the canonical state, with literal score increment \(V\) and \(S(s+v)=S(s)+V\); all selected right states are genuine retained right states. If a whole book has small canonical difference set and both one-port supports are near-full, such a translated overlap is obtained by pigeonholing the actual canonical difference of pairs from the two supports. This is not identification of the actual right record with the same left record.

For \(s,t\in B\) keep any original admissibility/projector on the two independent physical arguments \((s,t+v)\), and use that walk's original nonnegative weight \(w(s,t)\), set to zero off support. Let \(A(s)=\ell_f(s)^{\varepsilon_L}\), \(B_R(s)=\rho_f(s+v)^{\varepsilon_R}\), including the actual orientation signs. The physical word is \(W(s,t+v)=A(s)B_R(t)\). Fix \(\sigma\in\{\pm1\}\), and fix an actual exact score total
\[
 S(s)+\sigma S(t)=T .
\]
The original score total \(S(s)+\sigma S(t+v)\) differs only by the known \(\sigma V\). Put \(J(s)=A(s)B_R(s)^{-\sigma}\). The exact factorization
\[
 W(s,t+v)=
 J(s)\,[B_R(s)B_R(t)^\sigma]^\sigma
\]
does not change either physical word or weight. In any fixed \(T\) cell the bracket ranges in one reference value times the common vertical menu \(\mathcal V_2\) for the right-port joint graph (the score differs from \(S\) by a fixed offset, or one may use its \(S\) indexing). Two brackets in that cell differ by a member of that menu. Thus two equal physical words in the same \(T\) cell force \(J(s)J(s')^{-1}\) into \(\mathcal V_2\) (the menu is sign-symmetric).

Let \(w_T(s)\) be the original walk weight at the unique \(t\) satisfying the exact score relation, or zero if the actual edge is absent. Write \(\mu_T(z)=\sum_{s:J(s)=z} w_T(s)\). The weighted word collision energy in this projected cell is at most
\[
 \sum_{\omega\in\mathcal V_2}\ \sum_{z\in G}
       \mu_T(z)\mu_T(\omega z)
 \ \le\ |\mathcal V_2|\sum_z\mu_T(z)^2 .
\]
The second inequality is Cauchy–Schwarz under a group permutation. A single heavy word at fixed \(T\) also implies a heavy literal \(J\) fibre after a \(|\mathcal V_2|\) loss. Both statements retain whichever true edges and weights were present. For signed/complex weights they apply to the absolute weights as an upper, not as a matched signed lower.

## 3. The remaining arity and score gate

A large complete-word cell with unmarked \(T\) does not guarantee a large individual \((T,W)\) cell. Two independent role maps can have near-linear score-label difference sets separately while the mixed \((S(s)+\sigma S(t),\ell(s)\rho(t))\) sumset has quadratic size; already two abstract linear graphs with unequal slopes show this. Also \(J(s)\) is evaluated on *distinct genuinely synchronized role records* \(s,s+v\), not on a diagonal left/right copy. The test is usable in an operator that already pays an exact total \(T\), or can supply a separate exact mixed-score label concentration result. It is not an identification with the unmarked CP20 operator, and makes no new scalar theorem claim.
