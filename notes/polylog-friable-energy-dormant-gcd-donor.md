# Dormant comparison: a positive gcd-weight donor and its real limits

2026-12-16 UTC. This is a full donor identity, not a global contraction.

Let \(Q\) be a bank of actual OLD primes comparable to the
current \(p\); its primes do not appear in the future gap labels.
Write \(k(g)=\#\{q\in Q:q\mid g\}\) for the four-root gcd.
The weight \(k(g)!\) has the positive decomposition
\[
      k(g)!=\sum_{d\mid g,\ d\ {\rm squarefree},\ \ell\mid d\Rightarrow \ell\in Q}
                      !\omega(d)
\]
where \(!r\) is the derangement count and \(!0=1\).
Thus the common-gcd-weighted energies remain positive
sums of literal base energies on actual common divisibility slices;
the same nonnegative mixed box inequalities apply.

For each actual short word of height at most \(T/p\), multiply
all four roots by \(q\in Q\), \(q\le p\), not dividing its
actual gcd. It remains in the current old stock at height \(T\).
The genuine future weights on the differences are unchanged.
The target \(k\) level increases by one. A target at level
\(k+1\) has at most \(k+1\) old donor primes from which it is
decoded; their total source weight is \((k+1)k!=(k+1)!\).
So the donor identity pays the **full** short reference,
with essentially the entire bank as donor multiplicity when
\(k\) is small relative to the bank. A constant dormant mark
penalty would then give an endpoint Young coefficient
\(p^{-1/3}\) up to harmless logarithms. For constant mark weight,
the degree-truncation debit loss on levels \(K>R\) is only a
constant when \(R\) is a fixed small fraction of \(\log T/\log p\).
This is the exact attraction of the donor idea.

However it changes the gcd profile of the potential. In
homogeneous product weights, the truncated positive weight
\(f_R(k)=\sum_{r\le R}\binom{k}{r}!r\) (an admissible
positive degree truncation, not the hard minimum of factorial
values) yields an exact multiplicative factor
\[
   \Phi_{\rm primitive}\,\zeta_I(\beta)
       \sum_{r\le R}!r\, e_r((q^{-\beta})_{q\in Q}).
\]
The relevant high consecutive nonzero terms have ratios
\(\gg (|Q|-r)p^{-\beta}\), by the elementary symmetric
polynomial counting identity. For a top bank this diverges,
so \(1-o(1)\) of the **weighted** potential is already
on actual gcd levels \(k\ge R\). Unweighted high-gcd tail
payments cannot be read as weighted tail probabilities.
Without cutoff, even genuine diagonal pairs scaled by
\(g\asymp T^c\) with \(k\asymp c\log T/\log p\) carry
\(\gg T^{2/3+c/3-o(1)}\) factorial-weighted mass; at high
\(c\) this exceeds the intended budget. A disjoint forward
donor bank provides an overlap-free **base** packing but
uses a later full reference, or restores the same gcd-level
growth when its donors are counted in the current potential.

A uniform same-old-stock full ratio \(E(T/p)\le
p^{-1+o(1)}E(T)\) cannot hold on all polynomial heights:
iterate from \(T=X^\zeta\) to \(X\) at a frozen cutoff
\(p\asymp(\log X)^{3/2}\). The genuine diagonal lower at
the smaller height gives \(E(X)\ge X^{1-\zeta/3-o(1)}\),
contradicting the existing fixed-power upper for sufficiently
small fixed \(\zeta\). This does not exclude a selected
extremizer, or a gain only on the actual mixed comparison.

Similarly a primewise positive factorization of the coprimality
matrix \(\left(\begin{smallmatrix}1&1\\1&0\end{smallmatrix}\right)\)
cannot cancel the first-order Euler cost of both nonzero
offdiagonal sectors. If \(A_{ii}, B_{ii}\) are squared
Hilbert-factor lengths, then \(x=A_{00}B_{00}\ge1\) and
\(A_{00}B_{11},A_{11}B_{00}\ge1\). The cost at \(t=q^{-\beta}\)
is at least \(\sqrt x+t/\sqrt x\ge1+t\).
Consequently neither positivity alone nor a common Euler
normalization supplies the missing extra gain.


At a nonzero gap the constant-weight truncated deletion
ratio is genuinely bounded below on the log-size bank.
At gap zero its support is the entire bank, so the ratio
is only \(O(R/|Q|)\); it must be paid separately, not passed
through the constant debit. A sharper fixed-height
obstruction uses the factorial expansion at \(R=c\log
X/\log p\). For a frozen bank and the known
\(E(H)\ll H^{1-\eta}\), the whole positive factorial
potential obeys
\[
   \Phi_{\rm fact}(X)\ll X^{1-\eta+o(1)}
               \sum_{r\le R}!r\,e_r((q^{-(1-\eta)})_{q\in Q})
          \ll X^{1-(1-c)\eta+o(1)} .
\]
For every fixed \(c<1\) a frozen constant-mark degree cap
of sufficiently small exponent leaves a fixed global saving.
Its genuine no-donor diagonal at \(X^\zeta\) again contradicts
a uniform \(p^{-1+o(1)}\) ratio over polynomial heights.
The open issue is the actual mixed comparison or a
selected height, not a uniform replacement for full energy.
