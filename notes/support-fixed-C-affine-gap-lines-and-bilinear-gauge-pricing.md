# Real fixed-C gap lines and rank-one-with-gauges pricing of the literal gap bilinear

The line cap in §1 is also contained in the older [fixed-level joint ordinary/curved curve cut](https://github.com/Su-long-ai/math/blob/97076cb1aa56edcbb56044423c1122968474c4c4/notes/long-affine-cubic-projection-witnesses.md#6-a-fixed-level-joint-ordinarycurved-curve-cut), which explicitly includes arbitrary fixed two-gap polynomials. The direct affine proof here checks the exact line interface; the additions are the literal bilinear gauge prices and the approximate residue-partition ledger.

This is an original integer counting theorem, not a new positive transfer. No modular reduction, native phase substitution, short forecast supply, or main scalar closure is asserted.

Let \(A\) be any \(n\)-element integer set of polynomial height \(M\), \(f(z)=z^3+\kappa z\) the fixed integral depressed cubic, \(g(x,y)=f(x)-f(y)\), and \(L=M^{o(1)}\) in the usual arbitrary-power sense. Use actual ordered rows
\[
 E=(x,y;X,Y),\quad F=(u,v;U,V),\qquad
 g(x,y)-g(X,Y)=C=g(u,v)-g(U,V)
\]
at the same **exact** \(C\). Put \(j=x-y,\ r=X-Y,\ k=u-v,\ s=U-V\), all nonzero. The literal bilinear considered here is
\[
                  P(E,F)=jk-rs.
\]
The \(k,s\) in this note are the actual target gaps, not model coordinates. Let \(m_C\) count the full ordered four-root roster at \(C\), allowing all original roots before optional chart and privacy masks. Then \(\sum_C m_C=n^4\), \(\sum_C m_C^2=T_f(A)\), and \(m_C\ll Ln^2\) by the binary score divisor bound. At prescribed difference \(C\ne0\), a zero score in one chord pins the other's nonzero score, and costs \(O(Ln)\); for \(C=0\) the both-zero case costs \(O(n^2)\). The \(C=0\) octuple layer thus costs \(O(Ln^4)\). If only a genuine substock or weights bounded by one are retained, the estimates below on that substock use this full \(T\) for the majorant.

## 1. Any individual real affine line at fixed nonzero C costs Ln

Fix \(C\ne0\). **Every real affine line in the actual gap plane \((k,s)\) contains at most \(O(Ln)\) original target rows**, uniformly in the line, even if chosen adaptively from another genuine row or a roster before its individual completions. If the line meets the realized integer gap grid in fewer than two points, there is only one gap pair to consider: give \(u\) in \(n\) ways and solve the second chord by the quadratic in its head once \(k,s\) and \(C\) are fixed. With at least two integer points, take the exact primitive integer equation \(a k+b s=d\) read from two distinct points. Its coefficients have polynomial height independently of how the real line was chosen. Do not approximate its coefficients or replace a real line by a modular line.

If one coefficient is zero, one physical gap is pinned. Give its actual head and read the other chord's exact score from \(C\). A nonzero score has \(O(L)\) divisor lifts. The zero score can occur only at \(O(1)\) chosen heads, since the score in a fixed nonzero gap is a genuine quadratic in its head, and costs \(O(n)\) in total.

If \(a,b\ne0\), fix the actual upper head \(u\), and let \(D_u(K)=f(u)-f(u-K)\). The exact lower gap \(s\) divides \(D_u(k)-C\). Also \(ak=d\bmod s\), so
\[
          s\mid a^3\big(D_u(d/a)-C\big)\in\mathbb Z.
\tag{1}
\]
To check (1), multiply the degree-three polynomial in \(k\) by \(a^3\), express it as an integer polynomial in \(ak\), and replace \(ak\) by \(d\) modulo the signed nonzero \(s\). If the right side does not vanish, the divisor choices for \(s\) give \(k\) uniquely from the line. Then \(v=u-k\) is known and \(g(U,U-s)=D_u(k)-C\) is a genuine quadratic in \(U\) for all fixed nonzero \(s\), **even if its requested value is zero**. This leaves only \(O(L)\) targets per actual \(u\). If \(d=0\) the early expression is \(-a^3C\ne0\); otherwise it is genuinely quadratic in \(u\), so it vanishes for at most two heads. For those heads choose \(v\) in at most \(n\) ways, then the line gives \(s\) and the lower quadratic is still bounded. This proves the uniform line bound without assuming monotonicity, coprimality, a native prime, or \(K\ne0\).

For later multiplicity, put \(F_0(z)=z^3+4\kappa z\) and
\[
 K_F=4C-F_0(k)+F_0(s)
      =3\big(k(u+v)^2-s(U+V)^2\big).
\]
At fixed \(C,k,s\), \(K_F\ne0\) gives \(O(L)\) whole rows by the fixed nonzero binary norm. **Every \(K_F=0\) row can be removed globally at \(\ll Ln^4\) original octuples**: the two actual chords share the exact integer \(k(u+v)^2=s(U+V)^2\). Each nonzero label has \(O(L)\) lifts per supplied first chord; when zero, both centres vanish and there are at most \(n^2\) such pairs of chords in total. Thus \(\sum_C m_C^{K_F=0}\ll Ln^2\); multiply by \(\max_C m_C\ll Ln^2\). The very same argument applies to \(K_E=0\), independently. This is the [absolute shared-norm cut](https://github.com/Su-long-ai/math/blob/824fcf25deb0146fa0798c8513853c59b85f9aa3/notes/support-upper-anchor-exact-labels-and-product-strips.md#1-the-exact-stage-before-any-label-is-forecast) in the present crossed \(C\) orientation, not a relative assumption about the subsequent graph.

## 2. Rank-one across the genuine rows after arbitrary two unary gauges

For each exact \(C\) allow arbitrary real functions \(\alpha,\varphi\) of \(E\), and \(\beta,\psi\) of \(F\). They may depend on the entire input and on \(C\); no height hypothesis on these functions is needed. Count the subset of original octuples on which the *exact integer* bilinear obeys
\[
             P(E,F)=\alpha(E)\beta(F)+\varphi(E)+\psi(F).
\tag{2}
\]
Then the total is
\[
                  O\big(Ln^4+L n^{5/3}T^{2/3}\big).
\tag{3}
\]
Thus any such forecast covers a power-small proportion if \(T\ge n^{5+\delta}\). More precisely each fixed forecast gives at most the non-exceptional term of (3); the absolute cut can be made once for a union. The same bounds include any fixed entry restrictions since we count actual edges of the induced forecast graph, not a signed completed rectangle.

At fixed \(C\) remove \(K_E=0\) (and optionally \(K_F=0\)). A repeated true source gap vector then has at most \(O(L)\) occurrences. Let \(e_C\) be the number of exact forecast edges, with both sides subsets of the \(m_C\) physical rows. For any three source rows \(E_i\) with noncollinear gap points \((j_i,r_i)\), take a nonzero real vector \(\mu\) with \(\sum_i\mu_i=0,\ \sum_i\mu_i\alpha(E_i)=0\). For a common physical target, (2) implies
\[
        \left(\sum_i\mu_i j_i\right) k
        -\left(\sum_i\mu_i r_i\right) s=\sum_i\mu_i\varphi(E_i).
\]
Noncollinearity makes this a nontrivial affine line, so it has at most \(O(Ln)\) real row completions by §1. The number of remaining ordered source triples is at most \(O(Ln m_C^2)\): for distinct first two gap points the third lies on their line; for matching first two gap points use their \(O(L)\) multiplicity and count the third freely. Their common targets can all be allowed. Thus, including repeats,
\[
 \sum_F \deg(F)^3\ll L n\, m_C^3,\qquad
 e_C^3\le m_C^2\sum_F\deg(F)^3.
\]
Consequently \(e_C\ll L n^{1/3}m_C^{5/3}\). The sum of \(m_C^{5/3}\) is at most \((\sum m_C)^{1/3}(\sum m_C^2)^{2/3}\). This proves (3).

For the smaller separated-additive class \(\alpha\beta=0\) one can use two distinct-gap sources instead: the target equation is an immediate difference line. Equal-gap source pairs contribute at most \(O(L)\) times the edge degree sum by the multiplicity cut, so \(e_C\ll L(m_C+\sqrt{n}\,m_C^{3/2})\) and the total is \(O(Ln^4+L n^{5/2}\sqrt T)\).

The normalized phase \(\lambda=(jk-rs)/[(j-r)(k-s)]\) is **not** covered by applying (3) to \(\lambda\). On its literal open chart
\[
                \lambda=\frac{j}{j-r}+\frac{k}{k-s}-1
\]
is already separated-additive on every row pair. It is the *unnormalized literal gap bilinear \(P\)* for which rank one after removing unary terms is exceptional. Allowing two unrestricted cross-rank terms would similarly make (2) tautological as \(P=jk-rs\).

## 3. Physical approximate additive gauges, and one fixed true source

The preceding two-source argument survives a prescribed **real** tolerance for the separated-additive class. Given arbitrary genuine unary \(\varphi(E),\psi(F)\), impose
\[
                    |P(E,F)-\varphi(E)-\psi(F)|\le V .
\]
For any ordinary integer \(R\ge1\), partition the source *for counting only* by \((j,r)\bmod R\), separately in each true \(C\). This is disjoint bookkeeping of the same actual rows; it does not impose co-binning or an additional test on the target. Two distinct-gap sources in a source box give \((j-j')k-(r-r')s\) in an interval of width \(4V\); the value is divisible by \(R\), so after division there are \(O(1+V/R)\) eligible affine lines. By §1 their true codegree is \(O(Ln(1+V/R))\). In a box of \(b\) actual sources,
\[
 \sum_F \deg_{\rm box}(F)^2
     \ll L n(1+V/R)b^2 + L\sum_F\deg_{\rm box}(F).
\]
The last term handles pairs with matching true gap labels, not all pairs of modular aliases. Jensen against the \(m_C\) physical targets bounds the edge count of that box by \(O(L[\sqrt{n(1+V/R)m_C}\,b+m_C])\). Sum \(b\) and the at most \(R^2\) occupied source boxes, then sum the exact \(C\)'s. The resulting original count is
\[
             O\!\left(L n^4R^2 + L n^{5/2}\sqrt{T(1+V/R)}\right).
\tag{4}
\]
The absolute cuts fit this bound. In particular \(V\asymp R\asymp n^{1/2}\) is paid with a power relative to any fixed excess. More generally, under \(T\ge n^{5+\delta}\), one can take \(V\le n^\gamma\) for any fixed \(\gamma<(1+3\delta)/2\) by choosing \(R\asymp n^\rho\) with \(\rho<(1+\delta)/2\) and \(\gamma-\rho<\delta\). This is not a claim for approximate rank-one with arbitrary real coefficients or for a modular tube after taking the least representative of each record.

Finally, **a forecast based on a complete actual source \(E\)** may differ from a forecast based on the two full upper chords of both rows (the [earlier receiver](https://github.com/Su-long-ai/math/blob/824fcf25deb0146fa0798c8513853c59b85f9aa3/notes/support-upper-anchor-exact-labels-and-product-strips.md#2-an-exact-label-and-the-actual-number-of-labels-required)). Given \(E\) and one exact \(P\), its targets lie on \(jk-rs=P\), a genuine affine line, so cost \(O(Ln)\) by §1. Given \(E\) and one exact \(\lambda=a/b\) on the open chart, its targets lie on
\[
      [bj-a(j-r)] k=[br-a(j-r)] s .
\]
The coefficients cannot both vanish since their difference is \(b(j-r)\ne0\); if exactly one vanishes no nonzero-gap solution remains. Thus it too gives \(O(Ln)\) actual targets, all signs and \(\lambda=-1\) included. If two complete sources share the same prescribed \(C\), these bounds do not treat their forecasts as fixed across the rest of the population. A short \emph{list} of source-side forecasts is priced by its list length; it is not supplied by this lemma.

Neither the exact rank-one hypothesis, the approximate separated-additive box, nor the source-only short exact labels have been shown to occupy positive excess. The unrestricted scalar eighth moment remains open.
