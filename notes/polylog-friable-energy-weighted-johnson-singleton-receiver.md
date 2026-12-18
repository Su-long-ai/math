# Repeated-valuation payment and the weighted Johnson receiver

18 December 2026 UTC. **The repeated missing-prime channel is
fully paid in the strict singleton receiver. The genuine singleton
channel is reduced further, not bounded in general.** All the
weights below use one actual old palette and the true shortened
height of the [whole-band strict ledger](polylog-friable-energy-strict-singleton-band-feedback.md).
There is no squarefreeness assumption on the physical differences.

## 1. Replace the literal worst multiplicity by a true quotient norm

Keep the frozen \(L=\log V\), cutoff \(y\ll L^{3/2}\),
and \(2/3<\lambda<3/4\) of that ledger. Fix its actual old
palette \(B\), a receiving band \(J'\subset[P,2P]\) of
actual missing primes, and \(m=|J'|\). At one actual height
\(Z\) write \(A=A_B(Z)\), \(r=r_{A-A}\),
\[
 Q=\sum_{h\ne0}r(h)(r(h)-1),\qquad
 e(h)=(r(h)-1)_+\quad(h\ne0),\qquad e(0)=0.
\]
Thus \(\sum e^2\le Q\). Uniformly on the allowed heights
\(Z\le V\), a literal nonzero difference has at most
\(D=\lceil L/\log P\rceil\) distinct prime divisors in the band.
Define the positive real-quotient norm
\[
 M=\sum_{j\ne0}\Big(\sum_{p\in J'} e(pj)\Big)^2.                \tag{1}
\]
Every value at \(pj\) still refers to the same true stock at \(Z\).

In the distinct dilation term of the original estimate, the
two physical differences are \(qj,pj\) for \(p\ne q,\ j\ne0\).
Use \(r(h)=e(h)+1_{\{r(h)>0\}}\) for \(h\ne0\).
Positively adding \(p=q\) is permitted in the resulting
off-zero upper bound, not a reinterpretation of the original
equal-mark term. The occupied-difference part costs
\[
 \sum_{j\ne0}\left(\sum_p1_{\{r(pj)>0\}}\right)^2
 \le m\sum_{p}\sum_{j\ne0}1_{\{r(pj)>0\}}\le m^2 |A|^2.
\]
The original equal-mark part is still bounded by
\(mQ+O(m|A|^2)\); the literal zero comparison is kept separate.
Thus (3) of the strict ledger can be replaced by
\[
 E(U)\ll m^4 N_0^2+m^3 Q(A_0)+m^2 M(A_0;J'),                \tag{2}
\]
with the same genuine upper-stock choice \(A_0=A_B(H/P)\),
\(N_0=|A_0|\), as there. Some comparisons in (1) also contain
the added equal-mark term, already allowed by positivity.
In particular at no stage is the \(j=0\) count charged to \(e\).

At each true \(j\ne0\) split the sum inside (1) by \(p\mid j\)
and \(p\nmid j\). Write \(M_{\rm rep}\), \(M_{\rm sing}\) for
the respective squared norms; \(M\le2(M_{\rm rep}+M_{\rm sing})\).
The first norm consists of valuations at least two in the
actual \(h=pj\). Cauchy and the genuine repeat count give
\[
 \begin{split}
 M_{\rm rep}
 &\le D\sum_{j\ne0}\sum_{p\in J':\,p\mid j}e(pj)^2\\
 &= D\sum_{h\ne0} e(h)^2\#\{p\in J':p^2\mid h\}
 \le D^2 Q .
 \end{split}                                                \tag{3}
\]
The two applications of \(D\) concern different literal
addresses, \(j\) and \(h=pj\). No typical repeated-prime
count has been assumed. When \(m\le4D\), even the unpartitioned
\(M\) is at most \(m D Q\le4D^2Q\).

For the actual Mellin receiver, put
\[
 \mathcal M=\int_1^{V/P}M(A_B(Z);J') Z^{-\lambda}\frac{dZ}{Z}.
\]
An empty range contributes zero. The contribution of (1)
in the final normalized band ledger is at most
\[
 m^{1/2}P^{-\lambda/4}
   (\mathcal Q_B/X_B)^{3/4}(\mathcal M/X_B)^{1/4},             \tag{4}
\]
up to an absolute constant. Indeed \(Z=H/P\) gives
\(P^{-\lambda}\) and the true upper endpoint \(V/P\) inside
the fourth root, with no change of palette. The factors
\(\mathcal Q_B\) and \(X_B=\mathcal Q_B+D_*\) are those of the
original strict ledger, before taking the cutoff expectation.
By (3) both the repeated channel and all small actual menus
are paid by \(O(m^{1/2}P^{-\lambda/4}D^{1/2})\) in (4).
On the actual Bernoulli clock at time \(\vartheta\),
\(\mathbb E\sqrt m\le\sqrt{(1-\vartheta)N_P}\), where
\(N_P\) is the full receiving band count. The hazard behaves as
\((1-\vartheta)^{-1/2}\), integrable even at the end.
At the top band and \(\lambda=.748\) the exponent in \(L\)
is at most \(3/4-.2805+1/2=.9695\), and intermediate bands
have no larger exponent. Thus these pieces sum to \(o(L)\).
There is no ratio of expectations and no new diagonal.

## 2. The exact weighted singleton incidence

For the remaining channel let \(h\ne0\), and form the actual
signed integer
\[
 G=\frac{h}{\prod_{p\in J',\ v_p(|h|)=1}p}.
\]
It includes the entire outside-band part and **all** powers of
band primes of valuation at least two. Let
\(J_G=\{p\in J':p\nmid G\}\), \(m_G=|J_G|\), and set
\(t=\#\{p\in J':v_p(|h|)=1\}\).
At fixed \(G,t\ge1\) put
\[
 w(S)=e\left(G\prod_{p\in S}p\right)
 \quad\left(S\in\binom{J_G}{t}\right),
\]
zero-extending the function on this full Boolean level. One
may also take a positive restricted substock of the difference
weights. If \(p\) is removed at valuation one, the true
output \(j=h/p\) has precisely the same \(G\) and \(t-1\)
singleton primes. In particular \(j\) determines its block
\((G,t)\); different signed backbones do not interact.
The singleton quotient norm is exactly
\[
 M_{\rm sing}=\sum_{G,t}\|B_t w\|_2^2,\qquad
 (B_t w)(R)=\sum_{p\in J_G\setminus R}w(R\cup\{p\}) .          \tag{5}
\]
The \(p=q\) term of the block norm is
\(t\sum_S w(S)^2\); it may be subtracted to count only
distinct labels, but was already positively allowed in (2).
No assumed independence of missing primes is used.

Define \(W_{G,t}=\sum_S w(S)\), \(Q_{G,t}=\sum_S w(S)^2\),
and \(K_{\rm eff}=W_{G,t}^2/Q_{G,t}\) for a nonzero block.
Then \(\sum_{G,t}Q_{G,t}\le Q\).
If \(m>4D\), the excluded repeated primes are at most \(D\),
so \(m_G>3D\ge3t\) and \(t\le m_G/2\).
For any integer \(1\le u\le t\), the same-stock block satisfies
\[
 \|B_t w\|_2^2
 \le m_G\left\{u\, Q_{G,t}+
       t\left(\frac{t}{m_G-t+1}\right)^u W_{G,t}^2\right\}.  \tag{6}
\]
This uses the effective support, not a maximum over the
number of integer values at different backbones.

For a proof, on the levels of a set of \(m_G\) elements
let \(U_r=B_{r+1}^*\) raise, and \(D_r=B_r\) lower.
Inspection of the common offdiagonal terms gives
\(D_{r+1}U_r-U_{r-1}D_r=(m_G-2r)I\).
Consequently \(U_r\) is injective below the middle level.
For \(v\in\ker D_i\), repeated application gives
\[
 D_t U^{t-i}v=(t-i)(m_G-t-i+1)\,U^{t-i-1}v
 \quad(i<t),
\]
and level \(i=t\) has eigenvalue zero. Thus \(B_t^*B_t\)
has eigenvalues \((t-i)(m_G-t-i+1)\) of multiplicities
\(\binom{m_G}{i}-\binom{m_G}{i-1}\) for \(0\le i\le t\).
These subspaces span by injectivity and the dimension sum
(or the orthogonal decomposition at each raise).
The spectral projector onto \(i\le t-u\) has rank
\(\binom{m_G}{t-u}\) and constant diagonal
\(b=\binom{m_G}{t-u}/\binom{m_G}{t}\) by permutation symmetry.
Each of its entries has absolute value at most \(b\) by
positive semidefiniteness. Hence the squared projected norm
is at most \(b W_{G,t}^2\). On its complement the largest
eigenvalue is at most \(m_G u\); on the projector it is at
most \(m_G t\). Use \(b\le(t/(m_G-t+1))^u\) to obtain (6).

## 3. The actual remaining same-backbone condition

Fix \(0<\nu<(3\lambda-1)/2\) and \(U=\lceil L^\nu\rceil\).
Blocks with \(t\le U\) are bounded by \(m U Q_{G,t}\)
by the native incidence degree. For \(t>U\), (6) proves the
same bound up to an absolute constant whenever
\[
 K_{\rm eff}\le
     \left(\frac{m_G-t+1}{t}\right)^{U/2}.                    \tag{7}
\]
Indeed the second term has \(t(t/(m_G-t+1))^{U/2}=o(1)\)
uniformly in the allowed block sizes when \(m>4D\).
Let \(Q_{\rm bad}(Z)\) be the sum of \(Q_{G,t}\) for the
remaining \(t>U\) blocks failing (7) at this exact palette
and height. Then
\[
 M_{\rm sing}\ll m U Q + m D Q_{\rm bad}(Z).                  \tag{8}
\]
In (4) the first term has exponent at most
\((\tfrac32(3-\lambda)+\nu)/4<1\), using
\(\mathbb E m^{3/4}\le((1-\vartheta)N_P)^{3/4}\).
For example a sufficient remaining estimate for each
unpaid receiving palette is
\[
 \int_1^{V/P} Q_{\rm bad}(Z)\,Z^{-\lambda}\frac{dZ}{Z}
       \ \ll\ (U/D)\,X_B .                                  \tag{9}
\]
This is a new sufficient condition on real effective support,
not an assertion of concentration (9). The already paid
thin/low-missing set of the strict ledger may also be removed
from \(w\), by first separating its nonnegative weight in (1)
and using the old \(m\sum_h d_{J'}(h)e(h)^2\) bound for that part.

The exponent suppression can equivalently be used on the true
same-backbone second norm \(\sum_{G,t}W_{G,t}^2\), with the
factor \((t/(m_G-t+1))^U\) kept inside each block or replaced
by its actual uniform maximum. For example if \(m\ge L^{1.30}\)
this ratio is at most \(L^{-.30+o(1)}\), so a relative
stretched bound \(\sum W_{G,t}^2\le Q\exp(c U\log L)\),
\(c<.30\), would suffice in that range. Actual smaller
menus at the high-band entry \(P\ge L^{1.30}\) can also use
the old literal \(mD Q\): for \(m\le L^{1.30}\), write
\(m^{3/4}\le L^{1.30(3/4-\epsilon_1)}m^{\epsilon_1}\)
with \(\epsilon_1=.05\), so the hazard remains integrable.
At \(\lambda=.748\) the largest band exponent of this
small-menu upper is .9819.

What the known first-moment estimates give is different.
At fixed true \(G,t\), fixing one smooth endpoint puts
the other in one genuine progression with step \(|G|\), of
index length at most \(1+\min(Z/|G|,(2P)^t)\).
The ordinary smooth AP bound therefore gives only
\[
 W_{G,t}\ll N_B(Z)V^{o(1)}
                (1+\min(Z/|G|,(2P)^t))^{1/3}.
\]
Even with an \(H^{o(1)}\)-size singleton product at a
polynomial height, this allows polynomially many thick
differences on one backbone; it does not imply (7).
Expanding \(W_{G,t}^2\) instead gives the two simultaneous
actual differences \(G\prod S\) and \(G\prod T\).
Freezing the two short prime products keeps a true common
\(G\) and permits an old mixed-energy upper, but paying
the whole products menu when \(t\gg U\) does not give
the required norm. No first moment from a different
backbone, stock or height can be substituted here. The
thick true singleton blocks and S01 remain open.
