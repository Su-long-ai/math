# Uniform AP receivers do not by themselves give a bounded-rank spectral core

**Unrestricted cubic eighth moment OPEN.** This note separates two things. First, an auxiliary integer example survives the new spectral AP concentration price, substantially stronger than the earlier [fixed-base no-carry example](https://github.com/Su-long-ai/math/blob/aec59c882016f95dfc1dedd7ba61e5a5313162a5/notes/fixed-fold-unbounded-rank-integer-obstruction.md). It is **not** a cubic score alphabet. Second, on true cubic inputs there is an independent same-angle dilate receiver at an actually score-isolated prime. It does not give a positive return at that prime.

## 1. Critical-scale integer obstruction with uniformly thin AP and GAP intersections

Let \(k\to\infty\), choose an odd prime \(q\asymp\exp(\sqrt{k})\) (Bertrand suffices), put \(n=q^k\), \(d=2k\), and express \(\mathbb F_{q^k}\) in a fixed \(\mathbb F_q\)-basis. Take the graph \(\Gamma=\{(x,x^2)\}\) and use its integer digit representatives in \([0,q-1]^d\). For a freely chosen integer stride vector \(w=(w_i)_{1\le i\le d}\), put
\[
 \Phi(v)=\sum_i w_i v_i,\qquad B=1+\Phi(\Gamma),\qquad
     R=\left\lfloor n^6/(10dq)\right\rfloor,\quad w_i\in[1,R].
\]
Thus all \(B\) are positive and of critical score height \(O(n^6)\). The strides need not have any common-base structure and can all be of comparable size. Choose them independently uniformly from \([\lceil R/2\rceil,R]\); the constants below absorb that change.

With probability \(1-o(1)\) the lift is injective throughout the integer digit boxes needed for signed sums of \((\log n)^C\) graph elements, for each fixed \(C\). Indeed for any fixed nonzero putative difference of coefficient vectors in that box, expose all but one stride with nonzero coefficient. At most one value of the remaining stride cancels it. The number of difference vectors tested is \((q(\log n)^{O_C(1)})^{2k}=n^{2+o(1)}\ll R\). This is a finite union bound for any stipulated \(C\), or for a slowly growing range by choosing \(q\) as above. In particular every nonzero ordered difference in \(B\) has multiplicity one: reducing the digit difference of \(\Gamma\) modulo \(q\) gives \((x-y,x^2-y^2)\), whose nonzero first coordinate reads \(x+y\), hence the two actual points.

### A quantitative price for an arbitrary AP

There are stride vectors simultaneously as above for which, for **every** AP \(I=a+s[1,H]\), \(s\ne0\),
\[
       \#\big((B-B)\cap I\big)
         \ll n^{o(1)}\left(1+\frac{H_{\rm phys}}{n^4}\right),
 \qquad H_{\rm phys}=\min(H,\,1+\lfloor 2n^6/|s|\rfloor).       \tag{1}
\]
The proof is useful because it does not ask that the AP step be related to \(q\), and it has no implicit bound on its potentially huge starting point. Let \(\mathcal D=\Gamma-\Gamma\subset[-q+1,q-1]^d\), before encoding. For a fixed mask of at most \(H_{\rm phys}\) possible integer outputs and any \(j\) linearly independent **actual digit vectors**, some \(j\times j\) stride minor is invertible over \(\mathbb Q\). After exposing the other strides, a tuple of target values fixes the remaining \(j\) strides uniquely, if it has integral lifts. Thus the chance of all those hits is at most \((2H_{\rm phys}/R)^j\). On the other hand, a \(j-1\) dimensional rational subspace contains at most \((2q)^{j-1}\) possible digit vectors by injective coordinate projection. If a mask has at least \(m\ge 2(2q)^j\) hits, it has at least \((m/2)^j\) independent ordered \(j\)-tuples. Taking expectations gives
\[
       \Pr(\#\text{hits}\ge m)
             \le \left[\frac{4(2q)^{2k}H_{\rm phys}}{mR}\right]^j .
\]
Take \(\varepsilon_k=k^{-1/4}\), \(j\) an integer between \(100/\varepsilon_k\) and \(101/\varepsilon_k\), and \(m\) the ceiling of \(n^{\varepsilon_k}[1+(2q)^{2k}H_{\rm phys}/R]\). Then \(m\ge2(2q)^j\) for large \(k\). After clipping to the height interval, APs of two or more terms there have at most \(O(n^{18})\) choices of first term, step and length; other APs are instantaneous. The probability bound permits their simultaneous union. Since \((2q)^{2k}/R=n^{-4+o(1)}\), this proves (1). These estimates include the zero difference at most once.

In particular the same family of strides has, for **every integer** \(1\le m\le n^2\) and residue \(a\),
\[
              \#\{u\in B-B:u\equiv a\bmod m\}\ll n^{2+o(1)}/m .       \tag{2}
\]
This actually precludes structure inferred from a single prime-power low-digit tree, not just a short AP. If the selected probability on \(B-B\) is almost uniform on \(n^{2-o(1)}\) of these differences, any set of \(m^{1-\eta}\) residues at \(m=n^{c+o(1)}\), \(0<c\le2\), captures only \(n^{-c\eta+o(1)}\) mass. The same cardinality obstruction holds for any mixed CRT prefix with that modulus and number of classes. It does not show that an actual cubic alphabet can have this behaviour.

For fixed \(s_0,C_0\), the argument also works with every supplied rank-\(s_0\) integer GAP \(I\) of volume \(H\le n^{C_0}\), with \(H_{\rm phys}\) replaced by \(H\). To justify the union when its steps are unbounded, select one admissible index for each actual hit. An affine basis of the selected indices has size at most \(s_0+1\); its chosen target values are actual integers of magnitude \(O(n^6)\). These data uniquely determine the values of the affine evaluation map on their span. The index-side lengths are at most \(H\). For fixed \(s_0,C_0\) these data range over only \(n^{O_{s_0,C_0}(1)}\) lists, each supplying at most \(H\) possible integers. A larger constant in \(j\) permits this union, or a slowly increasing such constant handles every fixed \(s_0,C_0\) in the sequence. This argument works on nonproper supplied sections. In particular GAPs of volume \(n^{2+c}\) for fixed \(c<2\) can each meet at most \(n^{o(1)}\) true differences. No \(n^{o(1)}\)-sized family of them carries a significant fraction of the near-full-size layer below.

### The model has actual top-angle mass, not just abstract energy

Use the true Fourier sum \(F_B(\theta)=\sum_{b\in B} e(b\theta)\). If every \(\|w_i\theta\|\le u=c/(dq)\) with small absolute \(c\), then \(|F_B(\theta)|\ge (9/10)n\) by the actual digits. The Bohr event has measure \(\ge u^d=n^{-2-o(1)}\): take the triangular bump \(\phi= u^{-1}\mathbf1_{[-u/2,u/2]}*\mathbf1_{[-u/2,u/2]}\) on the circle. It is at most one, supported on the desired arc, and all its Fourier coefficients are nonnegative and absolutely summable. Thus \(\int\prod_i\phi(w_i\theta)\) is at least the all-zero contribution \(u^d\). This argument works for the random comparable strides, not just geometric base vectors.

The actual top band \(\Omega=\{n/2\le|F_B|<n\}\) removes only finitely many exact maximizers (the polynomial is nonconstant), so has eighth mass \(T_B\ge n^{6-o(1)}\). The Sidon bound gives \(T\le Ln^6\). Positive dyadic layer selection on this **actual** band's signed means gives a layer \(\tau\le c_u\le2\tau,\ u\ne0\), with weighted first sum \(W\ge n^{2-o(1)}\). Its size is \(n^{2-o(1)}\), \(\tau\ge n^{-o(1)}\), and the normalized original \(P(u)=c_u/W\) is comparable with uniform on that layer. Every fixed (indeed every fixed polylogarithmic) signed fold of its support has size at most \(n^{2+o(1)}\), since it has literal digit representatives in a box of side \(O(jq)\). The effective sizes of the walks are between \(n^{2-o(1)}\) and \(n^{2+o(1)}\), by the initial maximum atom and by support size. Heavy layers of size \(n^{2+o(1)}\) have \(E_+(X)\ge n^{6-o(1)}\) by Cauchy and the same digit sumset bound. Thus this model has all the intermediate high-energy consequences of the current flattening discussion.


For any fixed \(0\le\gamma<1\) the ratio-maximizing extraction required by the physical walk can also be imposed on this abstract example. Maximize \(T_8(B')/|B'|^{5+\gamma}\) over nonempty actual subsets of \(B\). The inherited Sidon bound is \(T_8(B')\ll |B'|^6\), whereas the full example attains \(n^{6-o(1)}\). Thus the maximizing \(B'\) has \(|B'|\ge n^{1-o(1)}\). All AP, congruence, GAP and fold-support statements above are inherited with the same exponents in \(|B'|\). Any of its actual dominant eighth dyads has amplitude \(V\ge |B'|^{1-o(1)}\), by the actual fourth bound, and hence again selects a positive L1 chord layer of near-quadratic size. The plateau therefore does not rely on using a band from the wrong ratio-extremal alphabet. It still gives no true cubic lift.

For this same measured probability, (1) gives \(P(I)\ll n^{o(1)}(n^{-2}+H_{\rm phys}/n^6)\); in particular it satisfies the AP upper \(L(H^{1/3}n^4/T)^{1/4}\) in the critical range. Even a multiplicative step improvement by \(|s|^{-1/6}\) is compatible with this example for \(|s|\le n^6\) and \(H\ge1\), allowing the ordinary single-hit term: \(H_{\rm phys}/n^6\le n^{-1/2}H^{1/12}|s|^{-1/6}\) up to an absolute constant, by splitting at \(H=n^6/|s|\). The best new physical premise is therefore not merely “all APs obey their expected numerical cap.” The abstract example cannot be imported as actual cubic data. In particular neither the raw additive coordinates, the depressed cubic Taylor relation, nor the real prime-prefix receiver is reproduced by replacing the integer values by \(\Phi(v)\).

## 2. A same-angle dilate receiver for actual cubic roots

Let \(P\) be the actual measured positive chord law on a true polynomial alphabet as in the main branch, with \(m=\sum_D r_d\), \(P(u)\asymp_L r_u/m\). Pick an actual prime \(p\) at which the true integer scores of the retained alphabet are injective. No completed field population is used. Write \(R(t)=\sum_uP(u)P(u-t)\); the ordinary same-angle positive energy is exactly
\[
 \int |\widehat P(\theta)|^2|\widehat P(p\theta)|^2\,d\theta
           =R(0)^2+\sum_{t\ne0}R(pt)R(t)
           \le R(0)^2+\frac{L n^5}{m^4}.                      \tag{3}
\]
To price the nonzero term, a true realization of \(pt\) is the difference of two actual directed chord scores. Three physical roots read the fourth from score isolation modulo the assigned \(p\); no freely chosen representative is used. This fixes the exact integer \(pt\), hence \(t\). The opposite realization has at most \(Ln^2\) choices: read one actual chord, then the final nonzero binary score. All four legs in \(D\) were nonzero from the outset. Normalize by \(m^4\). This argument pays arbitrary masks on the same actual tuples by absolute domination, and does not require the two chording pairs to be private. The diagonal \(R(0)^2\) can be kept exactly.

For any fixed number \(h\ge2\) of distinct score-isolating primes \(p_i\), set \(q_i=\prod_{j\ne i}p_j\). The genuine higher one-angle moment \(\int\prod_{i=1}^h|\widehat P(q_i\theta)|^2\) is bounded by \(R(0)^h\) plus the sparse errors after splitting by which differences \(C_i\) are nonzero. If \(k\ge2\) are nonzero, its physical count on these active positions is \(\ll L n^{3k-1}\), up to normalization \(m^{-2k}\). For each active position reduce the true relation \(\sum_i q_i C_i=0\) at its own \(p_i\); choose three physical roots to read the fourth at all but the last active position. There the exact equation fixes \(C_i\), costing \(Ln^2\). The inactive slots contribute exactly \(R(0)^{h-k}\). This prices actual mixed ratios without pretending that the ordinary CRT clocks are Haar-independent on a real amplitude band.

At the endpoint \(m=n^{2+o(1)}\), (3) has off-diagonal at most \(Ln^{-3}\). Thus for a genuine angular subband \(\Omega'\subset\{|\widehat P|\ge\tau_0\}\) one gets \(|\Omega'\cap p^{-1}\Omega'|\le \tau_0^{-4}(R(0)^2+Ln^5/m^4)\). The natural independent return scale is only \(|\Omega'|^2\asymp n^{-4+o(1)}\); there is presently no positive same-angle return to beat (3). The integer model above warns specifically against trying to obtain such a return from raw first spectral mass, AP Frostman control, or small fixed-fold support alone. A successful splice would need a cubic physical relation between the two angles, not just an auxiliary real dilate experiment.


**Full physical weights, and the limit of fixed-dilate returns.** Nothing in the upper needs a restriction to the chosen dyad. For two actual complex root weight lists \(v,w\), set \(F_v(\theta)=\sum_x v_xe(f(x)\theta)\), and \(D_p(v)=\sum_{a\bmod p}(\sum_{f(x)\equiv a\bmod p}|v_x|)^2\). Then
\[
     \int |F_v(\theta)|^4|F_w(p\theta)|^4
              \ll L\,\|v\|_1^2 D_p(v)\,\|w\|_2^4 .               \tag{5}
\]
Indeed the first four-score defect is divisible by the actual \(p\); the absolute weighted residue-fourth mass is at most \(\|v\|_1^2D_p(v)\) by Young's inequality on its true score-residue counts. For any one exact opposite four-score defect, its coefficient is bounded by the squared \(\ell^2\) norm of the ordinary binary score-difference law of \(|w|\), at most \(L\|w\|_2^4\) by divisor multiplicity including the true score-injective zero diagonal. This gives (5), with no residue injection assumed. For a score-isolated \(p\) and unit weights it is \(Ln^5\); hence two actual amplitudes \(\ge n^{1-a}\) occupy joint measure at most \(Ln^{-3+8a}\). At the genuine \(T_8=n^{6-o(1)}\) endpoint this excludes growing superlinear \(p\) returning on the same \(n^{-2-o(1)}\) scale as the fixed-integer dilation construction. This is an upper on the actual trace, not a counterexample claiming the cubic endpoint exists.

A support-only version explains the same threshold. For any near-full physical \(A'\subset A\), set \(Z=4f(A')\). Then \(|Z|\gg |A'|^2/L\) by the ordinary binary score bound (pad with two fixed true scores), and \(|Z\bmod p|\ge |A'|\) at a score-isolated \(p\) (pad with three). Selecting one \(Z\)-value from each residue class and adding the entirety of \(pZ\) gives disjoint translates. Thus \(|Z+pZ|\ge |Z|\cdot |Z\bmod p|\gg |A'|^3/L\). Fixed-fold small doubling cannot be transferred to the \(n^{2+o(1)}\) support needed to propagate the original fixed-dilate positive lower to such a growing \(p\).

[Exact and randomized finite calibration](../experiments/support-native-ap-frostman-and-random-stride-obstruction.js). The random finite fixture is an integer score countermodel, whereas the independent dilation identity is evaluated on true cubic scores. Neither test claims asymptotic native phase closure.
