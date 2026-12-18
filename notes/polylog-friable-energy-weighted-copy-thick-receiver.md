# Weighted true copies in the thick marked gap receiver

18 December 2026 UTC. **A necessary transfer on the same real
stock, not an upper bound for the remaining thick receiver or S01.**
The positive weight below removes the multiplicity of the two
anchor roots. A true disjoint prime split then avoids an
uncontrolled factor-menu loss on the thin outgoing rows.

Use the frozen \(y,L=\log V\) and the actual squarefree old palette
\({\cal B}\) from the
[strict singleton-band ledger](polylog-friable-energy-strict-singleton-band-feedback.md).
In its actual band \(J\subset[P,2P]\), let \(J'=J\setminus{\cal B}\),
\(m=|J'|\), and \(d(h)=\#\{p\in J':p\mid h\}\).
At height \(H\) use the true \(A=A_{\cal B}(H)\),
\(N=|A|\), \(Q=\sum_{h\ne0}r(h)(r(h)-1)\).
Put
\[
 Q_q(H)=\sum_{\substack{h\ne0\\q\mid h}}r(h)(r(h)-1),\qquad
 S_j(H)=\sum_q Q_q(H)
       =\sum_{h\ne0}\binom{d(h)}j r(h)(r(h)-1),
\]
where \(q\) runs over the **actual products of \(j\) distinct
missing primes**. Every weight is an ordered strict word count.

## 1. The weighted copy and its actual denominator

A source word consists of \(x,y,u,v\) with
\[
 x-y=u-v=h\ne0,\qquad k_0=x-u=y-v\ne0,\qquad q\mid h.
\]
Here \(k_0\) is the other true intercept, not the marked gap.
Group actual witnesses \((w,w-k_0)\) by
\(i=(k_0,w\bmod q)\) at the common height \(H'\).
Let \(m_i\) be the number of genuine witnesses in this cell.
Both \((x,u)\) and \((y,v)\) are in it. Exact transposition gives,
for every \(q\),
\[
 \sum_i m_i=N'(N'-1),\qquad
 \sum_i m_i(m_i-1)=Q_q(H'),\qquad N'=|A_{\cal B}(H')|.
 \tag{1}
\]
In particular the sum of the second terms over \(q\) is \(S_j(H')\),
not the unmarked energy times the full \(q\) menu.

Choose any genuine factor label \(a\) assigned uniquely to an
eligible \(x\). For example use its entire part on a specified
subset of the old primes. If the selected source has \(M\) marked
words, write \(d_{q,i,a,y}\) for the number of its \(x\) choices
with that label and anchor \(y\); \(v=y-k_0\) is forced.
Let \(K_a\) be an upper bound for the number of available labels
in this construction. Weighted Cauchy and (1) give
\[
 \sum_{q,i,a,y}\frac{d_{q,i,a,y}(d_{q,i,a,y}-1)}{m_i}
 \ \ge\
 \frac{M^2}{K_a(S_j(H')+N'^2\,\#\{q\})}-N'^2\,\#\{q\}.
 \tag{2}
\]
Only nonempty cells are used. For the denominator, each cell has
\(m_i\) anchor choices and at most \(K_a\) labels, so the weight
sum is at most \(K_a\sum_{q,i}m_i^2\).
For the correction, let \(m_{a,i}\) count genuine cell vertices
with label \(a\), without the source's \(y\)-dependent cut.
Since \(d_{q,i,a,y}\le m_{a,i}\), summing \(d/m_i\) over
\(y\) costs at most \(m_{a,i}\). Summing actual labels and cells
gives at most \(N'^2\) for each \(q\).

Each numerator on the left picks two distinct actual \(x,x'\)
with the same \(a,y,v\); their companions are \(u=x-k_0\) and
\(u'=x'-k_0\). The true outgoing strict word is
\[
 k_1=x-x'=u-u'\ne0,\qquad q\mid k_1,\qquad
 x=ab,\quad x'=ab'.
 \tag{3}
\]
For fixed outgoing word and its actual \(q\), the cell is
recovered from \(k_0\) and the residue of \(x\), the label is
fixed by the selected label rule, and there are at most \(m_i\)
possible anchors \(y\). The factor \(1/m_i\) **exactly
upper bounds their total weight by one**. Thus (2) is a lower
bound for the unweighted outgoing four-word count with its
literal \(q\) labels. No extra \(r(k_0)\) is charged.
Only the chosen \(q\), not all original missing primes, is
inherited pointwise.

## 2. A disjoint palette split pays for the whole thin output

Here is one numerical choice with strict margins. Take
\(\lambda=.748\), use the already paid low and sparse bands of
the preceding ledger, and take the early-time cutoff
\(t=L^{-.10}\) instead of \(L^{-.11}\).
The same early bound has exponent \(1.0945-.10=.9945<1\).
On late good palettes there are at least \(t|J|/2\) actual
old primes inside \(J\), except for the same summable
Chernoff event. The retained band range still has
\(\tau-.10>1\) with uniform fixed margin, where
\(|J|=L^\tau\).

For this pointwise certificate assume
\[
 \sum_{h\ne0}d(h)(r(h)-1)_+^2\ \ge\ L^{.621}(Q+N^2),
 \qquad Q\ge N^2e^{L^{.60}},\qquad Q\ge e^{L^{.90}}.
 \tag{4}
\]
The heights violating either of the latter two inequalities
are harmless on the original Mellin ledger: the literal bound
\(d(h)\ll L/\log P\) makes their integrals at most
\(O(L e^{L^{.60}}{\cal D}_{\cal B}+L e^{L^{.90}})\).
The same diagonal Rankin argument bounds
\({\cal D}_{\cal B}\le\exp(O(L^{\kappa'}))\) for
\(\tfrac32(1-\lambda/2)<\kappa'<\kappa_d<1\);
the regularizer \(D_*=\exp(L^{\kappa_d})\) pays both terms.

Take \(j=\lfloor L^{.515}\rfloor\).
By (4), \(e(h)^2\le r(h)(r(h)-1)\), and
\(d(h)\ll L/\log P\), the rows with \(d(h)\ge L^{.620}\)
carry at least \(L^{-C}Q\) strict mass. Hence
\[
 S_j(H)\ \ge\ L^{-C}Q\binom{\lfloor L^{.620}\rfloor}{j}.
 \tag{5}
\]
The entire smaller-label subfamily \(d(h)\le L^{.600}\)
has at most \(Q\binom{\lceil L^{.600}\rceil}{j}\) marked
words. All \(\#\{q\}\) and other tag counts are
\(\exp(O(j\log L))\), much smaller than the ratio
\(\exp(L^{.60})\) needed in (4).

Use the full marked source of size \(S_j(H)\).
Orient the largest root into the \(x\)-slot by the actual
symmetries of the two strict differences. This loses at most
a fixed multiplicity and preserves \(q\mid h\).
The crude count for roots all below \(\exp(c L^{.90})\),
even with the full tag menu, is negligible by (4) for a
small fixed \(c>0\). Select a dyad for the actual maximum \(x\);
its real upper endpoint \(H'\) is at most \(H\), including
the possible last truncated dyad. At least
\(S_j(H)/\operatorname{poly}(L)\) marked words remain,
all four roots are at most \(H'\), and
\(\log H'\gg L^{.90}\).

Put \(Z=.001j\log L\). Color each actual old prime into
\({\cal U}\) independently with probability \(Z/\log H'\),
and put the rest in \({\cal V}\).
For every actual \(x\) in the chosen dyad its **complete**
\({\cal U}\)-part \(a\) satisfies
\[
 {\bf E}\log a=Z(1+o(1)),\qquad
 \operatorname{Var}(\log a)\ll Z\log L,
\]
using squarefreeness and \(\log p\ll\log L\).
Thus \(\log a\in[Z/2,2Z]\) with probability \(1-o(1)\).
The same random split leaves at least \(t|J|/3\) actual
old band primes in \({\cal V}\) except with probability
\(\exp(-c t|J|)\).
Take the expectation of the positive marked source mass,
discarding this bad event. This selects **one** split
retaining the required source mass, without optimizing any
denominator after observing the output. A dyadic bin
\(A_0/2<a\le A_0\) is then chosen at polynomial cost.
Both the source and the receiver use this split and this bin.
In particular \(K_a\le \exp((.002+o(1))j\log L)\).

Let \(N_a\) be the actual number of eligible \({\cal U}\)-parts
in this bin, and \(N_b=|A_{\cal V}(2H'/A_0)|\).
The disjoint palettes give an **injective** product map for
these complete factor stocks:
\[
 N_aN_b\le |A_{\cal B}(2H')|
             \le(1+|{\cal B}|)\,|A_{\cal B}(H')|.
 \tag{6}
\]
The second inequality is literal: for \(H'<n\le2H'\)
remove a chosen prime \(p\mid n\), giving
\(n/p\le H'\) in the same true squarefree stock; the address
\((p,n/p)\) recovers \(n\). Elements already below \(H'\)
are unchanged. This uses no comparison of full and old
palettes and no \(H^{o(1)}\) factor.

Use \(K_a=N_a\) in (2). By (4), (5) and
\(S_j(H')\le S_j(H)\), the diagonal terms are negligible.
The outgoing count is therefore
\[
                  \gg \frac{S_j(H)}{N_a\operatorname{poly}(L)}.
 \tag{7}
\]
The portion with \(d(k_1)\le L^{.600}\) is negligible
against (7): discard the common part and use (5) and the
full low-label bound above. The low-label loss has logarithm
at most \((.002+.600-.620+o(1))j\log L\).

Define the true receiver threshold at the **actual** height
and on the **unchanged** full old palette by
\[
 R'_{H'}=\left(1+\frac{Q(A_{\cal B}(H'))}
                         {|A_{\cal B}(H')|^2}\right)
                         \exp(.001j\log L).
\]
For outgoing \(r_{A_{\cal B}(H')-A_{\cal B}(H')}(k_1)\le R'_{H'}\),
fix the true \(a,b,b'\) in (3). There are at most \(R'_{H'}\)
actual choices for the other pair. Since \(q\) is missing from
\({\cal B}\), \(q\mid k_1\) if and only if \(q\mid b-b'\).
Apply the
[relative squarefree AP bound](polylog-friable-energy-strict-singleton-band-feedback.md#4-a-relative-squarefree-progression-bound-pays-the-thin-part-of-5)
on the genuine \({\cal V}\)-stock at height \(2H'/A_0\).
The discarded primes in any inductive descendant are still
at most \(L/\log P\) in the bank by their actual product cap.
The retained band primes in \({\cal V}\) thus give the same
lower binomial denominator, say \(D_{\min}({\cal V},q)\).
A relevant \(q\) is no larger than the stock height; otherwise
the nonzero difference term is exactly zero.
The thin marked output is at most
\[
 R'_{H'}N_aN_b^2\operatorname{poly}(L)
                  \exp((.10+o(1))j\log L).
\]
Here the genuine aggregate
\(\binom{|J|}{j}/D_{\min}({\cal V},q)\) was bounded by
\(\exp((.10+o(1))j\log L)\), just as in the relative AP
factorial calculation at \(t\ge L^{-.10}\).
Multiplying by \(N_a\) and using (6) gives
\(\operatorname{poly}(L)(Q+N^2)\exp((.101+o(1))j\log L)\).
In (5) the source factorial contributes
\(\exp((.620-.515+o(1))j\log L)\). The fixed margin
\(.101-.105=-.004\) pays all these losses.

Consequently (7), up to constant factors, must come from
actual outgoing rows with **both**
\(d(k_1)>L^{.600}\) and \(r_{H'}(k_1)>R'_{H'}\), and the
first witness has the same complete genuine
\({\cal U}\)-part on its two roots, of size
\(\exp(\Theta(L^{.515}\log L))\). This is a lower structural
requirement conditional on (4), not a payment of the remaining
thick output.

## 3. What can be iterated, and what is still missing

If the source's first pair is already required to agree in its
complete part on an old prime bank \({\cal W}\), refine each
cell in (1) by this additional part. The strict denominator
then equals the marked strict receiver **with** this equality
condition, since the two source witnesses in that cell are
the two roots of the first pair after transposition.
A copy with the same anchor \(y\) retains the two old
\({\cal W}\)-parts. Fixing the label from a new disjoint bank
can add that bank's complete part, keeping the same literal
\(q\mid k_1\). This is an exact option in (2); it does not
automatically preserve the high \(d\) or thick cut over many
transfers. Those were recovered above by comparison with the
actual \(S_j\) and finite stretched margins, not by the copy
itself.

A naive large-height common part of size \(A_0=H'^\gamma\)
still costs roughly \(H'^{\gamma/3}\) in the copy lower
bound. The existing one-common-factor Cauchy estimate only
saves roughly \(H'^{(\lambda-1/3)\gamma/2}\) at the target
normalization, with \((\lambda-1/3)/2<1/3\).
At the finer scale a cumulative multiplication of full
factor menus likewise is not paid by the available old-factor
tail, and a literal \(q\) of order \(j\) only certifies
\(d\ge j\). No iteration crossing the final tail threshold
or general high-\(d\) thick upper bound follows.
