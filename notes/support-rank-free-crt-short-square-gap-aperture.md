# A rank-free CRT aperture for actual square-divisible raw gaps

**The unrestricted cubic eighth moment remains open.** The maximum-fibre sum for general growing-rank small-doubling sets with only the previous unit-stride exceptions is [false](support-growing-rank-square-fibre-obstruction.md). Here there is a different receiver under a numerical aperture hypothesis; exceptional primes are paid on the **true raw stock**, not on the ambient score GAP. No rank bound, modeled group or weighted colouring is required.

## A general CRT receiver for restricted stock

Let \(D\) be a finite set of ordinary integers of diameter \(O(n^C)\), contained in a finite set \(B\) with \(|B-B|\le n^{h+o(1)}\). For \(p\asymp Q=n^b\), \(b>0\), and fixed integer \(\rho\ge2\), put
\[
    M_p=\max_a |D\cap(a+p^\rho\mathbb Z)|.
\]
For any fixed integer \(k\ge1\), outside at most \(k-1\) primes of any given true bank one has
\[
   M_p\ll_{k,b,\rho} |B-B|
           \left(\frac{1+n^{C-\rho kb}}{|D|}\right)^{1/k}.       \tag{1}
\]
Indeed, for a heaviest translate \(A_p\subset D\), choose one real member of \(D\) in each occupied residue. Their translates of \(-A_p\) lie in \(B-B\) and are disjoint since their residues differ. Thus \(|D\bmod p^\rho|\le |B-B|/M_p\). For any \(k\) different primes of the bank, the ordinary CRT map of \(D\) into the product of these modular images has fibres of size at most \(1+O(n^C/Q^{\rho k})\), by the actual diameter and product modulus. If \(k\) primes exceeded a large enough constant times the right-hand side of (1), multiplying their image bounds would contradict \(|D|\). This proves (1); injectivity is not required.

In particular, provided \(|D|\ge n^{h-\epsilon}\), the **sum over the nonexceptional primes** has a fixed power saving relative to \(n^h\) whenever
\[
       h-\epsilon > kb+(C-\rho kb)_+ .
                                                               \tag{2}
\]
With fixed margin and a sufficiently small \(\epsilon>0\), the equivalent strict conditions are \(kb<h\) and \(C-h<(\rho-1)kb\). The exceptional set in (1) may depend on the genuine integer stock, cannot be declared absent, and should not be deleted from a pre-selected single-prime measurement.

## Genuine truncated square-gap energy on a compact score core

Let \(A\) be the actual one-sign injective cubic root alphabet, of size \(\asymp n\), with height \(M\asymp n^2\). Work in the fixed integral depression \(f(x)=x^3+\kappa x\), dropping its finitely many coordinate-scale prime divisors if necessary. Assume a compact *score* core \(S=f(A)\) with
\[
      |4S-4S|\le n^{h+o(1)}.
\]
For example, a containing integer set \(J\) of volume \(n^{h+o(1)}\) with subpower doubling would give this by fixed-fold Plünnecke; weak PFR or a constant-rank box is not needed.

Let \(r(d)=\#\{(x,y)\in A^2:x-y=d\}\). For \(u>0\) consider the truly restricted statistic
\[
 E_{\le u,\rho}=\sum_{\substack{0<|d|\le n^u:\\
                  p^\rho\mid d\text{ for a bank prime }p\asymp n^b}} r(d)^2 .
\]
If there is a fixed \(k\) with
\[
  h>kb+(4+u-\rho kb)_+,\qquad h> 2+u-\rho b                   \tag{3}
\]
with fixed margin, then \(E_{\le u,\rho}\le n^{h-\zeta+o(1)}\) for some fixed \(\zeta>0\). If \(u<\rho b\) with fixed margin the conclusion is of course vacuous because no such nonzero raw gap exists. Both inequalities in (3) are meaningful in nonempty ranges.

**Proof.** For two true ordered chords of the same nonzero raw gap \(d\), their score-difference sum is
\[
 z=[f(x+d)-f(x)]+[f(y+d)-f(y)],\qquad
 4z=d[3(2x+d)^2+3(2y+d)^2+2d^2+8\kappa].
\]
Thus \(|z|\ll n^{4+u}\), \(d\mid z\), and \(z\in B=2S-2S\). For \(z\ne0\) there are \(n^{o(1)}\) possible \(d\) by divisors, and then \(n^{o(1)}\) pairs of roots by the sum-of-two-squares count (including \(O(1)\) if that sum is zero). So each such integer \(z\) is worth at most \(n^{o(1)}\). The \(z=0\) contribution is at most \(n^{u-(\rho-1)b+o(1)}\) by the same count for each nonzero \(d\) and the sum of \(O(n^u/p^\rho)\) signed lengths across the real bank. This exponent is below \(h\) under (3), e.g. by the second inequality if \(b\le2\); larger \(b\) makes the range empty for \(u\le2+o(1)\).

Take \(D=(B\cap[-C_f n^{4+u},C_f n^{4+u}])\setminus\{0\}\). If \(|D|\le n^{h-\epsilon}\) for a suitably small fixed \(\epsilon\), total nonzero-\(z\) counting already pays the whole branch (each \(z\) counts only \(n^{o(1)}\) true records). Otherwise apply (1)–(2) with \(C=4+u\). Its nonexceptional largest-fibre sum bounds the union of all nonzero \(z\) divisible by a genuine bank prime power. For the at most \(k-1\) exceptional primes, *ignore \(z\) altogether*: the true raw bound \(r(d)\le n\), with \(O(n^u/p^\rho)\) candidate lengths per prime, gives \(E_{\rm exceptional}\ll_k n^{2+u-\rho b}\), covered by (3). This treats the exceptional bank without any assumptions on its stock or prime independence. A product larger than the true \(d\)-height contributes no nonzero gaps.

**Visible numerical regimes.** If \(h=3-\delta\), \(\rho=2\), \(b=1/2+\beta\), then taking \(k=5\) gives, for instance, the nonvacuous strip \(1+2\beta<u<1+10\beta\) when \(\delta+5\beta<1/2\), with fixed margins (and \(2+u-2b<h\) enforced if necessary). The full CRT condition is wider than this illustrative strip: it also allows \(4+u>2kb\) while \(4+u-h<kb<h\). For deeper prime powers the full height \(C=6\) can pass (2) if \(6-h<(\rho-1)kb<(\rho-1)h\), with enough true raw gaps and the exceptional cost still checked. In contrast the unrestricted full score-height \(C=6,\rho=2,h\le3\) cannot satisfy (2) for any \(k\). In the pinned stationary branch the existing lower uses lengths up to the full \(M\); an additional concentration on this short-length strip is **not** assumed or supplied by this receiver.

## Same receiver even for long gaps when the true quotient has a small menu

One can take \(d=m p^\rho\) with **arbitrarily large** signed true \(m\) subject to \(|d|\ll M\), rather than requiring a short gap. Suppose all such measurements use a prescribed menu \(\mathcal M\) of at most \(n^{\omega+o(1)}\) possible nonzero integers \(m\). There is no restriction on the magnitude of a value in the menu beyond the physical height. Then the corresponding true raw energy is \(n^{h-\zeta+o(1)}\), again without properness or rank, whenever a fixed integer \(k\) has
\[
    h-\omega>kb+(4+\rho b-\rho kb)_+,\qquad h>2+\omega       \tag{4}
\]
with fixed margin. If \(p^\rho\) exceeds the raw height range, there are no nonzero records.

For fixed \(m\) replace the genuine integer \(z\ne0\) by \(z/m\). For any of its physical measurements, \(p^\rho\mid z/m\) and \(|z/m|\ll M^2 p^\rho\), even when \(|m|\) is a large power. Define \(D_m\) from *all* nonzero \(z\in2S-2S\) satisfying \(m\mid z\) and this band height bound. Each difference of two members of \(D_m\) is \(v/m\) for \(v\in(4S-4S)\cap m\mathbb Z\). Hence
\[
        \sum_{m\in\mathcal M}|D_m-D_m|\ll n^{h+o(1)}+|\mathcal M|:
\]
every nonzero \(v\) has \(n^{o(1)}\) signed divisors, and zero costs one per nonempty \(D_m\). There is no extraneous factor \(|\mathcal M|\) multiplying \(n^h\).

Choose \(\epsilon>\omega\) close enough to \(\omega\) to retain (4). Menus with \(|D_m|\le n^{h-\epsilon}\) cost at most \(n^{h-\epsilon+\omega+o(1)}\) true nonzero records, because each such value recovers a definite \(z\) and the same divisor-square bound applies. For larger \(D_m\) apply (1) with \(B=D_m\), \(C=4+\rho b\). Summing the ordinary largest-fibre bounds over \(m\) uses the displayed difference-stock inequality and gives a fixed-power saving by (4). There may be different exceptional primes at different \(m\)'s; for each \(m\) there are at most \(k-1\), and one such true \(p\) fixes the single length \(d=m p^\rho\). All of these raw energies cost \(O_k(n^2|\mathcal M|)\) in total, with no shift/gauge or score-container estimate. For \(z=0\), each fixed \((m,p)\) is worth only \(n^{o(1)}\), giving \(n^{b+\omega+o(1)}\), smaller than \(n^{2+\omega}\) in the nonempty range. This proves the claim.

For example \(b=1/2+\beta,\rho=2,h=3-\delta,k=5\) works for a subpower menu when \(\delta+5\beta<1/2\). The menu can contain physically long gaps since it is a menu of quotients, not a maximum \(|d|\). A colour that fixes length separately after fixing each prime does **not** give the same small menu of quotients across the genuine prime bank.
