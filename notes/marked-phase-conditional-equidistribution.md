# Signed conditional equidistribution around the actual marked phase

This extends [oblique CRT windows](marked-oblique-modes-and-arc-packing.md) to windows depending on the **actual** last chord, rather than only on fixed small integer slopes. In the marked congruence, the nontrivial comparison now separates a window's variation in the length angle from its mean at the marked phase. It does not estimate the pure marked-phase marginal.

## Statement

Use the notation of [the actual-endpoint comparison](marked-length-modular-test.md). In particular $n=|A|\ge M^\kappa$, $p=x-y\ge P_0$ is a selected positive chord length, $v=P(x)-P(y)\ne0$ is its value, $m$ is the first six endpoints' signed cubic sum, and $\Delta=m-v$. Fold over one or two sieve primes in $D$, with $Z$ choices as usual (normalization $Z^{-j_0}$ on ordered distinct choices of $j_0$ primes). Restrict to $(p,D)=1$; the excluded exact share is $O(T/Z)$ and its false count is covered by the original comparison. At each $p,D$ choose any desired union of gcd classes of $b\bmod p$ as in the oblique note, and retain only $(c,D)=1$. Put
\[
        x_\angle=b/p,\qquad y_\angle=cv/D\pmod1 .
\]
These are distinct from the physical sum angle $b/p+c/D$. For each chosen mark and modulus allow a window $W(x_\angle,y_\angle)$ with discrete Fourier coefficients on the full $p$ by $D$ grid satisfying a common envelope
\[
 |\widehat W(r,j)|\le B/(1+|r|)(1+|j|),\qquad B=O(1).
\]
For example, any product of two bounded intervals in these circular coordinates qualifies, with independently chosen centers and widths depending on the actual mark. Let $\overline W(y_\angle)$ be the average of $W$ over the full $p$ grid in its first coordinate, and put $W^\circ=W-\overline W$.

Let $\mathcal S_{W^\circ}(D)$ be the signed marked expansion with this centered multiplier, and $\rho_{W^\circ}(p,D,v)$ its normalized grid mass over the eligible modes at that mark. Then
\[
 \boxed{\ 
 \mathbb E_D\left|\mathcal S_{W^\circ}(D)
 -\sum_{\text{actual marked pairs}}\rho_{W^\circ}(p,D,v)T_{p,v}\right|
 \ll_{P,\kappa,\eta} M^\eta
       \left(K_{\rm len}n^6/Z^{j_0}+n^6/P_0\right).
 \ }\tag{1}
\]
Here $T_{p,v}$ in the sum means the task's exact six-completion count for the **specified pair**, not the sum over other pairs with the same labels. $K_{\rm len}$ is the maximum allowed number of marks at a single length, at most $n$. Thus (1) has error $M^\eta n^5$ when $P_0\ge n$ with two sieve primes for arbitrary $A$, or with one sieve prime at subpower marked-length multiplicity. In (1) the centered multiplier may itself be signed, and this is an error after subtracting actual exact collisions.

## Proof

For a harmonic $(r,j)$ of the window, the multiplier is $e(rb/p+jcv/D)$. After using the gcd-class Möbius expansion, put $t=p/d$ for a term $1_{d\mid b}$, $d\mid p$. Completing the two CRT characters gives
\[
  \frac1d\,1_{t\mid m+r}
    \prod_{q\mid D}\left(1_{q\mid m+(j-1)v}-1/q\right). \tag{2}
\]
The first indicator uses $p\mid v$, not any assumption on the ordinary defect of the first six roots. Centering deletes exactly the coefficients $r=0$, independently of the subsequent gcd-class filter. Before estimating (2), all original exact terms $m=v$ sum to $\rho_{W^\circ}T_{p,v}$.

For nonexact tuples with $m+(j-1)v\ne0$, fix the endpoints and both harmonics. This nonzero integer has polynomial size in $M$, so averaging the absolute product for the sieve primes is $O(Z^{-j_0})$ as in the existing marked comparison. For fixed first six roots and $r,j$, when $m+r\ne0$ the possible $t$ are divisor-many; summing $d$ with harmonic weight $1/d$ and permitting at most $K_{\rm len}$ marks per length yields $M^\eta K_{\rm len} n^6/Z^{j_0}$ after summing the Fourier envelope. If $m=-r$, the first six choices are only $O(M^\eta n^4)$ by the sixth-level bound, and all marks cost $n^2$, no worse than the same result. All harmonic indices have polynomially bounded ranges and the windows may vary with the known mark; only the common envelope was used.

For the false resonances $m=(1-j)v\ne v$, we have $j\ne0$ and $t\mid m$ (since $t\mid v$). Thus $t\mid r$. Crucially $r\ne0$ survives after centering. If $m\ne0$, for each $j$ the nonzero $v$ is fixed, giving divisor-many marked pairs in total, and $1-j\mid m$ leaves divisor-many $j$. For each such mark and $d$, harmonic summation over the nonzero multiples $r$ of $t$ gives
\[
 \sum_{r\ne0,\ t\mid r}\frac{1}{d(1+|r|)}
       \ll \frac{\log(2M)}{dt}=\frac{\log(2M)}p\le \frac{\log(2M)}{P_0}.
\]
Sum over divisor coefficients and the $n^6$ first-six choices. If $m=0$, then $j=1$; append all $n^2$ marks to the $O(M^\eta n^4)$ possible first-six tuples and apply the same harmonic estimate. Both resonance contributions are $O(M^\eta n^6/P_0)$. This gives (1).

## What the comparison does and does not enable

The result enables signed conditioning on the second angle $cv/D$ while varying the ordinary length angle $b/p$, even when $v$ itself is of size $M^3$. It uses neither bounded slope in the marked angle nor magnitude bounds after throwing away the last-endpoint phase. It does not allow a pure marked-phase window (which has only $r=0$) to be discarded. The latter carries the actual scaled exact collisions $m=(1-j)v$ from [the finite-band comparison](marked-oblique-modes-and-arc-packing.md). The alias $j=1$ is the actual sixth level $m=0$.

In particular, an attempt to support a nonnegative window only where the real part of $e(-y_\angle)$ is negative cannot keep zero mean in the marked-phase direction: its first Fourier moment there is nonpositive and in nontrivial cases strictly negative. In this framework the term from $j=1$ then genuinely survives unless one separately controls the sixth level without representing the centered kernel as positive. This explains why the new equidistribution alone does not give the full primitive bound.
