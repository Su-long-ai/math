# Genuine shifted-scorer modes of arbitrarily growing order on the paid regular source

This supplements the [true all-amplitude supplier above one-third excess](support-shifted-clone-moment-double-mode-supplier.md). In that range, the same auxiliary-\(q\) phase can avoid any small prescribed set of multiplicative characters, not only those of bounded order. This is an actual positive-source thinning with its cost paid by the strict exponent margin; it is not an assumption on uniform label weights or on high-order characters modulo the distinct old \(p\).

Pick the old \(p\)-exponent \(\beta\), q-scale \(Q_0=n^\sigma\) as before, and \(\epsilon>0\) sufficiently small that
\[
 \begin{split}
 2\sigma+8\epsilon\sigma&<1+\delta,\\
 8\epsilon\sigma&<\delta,\\
 \sigma(1-8\epsilon)&>1-\delta,\\
 \sigma(1+8\epsilon)&<\delta+\beta .
 \end{split}                                                    \tag{1}
\]
These hold by the strict gaps in the original choice. In the actual q sign palette for each residue pair \(\{a,-a\}\), select a sign as before, but also keep that pair independently with probability \(\theta_q=q^{-\epsilon}\). A row's four nonzero signed residue classes are distinct on the old q mask. Each genuine row therefore survives with probability exactly \((\theta_q/2)^4\), uniformly in its original weight. Applying the same Cauchy/Jensen proof over the actual bank preserves
\[
                            n^{5+\delta-o(1)}Q_0^{-1-8\epsilon}
                                                                    \tag{2}
\]
cap-rescaled positive pair mass. We have not scaled up any survivor. Conditions (1) pay the original exact equal-curvature cost \(\mathcal L Q_0 n^4\), the three terms in the clone bound \(\mathcal L(Q_0n^4+n^5/Q_0+n^6/Q_0^2)\), and the old live-horizontal cap \(\mathcal L n^{5-\beta}\). Both the original \((p,t)\) and each old vertex pad are unchanged.

## Uniform true phase support in a single frozen palette

Fix a field cell \((q,t,m,\Lambda,h)\) in the notation of the shifted source. Its geometric shell of **actual raw residue candidates** consists of at most two values \(\tau=j+r\), at most \(q\) choices for \(j\), and at most 16 midpoint square choices for the pair of rows. Thus there are \(O(q)\) raw ordered configurations before the palette. Keep only the fully raw-private candidates (all eight nonzero signed pairs of residues distinct), which is part of the original regular graph condition. Such a candidate survives the new palette with probability \((\theta_q/2)^8\).

The raw sign coins are not independent across candidates, but the dependence degree is bounded. Fix one raw sign pair and one of the eight named slots containing its residue. Given that actual raw residue in that slot, the other endpoint of its own chord solves a polynomial of degree three, with leading coefficient \(+1\) or \(-1\): the actual equation is either
\[
 f(u)-f(v)=\Lambda((u-v)-a)^2,\quad\text{or}\quad
 f(u)-f(v)=\Lambda((u-v)+m-a)^2-t .
\]
Thus there are \(O(1)\) values of its true gap and hence \(O(1)\) of \(j\) (or of \(r\) on the recipient), and then \(O(1)\) choices of the other gap and all four midpoint square roots. The same holds for the other sign or slot. Consequently each raw sign pair affects only \(O(1)\) candidates at this fixed field cell. Color their bounded-degree dependency graph with \(O(1)\) colors; within each color the survival indicators are independent. An elementary Bernoulli Chernoff bound then shows
\[
   \#\{\text{surviving raw candidates at }(q,t,m,\Lambda,h)\}
                  \ll q^{1-8\epsilon}
\]
outside probability \(O(\exp(-c q^{1-8\epsilon}))\), with absolute constants for fixed degrees. This holds simultaneously for every such field cell by a polynomial-size union bound. In particular the actual supported \(V\)-values at each \(h\) number at most \(Cq^{1-8\epsilon}\), irrespective of their real positive weights. This argument does not complete an upper to a dense field measure: completion only upper bounds the **possible raw labels** before their independent actual palette filter.

The total positive squared mass is polynomially bounded in \(n\) (original actual vertices and prime banks), so restricting the expectation giving (2) to this simultaneous good palette event changes it by an exponentially small quantity. Freeze one realization with both asserted properties. It is important that the support estimate and the old weighted lower are achieved by **the same** choice of actual signs, not separate favorable masks.

## Avoiding growing-order exceptions without choosing a mode in advance

Let \(\mathcal E_q\) be any set of at most \(q^\gamma\) multiplicative characters with fixed \(0<\gamma<8\epsilon\), even chosen after seeing the good palette (but a common set within the actual bin). For a fixed \(h\), a weight vector on at most \(s=Cq^{1-8\epsilon}\) literal \(V\)-labels loses at most
\[
                       |\mathcal E_q|\,s/(q-1)=o(1)
\]
of its squared norm when projected onto those character coordinates, by Cauchy and multiplicative orthogonality. One can simultaneously exclude any set \(\mathcal X_q\) of at most \(q^{1/2-\eta}\) additive frequencies, for fixed \(\eta>0\), for example a set containing zero. Indeed after the first projection the support in \(h\) still lies in the translate \(S=c+\Lambda(\mathbb F_q)^2\) given by the true quadratic gap formula. The Gram matrix of additive characters restricted to \(S\), with rows indexed by \(\mathcal X_q\), has diagonal entry \((q+1)/(2q)\), and off-diagonal absolute entries at most \((\sqrt q+1)/(2q)\) by the quadratic Gauss sum. Thus the projection onto \(\mathcal X_q\) from a vector supported on \(S\) loses at most \(1/2+O(|\mathcal X_q|/\sqrt q)<3/4\) of its squared norm, uniformly even if the forbidden modes were selected after the palette. Apply this to every multiplicative coordinate, or equivalently use the commuting pair of product Fourier projections. On each such actual bin of retained regular mass \(W\), additive–Mellin Parseval gives
\[
   {\mathbb E}_{\xi,\chi}
   {\bf1}_{\xi\notin\mathcal X_q,\ \chi\notin\mathcal E_q}
    \left|\sum w(E,F)e_q(\xi \mathfrak H_{\rm hor}(E,F))
                             \chi(V(E,F))\right|^2
                   \gg W^2/q^{2-8\epsilon}.
\]
In particular some such actual common mode has amplitude \(\gg W/q^{1-4\epsilon}\). There are in fact \(\gg q^{8\epsilon}\) such mode pairs at a fixed small multiple of this amplitude threshold, because each coefficient is at most \(W\). Since a cyclic group has at most \(q^{\gamma'+o(1)}\) characters of order at most \(q^{\gamma'}\), for any fixed \(\gamma'<8\epsilon\) we can insist on \({\rm ord}(\chi)>q^{\gamma'}\) by taking a slightly larger \(\gamma<8\epsilon\). These two forbidden-set assertions also give a matching of \(\gg \min(q^\gamma,q^{1/2-\eta})\) high modes having distinct additive frequencies and distinct multiplicative characters (greedily forbid both coordinates already used, and include zero and the small-order exceptional set in their respective budgets).

The clone/pruning inequality (1) also still guarantees actual bins with many distinct gaps and an actual regular distinct-gap rectangle. On any such rectangle a \(\xi\ne0\) phase is genuinely not a row-column gauge, by its nonzero q-th root alternating phase, which no multiplicative \((q-1)\)-st root can cancel. This supplies high-order doubly nonprincipal **physical small-\(q\)** carrier mass in the already proven excess range only. It does not repair the smaller-\(\delta\) clone branch or establish a character correspondence with the different old prime.
