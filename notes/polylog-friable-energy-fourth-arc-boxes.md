# Remove the low rational boxes from the full fourth moment

18 December 2026 UTC. **An unconditional relative removal at the
original cutoff, not a fourth-moment bound.** Applying the existing
Ramanujan arc estimate to the **square** of the actual sum pays all
symmetric scales strictly below \(T^{5/12}\) at the limiting target.
The rectangular form also locates both approximation parameters of
the remaining frequencies. The argument works on a sufficiently
fine prime grid whose fourth moment is exactly the integer energy.

Let \(F(\theta)=\sum_{1\le n\le T} a_ne(n\theta)\), with
\(e(s)=e^{2\pi i s}\). The support is in the actual fixed-cutoff
smooth stock, and \(|a_n|\le1\); no multiplicativity of the weights is
required here. Write \(N=\sum_n|a_n|\le T^{1/3+o(1)}\) and
\(\mathcal E=\int_{\mathbb R/\mathbb Z}|F|^4\).
For \(Q,B\ge1\), define the real rational box
\[
 {\mathfrak M}(Q,B)
 =\{\theta:\ \exists\,1\le q\le Q,\quad T\|q\theta\|\le B\}.
\]
The arc about a reduced \(a/q\) has radius \(B/(qT)\),
not \(B/T\). We prove
\[
 \int_{{\mathfrak M}(Q,B)} |F|^4
 \ll T^{o(1)}
       \left(\frac{BQ}{T}\mathcal E+\frac{B}{T}N^4\right).
                                                               \tag{1}
\]
It is sufficient that \(Q,B\) are at most fixed powers of \(T\).

## 1. Continuous proof, including overlapping arcs and \(q=1\)

This is the rectangular version of the
[reduced-shell coefficient estimate](polylog-friable-energy-rational-shells.md).
For a directly replayable majorant take
\(\phi(x)=\max(0,2-|x|)\); it is at least 1 on \([-1,1]\),
nonnegative, and has Fourier transform
\(\widehat\phi(v)=(\sin(2\pi v)/(\pi v))^2\), valued at 4 at zero.
Set
\[
 \Phi_{Q,B}(\theta)=\sum_{q\le Q}\sum_{a\bmod q}^{*}
 \sum_{k\in\mathbb Z}
 \phi\!\left(\frac{qT}{B}(\theta-a/q-k)\right).
\]
If a witnessing fraction is not reduced, reduce it; both
\(q\) and \(T|q\theta-a|\) decrease. Thus \(\Phi_{Q,B}\ge1\)
on the box. No disjointness of the arcs is used. At \(q=1\)
the reduced residue is \(a=0\) (with \(\gcd(0,1)=1\)); the integer
translates are present and the Ramanujan sum is \(c_1(j)=1\).

Direct change of variables gives
\[
 \widehat\Phi_{Q,B}(j)=\frac BT\sum_{q\le Q}
  \frac{c_q(j)}q\widehat\phi\!\left(\frac{jB}{qT}\right).
\]
In particular \(\widehat\Phi_{Q,B}(0)\ll BQ/T\). For \(j\ne0\)
use \(c_q(j)=\sum_{d\mid(q,j)}d\mu(q/d)\) to get
\(\sum_{q\le Q}|c_q(j)|/q\le\tau(|j|)(1+\log Q)\). Hence
\[
 |\widehat\Phi_{Q,B}(j)|\ll
 \frac BT\,\tau(|j|)(1+\log Q)
       \left(1+\frac{|j|B}{QT}\right)^{-2}.                    \tag{2}
\]
Write \(F^2=\sum_m d_m e(m\theta)\).
The diagonal in \(\int\Phi_{Q,B}|F^2|^2\) is at most
\((BQ/T)\sum_m|d_m|^2\), and the off-diagonal is at most
\(T^{o(1)}(B/T)(\sum_m|d_m|)^2\): the frequencies there
are actual nonzero differences of magnitude at most \(2T\).
Since \(\sum|d_m|^2=\mathcal E\) and \(\sum|d_m|\le N^2\),
this proves (1). Taking absolute values of the coefficients
of the **test** \(F^2\) for this upper is valid; it does not
replace a Fourier sum pointwise by a positive majorant.

## 2. Exact-energy prime grids and the aliases

Let \(p\) be prime, \(p\ge4T\). The mean over all \(j/p\)
of \(|F|^4\) equals \(\mathcal E\) exactly, since all
frequencies of \(|F|^4\) lie in \([-2T,2T]\).
A restricted grid integral is not the corresponding continuous
integral. For the box majorant its multiplier at frequency \(n\)
is instead the absolutely convergent alias sum
\[
      \frac1p\sum_{j\bmod p}\Phi_{Q,B}(j/p)e(-nj/p)
          =\sum_{\ell\in\mathbb Z}\widehat\Phi_{Q,B}(n+\ell p).
                                                               \tag{3}
\]
For \(|n|\le2T\) and \(\ell\ne0\), the alias is nonzero and
\(|n+\ell p|\ge (|\ell|-1/2)p\).
If \(p\ge4T\max(1,Q/B)\) is of at most a fixed power of
\(T\), (2) and the divisor bound give
\[
 \sum_{\ell\ne0}|\widehat\Phi_{Q,B}(n+\ell p)|
 \ll_{\varepsilon} (B/T) T^\varepsilon ,
\]
for any fixed \(\varepsilon>0\) (use a smaller divisor exponent
before summing \(|\ell|^{-2+\varepsilon}\)). At \(n=0\) only
the \(\ell=0\) term needs the larger bound \(BQ/T\);
at \(0<|n|\le2T\) all terms have the smaller total bound.
The same diagonal/off-diagonal proof gives (1) for the
normalized grid sum. For a symmetric box \(B=Q\) a prime
between \(4T\) and \(8T\) suffices. For general rectangles with
\(Q/B\) a power one must not simply ignore the aliases at
\(p\asymp T\); using the finer grid above avoids that
unproved step and does not change the exact integer moment.

## 3. Quantitative reduction, not a minor-arc proof

On a putative extremal height \(\mathcal E\ge T^\beta\),
where \(\beta\) tends to \(3/4\) from below, a rectangle
\(Q=T^a,\ B=T^b\) is a relative deletion of fixed power
whenever
\[
           a+b<1,\qquad b<\beta-1/3.                          \tag{4}
\]
In particular all \(Q_T(\theta)\le T^r\), with
\(Q_T(\theta)=\min_{q\ge1}(q+T\|q\theta\|)\) and
\(r<\beta-1/3\), lie in a paid box.
Without a high-energy assumption, using the known
\(\mathcal E\ll T^{1-\eta}\) in (1) gives the absolute
symmetric-box bound
\[
     T^{o(1)}\big(T^{2r-\eta}+T^{r+1/3}\big).
\]
The relative statement reaches farther; it is not an
unconditional absolute \(T^{3/4-\delta}\) on every such box.

There is a more precise survivor description. Fix \(0<s<\beta-1/3\)
and small \(\varepsilon>0\), and delete the two paid boxes with
\[
 (Q_-,B)=(T^{1-s-\varepsilon},T^s), \qquad
 (Q_+,B_-)=(T^{1-s+\varepsilon/2},T^{s-\varepsilon}).
\]
Dirichlet with cutoff \(\lceil T^{1-s}\rceil\) gives a reduced
\(a/q\) satisfying \(q\le \lceil T^{1-s}\rceil\) and
\(T|q\theta-a|\le T^s\). On a surviving frequency the
first deleted box forces \(q>Q_-\); the second forces
\(T|q\theta-a|>B_-\), since \(q\le Q_+\).
Thus approaching the critical exponents the remaining sum
can be restricted to actual approximation parameters near
\(q=T^{7/12}\) and \(T|q\theta-a|=T^{5/12}\), in the
sense of fixed arbitrarily small power slack. This is a
necessary approximation description, not a measure or
upper bound for those surviving frequencies.

## 4. Why an arbitrary-weight pointwise bilinear replacement is too strong

On genuine independently completed factor boxes \(A,D\) of
polynomial heights \(T^{a},T^{1-a}\) with full smooth
cardinalities \(T^{a/3+o(1)},T^{(1-a)/3+o(1)}\), consider
\(\sum_{u\in A,v\in D}\alpha_u\beta_v e(uv\theta)\).
At **every fixed** \(\theta\), some coefficients of modulus
one give magnitude
\[
       \gg\max\{|D|\sqrt{|A|},\,|A|\sqrt{|D|}\}
          \ge T^{1/4-o(1)} .
\]
Indeed randomize the signs on the first factor, then use
the conjugate phase of each resulting column sum as its
coefficient on the second factor. Each random column sum
has second moment \(|A|\) and fourth moment at most
\(3|A|^2\), so its expected modulus is \(\gg\sqrt{|A|}\).
Average over the signs, and reverse the roles for the other
bound. These coefficients may depend on the angle; this
does not provide a lower bound for the true smooth sum.

By Parseval a pointwise minor cap at \(T^{5/24-\delta}\)
would suffice for the **actual** sum. It therefore cannot be
obtained as a uniform all-bounded-weights bound on a pair of
genuine completed factors. This obstruction does not rule out
a regional bilinear fourth moment uniform in those weights,
nor a better pointwise estimate for the particular weights
that exactly cut the smooth product. A genuinely new bound
is still needed on the surviving frequencies.

[Finite replay](../experiments/polylog_friable_fourth_arc_boxes.mjs)
checks reduced witnesses, including \(q=1\) and overlapping arcs,
the grid/continuous multiplier distinction, and the full
prime-grid integer-energy identity.
