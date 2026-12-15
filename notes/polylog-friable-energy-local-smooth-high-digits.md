# Actual smooth high-digit cancellation below the target, on a local real band

2026-12-15 UTC. **An unconditional weighted sparse-stock transfer, but only
at polylogarithmic normalized real drift. The global energy is still open.**

Put \(L=\log X,\ y=L^{3/2}\) and \(e(t)=e^{2\pi i t}\). The stocks
here contain actual positive \(y\)-smooth integers, not completed
residue arrays or individually selected integers in one residue.
The result can retain the entire true equality coefficient of its
Cartesian stock while its signed value on the small real band is
strictly below \(X^{3/4}\). This is not a contradiction: the nonzero
integer frequencies can cancel that coefficient throughout the band.
The global transfer would have to read the same coefficient where the
off-zero noise has been independently paid.

## 1. At each good ordinary prime, exclude slopes, not all characters

Fix the degree and a constant \(A\ge0\) bounding the normalized real
polynomial coefficients by \(L^A\). Choose \(P=L^B\), for instance
\(B=100(A+20)\), and take ordinary primes \(P<p<2P\). Put \(q=p^2\).
Write the slope of a character by
\(\chi(1+pz)=e(\lambda z/p)\), \(\lambda\in\mathbb F_p\).
Each nonzero slope consists of \(p-1\) primitive characters.

Use [Heath-Brown, Theorem 1](https://doi.org/10.4153/CJM-1979-024-0)
with \(\sigma_0=4/5\), conductor bound \(Q=4P^2\) and height
\(Y=L^{A+12}\). Its hybrid zero-density bound is
\((Q^2Y)^{2(1-\sigma_0)+\epsilon}\) for any fixed \(\epsilon>0\).
Thus the total number of primitive characters in these prime-square
families having a zero in \(\operatorname{Re}s\ge4/5\),
\(|\operatorname{Im}s|\le Y\) is \(O(P^{1.66})\), taking
\(\epsilon=1/100\). Counting just their slopes cannot increase this
number. Except on \(O(P^{.76})\) primes, the set
\(\mathcal B_p\) of bad slopes has size at most \(P^{.9}\).
This is density one in the ordinary prime bank (also within any fixed
admissible residue class). Below, a slope \(\lambda\) is safe when
\(\lambda\ne0\) and \(\lambda,2\lambda\notin\mathcal B_p\).
This last condition is necessary for the square of the character in
the Euler product; at the first exponent used below, the absolute
prime-square term alone is not \(o(L)\).

For each of those good characters \(\xi\) and
\(|t|\le L^{A+5}\), truncated Perron on \(-L'/L(s+it,\xi)\)
and a shift to \(\operatorname{Re}s=81/100\) give, uniformly
for \(2\le z\le y\),
\[
 \sum_{\ell\le z,\ \ell\ {\rm prime}}\xi(\ell)\ell^{-it}\log\ell
          \ll z^{81/100}(\log L)^C .
\]
For integer cutoffs use half-integer Perron cutoffs and truncation
height \(Y/4\). The error is \(O(z\log^2(zY)/Y)\); the
rectangle is in the zero-free region. There the standard local
partial-fraction formula for the logarithmic derivative gives a
power of \(\log(qY)\): nearby zeros are a fixed horizontal
distance away and their number in a unit height interval is
\(O(\log(qY))\). The new vertical integral adds at most a
logarithm in \(Y\), the horizontal sides are negligible, and prime
powers have size \(O(\sqrt z\log^2 z)\). In particular the denominator
in these losses is **not** allowed to reach a polynomial in \(X\)
without redoing this estimate.

Let \(\sigma=1/3-9/50=23/150\). For safe \(\chi\), the finite
Euler product \(Z_y(s,\chi)=\prod_{\ell\le y}(1-\chi(\ell)\ell^{-s})^{-1}\)
satisfies
\[
              |Z_y(\sigma+it,\chi)|\le \exp(o(L)),
              \qquad |t|\le L^{A+5}.
\]
Indeed bound the first and second prime terms by partial summation
with \((\xi,t)=(\chi,t)\) and \((\chi^2,2t)\), respectively.
The factor 2 in the height may be inserted throughout. The resulting
first exponent in \(L\) is \(197/200=.985\), and the second is
smaller. All powers at least three, absolutely, cost
\(O(1+y^{1-3\sigma})=O(L^{.81})\).
The Euler product at arbitrary \(t\) is at most
\(\exp(O(L^{1+27/100}))\) by absolute values. These bounds hold
also on omitting any \(O(L/\log L)\) fixed primes, because their
absolute logarithmic contribution is at most
\(O(\sum_{j\le C L/\log L} j^{-\sigma})=o(L)\).
Thus real coprimality to fixed factor labels is harmless. Arbitrary
selection of smooth roots inside a single residue is not permitted.

## 2. Coupled Gevrey test on the actual late variables

Take \(D=X^\gamma\), say \(\gamma=1/20\), and four actual early
stocks supported on \([D,yD]\). By Rankin their cardinality product
is at most \(X^{4\gamma/3+o(1)}\). Let \(V_i=X^{1-\gamma+o(1)}\)
be four genuine late scales (one can subdivide a remaining
polylogarithmic ratio by dyadic bins). The late weights are
\(w_i(\log(v_i/V_i))\), for fixed nonnegative compactly supported
Gevrey-2 bumps on the real line. Such a bump can majorize a whole
fixed dyad. The real test is any polynomial
\(P_{\rm re}(\boldsymbol v/\boldsymbol V)\) of fixed degree with real
coefficients bounded by \(L^A\), independent of the top digits.
It may depend on the fixed early factors and on the fixed residue
cell. Uniformity only concerns the stated bound and fixed supports
and degrees.

Fix an actual outer tuple \(u\). Put
\(H=\sum_i s_i u_i v_i,\ s=(1,1,-1,-1)\).
Restrict to base cells \(\boldsymbol v\equiv\boldsymbol r\bmod p\)
with \(H\equiv0\bmod p\), possibly with other restrictions depending
only on the early tuple and the base cell. Since \(p>y\), each
genuine root and factor is a unit. Choose \(a\in\mathbb F_p^\times\)
separately in each cell so that the four slopes \(a s_i u_i r_i\)
are safe. The union of forbidden values has size
\(O(P^{.9})=o(p)\); no selection depends on the lifted residues
or the archimedean angle. The simple modular phase
\(e(aH/p^2)\) is 1 on every true \(H=0\) word, including repeated
roots.

This also fits the [determinant carrier](polylog-friable-energy-determinant-product-tag.md)
on cells where \(R=\Delta\prod v_i\) is a unit. For \(p\equiv1\bmod4\)
and fixed base \(R_0\), choose \(k,\ell\ne0\bmod p\) with
\(k/R_0+\ell R_0=a\) and \(k\ell\) nonsquare. Indeed
\(\sum_x (\frac{x(a-x)}p)=-1\), so some \(x,k=x R_0\),
\(\ell=(a-x)/R_0\) work. The corresponding nonresonant phase
\(e(H(k/R+\ell R)/p^2)\) has the same four top-digit slopes
when \(H\equiv0\bmod p\). If included, a base-frozen transverse term
which is zero mod \(p\) and has zero derivatives in the four late
top-digit directions does not change the conclusion. Nor does
adding any fixed polynomial in \(J=HR\) with zero linear
coefficient, as \(J\equiv0\bmod p\) on the gate. Base-cell
restrictions must separately be justified on the true equality
stock; arbitrary deletion inside the signed sum does not follow
from the analytic estimate.

On one cell, use the lift \(v_i=r_i(1+p z_i)\bmod p^2\).
The modular phase is a fixed unit constant times the product of
\(e(a s_i u_i r_i z_i/p)\). With zero subtotal mod \(p\), terms
from differentiating \(R\) do not enter this digit. For each slot
the exact character expansion is
\[
 {\bf1}_{v\equiv r\bmod p}\, e(\lambda z/p)
   =\frac1{p-1}\sum_{\chi:\ {\rm slope}(\chi)=\lambda}
                   \overline{\chi(r)}\,\chi(v) .
\]
Thus no tame or principal mode survives. This formula, and not
merely global zero of a complete kernel, is what allows four
actual weighted estimates on the scalar-chosen cell.

For completeness the real test is generally **not separable**.
Use four-dimensional Mellin inversion on
\(\prod_i w_i(z_i)e(P_{\rm re}(e^{z_1},\ldots,e^{z_4}))\),
with \(z_i=\log(v_i/V_i)\). The symbol \(z_i\) here is a real
logarithm, unrelated to the modular lift above.
At common Mellin real part \(\sigma\), a fixed derivative or the
undifferentiated \(L^1\) norm is polynomial in \(L\). By Cauchy's
formula on a polydisc of radius \(cL^{-A}\) centred on the compact
real support, the analytic exponential has derivatives bounded by
\(\boldsymbol m!(C L^A)^{|\boldsymbol m|}\); its modulus on that
polydisc is bounded, since the phase is real on the real locus.
Leibniz and the Gevrey bump give
\(\prod_i (C L^A)^{m_i+1}(m_i!)^2\) as a bound including the Mellin
exponential of the real part. Integrate by parts
\(\lfloor L^2\rfloor\) times in each large frequency and twice where
needed for integrability in the other variables. The transform
integral outside \(|t_i|\le L^{A+5}\) has tail
\(\exp(-\Omega(L^2\log L))\), which beats even the trivial Euler
bounds on all four slots. Inside the box its growth and volume are
only polylogarithmic. Insert the four genuine Euler products at the
same real test, not Fourier phases on independently rounded
stocks. The bound on the cell is \((\prod V_i)^\sigma X^{o(1)}\).

There are only \(p^4=X^{o(1)}\) cells. Summing over them and the
actual early tuples gives a bound for the specified signed trace:
\[
   X^{4\gamma/3+4(1-\gamma)(1/3-9/50)+o(1)}
      =X^{487/750+o(1)}\quad\text{at }\gamma=1/20 .
\]
This uncolored bound is below even the diagonal exponent \(2/3\).
For example, use matching early and late stocks in the positive and
negative slots, with all four uncolored late bumps majorizing the
same dyad and with the simple \(aH\) carrier. Their true diagonal
alone has \(X^{2/3+o(1)}\) presentations, by the usual smooth dyad
counts. Thus full off-zero cancellation of a larger real coefficient
throughout the tested small real band does occur on genuine stocks.
No inequality bounding the whole real coefficient by the local
signed trace is valid. Positive enlargement to a full smooth
Cartesian stock is valid before forming its own exact real equality
coefficient, not as a pointwise comparison of complex weighted sums.

## 3. Fixed true palettes, when needed

One can independently color the allowed primes into any fixed
number of colors and select a single good coloring that captures
\(e^{-O(L/\log L)}\) of a prescribed original weight on squarefree
private words. Shared prime conflicts must first be removed or
assigned consistently; there is no claim of capture for inconsistent
color prescriptions. It suffices that every capturable true word
requires at most \(O(L/\log L)\) different prime choices. The expected
captured weight is at least this fraction, and never exceeds the
original total.

Here take \(\sigma=1/3-5/32=17/96\). For each cutoff and character
on the polylogarithmic frequency box, center the **weighted** prime
sum \(\sum_{\ell\le y}\xi(\ell)\ell^{-\sigma-it}\) about its full
prime sum times the color density. The variance proxy for Hoeffding
is at most \(O(y^{1-2\sigma})=O(L^{31/32})\). A threshold
\(L^{1-\epsilon_0}\), for instance \(\epsilon_0=1/200\), makes the
failure probability \(\exp(-L^{1+c})\) for some \(c>0\).
This works simultaneously for all needed polylogarithmically many
characters, integer cutoffs, and a sufficiently fine polylogarithmic
net in \(t\), by the derivative bound
\(O(\sum_{\ell\le y}\ell^{-\sigma}\log\ell)\).
It is important not to use the same **unweighted** relative
prime-sum threshold on every small dyad: its failure probability
there can be too large compared with true word capture.

The expected uncentered first sum remains \(o(L)\) by the good
strip. All repeated-prime Euler terms are already \(o(L)\) by
absolute values at this \(\sigma\), including the second prime
power. Since bad coloring probability is smaller than the
guaranteed captured proportion, there exists a single coloring
with both properties. The same proof for the four corresponding
late stocks gives
\[
             X^{4/3-4(1-\gamma)5/32+o(1)}
                  =X^{71/96+o(1)}
          \qquad(\gamma=1/20).
\]
An uncolored large cutoff or a separate color selected after
observing the top digits is not used.

## 4. Remaining real-window gap

The normalizing size of the determinant real label \(J\) is
\(X D^2 V^4\) to subpower factors. The local theorem can take
\(|\theta|\lesssim L^A/(X D^2 V^4)\) for \(e(\theta J)\).
The known reference using the actual nonzero tag variance needs a
polynomially wider band (or a finite large-prime Newton probe with
the same high drift). The level sets of true aliases cannot simply
be deleted, nor can coefficients of the Newton probe be rounded to
the local band. An individual native small-modulus arch resonance
also rules out a uniform estimate at arbitrary larger angles:
a smooth-stock multiplicative coefficient multiplied by the genuine
additive phase \(e(a v/p^2)\) can see its principal Gauss component
of size \(\asymp V^{1/3+o(1)}/p\), in a regime where the untwisted
unit residues are flat. The precise condition on the original
paired real reference remains to be proved. No improvement
to the global acceptance exponent is claimed.

## Finite identity check

The [exact branch Actions job](https://github.com/Su-long-ai/math/actions/runs/49646208852/job/152906268471) verified 360 gated cells, 51,360 top-digit lifts and 22,704 unit character projections, and the genuine ordered equality `(42,54;40,56)` retained value 1. The exceptional slopes in this finite test are a specified mock set; CI tests the finite identities, not the zero-density theorem or any asymptotic power.
