# A signed quadratic transform of the whole genuine trace

17 December 2026 UTC. **Exact reduction with a power-small
mean-square error. The surviving signed correlation is open.**
One application retains the literal ordinary divisor of the gap
and the entire independent score menu. Another takes all smooth
labels at once with their original weights. The transform also
applies directly to the unrestricted fourth energy.

## 1. A separated phase with small nonzero fibres

Use \(e(t)=\exp(2\pi i t)\). Take integer roots \(x,y\),
nonzero integer scores \(s\), all of polynomial height in \(T\),
and put \(h=x-y\). For \(u,v\) real modulo one put
\[
 R(x,y,s)=(h-s)(x+y,s),\qquad
 C(u,v)=\sum_{x,y,s}a(x,y,s)e((h-s)(u(x+y)+v s)).
\]
For arbitrary complex coefficients, combining repeated occurrences
of each triple first, let \(C_0=\sum_{x-y=s}a(x,y,s)\). Then
\[
 \boxed{\displaystyle
 \|C-C_0\|_{L^2(\mathbb T^2)}^2
      \le T^{o(1)}\sum_{x-y\ne s}|a(x,y,s)|^2 .}             \tag{1}
\]
Indeed, on every false term \(R_2\ne0\). Its signed divisors
give subpower many choices of \(s\), then \(h-s\) and \(h\);
now \(R_1\) gives \(x+y\) and both actual roots.
Use Parseval and Cauchy on each such fibre. The cases
\(x=y\) and \(x=-y\) are included. No bound for the multiplicity
of a given gap has been used.

There is also a **single-angle** assertion for the phase
\(e(w\,s(h-s)(x+y))\) if \(x+y\ne0\). Use the same proof with
the three factors of each nonzero frequency. The exclusion is
essential here: the whole line \(x=-y\) would otherwise give
extra zero frequencies.

The purpose of the two angles is that, with
\(F_u(\theta)=\sum_{x\in S}e(u x^2+\theta x)\), the full
Cartesian sum for a given \(s\) is exactly
\[
   e(-v s^2)F_u((v-u)s)\overline{F_u((v+u)s)}.               \tag{2}
\]
The quadratic coefficient is the same at every score. In fact
the phase inside \(e\) is
\(u(x^2-y^2)+(v-u)sx-(v+u)sy-vs^2\).
The optional condition \(m\mid h-s\) inserts an average over
\(a\bmod m\), shifting both arguments by \(a/m\) and multiplying
by \(e(-as/m)\). All these identities hold before taking a norm.

## 2. All labels with one short averaging scale

Let \(S\) be all nonzero signed smooth roots of height at most
\(T\), or any substock. The cutoff is at most
\((\log X)^{3/2}\) and \(T\ge X^\epsilon\) for a fixed
\(\epsilon>0\). Set
\[
 b(s)=\sum_{\substack{d\mid s,\ d>0\\d\ {\rm smooth}}}d^\gamma,
 \quad 0<|s|\le 2T,\qquad\gamma=.334,\qquad
 B=\sum_{x,y\in S,\ x\ne y} b(x-y).
\]
For the full stock this majorizes the
[primitive label trace](polylog-friable-energy-restricted-label-trace.md)
including all low rows. It is not asserted that controlling
this trace alone would settle all strict-energy steps.

By the divisor bound and dyadic smooth counting,
\[
 \sum_s b(s)^2\le T^{o(1)}
        \sum_{d\le 2T,\ d\ {\rm smooth}}d^{2\gamma}\frac{T}{d}
        \le T^{2\gamma+1/3+o(1)},                           \tag{3}
\]
since \(2\gamma>2/3\). The root cardinality is at most
\(T^{1/3+o(1)}\). For any set \(\mathcal M\) of distinct
positive integers of polynomial height, put
\[
 \begin{split}
 C_m(u,v)&=\frac1m\sum_{a\bmod m}\sum_s b(s)e(-v s^2-as/m)
      F_u((v-u)s+a/m)\overline{F_u((v+u)s+a/m)},\\
 C_\mathcal M&=|\mathcal M|^{-1}\sum_{m\in\mathcal M} C_m .
 \end{split}
\]
Then
\[
 \begin{split}
 \|C_\mathcal M-B\|_2
     &\le T^{1/2+\gamma+o(1)}/|\mathcal M|,\\
 \left(\mathbb E_{m\in\mathcal M}\|C_m-B\|_2^2\right)^{1/2}
     &\le T^{1/2+\gamma+o(1)}/\sqrt{|\mathcal M|}.            \tag{4}
 \end{split}
\]
For \(h-s\ne0\) the mean of \({\bf1}_{m\mid h-s}\) is at
most \(T^{o(1)}/|\mathcal M|\). Insert this average in (1)
**before squaring** for the first line and average (1) after
squaring for the second. In both cases use (3); the zero
discrepancy always has multiplier one. In particular the full
integer interval \([T^{.09},2T^{.09}]\) in the first line
gives \(T^{.744+o(1)}\). A randomly sampled modulus at
\(T^{.18}\) gives the same joint RMS in the second line.
Both are below \(T^{.7496}\). The first line also allows
complex weights of total one and maximum absolute value
\(T^{o(1)}/|\mathcal M|\).

Alternatively, without any arithmetic modulus, shift both
linear arguments in (2) by a common \(\theta\), insert
\(b(s)e(-s\theta)\), sum over \(s\) and integrate in
\(\theta\) against \(\sum_{|j|\le H} e(j\theta)\),
\(H=\lfloor T^\rho\rfloor,\ 0\le\rho\le1\).
Call the result \(C_H^{\rm real}\). This cuts to
\(|h-s|\le H\) exactly. For fixed \(y,s\), the number of
possible \(x\) is at most \(T^{o(1)}H^{1/3}\)
by the [short-interval cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved).
Thus
\[
           \|C_H^{\rm real}-B\|_2
                   \le T^{\gamma+1/3+\rho/6+o(1)}.           \tag{5}
\]
At \(\rho=.48\) the exponent is \( .747333\ldots\).
A smooth near-zero packet of width \(1/H\) and integral one
also works: its multiplier is \(O_A((1+|h-s|/H)^{-A})\),
so the squared upper follows by the same interval bound
summed over dyadic shells.

## 3. The actual ordinary quotient without a moving window

Use the [ordinary-factor inventory](polylog-friable-energy-trace-marked-cycles.md)
after its actual menu cuts. Work on
\[
 .62\le\nu\le.754,\qquad .24\le\omega\le 1-\nu,\qquad
 g_\nu=(.2506+(.334-2/3)\nu)_+,\quad 0\le b\le 2g_\nu+.002.
\]
Take ordinary \(q\asymp T^\omega\), smooth \(d\asymp T^\nu\),
and admissible bad parts \(j\asymp T^b\), numbering at most
\(T^{b/2+o(1)}\). Form the full independent menu
\(s=\pm qdj\) per \(q\), of size at most \(T^{a+o(1)}\)
with \(a=\nu/3+b/2\), and keep the exact gate \(q\mid x-y\).
There is no real restriction on the discrepancy. Each
\((x,y,s)\) has divisor-many allocations, and arbitrary
substocks of the menu are allowed.

Use the full product in each common \(q\)-residue, with no
primitivity or low-row cut. For \(h\ne0\) a real root pair
has divisor-many \(q\mid h\) even if its score is false. For
\(h=0\) there are at most \(T^{1/3+\omega+a+o(1)}\)
terms, using the whole ordinary menu rather than divisors of
zero. Consequently for the signed transform \(\mathcal C\)
with coefficient one per occurrence and its true count
\(\mathcal B\),
\[
 \|\mathcal C-\mathcal B\|_2
 \le T^{(a+\max(2/3,1/3+\omega))/2+o(1)}
 \le T^{.483+o(1)} .                                        \tag{6}
\]
Indeed for \(g_\nu>0\) use \(a\le.2516+(.334-1/3)\nu\);
otherwise \(a\le.754/3+.001\). The latter bound with
\(\omega\le.38\) gives an exponent below .483.
The trace threshold here is
\(e_\nu=.7496-.334\nu\ge.497764\).
The signed formula uses (2) restricted to common residue
classes, or its additive \(a'/q\)-average; the extra
\(e(-a's/q)=1\) since \(q\mid s\). For genuine rough \(q\)
all primes exceed the smooth cutoff, so \(x=-y\) is
impossible under the gate. The single-angle version of
(1) therefore also works, using \(u=ws,v=0\) separately
in (2) for each score. This follows from the three-factor
proof, not restriction of an \(L^2\) estimate to a line.

Any retained true subgraph has at most \(\mathcal B\) edges
up to allocation conventions. The ordinary divisor was kept
in both the transform and the false count. No pointwise
complex domination by an enlarged menu is used.

## 4. The original energy and the missing step

For any \(S\subset[-T,T]\cap\mathbb Z\) of cardinality \(N\),
write \(r(s)=\#\{x-y=s:x,y\in S\}\), \(E=\sum_s r(s)^2\).
Use (2) on every nonzero \(s\) with coefficient \(r(s)\)
and no extra modulus to obtain \(C_E(u,v)\). Then
\[
 \int C_E=E-N^2,\qquad
 \|C_E-(E-N^2)\|_2\le T^{o(1)}N\sqrt E .                     \tag{7}
\]
This is (1) directly. Thus an energy \(E\ge T^{3/4-o(1)}\)
on the original smooth stock would force real part at least
\(E/2\) outside a set of angles of measure at most
\(T^{-1/12+o(1)}\).

What is missing is a **signed upper on a set of typical angles**.
For example an upper \(T^{3/4-c_0}\), fixed \(c_0>0\), for
the real part of (7) on a set of measure \(T^{-o(1)}\)
would suffice. The shifts, the two copies of the same
quadratically twisted sum and \(r(s)\) cannot be treated as
independent. Indeed (7) holds for arbitrary sets, including
ones with very large energy. No such signed upper or
unrestricted fourth-moment bound is proved here.

[Finite replay](../experiments/polylog_friable_signed_chirp.py)
checks integer fibres, the paired quadratic identity, both
modulus bounds, the real window, the genuine quotient and the
direct unrestricted identity.
