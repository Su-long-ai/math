# A real two-digit matching at the actual amplitude, and live raw rows

**Proved as necessary conditions for a power excess.** Use the
[notation of the aperture estimate](../notes/original-true-cubic-carry-apertures.md#2-true-marked-octets-uniformly-before-picking-the-signs).
In particular \(M=n^{C+o(1)}\), \(C\ge1\), \(X\) is on a
comparable shell, \(T=T_8=n^{5+\delta+o(1)}\) for fixed
\(0<\delta\le1\), and \(H(d)\ge T/n^{o(1)}\).
No low-fold or minimal-growth hypothesis is made.

## 1. Select the band before the row prime

Select one positive dyadic band \(\Omega\) of
\[
             G(\theta)G(\theta+d)=|F(\theta)F(\theta+d)|^4
\]
by the two amplitudes separately, with integral at least
\(T/n^{o(1)}\). Indeed amplitudes below
\(c(H(d)/T_4)^{1/4}\) in either slot cost at most \(2c^4 H(d)\).
On a subsequence let the **smaller** amplitude have size
\(n^{1-\tau+o(1)}\), so \(0\le\tau\le(1-\delta)/4\).

Choose any \(0<\sigma<\delta/2\), and set
\[
       \beta=1-2\tau-\sigma,\qquad Q=n^\beta,\qquad
       \kappa=\delta-2\sigma>0 .
\]
Then \(1/2<\beta<1\) and
\(\beta-2\tau\ge\delta-\sigma\).
For almost every prime \(q\asymp Q\) the following conclusions
hold for this **same band**.

* At all heights there are \(\ge n^{\kappa-o(1)}\) distinct
  first digits \(k\bmod q\) in \(\theta=(k+u)/q^2\) on
  \(\Omega\), with all the \(u\)'s in one interval of length
  \(\min(1,q^2/M^2)\) in \([0,1)\).
* If \(q^3\le M^2\), write instead
  \(\theta=(k+u)/q^3\). In a **single** interval of length
  \(q^3/M^2\) in \([0,1)\), at least
  \(q n^{\kappa-o(1)}\) different pairs of low digits of \(k\)
  occur on \(\Omega\). Consequently we can select
  \(\ge n^{\kappa-o(1)}\) of those actual angles with the
  first digits pairwise distinct **and** the second digits
  pairwise distinct. This applies at critical height \(C=2\).
  With a bounded ratio \(q^3/M^2>1\) one can use the whole
  interval with constant-factor changes.
* At each of the actual positions so obtained there are at least
  \(n^{\beta-2\tau-o(1)}\) different nonsingular rows which
  contribute with positive projection on the global phase and
  beat their own square-root size by a factor
  \(n^{\sigma/2-o(1)}\). This holds for **both** real angles
  \(\theta,\theta+d\), with the same \(q\), but possibly with
  different rows. The coherent within-row second moment is
  carried by genuine **nonzero** chords, not their diagonal.

For instance \(\sigma=\delta/4\) gives a matching with
\(n^{\delta/2-o(1)}\) edges at critical height, at least
\(n^{3\delta/4-o(1)}\) contributing rows per side and a gain
\(n^{\delta/8-o(1)}\) above the row square-root scale. The
numerator digits have **not** been interpreted as two freely
variable retunings.

## 2. Fine cells without a smoothness assumption on the band

Take \(a=2\) or \(3\), with \(q^a\le M^2\), and write
\(u=\{q^a\theta\}\), \(k=\lfloor q^a\theta\rfloor\).
Partition \([0,1)\) into equal cells of width
\(w\asymp q^a/M^2\), no larger than \(q^a/M^2\).
Some cell has band integral at least
\(w T/n^{o(1)}\). For **any** cell \(I\), prefix \(k_0\bmod q^j\),
\(1\le j<a\), and real translate \(s\), one has
\[
 \int_{u\in I,\, k\equiv k_0\bmod q^j}
       G(\theta+s)\,d\theta
          \le Lw\,n^3/Q^{j+1}.                                    \tag{1}
\]
To see this use a nonnegative integrable majorant on the
**real** \(u\)-line for the cell, of integral \(O(w)\) and
Fourier support \([-1/w,1/w]\). For instance take a fixed
multiple of the square of
\(\sin(\pi (u-u_I)/w)/(\pi (u-u_I)/w)\) centred at the midpoint.
The usual triangular transform follows by convolving two interval
indicators. Summing only over the \(q^{a-j}\) lifts gives at most
\[
    O(w/q^j)\left(T_4+
        \sum_{\substack{0<|z|\ll M^2\\q^{a-j}\mid z}} C_4(z)\right).
\]
The sum is at most \(Ln^3/Q\) simultaneously for all these
choices by (2) of the aperture estimate and divisor averaging.
This proves (1). It also works when \(q^a/M^2\) is bounded
above by a constant, with the single-cell option as appropriate.

On \(\Omega\) use the smaller fourth power trivially and (1)
for the other one. The winning cell therefore has at least
\[
           n^{(j+1)\beta-2+\delta+4\tau-o(1)}
\]
different prefixes. For \(j=1\) this is the first assertion.
For \(j=2\) it gives \(q n^{\kappa-o(1)}\) pairs. An edge in
the bipartite digit graph touches at most \(2q\) edges, so
greedy selection gives the matching. This argument does not
use an unknown Fourier expansion of the selected dyadic mask.
In particular the winning cell can **depend** on the band.
The separate [every-centre theorem](../notes/original-true-cubic-carry-apertures.md#3-every-aperture-many-different-numerator-prefixes)
does not say that one fixed dyadic class regenerates in every
prescribed cell.

## 3. True rows, with no independent adjustments

Write \(f(x)=a_3x^3+b x^2+c x+e\). Let
\(X_r=X\cap(r+q\mathbb Z)\), \(m_r=|X_r|\),
\(F_r(\phi)=\sum_{x\in X_r}e(\phi f(x))\).
At a typical \(q\),
\(\sum_r m_r^2\le L n^2/Q\) by divisor counting on nonzero
raw differences. The \(O_f(1)\) singular residues where
\((3a_3r+b)f'(r)=0\bmod q\) hold at most \(L n/\sqrt Q\)
roots and hence contribute \(o(n^{1-\tau+o(1)})\) relative
to either full amplitude, since \(\beta>2\tau\).

At \(\phi=\theta\) or \(\theta+d\) put \(V=|F(\phi)|\)
and project each \(F_r(\phi)\) onto the direction of \(F(\phi)\).
Keep nonsingular rows whose real projection is at least
\[
                    \frac{V}{4\sqrt{nq}}\sqrt{m_r}
\]
and whose \(m_r>0\). The discarded small projections cost at
most \(V/4\) by Cauchy. The kept sum of projections is
at least \(V/2\); Cauchy with \(\sum m_r^2\) gives the
stated number of rows. The factor above \(\sqrt{m_r}\) is
at least \(n^{\sigma/2-o(1)}\). In particular
\[
 \sum_{r\ \mathrm{kept}}\ \sum_{\substack{x,y\in X_r\\x\ne y}}
       e\big(\phi(f(x)-f(y))\big)
      \ge V^2/(4q)-n \gg V^2/q .
\]
Rows here are selected on the actual angle, not after modifying
the angle separately in each row.

For clarity, with \(x=r+qy\), \(A_r=3a_3 r+b\),
\(d_r=f'(r)\), the exact cubic-grid row phase after removing
the row constant is
\[
  e\left(
     a_3 u y^3+ A_r\frac{k+u}{q} y^2+
                            d_r\frac{k+u}{q^2} y\right).
\]
On the square grid it is
\(e(a_3 q u y^3+A_r u y^2+d_r(k+u)y/q)\).
The other side uses the same angle plus \(d\).
Thus the integer part in the cubic grid gives many different
quadratic digits and linked linear readings, not just many
different top digits with identical row phases.

**Remaining test.** At \(C=2\), try to bound the mass of
a two-digit graph supporting these live rows **on the same
original band**, using its real width and the link to the
linear reading. For the test at \(\sigma=\delta/4\), a bound
of \(q n^{\delta/2-\epsilon}\) on the number of such edges
in every fine cell at a typical prime, for some fixed
\(\epsilon>0\), would contradict the supply. The width
\(q^3/M^2\) in \(u\) is not small enough to identify the
angles at the scale \(q^3/M^3\), so one cannot freeze \(u\)
or the full cubic phase in this argument. The unrestricted
scalar moment remains **open**.
