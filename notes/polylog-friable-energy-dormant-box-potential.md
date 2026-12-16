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


## 5. One-axis version leaves only the first active matching error

It is enough to weight the axis joining the new corner to one
adjacent old corner, say \(k\). Rectangle reflections fixing the
two axis names can bring any marked corner to that position.
For \(n\mid k\), group instead by the other gap \(h\ne0\) and
a residue \(r\bmod n\) of the two aligned pair endpoints. In
that cell \(A\) is the old-pair mass, \(B\) the new/old-pair
mass. On an active cell write
\(A_2=\sum_i a_i^2,\ B_2=\sum_j b_j^2\) for the actual
self-pairs. Then
\[
 AB\le \sqrt{(A^2-A_2)(B^2-B_2)}+
                       (\max_i a_i) B+(\max_j b_j) A .
\]
Indeed \(A_2/A^2\le\max_i a_i/A\) and likewise for \(B\),
and \(\sqrt{(1-u)(1-v)}\ge1-u-v\) for \(0\le u,v\le1\).
For integer unit weights the correction is \(A+B\);
for physically comparable windows the rescaled estimates
give the same form with absolute constants.

After Cauchy over the actual label and active row, the
first old square is the true \(E_w^{\rm off}\) with \(k\ne0\).
The second square, with self-pair removed, is **exactly**
\[
          \sum_{\ell\ne0:p\mid\ell}
                        w(\ell) r_A(\ell)r_B(\ell/p)
\]
if the new roots' physical weights are represented using
the unscaled \(B\) and their explicit \(p^{-s}\) factors.
The nonzero difference \(\ell\) arises between two new
endpoints in the very same residue mod \(n\). Thus the
\(n\)-tag transports to \(\ell\) itself, not to a second
independent residue. Now scalar Cauchy over \(\ell\)
bounds it by
\(\sqrt{G_{p,w}^{\rm off}(A) E_w^{\rm off}(B)}\) because
all dormant primes in \(w\) are distinct from \(p\).
There is no second active-row correction and neither
reference artificially creates \(w(0)\).
The paid cubic contribution still has the exact
\(w'\)-loss \(\lambda G_{p,w'}^{\rm off}\) of §2.
For product weighting, the homogeneous norms again
admit a common-Euler-factor cancellation, but the
matching correction must be separately bounded;
no such factorization of the correction is assumed.

On any fixed label and row, before that label dies,
each actual new/old pair has a unique first-new prime
(as its first or second endpoint becomes available).
The correction from true singleton new rows over one
bank is at most \(O(Md)\) in a cell of terminal size
\(d\), and hence is \(O(MT^{-\epsilon}d^2)\) on
terminally rich cells \(d\ge T^\epsilon\). A label
dies when its first marked prime is inserted, so
this terminal size can refer to that exact earlier
stock rather than silently using unrelated final
cutoff density. At the last unmarked energy endpoint
the genuinely sparse final cells are bounded by
\(O(T^\epsilon|A|^2)\). Still missing a matching
account for heavily tagged sparse cells during the
insertion, with the required richest stock or
terminal condition preserved by the reoriented
comparison. The other insertion patterns, when
estimated in a zero-free potential, also need their
mixed self-pair error carried; the ordinary full
one-axis norm bound alone does not pay those errors.


## 6. Exact legal matching witnesses at the actual cutoff

[Development fixture dca21601](https://github.com/Su-long-ai/math/commit/dca2160114ffed2844c302b3e8cc1f7eb6a7f3b0)
and [Actions 49707306219](https://github.com/Su-long-ai/math/actions/runs/49707306219/job/153118971165)
check 48 exact moderate-height matching ledgers. The
weighted-axis count is independently recomputed from the
literal mixed pair gap and its old-pair multiplicity,
not inferred from a residue histogram. The \(B\)
nonzero-square term is also separately checked against
the exact opposite difference-axis coefficient.

Two legal future-prime products give an exact nonzero
sole-new mass **entirely** in singleton new/old cells,
all with old cell count at most 4, while the indicated
\(G_{p,n}^*\) and the \(B\ge2\) active correction both
vanish:
\[
 (T,p,n)=(2048,13,17\cdot19)\text{ on the full prefix: }580;
 \qquad
 (16384,19,23\cdot29)\text{ on the dyad: }149.
\]
For the within-cutoff prime-only subcases, the singleton
share is 50.35--79.78% on prefixes and 93.59--99.34%
on dyads; these are finite observations, not estimates
on asymptotic magnitude. They exclude wholesale deletion
of the matching contribution even for composite labels
formed entirely in the permitted bank. The ordinary
main fixture [49706932495](https://github.com/Su-long-ai/math/actions/runs/49706932495)
checked all 18 cutoff cases and the genuine orthogonal
ledger in the frozen main source 85badfa4; both that
job and the pre-existing exact suite passed. The new
48-case matching audit is kept separately at its verified
development commit.


## 7. Literal sum regrouping: partial rescue, same comparison

For exactly the same words with \(n\mid a-pd\), regroup by
the real sum \(s=a+b=c+pd\) and residue \(r=a\equiv pd\bmod n\).
The old row now records \((a,b)\) and the new/old row records
\((pd,c)\). Two independent old representations of a fixed
sum and residue read the very same \(E_n^{\rm off}\) after
opposite-edge exchange. A nonself mixed comparison has
\(c'-c=p(d-d')\ne0\) divisible by \(pn\); it yields the
same opposite-axis mixed difference sum as in the original
difference-oriented grouping. Thus one can keep the words
non-singleton in **either** orientation, splitting a true
word set before applying the positive upper. Only simultaneous
matches evade the two off-diagonal parts (with separate
ordinary mixed self-pair errors still as above).

[Alternate-grouping checkout 99cc97a2](https://github.com/Su-long-ai/math/commit/99cc97a21ee87c12e45daf54255fcb140d93d44d)
and [exact CI 49708009515](https://github.com/Su-long-ai/math/actions/runs/49708009515/job/153121331138)
decoded the **same** words in eight legal cases. In the
\(T=16384,p=19,n=23\) full-prefix case, 497456 old
difference-singletons fell to 263924 simultaneous ones
in the sum grouping (46.95% really moved into a non-singleton
row). The dyadic analogue fell by only 6.83%.
The two legal product witnesses with \(G_{p,n}^{\rm off}=0\)
keep all 580 and 149 simultaneous singletons, each with both
old counts at most 4. In those exact witnesses the short
physical width is too small for a nonzero short gap divisible
by \(n\); the surviving property also follows directly from
the absence of a nonzero old gap in \(pn\mathbb Z\).
Neither transpose can manufacture such a gap. At asymptotic
heights, the part \(n>T/p\) likewise has this exact feature;
a true marked nonzero difference there has a quotient
\(|a-pd|/n<p\) bounded by the original cutoff, and so is an
actual smooth difference, not a fictitious modular word.


## 8. A polynomial low-label sector and a genuine short-height family

For fixed \(p,n\) the actual singleton correction is injective
in one actual old pair (plus its orientation): the old pair
fixes the real \(h\) and the residue, and the new/old pair on
an active singleton is unique. Thus the count is
\(O(T^{2/3+o(1)})\) for a single label. For \(p\asymp P\) at
the top bank and \(\lambda=P^{1-\beta}\), squarefree dormant
labels \(n\le Q\) contribute at most
\[
      T^{2/3+o(1)} Q^{4/3-\beta+o(1)} .
\]
The first \(1/3\) in the \(Q\) exponent is the true smooth
label count; the rest bounds \(\lambda^{\omega(n)}\) using
the actual minimum prime in the top bank. This pays all
\(n\le T^\nu\) for
\(\nu<(\beta-2/3)/(4/3-\beta)\), arbitrarily close to \(1/7\)
as \(\beta\uparrow3/4\). It does not use a modulus
randomness assumption or bind high and low labels to the
same pointwise AP bound.

At the other end \(n>T/p\), both new/old rows are automatically
singleton, since two physical new roots in the same residue
mod \(n\) differ by a multiple of \(pn>T\). Their marked
gap is \(k=n j\) with \(0<|j|<p\), hence actually smooth.
Moreover \(n\) is exactly the product of the primes of \(k\)
above \(p\) whenever a legal such label exists: the remaining
cofactor is smaller than \(p\). The gcd of either real pair
on this gap divides \(j\), since future \(n\) is coprime to
the roots. Thus both are genuine primitive smooth ternary
equations after dividing only a polylogarithmic common factor.
If the total such primitive smooth triple count were
\(T^{\tau+o(1)}\), the product of the two genuine triple
inventories would pay this extreme weighted sector whenever
\(\tau<\beta-1/2\), close to \(1/4\). Alternatively, the
present \(T^{1/3-\epsilon_{\rm gap}}\) per-gap count yields
a sufficient threshold \(\tau<2\beta-4/3+\epsilon_{\rm gap}\).
These are conditional reductions; the known weak
[fixed-power smooth triple upper](polylog-friable-energy-inverse-bootstrap.md#3-a-separate-literal-triple-consequence)
does not approach the needed exponents. The intermediate
\(T^{1/7}\ll n\le T/p\) residue sector is not included.

There is a genuine growing short-height obstruction to
a **zero-error** off-diagonal comparison, not just the
little finite fixture. Freeze \(y\) at the master largescale
and take \(p\asymp y/2\), \(T=.4p^2\). For each prime
\(q=p+v\) with \(v/p\in[.30,.32]\), take an even \(g=2r\)
with prime \(r\) and \(g/p\in[.025,.035]\). Choose an odd
integer \(k/p\in[.05,.06]\), and \(j/p\in[.015,.025]\), with
\[
     k(v+j)\equiv g v\pmod p,\qquad a=(p-k)(v+j),\quad x=a+gq .
\]
Then \(p\mid x\), and \(x/p<p\), while \(a\) uses only
factors \(<p\). For an independent even \(j'/p\in[.01,.02]\),
put \(u'=p-g-j'\), \(v'=v+j'\), and
\(b=u'v'\), \(c=(u'+g)(v'+g)\). Both are old and
\(x-a=c-b=gq\). All four physical roots are even and lie
in \((.2p^2,.4p^2]\). Removing the \(O(1)\) choices per
\(r\) with \(r\mid a\), the gcd of the four roots is
exactly 2: it divides \(gq\), the large \(q\) divides no
root, and \(g=2r\). Thus the halves give primitive words.
The future \(n=q\) is legal and \(pq>T\), so both
orientations are genuine singleton even on the full
old prefix. Its nonzero \(pq\)-gap old reference is zero.

For each \(q\), the congruence has \(\gg p^2/\log p\)
choices of \((k,j,r)\). Multiplicative orthogonality modulo
\(p\) gives the main term \(|K|\,|J|\,|R|/(p-1)\);
Cauchy on two factors and an ordinary
Pólya--Vinogradov interval bound on the third give
\(O(p^{3/2}\log p)\). The odd-\(k\) progression is an
interval translated and dilated by a unit for this bound.
For a fixed \(g\), if \(r\mid a\) either \(p-k\) or \(v+j\)
is a multiple of \(r\); the corresponding interval
has length \(<r\), and the congruence determines the
other coordinate. Recover \(q,g\) from the true gap
\(x-a=gq\) (since \(q>p>g\)), pay at most divisor-many
\((k,j)\) for a fixed \(a\), and recover \(j'\) from the
strictly increasing \(b=(p-g-j')(v+j')\) on the selected
interval. Genuine ordinary prime counts for \(q\) then
give \(p^{4-o(1)}\) distinct matching words.
The count is at \(T\asymp p^2\), **polylogarithmic in the
master height**, with \(y\) frozen and much larger than
the target cutoff at that short \(T\). It is not an
asymptotic counterexample at polynomial master-height,
nor a comparable normalized-energy lower bound there.


## 9. Further tests on simultaneous matching

See the [polynomial-height matching note](polylog-friable-energy-matching-synthetic.md) for a synthetic obstruction respecting AP caps, exact cutoff scaling, height extremality and private old factors; the model does not have the genuine smooth divisor closure. That note separately gives actual rainbow integer cycles on the true intermediate-label stock and a small improvement when its raw residue fibers are thin.
