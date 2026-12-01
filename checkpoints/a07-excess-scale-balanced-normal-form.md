# Checkpoint: every bad fixed level has a reciprocal two-scale normal form

**A07 status: PROVED reduction; full generic nonzero fixed-level target
remains OPEN.**

Let a fixed nonzero four-distinct level contain \(m\) records at ambient
height \(M\), with \(n\) physical roots.  For small fixed \(\varepsilon>0\)
put
\[
H=\frac{m}{M^\varepsilon n},
\qquad
U=\frac{M}{H}.
\]

Combining the all-six short-pair bound, the primitive determinant strip,
the pair-sum-gcd tail, and the derivative-conductor tail shows that after
deleting \(o(m)\) records one may simultaneously assume
\[
\min_{i<j}|u_i-u_j|>H,
\]
\[
|s|,|r|>H,
\qquad
|a|,|b|,|A_1|,|B_1|\gg H^2,
\]
\[
|s_0|,|r_0|,|a_0|,|b_0|>H,
\]
\[
g=(s,r)<U,
\qquad
(s,a),(r,b)<U,
\]
and
\[
|R|>H^4.
\]

The new elementary gcd tail used here is
\[
\#\{g=(s,r)\ge G\}
\ll M^\eta n(1+M/G).
\]





The lower-moment rows also escape zero at the same scale.  Existing
pointwise bounds give
\[
m_{\tau,h},\ m_{\tau,q_0}\ll M^\eta n.
\]
Hence one may additionally require
\[
\boxed{|h|,|q|>H.}
\]
On a unit level \(h=r-p<0\), this means
\[
p-r>H.
\]

The near-injective one-coordinate product theorem gives an independent,
stronger absolute escape.  After the same target-sized resonant deletion,
fixed \(A,B,C\) fibres are \(M^{o(1)}\).  Therefore one may also require
\[
|A|,|B|,|C|>mM^{-\varepsilon},
\]
and since \(R=AB\),
\[
\boxed{|R|>m^2M^{-2\varepsilon}.}
\]
At \(m=n^{1+\delta}\),
\[
|A|,|B|,|C|>n^{1+\delta-o(1)},
\qquad
|R|>n^{2+2\delta-o(1)}.
\]
This is much stronger than the absolute resultant lower bound obtained from
physical separation alone.

At critical height \(M\asymp n^2\), a bad
\[
m\ge n^{1+\delta}
\]
level therefore has the normal form
\[
\boxed{
H=n^{\delta-o(1)},\qquad
U=n^{2-\delta+o(1)},\qquad HU=M.
}
\]

So the remaining integer obstruction lies in a reciprocal two-scale
annulus: no close roots, no small primitive determinant entries, and no
almost-maximal pair-sum gcd / derivative conductor.

Proof:
notes/a07-excess-scale-balanced-normal-form.md.

**NEXT:** combine this annulus with the p-adic depth-one reduction on genuine
first-prime levels; on no-prime levels, attack the fixed determinant directly
inside the same \(H\)-to-\(U\) window.
