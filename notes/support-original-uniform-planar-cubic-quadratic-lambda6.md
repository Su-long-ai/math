# A coefficient-uniform planar Λ6 for a cubic and any independent lower reading

This is the uniform planar estimate used by the genuine AP moment-lattice
argument. It does not prove that a general sparse alphabet has its
eight-root moment differences on a line or even on a small menu of lines.

Let \(P,Q\) be any real polynomials with \(\deg P=3\) and
\(1\le\deg Q\le2\). Let \(T\) be a finite subset of a translate of
\(\mathbb Z\) in an interval of length \(H\ge2\). Write
\[
\mathcal F(\theta)=\sum_{t\in T}a_t e(\theta_1P(t)+\theta_2Q(t)).
\]
The normalized mean over arbitrarily large Euclidean squares satisfies
\[
\lim_{L\to\infty}\frac1{(2L)^2}\int_{[-L,L]^2}|\mathcal F(\theta)|^6\,d\theta
       \ll_\epsilon H^\epsilon\Big(\sum_{t\in T}|a_t|^2\Big)^3 .
\tag{1}
\]
The constant is independent of all coefficients and of the location
of the interval of parameters. If \(P,Q\) are integer valued on the
actual alphabet this is the usual Haar probability moment on
\(\mathbb T^2\). The same proof applies to an arbitrary set of
uniformly separated real parameters, under the corresponding ratio
of interval width to separation.

## 1. Preserve the exact equations through the changes of coordinates

An invertible affine change \(\gamma\mapsto B\gamma+c\) of the
frequency curve preserves every balanced zero-vector relation. Thus
it preserves its limiting even moment, whether or not it is a
torus endomorphism. Indeed on expanding an even power, the normalized
integral of each nonconstant exponential tends to zero on Euclidean
squares; the sum here is finite. No claim about a change of coordinates
on a fixed two-dimensional Haar torus is needed.

If \(Q\) is linear, translate the raw parameter to remove the
quadratic term from \(P\), and undo nonzero linear scalings and the
remaining linear term by an invertible affine change of the two
outputs. This gives the curve \(\gamma(t)=(t,t^3)\). If \(Q\) is
quadratic, translate the parameter to complete its square, use
multiples of this output to remove the quadratic term of \(P\) in
the new parameter, and undo the fixed leading coefficients. This
gives \(\gamma(t)=(t^2,t^3+\kappa t)\) with arbitrary real \(\kappa\).
All parameter translations here preserve unit separation. Neither
\(\kappa\) nor the real location of the translated interval needs
a height bound.

## 2. Uniform curvature after local affine Taylor normalization

For the quadratic reading, write \(t=t_0+\ell h\) on a patch
centred at \(t_0\), with \(|h|\le1\). The three Taylor vectors are
\[
v_1=(2t_0,3t_0^2+\kappa),\quad
v_2=(1,3t_0),\quad v_3=(0,1).
\]
Their first determinant is \(D=\det(v_1,v_2)=3t_0^2-\kappa\).
When \(D\ne0\), send \(\ell v_1,\ell^2v_2\) by an invertible
linear map to the standard two basis vectors. The image, up to
translation, is **exactly**
\[
\left(h-\frac{\ell^2}{D}h^3,\quad
h^2+\frac{2t_0\ell}{D}h^3\right).
\tag{2}
\]
If \(\kappa\ge0\), let \(r=\sqrt{\kappa/3}\) and require
\(\ell\le c\min(|t_0-r|,|t_0+r|)\), for a fixed small numerical \(c\).
The factorization \(D=3(t_0-r)(t_0+r)\) gives
\(\ell^2/|D|\le c^2/3\) and
\(2|t_0|\ell/|D|\le 2c/3\).
If \(\kappa<0\), impose \(\ell\le c|t_0|\); as
\(|D|\ge3t_0^2\), the same bounds hold. Thus (2) has uniformly
bounded \(C^3\) norm and its curvature determinant is uniformly
bounded away from zero: for
\((h+a h^3,h^2+b h^3)\) that determinant is
\(2+6bh-6ah^2\). The sign and location of \(\kappa\) cause no loss.

For the linear reading, the same procedure on \((t,t^3)\),
assuming \(t_0\ne0\), gives
\((h,h^2+(\ell/(3t_0))h^3)\).
The condition \(\ell\le c|t_0|\) again makes the normalized curve
uniformly curved.

A dyadic Whitney partition of the actual length-\(H\) interval
around the one or two indicated exceptional points gives only
\(O(1+\log H)\) nonempty patches at scales \(\ell\gtrsim1\).
For clarity, if a point is farther than a fixed multiple of \(H\)
from the input interval, it needs no subdivision. Otherwise
split into distance ranges from the nearest exceptional point
of sizes \(1,2,\ldots,O(H)\), and subdivide each range into a fixed
number of intervals fitting the displayed inequalities. The
near-exception leftovers of bounded length contain \(O(1)\)
actual grid points. The singleton estimate there is elementary.

## 3. Use the discrete curved-graph result at the physical mesh

Use [Demeter–Langowski, arXiv:2104.11367v2, Theorem 3.2](https://arxiv.org/pdf/2104.11367#page=8), the standard discrete
Bourgain–Demeter planar \(\ell^2(L^6)\) decoupling result.
It applies to \(C^3\) curves with curvature determinant comparable
to one, with caps of length \(R^{-1/2}\) and every Euclidean square
of diameter at least a constant times \(R\). Here all the normalized
charts have common \(C^3\) bounds and a common lower curvature
constant, so use the uniform quantitative form. Equivalently, the
usual uniformization follows from the parabola estimate by Taylor
approximation at length \(\delta^{1/3}\): at thickness \(\delta\)
a uniformly \(C^3\) graph is \(O(\delta)\) from its quadratic
model on such an interval. First decouple the graph at thickness
\(\delta^{2/3}\) into these intervals, then apply parabola
decoupling at the remaining scale \(\delta^{1/3}\) after parabolic
rescaling. Iterating the resulting bound costs only a constant
per \(O(\log\log\delta^{-1})\) steps and an arbitrarily small
power of \(\delta^{-1}\), uniformly in the bounded \(C^3\) class.

On a physical patch, the parameter \(h\) is \(1/\ell\)-separated.
Choose \(R\) a sufficiently large fixed multiple of \((1+\ell)^2\).
Each decoupling cap then contains at most one physical point
(or a uniformly bounded number, which gives the same estimate).
The cap's normalized \(L^6\) is simply \(|a_t|\) in the
singleton case. Let the square grow to infinity and use §1 to
transfer back to the physical integer readings. This bounds the
patch limiting \(L^6\) norm by \(C_\epsilon H^\epsilon\|a\|_2\).
Minkowski over all patches costs at most the square root of their
number after Cauchy on their disjoint \(\ell^2\) coefficient
vectors. Absorb the logarithm and the fixed factor from taking a
sixth power into a reselected \(\epsilon\). This proves (1).

## 4. Fixed arbitrary translated lines in the genuine eighth ledger

For unweighted input let \(D_j=\sum_{i=1}^4 t_i^j-\sum_{i=5}^8 t_i^j\),
for \(j=1,2\). On the true
scalar \(P\)-equality, impose any nontrivial affine line
\(q_1D_1+q_2D_2=b\), with \((q_1,q_2)\ne(0,0)\).
It is exactly the translated second reading for
\(Q(t)=q_1t+q_2t^2\). Fourier orthogonality, or the limiting
Euclidean average if the data are real, bounds its count by
the absolute mass of the eighth moment of the two-readout sum.
The pointwise bound \(|\mathcal F|\le n\), with (1), gives
\[
 \#\{\text{original octets on this actual line}\}
             \ll_\epsilon H^\epsilon n^5 .
\tag{3}
\]
The same is an absolute bound for multiplying any physical records by
weights of magnitude at most one, by unweighted domination.
In particular \(K\) arbitrary translated lines cost
\(O_\epsilon(H^\epsilon K n^5)\). They may have different slopes.
This is not permission to select a line separately after reading
each octet. Parallel-line counts from an actual bounded moment
lattice use (3) without a dependence on their arithmetic coefficients.
