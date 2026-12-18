# A power saving for the genuine joint projective tail

18 December 2026 UTC. **An unnormalized all-moduli tail, not an
upper bound for the full signed fourth moment.** The estimates here
keep the actual two real sum rows, both modular ratio comparisons,
and the literal first-minor nondegeneracy.

Let \(A\subset[1,T]\cap\mathbb Z\) be an actual positive
\(y\)-friable stock, where \(y\ll(\log T)^{3/2}\).
Write \(N=|A|\), \(r_s=\#\{x\in A:s-x\in A\}\) and
\(E=\sum_s r_s^2\). For two actual equal-sum words
\[
 W=(x,s-x,z,s-z),\qquad W'=(X,S-X,Z,S-Z)
\]
put \(\Delta_{12}=xS-sX\), \(\Delta_{13}=xZ-zX\).
For every \(1\le Q\le T\), let \(U\) count the ordered triples
\((q,W,W')\) with \(q\ge Q\) genuinely \(y\)-rough,
\(\Delta_{12}\ne0\), and both \(q\mid\Delta_{12}\) and
\(q\mid\Delta_{13}\). The second minor is allowed to be literally
zero in the upper bound. Set \(M=N(1+T/Q)^{2/3}\). Then
\[
 \boxed{\displaystyle U\ll T^{o(1)}
       \left(N E^{3/2}+E^{5/3}M^{1/3}\right).}                 \tag{1}
\]
This is a sum over actual \(q\), not a normalized average. It
also bounds the same union count with \(q\) forgotten. At
\(E\ge T^\beta\), \(N\le T^{1/3+o(1)}\), \(Q=T^{7/12}\),
the two relative savings against \(E^2\) are
\(\beta/2-1/3\) and \((\beta-11/18)/3\), tending to
\(1/24\) and \(5/108\) as \(\beta\to3/4\).
In particular any fixed saving below \(1/24\) works for \(\beta\)
sufficiently close to \(3/4\). More generally \(Q=T^\nu\)
gives a fixed saving whenever \(\beta>2/3\) and
\(\nu>(3/2)(1-\beta)\).

## 1. First-edge recovery and true row collisions

For each \(q\), actual sums \(s,S\), and
\(\lambda\in(\mathbb Z/q\mathbb Z)^\times\), let
\(\ell=\ell_{s,S,q,\lambda}\) count the pairs \((x,X)\) in
the real rows \(R_s,R_S\) satisfying \(X\equiv\lambda x\bmod q\),
\(S-X\equiv\lambda(s-x)\bmod q\).
Equivalently there are no pairs unless \(S\equiv\lambda s\bmod q\);
if this holds, it suffices to test \(X\equiv\lambda x\bmod q\).
Let \(\ell^*\) keep only \(xS-sX\ne0\).
The unit \(\lambda\) is determined by \(x,X\) because the
actual roots are units at any rough \(q\). No invertibility of
\(s\) or \(S\) is needed. The nonzero actual integer \(xS-sX\)
has only \(T^{o(1)}\) divisors, so at fixed \(s,S\),
\[
        \sum_{q,\lambda}\ell^*\ll T^{o(1)}r_s r_S,\qquad
        \sum_\lambda\ell^*\le r_s r_S\text{ at fixed }q.      \tag{2}
\]
The second edge is the pair \((z,Z)\), in precisely the same
rows and with the same unit multiplier. Thus \(U=\sum\ell^*\ell\).

Let \(D_s(q)\) count ordered distinct real roots \(x,x'\in R_s\)
with \(q\mid x-x'\), and \(D(q)=\sum_s D_s(q)\).
Each such ordered pair has a genuine nonzero integer difference.
Therefore \(\sum_{q\ge Q}D(q)\ll T^{o(1)}E\), even if the sum is
taken over **all** integer \(q\). For nonempty rows put
\(b_s(q)=D_s(q)/r_s^2\le1\). The actual residue vectors of the two
rows have squared norms \(r_s+D_s(q)\) and \(r_S+D_S(q)\).
Apply Cauchy to their inner product with the second vector
permuted by the unit \(\lambda\), to obtain
\[
 \ell/(r_s r_S)
 \le O(r_s^{-1/2}+r_S^{-1/2})+\sqrt{b_s(q)b_S(q)}.            \tag{3}
\]
If the row-sum congruence fails the left side is simply zero.

By (2), the first terms of (3) contribute
\(T^{o(1)}E\sum_s r_s^{3/2}\le T^{o(1)}N E^{3/2}\):
use \(\sum_s r_s=N^2\) and Cauchy. For a threshold \(H>0\)
now use the last term only on \(D(q)\le H\). Set
\(w=\ell^* r_s r_S\). By (2),
\(\sum w\ll T^{o(1)}E^2\). Also
\[
 \sum_{D(q)\le H}w b_s(q)b_S(q)
       \le\sum_{D(q)\le H}D(q)^2
       \ll T^{o(1)}HE.
\]
Here the first inequality uses the **fixed-\(q\)** bound in
(2); there is no multiplier-menu or modulus-average cost.
Cauchy thus bounds the light contribution by
\(T^{o(1)}E^{3/2}\sqrt H\).

There are at most \(T^{o(1)}E/H\) heavy \(q\).
For any fixed \(q\), choose the first whole actual word, then
\(X\in A\), which fixes \(\lambda\). Each of \(S-X\) and \(Z\)
lies in one true integer progression modulo \(q\), and the
fourth root is determined by the real equality. The [ordinary friable progression cap](polylog-friable-energy-high-restriction.md) bounds the two choices respectively by
\(T^{o(1)}(1+T/q)^{1/3}\). Thus fixed-\(q\) matching is at most
\(T^{o(1)}EM\), including when either sum is not a unit.
The heavy contribution is at most \(T^{o(1)}E^2M/H\).
Balance with \(H=E^{1/3}M^{2/3}\) to obtain (1).

## 2. Full matching and arbitrary real shifts on a modulus bank

For equal-sum words, if both within-shore integer minors are
zero, the words are **literally proportional**, with common
actual ratio \(S/s\). Otherwise, if needed exchange the two
real shores in both words, so the first minor is nonzero.
Thus (1) pays every nonproportional true word pair, up to a
factor 2. The same argument bounds the large rough part of
the gcd of the projective minors; no divisors of the integer
zero are counted in that statement.

For clarity on the exactly proportional contribution, take
\(A\) in the true fixed-cutoff extremal setting with
\(E(U;y)\le E(T;y)(U/T)^\beta\), \(2/3<\beta<3/4\), and
use \(E=E(T;y)\). The full stock may be used to upper bound
substock counts. Let \(\mathcal H\) be the number of literally
proportional ordered pairs of actual equal-sum words. Group
their common primitive vector by its height \(V\in
(T/(2d),T/d]\) with dyadic \(d\). There are at most \(E(T/d;y)\)
primitive vectors in the bin and at most \(\Psi(2d,y)^2\)
ordered actual smooth rescalings of each. Hence
\[
                   \mathcal H\ll E T^{o(1)} ,
\]
since \(\beta>2/3\). For a bank \(\mathcal B\) of rough moduli
this branch contributes \(|\mathcal B|\mathcal H\); it is not
silently included in an all-moduli divisor bound.

Now allow a real **integer residual** \(h(q)\) for the first
actual word and \(h'(q)\) for the second, chosen arbitrarily
for each \(q\) in the same bank. Their exact projective
matching count is
\[
 \sum_{q\in\mathcal B}\sum_{s,S,\lambda}
          \ell_{s,S,q,\lambda}\,
          \ell_{s-h(q),\,S-h'(q),\,q,\lambda}.
\]
Indeed the two shores have those true integer sums, and every
one of the four roots must use the same unit scalar modulo \(q\).
Extend nonexistent rows by zero. At each \(q,\lambda\) the
displayed translation is an actual bijective reindexing of
integer \((s,S)\), so Cauchy bounds the total by
\(\sum_{q\in\mathcal B,s,S,\lambda}\ell^2
\le(\sqrt U+\sqrt{|\mathcal B|\mathcal H})^2\).
Here the triangle uses the exact-proportion part of \(\ell\)
and its complement; the square of the former sums to
\(\mathcal H\) per \(q\). This also permits arbitrary complex
weights of uniformly bounded modulus at each of the eight
actual roots by triangle before the positive count.
For \(\mathcal B\subset[Q,2Q)\), \(Q=T^{7/12}\) and
\(\beta\) near \(3/4\), the total is \(E^2 T^{-\delta+o(1)}\)
for any fixed \(\delta<1/24\). This applies in particular to
literal angular aliases \(h(q)=k(q)q,\ h'(q)=k'(q)q\).

## 3. Exact Fourier use and its remaining loss

For fixed \(q\) and \(h\), let \(Z_{q,h}\) be the
multiplicative Fourier transform of the actual residual-\(h\)
word count on the three unit ratios
\((n_2/n_1,n_3/n_1,n_4/n_1)\) modulo \(q\). Average
\(Z_{q,h}\overline{Z_{q,h'}}\) over the three independent
characters, with normalization \(\varphi(q)^{-3}\).
By exact orthogonality this is the projective collision
count just estimated, including for variable \(h,h'\).
When both residuals are zero modulo \(q\), the fourth unit
ratio is determined by the other two through the actual
additive congruence, so the same count can also be read using
two independent characters on the first two ratios alone.

One precise signed application: in the four-input Gauss
character expansion with the product-one constraint, retain at
most \(K\) character triples per \(q\sim Q\), with arbitrary
complex masks of modulus at most one. Consider one choice
of real residual \(h(q)\) per \(q\) in that term, with the
usual center normalization \(Q^{-1}\) for the outer sum.
The factor before the inner character sum is
\(\varphi(q)^{-4}\), and the product of the four Gauss
magnitudes is bounded by \(q^2\). Cauchy in the selected
triples and then in \(q\) bounds this contribution by
\[
 T^{o(1)}\frac{\sqrt K}{Q}
     \left(\sum_{q\in\mathcal B}
           \varphi(q)^{-3}\sum_{\boldsymbol\chi}
              |Z_{q,h(q)}(\boldsymbol\chi)|^2\right)^{1/2}
 \ll E T^{-\delta/2+o(1)}\,\frac{\sqrt K}{Q}.
\]
Thus bounded sparse tests up to \(K\le Q^2 T^{\delta-\epsilon}\)
are paid by this estimate. It does **not** bound the full
primitive even bulk, which may have order \(Q^3\) triples.
That remaining power, and any additional sum over residuals
not paid independently, cannot be dropped when transferring
to the original signed fourth moment. S01 remains open.

Finite direct integer checks agreed with the row matching, exact
proportional count, and shift identities at 18 rough-modulus settings
(including prime powers and composites), over 126 shift pairs.
