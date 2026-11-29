# Lai--Wu 2026: a likely replacement for the current six-chord square-sieve endpoint

> **Current correction.** The formerly missing [public #5737 has been recovered and audited](source-5737-audit.md). Its $u=v$ term occurs in a modular square-sieve convolution, and need not be a nonzero displacement in one planar column. Furthermore, $Q(V)$ counts scalar support patterns and the original transfer only proposes a fixed improvement below $n^6$ at critical density, not $n^5$. The article and planar estimate described below are genuine; the old suggested scalar-to-planar small-doubling bridge is not proved. See also [the rebuilt exact scalar bridge](direct-energy-bridge.md).

## Source

Xudong Lai and Hongxu Wu, *An improved estimate for discrete \(L^8\) restriction on the cubic curve*, arXiv:2611.32210v1, submitted 2026-11-24.

This is extremely recent relative to the current Goldbach work and was not part of the older Hughes--Wooley route.

## Main result

For every \(\varepsilon>0\),
\[
I_8(b)
=
\int_{[0,1]^2}
\left|\sum_{n=1}^N b_n e(nx+n^3y)\right|^8\,dx\,dy
\ll_\varepsilon
N^{1/2-1/47500+\varepsilon}
\left(\sum_{n=1}^N|b_n|^2\right)^4.
\]

This is a bivariate \((n,n^3)\) restriction estimate; it does **not** directly prove our one-dimensional cubic-collision target. The relevance is the chord machinery used in its proof.

## Proposition 5.5: fixed nonzero vertical displacement

For an integer polynomial \(f\) of degree \(d\ge3\), normalized chord points have the form
\[
(h,k)=\left(\frac{a-b}{p},\frac{f(a)-f(b)}p\right),
\qquad p\mid a-b.
\]

For every \(t\ne0\),
\[
\#\{(h,k)\in B:(h,k+t)\in B\}
\le 2(d-2)\tau(|t|)^2
\ll_{f,\eta}N^\eta.
\]

The elementary mechanism is important:

1. \(h\mid k\) and \(h\mid k+t\), so \(h\mid t\): only divisor-many horizontal coordinates.
2. Two chords in the same column have smaller endpoints \(b\) and \(b+w\); the vertical difference is a polynomial difference divisible by \(w\), hence \(w\mid t\).
3. Once \(h,w\) are fixed, the remaining equation in \(b\) has degree exactly \(d-2\).

For \(f(x)=x^3\), this gives at most \(2\tau(|t|)^2=N^{o(1)}\) pairs.

This is directly relevant to the recovered \`#5737\` warning about a surviving square-sieve diagonal \(u=v\): if that diagonal can be identified with a fixed nonzero vertical displacement between normalized chord points in one horizontal column, the diagonal is not merely "nonempty"; it is divisor-sparse.

## Proposition 5.9: short horizontal chord sets expand

Let
\[
B\subseteq
\left\{
\left(\frac{a-b}{p},\frac{a^d-b^d}{p}\right):
1\le b<a\le N,\ p\mid a-b
\right\},
\]
and suppose all horizontal coordinates lie in
\[
[h_0,h_0+H],\qquad 1\le H\le X\le h_0.
\]

For every integer difference order \(r\ge1\),
\[
|B|
\ll_{d,r,\varepsilon}
N^\varepsilon
\left(1+N^{d-1}(H/X)^r\right)
\left(\frac{|B-B|}{|B|}\right)^{2^r-1}.
\]

In particular, if
\[
H\le XN^{-(d-1)/r},
\]
then
\[
|B-B|
\gg_{d,r,\varepsilon}
N^{-\varepsilon}|B|^{1+1/(2^r-1)}.
\]

For cubic chords and \(r=5\),
\[
H\le XN^{-2/5}
\quad\Longrightarrow\quad
\frac{|B-B|}{|B|}
\gg_\eta N^{-\eta}|B|^{1/31}.
\]

## Why this matches our current bottleneck

The recovered Goldbach endpoint has:

- many full-length cubic chords;
- a square-sieve / energy step;
- a six-chord higher-order configuration;
- a troublesome diagonal not killed merely by 12-distinctness.

Lai--Wu's proof handles exactly the two pathologies that arise when iterating chord differences:

- a nonzero vertical displacement in one column (Proposition 5.5);
- concentration on one line through the origin (Proposition 5.7).

It then converts high additive structure into a quantitative lower bound for the chord difference set (Proposition 5.9).

This suggests replacing the current attempt to classify every six-chord rectangle by a **set-level contradiction**:

1. Assume the nonzero residual exceeds the desired \(M^\varepsilon|A|^5\) scale.
2. Use the existing energy/square-sieve reduction to extract a large normalized chord set \(B\) with small difference set.
3. Dyadically localize the full chord lengths to \(X\le(a-b)/p<2X\).
4. Further localize to a horizontal window of width \(H\le XM^{-2/5}\).
5. Use Lai--Wu Proposition 5.9 to force
   \[
   |B-B|/|B|\gg M^{-\eta}|B|^{1/31},
   \]
   contradicting the small-difference-set upper bound once the recovered exponents are inserted.

## Exact missing bridge

We cannot yet claim closure because the private \`#5737\` checkpoint lost the preceding quantitative inequality. We must recover/redo the step that turns failure of the Goldbach bound into:

- a lower bound on \(|B|\);
- an upper bound on \(|B-B|/|B|\);
- enough horizontal localization to reach \(H\le XM^{-2/5}\).

Once those three exponents are explicit, checking whether Proposition 5.9 closes the residual is a finite exponent comparison.

## Immediate formalization opportunity

Even before the whole bridge is recovered, Proposition 5.5 for \(f(x)=x^3\) has a short elementary proof and is an excellent candidate for Lean formalization:

\[
(h,k),(h,k+t)\text{ normalized cubic chords},\ t\ne0
\Rightarrow
h\mid t,\ w\mid t,
\]
with the remaining endpoint uniquely determined for fixed \(h,w,t\).

That lemma can directly replace any future informal statement that the square-sieve vertical diagonal is "rare".
