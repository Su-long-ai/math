# Six actual cutoff scales for the signed native gap residual

2026-12-15 UTC. **Finite exact evidence, not an asymptotic estimate.**

This tests the same signed receiver as the
[native dilation note](polylog-friable-energy-dilation-alias-receivers.md#1-an-exact-first-root-factor-removes-the-late-diagonal-assumption).
The experiment uses all even y-smooth integers in \((T/2,T]\),
\(y=\lfloor(\log T)^{3/2}\rfloor\), actual squarefree odd
smooth marks \(q\in[Q,2Q]\), \(Q=\lceil T^{0.405}\rceil\), only
when the mark divides a true root, and genuine greedy prefix
\(u\ge Z=\lceil T^{5/8}\rceil\) with literal complementary v.
Keep only q-unit values in the three unmarked root slots and the
corresponding actual factors. The enlarged early and late stocks
are their separate genuine factor inventories. At the first five
scales, all such marks are included. The largest scale keeps only
marks whose every prime exceeds y/2; it is **not** a full-bank
measurement. There are no user computer or live service inputs.

## Exact ledger

Modular histograms give \(r_q\) and
\(B_q(s)=\sum_{u\in U_q}r_q(us)\) on the true units. Fold **this
same histogram**, without adding nonunits, onto each \(d\mid q\),
with squared norm \(H_d\). Then
\[
 \varphi(q)|U_q|^2 D(q)=
             \sum_{d\mid q}\mu(q/d)\varphi(d) H_d.
\]
For the selected actual q, integer NTT on the original even
roots verifies the real gap counts and their q-fold.
For literal \(uh'=u'h\ne0\), reduce the two multiplier
integers by their actual gcd, sum the common real gap, and
call the exact unnormalized term \(S_0\).
Its primitive numerator is
\(\prod_{p\mid q}(p-2)S_0\); the **signed** nonzero alias
numerator is \(\sum_{d\mid q}\mu(q/d)\varphi(d)(H_d-S_0)\).
They add exactly to the same \(D(q)\). The smallest check
also independently enumerates the literal product addresses.
Every fold has \(H_d\ge S_0\), but the signed sum of the
nonnegative alias pieces need not be nonnegative.

The same physical v stock gives a signed primitive cubic
\[
   \Gamma_q=\frac1{\varphi(q)}\sum_{d\mid q}
        \mu(q/d)\varphi(d)\sum_{r\bmod d}V_d(r)B_d(-r).
\]
Cauchy gives the genuine \(|U_q|\sqrt{|V_q|D(q)}\), and
the code also checks the relaxed positive congruence count
against independently computed **actual** marked integer words
on the NTT samples. The raw native cubic is an exact marked
congruence mode, not the original literal equality count.

## Replayed results

[Exact GitHub Actions job](https://github.com/Su-long-ai/math/actions/runs/49669220104/job/152988542462) succeeded. Average D below
uses the normalized early factor law at each q; \(D/T^{0.68833\ldots}\)
uses the benchmark from the receiver at \(\epsilon=.03\).

| \(T\) | \(y\) | marks | average \(D\) | \(D/T^{0.68833\ldots}\) | bank sum of \(\lvert\Gamma_q\rvert\) |
|---:|---:|---:|---:|---:|---:|
| \(2^{10}\) | 18 | 3 | 2.398 | .02031 | 50.5 |
| \(2^{14}\) | 30 | 10 | 23.671 | .02974 | 1,774.98 |
| \(2^{16}\) | 36 | 12 | 47.127 | .02280 | 3,288.35 |
| \(2^{18}\) | 44 | 21 | 189.211 | .03525 | 79,567.96 |
| \(2^{20}\) | 51 | 29 | 506.069 | .03631 | 241,786.10 |
| \(2^{24}\) | 67 | 2 strict top | 6,744.195 | .07177 | 267,018.26 |

On all eleven literal samples the total nonzero signed alias
is **negative**. At \(T=2^{20},q=403\) the primitive exact
component is \(24{,}348{,}311.99\) and the signed alias is
\(-24{,}347{,}333.85\), so the surviving moment is only
\(4.0173\cdot10^{-5}\) of the exact physical part. The positive
uncentered principal budget at the same q is \(7.8536\cdot10^{11}\).
This is strong cancellation in this finite ledger, not a
lower bound for alias size at other q or T.
At \(T=2^{20}\) the bank's Cauchy upper is \(5.9720\cdot10^6\),
whereas its signed absolute sum is \(2.4179\cdot10^5\);
the first-pass Cauchy is conservative even after the signed
projection. These small-scale smooth populations and actual
count of mark coverage are far from their asymptotic powers
(the last strict bank covers only 1,478 of 45,046 roots).
Neither the normalized displayed ratios nor the actual
sample energies prove or disprove a fixed asymptotic power.

**Next falsifiable test.** Explain the signed cancellation
using the original undecorated gap and early factor law,
or maintain the unit primitive weights all the way to
\(\Gamma_q\) and pay it directly. Any claim that the
positive absolute alias inventory is a necessary cost of the
signed receiver is already wrong on these true samples.
Source: [multi-scale C++ ledger](../experiments/polylog_friable_native_alias_scale.cpp).
