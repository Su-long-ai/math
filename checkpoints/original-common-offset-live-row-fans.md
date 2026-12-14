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
with an additional loss at most \(n^\epsilon\) in the offset
measure, the total pair count and the two counts of (6):

* the exact \(u\)'s lie in any prescribed interval of length
  \(n^{-\gamma}\);
* the remaining \(\{q^l\theta\}\), \(2\le l\le j+2\), of every
  retained actual witness can each be required to lie in an
  independently prescribed interval of length \(n^{-\gamma}\).

Here \(\gamma>0\) is sufficiently small depending also on
\(\epsilon,j\) and the fixed total number \(k\) of rows.
The chosen offsets and rows may depend on the product box.
The second real angle stays **exactly** \(\theta+d\); its
corresponding coordinates are translated, not independently
prescribable. In this localized version the upper size and
amplitude cutoffs in (4) of the theorem and the top-digit cap
are allowed an extra factor \(n^\epsilon\).

To check the assertion, take \(0<\zeta<\epsilon/(10k+20)\)
and multiply all the cutoffs in (11) there by \(n^\zeta\).
For almost every prime the discarded measure is at most
\(\mu n^{-\zeta/2}\) by the estimates in §2 and Markov.
By (4) above each product box has measure
\(\gg\mu n^{-(j+2)\gamma}\) inside the original band;
compare the normalized bumps with their suprema.
Choose \((j+2)\gamma<\zeta/4\). Thus after the deletion
every box has measure \(\gg\mu n^{-\zeta/4}\).
Repeat the row selection with \(L_1,L_2\) multiplied by
\(n^{2\zeta}\), still leaving projected total \(\gg V\).
The probability loss for the \(k\) rows is at most
\(Ln^{2k\zeta}\). Both fibre caps incur an extra \(n^\zeta\).
Consequently the losses in the three counts and the offset
measure are all smaller than \(n^\epsilon\).

## 3. Real two-angle chord test

For any nonempty finite family of the actual witnesses at one
offset, put \(\alpha_i=F(\theta_i)/|F(\theta_i)|\) and form
\(C_{ir}=\overline{\alpha_i}F_r(\theta_i)\) using **all** rows.
Average the Hermitian row inner products over independent
uniform choices of the indices \(i,j\). Thus, without any
sign simplification,
\[
 \mathbb E_{i,j}\sum_r C_{ir}\overline{C_{jr}}
   =\sum_r|\mathbb E_i C_{ir}|^2
   \ge q^{-1}|\mathbb E_i |F(\theta_i)||^2\ge V^2/q.
\]
The \(x=y\) terms have absolute contribution at most \(n\);
so for \(V^2/q=n^{1+\sigma+o(1)}\) almost the full lower bound
survives on true nonzero chords \(q\mid x-y\). The individual
inner products have modulus at most \(LV^2/q\) by (11) of the
theorem in its unlocalized version. Therefore if the family
has power size one may also drop \(i=j\) at negligible cost.
In the expansion the phase is exactly
\[
 \theta_i(f(x)-f(y))+(\theta_i-\theta_j)f(y).
\]
The second term uses the rational difference of actual addresses
at the **same** offset. The argument also works on the displaced
side with its own true rotations.

In fact on **each chosen row** separately, (4) of the theorem
gives \(|\mathbb E_i C_{ir}|^2\ge V^2/(16q^2)\).
The diagonal is at most \(m_r\le Ln/q=o(V^2/q^2)\),
and individual products have modulus at most \(L^2 V^2/q^2\).
These lower bounds work also with nonuniform independent
samples. For example choose \(h\) uniformly from the first
menu, then \(l\) uniformly from its own secondary menu,
then one retained common \(t\). Equality of \(h\)'s or of
\(l\)'s costs a power-small probability by (6), so both
may be excluded simultaneously at negligible cost. Or fix
one \(h\) and sample its secondary menu, excluding just
equal \(l\)'s: now the rational change above is on the
\(q^3\)-grid and not on the \(q\)-grid. This argument does
not provide a lower at a **prescribed** address change.

## 4. Remaining gap

At \(C=2,\ j=2,\ \sigma=\delta/8\), for example, the
unlocalized theorem requires at least
\(n^{3\delta/4+2\tau-o(1)}\) distinct genuine cubic readings,
**each** with at least \(n^{5\delta/8+2\tau-o(1)}\) distinct
common secondary readings on **every** one of the fixed rows.
The cubic coefficients are spaced by at least \(1/q^2\);
this is no finer than the inverse cube of the nominal row
width \(M/q\) here. Two different secondary readings at the
same leading value give either different quadratic coefficients
or a pure linear change by a nonzero multiple of \(1/q\).
In particular each secondary menu of size \(J\) gives at least
\(\sqrt J\) different quadratic readings or at least
\(\sqrt J\) linear readings at one quadratic value.

One falsifiable target is a power saving against the
two-angle nonzero chord requirement, retaining the common
lower retuning in (7) of the theorem and the simultaneous
true directions. Independent row tunings or a single-row
square-root estimate averaged over freely chosen angles do
not do this. Another test is whether the first digit alone
must vary at an exact fixed offset. Equidistribution in (4)
does not answer it: that statement allows the offset to vary
inside its box. The scalar moment is still open.
