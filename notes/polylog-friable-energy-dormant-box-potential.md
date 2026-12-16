# Two-axis dormant-prime box potential

2026-12-16 UTC. Exact receiver and a new conditional cutoff proof.
The **injective rectangle / matching-row correction is unproved**,
so the global logarithmically smooth additive-energy problem is
still open.

## 1. Both genuine difference axes can be retained

Fix a finite old smooth palette \(I\) and a prime \(p\notin I\).
Give each unscaled root the positive weight \(x^{-s}\),
\(s=\beta/4\), \(\beta\in(2/3,3/4)\). The sole-new-prime word
uses one root \(pd\) with \(d\) old; leave out its additional
\(p^{-s}\) in the definitions for now.
A true rectangle \(a+b=c+d\) has opposite difference axes
\(h=a-c=d-b\) and \(k=a-d=c-b\). Write
\(E_I(m,n)\) for the old weighted energy with \(m\mid h,\ n\mid k\).
Set \(C_p(m,n)\) for the analogous sole-new \(3+1\) count,
placing the new root at a prescribed corner. Put \(G_{I,p}(m,n)\)
for the same old \(E_I(m,n)\) with \(p\mid h\).
Here \(m,n\) use only dormant primes other than \(p\).

The four-weight rectangle form at \(m,n\) satisfies the usual
box Cauchy--Schwarz inequality. One way to see the exact integer
calculation is first to work with finitely supported weights
in a cyclic group of order divisible by both \(m,n\) and
larger than all differences and affine equality checks.
On each coset of \(mG+nG\), parameterize \(x=x_0+y+z\),
\(y\in mG,\ z\in nG\); all representations have the same
multiplicity \(|mG\cap nG|\). Apply ordinary box Cauchy to
\(f(x_0+y+z)\) and sum the cosets. The identical multiplicity
cancels. The product weights may be recovered by convergence
over the finite old prime palette.

More specifically, the two-stage box calculation gives
\[
                  C_p(m,n) \le E_I(m,n)^{3/4}G_{I,p}(m,n)^{1/4}.
                                                                \tag{1}
\]
For a direct coefficient proof, first group by the physical
horizontal difference \(h\in m\mathbb Z\) and by a common residue
\(r\bmod n\) of the two upper corners. The original coefficient
is the inner product of the old-pair array and the new/old-pair
array; the old square is \(E_I(m,n)\). In the square of the
new/old array, there are two new roots in the same alignment,
so the newly introduced opposite difference is divisible
by \(p\). Transpose the axes, naming this difference \(h\),
choose the orientation of the first box calculation accordingly,
and undo \(p\) on both new roots. For each fixed \(h=p j\)
the old and unscaled short pairs are coupled in the residue of
their first endpoints modulo the other modulus. Cauchy on these
actual residue pairs and differences gives \(G_{I,p}(m,n)\)
for the long square and \(E_I(m,n)\) for the short square.
Multiplication by \(p\) permutes the other residues; the
old/short and returned transverse moduli are not independently
resampled. Equivalently one may write the first grouping by
the vertical gap \(k\) so that \(m\) is on the \(p\)-divisible
axis in the last square. This is also valid with \(p^j\) in
the new root.

Sum (1) against any nonnegative coefficients of \(m,n\), then
apply Hölder to the summed \(E,G\). Common-gcd restriction is
valid here with product weights: if \(g\) is the actual gcd
of the four roots in \(E,G,C\), then \(g\) belongs to \(I\), so
it is coprime to \(m,n,p\) and division does not change either
congruence or the \(p\)-gap condition. The common Euler
factor cancels exactly like in [primitive Mellin transport](polylog-friable-energy-mellin-cutoff-transport.md).
The same ordinary mixed box Hölder applies to all other
prime-insertion terms. A fixed weighted two-axis energy
is unchanged by dilating its root functions by a power of
\(p\), except for that power's explicit root-weight coefficient.

## 2. A true negative prime debit, if diagonals can be controlled

For a bank \(p\asymp P\) let \(J\) be its dormant primes, and
put \(w_J(h)=(1+\lambda)^{\#\{q\in J:q\mid h\}}\) for now,
even at zero. The potential \(\Phi_I\) on primitive old
words has weight \(w_J(h)w_J(k)\). This is a positive sum
of the boxes above with squarefree label weights
\(\lambda^{\omega(m)+\omega(n)}\). If \(p\) is inserted,
write \(w'=w_{J\setminus\{p\}}\) and let \(G_p\) carry
the new weights and \(p\mid h\). The value on old words
drops by at least \(\lambda G_p\), since the removed factor
is \(1+\lambda\) on that very axis (possibly on both).
This matches the \(p\)-restriction in (1); it would not
follow from a one-axis potential with a changed axis after
Cauchy. The other insertion terms, with at least two marked
roots or sole exponent at least two, cost
\(O(p^{-\beta/2})\Phi_I\). Consequently the **full diagonal-
inclusive potential** obeys the genuine estimate
\[
 \Phi_{I\cup\{p\}}\le
 \Phi_I-\lambda G_p+C p^{-\beta/4}\Phi_I^{3/4}G_p^{1/4}
                       +O(p^{-\beta/2})\Phi_I .
\]
Maximizing the sum of the two middle terms in \(G_p\) gives
\[
       \Phi_{I\cup\{p\}}/\Phi_I
            \le 1+O(p^{-\beta/2}+p^{-\beta/3}\lambda^{-1/3}).
                                                                \tag{2}
\]
The primitive \(1-p^{-\beta}\) Euler correction is at most 1.
Taking \(\lambda\asymp P^{1-\beta}\) makes the second per-prime
term \(O(P^{-1/3})\), precisely a bank growth
\(O(P^{2/3}/\log P)\) in its logarithm. But the starting
potential with **zero gaps included** has factors
\(w_J(0)=(1+\lambda)^{|J|}\). Even the word \((1,1,1,1)\)
then has a huge weight, so (2) does **not** prove a bounded
undecorated final energy.

Truncating each mark product to degree \(R\) makes zero
labels cheaper. For \(P=(\log X)^{3/2}\) and a polynomial
physical height, \(R=c\log X/\log P\) gives
\[
  \sum_{j\le R}\binom{|J|}{j}\lambda^j
        \le X^{c(4/3-\beta)+o(1)}.
\]
Even two such diagonal weights can fit the interval count
\(\Psi(X,y)^2\le X^{2/3+o(1)}\) for sufficiently small \(c\).
However the exact \(p\)-removal is now
\(\lambda\,w_{J\setminus p,R-1}(h)\), not
\(\lambda\,w_{J\setminus p,R}(h)\).
On real gaps using many more tags than \(R\), the ratio
of the removal to the old weight is only of order
\(R/\omega_J(h)\). One cannot pair it with (1) at the
needed large-\(\lambda\) debit. The omitted large-tag
sector is not excluded by the generic arithmetic-
progression cap. Indeed products of \(K_0\asymp
c\log X/\log P\) distinct bank primes have the label
count \(\binom{|J|}{K_0}\); multiplying by the bare
\(P^{-K_0/3}\) progression factor supplies no fixed-
power saving at this endpoint.

## 3. Active real rows remove huge diagonal weights, but not matchings

In the first box Cauchy, keep only active cells (actual
gap \(h\), residue \(r\bmod n\)) where both the old array
\(A\) and the new/old array \(B\) are nonzero.
For unit weights the self-pair diagonal from either
active array is bounded by \(A B\), its actual cubic
contribution. Fixed dyadic comparable weights give
the same statement with absolute constants.
This yields the actual off-diagonal correction
\[
          C^2\le(E^{\rm off}+C)(D^{\rm off}+C)
\]
before possible absolute constants. In the second box
at its actual nonzero opposite gap and mod-\(m\) residue,
the analogous restriction gives
\[
          (D^{\rm off})^2\le
            (E_{\rm short}^{\rm off}+D^{\rm off})
            (G^{\rm off}+D^{\rm off}).
\]
The inequalities remain valid after nonnegative sums over
labels by Cauchy. They never insert a separately hugely
weighted \(w(0)\). They do not absorb automatically:
the exact corrections can equal the whole contribution
on matching rows. When the new/old row has at least
two representatives, its first diagonal is at most
its nonzero self-comparison, giving
\(C\ll\sqrt{E^{\rm off}D^{\rm off}}+D^{\rm off}\)
on that portion. When both active rows in the second
Cauchy have at least two representatives, that portion
has the desired mixed upper directly. This indicates
where a quantitative sparse-row bound would close the
potential, rather than alleging a pure off-diagonal norm.

Pure off-diagonal replacement is false, even for a
genuine full old dyadic even stock. At \(T=24,p=7\),
the old \(<7\)-smooth even stock in \((12,24]\) is
\(\{16,18,20,24\}\). The true new word is
\(16+18=20+14\), with new coefficient \(14=7\cdot2\).
There is no nonzero old gap divisible by \(7\) (it
would be even and at least 14, larger than the window).
Thus it is necessary to **pay** an actual sparse-row
correction. At the unweighted endpoint, a low cell
density \(D\) costs \(O(D\,|A|^2)\), but applying that
bound after summing a large future-modulus weight does
not preserve this power. Gating both rectangle
orientations, or requiring true high final-cell
density and transferring that gate through the second
Cauchy, are concrete next tests.

## 4. Exact finite residue audit

[Development source at 5ce7be39](https://github.com/Su-long-ai/math/commit/5ce7be391582f838ef4d2eb0cea20f837dc68e79)
and [GitHub Actions 49705277647](https://github.com/Su-long-ai/math/actions/runs/49705277647/job/153112265832)
verified 54 actual prefix/dyadic modulus banks. They check
the direct cross gap, independent residue-pair arrays,
the total/offdiagonal Cauchy inequalities and the literal
opposite-edge swaps. In the 18 prime-modulus cases where
that future prime is still within the true cutoff,
\(m\) times the nonzero orthogonal mixed-gap fraction
is 1.045--1.093 (prefix) or 0.895--1.137 (dyadic),
while the same-axis replacements give only
0.460--0.798 and 0.208--0.581 respectively.
The separately reported larger ordinary future
moduli are not silently treated as legal new cutoff
primes. These finite facts check the needed orientation
and show the same-axis substitution is invalid.
They are not evidence that matching rows are negligible.
