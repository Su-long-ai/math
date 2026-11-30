# Dual energy and fine-grid spectral carrier reductions

This is an inverse result near the \(n^6\) scale, **not** the
\(M^\eta n^5\) eighth-moment bound. It rules out low-volume
balanced spectral progressions of every fixed rank, without
averaging their generators. For rank two it also reduces the
unbalanced case to a genuine long real frequency progression
with a small deck modulus. It does not assume that additive
energy produces one of the excluded carriers. The subsequent
[complete critical rank-two analysis](rank-two-integer-cubic-score-progression.md)
excludes the unbalanced rank-two carrier as well at \(M\asymp n^2\).

Fix \(P\in\mathbb Z[X]\) of degree three, let \(A\subset[1,M]\)
have size \(n\), take \(n\le M\le n^K\) with \(K\) fixed, and
write \(F(\alpha)=\sum_{x\in A}e(\alpha P(x))\).
We may remove the bounded initial nonmonotone part. Set
\(X=2+2\max_{x\le M}|P(x)|\asymp_P M^3\) and take a prime
\(N\asymp Xn^C\). Here \(C>0\) is freely chosen and fixed; all
moduli in this note then still have polynomial height.
Take sufficiently small fixed \(\delta,\eta>0\). The
[divisor fourth moment](cubic-length-band-energy.md) yields
\(\int |F|^4\ll_{P,\eta}M^\eta n^2\), and every nonzero
difference \(P(x)-P(y)\) has multiplicity \(\ll M^\eta\).
If \(\int |F|^8\ge n^{6-\delta}\), the level set
\(E=\{|F|\ge n^{1-\delta}\}\) has measure
\(\gg n^{-2-\delta}\): outside \(E\) use
\(|F|^4\le n^{4-4\delta}\) with the fourth moment. Some shift
\(\beta\in[0,1)\) has at least \(N|E|\) grid points in \(E\);
let \(S=\{u\bmod N:\beta+u/N\in E\}\) for such a shift.
There is no alias in the discrete fourth moment because
\(N>4X\), even with this shift. Thus
\[
        n^{-2-\delta}\ll \mu=|S|/N
                        \ll M^\eta n^{-2+4\delta}.
\]

## 1. Additive energy of the high-frequency set itself

For \(f=1_S\) write
\(\widehat f(t)=N^{-1}\sum_u f(u)e(-tu/N)\).
Let \(r(t)\) count the actual ordered nonzero polynomial
differences and let \(V=\operatorname{supp}r\).
Expansion of \(N^{-1}\sum_u f(u)|F(\beta+u/N)|^2\)
shows that the nonzero differences contribute, with their
actual complex phases, a total at least
\(\mu(n^{2-2\delta}-n)\).
Since \(\sum r(t)^2\ll M^\eta n^2\), this gives
\[
 \sum_{t\in V}|\widehat f(t)|^2
       \gg M^{-\eta}\mu^2n^{2-4\delta},\qquad
 N^{-3}E_2(S)=\sum_t|\widehat f(t)|^4
       \gg M^{-2\eta}\mu^4n^{2-8\delta}.
\]
In particular, many actual distinct nonzero chords have
Fourier amplitude \(\mu n^{-O(\delta+K\eta)}\), and
\(E_2(S)\gg |S|^3 n^{-O(\delta+K\eta)}\).
The same calculation works in the continuous group with
\(f=1_E\) and normalized Haar measure (no sampling needed
for that statement). Balog–Szemerédi–Gowers therefore
applies on the spectral side too. Its doubling output
does not assert any fixed rank, balance, or efficient
progression cover.

## 2. Proper carrier implies a populous lifted dual box

Suppose
\[
 {\cal P}=v+\sum_{i=1}^r d_i[0,L_i-1]\pmod N
\]
is proper, \(r\) is fixed, \(\prod L_i\le Nn^{-2+\nu}\),
and \(|S\cap{\cal P}|\ge Nn^{-2-\nu}\). Here \(\nu\)
collects small losses. Then for \(W=n^{O(\delta+\nu)}\)
there are at least \(n^{2-O(\delta+\nu+K\eta)}\)
distinct actual nonzero differences \(t\) in
\[
 |t|\le X,\qquad \|d_it/N\|\le W/L_i\quad(1\le i\le r).
\]
Indeed pad each coefficient interval by a triangular
weight with base length \(O(L_i)\), nonnegative and
bounded below on the original interval. Its Fourier
transform is a nonnegative Fejér kernel bounded by
\(O(L_i(1+L_i\|\xi\|)^{-2})\).
The weighted sum of \(|F|^2\) is at least
\(c_r(\prod L_i)n^{2-2\delta-2\nu}\). After root-pair
expansion, contributions with any coordinate exceeding
its cutoff are \(O_r((\prod L_i)n^2/W^2)\) in absolute
value. Choose \(W=n^{3(\delta+\nu)}\) (or a fixed large
constant multiple when needed), subtract the \(n\)
diagonal terms, and use the divisor cap on multiplicity.
Only the unpadded coefficient box must be proper; the
argument has not assumed its enlargement is proper.

The full modular dual box (without \(|t|\le X\)) contains
at most \(O_r(W^r N/\prod L_i)\) residues. For this,
partition each phase interval into \(O(1+W)\) pieces of
width \(c/L_i\). On any chosen product piece, the Fourier
sum of the proper box, after weighting its points by
unit coefficients \(\prod e(-k_i\theta_i)\) for the
cell centers, has magnitude \(\gg_r\prod L_i\).
Parseval over \(t\bmod N\) gives the bound for that
piece. Here \(\prod L_i\ge Nn^{-2-\nu}\) follows from
the assumed intersection, so the upper bound is
\(n^{2+O_r(\delta+\nu)}\).

Lift to the genuine lattice
\[
 \Lambda=\{(t,z_1,\ldots,z_r):z_i\equiv d_it\bmod N\}
\]
of determinant \(N^r\), with symmetric box
\(B=\{|t|\le X,\ |z_i|\le NW/L_i\}\).
It has at least \(n^{2-O(\delta+\nu+K\eta)}\) points and
\(\operatorname{vol}(B)/\det\Lambda
 \ll_r n^{2-C+O_r(\delta+\nu)}\).
If \(s\) successive minima \(\lambda_j(B,\Lambda)\)
are at most one, the fixed-dimensional lattice count
\(\#(\Lambda\cap B)\ll_r\prod_{j\le s}\lambda_j^{-1}\)
and Minkowski's second theorem give
\[
        \prod_{j>s}\lambda_j
                    \gg_r n^{C-O_r(\delta+\nu+K\eta)} .
\]
For the precise geometry-of-numbers input see
[Freyer–Henk, §2, (2.3), (2.4)](https://arxiv.org/abs/2004.14097)
and the upper bound in [Mahler transference, Kerr, Lemma 8](https://arxiv.org/abs/1903.08841).
In particular \(s\le r\), and polar duality gives a
nonzero integer vector \((b_0,\ldots,b_r)\) with
\[
 b_0+\sum_i b_id_i\equiv0\pmod N,\quad
 |b_0|\ll_r n^C/\lambda_{r+1},\quad
 |b_i|\ll_r L_i/(W\lambda_{r+1}).
\]
This is by writing the dual vector as
\((b_0,\ldots,b_r)/N\); testing it on
\((1,d_1,\ldots,d_r)\) and the kernel \(N\mathbb Z^r\)
gives the congruence and identifies the dual lattice
exactly. The bound comes from each nonnegative term in
the polar norm of a rectangular box.

If \(s=1\), all lattice points of \(B\) are on one
rational line. Its primitive lattice vector generates
them on an actual integer segment. The first coordinate
of this vector is nonzero since the required distinct
\(t\)'s occur. There is no wrap in the first coordinate:
\(2X<N\). The full modular dual cardinality bound
therefore bounds the number of terms of this actual
integer progression by \(n^{2+O_r(\delta+\nu)}\).
Fixing one root among the actual ordered differences,
some translate of that progression contains
\(n^{1-O_r(\delta+\nu+K\eta)}\) distinct polynomial values.
This is impossible for small losses. Indeed an integer
progression of step \(D\neq0\) and \(H\) terms contains
\(O_{P,\eta}(M^\eta(1+H^{1/3}))\) monotone-tail cubic
values. By [interpolation at every prime power](spectral-comb-and-bohr-rectangles.md#2-a-uniform-exclusion-for-thin-periodic-combs),
all roots are in \(O(M^\eta)\) root classes of pitch
\(\gg_P|D|^{1/3}\), and the actual value range \(O(|D|H)\)
restricts root diameter to \(O_P((|D|H)^{1/3})\).
If there are two distinct values then \(|D|\ll X\), so
the stated polynomial-height divisor argument applies.
The case \(s=0\) is excluded by the point count.

## 3. Every fixed-rank balanced carrier is excluded

For \(r\ge2\), suppose \(L_i\le
n^{(3K+C-2)/r+\nu}\) for every \(i\) and choose
\(C>(r-1)(3K-2)\) by a fixed margin. Choose
\(\delta,\nu,K\eta\) sufficiently small in that margin.
If \(s\ge2\), then
\(\lambda_{r+1}\gg n^{(C-O_r(\delta+\nu+K\eta))/(r-1)}\).
Every \(b_i\) for \(i\ge1\) is zero by the strict
exponent comparison. But \(|b_0|<N\), and the congruence
then gives \(b_0=0\), a contradiction. The cases
\(s\le1\) have already been excluded. Rank one follows
directly from \(s\le r=1\), with any fixed \(C>0\)
and sufficiently small losses. This argument needs
neither typical nor independently varying generators,
and works for every fixed \(K\); it does assume an
actual proper balanced carrier of the prescribed volume.

## 4. Rank-two unbalanced carriers: one small deck modulus

Now take \(M\asymp n^2\), \(r=2\), and \(C>4\).
If a proper carrier as in §2 exists, then \(s=2\)
and \(\lambda_3\gg n^{C-O(\delta+\nu+\eta)}\).
Since \(L_1L_2\ll n^{C+4+\nu}\), at most one \(b_i\),
\(i=1,2\), can be nonzero (take losses small in
\(C-4\)). Rename it \(b_1\). Its axis is nontrivial,
\(0<|b_1|<N\); properness gives \(d_1\ne0\bmod N\).
Since \(N\) is prime, the congruence gives \(b_0\ne0\).
Write \(q=|b_1|\), \(B_0=|b_0|\le n^{O(\delta+\nu+\eta)}\)
and \(\omega=d_2/N\).
All carrier frequencies, including the original shift,
lie on the sets
\[
 \|q(\alpha-\beta-v/N-k\omega)\|
                           \le B_0L_1/N,\qquad 0\le k<L_2 .
\]
Replace each selected discrete point by its disjoint
interval of length \(c/N\); on these intervals
\(|F|\ge n^{1-\delta}/2\) from
\(\sup|F'|\ll nX\), for large \(n\).
The thickened carrier is contained in a preimage under
\(\alpha\mapsto q\alpha\bmod1\) of a union \(J\) of
\(L_2\) arcs of total length
\(O((B_0L_1+q)L_2/N)=n^{-2+O(\delta+\nu+\eta)}\).
(The sign in \(b_1d_1=-b_0\bmod N\) is immaterial.)

For any fixed small \(\gamma>0\), \(q\ge n^\gamma\)
is impossible. Remove first the roots in polynomial
residue classes modulo \(q\) holding more than
\(n^{1-\lambda}\) roots, where \(0<\lambda<\gamma/12\).
There are at most \(n^\lambda\) such classes, splitting
into \(O(M^\eta n^\lambda)\) actual root progressions
of pitch \(\gg_P q^{1/3}\).
As in [the uniform comb estimate](spectral-comb-and-bohr-rectangles.md#2-a-uniform-exclusion-for-thin-periodic-combs),
Hughes–Wooley on their integer parameters and Minkowski
give an eighth moment \(\ll M^{O(\eta)}
n^{6-\gamma/3+4\lambda}\) for the removed union
(the bound \(1+M/q^{1/3}\ll 1+n^{2-\gamma/3}\)
suffices for all \(q\ge n^\gamma\)).
Thus its own high set is negligible. The remaining
roots have residue multiplicity at most \(n^{1-\lambda}\);
deck Parseval applies to the *union* \(J\) and bounds
their high measure by \(\ll |J|n^{-\lambda+2\delta}\).
We have not multiplied the deletion error by \(L_2\).
Combining these bounds contradicts the thickened
intersection measure \(\gg n^{-2-\nu}\) with losses
small relative to \(\gamma,\lambda\).

Thus \(q<n^\gamma\), and the relation also implies
\(L_1\gg n^{C-O(\delta+\nu+\eta)}\), so
\(L_2\ll n^{4+O(\delta+\nu+\eta)}\).

**Sharper deterministic interval dispersion.** In fact
a near-maximal high set cannot concentrate in at most
\(n^{4-\rho}\) arbitrary intervals of total length
\(n^{-2+\rho'}\), with \(\rho'>0\) sufficiently small
in a fixed \(\rho>0\). This improves the preceding
\(n^3\) local interval count. First remove the roots
below \(Mn^{-\sigma}\), and also remove the heavy
members of a regular partition of the root axis into
intervals of length \(L_0=\lceil n^{2-\kappa}\rceil\).
A partition interval is heavy when it contains more
than \(n^{1-\lambda_0}\) roots. The first deletion has
eighth moment \(\ll M^\eta n^{6-\sigma}\). There are
at most \(n^{\lambda_0}\) heavy intervals; the uniform
translated Hughes–Wooley bound and Minkowski show
that the second deletion has eighth moment at most
\(M^\eta n^{6-\kappa+4\lambda_0}\).
For example use
\(\sum_{i\text{ heavy}} |A_i|^{1/2}
\le (n^{\lambda_0}n)^{1/2}\) before raising the
Minkowski bound to the eighth power. Delete actual
disjoint sets of roots and count their own high events
by Markov, losing only constant factors in threshold.

In the remaining set \(A_*\), each root has only
\(O(n^{1-\lambda_0})\) neighbors in any fixed
\(O(L_0)\)-sized window. Its frequency has that same
bound on neighbors within \(c n^{6-\kappa-2\sigma}\),
because of the lower bound on the derivative along
the high root tail. For any real interval \(I\)
of length at most one, a squared sinc majorant of
physical scale comparable to
\(D=\max(|I|,n^{-6+\kappa+2\sigma})\) has Fourier
support only on those frequency pairs. The integral
of \(|F_*|^2\) over \(I\) is therefore at most
\(O(D n^{2-\lambda_0})\), by absolute values
after expansion. On a union of \(J_0\) intervals
of total length \(w\), after reducing to disjoint
components, the high measure is at most
\[
 \ll n^{-\lambda_0+2\delta}
           (w+J_0 n^{-6+\kappa+2\sigma})
       +M^\eta n^{-2-\min(\sigma,\kappa-4\lambda_0)+8\delta}.
\]
Choose \(0<\lambda_0<\kappa/4\), and
\(0<\kappa+2\sigma<\rho\); the fixed-power contradiction
holds when \(\rho',\delta,K\eta\) are sufficiently small
in these parameters. The signed polynomial magnitudes
were never assumed monotone under deletions.

Apply this to the \(O(qL_2)\) intervals in the deck.
It implies \(qL_2\gg n^{4-\rho}\) for arbitrary
fixed small \(\rho\) and sufficiently small losses.
In the remaining case \(L_2\gg n^{4-\rho-\gamma}\).
Averaging the indicator of the
thickened high set over the \(q\) decks and a common
interval shift gives **one** real \(\theta\) for which
\(\theta+k\omega\), \(0\le k<L_2\), has
\(L_2 n^{-O(\delta+\nu+\eta)}\) high positions.
Indeed the integral of the sum of these indicators
over the decks and over the common interval of width
\(O((B_0L_1+q)/(qN))\) covers the high measure; its
domain has mass \(n^{-2+O(\delta+\nu+\eta)}/L_2\).
Overlaps only increase the integral. Applying the
same one-coordinate Fejér calculation as §2 gives an
actual \(y\in A\) and \(n^{1-O(\delta+\nu+\eta)}\)
distinct \(x\in A\) with
\[
 \|\omega(P(x)-P(y))\|
       \ll n^{O(\delta+\nu+\eta)}/L_2 .
\]

**One more uniform exit.** If
\(|k\omega-a|\) is small and \(\ell=\mathrm{lcm}(q,k)\),
the whole thickened carrier is in a single comb
of modulus \(\ell\) and normalized width
\[
 O\left(\frac{\ell(B_0L_1+q)}{qN}
           +\frac{\ell L_2}{k}|k\omega-a|\right).
\]
Indeed the \(q\) deck shifts and \(k\)-rational step
become integers after multiplication by \(\ell\).
Whenever this width is \(\le n^{-2+\epsilon}\) for the
fixed \(\epsilon\) in the uniform comb exclusion,
such a carrier is impossible irrespective of the
polynomial residue concentration.

## 5. Remaining obstacle

It is false that just one narrow irrational or
fine-grid phase arc cannot contain many cubic roots:
\(A=s[1,n]\), \(P(x)=x^3\), and a phase extremely close to
\(1/s^3\) give an example already at \(s=n,M=n^2\).
The denominator need not be small. Also, at arbitrary
polynomial height \(M\gg n^5\), pigeonholing into
\(O(n^4)\) such arcs gives examples even at a fixed
badly approximable frequency. An argument must use
critical-scale arithmetic and the joint requirement
of many *actual high values on the same real AP*,
not just forbid concentration at one phase. In the
critical regime, the concrete remaining two-dimensional
carrier has small deck \(q\), a long real step, and
evades the rational-approximation condition above.
No general bounded-rank carrier is yet forced, and no
assertion here closes either all these surviving
carriers or the original target.
