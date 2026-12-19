# Sparse physical residue graphs in the true singleton band

2026-12-19 UTC. **Positive subregion of the actual first-power singleton
increment.** This pays physical words selected by a low-degree graph on the
three old residues. It does not force the rest of the increment into such a
graph, and does not complete S01.

## 1. The same old stock and three residue maps

Use the notation and actual random-order clock from the
[strict singleton band note](polylog-friable-energy-strict-singleton-band-feedback.md).
Fix \(2/3<\lambda<3/4\), a finite upper height \(V\), \(L=\log V\),
\(d\mu(H)=H^{-\lambda}dH/H\) on \([1,V]\), and the actual old palette
\(\mathcal B\). At each \(H\) put \(A=A_{\mathcal B}(H)\), \(N=|A|\),
\(F=\sum_{n\in A}e(n\theta)\), and
\(F_r=\sum_{n\in A,\ n\equiv r\bmod p}e(n\theta)\). For an actual
missing prime \(p\) let
\[
 K_p=F_{H/p,\mathcal B}(p\theta),\qquad
 M_{\mathcal B}=\int_1^V\int_{\mathbb T}|F|^4\,d\theta\,d\mu(H).
\]
The short polynomial is zero when \(H<p\). All frequencies in \(F\)
are units modulo \(p\), whereas \(K_p\) is \(p\)-orbit invariant.
Use \(X_{\mathcal B}=\mathcal Q_{\mathcal B}+D_*\) from the strict ledger,
so \(M_{\mathcal B}\ll X_{\mathcal B}\) and
\(\mathcal N_{\mathcal B}:=\int_1^V N\,d\mu\ll_A X_{\mathcal B}L^{-A}\)
for each fixed \(A\). The latter follows already from the same bound
for the physical \(N^2\) term, since \(N\le N^2\).

Select physical words
\[
 p a+b=c+d,\qquad a\in A_{\mathcal B}(H/p),\quad b,c,d\in A,
\]
by requiring \((c\bmod p,d\bmod p)\) to belong to a graph
\(\mathcal G_{p,H,\mathcal B}\). The graph may be a measurable function
of the actual \(p,H,\mathcal B\), but there is no angular selection.
Let \(d_c,d_d,d_b\) be maximum fibre sizes of
\((r,u)\mapsto r,u,r+u\), respectively, on this graph; \(r+u\) is the
actual residue of \(b\). For the empty graph the cost and count are zero.
Put \(D_{p,H}=d_b^{1/2}(d_c d_d)^{1/4}\) and assume \(D_{p,H}\le D_0\)
uniformly for the actual graphs under consideration.

At each height the count is exactly
\[
 \sum_{(r,u)\in\mathcal G_{p,H,\mathcal B}}
        \int_{\mathbb T}K_p F_{r+u}\overline{F_rF_u}\,d\theta.
\]
Cauchy on the same edges and the same circle, before integrating in
height, bounds it by \(D_{p,H}(I_p(H) B_p(H))^{1/2}\), where
\[
 I_p(H)=\int_{\mathbb T}|K_p|^2|F|^2,\qquad
 B_p(H)=\sum_r\int_{\mathbb T}|F_r|^4 .
\]
Indeed the left square is bounded by
\(d_b\int |K_p|^2\sum_v|F_v|^2=d_b I_p(H)\).
The equality here is an **integrated** identity: \(\sum_v|F_v|^2\)
is the \(p\)-rotation average of \(|F|^2\), and \(|K_p|^2\) is
invariant. On the right, edge Cauchy applied to the vectors
\(|F_r|^2,|F_u|^2\) gives the factor \(\sqrt{d_c d_d}\) times \(B_p(H)\).
Take the bound for the combined \(D_{p,H}\), not separately selected
height maxima. Now Cauchy in height and true dilation give
\[
 \int_1^V I_p(H)\,d\mu\le
 \left(\int_1^V\!\!\int |K_p|^4\,d\theta\,d\mu\right)^{1/2}
 M_{\mathcal B}^{1/2}\le p^{-\lambda/2} M_{\mathcal B}.
\]
Here the short fourth norm is exactly \(p^{-\lambda}\) times the
old fourth norm integrated on \([1,V/p]\), after substitution of
the actual height \(H/p\).

## 2. Relative cost in the entire receiving band

Take the actual missing set \(J'\subseteq [P,2P]\), \(m=|J'|\);
write \(S_{\mathcal G,p}\) for the finite height integral of the selected
words. The right square \(B_p(H)\) counts four actual old roots,
with the physical equal-sum relation, all in one residue. If the
four roots are not all equal, choose the first nonzero pair difference
in a fixed ordering of the six pairs. Every prime counted for this
same true word divides that same nonzero integer, of absolute value
at most \(H\le V\). There are at most
\(D_{\rm lit}:=\min(m,L/\log P)\) such primes. The all-equal case
contributes precisely one per old root per prime. Therefore
\[
 \sum_{p\in J'}\int_1^V B_p(H)\,d\mu
   \le D_{\rm lit} M_{\mathcal B}+m\mathcal N_{\mathcal B}.
\]
The ordinary equal-pair diagonals not all at one value need no
exception: they too have a nonzero difference from which to recover
the prime. Cauchy over the **actual** missing menu and the same
normalization give, for any fixed \(A>0\),
\[
 \frac{\sum_{p\in J'}S_{\mathcal G,p}}{X_{\mathcal B}}
   \ll_A D_0 P^{-\lambda/4}
      \bigl(\sqrt{mD_{\rm lit}}+mL^{-A}\bigr).                \tag{1}
\]
In the random order, condition on the current actual palette, apply
(1) using its \(X_{\mathcal B}\), then take the expectation. If \(N_P\)
is the full band menu and \(t\) is the reveal time,
\(\mathbb E m=(1-t)N_P\),
\(\mathbb E\sqrt{mD_{\rm lit}}\le
\sqrt{(1-t)N_P L/\log P}\). The receiving hazard
\(dt/(1-t)\) integrates this bound with a factor of two.
Thus for \(D_0\ll P^\rho\) the band cost is
\[
 \ll \frac{L^{1/2} P^{1/2-\lambda/4+\rho}}{\log P}
       +O_A(L^{-A})
\]
(using the prime count and choosing the initial diagonal error power
large enough). This also covers a single-prime menu; an empty menu
has zero cost. At \(P\le C L^{3/2}\), the numerator exponent is at most
\(5/4-3\lambda/8+3\rho/2\), so logarithmically many bands contribute
\(o(L)\) if \(0\le\rho<\lambda/4-1/6\).
For \(p=2\) an actual singleton is impossible: all three old roots
are odd, so \(pa+b\) and \(c+d\) have opposite parity.

For example the diagonal graph \(r=u\) at odd \(p\) has all three
degrees one and pays the actual words with \(p\mid c-d\). This
restriction is also the exact complementary rotation test
\[
 \frac1p\sum_{j=0}^{p-1}
 \big(e(j(c-d)/p)-e(j(c+d)/p)\big)=\mathbf1_{p\mid c-d},
\]
since \(c+d=pa+b\) and \(p\nmid b\). More generally, taking a
menu of at most \(K\) slopes \(u=t r\) with \(t\ne0,-1\bmod p\)
gives three degrees at most \(K\); examples include \(u=r\),
\(u=-2r\), and the transposed latter relation. At \(\lambda=.748\)
one may take \(K\le P^\rho\) for any fixed \(\rho<.020333\ldots\).

These estimates do **not** put the unrestricted \((r,u)\) into a
low-degree graph: the full graph has degrees of order \(p\).
In particular the complementary phase in the example does not
pay the words with \(p\nmid c-d\), except for independently specified
additional low-degree graphs satisfying (1). No assertion is made
about an angular mask or about completion of the full fourth moment.

## 3. Physical sums and independent menus for the actual first witnesses

2026-12-19 UTC. **Stronger than a graph on residues.** Use the same
finite height integral and same clock normalization. One may give
each actual first witness \((a,b)\) its own list of allowed residues
for \(c\), with no bound on the union of these lists across witnesses
or across physical sums. The proof also removes the three-projection
requirement when such a graph is used.

At one actual \(H,p,\mathcal B\), let \(s\) here be a **literal integer
sum**, and put
\[
 \begin{split}
 U_p(s)&=\#\{(a,b):\,pa+b=s,\ a\in A_{\mathcal B}(H/p),\ b\in A\},\\
 R_p(s,r)&=\#\{(c,d)\in A^2:\,c+d=s,\ c\equiv r\bmod p\}.
 \end{split}
\]
For each actual \((a,b)\), give its admitted \(r\)'s weights \(w_{a,b,r}\)
of modulus at most one and total absolute weight at most \(D\).
The menu and weights can use \(H,p,\mathcal B,a,b\) and the true right
row \(R_p(s,\cdot)\); they do not depend separately on which right
witness within a cell is counted. Indicator weights select a positive
subregion. Define \(V_p(s,r)=\sum_{pa+b=s}w_{a,b,r}\), with the same
actual first witnesses. The selected coefficient sum is exactly
\(\sum_{s,r}V_p(s,r)R_p(s,r)\). Allowing an additional right-instance
filter preserves the positive majorant by absolute weights, not
necessarily this signed equality.

At each \(s\), \(|V_p(s,r)|\le U_p(s)\) and
\(\sum_r|V_p(s,r)|\le D U_p(s)\). Hence the left squared sum is at most
\(D\sum_s U_p(s)^2 = D\int_{\mathbb T}|K_pF|^2\,d\theta\).
On the right, an ordered collision has \(c+d=c'+d'\) and
\(c\equiv c'\bmod p\). The literal \(k=c-c'=d'-d\) therefore gives the
exact identity
\[
 \sum_{s,r}R_p(s,r)^2=\sum_{k:\,p\mid k}r_A(k)^2,
 \qquad r_A(k)=\#\{(u,v)\in A^2:u-v=k\}.
\]
This is **not** the squared-multiplicity sum for \(p\)-stretched
marked differences at height \(H/P\); this right leg is the true old
stock at \(H\). The zero difference is \(N(H)^2\), not \(N(H)\).
Every nonzero literal \(k\) recovers the receiving prime divisor-many.
Thus the right side summed over the actual missing menu and integrated
is at most
\[
 D_{\rm lit} M_{\mathcal B}
     +m\int_1^V N(H)^2\,d\mu(H).
\]
Cauchy in \((H,s,r)\), then over the same actual \(p\)'s, gives (1)
with \(D_0\) replaced by \(\sqrt D\). The \(N^2\) addend is covered by
the same \(D_*\); the genuine short norm in the left bound supplies
the only \(P^{-\lambda/4}\) after the square root. More generally one
may replace the pointwise menu condition by an independently proved
true collision bound
\[
  \int_1^V\sum_{s,r}|V_p(s,r)|^2\,d\mu(H)
     \ll D\,p^{-\lambda/2}X_{\mathcal B}
\]
at each actual \(p,\mathcal B\). No unweighted average menu size is
being substituted for this collision norm.

A uniform \(D\ll P^\rho\) now costs \(o(L)\) across the clock whenever
\(\rho<\lambda/2-1/3\): the top exponent is
\(5/4-3\lambda/8+3\rho/4\). At \(\lambda=.748\) this permits any
fixed \(\rho<.040666\ldots\). In particular the original graph only
needs its \(b\)-sum fibres bounded by \(D\), regardless of the other
two degrees. A full stripe \(c\equiv r_0\bmod p\) has one \(c\)-choice
for every \(b\)-residue; it is allowed even though the other graph
degrees can be large. More importantly the \(D\) most productive
classes can be chosen separately at **each actual** \(s\) by sorting
\(R_p(s,r)\) with a deterministic tie-break. The union of these lists
at the same \(s\bmod p\) can be the entire residue field.

This removes mass concentrated on true short lists, not merely on few
edges in a fixed graph. The residual is still a substantive issue:
a low value of \(\sum_r R_p(s,r)^2\) relative to the square of the row
mass can be due to the mass spreading over many residues. In that
case \(\sum_r R_p(s,r)\), the coefficient paired with \(U_p(s)\), has
not been reduced. In particular paying the top \(D\) classes does
not by itself bound the remaining physical singleton count or prove S01.
