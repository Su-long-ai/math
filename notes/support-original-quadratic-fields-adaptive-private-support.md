# Original off-diagonal quadratic fields must disperse outside adaptive prime supports

This is an unconditional menu bound plus an excess-only implication on the **original** rows, using [the independent global field energy](https://github.com/Su-long-ai/math/blob/90759b32991e81680d6b552661e6c4f838268550/notes/support-global-quadratic-gap-field-overlap.md). It is not about the rational companion denominators. Arbitrarily dispersed off-diagonal field pairs remain unpaid.

Use actual nonzero-gap rows with fixed cubic difference \(c\ne0\), signed squarefree gap field \(D=\operatorname{sf}(rs)\), and row counts \(N_{c,D},q_c=\sum_DN_{c,D}\) as there. Write
\[
       T_*=\sum_c q_c^2,\qquad {\cal E}_c=\sum_D |D|^{1/4}N_{c,D}^2 ,
       \qquad \sum_c{\cal E}_c\ll L n^4\sqrt M.
\]
Any fixed positive substock can be used with its own \(T_*\) and absolute upper energy inherited from the full population. The actual \(c\)-law below is \(q_c^2/T_*\), with independently drawn original rows within its own fibre. It is not an independent random allocation of field classes.

For each revealed first physical row (and any other allowable earlier data) choose a field palette \({\cal D}\) for its unheard partner, of weighted size \(\sum_{D\in{\cal D}} |D|^{-1/4}\le W\). Cauchy in the true fibre gives at most \(\sqrt{W{\cal E}_c}\) partners. Therefore the captured original true pair count is
\[
                               \ll \sqrt{W\,T_*\,L n^4\sqrt M}.       \tag{1}
\]
The same normalized mass bound holds for any one slot in a conditionally independent \(k\)-row sample, if its palette can depend on all the other revealed physical rows and on \(c\); condition on them and average the displayed true fibre bound. This is a uniform measure statement, not an upper on a conditional law arbitrarily reweighted after a hit.

## 1. Relative field prime support and large outside parts

Let the adaptive \(S\) be a set of primes (for instance the supports of other exact fields, actual \(c\), and a fixed polynomial-height old obstruction). Suppose \(|S|\ll (\log n)^{1+a}\) for a sufficiently small fixed \(a>0\). If the squarefree factor of \(D\) outside \(S\) is at most \(K\), then its palette weighted size is
\[
 W\ll \sum_{u\le K}u^{-1/4}\prod_{\ell\in S}(1+\ell^{-1/4})
       \ll K^{3/4}\exp(O(|S|^{3/4})).
\]
Both actual signs only cost two; outside factors are genuinely factors of the actual squarefree field. The bound follows by ordering the allowed primes and summing \(\ell^{-1/4}\). For \(a<1/3\) its exponential factor is \(n^{o(1)}\). Alternatively if \(|D|\asymp Y\) is also required, its weighted size is at most \(L K Y^{-1/4}\) with any fixed small power loss: the \(S\)-supported part is at most \(M^2\), and for each fixed \(\eta>0\) the number of such parts is \(\ll M^{2\eta}\exp(O_\eta(|S|^{1-\eta}))\). For \(k\) constant or \(k\le(\log n)^a\) with \(a<\eta/(1-\eta)\), that exponential is \(n^{o(1)}\). Choose \(\eta,a\) within the fixed intended error.

At critical \(M=n^{2+o(1)}\) and \(T_*\ge n^{5+\delta-o(1)}\), (1) shows:
* any outside-factor cut \(K<n^{(4/3)\delta-\epsilon}\) captures only power-small mass;
* on a true partner field band \(|D|\asymp Y\), even \(K<n^{\delta-\epsilon}Y^{1/4}\) does so (relative to the same global normalization).

For \(k\) growing through a sufficiently small fixed power of \(\log n\), take \(S\) to include all other \(k-1\) actual field prime supports and \(|c|\). Their size is \(O(k\log n)\). A union over the \(k\) inequalities shows that with high probability the real fields each have a private squarefree factor \(>n^{4\delta/3-\epsilon}\), coprime to the other actually sampled fields and \(c\). This yields pairwise different classes and true \(\mathbb F_2\)-independence in the squareclass group. Proper inputs can maintain actual raw privacy as well: a specified actual raw root in a same-\(c\) row has only \(Ln\) lifts by fixing one more root and then using the true noncentral binary count (the centre can arise for only boundedly many such choices and costs at most \(O(n)\)). The averaged overlap of any two rows in the \(c\)-law is therefore \(\ll Ln\sum_c q_c/T_*\ll Ln^5/T_*\). Multiply by \(O(k^2)\). The large private factors are not required to contain a single large prime, and cannot be assumed to lie in an auxiliary prime bank.

## 2. A rank count on a high actual field band even at the scalar endpoint

Suppose a chosen real field-band substock has \(|D|\ge Y\). After reading \(j\) other true rows, their field classes span at most \(2^j\) labels in \(\mathbb Q^\times/\mathbb Q^{\times2}\), whose exact canonical signed squarefree representatives are unique. The weighted size of this palette on the band is at most \(2^jY^{-1/4}\). With \(T_*\) now the true mass of the band's own same-\(c\) pairs, (1) gives actual next-row dependence probability at most
\[
                       L\sqrt{2^j Y^{-1/4} n^4\sqrt M/T_*}.
\]
In particular a genuine critical-height band with \(Y\ge n^\theta\) and \(T_*\ge n^{5-o(1)}\), even without excess, supplies \(c_0\log n\) independent actual field classes with high probability for \(c_0\log2<\theta/4\) with slack. Here sampling is over the actual band with its \(c\)-weights, not a claim that every \(c\) carries the same number of classes. At the bare endpoint the preceding unconditional raw-privacy loss need not be power-small, so this last conclusion concerns field rank and not automatically disjoint rows.

The result forces the unpaid high-weight population farther into true arithmetic dispersion. It does not turn independence at this growing degree into an effective uniform estimate for prescribed simultaneous quadratic characters at available primes. In particular a small-norm relation graph between actual fields, as in the preceding global field proof, is still not supplied to cover arbitrary different fields.
