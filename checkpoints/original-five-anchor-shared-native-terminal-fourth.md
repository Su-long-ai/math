# An entire five-anchor population shares a lossless six-modulus Fourier grid

This is a reverse estimate on the **moving true root**, not on the integer lag kept fixed in its column. It explains both a useful conditional fourth-moment saving and which physical observable has to change before attempting to use that saving against the earlier compulsory lag signal.

Let \(A\subset[-M,M]\), \(f\) a fixed integral cubic, \(n=|A|\), \(L=M^{o(1)}\), and suppose the unaltered scalar eighth moment \(T\ge n^{5+\delta}\), with polynomial ambient height. Fix five physical slots, three positive and two negative, put \(v_i=\pm f(x_i)\) in their original orientations, and \(k=\sum_{i=1}^5v_i\). The three remaining slots are \(b,u,v\) with
\[
                   f(u)+f(v)-f(b)=k .
\]
There are at most \(n^5\) labeled columns. In a column put \(P_b=\#\{(u,v)\in A^2:f(u)+f(v)=k+f(b)\}\), zeroing just the globally payable centered exceptional binary level. Thus \(P_b\le L\). The entire residual population \(m=\sum_b P_b\) is counted, not a Fourier-selected subset. All columns with \(m<n^{\delta-\epsilon}\) cost \(n^{5+\delta-\epsilon}\) in total. In particular typical excess sees many *different* genuine free roots in this very same column.

**The six common, physical congruences.** Let \(\tau_i=k-v_i\), \(i=1,2,3,4\), and \(d_{12}=v_1+v_2,\ d_{34}=v_3+v_4\). These are four actual four-slot cuts (the signs need not be \(2+2\)) and two actual binary subexpressions, not six \(2+2\) cuts. Use partners \(1\leftrightarrow2,\ 3\leftrightarrow4\) and the directed cross cycle \(1\to3\to2\to4\to1\). For each \(\tau_i\) set
\[
 D_i=(v_i-v_{\rm partner})(v_i-v_{\rm cross})(v_i+v_{\rm partner}).
\]
On \(\tau_i\) this certificate reads \(i\) outside and two roots inside the signed cut. For the binary lags set
\[
 D_{12}=d_{34}(v_3+v_5)(v_4+v_5),\quad
 D_{34}=d_{12}(v_1+v_5)(v_2+v_5);
\]
each reads only its three *external* anchors. For each of the six names \(t\) take the full prime support \(q_t=\prod_{p\mid |t|,\ p\nmid D_t}p\).

Here and below remove exact zero factors. A specified zero signed pair has \(O_f(n)\) actual representations, multiplied by at most \(T_6\) completions, and costs \(Ln^5\); all exceptional centered binary pairs are paid the same way. A zero signed four-root lag costs \(T_4^2\ll L n^4\) (any sign pattern is bounded by the ordinary fourth moment). These are fixed finite unions.

The [full-support supplier](original-single-native-full-prime-support-supplier.md) extends verbatim to any signs on the two quartets: once at most two roots on each side are observed, one prescribes the two remaining actual binary values by fixing any further roots needed; all exceptional binary channels were paid separately. For a binary lag \(d\), fixing its three external roots and one menu name leaves \(L\) possible signed \(d\)'s by the same bounded-support Rankin argument. Each \(d\) has \(L\) pairs; of the remaining three true roots choose one and invert the other two. This costs \(Ln^4J\) across all five-anchor original records when \(J\) names are offered, apart from the reusable \(Ln^5\) exceptional stock. Thus at \(B=n^{1+\delta-\epsilon}\) all six \(q_t>B\) hold after a power-small global deletion. These are properties of the five anchors only. Once a column has them its *entire* bounded \(P_b\) remains available.

They are pairwise coprime. Differences of two \(\tau\)'s are covered by the two partner edges and the four cross edges. The matched \(d\) is explicitly excluded from its partners' \(\tau\) moduli. For example \(\tau_3-d_{12}=v_4+v_5,\ \tau_4-d_{12}=v_3+v_5\) are in \(D_{12}\); the other direction is symmetric. The two binary moduli are coprime by the factors \(d_{34},d_{12}\). In particular the product \(Q\) exceeds \(B^6\), hence exceeds any fixed constant times \(M^3\) at \(M\asymp n^2\) for every fixed \(\delta>0\) and \(0<\epsilon<\delta\). No large ordinary prime is implied.

**An opposing, exact fourth-moment estimate.** For any complex weights \(|w_b|\le P_b\), fixed before the frequency, write \(G(\theta)=\sum_b w_b e(f(b)\theta)\), \(S_2=\sum_b|w_b|^2\ll Lm\). Sampling the six character components independently and summing their angles is uniform on \(Q^{-1}\mathbb Z/\mathbb Z\). For every fixed \(h\), as soon as \(Q>2h\max_{b\in A}|f(b)|\), its full \(2h\)-th moment **equals** the exact integer frequency moment: modular orthogonality is not losing integers to congruence here. In particular
\[
 \frac1Q\sum_{a\bmod Q}|G(a/Q)|^2\ll_f S_2,\qquad
 \frac1Q\sum_{a\bmod Q}|G(a/Q)|^4\ll L S_2^2.
\]
For the second use the bounded cubic root multiplicity. For the fourth, each nonexceptional exact binary score has \(L\) representations, so Cauchy and summation give \(L S_2^2\). At the one exceptional center the weighted pair sum is \(\ll_f S_2\): each fixed raw root has at most three partners even there, and Cauchy on the bounded-degree graph suffices. Thus no deletion from the fourth moment of the *moving* root is needed. Restricting the sixfold sum to any prescribed high-order mask keeps the upper after normalization by the full grid size; e.g. orders \(>\lambda q_t\), \(\lambda=n^{-\eta}\), have relative density \(1-O(L\lambda)\). The fourth moment normalized by \(m^4\) is therefore \(O(L/m^2)\), a true power saving on the same full five-anchor stocks. The same argument applies with either of the other moving roots as projection using the corresponding genuine binary representation after exceptional removal.

**Scope.** This bounds the frequency of a large *terminal-root* sum, not every predetermined or spectrally selected angle, and not the number \(m\) itself. All three marginal phases may disperse even while the three-body phase \(f(u)+f(v)-f(b)=k\) is perfectly aligned on every record. The [six-four-slot exact-point obstruction](original-six-native-shifts-exact-point-barrier.md) concerned another conditioning (four fixed roots, varying binary score); it must not be identified with this five-root shared bank. No global eighth-moment upper follows without a lower/upper on the same correlated observable.
