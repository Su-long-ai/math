# Low-prime bank exclusion on the true extremal energy stock

18 December 2026 UTC. **A fixed-power relative discard, not an
upper bound on the retained energy.**

Freeze \(y=(\log X)^{3/2}\), with \(T\) a fixed-power-scale height
in \(X\). Write \(A(H)\) for the full smooth stock at height \(H\),
or the squarefree smooth stock throughout. Suppose its true ordered
energy has the height envelope
\[
 E=E^+(A(T))\ge T^\beta,\qquad
 E^+(A(H))\le E(H/T)^\beta\quad(1\le H\le T),
 \qquad 2/3<\beta<3/4 .
\]
As usual \(|A(H)|\le T^{o(1)}H^{1/3}\) on the frozen cutoff.
We count positive original equal-sum words from \(A(T)\);
any further actual restriction can only reduce the source mass.

## 1. A bank condition for one arbitrary physical root

Let \(\mathcal B\subseteq\{p:p\le y\}\) be fixed in advance
(possibly depending on \(T\)), and set
\(n_{\mathcal B}=\prod_{p\in\mathcal B}p^{v_p(n)}\).
Assume that for some fixed \(0<\alpha<\beta/3\),
\[
          \prod_{p\in\mathcal B}(1-p^{-\alpha})^{-1}=T^{o(1)}.
                                                               \tag{1}
\]
For each fixed \(\eta>0\), words with
\(n_{\mathcal B}\ge T^\eta\) at any specified physical slot
have total mass \(\ll E T^{-\delta+o(1)}\) for some
\(\delta>0\). The same holds for the union over the four slots.

Fix that slot and reorder it as a first summand. Choose a small
fixed \(\rho\in(0,\eta)\), let \(U=T^\rho\), and greedily assign
one actual divisor \(D\in[U,yU]\) from the bank part of that root.
By Rankin from (1), the number \(K\) of possible labels is at most
\(U^\alpha T^{o(1)}\). Put
\(A_D=\{n\in A(T):D\mid n\}\) and \(A=A(T)\).
If \(M_D\) counts the assigned source words, Cauchy at the same
actual sum \(s\) gives
\[
  M_D^2\le E\sum_s r_{A_D+A}(s)^2
       =E\sum_h r_{A_D-A_D}(h)r_{A-A}(h).                     \tag{2}
\]
Here \(r_{B+C}\) and \(r_{B-C}\) are actual pair counts for the
specified sum or difference. The final transpose follows by
equating two actual sums, not by replacing the source with a
modular equality.

For \(h=0\), the inner count is \(|A_D||A|\), so its sum over
labels is at most \(K T^{2/3+o(1)}U^{-1/3}\).
For \(h\ne0\) write \(h=Dj\). The marked side is bounded by
\(r_{A(T/U)-A(T/U)}(j)\) after genuine division and enlargement.
Cauchy on \((D,j)\) costs \(K E(T/U)\) on the short square
sum and \(T^{o(1)}E\) on the other: every real nonzero \(Dj\)
has only divisor-many \(D\). Thus the nonzero sum in (2), before
the factor \(E\), costs at most \(T^{o(1)}E K^{1/2}U^{-\beta/2}\).
Using \((\sum_D M_D)^2\le K\sum_D M_D^2\), the relative mass is
\[
 \frac{\sum_D M_D}{E}
 \ll T^{o(1)}
 \left(U^{(3\alpha-\beta)/4}
          +T^{1/3-\beta/2}U^{\alpha-1/6}\right).              \tag{3}
\]
Both exponents are negative for sufficiently small fixed \(\rho\).
No squarefree mark, unit restriction, or shared-support trim is
needed for this **single-slot** statement. The two Cauchy bounds
are the mechanism of the [earlier marked-row argument](polylog-friable-energy-unweighted-marked-rows.md);
the new use is the bank upper bound on the assigned label inventory.

For the initial bank \(p\le(\log T)^\kappa\), (1) follows
whenever \(1-1/\kappa<\alpha<\beta/3\): bound the logarithm
of the Euler product by \(O_\alpha((\log T)^{\kappa(1-\alpha)})\).
The limiting boundary as \(\beta\) approaches \(3/4\) is
\(\kappa<4/3\). This says that any fixed polynomial-sized
low-bank part is relative power-small, not just that a root
has some prime factors above the boundary. Direct one-root
divisibility Hölder and Rankin instead need
\(1-1/\kappa<\beta/4\), tending only to \(\kappa<16/13\).

More generally, if all bank primes are at least
\((\log T)^\lambda\) and their number is at most
\((\log T)^\omega\), the log of the product in (1) is
\(O_\alpha((\log T)^{\omega-\lambda\alpha})\). Hence
\(\omega<1+\lambda\beta/3\) suffices. For top-end banks with
\(\lambda\) close to \(3/2\) this permits any strict margin
below \(11/8\) at the limiting \(\beta\). One may take a union
over \(T^{o(1)}\) **preassigned** banks, with uniform strict margins
and uniform Euler bounds; this is not a claim about banks chosen
adaptively from each source word.

## 2. Two actual physical slots, possibly in different banks

Suppose both selected slots carry polynomial-sized parts from
their respective banks. Choose \(\tau>0\) small compared to
both required part exponents. Discard words where the actual
gcd of the two selected roots, or either maximal square root
\(e\) with \(e^2\) dividing its selected root, exceeds \(T^\tau\).
Four-factor Hölder and the height envelope give probabilities
at most \(d^{-\beta/2}\) for a fixed shared divisor \(d\)
and for a fixed square divisor \(d^2\) of one root. The actual
smooth divisor tail is power-small by Rankin at a fixed point
between \(1/3\) and \(\beta/2\). For a remaining root
\(n=e^2n_0\), with \(n_0\) squarefree, its **entire** part on
shared prime support is at most \(e^2\operatorname{rad}(g)
\le T^{3\tau}\), where \(g\) is the true pair gcd. Thus removing
shared support leaves polynomial-sized private bank parts even
for asymmetric valuations.

Extract genuinely coprime marks \(D\in[U,yU]\), \(C\in[V,yV]\)
from these two private parts. If the selected roots were on the
same original shore use their sum; if they were on opposite
shores use their signed difference and the corresponding
difference on the other shore. In both cases (2) holds with
the two marked stocks on one side. The true \(h=0\) debit is now
\(|A_D||A_C|\ll T^{2/3+o(1)}(UV)^{-1/3}\) per label pair.
For nonzero \(h=DCj\), the two enlarged actual gap counts are
\(r_{A(T/U)-A(T/U)}(Cj)\) and
\(r_{A(T/V)-A(T/V)}(Dj)\). The adjacency matrix of the actual
coprime label-pair menu of size \(K\) has Frobenius norm
\(K^{1/2}\). Apply it at each same nonzero integer \(j\), then
Cauchy and divisor recovery on each of the two genuine scaled
gaps. This bounds their nonzero sum by
\(T^{o(1)} K^{1/2}E(UV)^{-\beta/2}\). Consequently the relative
two-slot mass, apart from the already paid trims, is
\[
 \ll T^{o(1)}
     \left(K^{3/4}(UV)^{-\beta/4}
             +K T^{1/3-\beta/2}(UV)^{-1/6}\right).           \tag{4}
\]
This is the same genuine coupled-array Schur bound as in the
[earlier two-mark receiver](polylog-friable-energy-coupled-marked-rows.md),
now with the actual restricted bank menus. For banks satisfying
(1) with exponents \(\alpha_1,\alpha_2\), take
\(K\le T^{o(1)}U^{\alpha_1}V^{\alpha_2}\) and choose both fixed
positive powers small enough to pay the diagonal. This covers
any two physical slots, and in equal banks its nonzero threshold
is again \(\alpha<\beta/3\).

The exclusion steers actual marks away from these small banks;
it does not supply cancellation between the remaining high-bank
labels or lower the full original energy.
