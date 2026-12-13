# Four short labels using the raw native middle edge

**Signed supply and a physical decoder; the unrestricted fifth bound remains open.** This shortens the [six-label guarded paths](support-astra63-guarded-paths-original-native-phase-lag.md): the same original native prime serves as the middle raw mark in both books. Each book needs only two independent outer labels. Neither all four short labels nor a subpower source-only menu is presently supplied.

Let \(A\), the injective fixed integral cubic \(f\), and \(T,T_6,H,\lambda,C_4\) be as in the six-label note. Assume \(T\ge n^{5+\delta}\) at polynomial height. Use a native dyad \(\ell\asymp Q\) and a disjoint auxiliary bank \(p\asymp P\) of positive relative density, \(\#\mathcal P=P^{1-o(1)}\), satisfying
\[
 P,Q\le\lambda n^{-\kappa},\qquad PQ\ge n^{1+\xi}
\]
for fixed positive \(\kappa,\xi\). For example take both scales \(\asymp\lambda n^{-\eta}\) with \(0<2\eta<\delta\), using disjoint fixed relative intervals. Fix \(L_0=n^{o(1)}\). We show that for typical \(\ell\) there is a nonnegative subpower clipping coefficient at every nonzero true \(v\in\ell\mathbb Z\), fixed before the real \(d\), giving signed weighted mass \(\gg H(d)/\ell\) on proper original octets whenever \(H(d)\ge T/L_0\). Each of two alternating raw paths uses one known middle prime \(\ell\) and two short outer prime labels. The average weight per unlabelled proper octet is at most \(Q^2 n^{o(1)}\); there are in particular \(\gg H(d)/(Q^3 n^{o(1)})\) distinct proper original octets. Here and below subpowers may change from line to line.

## 1. Trim native classes and guard the outer blocks

Choose \(0<\varepsilon<\min(\xi,\delta)\). For a given \(\ell\), discard actual roots with more than \(n^{1+\varepsilon}/Q\) other roots in either their raw or their score residue class modulo \(\ell\). For each fixed root, the raw and score differences to any other root are nonzero integers and each has subpower divisor multiplicity. Thus the proportion of old primes where that root is discarded is at most \(n^{-\varepsilon+o(1)}\). Expand the discarded alphabet's unsigned eighth moment; requiring just one of the eight roots to be discarded upper bounds the average by \(T n^{-\varepsilon+o(1)}\). Markov and Hölder imply that after this deletion \(H(d)\) changes by \(o(T/L_0)\), uniformly in the genuine real \(d\), for typical \(\ell\). Denote the retained alphabet by \(A_\ell\).

Split each outer raw \(p\)-class in the original \(A\) into fixed blocks of size at most \(\lceil n/p\rceil\), whose labels retain the raw residue. Let \(J_x(p)\) on \(A_\ell\) approve the outer block of \(x\) only if **both** pairs of labels
\[
 (\text{outer }p\text{-block},\ x\bmod\ell),\qquad
 (\text{outer }p\text{-block},\ f(x)\bmod\ell)
\]
uniquely identify \(x\) within \(A_\ell\). There are at most \(O(n^{1+\varepsilon}/Q)\) native rivals for either label. For each, the true nonzero raw gap is divisible by every conflicting outer \(p\). Thus for each retained root
\(\mathbb E_p(1-J_x(p))\ll n^{1+\varepsilon+o(1)}/(PQ)\), which is power-small.

## 2. A positive launch with a fixed-native middle label

Use outer class feature vector \(a_x\) with entry \(\sqrt{p/|\mathcal P|}\,J_x(p)\) at the true outer block. Use matrix \(B_x\) from native raw \(\ell\)-features to outer features, with entry \(\sqrt{p\ell/|\mathcal P|}\,J_x(p)\) between the two true classes. Put \(A_\theta=\sum_{x\in A_\ell} e(\theta f(x))a_x\), \(B_\theta=\sum_{x\in A_\ell} e(\theta f(x))B_x\) and
\[
 C_\theta=B_\theta^* A_\theta-\sum_{x\in A_\ell}B_x^*a_x.
\]
Testing against the unit constant \(1/\sqrt\ell\) on native classes gives exactly
\[
 X(\theta)=\sum_{a\ne b\in A_\ell}e(\theta(f(a)-f(b)))
             \mathbb E_p p\,J_a(p)J_b(p){\bf1}_{a,b\text{ in same }p\text{-block}}.
\]
This time there is no guard defect: the same \(J\) is used on both outer feature factors. Hence \(\|C_\theta\|^2\ge X(\theta)^2\). With \(E(\theta)=\sum_b\|\sum_{a\ne b} e(\theta f(a))B_b^*a_a\|^2\), the genuine off-edge path polynomial is \(\mathcal C=\|C\|^2-E\). Expansion already excludes both outer equalities in \(\|C\|^2\), and \(E\) removes precisely the middle equality. Its nonnegative Fourier coefficient \(c_v\) sums the genuine paths \(a^+-b^--c^+-d^-\) at integer \(v\), each weighted by \(\ell\) for its actual \(b\equiv c\bmod\ell\) and the independent weighted averages on the two outer edges. In particular \(c_v\ll Q n^{o(1)}C_4(v)\).

There are at most \(2p\) outer block labels, and each retained root is kept for \(1-o(1)\) of the outer bank with fixed power. Block Cauchy and bank Jensen give \(X\ge |F_b|^2/2-O(Pn)\), with \(F_b\) assigning weight \(\mathbb E_pJ_x(p)\) to each \(x\in A_\ell\). The \(L^8\) norm of this extra coefficient change is at most its maximum coefficient loss times \(T^{1/8}\), by positive expansion. Consequently the same real \(H(d)\) is preserved up to \(o(T/L_0)\). For the launch let \(H_{\rm mix}(d)=\int |F_b(\theta)|^4G(\theta+d)\), which differs from \(H(d)\) by \(o(T/L_0)\). Define the high set by \(|F_b(\theta)|^2\ge b\), where \(b^2=H_{\rm mix}(d)/(4\int G)\). Its complement costs at most \(H_{\rm mix}(d)/4\), and \(b\ge n\lambda/n^{o(1)}\gg Pn\).

For \(a\ne b\), the vector \(B_b^*a_a\) has one native component bounded by \(n^{o(1)}\sqrt\ell\), since the outer average is supported on divisors of the nonzero actual \(a-b\). Thus \(E(0)\) in Fourier notation is at most \(Q n^{2+o(1)}\), and the nonzero Fourier coefficient is at most \(Qn^{1+o(1)} r(v)\), where \(r(v)\) counts literal nonzero-score cubic chords. Pair \(\mathcal C\) with the nonnegative native average \(\ell^{-1}\sum_{j\bmod\ell}G(\theta+d+j/\ell)\), where \(G=|F|^4\) on the original untrimmed \(A\). Keeping the \(j=0\) part on the genuine high set launches \(\gg H(d)/\ell\) from the \(X^2\) term. The absolute error on typical native primes is
\[
        n^{o(1)}(Qn^4+nT_6).
\]
The first term is the center; the second uses the genuine nonzero \(v\)-divisor average to pay \(1/Q\) on the coefficient bound multiplied by \(C_4(v)\). All error upper bounds compare to the untrimmed alphabet, so the native-dependent guard and trim do not affect the divisor argument. The error is power-small by \(Q\ll\lambda n^{-\kappa}\) and \(T_6\le(\int G\cdot T)^{1/2}\). Remove the \(v=0\) main term at the same \(Qn^{4+o(1)}\) cost.

## 3. Properness must be removed in two different ways

First remove *within-book* repeated roots from \(c_v\), before clipping against \(C_4(v)\). A repeated-root ordinary octet costs \(O(nT_6)\) in the unmarked ledger (same-sign duplicates are bounded by \(|F(2\theta)|\le n\)). In this hybrid there is only one factor \(\ell\) from the native middle edge; the average on nonzero true \(v\) cancels that factor. Outer weighted averages individually cost only a subpower on true nonzero gaps. Thus the within-book repeated-root deletion costs \(n^{1+o(1)} T_6=o(H(d)/Q)\) for typical \(\ell\), uniformly in \(d\). Write \(c_v^\circ\) for the resulting coefficient with four distinct literal roots in its path, and \(b_v=C_4(v)\).

Now set \(a_v=\min(K,b_v/c_v^\circ)\) in occupied bins, zero otherwise. The exact clip loss per bin is at most \(b_v^2/(4K)\); the typical nonzero native-bin sum of \(b_v^2\) is \(Tn^{o(1)}/Q\). Choose \(K=n^{o(1)}\) before the real \(d\) so that
\[
       \Re\sum_{\substack{v\ne0\\\ell\mid v}}
                      a_v(c_v^\circ)^2e(-dv)\gg H(d)/\ell .
\]
This pairs two actual four-distinct-root paths; it does not yet exclude a shared vertex between books.

To remove such cross-book repetitions **do not pay two factors \(\ell\) by a single divisor average**. For a path at \(\ell\mid v\), the middle raw equality implies the actual outer score equality \(f(a)\equiv f(d)\bmod\ell\). Thus the slots form the two disjoint native matched pairs \((a,d)\) in score, \((b,c)\) in raw, each with opposite signs. Fix any vertex \(x\) at any one slot and fix true \(v\). Its native mate has \(O(n^{1+\varepsilon}/Q)\) choices by the trim. Afterwards the remaining two actual roots give a prescribed true *difference* of scores; it is nonzero because this book is already proper and \(f\) injective. Hence there are only \(n^{o(1)}\) possible pairs by the cubic chord divisor bound. The weighted prescribed-vertex marginal satisfies
\[
        c_{v,x,i}^\circ\ll n^{1+\varepsilon+o(1)}.
\]
For positions \(i,j\) in the two books the shared-root weight, uniformly in the signed phase, is then at most
\[
 \sum_{\substack{v\ne0\\\ell\mid v}}a_v\sum_x c_{v,x,i}^\circ c_{v,x,j}^\circ
 \ll n^{1+\varepsilon+o(1)}
          \sum_{\substack{v\ne0\\\ell\mid v}} a_v c_v^\circ
 \le n^{1+\varepsilon+o(1)}
          \sum_{\substack{v\ne0\\\ell\mid v}} C_4(v)
 \ll n^{5+\varepsilon+o(1)}/Q .
\]
The last estimate again uses the genuine nonzero \(v\)-divisor average over native primes. Its ratio to \(T/Q\) is power-small since \(\varepsilon<\delta\). This proves the full proper lower, without converting the genuine real displacement into a modular surrogate.

## 4. Reading all targets with four short prime labels

With source vertices \(a,c\) in the first book, the first outer mark gives the true \(p_1\)-block of \(b\) from \(a\), and the known native \(\ell\) gives \(b\bmod\ell=c\bmod\ell\). Its raw native guard identifies the actual \(b\) uniquely. The third path edge gives the true \(p_2\)-block of \(d\) from \(c\), while the native phase condition gives \(f(d)\equiv f(a)\bmod\ell\). The score native guard identifies \(d\) uniquely. Reverse and alternate signs at the other book, with the same construction and two further short labels. All identities use true integer score lags with the original phase \(e(-dv)\).

Only the short labels in the average are independent choices. The same native prime is used in both middle edges and to balance both scores. The proof does not fix the four outer labels independently of the data, nor show that a short label menu captures a substantial fraction of the original, unweighted excess.

The [same exact fixture program](../experiments/original_native_phase_guarded_paths.py) also runs the fixed-native-middle construction, testing the two native labels at both interior and exterior reads, exact feature subtraction, and a proper pair of true paths. The fixture does not test an asymptotic excess.
