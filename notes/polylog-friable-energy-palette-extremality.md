# Arbitrary-prime-palette extremality and genuinely close independent marks

2026-12-15 UTC · **A uniform covering result and a true rank
cleanup. It does not supply a second relation on the remaining
cofactor tuples.**

Let the original ambient height be \(X_0\) and
\(y_0=\lfloor(\log X_0)^{3/2}\rfloor\). Write
\(E(H,\mathcal P)\), \(\Psi(H,\mathcal P)\) for the energy and count
of integers up to \(H\) supported on a set of primes
\(\mathcal P\subseteq[2,y_0]\). Fix \(\beta<3/4\) close enough
to \(3/4\), a small fixed \(s>0\), and
\(\gamma=\beta-s/3>0\). If the proposed fixed-power estimate
fails with \(E(X_0,\{p\le y_0\})\ge X_0^{\beta+\nu}\)
for a fixed \(\nu>0\), maximize
\[
 C=\max_{\substack{2\le H\le X_0\\
                  \mathcal P\subseteq\{p\le y_0\}}}
       \frac{E(H,\mathcal P)}{H^\gamma\Psi(H,\mathcal P)^s}.
\]
At a maximizing \((H,\mathcal P)\), \(C\ge X_0^{\nu-o(1)}\),
\(H\ge X_0^{c_\nu}\), and
\(\Psi(H,\mathcal P)\ge H^{\gamma/(3-s)}\) by the trivial cubic
energy bound. Therefore \(L=\log H\asymp_\nu\log X_0\).
The same envelope holds at every actual smaller height and
every reduced palette. No presumed equidistribution for an
arbitrary prime subset is used.

## Uniform saddle ratio for deleting any bank

Let \(\alpha>0\) solve
\[
 \sum_{p\in\mathcal P}\frac{\log p}{p^\alpha-1}=L,
 \qquad Z(s)=\prod_{p\in\mathcal P}(1-p^{-s})^{-1}.
\]
This set of primes is nonempty at the maximizing pair.
The full cutoff upper bound for the sum gives
\(\alpha\le 1/3+o(1)\). For the lower bound, take a fixed
\(0<t<\gamma/(3-s)\). If \(\alpha<t/2\), splitting the
Rankin product \(Z(t)\) at \(L^\eta\), for small fixed
\(\eta>0\), gives \(\log Z(t)=o(L)\): the low part has
\(O(L^\eta)\) fixed bounded terms, and the high part uses
\(p^{-t}\le L^{-\eta t/2}p^{-\alpha}\) and the saddle
sum. Then \(\Psi(H,\mathcal P)\le H^{t+o(1)}\), a contradiction.
Thus \(\alpha\) is in a fixed positive compact interval.

For the lower saddle estimate on this **arbitrary** palette,
give a smooth integer \(n\) probability \(n^{-\alpha}/Z(\alpha)\).
Its exponent variables are independent geometric variables,
so the random logarithm is a sum of independent variables
with mean \(L\). Its variance \(V\) satisfies
\(c L\le V\le C L\log y_0\) by the saddle equation.
The sum of the centered third absolute moments is
\(O(V\log y_0)\), since each geometric parameter \(p^{-\alpha}\)
stays uniformly away from \(1\). Berry--Esseen shows
\[
 \Pr(L-A\log y_0\le \log n\le L)
   \gg \frac{\log y_0}{\sqrt V}
\]
for a sufficiently large fixed \(A\): the central Gaussian
window has that magnitude and the approximation error is
\(O(\log y_0/\sqrt V)\), and \(A\log y_0=o(\sqrt V)\).
It follows that \(\Psi(H,\mathcal P)\gg
L^{-C_0}H^\alpha Z(\alpha)\). Applying the upper Rankin
bound at the same \(\alpha\) to a reduced alphabet now proves
uniformly, for **every** \(T\subseteq \mathcal P\),
\[
 \frac{\Psi(H,\mathcal P\setminus T)}{\Psi(H,\mathcal P)}
 \ll L^{C_0}\exp\!\left(-\sum_{p\in T}p^{-\alpha}\right).
\]
This use of elementary probability controls count ratios,
not directly the array of additive prime-divisibility events.

For **any** fixed bank \(T\) this gives the strong actual
energy covering statement: when \(M_T=\sum_{p\in T}p^{-\alpha}\)
exceeds a sufficiently large constant times \(\log L\), roots
with fewer than \(c_s M_T\) **distinct** bank prime factors have
fourth energy \(\ll E(H,\mathcal P)L^{O(1)}e^{-c'_s M_T}\).
Here is a positive proof that does not require optimizing over
continuous weights. Retain each bank prime independently with
fixed probability \(\lambda\in(0,1)\), leaving all other primes in
place. Put \(w(n)=\lambda^{\omega_T(n)}\).
For each actual ordered equality, its weighted contribution
is at most the probability all four roots survive: the union
of their bank prime supports has at most the sum of the four
distinct-support sizes. Consequently the fourth energy weighted
by \(w\) is bounded by the mean unweighted energy of the random
retained palettes. The extremal envelope and the last ratio
bound give
\[
 \frac{I_4(F_w)}{E(H,\mathcal P)}
 \ll L^{C_0s} \prod_{p\in T}
       \left(\lambda+(1-\lambda)e^{-s p^{-\alpha}}\right)
 \ll L^{C_0s}e^{-c(\lambda,s)M_T}.
\]
On the exceptional roots \(1\le
\lambda^{-c_s M_T}w(n)\). Apply nonnegative integer
majorization and choose \(c_s\) small enough to preserve
the exponential gain after its fourth power. Hölder pays
complete words involving one bad root. A polynomial number
in \(L\) of such bank conditions with \(M_T\ge L^{\delta}\)
may thus be enforced simultaneously. It is also true that
one may replace the single \(\lambda\) by independently
prescribed probabilities per prime; this yields a Laplace
**lower-coverage** test for the union of the four supports.
It is not an upper bound on adapted prime overlap or on
prime divisors of a difference of unit roots.

## Narrower marks by mass pigeonhole, with no short-prime theorem

For \(\beta\) near \(3/4\) and \(s\) small enough the preceding
lower-bound proof for \(\alpha\) may be run with
\(\alpha\ge 1/6\): use Rankin at a fixed \(t\) strictly
between \(1/6\) and \(\gamma/(3-s)\), and split \(p\le L^\eta\)
as above. At \(p\le L^{6/5}\), the prime-number upper bound
gives saddle logarithmic mass
\(O((L^{6/5})^{1-\alpha})\), which is only \(O(L)\) at
\(\alpha=1/6\). To get a fixed power margin, use a fixed
lower bound strictly above \(1/6\) from the same calculation
(the gap to \(\gamma/(3-s)\) permits it).
The logarithmic mass above \(L^{6/5}\) is then
\(L-o(L)\), and its underlying \(p^{-\alpha}\)-mass is
\(\gg L/\log L\). All these primes are bounded by \(O_\nu(L^{3/2})\).

Partition their real sizes into intervals of width
\(W=L^{1/2+\epsilon}\), with fixed small \(\epsilon>0\).
There are \(O_\nu(L^{1-\epsilon})\) intervals, so some
interval \([P,P+W]\), \(P\ge L^{6/5}/2\), contains a bank
with \(p^{-\alpha}\)-mass \(\gg L^\epsilon/\log L\).
In fact before this selection one can split each interval
by residues modulo any fixed prescribed \(d\le L^{\epsilon/2}\);
some single interval/residue still has mass
\(\gg L^{\epsilon/2}/\log L\). Its primes are units modulo
that \(d\). This is a true covering supply, not an assertion
that primes in every interval or residue class are uniform.
It is independent of a short-prime existence theorem.
With no residue cut a narrower upper-edge bank in the
full-prime model is also supplied by
[Baker--Harman--Pintz, closing bound on page 562](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/BakerHarmanPintz.pdf#page=31);
the arbitrary-palette method does not need their hypothesis.

Every retained original root has many actual prime factors
in the selected bank. Choose one **independently** per slot
and write the integer equation exactly as
\(\sum_{i=1}^4\varepsilon_i p_i u_i=0\).
With a representative \(P\) for the size bin,
\[
 \left|\sum\varepsilon_i u_i\right|
  \ll (W/P)\,(H/P).
\]
In the selected single-residue version, this same raw
cofactor sum is divisible by the prescribed \(d\), because
the common prime residue is a unit. Both statements are
about the same literal cofactor tuple.
They do not prove the sum is zero or provide two independent
integer relations. This construction is also not the usual
same-mark positive covariance: its four actual marks are
independent, and the real diagonal is retained exactly.

## The genuine rank-two cleanup

Given four literal cofactors, if two nonproportional prime
vectors from these banks give the original signed equality,
there are just two independent integer rows on those
cofactors. Enumerate the polylogarithmically many coefficient
pairs, fix two appropriate true smooth coordinates, and
solve the other two by a nonzero \(2\times2\) minor.
This pays \(H^{2/3+o(1)}\) actual words. The same bound
with an additional \(H^{\varepsilon}\) pays
\(|\sum_i\varepsilon_i u_i|\le H^\varepsilon\), by supplying that
affine second row and its value, except when the first row
is proportional to the all-one coefficient row.
All four prime marks equal is itself paid:
\[
 \sum_{p\in [P,P+W]} E(H/p,\mathcal P)
   \le E(H,\mathcal P)\sum_{p\in[P,P+W]}p^{-\gamma}
   =o(E(H,\mathcal P))
\]
by the extremal envelope, \(P\ge L^{6/5}/2\),
and \(\gamma\) near \(3/4\).
On the proper remaining inventory proportional positive
prime vectors are identical, since a vector containing two
distinct primes has gcd one. Hence a literal retained
cofactor tuple has at most one genuine independent mark
vector. Changing a prime mark of a *fixed original root*
does generally change its cofactor, so the many legal bank
choices do not themselves create that second row.
