# Near-sharp Fourier entropy forces complementary true digit schedules

**Proved: entropy structure for the actual cubic near-six regime.** This
does not exclude that regime. The chart below is triangular, not an
assertion of a convex progression or a purely affine lift.

Let \(D=2^N\). For a unit vector \(\psi\) on \(\mathbb Z/D\mathbb Z\),
let \(X,\Xi\) have laws \(|\psi(x)|^2,|\mathcal F_D\psi(\xi)|^2\), with
unitary Fourier transform of negative phase. All entropies use nats.
Put
\[
                \Delta=H(X)+H(\Xi)-N\log2 .
\]

## 1. True partial transforms and a full classical coupling

For \(0\le i\le N\), \(a\in[0,2^i)\) and
\(\eta\in[0,2^{N-i})\), use the actual unitary transform
\[
 \Psi_i(a,\eta)=2^{-(N-i)/2}\sum_{b=0}^{2^{N-i}-1}
            \psi(a+2^ib)e(-b\eta/2^{N-i}),\qquad P_i=|\Psi_i|^2 .
\]
The \(a\)-marginal is the original \(X\bmod 2^i\) law by Parseval in
\(b\); the \(\eta\)-marginal is the actual \(\Xi\bmod 2^{N-i}\) law
by the complementary Fourier factorization and Parseval in \(a\).
With \(a=a_0+2^{i-1}t\), \(\eta'=\eta+2^{N-i}u\), the adjacent link is
\[
 \Psi_{i-1}(a_0,\eta')=2^{-1/2}\sum_{t=0}^1
                (-1)^{tu} e(-t\eta/2^{N-i+1})
                \Psi_i(a_0+2^{i-1}t,\eta).                   \tag{1}
\]
The common branch \(C=(a_0,\eta)\) has the same mass on both sides.
Conditionally this is the normalized two-point Hadamard transform
after a unitary diagonal change.

Write \(t\) and \(u\) for the corresponding raw bit and frequency
bit, with local probabilities obtained from \(P_i,P_{i-1}\).
By the true marginals on both ends, the summed chain rules are exact:
\[
 \Delta=\sum_{i=1}^N\left(
 \mathbb E_C[H(t\mid C)+H(u\mid C)-\log2]
 + I(t;\eta\mid a_0) + I(u;a_0\mid\eta)\right).               \tag{2}
\]
All terms are nonnegative, as proved below for the two-point
uncertainty term. Thus no smoothing replaces a physical input.

There is one coupling on the entire *original* \(X,\Xi\) laws:
start with actual \(X\sim P_N\); at each step sample \(u\) from
\(P_{i-1}(u\mid a_0,\eta)\) and forget \(t\) in the current state.
The state at index \(i\) has law \(P_i\), by induction using the
common branch law. Given the whole original \(X\) and earlier output
bits, the newly drawn \(u\) depends on \(X\) only through \(a_0\), so
\[
                 I(X;\Xi)=\sum_i I(u;a_0\mid\eta)\le\Delta.  \tag{3}
\]
This is a chain rule for a classical coupling of the two squared
magnitudes; it does not claim a quantum joint measurement.

## 2. Common complementary schedules and short tapes

For a normalized two-point vector with the input/output bit
probabilities \(p,q\), put \(v=|2p-1|,\ w=|2q-1|\); then
\(v^2+w^2\le1\) by the two-point formula. The expansion
\[
 \log2-h((1+v)/2)=\sum_{k\ge1}
          \frac{v^{2k}}{(2k)(2k-1)}
\]
implies \(h((1+v)/2)\ge(1-v^2)\log2\), with a surplus
at least \(v^2(1-v^2)/12\), and the same holds for \(w\).
In particular the local defect is nonnegative and its zeros occur
exactly when one bit is deterministic and the other uniform.
When the defect is smaller than a small absolute threshold, one
absolute bias is at most \(1/4\) and the other at least \(3/4\);
this follows by compactness, or from the displayed positive
surpluses. Moreover the nearly polarized bit of bias \(z\ge3/4\)
has \(1-z\ll\text{defect}\).

Define \(R_i(X)\) to be 1 when the absolute bias of the true raw bit
conditioned on its raw lower prefix \(a_0\) is at most \(1/2\), and 0
otherwise. Define \(S_i(\Xi)\) to be 0 when the absolute bias of the
true frequency bit conditioned on its frequency lower prefix \(\eta\)
is at most \(1/2\), and 1 otherwise. Thus both record which of the
two sides is the *raw-active* side; frequency activity reverses bits
and complements the value. On a small-defect branch \(C\) these
decisions agree unless at least one conditional marginal probability
has moved by \(1/8\) from its branch value. By Pinsker and Markov,
the chance of that exceptional movement is
\(O(I(t;\eta\mid a_0)+I(u;a_0\mid\eta))\), and the
large-defect branch probability is likewise bounded by a constant
times its expected defect. Therefore in the actual coupling,
\[
       \mathbb E\,d_H(R(X),S(\Xi))\ll\Delta.                 \tag{4}
\]
Unlike a coordinate-wise model, these label functions do not depend
on a hidden future prefix or a common product assumption.

For \(\Delta=o(N)\), bit-wise conditional entropy/Fano
(\(H(R_i\mid\Xi)\le h(\Pr[R_i\ne S_i])\)) and (3) give
\[
 H(R(X))+H(S(\Xi))\ll
              \Delta+N h(O(\Delta/N))=o(N).                \tag{5}
\]
The large \(\Delta/N\) range is not being asserted in this bound.
Keep a typical set of pairs where the two realized masks differ in
\(o(N)\) positions and their joint self-information is \(o(N)\):
Markov applied to (4), (5) makes this have probability \(1-o(1)\).
One fixed pair of schedules then retains at least \(e^{-o(N)}\) of
the coupling mass. Both true marginal masses of the associated
subsets are at least that number. Ignoring the \(o(N)\) differing
positions gives a single common complementary schedule.

We can also freeze short *conditional* inactive tapes. In the raw
prefix contexts classified as inactive, the sum of conditional bit
entropies is \(o(N)\), and likewise on the frequency side. To see
this, use
\[
 H(t\mid a_0)=\mathbb E_{\eta\mid a_0} H(t\mid C)
                 + I(t;\eta\mid a_0=a_0)
\]
pointwise in \(a_0\) and restrict to its inactive labels. Outside
\(O(\Delta)\) expected bad bit positions from the proof of (4),
this is the polarized branch with \(1-v\ll\text{local defect}\).
The entropy of that bit is at most
\(O(h(\min(1/2,C\,\text{local defect})))\). Concavity,
(2), and summation give \(o(N)\), including the conditional
information differences. Encode the successive actual inactive bit
values by their conditional probabilities from the true side,
conditioning on the already decoded lower prefix. No extra bit
per binary digit is needed: for each fixed active address the
product of these conditional kernels defines a normalized recursive
law on the inactive strings, and arithmetic coding for that law
costs at most the realized negative log-likelihood plus a bounded
overhead. The active mask at a given prefix is known from that prefix;
on an impossible hypothetical address the decoder can be completed
arbitrarily. Equivalently, run an ordinary nested interval code and
take a binary subinterval inside the final interval. The true event
with conditional-tape length \(o(N)\) has probability \(1-o(1)\) by
Markov. After also freezing both tapes as part of the choice above,
the surviving sets are **actual triangular graphs**: their active bits
determine all fixed-schedule inactive bits via the fixed tapes and
their earlier prefixes. In the \(o(N)\) mask-disagreement positions
one may freeze actual values at another \(e^{o(N)}\) cost. Nothing
says that a decoded inactive digit is a fixed constant or an affine
function of the earlier active digits.

## 3. Application to the genuine near-six moment

For the problem notation \(F(\theta)=\sum_{x\in A}e(\theta f(x))\)
with fixed cubic, let \(\mathscr C(d)\) be the true nonnegative number
of two-against-two score differences equal to \(d\). Choose \(D=2^N\)
larger than twice the complete physical score-defect span and large
enough that the fourth and eighth moment grids have no alias. For a
polynomial-height sequence this has \(N\asymp\log n\). Embed the
true integer labels into this grid; then
\[
 P_X(d)=\mathscr C(d)^2/T_8,\qquad
 P_\Xi(\xi)=|F(\xi/D)|^8/(DT_8)
\]
are exactly the two squared magnitudes above (with
\(\psi(d)=\mathscr C(d)/\sqrt{T_8}\)).
Assume \(T_8=n^{6-o(1)}\). For any fixed \(\epsilon>0\), the true
probability of \(\mathscr C<n^{2-\epsilon}\) is at most
\(n^{2-\epsilon} n^4/T_8=n^{-\epsilon+o(1)}\), and the high
labels number at most \(n^{2+\epsilon}\). On the exact angular grid,
the mass below \(|F|=n^{1-\epsilon}\) is at most
\(n^{4-4\epsilon} T_4/T_8=n^{-4\epsilon+o(1)}\) by the
divisor fourth moment. The high angle set has size
\(DT_8/n^{8-8\epsilon}\le Dn^{-2+8\epsilon+o(1)}\).
Using the support/exception decomposition of entropy and letting the
fixed \(\epsilon\) tend to zero proves
\[
 H(X)\le(2+o(1))\log n,\qquad
 H(\Xi)\le N\log2-(2-o(1))\log n .
\]
Thus (2) implies \(\Delta=o(N)\) for this original moment, with no
independent low-fold or convex-chart hypothesis. Also the original
max atoms are at most \(n^{-2+o(1)}\) and \(n^{2+o(1)}/D\),
respectively: \(\mathscr C(d)\le T_4\), and \(|F|\le n\).
The true subset masses above and the complementary active-bit
cardinality bound force the retained raw schedule to have
\( (2+o(1))\log_2 n\) active bits and the frequency schedule the
complementary number.

**Remaining gap.** These are complementary real digit trees with
short descriptions conditional on prefixes, not convex integer
progressions or linear selectors. The missing step is a uniform
receiver for those true trees on the cubic four-slot ledger, or an
affine/spectral purification of the conditional tapes which preserves
enough of the true pair-frequency coupling. In particular, neither
prefix-dependent deterministic bits nor conditioning on correlated
schedules is being treated as a Cartesian product.
