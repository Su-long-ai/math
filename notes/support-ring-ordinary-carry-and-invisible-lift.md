# The ordinary carry on the original prime–pivot ring is not a deterministic readout

Use the exact original records and weights of [the prime/root ring construction](https://github.com/Su-long-ai/math/blob/f701382fd8c49fd1afe6b5be3424b437019f2bbf/notes/original-crossed-five-native-rings-and-anchor-crt.md), not a new near-ordinary projected corpus. Let \(B=(a,b;c,d)\) be the four fixed true roots, \(G=d(a,b)\), \(H=d(c,d)\), \(\Delta=G-H\ne0\), and \(W=(x,y;u,v)\) the true witness recut. A marked record has
\[
 t=G-d(x,y)=H-d(u,v)\ne0,\qquad p\mid t ,
\]
with \(p\asymp n\) and the original raw/score-injective bank. Write its literal ordinary witness mismatch as
\[
h(W)=(x-y)-(u-v).
\]
This is not a new frequency or an independent label. The difference of the ordinary defects of the two old quartets is \((a-b)-(c-d)-h(W)\).

## One-edge ordinary readout, and legal spacing at the shared pivot

For the fixed integral depression \(f(X)=X^3+\kappa X\), fixing the actual witness root \(x\), the recut level \(\Delta\), and the exact integer \(h=h(W)\) gives
\[
\Delta-f(x)+f(x-h)=3(y+u)(v-y)(v-u).
\]
In the original clean regime the three factors are nonzero (exclude the signed-reflected \(y=-u\) along with repeated cross-sign roots). The factor labels and literal ordinary relation read the other three roots with divisor ambiguity \(L=M^{o(1)}\). Explicitly if the factors are \(S=y+u\), \(A=v-y\), \(C=v-u\), then \(v=(S+A+C)/2\), \(y=v-A\), and \(u=v-C\). A true \(W\) determines \(t\) and hence has at most \(L\) old marks.

Consequently add to the original multiple-conflict graph the conflict “same actual pivot \(x\) and ordinary mismatches within \(R\).” For a fixed edge and any pivot vertex this costs at most \(L(1+R)\) incident edges by the preceding readout. At any prime vertex the new conflict only involves the original fixed pivot, so it costs at most \(L\) by the unmodified \((p,x)\) decoder. Thus the very same prescribed-length Janzer packing of the original ring paper, with no new selector or reweighting, can require that each two incident records at a shared true \(x\) obey
\[
|h(W)-h(W')|>R .
\]
Its leftover across all \(B\) is \(O_k(L(1+R)n^{5+1/k})\), by the same greedy subtraction of the least genuine edge weight in each found cycle. On any fixed-power excess \(S\ge n^{5+\delta}\), one can take \(R=n^{\delta-\epsilon}\) with \(1/k<\epsilon\). This yields actual nontrivial **spacing** in the existing ring corpus, not a supply of exact ordinary equalities. It concerns the original shared pivot, not an arbitrarily co-binned independent record.

## Full same-prime, same-ordinary second moment on the original atoms

For each \(B,p,h\) let \(C_{B,p,h}\) be the true old weight in that cell, with individual weights at most one and total \(S\). There is an unconditional
\[
 \sum_{B,p,h}C_{B,p,h}^2\ll L(S+n^6).
\]
For the diagonal by **exact** first witness chord score \(s=d(x,y)\), both exact binary scores \(s,s-\Delta\) are nonzero, so their true lifts cost \(L\), yielding \(LS\). For an off-diagonal pair \(W,W'\) of the same \((B,p,h)\), their first witness scores differ by a nonzero integer divisible by their common real prime \(p\). Give the two actual witness quartets first; \(p\) has divisor-many choices. The exact common \(\Delta\) is now known. The first anchor chord has one prescribed native score, costing at most \(n\) actual lifts after its first physical root is chosen; the second anchor has a then fixed exact binary score and costs \(L\). If \(R_{\Delta,h}\) counts true clean witness quartets with those two exact values, the off-diagonal sum is at most \(Ln\sum_{\Delta,h}R_{\Delta,h}^2\). The divisor readout just proved gives \(R_{\Delta,h}\le Ln\) and \(\sum_{\Delta,h}R_{\Delta,h}\le n^4\). This proves the estimate.

In particular \(S\ge n^{5+\delta}\) forces at least \(n^{4+2\delta-o(1)}\) occupied \((B,p,h)\) cells. Neither this nor the shared-\(x\) spacing allows replacing the original pivot vertex by an exact \(h\)-vertex: the true \(h\)-range can be \(O(M)\) at fixed \(B\), and this proof has not installed a near-ordinary strip on the same original weighted records. In a separately given strip the raw mass would still have to pay for the switch. These are directional constraints on any proposed carry supplier, not a new global closure.

## Two actual opposite lifts invisible in the complete retained ring transcript

In pure cubes take \(B=(24,58;34,16)\), hence \(\Delta=-216496\), and the following entire ring, in order \((p,x,y,u,v,t,h)\):
\[
\begin{array}{r|rrrr|r|r}
p&x&y&u&v&t&h\\ \hline
251&698&712&278&348&20694448&56\\
89&698&692&240&170&-8875792&-64\\
251&60&57&63&14&-212095&-46\\
89&60&265&232&313&18212337&-124
\end{array}
\]
At the third edge, replace **only** its opposite pair \((u,v)=(63,14)\) by \((112,105)\). The exact equality \(63^3-14^3=112^3-105^3\) keeps both actual old levels, the entire \(B\), the prime and pivot vertices, the first witness chord, and all the other edges unchanged. Thus the fixed full transcript consisting of \(B\), every \(p,x,y\), every exact \(t\), and even all three other opposite witnesses does not read this opposite ordinary carry. It becomes \(-4\), rather than \(-46\). In the original opposite quartet \((34,16;u,v)\) the two actual matching products change from \((882,-58)\) to \((126,6942)\); in the witness-only recut they change from \((147,-129)\) to \((21,2496)\).

Both rings have globally private hidden roots and distinct nonzero integer levels. At either prime the two incident records share a single genuinely signed raw- and score-injective bank. At \(251\) this bank can even include both alternatives simultaneously: all four alternate/old slots are genuinely different signed residues from each other and the other required roots. In either ring all four signed \(h\)-labels are distinct modulo each of \(251,89\). The fixed old level and witness chord calibrations do not force a marginal raw carry collision. This is an obstruction to deterministic readout only, consistent with the already known divisor-many exact CRT completions; the gap-counting upper for the full unmarked moment remains open.

[Exact check](../experiments/support-ring-ordinary-carry-and-invisible-lift.mjs).
