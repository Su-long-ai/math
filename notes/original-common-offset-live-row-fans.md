# Common real offset, two fixed live rows, and a two-level family of readings

**Proved as an obstruction forced by any fixed power excess.**
This uses the *same* dyadic part of the real spectrum, including
intermediate amplitudes. There is no minimal growth, low-fold
or supplied menu hypothesis. The offsets are **exactly** the same.
The grid is deeper than the [earlier two-digit matching](../checkpoints/original-true-cubic-carry-apertures.md);
a count of distinct two-digit numbers here is not a matching in
the two digits separately. The unrestricted scalar bound remains open.

## 1. Statement on genuine angles and roots

Let \(f(x)=a x^3+b x^2+c x+e\) be a fixed integral cubic, \(a\ne0\).
Let \(X\) be \(n\) integers in a comparable **same-sign** shell
\(|x|\asymp M=n^{C+o(1)}\), \(C\ge1\) fixed; for large \(n\)
the readings are injective there. Set
\[
 F(\theta)=\sum_{x\in X}e(\theta f(x)),\quad G=|F|^4,\quad
 T=\int G^2=n^{5+\delta+o(1)},\quad
 H(d)=\int G(\theta)G(\theta+d)\,d\theta\ge T/n^{o(1)}
\]
for fixed \(0<\delta\le1\) and any selected real \(d\), including
zero. Use \(L=n^{o(1)}\) for changing factors. We choose
**before** the prime a set \(\Omega\) of measure \(\mu\) on which
\[
 V\le |F(\theta)|,\ |F(\theta+d)|\le LV,\qquad
 V=n^{1-\tau+o(1)},\quad 0\le\tau\le(1-\delta)/4,\quad
 \mu=n^{-3+\delta+8\tau+o(1)} .                                   \tag{1}
\]
The notation means that **both** amplitudes lie in \([V,LV]\).
To do this cut away either amplitude below
\(c_0(H(d)/T_4)^{1/4}\), for a small constant \(c_0>0\),
and take a dyadic pair carrying \(H(d)/L\). Here
\(T_4=\int G\le Ln^2\) by the binary divisor bound. Unequal
exponents are impossible on this pair: a ratio at most
\(n^{-\epsilon}\) costs at most \(n^{-4\epsilon}T\) by the
larger endpoint's eighth power. Use a subsequence for fixed
amplitude exponents if necessary.

Fix \(0<4\sigma<\delta\), put
\[
 \beta=1-2\tau-\sigma,\quad Q=n^\beta,\quad
 \rho=\max\left(0,\min\left\{C-3\beta,\
      (C-2-\delta)/2+2\sigma,\ \sigma\right\}\right).
                                                                    \tag{2}
\]
Then \(\beta>1/2,\ \beta>2\tau\), and \(\rho=0\) for
\(C\le2+\delta-4\sigma\).

For a fixed integer \(j\ge2\) and almost every prime
\(q\in[Q,2Q]\), there is **one** \(u\in[0,1)\), and there
are two **fixed distinct** residues \(r,s\bmod q\). Put
\(A_r=3ar+b,\ d_r=f'(r)\), and similarly for \(s\). They may
be required to satisfy
\[
          A_r d_r A_s d_s\ne0,\qquad A_r d_s-A_s d_r\ne0
                                   \pmod q.                         \tag{3}
\]
Write \(X_r=X\cap(r+q\mathbb Z)\), \(m_r=|X_r|\) and
\(F_r\) for the original sum on \(X_r\).
Say a row is **live** at \(\phi\) if \(m_r>0\) and
\[
  |F_r(\phi)|\ge L^{-1}
       \max\{m_r V/n,\ \sqrt{m_r}V/\sqrt{nq}\}.                     \tag{4}
\]
Thus it beats the square-root amplitude by a factor
\(n^{\sigma/2-o(1)}\) and has at least \(n^{\sigma-o(1)}\)
roots. This is a modulus assertion; no sign alignment across
several different angles is assumed.

Use **actual** angles of the form
\[
 \theta=\frac{u+h+q^j l+q^{j+2} t}{q^{j+3}}\in\Omega,\qquad
 0\le h<q^j,\quad 0\le l<q^2,\quad 0\le t<q,                        \tag{5}
\]
where the three indices are integers. There are at least
\[
                   q^{j-2} n^{\delta-2\sigma-\rho-o(1)}            \tag{6}
\]
different \(h\)'s with all of the following properties.

1. For at least one common \(l,t\), row \(r\) is live at
   \(\theta\) and row \(s\) at \(\theta+d\).
2. At each of these same \(h\)'s, at least
   \(n^{\delta-3\sigma-o(1)}\) different \(l\)'s admit a
   \(t\) with \(r\) live, and at least as many admit a \(t\)
   with \(s\) live on its side. Both full-sum amplitudes
   in (1) are required at each actual witness, even if just
   one of the two fixed rows is required there.
3. These two secondary menus have at least
   \(n^{\delta-3\sigma-\tau-o(1)}\) common \(l\)'s, in
   addition to the nonempty guarantee above (i.e. take
   the larger lower bound, not their sum). A common \(l\)
   uses a single actual \(t\) on both sides.

At **critical** height \(C=2\), take \(j=2\) to get one true
offset on the \(q^5\)-grid and at least
\(n^{\delta-2\sigma-o(1)}\) different leading readings.
At **every polynomial height** the same \(j=2\) gives at least
\(n^{\delta-3\sigma-o(1)}\) readings on that \(q^5\)-grid.
The pair \(r,s\) can even be kept fixed on a set of offsets
of measure at least \(n^{\delta-2\sigma-\rho-o(1)}/q^2\),
allowing the individual menus to vary with the offset.

To see the significance of the two levels, write \(x=r+qy\).
After removing its constant the row phase on the first side is
\[
 e\left(
     a\,\frac{u+h}{q^j} y^3
   + A_r\frac{u+h}{q^{j+1}}y^2
   + d_r\frac{u+h}{q^{j+2}}y
   + l\left(\frac{A_r y^2}{q}+\frac{d_r y}{q^2}\right)
                                                      \right).       \tag{7}
\]
On the other side replace \(r\) by \(s\) and insert the
fixed weight \(e(d(f(s+qy)-f(s)))\).
The top digit \(t\) does not alter either row magnitude.
Different \(h\)'s in (6) give **different cubic coefficients**
modulo one. For a fixed \(h\), different \(l\)'s give
**different linear coefficients** modulo one and genuinely
linked quadratic readings. They need not have different
quadratic coefficients. The linear and quadratic parameters
have not been chosen independently.

## 2. Projection to the actual leading fraction

Remove the \(O_f(1)\) singular residues \(A_r d_r=0\bmod q\);
denote the remaining alphabet by \(X^*\) and the sum by \(F^*\).
By divisor averaging on nonzero raw differences, typically
\(\sum m_r^2\le L n^2/Q\). The singular rows and indeed any
bounded number of other rows together have \(O_f(Ln/\sqrt Q)=o(V)\)
roots. This remains true even if the rows are chosen later.

Put
\[
 R_q(\theta)=
   \sum_{b_0\bmod q^3}
       \left|\sum_{\substack{x\in X^*\\x\equiv b_0\bmod q^3}}
                                  e(\theta f(x))\right|^2 .
\]
Then
\[
 q^{-3}\sum_{i\bmod q^3}|F^*(\theta+i/q^3)|^2\le3R_q(\theta).        \tag{8}
\]
Indeed every prescribed score modulo \(q^3\) has at most
three nonsingular root classes: modulo \(q\) this is the
degree bound, and each root lifts uniquely digit by digit
because the derivative is a unit. Apply Cauchy inside each
score class. The pointwise bound \(R_q\ll n(1+M/Q^3)\)
is immediate by raw spacing.

There is a further gain **before** selecting the common
offset. Average over the prime dyad. We have
\[
 \left\|\mathbb E_q(R_q-|X^*|)\right\|_2
         \le L\min\{\sqrt{nM}/Q^2,\ n/Q\}.                          \tag{9}
\]
In fact the nonzero Fourier terms are true ordered chords
with \(q^3\mid x-y\), \(x\ne y\). Each nonzero
\(f(x)-f(y)\) determines at most \(L\) such ordered pairs
by choosing the divisor \(x-y\), then solving a quadratic.
Each nonzero raw difference permits only \(O(1)\) dyad
primes. The maximum averaged coefficient is \(\le L/Q\).
The sum of the averaged coefficients is at most
\(L\min(nM/Q^3,n^2/Q)\): use respectively the raw spacing
for each \(x,q\), or charge all primes for each pair. Parseval
proves (9). We do **not** claim this bound for the average
of the individual norms.

Integrate against \(1_\Omega\) and apply Cauchy. Dividing
the two error bounds by \(n\sqrt\mu\) gives exponents
\((C-2-\delta)/2+2\sigma\) and
\((1-\delta)/2-2\tau+\sigma\). The second is at least
\(\sigma\), and we can get \(\sigma\) itself at **all heights**:
write \(b_z\) for the coefficients of \(\mathbb E_q(R_q-|X^*|)\).
Then \(b_0=0\), and for every other \(z\), each ordered chord
is present for only \(O(1)\) primes. Hence
\(0\le b_z\le L C_2(z)/Q\), with \(C_2(z)\) the coefficient of
\(|F|^2\). Expanding a fourth power with these nonnegative
coefficients gives
\[
  \|\mathbb E_q(R_q-|X^*|)\|_4^4\le L T/Q^4,\qquad
  \frac{1}{\mu}\int_\Omega\mathbb E_q(R_q-|X^*|)
       \le L(T/\mu)^{1/4}/Q\le L V^2/Q\le L n^{1+\sigma}.
\]
This compares with the *actual* moment, not the conjectural
one. Together with the pointwise and second-moment bounds
this gives
\[
             \mathbb E_q \int_\Omega R_q\le L n^{1+\rho}\mu.
\]
Use positivity of \(R_q\) and Markov twice. For almost every
prime retain a set \(\Omega_q\subset\Omega\) with measure
\((1-o(1))\mu\) on which \(R_q\le L n^{1+\rho}\).
On a fibre of \(\{q^3\theta\}\) meeting \(\Omega_q\),
(8) applied at any one retained point shows that **at most**
\[
                       L q^3 n^{1+\rho}/V^2                        \tag{10}
\]
points in that fibre belong to \(\Omega_q\).
This uses \(|F^*|\ge V/2\) there. The proof did not
replace a typical prime by a prime chosen separately for each
angle.

## 3. A full set of lifts and its top-digit multiplicities

Averaging (5) over \(0\le u<1\) gives one \(u\) with at least
\[
                        q^{j+3}\mu/L                              \tag{11}
\]
different triples \(h,l,t\) in \(\Omega_q\). Fix this \(u\).
For a fixed \(h\) all these triples are in one fibre of
\(\{q^3\theta\}\), hence obey (10). For a fixed \(h,l\)
let \(D_{hl}\) be the number of their \(t\)'s. One has
\[
                      D_{hl}\le L n^2/V^2 = n^{2\tau+o(1)}.         \tag{12}
\]
Indeed, for the angles in that top-digit orbit, orthogonality
and the cubic degree bound modulo \(q\) give
\(\sum_{t\bmod q}|F^*(\theta_0+t/q)|^2
  \le3q\sum_r m_r^2\le Ln^2\), where \(\theta_0\) is (5)
with \(t=0\). The same inequality holds at \(\theta_0+d\).

Choose one dyadic range \([D,2D)\) for the nonempty \(D_{hl}\),
retaining at least (11) up to a subpower factor. Discard those
\(h\) with fewer than \(q^3\mu/(LD)\) retained \(l\)'s;
the loss can be taken at most half by choosing the factor \(L\)
sufficiently large. Write \(B_h\) for the surviving set of
\(l\)'s at a retained \(h\). By (10) the number of such \(h\)'s
is at least
\[
              q^j\mu V^2/(L n^{1+\rho})
                  =q^{j-2}n^{\delta+2\tau-2\sigma-\rho-o(1)} .        \tag{13}
\]
Moreover
\[
                     |B_h|\ge n^{\delta+2\tau-3\sigma-o(1)}/D.       \tag{14}
\]

## 4. Fix the two rows without losing the secondary menus

Use the same probability measure on the nonsingular rows
throughout: the half-and-half mixture of masses proportional
to \(m_r\) and to \(m_r^2\). At each \((h,l)\) with
\(l\in B_h\), the probability of (4), on **either** specified
side, is at least
\[
              p_* = L^{-1}\max(V/n,\ D V^2/n^2) .                  \tag{15}
\]
This remains true after excluding any fixed bounded number of
rows. Here the constant bound may be fixed in advance but the
exceptional names can be arbitrary. Take the subpower factors
in the two tests (4) sufficiently generous.

For the first part, at any one of the actual \(D_{hl}\) lifts
the retained full amplitude after exclusions is at least
\(V/2\). The discarded low row magnitudes cost at most
\[
            L^{-1}\{(V/n)\sum m_r+
               (V/\sqrt{nq})\sum\sqrt{m_r}\}\le 2V/L .
\]
This leaves mass \(\gg V/n\) in the first measure.
For the second part take the same excluded rows at **all** of
these lifts. Orthogonality over the entire top digit bounds
the sum of squares by \(3q\) times the sum of squared
remaining row magnitudes, each independent of \(t\).
The latter sum of squared magnitudes is therefore
\(\gg D V^2/q\). The rows failing (4) cost at most
\[
         L^{-2}\{(V/n)^2\sum m_r^2+(V^2/(nq))\sum m_r\}
                 =o(V^2/q)
\]
when this \(L\) dominates the previous subpower losses.
Since \(|F_r|\le m_r\), normalizing the remaining squared
masses proves the other lower in (15).

For a fixed \(h\) on each side delete rows live at fewer than
\(p_*|B_h|/8\) of its secondary readings. By averaging the
deleted live mass over \(l\), at most a quarter of the readings
lose more than \(p_*/2\) of that probability on each side.
Thus at least half the \(l\)'s allow a simultaneous choice of
independent rows, surviving these deletions and live together,
with probability at least \(p_*^2/4\) **including** requirement
(3). For after choosing \(r\), the finitely many forbidden
\(s\)'s can already be excluded in (15): the equation in \(s\)
is a nonzero quadratic as \(A_r\ne0\bmod q\). The loss from
deletion was bounded on the original probability space.

Consequently with probability \(\gg p_*^2\) two independently
chosen rows satisfy (3), both survive and have at least
\(p_*^2|B_h|/16\) common readings. This follows by comparing
the expectation to the maximum \(|B_h|\). The number is a
positive integer, hence at least one. The top digit never
changes the two row magnitudes, so any retained actual top
lift for a common reading works. Since
\[
 \frac{\max(n^{-\tau},D n^{-2\tau})}{D}\ge n^{-2\tau},
 \qquad
 \frac{\max(n^{-\tau},D n^{-2\tau})^2}{D}\ge n^{-3\tau},
\]
(14) gives both secondary bounds. Finally average in \(h\):
one fixed pair works on at least \(p_*^2/L\) times (13),
which gives (6).

For the offset-measure addendum put \(N(u)\) equal to the
number of all retained triples in \(\Omega_q\) at that offset
before dyadic pruning. Restrict to offsets with
\(N(u)\ge q^{j+3}\mu/4\), preserving at least half of the
integral of \(N\). Use the largest triple-count dyad at each
such \(u\), breaking ties by the first index. The same
discard of small \(B_h\)'s costs at most half the chosen dyad.
Thus (13) still holds with \(q^{j+3}\mu\) replaced in its
derivation by \(N(u)\), and (14) is unchanged. Integrating
the expected number of qualifying heads of a random pair
over \(u\) therefore gives the lower (6) on that integral.
All selections are measurable, since the band is measurable
and the choices are finite. Fix a pair attaining this bound.
The head count is at most \(q^j\), so the offsets attaining
at least half the lower bound have at least the asserted
measure, absorbing constants into \(L\).

[Localized version and remaining test](../checkpoints/original-common-offset-live-row-fans.md)
· [finite genuine arithmetic](../experiments/original_common_offset_live_row_fans.py).
