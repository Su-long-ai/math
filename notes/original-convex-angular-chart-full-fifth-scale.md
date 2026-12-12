# A separated convex angular chart pays the fifth scale at every amplitude

**Proved receiver, not a structural supplier.** Fix an integral cubic \(f\), any true \(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), \(M\le n^{O(1)}\), and weights \(|w_x|\le1\). Write \(F(\theta)=\sum_x w_x e(\theta f(x))\), and fix an integer \(H\asymp_f 1+M^3\) that bounds all true \(|f(x)-f(y)|\). There is no near-sixth or low-fold assumption.

An angular address chart consists of a full lattice \(\Gamma\subset\mathbb R^r\), a symmetric convex body \(C\subset\mathbb R^r\), a real linear form \(L\), and an arbitrary real base \(\theta_0\). Its addresses are \(z\in\Gamma\cap C\), with true angles \(\theta_0+L(z)\bmod1\). Put \(W=|\Gamma\cap C|\). Suppose \(r=o(\log n)\) and that every circle arc of length \(1/H\) contains at most \(n^{o(1)}\) chart addresses. A proper \(H^{-1}n^{-o(1)}\)-separated generalized arithmetic progression is a special case (recenter a box, losing only \(e^{O(r)}\), or use its symmetric version). The arc condition is on the entire chart, not only on its high addresses. Suppose at least a fraction \(\rho>0\) of all addresses have \(|F|\ge V\). Then
\[
       \boxed{\quad \frac{\rho W}{H}\,V^8
                 \ll n^{3+o(1)} V^2\rho^{-2}.\quad}                         \tag{1}
\]
In particular a chart capturing \(\gg |E|H n^{-o(1)}\) distinct true high grid points from a measurable amplitude band \(E\) at subpower density accounts for \(|E|V^8\) at the fifth scale. The result prices middle as well as nearly full amplitudes. In fact middle amplitudes (V=n^{1-\alpha+o(1)}) permit density as low as (n^{-\alpha-o(1)}) at the same fifth scale. It says neither that an arbitrary band supplies such a chart nor that one may upgrade a conditional selected native phase to a real high angle.

## 1. A real Gaussian dominatee without a John's factor

Use the \(M\)-ellipsoid theorem in its two-sided covering form: there is an origin-centered ellipsoid \(B\) such that \(C\) and \(B\) each are covered by \(e^{O(r)}\) translates of the other; see the construction and theorem in [Dadush–Vempala, *Near-optimal deterministic algorithms for volume computation via M-ellipsoids*](https://homepages.cwi.nl/~dadush/papers/m-ellipsoid.pdf). We only use the existence statement. The case \(r=0\) is immediate from \(H\gg n^3\). Put \(\gamma(z)=e^{-\pi r\|z\|_B^2}\) for \(z\in\Gamma\), and \(Z=\sum_{z\in\Gamma}\gamma(z)\).

We track angles of all lattice points in every translated \(C\). Such a translate has at most \(2^r W\) lattice points: partition modulo \(2\Gamma\), choose one anchor in each occupied coset, then the divided differences to that anchor are distinct points in \(\Gamma\cap C\). If we count only those points whose angles lie in one arc of length \(1/H\), choose the anchor only among the counted points in its coset. For \(v=(z-z_0)/2\in\Gamma\cap C\), now \(\|2L(v)\|\le1/H\). The allowed \(L(v)\) lie in two arcs each of length \(1/H\). Thus the assumed local address bound gives at most \(e^{O(r)}n^{o(1)}\) counted points in any translated \(C\).

Cover \((j+1)B\) by \(O(j+1)^r\) translates of \(B\) (volume packing) and then by \(e^{O(r)}O(j+1)^r\) translates of \(C\). Summing the resulting bounds over shells \(j\le\|z\|_B<j+1\), with Gaussian weight at most \(e^{-\pi rj^2}\), gives
\[
 Z\le W e^{O(r)},\qquad
 \sup_{|I|=1/H}\sum_{z:L(z)\in I}\gamma(z)\le e^{O(r)}n^{o(1)}.           \tag{2}
\]
For the reverse inequality \(Z\ge W e^{-O(r)}\), one translate of \(B\) contains at least \(W e^{-O(r)}\) of the original chart addresses. Subtract one actual such address; all the remaining addresses are distinct in \(\Gamma\cap 2B\), with weight at least \(e^{-4\pi r}\). Likewise one translate of \(B\) contains \(\rho W e^{-O(r)}\) high addresses. Subtract a genuine high anchor \(z_0\) in this translate and use the same Gaussian, now with base \(\theta_*=\theta_0+L(z_0)\).

Let \(\mu\) be the normalized Gaussian pushed forward by \(L\bmod1\). Then
\[
 \int |F(\theta_*+t)|^2\,d\mu(t)\gg \rho V^2 e^{-O(r)},
 \qquad
 \sup_{|I|=1/H}\mu(I)\ll n^{o(1)}/W .                             \tag{3}
\]
The second bound uses both bounds on \(Z\); the first really averages the original weights and the true high angles, not abstract rectified angles.

## 2. Count a Gaussian superlevel by first, not second, Fourier mass

Regard \(L\) as a vector in the Euclidean dual space. Write \(B^\circ\) for the polar ellipsoid and \(\Gamma^*\) for the dual lattice. Poisson summation gives
\[
 \widehat\mu(d)=
 \frac{\displaystyle\sum_{u\in\Gamma^*}
                     e^{-\pi\|u-dL\|_{B^\circ}^2/r}}
      {\displaystyle\sum_{u\in\Gamma^*}e^{-\pi\|u\|_{B^\circ}^2/r}}
               \in(0,1]\qquad(d\in\mathbb Z).
\]
For \(D(d)=\operatorname{dist}_{B^\circ}(dL,\Gamma^*)\) and \(0<\epsilon<1\),
\[
       e^{-\pi D(d)^2/r}\ \le\ \widehat\mu(d)\
       \le\epsilon^{-r/2} e^{-(1-\epsilon)\pi D(d)^2/r}.             \tag{4}
\]
For the lower bound shift the dual lattice by a nearest lattice point and average the opposite vectors: the extra factor is a hyperbolic cosine at least one. For the upper bound allocate \(1-\epsilon\) of the exponent to the nearest distance and use the \(\epsilon\)-width Gaussian for the rest. Its shifted sum is at most its centered sum by Poisson positivity. That centered sum is at most \(\epsilon^{-r/2}\) times the original centered sum, again by Poisson: after widening in the dual lattice its reciprocal Gaussian sum on \(\Gamma\) decreases. This controls both constants with no factor \(r^{Cr}\).

As \(\widehat\mu(d)\) is positive, a Fejér kernel of order \(2H+2\) gives
\[
                  \sum_{|d|\le H}\widehat\mu(d)\ll H n^{o(1)}/W.     \tag{5}
\]
Indeed its Fourier coefficients on that range are bounded below by a positive constant. Its integral against \(\mu\) is bounded by (3) on arcs of length \(1/H\), using the usual bound \(O(H/(1+j)^2)\) at the \(j\)-th arc from zero. Only the local upper on Gaussian mass is used here. A squared Fourier estimate would lose an additional factor of the height of the superlevel, which is unacceptable for (1).

## 3. Lift the actual chords back to an integer chart

Use the same expanding rank-\((r+1)\) chart at **every** Fourier height \(t\ge n^{-3}\):
\[
 \mathcal D_t=\left\{d\in\mathbb Z:\ |d|\le H,\quad
       \pi D(d)^2/r\le
       \frac{\log(1/t)+(r/2)\log(1/\epsilon)}{1-\epsilon}\right\}.
\]
Choose \(\epsilon\downarrow0\) so that \(r\log(1/\epsilon)=o(\log n)\), for instance \(\epsilon=\min(1/4,\sqrt{r/\log(n+2)})\). By (4), \(\{\widehat\mu(d)\ge t,\ |d|\le H\}\subset\mathcal D_t\), and conversely every \(d\in\mathcal D_t\) has \(\widehat\mu(d)\ge t n^{-o(1)}\), uniformly for \(t\ge n^{-3}\). Consequently (5) gives \(|\mathcal D_t|\le n^{o(1)}H/(Wt)\).

Each \(\mathcal D_t\) is an **actual** convex lattice chart of rank at most \(r+1\): take the lattice of \((d,dL-u)\), \(d\in\mathbb Z,\ u\in\Gamma^*\), in the intersection of \(|d|\le H\) with the indicated dual ellipsoid, and read the first coordinate. No frequency is reduced modulo any auxiliary integer. Fix one actual anchor \(y\). The [sharp sublog-rank cubic occupancy theorem](https://github.com/Su-long-ai/math/blob/d17bd17b18c52c8f617f8f4e71f350ecf102d0bd/checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md) bounds the number of counterpart roots \(x\) with \(f(x)-f(y)\in\mathcal D_t\) by \(n^{o(1)}|\mathcal D_t|^{1/3}\), even for a translated cubic-score chart. All such bounds are uniform over the charts.

Expand the moment in (3) on the real true chord differences and ignore only the absolute values of arbitrary base phases and weights. The layer-cake identity, including the very low tail \(t<n^{-3}\) at total cost at most \(n^{-1}\), gives
\[
 \begin{split}
 \rho V^2 n^{-o(1)}
   &\ll \sum_{x,y}\widehat\mu(f(x)-f(y)) \\
   &\le n^{-1}
      + n^{1+o(1)}(H/W)^{1/3}\int_{n^{-3}}^1 t^{-1/3}\,dt
    \ll n^{1+o(1)}(H/W)^{1/3}.
 \end{split}
\]
The low tail is harmless since \(W/H\le n^{o(1)}\) by the local upper on addresses. Cubing and rearranging gives (1). The integration matters: selecting just one threshold \(t\asymp \rho V^2/n^2\) would give the weaker \(n^{5+o(1)}\rho^{-3}\) instead.

## 4. What would constitute a supplier

At physical resolution \(1/H\), a fine exact grid of order \(\asymp H\) and any fixed real base has the required local address bound whenever distinct addresses of a candidate chart remain distinct as grid points. Averaging the real base gives the correct mean discretization of a measurable band; it does not supply an actual chart. The remaining assertion would be that sufficiently many of the original large grid values, at some true common base, sit densely in one or a few such convex charts of sublogarithmic rank. A theorem giving an abstract Freiman isomorphism without preserving real angular labels, or separation only on the kept high addresses, does not meet this interface. Likewise the result does not turn a shallow marked lower into an unmarked genuine large value.
