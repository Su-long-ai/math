# Higher-depth stationary support and the real context cost

2026-12-16 UTC. Continuation of the [primitive Mellin lift](polylog-friable-energy-primitive-mellin-lift.md).
The new local operator bounds are not global energy exponents.

## Higher raw depth

At a local prime \(p\ge5\) let the raw gate have
depth \(p^s\), \(s\ge2\), and let the original
wild character have modulus \(p^{2s+1}\). Write
its normalized logarithmic rate and the inner other
rate as \(\lambda=\lambda_-+p^s L,\ \nu=\nu_-+p^s U\)
with \(L,U\bmod p^s\); fix the low rates. The
stationary raw r and \(m=(\lambda_-+\nu_-)\bmod p\)
are units in the sense of the first gate. On the
exterior \(\eta\) side split the wild rate
\(\tau=\tau_-+p^{s-1}W\), \(W\bmod p^s\).
Put \(W_0=W\bmod p\).

For \(p\mid A\), write \(M=(A/p)/D\) and use
\(F(z)=-p^{-1}\log(1-pM z)\bmod p^{2s}\)
with the exterior conjugation convention of that
note. The stationary v modulo \(p^s\) solves
\[
  (\lambda_-+\nu_-)\,vF'(v)=\tau_-+p^{s-1}W_0
                               \pmod {p^s}.
\]
This has one unit solution. For fixed \(\tau_-\),
\(v(W_0)=v_*+p^{s-1}\gamma W_0\bmod p^s\)
with unit \(\gamma\), and
\[
             F(v(W_0))=F(v_*)+p^{s-1}W_0/m\bmod p^s.
\]
The first identity follows by Hensel's formula
(\(F'(v)+vF''(v)\) a unit); the second is its
first-order Taylor substitution.

The first stationary Gauss layer uses only the
last active field digits \(L_0=L\bmod p\),
\(U_0=U\bmod p\) in its quadratic term: they
come from expanding \(w=r+p^s u\). Its coefficient
of \(L_0U_0\) is \(1/m\). The exterior term
\((L+U)F(v(W_0))\) contributes
\((L_0+U_0)W_0/m\bmod p\) after removal of the
pure linear term at \(v_*\). Writing the output
wild coordinate \(V=L+U+W\) (fixed offsets
omitted) rewrites this mixed term together with
the old \(L_0U_0/m\) as a pure output
quadratic plus diagonal input quadratics and a
term only in \(W_0\). All remaining
W-dependent phase is therefore a field phase in
\(W_0\) times
\[
                          e_{p^s}(-W L_p(v(W_0))),
\]
where \(L_p(v)=p^{-1}\log(v/[v\bmod p])\) and
the tame exterior factor also depends only on
\(W_0\). This statement uses fixed low digits,
not independence of the real root weights.

In its additive Fourier transform, sum
\(W=W_0+p j\) first. The contribution vanishes
unless the key k agrees (up to the Fourier sign)
with \(L_p(v(W_0))\bmod p^{s-1}\).
These values differ with nonzero slope
\(p^{s-2}\gamma/v_*\) as \(W_0\) varies.
Thus for any k at most one \(W_0\) remains; the
unnormalized eigenvalue is at most \(p^{s-1}\) in
modulus, supported on at most \(p^2\) keys all in
one class modulo \(p^{s-2}\). The normalized
high convolution norm is **at most \(p^{-1}\)**.
Multiplication by the character of a true own
cofactor translates its supported keys, not the
norm. This higher-depth calculation is distinct
from the \(s=1\) Heilbronn estimate.

## Why this does not yet lower the real exponent

The upper input/output digit Gauss factors
depend quadratically only on the final field
digit. Summing the other high digits gives
actual \(L_p(\text{root})\) congruences modulo
\(p^{s-1}\), not free full stock norms.
Before asking for a second saving from these
congruences, one can complete the tame
\(\xi/\chi\) refinement modulo \(p^s\), the
other inner low character modulo \(p^s\),
and the exterior coarse character modulo
\(p^{s-1}\). The resulting literal raw
constraints at \(p\mid A\) are
\[
 b=(r+1) D y(1-pM v_*),\quad
 c=r D y(1-pM v_*)\pmod{p^s},\qquad
 x/y=v_* \pmod{p^{s-1}} .
\]
After these are imposed, the corresponding
high-digit Fourier filters are already accounted
for by the raw context. They are not a second
independent sparsity gain.

For a fixed common unit raw sum S, the two
remaining stationary contexts are the actual
\(r=c/(D y-A x)\bmod p^s\) and
\(v=x/y\bmod p^{s-1}\). The relation
\[
              S=D y[1+r(1-pMv)]\pmod{p^s}
\]
shows why they jointly recover opposite cofactor
prefixes rather than belonging to only one shore.
Counting their entire contexts independently
overpays; treating them as already
orthogonal within either individual true factor
underpays. Literal same-sum matrix entries are
still identically 1 and carry the original
energy. The remaining problem is a signed
upper on this real cross-context matrix, not a
stronger local Gauss bound.

At depth 1 an additional circuit check is useful:
after completing the adjustable upper digit of
the original wild rate, the two inner Fourier
sums become a convolution of genuine root
spectra. The second mixed quadratic (in the
original upper rate and the other inner upper
rate) cancels after shifting the output
coordinate. Keeping the same real angle and
the actual mixed norms gives a \(q^{-1/2}\)
improvement over the previously fixed upper
rate calculation. Summing free tame/raw types
before triangle improves the ledger again,
but the remaining contexts still require a
polynomial prefactor, not a bound at exponent
\(3/4-\delta\). No independent cancellation
between those actual contexts has been assumed.
