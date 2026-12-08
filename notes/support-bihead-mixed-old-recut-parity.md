# Simultaneous real recut parity on the old literal native phases

**Scalar eighth moment remains open.** The symmetry below uses the same actual eight roots, the old native prime and the literal \(H',I\), not a phase evaluated at a fresh prime. It is a forced null only for a stated recut-invariant measure (or its even component), not a claim that the selected old winner is recut-invariant. It also shows why formal duplicate orientations cannot manufacture a positive excess above the physical diagonal.

## 1. Actual involution, signed lag, and exact words

Write true score rows \(E=(a,y;A,Y)\), \(F=(b,v;B,V)\) with common \(C=G-L\), \(G=f(a)-f(y)\), \(L=f(A)-f(Y)\), and the signed physical gaps
\[
             j=a-y,\quad r=A-Y,\quad k=b-v,\quad s=B-V.
\]
Put \(t=G(E)-G(F)\ne0\). Apply the same real recut to **both** rows:
\[
       E^\flat=(Y,A;y,a),\qquad F^\flat=(V,B;v,b).
\]
It is a fixed-point-free involution on private ordered octets using exactly their old roots. It preserves \(C\), sends both upper scores to \(C-G\), and sends \(t\) to \(-t\). It preserves the unsigned lag and all of its prime factors, so an old native \(p\) and a fresh packet attached by divisibility still genuinely divide the corresponding lag. An assigned prime chosen by additional asymmetric rules need not be retained; that compatibility is part of the measure hypothesis.

Write \(h=H'\), \(B_*=C(jk-rs)\), \(H=B_*/[(j-r)(k-s)]\), \(I=B_*(j-r)(k-s)ks\), matching the [old pooled four-index notation](https://github.com/Su-long-ai/math/blob/eaadb1d2617ba1bb5cc34fda37450df7088e89c9/checkpoints/original-pooled-wholly-shallow-literal-sidon-bank.md). Let \(d_a=a-b,\ d_y=y-v,\ d_A=A-B,\ d_Y=Y-V\). The literal alternate additive port is
\[
       h=\big(f(a)-f(b)-f(A)+f(B)\big)
                    \frac{d_ad_y-d_Ad_Y}{(d_a-d_A)(d_y-d_Y)}.
\]
Under the recut \((d_a,d_y,d_A,d_Y)\mapsto(d_Y,d_A,d_y,d_a)\). The bracket numerator changes sign, the denominator is unchanged, and the first score factor changes sign because the exact two \(C\)'s agree. Hence \(h^\flat=h\) as a rational number, not just modulo one convenient prime. Also \((j,r,k,s)\mapsto(-r,-j,-s,-k)\), so the score correction mixed determinant and all three canonical tame coordinates satisfy
\[
                (B_*,H,I)^\flat=-(B_*,H,I).                   \tag{1}
\]
All unit/pole flags of these exact coordinates are preserved. On a genuine fresh packet of the lag the vanishing of \(jk-rs\) and all four gap unit tests are equally preserved. In particular *measuring* the same fresh \(h\) cannot distinguish the paired old odd phases.

This is a simultaneous recut, not the illegal replacement of one source at fixed old target. The old outer box \((C,G\bmod Q)\) moves to \((C,C-G\bmod Q)\); it stays fixed if \(2G=C\bmod Q\). The finer named native score cell likewise moves to \(C-G\bmod p\) and need not be fixed. A restriction to one signed half \(t>0\) also breaks the involution. The identities do not assert that the existing old selector, its prefix vocabularies, or per-cell sampler is invariant.

## 2. Actual character parity and the two honest self terms

At a true old prime, fix any additive character (principal or nonprincipal), and let
\[
             \Phi_p=e_p(\xi_p h)\chi_{p,b_1}(I)
                       \chi_{p,b_2}(H)\chi_{p,b_3}(B_*),
\]
using the original convention of a specified primitive generator for each prime and the same ordinary indices \(b_i\). By (1),
\[
             \Phi_p^\flat=(-1)^{b_1+b_2+b_3}\Phi_p.
\]
The original old phase \(\psi_0=e_Q(\xi h)\chi_Q(I)\) likewise satisfies
\(\psi_0^\flat=\chi_Q(-1)\psi_0\) on a common old live chart. No claim of parity of the magnitude of a nonprincipal coefficient is needed.

On actual raw marked weights \(\mu\), extend them by zero to the full union with their recuts, retaining the true labels on either orientation. For any tested invariant collection of boxes and mark supports, if \(\Psi^\flat=\epsilon \Psi\) with \(\epsilon=\pm1\), then exactly
\[
          \sum \mu\,\Psi = \tfrac12 \sum (\mu+\epsilon\mu^\flat)\Psi . \tag{2}
\]
Thus an odd probe sees only the antisymmetric part of the measure. If the measure and all tags used by the chosen frequencies are symmetric, the ungauged old-linear signal for odd combined parity vanishes, even when every edge has the genuine mixed guard at its fresh packet. Conversely, no conclusion is drawn for a single non-invariant box or arbitrary pair mask. In the ungauged **even** modes the two recuts are identical, but they are copies of the same eight physical roots. Counting them as independent off-diagonal excess is false: their cross term belongs to the physical-orbit self once the duplicate role labels are removed.

If the real source and target weights are invariant and the old row polarization is chosen first from \(\psi_0\), concretely
\[
 g(E)=\overline{\sum_F w_F\psi_0(E,F)}
                  \big/\left|\sum_F w_F\psi_0(E,F)\right|
\]
(with any compatible even/odd convention on zero rows), then \(g(E^\flat)=\chi_Q(-1)g(E)\) by the exact target recut bijection. This cancels the old parity in the product \(g(E)\psi_0\Phi_p\); an odd *additional native* probe still vanishes on that same recut-invariant measure. A new source gauge chosen after seeing the native frequency can break this conclusion. No parity argument produces a genuine old-\(p\) above-self excess after that adaptation, or rules one out on the selected asymmetric stock.

## 3. Exact physical fixtures, with deliberately different scopes

The [regression](../experiments/check_bihead_mixed_old_recut_parity.js) tests the following independently.

* For the pure cube, source \((49,1;147,3)\) and target \((342,70;683,651)\) have exact \(C=-3058848\), old \(Q=7\), assigned native \(p=131\), fresh \(q=11\), and absolute lag \(39541040\) divisible by all three. Both actual orientations stay in the same true old \(Q\)-box. The literal old \((h,I)\) is live at \(7\) and \(131\); \(h\) is live and the mixed factor vanishes at \(11\). At \(131\) the two recuts have the **same** \(h=45\) and opposite unit \(I=98,33=-98\); at \(7\) both have \(h=3\) and \(I=3,4=-3\); both have the same actual \(h=6\bmod 11\). Choose a nonprincipal even tame old character at \(7\) of order three and any nonprincipal additive old frequency: the old phase is unchanged. The two contributions are then exact opposites for the quadratic native character modulo \(131\), for **every** additive \(\xi_p\), which can also be nonprincipal. This fixture does not claim all possible optional guards are allowed at all three primes.
* For the pure cube source \((46,8;48,24)\), target \((150,128;131,99)\), exact \(C=56\), original \(p=167\) and fresh \(q=17\), the same old-\(p\) cancellation and fresh-\(q\) mixed and \(h\)-live properties hold. Here the raw-gap, gap-square, and true cofactor guards from **both ends and both real orientations** are nonzero at \(q=17\). This witnesses that a concrete bounded menu of such unary guards does not necessarily kill the symmetry while keeping the actual fresh packet. No fully live old \(Q\)-character is asserted on this second fixture.
* Separately, the genuine source \((314,97;194,628)\) and the two distinct targets \((647,32;150,144)\) and \((647,32;73,1)\) have the same exact target upper score, the same nonzero lag, old \(p=1097\), and fresh \(q=11\). They are not the two recuts of one orbit. The fresh mixed factor vanishes and \(h=4\bmod11\) on both, while \(\chi_{1097}(I)=-1,+1\). Both ends’ three elementary first-mate guards and the fixed-source slope resonance exclusions are units at this fresh \(q\). There is also a distinct common fully live old \(Q=43\), though its two \(h\)-readings differ, so this example does not hold every old \(Q\)-phase value fixed. This is a pointwise non-identifiability result for the fresh \(h\) reading on two different physical alternatives inside one cell, not exact cancellation for every native additive mode (their \(h\bmod1097\) are different). Nor are they a two-column private-prime board with distinct exact target scores.

All tables have eight distinct true roots per edge and live literal old-\(p\) coordinates, with ambient signed raw/score injection at the listed old \(p\). They test same arithmetic labels, not a replacement completed null. Large-prime odd or even coherence on the *actual old-winner* asymmetric residue cells remains unproved.
