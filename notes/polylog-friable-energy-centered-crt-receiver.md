# A centered two-factor CRT receiver for the native signed cubic

2026-12-15 UTC. **Exact conditional receiver and quantitative
limits of current bounds. The unrestricted target is open.**

Use the literal three-root signed congruence forced by a true
fourth-root divisor \(q\), at polynomial scale \(Q=T^\nu\).
For positive actual root stocks \(F_i\) of size \(N_i\le
N=T^{1/3+o(1)}\), its congruence count is exactly
\[
              q^{-1}\sum_{a\bmod q}
                    F_1(a/q)F_2(a/q)\overline{F_3(a/q)}.
\]
The \(a=0\) part at the full native scale, summed over
\(Q^{1/3+o(1)}\) genuine smooth labels, is at most
\(T^{1-2\nu/3+o(1)}\). This is below the \(3/4\) target for
\(\nu>3/8\) with a fixed margin. It is not a justified
subtraction of all nonzero congruence aliases.

Squarefree native labels from a fixed prime palette can be
used on a retained private-root cohort: pay large literal
pair gcds and large square factors by the extremal envelope,
take an actual long divisor of the fourth root's remaining
private squarefree part, and color its prime factors apart
from the first three actual supports. Each physical word
needs only \(O(\log T/\log\log T)\) distinct primes for such
a random split (the fixed set of smaller primes contributes
no more than this), so the same true stock survives at
subpower cost with some fixed coloring. The estimates below
also state explicitly when a fixed unit stock is required.

## 1. Exact matrix contraction

Write a squarefree actual conductor as \(q=bc\) with
\((b,c)=1\), with \(b,c\) within subpower factors of \(\sqrt q\).
A genuine smooth prefix gives this factorization.
Let \(X_i(r,s)\) be its actual positive root counts (or
weights) in CRT coordinates \(r\bmod b,s\bmod c\), and
\(Y_i=(I-\mathbf J_b/b)X_i(I-\mathbf J_c/c)\).
Use unitary additive DFT separately on the two coordinates,
with the harmless CRT changes of label.
At a **primitive additive** frequency both coordinates
are nonzero, so \(\widehat Y_i\) there is exactly
\(q^{-1/2}F_i(a/q)\). Put
\(L_i=q^{-1}\sum_{(a,q)=1}|F_i(a/q)|^2\).
The full-conductor cubic satisfies
\[
 \left|q^{-1}\sum_{(a,q)=1}F_1(a/q)F_2(a/q)
                                  \overline{F_3(a/q)}\right|
                      \le \sqrt q\,\|Y_1\|_{\rm op}\sqrt{L_2L_3}.     \tag{1}
\]
Indeed each unitary conjugated matrix coefficient is at
most the same operator norm. No signed cancellation inside
the complete primitive cubic was asserted in (1).

If \(L_i\ll NT^{o(1)}\) and
\(\|Y_1\|_{\rm op}\ll\sqrt N\,q^{-1/6-\epsilon}\)
on the needed true conductor dyads, (1) is enough for
\(\nu\) slightly above \(3/8\).
For instance the conditional centered alternating eight-cycle
bound
\[
             {\rm tr}((Y_1Y_1^*)^4)
                        \ll N^4 q^{-3/2+o(1)}
\]
would give \(\|Y_1\|_{\rm op}\ll\sqrt N\,q^{-3/16+o(1)}\).
If the same eighth-norm bound holds for each needed stock,
it also supplies the separate second norms: \(\|Y_i\|_F\le
\operatorname{rank}(Y_i)^{3/8}\|Y_i\|_{S_8}\ll\sqrt N T^{o(1)}\)
by the balanced rank bound, and the primitive \(L_i\) is
at most this squared Frobenius norm.
The usual outer divisor regrouping includes \(d/q\) per
primitive \(d\) and at most \((Q/D)^{1/3+o(1)}\) actual
markers per \(d\asymp D\). Summing (1) gives at exponent
\(\kappa>1/6\) the dyadic bound
\(T^{1/2+o(1)}Q^{-2/3}D^{3/2-\kappa}\), dominated by
the top \(D\). Very small \(D\) are paid by the original
ordinary estimate \(T^{1+o(1)}Q^{-2/3}D^{2/3}\).
One would need the matrix and second-moment inputs on the
remaining actual polynomial conductor scales (or an
equivalent averaged signed bound), not just one large
complete modulus.

There is a separate exact one-factor centering identity.
Condition all three root counts on their residues modulo
\(b\), and subtract the conditional mean on each \(c\)
fiber. Summing modulo \(c\) under the same signed equation
kills every term in which exactly one or two factors have
been centered. Thus the cubic is \(c^{-1}\) times the
primitive-free \(b\)-congruence count plus the triple
centered term. Similarly the mean-removed fourth moment
subtracts the correct \(b\)-pair-sum energy divided by \(c\),
not a guessed random density.

## 2. Paid pieces of the near-diagonal second moment

For an actual \(q\)-palette \(\mathcal B\), write \(R_{\mathcal B}(h)\)
for the squarefree product of its primes dividing the
literal nonzero gap \(h\). In a full squarefree \(Q\)-bank
of size \(Q^{1/3+o(1)}\),
\[
     \mathbb E_q\,|c_q(h)|/q
             \ll T^{o(1)}Q^{-1}\min(Q,R_{\mathcal B}(h))^{2/3}.
\]
Use \(|c_q(h)|\le\sum_{e\mid(q,h)}e\), the actual smooth
quotient label count \((Q/e)^{1/3+o(1)}\), and the literal
divisor bound on \(h\). Thus the contribution of all gaps
with \(R_{\mathcal B}(h)\le T^{\xi}\) is diagonal-sized in
the average primitive additive second moment if
\(\xi<(3/2)(\nu-1/3)\). At \(\nu\downarrow3/8\) this
pays the low-radical sector up to \(1/16\) with a margin.
It does not prove near-diagonality on large smooth radicals.

For a fixed root stock unit on the entire palette, let
\(C_\chi=\sum_x w(x)\chi(x)\) at the character's true
multiplicative conductor. The exact Gauss expansion gives
on squarefree \(q\)
\[
 L(q)=(q\varphi(q))^{-1}
           \sum_{\chi\bmod q}\operatorname{cond}(\chi)|C_\chi|^2.
\]
Each local primitive Gauss square is \(p\), each local
principal one is \(1\). The genuine quotient enumeration
therefore bounds the normalized \(Q\)-bank mean by
\[
 T^{o(1)}Q^{-2}\sum_{\substack{d\le Q\\d\ {\rm smooth}}}
                        d^{2/3}\sum_{\chi\ {\rm primitive}\bmod d}
                                  |C_\chi|^2.
\]
With only \(|C_\chi|\le N\) the conductors \(d\le D\)
already cost at most \(T^{o(1)}N^2(D/Q)^2\).
Thus \(D<T^{\nu-1/6-\epsilon}\) is safe.
If the original stock is \(q\)-dependent, its \(C_\chi\)'s
must retain that dependence rather than be interchanged
silently across lifts.

## 3. Why the generic substitutes are insufficient

An ideal \(L_i\le N T^{o(1)}\) with the trivial essential
supremum \(N\) would only give the outer \(19/24\) exponent
as \(\nu\downarrow3/8\). For an amplitude \(V=T^u\) on
the cubic dyadic tail, the needed per-\(q\) count is
\(T^{\beta+2\nu/3-3u}\), while the same ideal second moment
already pays \(u\le\beta-(1+\nu)/3-\epsilon\).
Near \((\beta,\nu)=(3/4,3/8)\) its threshold is \(7/24\).
Isolated near-full spikes can still be paid directly
(\(N^3/q\) per spike), unlike a uniform target fourth norm.

In fact a \(q\)-adaptive positive weighting of the actual
smooth roots can intentionally create such a spike:
\(w_\theta(x)=1+\epsilon\cos(2\pi a_0x/q+\theta)\) at
a fixed primitive \(a_0\). The \(\theta\)-average of the
squared Fourier coefficient there is at least
\(\epsilon^2 N^2/4\), while support, mass and whole-circle
energy stay comparable. Independent positive thinning
with probabilities \(w_\theta/2\) also supplies an actual
smooth subset with this property: Fourier amplitude and
count concentrate, and the energy keeps a constant
fraction in expectation while it never exceeds the
unthinned energy. For \(\nu<1/2\) the resulting single
\(N^4/q\) fourth contribution is too large for the
proposed near-target fourth bound. This is an obstruction
to arbitrary \(q\)-adaptive substock claims, not to the
fixed actual product stock or direct signed cubic.

Nor do rare multiplicative-character fibers give
independent density on both factors: a thin fiber in
each local coordinate may still form a global graph
with large additive triple energy. On triples of
full primitive multiplicative characters the completed
Jacobi phase is precisely the quotient of the three
Gauss phases, hence removable by separable factors.
Additional arithmetic oscillation must come from the
actual coefficients, not from that complete kernel alone.
The missing objects are the joint CRT alternating-cycle
moment or the actual signed middle-amplitude tail.
