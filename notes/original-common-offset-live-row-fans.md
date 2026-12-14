# Common real offset, fixed aligned rows, and a two-level family of readings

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

For each fixed \(j\ge2\) and almost every prime \(q\in[Q,2Q]\)
there are **fixed distinct** residues \(r,s\bmod q\), or even
arbitrary fixed positive numbers of such rows on the two sides.
Write \(A_r=3ar+b,\ d_r=f'(r)\), and similarly for \(s\).
For every pair of different chosen rows we can require
\[
      A_r d_r A_s d_s\ne0,\qquad A_r d_s-A_s d_r\ne0\pmod q.           \tag{3}
\]
Write \(X_r=X\cap(r+q\mathbb Z)\), \(m_r=|X_r|\), and \(F_r\)
for the original sum on \(X_r\). A row is **aligned** at \(\phi\)
if
\[
  V/(4q)\le m_r\le Ln/q,\qquad
  V/(4q)\le \Re\!\left(F_r(\phi)\overline{F(\phi)}/|F(\phi)|\right)
       \le |F_r(\phi)|\le LV/q.                                      \tag{4}
\]
Thus its magnitude is at least \(n^{\sigma/2-o(1)}\sqrt{m_r}\).
This is alignment with the **actual full sum at its own angle**,
not the assertion of a constant phase across different witnesses.

On a set of offsets \(u\in[0,1)\) of measure at least
\(\mu V^2/(Ln^{1+\rho})\), for each single **exact** \(u\)
there are at least \(q^{j+3}\mu/L\) different pairs \((h,l)\)
with a common top lift in
\[
 \theta=\frac{u+h+q^j l+q^{j+2}t}{q^{j+3}}\in\Omega,\quad
 0\le h<q^j,\quad 0\le l<q^2,\quad 0\le t<q,                          \tag{5}
\]
where all three indices are integers. All chosen first-side
rows satisfy (4) at \(\theta\) and all chosen second-side rows
at \(\theta+d\), with that **same** \(t\) (it can vary with
\(u,h,l\)). Each such \((h,l)\) has at most \(L\) actual \(t\)'s
in \(\Omega\). The pairs may simultaneously be required to have
\[
\begin{split}
 \#\{h\}&\ge q^{j-2} n^{\delta+2\tau-2\sigma-\rho-o(1)},\\
 \#\{l\text{ at }h\}&\ge n^{\delta+2\tau-3\sigma-o(1)}
                                 \quad\text{at each retained }h .
\end{split}                                                         \tag{6}
\]
In particular on the \(q^5\)-grid (\(j=2\)), at **every
polynomial height**, both levels have size at least
\(n^{\delta+2\tau-3\sigma-o(1)}\); the leading level improves
to \(n^{\delta+2\tau-2\sigma-o(1)}\) at critical height \(C=2\).
The total number of pairs is at least
\(n^{2+\delta-2\tau-5\sigma-o(1)}\), not just the product of
these two individual lower bounds.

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

## 2. Three projections, all estimated before choosing the rows

Remove the \(O_f(1)\) singular residues \(A_r d_r=0\bmod q\);
denote the remaining alphabet by \(X^*\) and the sum by \(F^*\).
By divisor averaging on nonzero raw differences, typically
\(\sum_r m_r^2\le L n^2/Q\). The singular rows together have
\(O_f(Ln/\sqrt Q)=o(V)\) roots.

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
\((1-\delta)/2-2\tau+\sigma\). More importantly, the
following argument reaches \(\sigma\) at **all heights** and
also controls both the top digit and the true individual rows.
Use two further nonnegative projections on the **whole** input:
\[
 D_q(\theta)=q^{-1}\sum_{t\bmod q}|F(\theta+t/q)|^2,\qquad
 U_q(\theta)=\sum_{r\bmod q}|F_r(\theta)|^2 .
\]
For \(B_q=R_q,D_q,U_q\) in turn, let \(b_z\) be the Fourier
coefficients of \(\mathbb E_q(B_q-\int B_q)\). Then \(b_0=0\).
An ordered nonzero chord is present for only \(O(1)\) primes,
since the tests are respectively \(q^3\mid x-y\),
\(q\mid f(x)-f(y)\), \(q\mid x-y\). Thus
\(0\le b_z\le LC_2(z)/Q\) where \(C_2(z)\) is the coefficient
of \(|F|^2\). Expanding the fourth power with these nonnegative
coefficients gives
\[
 \|\mathbb E_q(B_q-\textstyle\int B_q)\|_4^4\le L T/Q^4,\qquad
 \frac1\mu\int_\Omega\mathbb E_q B_q(\theta)\,d\theta
       \le n+L(T/\mu)^{1/4}/Q\le LV^2/Q.                             \tag{10}
\]
Here \(V^2/Q=n^{1+\sigma+o(1)}\). The same holds on
\(\Omega+d\). The right side uses the **actual** eighth moment,
not its conjectured bound. For \(R_q\), taking the minimum
with the pointwise and second-moment estimates gives instead
\(Ln^{1+\rho}\).

By positivity and Markov twice, for almost every prime retain
a set \(\Omega_q\subset\Omega\) of measure \((1-o(1))\mu\)
on which
\[
 R_q(\theta)\le Ln^{1+\rho},\qquad
 D_q(\theta), U_q(\theta), U_q(\theta+d)\le LV^2/q .                  \tag{11}
\]
Different changing \(L\)'s may be used.
On any fibre of \(\{q^3\theta\}\) meeting \(\Omega_q\),
(8) at a retained point shows that at most
\(Lq^3 n^{1+\rho}/V^2\) of its angles are in \(\Omega\),
since \(|F^*|\ge V/2\) there. On a top-digit fibre
\(\{q\theta\}\) meeting \(\Omega_q\), at most \(L\) are in
\(\Omega\), by (11) and the period \(1/q\) of \(D_q\).

## 3. Keep the actual directions and the same top digit

Fix any retained \(\theta\). At \(\phi=\theta,\theta+d\)
separately, project all row sums on the unit direction of
\(F(\phi)\), giving total at least \(V\). Exclude the singular
rows; this costs \(o(V)\). Exclude rows of size \(>L_1n/q\):
there are at most \(q/L_1\) and their total amplitude is
\(\le\sqrt{q U_q(\phi)/L_1}=o(V)\) by choosing \(L_1\)
sufficiently large and still subpower. Exclude individual
amplitudes \(>L_2V/q\), costing at most
\(q U_q(\phi)/(L_2 V)=o(V)\) by the same choice convention.
The rows of projected value below \(V/(4q)\) can contribute
at most \(V/4\) more. We are left with \(\gg q/L_2\) rows
meeting (4), taking \(L\) there sufficiently large.

Choose independently uniform row residues for the fixed number
of slots on each side. At this particular \(\theta\), the
probability that all are aligned and satisfy (3) is \(\ge1/L\):
after each choice there are only boundedly many forbidden next
names, since \(A_r d_s-A_s d_r\) is a nonzero quadratic in
\(s\) when \(A_r\ne0\bmod q\). By integration we may fix
this tuple of rows retaining a subset \(E\subset\Omega_q\) of
measure \(\ge\mu/L\), with alignment at the very same angles.

## 4. Count the exact offsets and their menus

For \(u\in[0,1)\) let \(N(u)\) count all triples in (5) lying
in \(E\). Its integral is \(q^{j+3}|E|\). For each \(h\)
the corresponding triples lie in one fibre of
\(\{q^3\theta\}\), whence
\[
 N(u)\le Lq^{j+3} n^{1+\rho}/V^2.
\]
The offsets with \(N(u)\ge q^{j+3}|E|/2\) therefore have at
least the asserted measure. At any one such \(u\), discard heads
with fewer than \(N(u)/(2q^j)\) triples. At least half of the
triples remain; projecting off \(t\) costs at most \(L\) by
(11), without ever choosing separate lifts for separate rows.
Thus we have at least \(q^{j+3}\mu/L\) pairs \((h,l)\), with
\[
  \#\{h\}\ge q^j\mu V^2/(Ln^{1+\rho}),\qquad
  \#\{l\text{ at }h\}\ge q^3\mu/L .
\]
These are exactly (6).

[Localized version and remaining test](../checkpoints/original-common-offset-live-row-fans.md)
· [finite genuine arithmetic](../experiments/original_common_offset_live_row_fans.py).
