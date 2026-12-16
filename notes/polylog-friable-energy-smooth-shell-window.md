# A small smooth shell removes the auxiliary window prime

16 December 2026 UTC. **Proved absolute false-term estimate relative
to the proper strict envelope. No signed paired upper.** This
changes the root shore of the [hybrid window](polylog-friable-energy-hybrid-reciprocal-window.md),
not just its auxiliary-prime exponent. A real shell at the square
root permits an arbitrary signed band of frequencies of width
\(T^{-.055}\), with **no** auxiliary modular average. The full
native shell permits width \(T^{-.12}\).

## 1. Actual data and root gate

Freeze \(y=(\log X)^{3/2}\) and a macroscopic height \(T=X^{\Omega(1)}\).
Use smooth positive roots through \(T\), on the orientation
\(h=x-x'>0\), with \((x,x')=1\), and denote their actual
multiplicity by \(r(h)\). Put \(h_B=\prod_{p\le y}p^{v_p(h)}\).
We use \(\beta=.7498,\ \gamma=.334,\ \beta'=.7496\), and
\(K_\gamma\ge1\) the **proper primitive** strict score envelope
of the [restricted trace note](polylog-friable-energy-restricted-label-trace.md),
with the full smooth label menu. It is not claimed bounded.
A fixed \(O(1)\) threshold \(C_0\) suffices for
\[
       \sum_{h:\ r(h)>C_0} h_B^\gamma r(h)^2
                        \ll X^{o(1)}K_\gamma T^\beta .          \tag{1}
\]
Indeed on a high row a fixed positive proportion of ordered
pairs are proper, as only \(O(1)\) partners of each book are
improper. The primitive condition makes the entire \(h_B\) a
unit label. We do **not** assume a full linear trace or a
full difference square estimate at this \(\gamma\).

Use any positive score list \(m=dk=djq\le O(T)\) with
\(D\le d\le 2D,\ D=T^\nu,\ .62\le\nu\le .754\),
\(d\) smooth and \(1\le k\le U=O(T/D)\). All scores have at
most \(X^{o(1)}\) factorizations, including actual divisor
choices for \(q,j\). In particular one can take the ordinary
\(q\)-interval from the [true score trim](polylog-friable-energy-trace-marked-cycles.md)
on the positive side. One can also use **all** integer
\(1\le k\le U\). There is no roughness assumption in the
following counts.

Set \(A=T^\lambda\le D,\ H=T^\sigma\), with
\[
                 \lambda>1-\nu+\sigma,\qquad \sigma>0.         \tag{2}
\]
Keep the root-side weight
\[
     L_A(h)=\sum_{\substack{A\le a\le yA\\a\ \mathrm{smooth}\\a\mid h}}1 .
\]
For \(h\ne0\) this is \(X^{o(1)}\). Every actual hit \(h=dk\)
has \(L_A(h)\ge1\) by greedy multiplication inside \(d\).
It suffices for an upper bound to use this positive enlargement.
This gate is independent of the score \(d\) and may remain
on the root side of Fourier separation. For the false count
alone one can equally use the indicator \(h_B\ge A\).

## 2. Two elementary counts for the same false stock

For a nonzero fixed integer \(\Delta\) of size \(O(H)\), the
number of scores with \(h=dk+\Delta>0,\ h_B\ge A\) is
\[
                               \ll X^{o(1)}T^{1/3}.            \tag{3}
\]
Choose a true smooth divisor \(a\mid h\) with \(A\le a\le yA\)
and let \(g\) be its entire part supported on primes of
\(|\Delta|\). There are only \(X^{o(1)}\) possibilities for \(g\).
For example the number of allowed primes is
\(O(\log X/\log\log X)\); for primes at most
\(\sqrt{\log X}\) count exponent choices separately, and at
larger primes use stars and bars on \(O(\log X/\log\log X)\)
prime occurrences. This works also for \(|\Delta|=1\).

For each of the \(X^{o(1)}D^{1/3}\) choices of \(d\), put
\(e=(d,g)\). Then \(e\mid\Delta\), since \(g\mid h\).
Choose a greedy divisor \(l\mid a/g\) at scale
\[
              Z=\max(1,Ue/g),\qquad Z\le l\le y Z.
\]
Take \(l=1\) if \(Z=1\); otherwise \(a/g\ge Ue/g\) by (2).
There are at most \(X^{o(1)}U^{1/3}\) choices. We have
\((l,\Delta)=1\) and therefore \((l,d)=1\), as \(l\mid h\).
Now \(dk\equiv-\Delta\bmod gl\) fixes \(k\) modulo
\(gl/e\ge U\), hence leaves \(O(1)\) integer choices.
There was no need to guess the unused part of \(a\).
This proves (3), including the cases of repeated factors in
\(d,a,\Delta\).

At any fixed \(h\) the number \(W(h)\) of score words with
\(0<|h-dk|\le C H\), for any fixed \(C\), satisfies
\[
                         W(h)\ll X^{o(1)}H^{1/3}.              \tag{4}
\]
Indeed each such score carries a smooth divisor of \(d\)
in \([2CH+1,y(2CH+1)]\); a fixed such divisor identifies at
most one integer of the interval. Restore true multiplicities.
The bound does not need \(h_B\ge A\).

Apply (3) and (4) together:
\[
    \sum_{h_B\ge A} W(h)\ll X^{o(1)}HT^{1/3},\qquad
    \sum_{h_B\ge A} W(h)^2\ll X^{o(1)}H^{4/3}T^{1/3}.
\]
Multiplying by the actual root count, the low rows use the first
bound and the high ones use (1) and the second. The absolute
false stock, even with arbitrary bounded weights on individual
root and score words fixed on the physical window, is thus
\[
 \boxed{\displaystyle
 \sum_{h>0} L_A(h)r(h)W(h)
 \ll X^{o(1)}
 \left(HT^{1/3}+
 K_\gamma^{1/2}H^{2/3}T^{1/6+\beta/2}A^{-\gamma/2}\right).}      \tag{5}
\]

Against the trace scale \(K_\gamma T^{e_\nu}\),
\(e_\nu=.7496-.334\nu\), the two choices
\[
       (\lambda,\sigma)=(1/2,.055)
              \quad\text{or}\quad (\nu,.12)
\]
both have a uniform fixed power margin. The worst high-row
margins are respectively \(.00303066\ldots\) and
\(.00211533\ldots\), at \(\nu=.754\). The inequalities
are strict, so the same conclusion with margin \(>.002\)
holds if \(H\) is enlarged to \(HT^{.0001}\).
This is not an application of the unrestricted trace at .334.

## 3. Exact signed bands and the surviving paired estimate

Let \(\psi\) be any fixed smooth compactly supported function
on the real line of integral 1, possibly signed and supported
away from zero. Write \(e(u)=\exp(2\pi i u)\) and
\(w(z)=\int\psi(v)e(vz)\,dv\). For any real \(\theta_0\), put
\[
 R_A(\theta)=\sum_{h>0}L_A(h)r(h)e(h\theta),\qquad
 S(\theta)=\sum_{d,k} e(dk\theta)
\]
with the actual score multiplicities. Then **uniformly in the
center**, including a center chosen after seeing the stock,
\[
 \begin{split}
 &\int_{\mathbb R} H\psi(H(\theta-\theta_0))
                   R_A(\theta)\overline{S(\theta)}\,d\theta\\
 &\qquad=\sum_{d,k} L_A(dk)r(dk)
            +O\left(X^{o(1)}K_\gamma T^{e_\nu-.002}\right).    \tag{6}
 \end{split}
\]
Each literal difference \(h-dk\) receives
\(w((h-dk)/H)e((h-dk)\theta_0)\), equal to 1 on hits.
Up to \(HT^{.0001}\) on the false side use (5); beyond this
the Schwartz decay pays any fixed power after the polynomial
population count. In particular the signed integral need not
be estimated by discarding its signs in advance. One can use
the analogous Mellin transform in a positive dyad
\(h,dk\asymp V\), with the real log argument
\((V/H)\log(h/(dk))\) and a common Mellin center. Fixed smooth
cutoffs preserve the bound. An arbitrary frequency-dependent
mask need not have a localized inverse transform; (5) does
not license such a replacement.

For an untrimmed primitive root stock the gate in (6) can
be written with literal root polynomials. Let
\(F_M(\theta)=\sum_{n\le M,\ n\ {\rm smooth}} e(n\theta)\).
The two-sided version including \(h=0\) is
\[
 \sum_{a\ {\rm smooth},\ A\le a\le yA}\frac1a
 \sum_{u\bmod a}\sum_{\substack{g\le T\\g\ {\rm smooth}}}
       \mu(g)\left|F_{T/g}\left(g(\theta+u/a)\right)\right|^2.
                                                               \tag{7}
\]
This is Möbius inversion on the genuine gcd, then projection
onto \(a\mid h\). Replacing \(R_A\) by (7) in (6) adds only
arbitrary-power-small tails: \(dk\ge D\gg HT^{.0001}\),
so \(h\le0\) never reaches the true window. In particular
\(L_A(0)\) is **not** charged as a divisor-many quantity.
The shell has not been omitted, and no coefficient of a
generically masked root stock is here replaced by a square.

The remaining problem is to bound the signed inner product
in (6) below its trace scale, uniformly on the surviving
ordinary quotient range. A lower bound for the paired mass
on every short band is a necessary consequence of a trace
failure, not a cancellation estimate. The mere geometric
sum in the ordinary variable, or positivity of the diagonal,
does not supply the missing upper.

Finite replay:

    python3 -B experiments/polylog_friable_smooth_shell_window.py
