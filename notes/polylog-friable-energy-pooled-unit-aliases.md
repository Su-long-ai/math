# Pool the actual nonzero aliases before choosing the large addresses

2026-12-16 UTC. **A relative estimate in the strict score envelope.**
The envelope is not known to be subpower. One chosen address per
modulus does not control all singly occupied addresses in the
higher trace. The final section keeps a diagonal cutoff that is
necessary when only **proper** comparisons are known.

Let \(0\le\gamma<2/3,\ \beta>2/3\), and let \(K\ge1\) bound at
each required polynomial height \(H\) the proper primitive signed
single-score mass with strict smooth-divisor weight \(d^\gamma\)
by \(X^{o(1)}KH^\beta\). This is the envelope of the
[strict-score comparison](polylog-friable-energy-strict-macromark.md#4-a-single-signed-score-potential-the-complete-projected-traces-pay),
not a bound inferred from the unweighted energy.
As usual \(y\le C(\log X)^{3/2}\) is frozen. For a nonempty bank
\(\mathcal D\) of \(B\) actual distinct \(y\)-smooth moduli
\(d\asymp Q\) write \(B\ge Q^{b-o(1)}\), with \(0\le b\le1/3\).

## 1. Weighted proper comparisons on a genuine short quotient menu

Write \(U(H,Z)\) for the total over \(\mathcal D\) of
ordered smooth pairs \(v,v'\le H\) of units modulo \(d\),
with \(v-v'=dk,\ 0<|k|\ll Z\). Then
\[
 U(H,Z)\ll X^{o(1)}
       \{BZ + (BZ)^{1/2}K^{1/2}H^{\beta/2}Q^{-\gamma/2}\}.       \tag{1}
\]
For primitive pairs, index the rows by \((d,h)\) with
\(h=dk\). There are \(O(BZ)\) rows. Every book has only
boundedly many partners sharing an absolute root, and all other
comparisons are proper primitive words with the same strict
label \(d\). A given score has only divisor-many possible
labels. Consequently for the row counts \(r\),
\(\sum r^2\ll X^{o(1)}KH^\beta Q^{-\gamma}+O(\sum r)\).
Apply Cauchy and absorb the linear term. For a general pair
let \(g=(v,v')\); it is smooth and a unit at \(d\).
Then \(g\mid k\) and the primitive estimate applies with
\((H,Z)\) replaced by \((H/g,Z/g)\).
The smooth sums with powers \(g^{-1}\) and
\(g^{-(1+\beta)/2}\) are subpower. Each nonempty reduced
pair still has height \(\gg Q\), so on polynomial \(Q\)
there is no small-height uniformity issue.

## 2. A full-bank maximum per modulus

Choose \(T\) polynomial in \(X\), \(Q=T^\nu\) with
\(\nu\) in a fixed compact subinterval of \((0,1)\).
Let \(A_d\) be the maximum over **unit** residues modulo \(d\)
of the number of smooth roots in \([T,2T]\) at that residue.
There is a fixed \(c>0\) such that
\[
 \left(B^{-1}\sum_{d\in\mathcal D}A_d^2\right)^{1/2}
    \ll X^{o(1)} K^{1/4} (T/Q)^{1/3} T^{-c}                   \tag{2}
\]
on every compact subrange satisfying
\[
             (\beta-\gamma-b)\nu < \tfrac23(1-\nu).          \tag{3}
\]
The maximizing address is allowed to be chosen differently,
and a posteriori, for each modulus.

Indeed put \(J=T/Q,\ Z=T^t,\ L=J/Z\), with \(t>0\)
fixed sufficiently small. For \(Q\ge T^{(1-t)/2}\) we
have \(L\le Q\). In each maximizing residue, mark the roots
by one true smooth divisor \(l\in[L,yL]\) as in
[the single-address proof](polylog-friable-energy-mixed-cell-ap.md#2-a-single-prescribed-address-beyond-the-square-root-barrier).
Writing the cofactor \(v=n/l\), every distinct pair sharing
\(l\) has \(v-v'=dk\ne0,\ |k|\ll Z,\ v,v'\ll QZ\).
Recover \(l\) from the chosen residue and \(v\bmod d\)
in at most \(1+O(yL/Q)\) ways. Thus when the same-mark
offdiagonals are pooled over the bank they cost at most
\(X^{o(1)} U(O(QZ),Z)\), not a fresh copy of that
budget for each \(d\). Cauchy on each label menu gives
\[
 \sum_d A_d^2\ll X^{o(1)}L^{1/3}
                         \left(\sum_d A_d+U(O(QZ),Z)\right).
\]
Writing \(A=(B^{-1}\sum_d A_d^2)^{1/2}\) and absorbing the
linear term after (1) yields
\[
 A\ll X^{o(1)}
 \left\{L^{1/3}+L^{1/6}Z^{1/2}
        +K^{1/4}L^{1/6} Z^{1/4}(QZ)^{\beta/4}
                         Q^{-\gamma/4} B^{-1/4}\right\}.      \tag{4}
\]
Relative to \(J^{1/3}\), the three exponents are bounded by
\[
 -t/3,\qquad -(1-\nu)/6+t/3,\qquad
 -(1-\nu)/6+(\beta-\gamma-b)\nu/4+(1/12+\beta/4)t.
\]
This proves (2) by (3) and small enough fixed \(t\).
Below \(Q=T^{(1-t)/2}\) use the unconditional mixed-cell AP
bound. At \(\beta=.7498,\gamma=.334\), the limiting
single-modulus and exponent-full-bank endpoints in (3) are
respectively \( .615877\ldots\) and \(.889917\ldots\).
At \(\beta=.748,\gamma=.270\), where the comparison
notes already pay the full **pair trace relative to** the
strict proper envelope, the two endpoints are also above
one half.

## 3. Bank-averaged rare multiplicative modes, with the singleton floor

Let \(L_0=\log X\) and take a full-density prime palette in a
bounded-ratio band at the top of \(y\asymp L_0^{3/2}\).
Set \(P_\chi=|\mathcal P|^{-1}\sum_{p\in\mathcal P}\chi(p)\).
Take \(j\) with \(Z_0=y^j=Q^{s+o(1)}\),
where \(1<s\le3/2\). The positive coefficients in the \(j\)-fold
product have total mass at most one on the units, and each is
at most \(j!/|\mathcal P|^j\le X^{o(1)} Z_0^{-1/3}\).
Complete multiplicative orthogonality counts actual congruent
unit products. Their diagonal contributes at most
\(X^{o(1)}Z_0^{-1/3}\) on average. Apply (1) with
\(H=Z_0,\ Z=Z_0/Q\) to their nonzero differences.
Before coefficient normalization the per-modulus bound is
\[
 X^{o(1)}
 \left\{Z_0/Q+
       K^{1/2}Z_0^{(1+\beta)/2}
                 Q^{-(1+\gamma+b)/2}\right\}.
\]
Both terms are \(\ll X^{o(1)}K^{1/2} Z_0^{1/3}\) when
\[
             s\le s_*=
             \min\left(\frac32,\frac{1+\gamma+b}{\beta+1/3}\right).
\]
Hence for any fixed \(\delta>0\) and sufficiently small fixed
\(a>0\) one has
\[
  B^{-1}\sum_{d\in\mathcal D}
    \#\{\chi\bmod d:|P_\chi|\ge L_0^{-a}\}
        \ll X^{o(1)}K^{1/2}Q^{\,1-s_*/3+\delta}               \tag{5}
\]
when \(s_*>1\), by Markov with the above \(2j\) moment.
Indeed the threshold costs \(L_0^{2aj}=Q^{(4/3)as+o(1)}\).

For \(\beta=.7498,\gamma=.334,b=1/3\) the second candidate
for \(s_*\) is \(1.53936\ldots\), **but the first term in (1)
restricts \(s_*\) to \(1.5\)**. The valid exponent here is
\(1/2+\delta\), not \(0.487\). For
\(\beta=.748,\gamma=.270,b=1/3\) the second candidate is
\(1.4827\ldots\), giving \(0.50575\ldots+\delta\).
These are estimates on the true bank, conditional in size on
\(K\). In particular they do not justify replacing a signed
centered gap variance on these same modes by the diagonal.
The actual gaps and character coefficients depend on precisely
the same moduli.

[Exact checks](../experiments/polylog_friable_pooled_aliases.py)
verify the arithmetic of the cutoffs and a finite version of
the same-mark recovery and gcd peeling.
