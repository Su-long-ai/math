# Adaptive native packets with genuine signed frequencies

2026-12-16 UTC. **Partial result, not an energy bound.** On every
good native row from [CRT §12](polylog-friable-energy-crt-transversality.md#12-forced-true-same-color-dispersion-on-the-native-marked-modulus),
a short packet chosen *before the frequency* supplies a power
saving after retaining a fixed positive fraction of the actual
books. This also works on nested packets of polynomial combined
volume. No randomness of root digits and no independence of the
two ends of a genuine book is assumed. On general smooth labels
the packet is a short **set of frequencies** on the original
modulus, not necessarily a small divisor. On the squarefree
top bank it can be a literal small divisor.

## 1. Actual row and coordinate system

Use the same heights, color bins and positive integer book counts
as in CRT §§10–13. Fix a good row with native label
\(S\mid h\ne0\), \(S\le T^{1+o(1)}\), and \(y\)-smooth
\(S,\ y=(\log T)^{3/2}\) (a fixed-power change in the logarithmic
scale of the cutoff is harmless). The color \(c=(a,b)\) of a
uniform random actual book has law \(b_c/B\), and its first root
is \(x=ad\). We need only
\[
   \sum_c (b_c/B)\max_z\Pr(x=z\bmod S\mid c)\le T^{-\eta},
                    \qquad\eta=.000002.                         \tag{1}
\]
This is the choice \(R=S\) of that result. Discard all colors
with conditional maximum above \(T^{-\eta/2}\). The removed
mass is at most \(T^{-\eta/2}\). Everything below uses just this
remaining actual list, of size \(B_0\). Put \(L=\log T\).
In particular \(\log S\ge(\eta/2)L\).

Partition the true mixed-radix digits of \(x\bmod S\) into
blocks indexed by \(i=1,\ldots,k\), with
\[
     D_i(x)=\lfloor B_i\{x/R_i\}\rfloor,\qquad
     R_i\mid S,\quad B_i\mid R_i,\quad
     \log y\le\log B_i\le 3\log y.                              \tag{2}
\]
There may be one discarded block of volume less than \(y\).
For each \(p^e\parallel S\) with \(p^e\ge y\), group consecutive
base-\(p\) digits, low to high, until their product first
reaches \(y\), and append any short final tail to the last
group. A group of length \(b\) ending at digit \(r-1\) uses
\(B_i=p^b,\ R_i=p^r\). Group the remaining *whole* small
prime powers by the same rule into CRT blocks \(B_i=R_i\),
discarding only a possible short remainder. Thus all the
coordinates including any remainder recover \(x\bmod S\)
exactly. In particular \(k\asymp_\eta L/\log y\).

For the special case \(S\) squarefree with
\(L^{b_0}\le p\le y\) for fixed \(1<b_0<3/2\), take the
individual primes as blocks, without the lower cutoff \(y\)
in (2). All arguments below still work, with
\((2b_0/3)\log y\le\log B_i\le\log y\). The same holds on
a top squarefree divisor \(S_*\mid S\) if (1) holds there,
in particular for the eligible near-full divisors in CRT §12.
We do not assume that a general \(S\) has such a divisor.

## 2. Transfer and pruning, including repeated packets

Fix an integer \(1\le j\) with \(j\log y=o(L)\), for example
\(j\asymp L^{5/8}\). There are constants \(\alpha,\rho>0\)
depending only on \(\eta,b_0\) such that one can select disjoint
packets \(P_1,\ldots,P_J\) of \(j\) coordinates each whenever
\[
           3Jj\log y\le \eta L/8 .                              \tag{3}
\]
At each step a fixed positive fraction of all \(j\)-subsets of
the unused coordinates work. Write
\(M_t=\prod_{i\in P_t}B_i,\ M=\prod_t M_t\). The final list
has size at least \(\rho^J B_0=M^{-o(1)} B_0\); for \(J=1\)
it retains at least a fixed fraction. Every joint packet cell
in every color has final **count** at most
\[
                  b_c M^{-\alpha}.                            \tag{4}
\]
The original \(b_c\), not an unjustified uniform surviving
color weight, is used in (4).

Here is the entropy proof, with natural logarithms. At any stage
write \(s\) for the fraction retained relative to \(B_0\), and
\(s_c\) for the retained fraction in a surviving color relative
to its original list. The current conditional maximum at that
color is at most \(T^{-\eta/2}/s_c\). Concavity of log gives
\(\mathbb E_{\rm current}\log(1/s_c)\le\log(1/s)\), since the
current mean of \(1/s_c\) is at most \(1/s\).
Consequently the entropy of the full residue given the color is
at least \((\eta/2)L-\log(1/s)\). If \(s\ge\rho^J\)
for any fixed \(\rho>0\), the log loss is \(o(L)\) by (3).
Condition also on the earlier packets, and delete the possible
short remainder. The joint entropy of the unused digits given
this history \(C\) is still at least \(\eta L/4\) for all
sufficiently large \(T\).

For a uniform \(j\)-subset \(P\) of the remaining \(k'\)
coordinates, the chain rule and conditioning on *all* preceding
digits instead of just the selected ones give
\[
       \mathbb E_P H(D_P\mid C)
                 \ge (j/k')H(D_{\rm unused}\mid C)
                 \gg_\eta j\log y .
\]
The upper bound for any packet is \(3j\log y\), so a positive
fraction of choices attain at least a fixed positive fraction
of that upper bound. For any such choice, a positive fraction
of the current history mass has
\(H(D_P\mid C=c')\ge 2\alpha\log M_t\) for a sufficiently
small fixed \(\alpha>0\). In each such history keep only cells
of conditional mass at most \(M_t^{-\alpha}\). If their combined
conditional mass is \(v\), entropy is at most
\[
       \log 2+(1-v)\alpha\log M_t+v\log M_t
\]
by counting the other cells. Thus \(v\ge\alpha/2\) for all
large \(T\). These fixed constants give a common \(\rho>0\)
and establish the induction. Multiplying the surviving cell
count bounds along a history proves (4), with no assertion
that the successive digits are independent.

If desired discard final colors of fraction \(s_c<s/2\):
at most half the survivors are removed. In every remaining
color the normalized joint cell maximum is then
\(\le 2M^{-\alpha}/s=M^{-\alpha+o(1)}\). We do this below.
Write \(B'\) for the final count.

## 3. Actual signed carrier, even for deep prime-power digits

Independently sample \(0\le u_i<B_i\) for the chosen coordinates.
For any preassigned additive offset \(\xi\in S^{-1}\mathbb Z\),
form the genuine additive character
\[
       \lambda_{\bf u}(x)=
       e\left(x\left[\xi+\sum_{i\in\cup P_t}u_i/R_i\right]\right).
\]
These are \(M\) distinct frequencies modulo one: on each
prime-power component the selected frequency digits are in
disjoint reversed positions; the whole small CRT blocks are
independent of them. The possible unused part needs no digit.
For arbitrary complex weights \(|w|\le1\) on the final actual
books, fixed before this draw, and any retained color \(c\),
\[
   \mathbb E_{\bf u}
    \left|\mathbb E_{\rm final}[w\lambda_{\bf u}(x)\mid c]\right|^2
                         \le M^{-\alpha+o(1)} .                \tag{5}
\]
The same holds for every higher even moment and for the whole
row by convexity with the true final color weights.

Indeed the absolute normalized character kernel between \(x,x'\)
for block \(i\) is at most
\(\min(1,(2B_i\|(x-x')/R_i\|)^{-1})\), with value 1 at zero.
For fixed \(D_i(x)\) and any \(D_i(x')\) of cyclic distance
\(d\ge2\), this is at most \(1/(2(d-1))\), including the real
within-bin error. Summing the bounds over the possible second
digits costs \(O(1+\log B_i)\). Apply the joint cell maximum
to the second book and multiply **these deterministic bounds**,
not marginal probabilities. The loss is at most
\(\prod_i O(1+\log B_i)=M^{o(1)}\) by (2).
This proves (5), even when several selected blocks are different
depths of a single prime.

One can require primitive frequency at \(S\) by choosing \(\xi\)
to be zero on the prime-power components with their top digit
selected, and to give numerator one there when that digit is
unselected (CRT component coordinates). On selected top digits
keep only choices with unit numerator. The remaining fraction is
at least \(\phi(S)/S\gg1/\log(2y)\), by the elementary Mertens
product estimate and smoothness; this is \(M^{-o(1)}\).
This operation does not require unit roots, though the strict
source already provides them.

On the top squarefree version one can instead set \(\xi=0\)
and take the frequency primitive at the genuine divisor
\(Q=\prod_{i\in\cup P_t}p_i=M\). Here the selected digits
recover the whole residue at \(Q\). Formula (5) follows also
by ordinary Parseval. For \(R\mid Q,\ Q/R\le Q^{\alpha/4}\)
the conditional maximum at \(R\) is at most
\(Q^{-3\alpha/4+o(1)}\), by counting lifts. Given all but
one independent final draw of a fixed color, a nonzero linear
relation with a coefficient \(0<|a|\le Q^{\alpha/8}\) restricts
the last draw modulo \(R/(a,R)\). Its probability is at most
\(Q^{-5\alpha/8+o(1)}\). Even the union over all such \(R\)
costs just \(Q^{o(1)}\), not a \(T^{o(1)}\) loss. This is
a small-label statement **after selection and pruning**,
not an assertion for all small divisors on the original list.

## 4. Mass bookkeeping and the remaining obstruction

For a collection of good rows let the packet choices be fixed
separately on each row and let \(A_{h,S}\) be the resulting
random signed **sum** of its retained books. Correlation of
draws across different rows is immaterial as long as each has
the prescribed marginal. Parseval in \(h\) gives
\[
 \mathbb E\sum_S\int_0^1
 \left|\sum_h S^{\gamma/2} A_{h,S}e(h\theta)\right|^2d\theta
 \le \sum_{h,S} S^\gamma (B'_{h,S})^2 M_{h,S}^{-\alpha+o(1)}.
\]
The unphased retained counts carry at least a fixed fraction
of the good mass for one packet. There is no cost for a union
over fictitious packet menus. Conversely the selected mask
need not be a product of two fixed root weights.

There is a common-divisor variant for one packet on a cluster.
Suppose all the \(S_*\)'s from §1 lie in a single squarefree
top-prime label \(S_0\) with \(\omega(S_0)\le C L/\log y\).
Sample \(j\) distinct primes of \(S_0\). For each actual row
the probability that they lie in \(S_*\) is at least
\(\exp(-O_{\eta,C}(j))\) by the ratio of binomial counts and
\(\log S_*\gg_\eta L\). Conditional on inclusion a fixed
fraction are good by §2. Averaging the unphased retained square
mass thus supplies one fixed \(Q\) retaining a \(Q^{-o(1)}\)
fraction in the cluster with (5). Nothing here supplies that
cluster globally on an arbitrary diffuse label bank.

In particular [CRT §13](polylog-friable-energy-crt-transversality.md#13-a-native-signed-moment-consequence-not-a-constant-mode-comparison)'s
random-divisor difficulty can be bypassed for these adaptive
tests. The protected common-frequency diagonal is **not**
a sample of two independent side frequencies. Neither (5) nor
the common-divisor variant bounds that diagonal or provides the
missing weighted rank comparison in CRT §14.

Finite replay:

    python3 -B experiments/polylog_friable_native_packets.py
