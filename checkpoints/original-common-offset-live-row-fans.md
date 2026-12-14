# Same selected band on real digit boxes; what must still be bounded

**Proved as a supply.** In the [common-offset theorem](../notes/original-common-offset-live-row-fans.md)
use the same actual \(\Omega\) chosen before the prime. No smoothness
or Fourier coefficient envelope is needed for the indicator of this
band.

## 1. Equidistribution of the selected angles in short boxes

Let \(\nu=1_\Omega\,d\theta/\mu\). For every interval \(I\)
on the circle,
\[
       \nu(I)\le L n^{2-\delta-4\tau} (|I|+M^{-2}).                   \tag{1}
\]
Indeed on \(\Omega\) one has \(G\ge V^4\). For any interval of
length \(h\le1/2\), majorize by a fixed multiple of \(h\) times
a translated Fejér kernel of order comparable to \(1/h\),
chosen to be bounded below by a constant times \(1/h\) on
the interval. Then
\[
  \int_I G \ll h\sum_{|z|\ll1/h}C_4(z)
                \le Ln^3(h+M^{-2})
\]
by the [short coefficient bound](../notes/original-true-cubic-carry-apertures.md#2-true-marked-octets-uniformly-before-picking-the-signs).
This also holds on larger intervals by the fourth moment.
Divide by \(\mu V^4\) for (1).

Now \(a_z=|\widehat\nu(z)|^2\) are the Fourier coefficients of
a probability, namely the difference of two independent samples.
For \(W\ge1\),
\[
        \sum_{|z|\le W} a_z
              \le Ln^{2-\delta-4\tau}(1+W/M^2).                     \tag{2}
\]
Take the Fejér kernel of order at least \(2W\) and \(\ll W\);
it majorizes these Fourier coefficients in the sum up to a
factor two. For a fixed first sample, integrate the kernel
against the second. In the interval of radius \(1/W\) use
the bound \(O(W)\), and in successive shells of radii
\(2^i/W\) use \(O(W 2^{-2i})\). Summing (1) gives (2).

The [shifted polynomial Gram proof](../notes/original-joint-prime-angular-boxes.md#2-uniformly-shifted-polynomial-gram)
applied to (2) now works for all fixed finite lists of coordinates
\(\{q_i^l\theta\}\), independent typical primes of exponents
\(\beta_i\), and distinct powers on each prime, provided
\[
                       l\ge2,\qquad l\beta_i>2-\delta-4\tau .        \tag{3}
\]
Indeed in (4) there replace \(2-\delta\) by \(2-\delta-4\tau\);
the second term after division by the height factor is
\(O(n^{-\delta-4\tau+\epsilon+o(1)})\) for coefficients
bounded by \(n^\epsilon\). The estimate is for the average of
**squared** absolute coefficients. Cauchy gives a power saving
also for the average absolute value. Thus the same finite
Fourier truncation and Markov argument yields
\[
         \int\prod_{i,l} b_{il}(q_i^l\theta)\,d\nu(\theta)
                      =1+O(n^{-\xi})                               \tag{4}
\]
for some \(\xi>0\), with arbitrary centres of the normalized
nonnegative bumps and widths down to a sufficiently small fixed
power \(n^{-\gamma}\), simultaneously. This is a positive
**selected-band** assertion. It does not permit an arbitrary
signed marking of the original octets on top of the band.

In particular at \(\beta=1-2\tau-\sigma\) even \(l=2\)
has a margin \(\delta-2\sigma>0\). All powers
\(l=2,\ldots,j+3\) can be used at once. The result applies at
all shell heights, including those where \(q^3>M^2\).

## 2. Localization without changing the two readings within a witness

Fix an arbitrarily small \(\epsilon>0\). At a typical prime one
can require the following at the same time as the
[common-offset conclusion](../notes/original-common-offset-live-row-fans.md#1-statement-on-genuine-angles-and-roots),
with an additional loss at most \(n^\epsilon\) in the powers
in (6) there and in the two secondary counts:

* the single exact \(u\) lies in any prescribed interval of
  length \(n^{-\gamma}\);
* the remaining \(\{q^l\theta\}\), \(2\le l\le j+2\), of every
  retained actual witness can each be required to lie in an
  independently prescribed interval of length \(n^{-\gamma}\).

Here \(\gamma>0\) is sufficiently small depending also on
\(\epsilon\) and \(j\). The chosen offset and two chosen rows
may depend on the product box. The second real angle stays
**exactly** \(\theta+d\). Its corresponding coordinates are
therefore translated, not independently prescribable.

To check the assertion, take \(0<\zeta<\epsilon/10\) and
increase the cutoff on \(R_q\) to \(n^{1+\rho+\zeta}\).
For almost every prime the discarded measure is at most
\(\mu n^{-\zeta/2}\), by the averaged bounds in §2 of the common-offset theorem
and Markov. By (4), each of the prescribed product boxes has
measure \(\gg\mu n^{-(j+2)\gamma}\) inside the original band;
compare the normalized bumps with their suprema.
Choose \((j+2)\gamma<\zeta/4\). Thus after the deletion
the box has measure \(\gg\mu n^{-\zeta/4}\). Repeat the proof
of (11) and the dyadic pruning on that set, leaving all
top-lift counts as inequalities. Formula (10) loses
\(n^\zeta\), and the lower size in (11) loses \(O(n^{\zeta/4})\).
The losses in (13) and (14) are consequently smaller than
\(n^\epsilon\); the probability argument (15) is unchanged.
A positive but subunit lower on the common count is still a
nonempty integer menu.

## 3. The two remaining tests

At \(C=2,\ j=2,\ \sigma=\delta/8\), for example, the
unlocalized theorem requires at least \(n^{3\delta/4-o(1)}\)
different genuine cubic readings, **each** with at least
\(n^{5\delta/8-o(1)}\) different secondary readings on **each**
of the two fixed rows. Their intersection has at least one
actual common secondary reading, and has the stronger lower
\(n^{5\delta/8-\tau-o(1)}\) when that power is positive.
The cubic coefficients are spaced by at least \(1/q^2\);
this is no finer than the inverse cube of the nominal row
width \(M/q\) here. Two different secondary readings at the
same leading value give either different quadratic coefficients
or a pure linear change by a nonzero multiple of \(1/q\).
In particular each secondary menu of size \(J\) gives at least
\(\sqrt J\) different quadratic readings or at least
\(\sqrt J\) linear readings at one quadratic value.

One falsifiable target is an upper power-saving against this
two-level requirement, keeping the common lower retuning in
(7) of the theorem and the actual two full amplitudes. The
mere fact that each individual row can support many arbitrary
quadratic and linear tunings does not address that question.
A separate test at the **bottom** of the amplitude range is
whether the true same-row off-diagonal chords can support the
necessary first-level menu at all its secondary changes.
A single fixed-offset moment upper which loses the number
of rows or the number of allowed lower tunings does not yet
give either test. In particular equidistribution in (4) does
not say that both individual digits of \(h\) vary at the
same exact \(u\), or that the two secondary menus agree.
