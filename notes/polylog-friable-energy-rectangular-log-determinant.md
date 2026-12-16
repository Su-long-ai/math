# Fixed-depth exponential rectangles for scalar logarithmic addresses

16 December 2026 UTC. **Unconditional local exclusion, not a global
bound on the row.** The scalar result now works at *constant* depth,
without smoothness, an lcm bound or any shared divisor. The
excluded length can be any prescribed power of the sum, provided
the depth is chosen first to suit that power. The modulus is still
larger. We also obtain a joint bound with the actual spread of
the untransformed roots, and a version on any sufficiently large
prime component of the modulus.

## 1. Result

Take distinct positive integer books \(x_i+y_i=h\), with
\((x_i,y_i)=1\), and \(h\) sufficiently large. Use the
[scalar addresses](polylog-friable-energy-scalar-log-lift.md#1-scalar-coordinates-including-the-prime-2)
at precision \(K\):
\[
 z_i=-y_i/x_i=1-h/x_i,\qquad
 U_i=-\frac{\log(\eta z_i)}{dh}\pmod {h^K},\qquad
 (d,\eta)=\begin{cases}
 (2,1+h)&h\equiv2\bmod4,\\
 (1,1)&\text{otherwise}.
 \end{cases}
\]
The log here is prime-adic for each \(p\mid h\), combined by CRT.
The linked finite formula has the same residues.

Fix integers \(b,s\ge2\), \(n=bs\), and \(0<\alpha\le1\).
Let \(H\) be a product of full prime-power factors of \(h\)
with \(H\ge h^\alpha\). Suppose
\[
 K\ge n+\lceil5n/\alpha\rceil,\qquad
 u_i\equiv aU_i+c\pmod {H^K},\qquad (a,H)=1 .
\]
The \(u_i\) can be **any** integer representatives. On any
\(2n\) books put
\[
           J=\max x_i-\min x_i,\qquad B=\max u_i-\min u_i .
\]
Then
\[
 \boxed{\displaystyle
          J^{1/(s-1)} B^{1/(b-1)}\ \gg_{b,s}\ H .}            \tag{1}
\]
In particular, put \(H=h,\ \alpha=1,\ s=3,\ b=2A+2\)
for any fixed positive integer \(A\). With \(K=36(A+1)\),
**any cyclic interval of length \(h^A\) contains fewer than
\(12(A+1)\) transformed addresses**. In fact (1) gives
\(B\gg_A h^{A+1/2}\) on that many books. Changing \(a,c\)
after inspecting the entire row is harmless. The same exclusion
holds for progressions with unit step by applying the inverse
affine change.

There is also a nonunit version. At initial depth \(K_0\), let
\(g=(a,h^{K_0})\). Every raw representative \(v_i\) of
\(aU_i+c\bmod h^{K_0}\) has \(v_i-c\) divisible by \(g\).
On any full component \(H\) as above satisfying
\(H^K\mid h^{K_0}/g\), use \(u_i=(v_i-c)/g\) in (1):
\(a/g\) is a unit at the retained primes. Thus the bound is on
the raw spread divided by \(g\), and is not a claim about a
completely collapsed direction.

## 2. A rectangular determinant and a uniform lower valuation

Use any \(n\) of the books for now. Introduce two \(n\)-row
square matrices with columns indexed by \(0\le r<b,\ 0\le j<s\):
\[
       M_{i,rj}=u_i^j z_i^r,\qquad
       D_{i,rj}=u_i^j x_i^{b-1-r}.
\]
Clearing one denominator **per row** gives the identity
\[
        |\det M|\prod_i x_i^{b-1}
                         =h^{s\binom b2}|\det D|.             \tag{2}
\]
Indeed the powers \((1-h/x_i)^r\) have a triangular change
of basis to \(x_i^{-r}\). There is no lcm of all the roots.

Keep only primes \(p^e\Vert H\) with
\[
                    p> 100 n^2\quad\text{or}\quad e>100 n^3 .
\]
Their product with full powers is \(H_0\gg_n H\), since
all omitted factors have bounded product. Write \(v=v_p\)
at a kept prime. Here \(v(dh)=e\), including when \(p=2\)
is kept. In \(\mathbb Q_p\) put
\[
             t=-dh/a,\qquad \omega=\eta^{-1}\exp(dhc/a).
\]
The scalar lift gives
\[
          z_i\equiv \omega\exp(t u_i)\pmod {p^{(K+1)e}},
                  \qquad v(t)=e,\quad v(\omega)=0 .           \tag{3}
\]
In particular this uses only the available precision.

Multiply column \(r,j\) of \(M\) by
\(\omega^{-r}t^j/j!\) and call the result \(M'\). By (3)
each column is the evaluation of
\[
      \sum_{\ell\ge0} \frac{t^\ell}{\ell!}
                 \binom{\ell}{j} r^{\ell-j} Z^\ell             \tag{4}
\]
up to an entrywise error of valuation at least \((K+1)e\).
The binomial expression is zero for \(\ell<j\), and
\(0^0=1\). Every term with \(\ell\ge n\) has valuation
at least \((n-.01)e\) on integral \(Z\), by
\(v_p(\ell!)\le\ell/(p-1)\) and the prime cutoff.

Expand the determinant by columns using degrees \(\ell<n\)
and a single tail per column. Any repeated low degree has
two proportional columns and gives zero. A tail has at least
the valuation of any of the first \(n\) scalar factors
\(t^\ell/\ell!\). Thus
\[
        v(\det M')\ \ge\ \binom n2 e
                                 -\sum_{\ell<n}v_p(\ell!).
\]
Undoing the column scaling and applying (2), with all \(x_i\)
units, yields
\[
 v(\det D)\ \ge\
 \left(\binom n2-b\binom s2-s\binom b2\right)e
                                  -\sum_{\ell<n}v_p(\ell!)
 =\tfrac12 bs(b-1)(s-1)e-\sum_{\ell<n}v_p(\ell!).             \tag{5}
\]
The factorial losses have bounded total product for fixed \(n\).
This determinant-level saving counts all the distinct powers,
not just a single common congruence per extra column.

## 3. A nonzero minor exists on the actual row

The preceding lower bound would be vacuous for a zero determinant.
We now select \(n\) of the \(N=2n\) available books and one
kept prime where the leading determinant is provably nonzero.
We have
\[
       \sum_{p\mid H_0}\log p\sum_{i\ne l} v_p(x_i-x_l)
                            \le N(N-1)\log h .
\]
For some such \(p^e\) the inner sum is at most
\(N(N-1)e\log h/\log H_0\). Keep the \(n\) rows of smallest
row sums at this prime. Each has a row sum, even before
discarding partners, at most
\[
      \frac{N(N-1)}{n+1}\frac{e\log h}{\log H_0}
                                  <(5n/\alpha)e               \tag{6}
\]
for all sufficiently large \(h\).

For each pair of kept rows, the log difference divided by
\(dh\) has valuation exactly \(v_p(x_i-x_l)\). Indeed
\(z_i/z_l-1\) has valuation \(e+v_p(x_i-x_l)\), and the
log preserves this valuation: the linear term strictly
dominates at these primes. The twist \(\eta\) cancels.
The affine change is a unit, and (6) is below \(Ke\).
Consequently the actual \(u_i\) are distinct and
\[
    v_p\left(\prod_{l\ne i,\ l\ {\rm kept}}(u_i-u_l)\right)
                                           <(5n/\alpha)e.      \tag{7}
\]
This use of **root** distances, not address distances, works
even if the raw representatives are very far apart.

On the selected rows apply interpolation in
\(1,Z,\ldots,Z^{n-1}\) to each column of \(M'\). For (4)
it is exact reduction modulo the monic integral polynomial
\(\prod_i(Z-u_i)\). The infinitely many tail coefficients
therefore still have valuation at least \((n-.01)e\)
after reduction: the remainders have integral coefficients
and the series converges. For the separate entrywise errors
in (3), ordinary Lagrange interpolation and (7) give valuation
at least \((K+1-5n/\alpha)e\ge(n+1)e\).

Multiply the coefficient row of degree \(\ell<n\) by
\(\ell!/t^\ell\). The resulting matrix differs entrywise
from
\[
                   C_{\ell,rj}=\binom{\ell}{j}r^{\ell-j}
\]
by errors of valuation at least \(.99e\). This is the
confluent Vandermonde with Hasse derivatives. Its determinant
has absolute value
\[
                       \prod_{0\le r<r'<b}(r'-r)^{s^2}.
\]
To see this, in the transpose replace the monomials by the
monic degree-ordered family
\(\prod_{a'<r}(Z-a')^s (Z-r)^j\). The evaluation matrix of
the Hasse derivatives becomes block triangular, with diagonal
entries \(\prod_{a'<r}(r-a')^s\) repeated \(s\) times.
Thus \(v_p(\det C)=0\) at \(p>100n^2\); otherwise
\(v_p(\det C)\le n^2\log_2 n<.01 e\) by the retained
exponent threshold. The perturbation cannot cancel this
determinant. All transformations were invertible, so for
these \(n\) books \(\det D\ne0\).

## 4. Comparison and limitation

Multiplying (5) over the kept primes gives
\[
         |\det D|\gg_n H^{bs(b-1)(s-1)/2}.
\]
The full rectangular basis permits simultaneous translations
of \(x\) and \(u\), each triangular with determinant 1.
Subtract both minima and bound by the determinant expansion:
\[
           |\det D|\le n!\,J^{s\binom b2} B^{b\binom s2}.
\]
This proves (1). Applying it to every choice of representatives
also handles intervals crossing zero.

This does **not** require a proof of a new smooth-number
estimate. The modulus \(h^{36(A+1)}\) in the displayed
application still has vastly more room than \(h^A\).
A proof of global concentration or an independent use of the
rectangular minors is needed before this can settle the energy.

[Finite replay](../experiments/polylog_friable_rectangular_log_determinant.py)
checks actual affine residues, the exact rectangular change
of basis, confluent determinants, row selection and valuations.
