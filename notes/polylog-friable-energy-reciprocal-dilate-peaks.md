# Genuine reciprocal-dilate Fourier peaks and their shared-frequency cost

2026-12-15 UTC · **Proved obstruction and paid subclass. The target remains open.**

The original [six-mark receiver](polylog-friable-energy-six-mark-and-early-curves.md)
postulated a pointwise square-root bound (plus exact-conductor unit bias) for every
native cofactor Fourier sum. It is false for the full genuine dyadic smooth stock.
The construction below does not falsify a joint signed estimate on all the lanes.

## 1. A genuine large high-conductor coefficient

Fix \(a\in\{1/7,4/25\}\), six pairwise coprime odd smooth marks
\(q_i=X^{a+o(1)}\), \(P=\prod_iq_i\), \(D=P/q_i=X^{5a+o(1)}\), and
\(U=X/q_i=X^{1-a+o(1)}\) for any one lane. The stock is
\[
 {\cal U}=\{u:U/2<u\le U,\ P^+(u)\le y,\ (u,D)=1\},\qquad
 y=(\log X)^{3/2}.
\]
One can retain only even \(u\). Put \(N=|{\cal U}|=X^{(1-a)/3+o(1)}\)
and \(g=1-6a>0\). Fix \(h>g/2\) sufficiently close to \(g/2\);
choose an actual squarefree smooth \(m=X^{g+h+o(1)}\), coprime to \(P\),
and set \(J=\lfloor Dm/(10U)\rfloor=X^{h+o(1)}\). Choose \(m\) by
multiplying distinct primes in \((y/2,y]\) until crossing \(X^{g+h}\).
The excluded top-prime factors of \(P\) are \(O(\log X/\log\log X)\),
a vanishing fraction of this prime bank.

There are
\[
 M=(U/m)^{1/3+o(1)}=X^{(5a-h)/3+o(1)}
\]
actual \(u\)'s in the stock which are multiples \(mb\) of \(m\).
For the even lower bound, take products of
\(\lfloor \log(U/(2m))/\log y\rfloor\) distinct top primes excluding
the factors of \(mP\), and scale each by a power of two into
\((U/(2m),U/m]\). The odd parts distinguish all choices; the power
of two is at most \(X^{o(1)}\) because the products lie within
\(y^2 2^{O(\log X/\log\log X)}\) of their target height.
This also proves the lower exponent for \(N\) with \(m=1\).
All these constructed roots survive any prescribed fixed-power
upper cutoff on the square part or on an individual prime power.
The ordinary smooth count gives both upper exponents.

Write \(F(\theta)=\sum_{u\in{\cal U}} e(\theta u)\).
For \(u=mb\), the residue of \(\bar m u\) modulo \(D\) is \(b\), and
\(0<b/D\le 1/(10J)\). For the nonnegative Fejér kernel
\[
 K_J(t)=\sum_{|j|<J}(1-|j|/J)e(jt)
       =\frac{\sin^2(\pi Jt)}{J\sin^2(\pi t)},
 \qquad K_J(t)\ge (4/\pi^2)J\ \ (|t|\le 1/(10J)),
\]
summing over the **full** stock (rather than substituting the dilate)
shows
\[
 N+J\max_{1\le j<J}|F(j\bar m/D)|\ \ge\
 \sum_{u\in {\cal U}} K_J(\bar m u/D)\ \ge\ (4/\pi^2) JM .
\]
The middle sum is real. The hypothesis \(h>g/2\) gives \(JM\gg N\)
by a fixed power, since \(3\log_X(JM/N)=2h-g+o(1)\).
Some nonzero \(j<J\) therefore has coefficient \(\gg M\).
Its actual additive conductor is
\(d=D/(j,D)\ge D/J\); \(j\) need not be a unit.

* At \(a=1/7,\ h=1/14+\varepsilon\),
  the lower exponent is \(3/14-\varepsilon/3\), versus \(1/7\)
  for \(\sqrt N\).
* At \(a=4/25,\ h=1/50+\varepsilon\), the lower exponent is
  \(13/50-\varepsilon/3\), versus \(7/50\) for \(\sqrt N\).
* In both cases \(N/d\) is negligible at the constructed coefficient.
  At the second parameters this also defeats the proposed separate
  pointwise damping \(N d^{-0.177}\) for sufficiently small
  \(\varepsilon>0\).

This is a true smooth-stock obstruction. An independent local subgroup
structure does not transfer its uniform Haar Fourier bound to the
actual height-constrained cofactor law. Conversely this Fejér proof
does not say most of the coefficient comes from the dilate or imply
any excessive absolute or signed multi-lane moment.

## 2. Two witnessed lanes at the same frequency

Let \(A/P\) be the *same* actual native frequency for all six slots.
Say a lane \(i\) has a narrow reciprocal witness if it has a smooth
unit \(m_i\) modulo \(D_i\), \(1\le j_i\le X^{h+o(1)}\), and
\[
 A m_i\equiv j_i\bmod D_i=P/q_i,\qquad m_i\le X^{g+h+o(1)}.
\]
The Fejér construction gives witnesses with \(m_i/j_i\gg U_i/D_i\).
If two lanes \(i,k\) witness the same frequency, then
\[
 P/(q_iq_k)\mid m_i j_k-m_k j_i.
\]
When \(g+2h<4a\), size forces this exact integer to vanish.
Thus both reduce to the same rational \(j_0/m_0\), and together
the two complementary moduli force
\(A m_0\equiv j_0\bmod P\). The smooth \(m_0\) is a unit
and the frequency is unique from \((m_0,j_0)\).
If they are Fejér witnesses then \(m_0\gg X^{g+o(1)}\);
pure simultaneous dilated subpopulations therefore have a large
true shared divisor, a case already pruned by the primitive envelope.
This does not discard the *entire Fourier coefficient* of the
unrestricted stock at that same frequency.

Even without using gcd pruning, the number of full frequencies
with at least two narrow witnesses is
\(X^{(g+h)/3+h+o(1)}\) by the true smooth count. Only in this
witnessed family one may simply bound every cofactor sum trivially:
after summing the six banks its total sixth moment contribution is
\[
 X^{\,2-6a+g/3+4h/3+o(1)}.
\]
For \(a=4/25\) and \(1/50<h<17/200\), this is strictly below
\(X^{7/6}\). No sign cancellation or independence is used in this
count. The unpaid frequency population is the one with fewer
than two narrow witnesses, where no proof removes multiple
simultaneously large coefficients. In particular a sufficient
receiver assuming each high value has a witness should be
labelled conditional.

## 3. The same witness is paid for every real offset

Let the common phase be an arbitrary real \(\theta\). Suppose lanes
\(i,k\) have genuine smooth unit witnesses \(m_i,m_k\) with
\(m_i,m_k\le X^{g+h+o(1)}\) and
\(\|\theta q_i m_i\|\le C m_i/U_i\),
\(\|\theta q_k m_k\|\le C m_k/U_k\).
Their integer lifts \(b_i,b_k\) give
\[
 |\theta P m_i-b_iD_i|\ll X^{h+o(1)},\qquad
 |\theta P m_k-b_kD_k|\ll X^{h+o(1)}.
\]
Cross-multiply and cancel the **same real** \(\theta P\).
The resulting integer \(b_iD_i m_k-b_kD_k m_i\) is divisible by
\(P/(q_iq_k)\) and strictly smaller than it if \(g+2h<4a\), so it
vanishes. Reducing this relation modulo \(q_i\) and \(q_k\) after
dividing by their complementary common factor gives
\(q_i\mid b_i\) and \(q_k\mid b_k\), since the other witness is
a unit there. Thus the common rational center has a genuinely
smooth reduced denominator dividing \((m_i,m_k)\); the original
\(\theta\) is within \(O(1/X)\) of that center since \(q_iU_i=X\).

Even the union over **all** actual mark tuples is contained in the
ordinary real arcs around smooth denominators \(\le X^{g+h+o(1)}\).
Their measure is at most \(X^{-1+4(g+h)/3+o(1)}\) by the
true smooth count and the trivial numerator count per denominator.
Hence their contribution to the genuine, unmarked sixth moment
is at most \(X^{1+4(g+h)/3+o(1)}\) by \(|F|\le X^{1/3+o(1)}\).
At \(a=4/25\) and \(h<17/200\) this is strictly below \(X^{7/6}\).
This continuous argument does not round \(\theta\) to a
native grid and has the same lack of a witness-supply theorem.

## 4. Finite checks

The C++ [native fixture](../experiments/polylog_friable_energy.cpp)
uses six actual odd divisors, true dyadic cofactor stocks, and five
heights \(2^{12},2^{14},2^{16},2^{18},2^{20}\). It evaluates the
kernel lower bound and its independent harmonic expansion in
long-double arithmetic, and checks exactly the same-frequency
compatibility and reconstructed residue across two native moduli.
[CI 49507469911](https://github.com/Su-long-ai/math/actions/runs/49507469911/job/152413238567)
passed 30 genuine lane checks and 235,200 exact cross-witness comparisons.
Only 24 of the 30 finite lane tests have a positive Fejér lower
bound as stated; the largest height has none. The fixed mark scales
and finite coefficients neither prove nor refute an asymptotic
power or the joint residual estimate.
