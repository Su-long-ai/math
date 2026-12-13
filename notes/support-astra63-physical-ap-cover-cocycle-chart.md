# Physical bounded-defect cyclic lift from an AP cover

This is a conditional continuation of the saturated high-score graph line, not a general eighth-moment bound. The input is an exact physical lift after short-kernel coloring, not a map that preserves only congruences or rounded scores.

## 1. Short AP cover, and the physical defect set

Let \(G=\mathbb Z/N\) with \(N\) prime, and \(A\) a set of actual integers in a window of width \(<N/10\). Suppose \(|A|=\delta N,\ \delta>0\), and an integer lift \(\sigma:A\to\mathbb Z\) is Freiman-6 in the forward direction: two equal sums of six original integer inputs have equal sums of their lifts. Let \(Q\) be an integer, \(b(a)=\sigma(a)-Qa\), and \(B=A-A\), first as a set of integers and then projected to \(G\). The same exact Freiman identity holds for \(b\).

Take \(L=\lceil 8/\delta\rceil<N\); if the stated inequality fails the covering lemma below just uses \(P=G\), with no quantitative gain. For \(x,t\) uniform in \(G\), the \(L\) indicators \(1_A(x+jt)\), \(0\le j<L\), have mean \(\delta\) and are pairwise independent, since each \(j-i\ne0\) is invertible. Chebyshev gives \( \mathbb P_{x,t}(x+jt\notin A\ \forall j)\le 1/(L\delta)\). Some nonzero \(t\) gives \(|A+P|>N/2\), where \(P=\{jt:0\le j<L\}\); the event \(t=0\) can be discarded by increasing the constant for small \(N\). Therefore
\[
G=(A+P)-(A+P)=A-A+(P-P).
\]
The use of a *difference of two half-dense sets* saves one factor of \(\delta^{-1}\) compared with making \(A+P\) have complement of size below \(|A|\).

For each \(h\in G\) select a representation \(h=a_h-a'_h+c(h)t\), \(|c(h)|<L\), and define \(r(h)=b(a_h)-b(a'_h)\). Fix one \(a_0\in A\), and first prescribe the actual representation \(a-a_0+0t\) for each \(h=a-a_0\); these \(h\) are distinct modulo \(N\). With representatives \(-N/2<\widetilde h\le N/2\), the physical read \(Q\widetilde h+r(h)\) then contains every actual \(\sigma(a)-\sigma(a_0)\), with no wrap ambiguity.

Write \(d(x,y)=r(x)+r(y)-r(x+y)\). It is a signed \(3+3\) combination of actual \(b(a)\) over a coarse integer of absolute size \(<3N/10\). Its residue is \(j t\), where \(j=c(x+y)-c(x)-c(y)\) has \(|j|<3L\). Two such coarse integers with the same residue are equal; transposing terms gives a six-sum equality of actual inputs. Thus the physical \(d(x,y)\) is uniquely determined by the residue \(jt\); in particular \(K=|\{d(x,y)\}|\le 6L+1=O(\delta^{-1})\). This is not uniqueness of the original six labels.

The coloring input can be made without a spurious factor of \(\log N\) when the actual short kernel is small. Suppose all discrepancies to be removed are in a fixed finite set \(D_0\subset \mathbb Z\setminus\{0\}\), and \(k\) is the desired Freiman order. Choose \(\beta\in[0,1)\) with \(\|\beta d\|\ge 1/(10(1+|D_0|))\) for all \(d\in D_0\). The excluded arcs have total length \(<1\) by the integer measure-preserving map \(\beta\mapsto d\beta\). Color lifts by bins of fractional \(\beta\sigma(a)\) of width at most \(1/[100k(1+|D_0|)]\). Each color class has exact order \(k\) whenever same-coarse-order discrepancies lie in \(D_0\cup\{0\}\): the signed sum of \(2k\) phases in one bin cannot meet a forbidden arc. Take the largest color class, only \(O(k(1+|D_0|))\) loss.

## 2. Convex chart from the actual cocycle

The construction in this section works on any finite cyclic group \(G=\mathbb Z/N\); the preceding cover required prime \(N\). Set \(D=\{d(x,y)\}\), \(K=|D|\). Let \(e_d\) be the standard basis of \(\mathbb R^K\), and let \(W\) be the span of all integral relation vectors
\[
e_{d(x,y)}+e_{d(x+y,z)}-e_{d(x,y+z)}-e_{d(y,z)}.
\]
Let \(V=W^\perp\), \(P_V\) the orthogonal projection onto \(V\), and \(\Gamma=P_V\mathbb Z^K\), a full lattice in \(V\). The actual real linear read \(\lambda(e_d)=d\) kills \(W\) by the true cocycle identity; equivalently \(\lambda(P_Ve_d)=d\). Define
\[
u(x)=\frac1N\sum_{y\in G}P_Ve_{d(x,y)}.
\]
Then \(\lambda(u(x))=r(x)\) by translation invariance, and \(u(x)+u(y)-u(x+y)=P_Ve_{d(x,y)}\) by averaging the lifted cocycle over the last variable. In particular \(u(x)\) lies in the unit ball of \(V\), and \(u(x)\bmod\Gamma\) is a homomorphism. Put \(\alpha=u(1)\). The actual address points \((\widetilde x,u(x))\) lie in the single lattice
\[
\mathcal L=\{(h,v)\in\mathbb Z\times V:v-h\alpha\in\Gamma\}.
\]
Using an arbitrary rational grid of denominator \(N\) in every coordinate here would give a false volume cost.

Let \(s=\dim V\). The projection lattice has \((\det\Gamma)^{-1}=\det(W\cap\mathbb Z^K)\). For clarity, \(\Gamma^*=V\cap\mathbb Z^K\); the two orthogonal primitive sublattices of the ambient unimodular lattice have equal determinants (equivalently, primitive exterior generators correspond by Hodge star). The relation vectors have Euclidean norm at most \(4\). A maximum independent set of these spans a sublattice of \(W\cap\mathbb Z^K\), so Hadamard gives \((\det\Gamma)^{-1}\le4^K\). Next choose \(s\) independent projected basis vectors, each with norm \(\le1\). For any real coefficients in this basis, independently round them to the two adjacent integers with their original means. The squared error has mean at most \(s/4\); hence the covering radius of their sublattice, and therefore of \(\Gamma\), is at most \(\sqrt s/2\).

The disjoint Voronoi cells around points in a coset of \(\Gamma\) in the unit ball are contained in the ball of radius \(1+\sqrt s/2\). Its \(s\)-dimensional volume is \(e^{O(s)}\), using the usual unit-ball volume bound \((C/\sqrt s)^s\); \(s=0\) is trivial. Thus each such coset has \(e^{O(K)}\) points. The convex chart
\[
[-N/2,N/2]\times B_V(1)
\]
on \(\mathcal L\) has \(N e^{O(K)}\) addresses of rank at most \(K+1\), read by \((h,v)\mapsto Qh+\lambda(v)\). Crucially, this is integer on \(\mathcal L\), since \(\lambda(\Gamma)\subseteq\mathbb Z\) and \(\lambda(\alpha)=r(1)\in\mathbb Z\). The physical chart contains the translated original lifts, not just their congruence classes.

When \(N=M^{1+o(1)}=n^{2+o(1)}\) and post-color \(\delta^{-1}=o(\log M)\), this gives \(n^{2+o(1)}\) chart volume and rank \(o(\log M)\). Applied with the existing near-log-rank cubic occupancy estimate, such a chart cannot contain \(n^{1-o(1)}\) roots' values, even after a fixed actual translate. If the lifts are actual ordered-pair scores and cover a subpower fraction of the \(n^2\) original pairs, averaging fixes one actual score as that translate, leaving \(n^{1-o(1)}\) values. That mass condition is indispensable.

## 3. If the covering AP is also an internal AP: rank two

Suppose the same \(t\) can be chosen so that every \(jt\) for \(|j|\le3L\) lies in a fixed fold \(k(A-A)\), \(k\ge3\). Assume a stronger exact order \(2k+6\) lift and narrow \(A\) to width \(<N/(10k+20)\); the cover argument remains valid for this actual narrowed set. Then every residue in \(k(A-A)\) has a unique actual integer reading before lifting (its physical interval is short), and a unique residual lift \(\ell\) after comparing representations. The same holds when comparing the sum of two such representatives with a third: all integer addresses have magnitudes \(<3k\,\operatorname{width}(A)<N\) in the combined comparison, so equality modulo \(N\) is a genuine equality. Transposing terms and padding verifies the Freiman identity at the stated order.

Consequently \(\ell(jt)=j\ell(t)\) on the whole index interval, by repeated adjacent relations. The \(3+3\) defect expression is in this same \(k\)-fold, hence \(d(x,y)=\ell(t)[c(x+y)-c(x)-c(y)]\). The homomorphism \(r+\ell(t)c:G\to\mathbb Z\) is zero. All actual original lifts are therefore in a true rank-two chart \(Qh-\ell(t)c\) with \(O(NL)\) addresses, and \(\delta=n^{-o(1)}\) suffices. This is a *conditional common-direction lemma*: a long AP in one fold and a good covering AP with independent step are not interchangeable.

As a consistency check, if every nonzero normalized Fourier coefficient of \(1_A/\delta\) is bounded by \(\delta^\eta\) for a fixed \(\eta>0\), a fixed fold \(k(A-A)\) is the entire finite group: the total absolute nonzero Fourier contribution to the normalized \(2k\)-fold convolution is at most \(\delta^{(2k-2)\eta}\delta^{-1}\) by Parseval. This observation does not supply the requisite exact no-wrap lifting geometry: if \(A\) is confined to a window of width \(<N/(10k+20)\), its \(k\)-difference fold cannot be the whole group. In particular the two hypotheses cannot be mixed across independently rectified models.

## Status

The AP cover, the literal real cocycle lift, the chart cost, and the rank-two conditional implication are proved above. In the near-six application currently available, the exact post-color density can be merely \(n^{-o(1)}\), so the general \(e^{O(\delta^{-1})}\) cost is not subpower. The AP index table does not fix this by itself: higher-order Freiman constraints on that table cost proportionally higher exact order on \(A\); treating all arithmetic relations between indices as automatically preserved is unjustified. Likewise the residual need not be monotone just because the full physical score has a dominating coarse slope. A next physical test is whether genuine cubic saturation forces the same covering direction to be internal in a fixed fold, or forces a bounded-complexity substitute for its defect set. Nothing here claims the arbitrary sparse eighth-moment estimate.
