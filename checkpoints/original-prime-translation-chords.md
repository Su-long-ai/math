# Fixed-order overheight and joint-return consequences

**PROVED; scalar eighth moment OPEN.** Let
\(a=2\).
For \(n\) distinct roots in \([-M,M]\),
\(M\le n^{2+\mu+o(1)}\) with fixed \(0\le\mu<1/a\),
and a fixed integral cubic \(f\) of degree three, write
\(V=\{(x,f(x)):x\in X\}\).
For every \(\epsilon>0\) some sufficiently large fixed \(s\) gives
\[
 \begin{split}
 |\{\Delta f:\Delta_1=0\}|,\quad
 |\{\Delta_2:\Delta_1=0\}|&\ge n^{2-a\mu-\epsilon},\\
                     |sV-sV|&\ge n^{4-a\mu-\epsilon}.
 \end{split}
\]
The differences are between two genuine \(s\)-tuples, with
\(\Delta_j=\Delta x^j\). Use the [prime translation lemma, (3)–(4)](../notes/original-prime-translation-chords.md)
with \(d=1,\ H=2\max(M,n^2)\), \(\eta<1-a\mu\), and pad to a
common order. This replaces the former \(4\mu\) penalty by
\(a\mu\) at the cost of allowing larger fixed orders. It is not
a claim about four chords.

* The same [projection and flattening arguments](original-zero-raw-four-chords.md#5-arbitrary-linear-compensation-and-high-moments)
now give normalized joint return at most
\(n^{-4+a\mu+\epsilon}\) at sufficiently large fixed orders and
measure at most \(n^{-2+a\mu+o(1)}\) of leading cubic angles
with normalized amplitude \(n^{-o(1)}\) after arbitrary linear
compensation and fixed bounded weights. The hypotheses persist
on \(n^{1-o(1)}\) subsets. Use any fixed positive slack in
the exponents **before** choosing the order.

* Under [hereditary scalar excess (1)](../notes/original-excess-joint-returns.md)
with \(T\ge n^{5+\delta}\), extend the absolute
three-coordinate return bound there to **every**
\(\mu<\delta/a\). In its §3 retain (6), then use the present
square vertical at loss \(\epsilon\) to obtain
\[
 |(s+1)R_2(Y)-(s+1)R_2(Y)|\ge n^{3+\delta-a\mu-\epsilon-o(1)}
 \quad (|Y|=n^{1-o(1)}).
\]
For the coarse case fix \(0<\eta<\delta-a\mu\),
\(1\le W\le n^{\delta-a\mu-\eta}\), and the same interval mass cap
\(e^{D E}\) on length \(W^{1/3}\), where
\(E=\log n/\log\log n\). Take \(\epsilon<\eta/8\) and the
remaining lower-law flattening slack \(<\eta/8\). Thus (8)
there gives the lower-law upper at exponent
\(3+\delta-a\mu-\eta/4\), and §4 applies verbatim with
\(g=\delta-a\mu\). For sufficiently large fixed \(t_0\)
and all \(t_0\le t\le\log n\),
\[
     \Pr(\Delta_1=\Delta_2=0,\ |\Delta_3|\le W)
                         \le n^{-6} e^{-cE\log t}.
\]
The exact case needs no spacing condition (take \(W=1\)).
The [marked transfer](original-excess-joint-returns.md) retains
its normalization by \(T\).

**Boundary.** Dilated intervals still attain the reference
exponents two and four at \(\mu=0\); the input-only estimates do
not improve those unrestricted critical values. Neither real
cubic readings at zero first **and** second displacement at
height \(m^4\) nor a fixed-power saving at fixed order follow
from this descent. Next test: at \(R^{1/2+o(1)}\) prime
keys, the match count need no longer beat the interpolation
degree. Can one force more matches via the genuine slope formula
or shrink the saturated ambient support at this boundary?
