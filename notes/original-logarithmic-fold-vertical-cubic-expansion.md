# A true vertical cube fibre of size \(n^{3-\epsilon}\) at logarithmic order

**Proved.** This is a consequence of the
[projected fixed near-unit theorem](../checkpoints/original-vertical-convex-occupancy-projected-cubic-spectrum.md).
It supplies positive, genuine, integer readings, not padded real/coset
states. The logarithmic number of roots is essential to this argument;
a comparable statement at any suitable fixed order remains open here.

Let \(f\in\mathbb Z[t]\) be a fixed cubic, \(X\subset[-M,M]\cap\mathbb Z\),
\(n=|X|\), and \(M\le n^C\) for a fixed \(C\ge1\). For every fixed
\(\epsilon>0\), choose \(A=A(f,C,\epsilon)>0\); for all large \(n\) and
every integer \(\ell\ge A\log n\), there is one genuine pair \(s_1,s_2\)
of raw moments such that
\[
 \left|\left\{\sum_{i=1}^{\ell} f(x_i):
     x_i\in X,\ \sum_i x_i=s_1,\ \sum_i x_i^2=s_2\right\}\right|
                      \gg_{f,C,\epsilon} n^{3-\epsilon}.             \tag{1}
\]
In particular \(|\ell f(X)|\gg n^{3-\epsilon}\). Taking \(f=x^3\)
and comparing all the readings to any single member of the fibre gives
the same lower bound for distinct signed defects after exact agreement of
both lower moments. For the interval of consecutive raw integers the
upper \(|\ell f(X)|\ll_f 1+\ell n^3\) confirms the power \(3\) is sharp at
logarithmic order.

## Proof on the same actual tuples

Write \(F(\alpha,\beta,\gamma)=\sum_{x\in X}e(\alpha x+\beta x^2+\gamma f(x))\)
and \(Q_\ell(\gamma)=\int_{\mathbb T^2}|F(\alpha,\beta,\gamma)|^{2\ell}\).
Let \(R(s,t,v)\) be the number of **ordered, genuine** \(\ell\)-tuples
with readings \((s,t,v)\). Orthogonality gives
\[
 Q_\ell(0)=\sum_{s,t}\Big(\sum_v R(s,t,v)\Big)^2,\qquad
 \overline Q_\ell:=\int_{\mathbb T}Q_\ell(\gamma)
                         =\sum_{s,t,v}R(s,t,v)^2.
\]
Also \(Q_\ell(\gamma)\le Q_\ell(0)\) by the triangle inequality on each
inner row. Independently, the first two reading ranges have at most
\(O(\ell^2 M^3)\) total pairs, so that Cauchy gives
\(Q_\ell(0)\gg n^{2\ell}/(\ell^2 M^3)\).

Using the cited theorem with height exponent \(\epsilon/C\), fix
\(u>0\) so the set of \(\gamma\) with
\(\sup_{\alpha,\beta}|F(\alpha,\beta,\gamma)|\ge (1-u)n\)
has measure \(O_{f,C,\epsilon}(n^{-3+\epsilon})\).
On that set use the bound \(Q_\ell(0)\); outside it use
\(Q_\ell(\gamma)\le (1-u)^{2\ell}n^{2\ell}\). Consequently
\[
 \frac{\overline Q_\ell}{Q_\ell(0)}
     \ll_{f,C,\epsilon} n^{-3+\epsilon}
                          +\ell^2 M^3(1-u)^{2\ell}
     \ll_{f,C,\epsilon} n^{-3+\epsilon}
                        \qquad(\ell\ge A\log n).                      \tag{2}
\]
The exponential term is bounded uniformly for all larger \(\ell\)
by monotonicity after a fixed cutoff. On each genuine \((s,t)\) row,
Cauchy bounds its numerator by its number of distinct \(v\)'s times
its contribution to \(\overline Q_\ell\). Equation (2) therefore
forces a single row as in (1). This proves more than the existence of
many differences across potentially unrelated lower readings.

## Modular consequence with no difference-set loss

Let \(X_r\) be any true raw residue class modulo an integer \(d\) and let
\(H=(X_r-r)/d\), \(m=|H|\). Suppose \(H\) has polynomial height in \(m\);
e.g. the largest raw residue class has this property for
\(d=n^{\beta+o(1)}\), fixed \(\beta<1\), if \(X\) has polynomial height.
Apply (1) to \(H\) and \(h^3\) at order \(\ell\gg\log m\). Holding its
actual lower moments fixed, Taylor expansion in \(h\) shows the
corresponding genuinely realized \(\ell\)-fold \(f(X_r)\) scores are
all equal modulo \(d^3\) and are still distinct, their differences being
\(a d^3\) times the distinct cubic differences with \(a=\mathrm{lc}(f)\).
If a genuine integer set \(Y\) is supplied, adding one representative
from each element of \(Y\bmod d^3\) gives
\[
     |\ell f(X_r)+Y|\gg m^{3-\epsilon}|Y\bmod d^3|.
\]
This uses positive sums, not Ruzsa to turn a difference set into a
positive sumset. With \(Y=f(X)+f(X)\) and small doubling near the true
fourth-moment scale, [cheap power moduli](../checkpoints/original-entropy-interpolation-cheap-power-moduli.md)
make the right side \(n^{3-o(1)-\epsilon}\) at any fixed
\(0<\beta\le2/3\) for the largest true residue class. No small-doubling
hypothesis is needed for (1) itself.

**Boundary.** For fixed \(\ell\) the excluded-amplitude term
\(\ell^2M^3(1-u)^{2\ell}\) need not even be bounded. Neither the
prime amplification nor the projected near-unit theorem presently
moves this relative-moment bound to fixed order, which is the remaining
finite-order receiver for arbitrary near-sixth-scale score folds.

## Weighted, nonidentical factors and arbitrary lower rows

The logarithmic-fold argument survives a more flexible sampling model. Let
\(M\ge3,\ 1\le N\le 2M+1\) be integers. Take independent genuine integers
\(x_1,\ldots,x_\ell\) in \([-M,M]\), each with its own law of maximal atom
\(\le1/N\). Let
\[
 U=\sum_i P_i(x_i)\in\mathbb Z^d,\qquad V=\sum_i f_i(x_i)\in\mathbb Z,
\]
where \(d\) is fixed, the \(P_i\) have integral polynomial coordinates of
degree at most two and coefficients at most \(M^B\) in absolute value
(\(B\) fixed). Each \(f_i\) is an integral cubic with **any nonzero
integer leading coefficient**. Let primes on \(U',V'\) indicate an
independent copy, not differentiation. Then for every \(\epsilon>0\)
and \(\ell\ge A_{B,d,\epsilon}\log(3M)\),
\[
              \Pr[U=U',\,V=V']
               \ll_{B,d,\epsilon} M^\epsilon N^{-3}\Pr[U=U'] .       \tag{3}
\]
In particular for all but an \(O_{B,d,\epsilon}(M^{-\epsilon})\)
fraction of the actual lower rows **weighted by \(\Pr[U=u]^2\)**,
every list of \(J\) output integers selected on seeing just that row has
conditional mass \(\ll M^\epsilon\sqrt{J/N^3}\).
The row measure here is deliberate; this does not assert the same
exception estimate with the unsquared row weights.

To verify (3), a law of maximal atom \(\le1/N\) is a convex combination
of uniform laws on \(N\) distinct support points. This follows from
the vertices of the probability simplex cut by the coordinate caps:
two strictly intermediate entries could be perturbed oppositely, and
one intermediate entry alone cannot sum to one with the others.
For each i, at any \(\gamma\) with normalized Fourier factor
\[
 \sup_{\alpha\in\mathbb T^d}
     \left|\mathbb E e\big(\alpha\cdot P_i(x_i)+\gamma f_i(x_i)\big)\right|
                                                    \ge 1-u,
\]
at least half of that mixture has amplitude at least \(1-2u\) at
maximizing phases. The two free lower coefficients in the projected
near-unit theorem absorb the lower terms, and multiplication by
\(\operatorname{lc}(f_i)\) preserves circle measure. Applying that theorem
for the pure cubic and averaging the finite mixture bounds each such
high set by \(O_\epsilon(M^\epsilon N^{-3})\), independently of i
and of the leading coefficient. By averaging over i the same bound,
up to a factor two, holds where at least half the factors are high.
Use the row triangle inequality \(Q(\gamma)\le Q(0)=\Pr[U=U']\)
there, where \(Q(\gamma)\) is the integral over \(\alpha\) of the
squared modulus of the product of the normalized factors.
Off this set \(Q(\gamma)\le(1-u)^\ell\). There are at most
\(O_d((1+\ell M^{B+2})^d)\) possible actual rows, so \(Q(0)\)
is at least the reciprocal of that bound. This pays the last
exponential term and proves (3) by orthogonality. The list statement
then follows by Markov on the conditional collision probability and
Cauchy on the list. This supplies a true high-order bound; no claim
that fixed orders inherit it is made.
