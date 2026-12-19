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

## 5. A conditional box for the actual light-difference rows

Now \(F\) is the unweighted sum of one frozen smooth stock
\(A\subset[1,H]\) at a calibrated height, with actual strict count
\(Q=E(A)-2|A|^2+|A|=H^{\beta+o(1)}\), \(2/3<\beta<3/4\).
Fix \(a>0\) and use only the true nonzero light rows
\(D_a=\{h:H^a\le r(h)<2H^a\}\), where \(r(h)=\#(A\cap(A+h))\).
Put \(P_h=A\cap(A+h)\) and
\[
 Y(\theta)=\sum_{h\in D_a}|\widehat{1_{P_h}}(\theta)|^2,\qquad
 C(k)=\widehat{Y}(k)=\sum_{h\in D_a}r_{P_h}(k).
\]
Both the spectrum \(Y\) and its coefficients \(C\) are nonnegative;
the latter still count actual four roots. The strict row squares give
\[
        C(0)=\int Y\ll QH^{-a},\qquad
        \sum_k C(k)=Y(0)\ll Q.
\]
For \(b>0\) the real mass with \(h\in D_a\), \(k\ne0\),
\(r(k)\ge H^b\) is at most
\[
 H^{-b}\left(\int |F|^2Y-|A|\,C(0)\right).
\]
The subtraction is only the literal \(k=0\) term, on the **full**
circle. As a check on the relevant scales, on a true amplitude dyad
\(|F|\asymp H^\sigma\) the positive integral divided by \(H^b\)
is at most \(QH^{\min(2\sigma-a,\,\beta-2\sigma)-b+o(1)}\), by the
\(L^1,L^\infty\) bounds for \(Y\) and the actual fourth moment
of \(F\). Thus the problematic range, if \(a+2b\le\beta\), is
\((a+b)/2\le\sigma\le(\beta-b)/2\), with maximum loss
\((\beta-a-2b)/2\).

For \(0<u<1,\ \tau>0\), use the box in the notation of (1)
with \(T=H,\ Q_{\rm box}=H^\tau,\ B_{\rm box}=H^{1-u}\).
For every measurable mask \(\Omega\subset\{|F|\le H^\sigma\}\),
the actual conditional-box contribution satisfies
\[
 H^{-b}\int_{\Omega\cap\mathfrak M(H^\tau,H^{1-u})}|F|^2Y
 \ll Q\left(H^{2\sigma-b+\tau-u-a}
                   +H^{2\sigma-b-u+o(1)}\right).              \tag{5}
\]
Indeed, use the periodic nonnegative triangular majorant from
§1, this time summing over **all** numerators modulo \(q\), with
physical width \(H^{-u}/q\). It covers the same box, including
\(q=1\); repeated or overlapping arcs only enlarge the sum.
For each fixed \(q\), summing its numerators gives the exact
Fourier coefficient
\[
       H^{-u}\mathbf 1_{q\mid k}\,
                        \widehat\phi(kH^{-u}/q).
\]
Thus \(k=0\) costs \(O(H^{\tau-u})\) and for each actual
\(0<|k|\le H\) the whole sum is \(O(H^{-u}\tau(|k|))\),
where \(\tau(|k|)\) here denotes the integer divisor count.
These bounds would also hold for the absolute coefficients
of a signed test; the use here is the positive \(Y\).
Use the **whole** positive box majorant on \(Y\) first, then
the bound \(H^{2\sigma}\) on the actual masked intersection.
No angle mask is commuted with the sum over numerators.

For \(a=.22,\ b=.245\), near \(\beta=.75\), the medium band
ends at \(\sigma\le .2525\). Take \(u=.5,\ \tau=.445\).
The exponents relative to \(Q\) in (5) are at most
\(-.015\) (real zero coefficient of \(Y\)) and \(-.24+o(1)\)
(nonzero coefficients). In symmetric boxes \(u=1-\tau\)
the same band is paid for every fixed \(\tau<.48\).
This conditional bound also reaches beyond the earlier
\(B_{\rm box}=H^{.5},\,Q_{\rm box}\ll H^{.25}\)
[elongated fourth-moment box](polylog-friable-energy-elongated-rational-boxes.md):
a reduced center of denominator \(\asymp H^{.445}\)
is separated from all those smaller-denominator centers by
at least \(1/(q_0 q)\), more than their radii \(H^{-.5}/q\).
This is a distinction of geometric boxes, not a claim that
a chosen center attains the medium amplitude.

The first exponent in the sample yields, for example, a fixed
\(.01\) saving after absorption for large \(H\). This is relative
to \(Q\) in the displayed conditional pairing, not an exponent
for the entire fourth moment. The result only pays the indicated
masked angular contribution.
It does not replace the full-circle strict subtraction by a
signed masked subtraction. At the old critical scales
\(\tau\simeq u\simeq7/12\), the zero coefficient in (5)
still has the central \(.02\) deficit when \(\sigma=.2425\).
The medium amplitudes are not known to lie in the paid boxes.
