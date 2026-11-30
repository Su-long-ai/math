# Whole ordinary defect can be trimmed at the actual state-Gram scale

In the
[own-pair state Gram overlap](actual-own-pair-state-gram-across-square-primes.md)
one can delete all output tuples of zero whole ordinary
defect, with no polynomial loss in the weighted lower.
This is a matrix-row estimate at the acquired weighted
scale, not the larger absolute \(O(M^\eta n^3)\) zero-defect
census.

Use its state \(X=(p;x,u)\), \(Y=(p;y,v)\), its actual
native \(s^2\) completions \(c,d\), and their exact score
\[
             f(x)-f(u)+f(c)=f(y)-f(v)+f(d)=T .
\]
The argument also works with deterministic completed-mate
tags. The whole ordinary defect is
\[
                    H=(x-u+c)-(y-v+d).
\]
For each fixed \((s,p)\), prescribe any **symmetric**
menu \(\mathscr D_{s,p}\) of at most \(J_H\) integer
defects, including 0 if desired. The menu may depend on
these two known labels, but not on a moving row in a way
that breaks this symmetry. Consider the nonnegative
kernel obtained by keeping just these completions in the
original exact state Gram coefficient.

Fix \(X\) and choose its unknown actual native mate \(c\)
in at most \(\mu\) ways (the already available \(s\)-light
cap). For every prescribed \(H\) we know both the signed
ordinary sum and the signed cubic sum of the triple
\((y,-v,d)\):
\[
 S=y-v+d=x-u+c-H,\qquad
 y^3-v^3+d^3=T-kS .
\]
Its three pair sums have product
\[
            (y-v)(d-v)(y+d)=\tfrac13(S^3-T+kS).
\]
This is nonzero: \(y-v\) is a genuine nonzero own-state
gap, \(d-v\) is a genuine nonzero native \(s^2\)-mate gap,
and \(y+d\ne0\) on the common nonzero-sign piece. Divisor
counting therefore fixes the actual ordered triple
\((y,v,d)\) in \(M^\eta\) ways. Any deterministic tag of
\(Y\) is then attached by that completed tuple, not
enumerated independently.

The resulting nonnegative symmetric bad kernel has
row-sum bound, hence operator norm bound,
\(O(M^\eta J_H\mu)\). Symmetry uses the sign symmetry
of the menu, because swapping \(X,c\) with \(Y,d\)
changes \(H\) to \(-H\). Equivalently one may use a
Schur bound with separate row and column estimates.

The normalization in the state Gram proof gives
\(\sum_{q\ne s}\|a_{q,s}\|^2\ll \sqrt{N_+N_-}\).
Consequently the forbidden weighted mass is at most
\[
                   O(M^\eta J_H R\mu\sqrt{N_+N_-}).
\]
This costs only \(J_H\) times the existing zero-target
block allowance. It is power-smaller than the original
state-Gram lower whenever \(J_H\) has exponent less
than its available diagonal margin. With the baseline
nearby-band extraction and a tag menu \(J\le n^\jmath\),
this margin is
\(\varepsilon-2\lambda-\jmath\).
With a native degree-saturated band satisfying
\(H_{\rm src}\gg n^{3+\varepsilon-\lambda-o(1)}\),
\(R\ll Q/n^\lambda\), and original per-bin degrees
\(\asymp H_{\rm src}/(RN_\pm)\) up to subpower,
the same calculation yields margin
\(\varepsilon-\jmath\).

In particular \(J_H=1,\mathscr D=\{0\}\) gives a true
six-distinct overlap output with **nonzero whole ordinary
defect**, while keeping its true \(p,s^2\) matches and
the two actual own-pair states at the secondary \(q\).
It therefore cannot already have a full second
\(q^2\)-matching: such a matching would make its defect
a multiple of \(q^2s^2\asymp n^{2+4\beta}\gg M\),
exceeding the physical defect bound.
This is a deletion of accidental doubled matches,
not a deduction that any extra exact score synchronization
exists.
